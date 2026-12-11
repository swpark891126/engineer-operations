'use strict';
// No IO/dependencies: all authorization is evaluated against authoritative SQL state.
const MAX_STATE_BYTES = 5 * 1024 * 1024;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const COUNTRIES = ['SA', 'AE', 'KR'];
const ROLES = ['admin', 'office', 'engineer', 'viewer', 'none'];
const SCREENS = ['dashboard', 'schedule', 'notices', 'fieldMap', 'contacts', 'attendance', 'changes', 'access', 'backup'];
const ARRAYS = ['slots', 'contacts', 'changes', 'notices', 'accounts', 'people', 'absences', 'fieldReports', 'holidays', 'capacityOverrides', 'log'];
const TOP = [...ARRAYS, 'schemaVersion', 'screenAccess', 'screenWrite'];
const SCREEN = {slots:'schedule', absences:'attendance', fieldReports:'schedule', contacts:'contacts', changes:'changes', notices:'notices'};
const OWN = new Set(['slots', 'absences', 'fieldReports']);
const clone = x => structuredClone(x);
class PolicyError extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
function fail(status, code) { throw new PolicyError(status, code); }
function object(x) { return x !== null && typeof x === 'object' && !Array.isArray(x) && [Object.prototype,null].includes(Object.getPrototypeOf(x)); }
function keys(x, allowed) { if (!object(x) || Object.keys(x).some(k => !allowed.includes(k))) fail(400,'UNKNOWN_FIELD_OR_OBJECT'); }
function str(x, max=4000) { if(typeof x !== 'string' || x.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(x)) fail(400,'INVALID_STRING'); }
function id(x) { if(typeof x !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/.test(x)) fail(400,'INVALID_ID'); }
function num(x, min, max, whole=false) { if(typeof x !== 'number' || !Number.isFinite(x) || x<min || x>max || (whole&&!Number.isSafeInteger(x))) fail(400,'INVALID_NUMBER'); }
function bool(x) { if(typeof x!=='boolean') fail(400,'INVALID_BOOLEAN'); }
function enumOf(x, list) { if(!list.includes(x)) fail(400,'INVALID_ENUM'); }
function date(x) { if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x)||!Number.isFinite(Date.parse(x+'T00:00:00Z'))||new Date(x+'T00:00:00Z').toISOString().slice(0,10)!==x||x<'1900-01-01'||x>'2200-12-31') fail(400,'INVALID_DATE'); }
function instant(x) { if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,7})?Z$/.test(x)||!Number.isFinite(Date.parse(x))) fail(400,'INVALID_TIMESTAMP'); }
function email(x, corporate=false) { str(x,320); if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)||(corporate&&!/^[^\s@]+@hanwha\.com$/i.test(x))) fail(400,'INVALID_EMAIL'); }
function link(x) { str(x,2048); if(!x)return; let u; try {u=new URL(x);}catch {fail(400,'UNSAFE_LINK');} if(!['https:','http:'].includes(u.protocol)||u.username||u.password)fail(400,'UNSAFE_LINK'); }
function stable(x) { if(Array.isArray(x)) return '['+x.map(stable).join(',')+']'; if(object(x)) return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}'; return JSON.stringify(x); }
function same(a,b) {return stable(a)===stable(b);}
function adminEmail(env={}) {const e=(env.ADMIN_EMAIL||'sw.park89@hanwha.com').toLowerCase(); email(e,true); return e;}
function initialState(env={}) {
 const read={}, write={}; for(const r of ['office','engineer','viewer']) {read[r]={};write[r]={};for(const s of SCREENS) {read[r][s]=r==='viewer'?s==='dashboard':s!=='access';write[r][s]=r==='viewer'?false:s!=='access';}}
 const state={schemaVersion:4,screenAccess:read,screenWrite:write};for(const a of ARRAYS)state[a]=[];
 state.accounts=[{id:'bootstrap-admin',name:'Power Desk Administrator',nameKo:'Power Desk 관리자',nameEn:'Power Desk Administrator',email:adminEmail(env),role:'admin',accountEnabled:true,source:'aad',country:'',viewScope:'all',scheduleGroup:'office',weeklyCapacity:40,showOnSchedule:false}];return state;
}
// TRUST BOUNDARY: this header is not cryptographically verified here. Only SWA's
// authenticated route and an inaccessible direct Functions origin make it trusted.
function principal(headers={}, env={}) {
 const raw=headers['x-ms-client-principal']||headers['X-MS-CLIENT-PRINCIPAL'];
 if(typeof raw!=='string'||!raw||raw.length>16384||! /^[A-Za-z0-9+/]+={0,2}$/.test(raw))fail(401,'AUTH_REQUIRED');
 let p;try{p=JSON.parse(Buffer.from(raw,'base64').toString('utf8'));}catch{fail(401,'INVALID_PRINCIPAL');}
 if(!object(p)||p.identityProvider!=='aad'||typeof p.userId!=='string'||!p.userId||p.userId.length>256||!Array.isArray(p.userRoles)||!p.userRoles.includes('authenticated'))fail(401,'AAD_AUTH_REQUIRED');
 const claims=Array.isArray(p.claims)?p.claims:[];
 const emailTypes=['preferred_username','http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress','emails','email','http://schemas.xmlsoap.org/ws/2005/05/identity/claims/upn'];
 const emails=[p.userDetails,...claims.filter(c=>c&&emailTypes.includes(c.typ)).map(c=>c.val)].filter(v=>typeof v==='string'&&v.includes('@')).map(v=>v.toLowerCase());
 if(!emails.length||new Set(emails).size!==1||! /^[^\s@]+@hanwha\.com$/.test(emails[0]))fail(403,'CORPORATE_ACCOUNT_REQUIRED');
 const tenantTypes=['tid','http://schemas.microsoft.com/identity/claims/tenantid'];
 const tids=claims.filter(c=>c&&tenantTypes.includes(c.typ)).map(c=>c.val);
 if(env.AAD_TENANT_ID&&(!tids.length||tids.some(t=>String(t).toLowerCase()!==env.AAD_TENANT_ID.toLowerCase())))fail(403,'TENANT_REQUIRED');
 return {email:emails[0],subject:p.userId};
}
function identify(state,p) {
 const a=state.accounts.find(a=>a.email.toLowerCase()===p.email);
 if(!a||a.accountEnabled!==true||a.role==='none')fail(403,'ACCOUNT_NOT_ENABLED');
 const people=state.people.filter(x=>(x.accountId||x.id)===a.id);
 if(people.length>1)fail(403,'AMBIGUOUS_PERSON');
 return {accountId:a.id,role:a.role,email:a.email.toLowerCase(),name:a.nameKo||a.name||a.nameEn||a.email,personId:people[0]?.id||null};
}
function account(state,me){return state.accounts.find(a=>a.id===me.accountId);}
function canRead(state,me,s){return me.role==='admin'||state.screenAccess[me.role]?.[s]===true;}
function canWrite(state,me,s){return me.role==='admin'||(canRead(state,me,s)&&(me.role==='viewer'?state.screenWrite[me.role]?.[s]===true:state.screenWrite[me.role]?.[s]!==false));}
function scope(state,me){return account(state,me)?.viewScope||'all';}
function countryVisible(state,me,row,collection){
 const sc=scope(state,me);if(me.role==='admin'||sc==='all')return true;
 if(['slots','absences','fieldReports','capacityOverrides'].includes(collection))return state.people.find(p=>p.id===row.person)?.country===sc;
 return row.country===sc;
}
function visible(state,me,row,k){
 if(k==='log')return me.role==='admin';
 if(['accounts','people'].includes(k))return (k==='accounts'?canRead(state,me,'access'):(['schedule','attendance','dashboard','fieldMap','access'].some(s=>canRead(state,me,s))))&&countryVisible(state,me,row,k);
 if(k==='holidays')return ['schedule','attendance','dashboard'].some(s=>canRead(state,me,s))&&countryVisible(state,me,row,k);
 if(k==='capacityOverrides')return ['schedule','attendance','dashboard'].some(s=>canRead(state,me,s))&&countryVisible(state,me,row,k);
 if(k==='fieldReports')return canRead(state,me,'schedule')&&canRead(state,me,'fieldMap')&&countryVisible(state,me,row,k);
 return !!SCREEN[k]&&canRead(state,me,SCREEN[k])&&countryVisible(state,me,row,k);
}
function project(state,me){
 const out={schemaVersion:4,screenAccess:clone(state.screenAccess),screenWrite:clone(state.screenWrite)};
 for(const k of ARRAYS)out[k]=state[k].filter(r=>visible(state,me,r,k)).map(clone);
 // Corporate display metadata is required by schedulingEnabled and Data.normalize.
 // Include only accounts linked to readable, in-scope people, plus the caller.
 // These records and permission maps remain protected from every nonadmin PUT.
 if(me.role!=='admin'){const linked=new Set(out.people.map(p=>p.accountId??p.id));out.accounts=state.accounts.filter(a=>a.id===me.accountId||linked.has(a.id)).map(clone);}
 return out;
}
const JOB='id person date endDate time hours name type site latitude longitude projectName salesperson contractCode equipmentSerial compressorCount projectCode workDetails serviceIssue serviceResult company contactName contactPhone tripCountry trainer trainingAudience officeDepartment notes'.split(' ');
const FIELDS={
 slots:JOB,
 absences:'id person date endDate type hours notes includeWeekends'.split(' '),
 fieldReports:[...JOB,'slotId','source','submittedAt','location','nameplate'],
 contacts:'id name nameKo nameEn company department job email phone mobile fax website address notes country'.split(' '),
 changes:'id name email due status notes country'.split(' '),
 notices:'id name title body audience startDate endDate status pinned author country'.split(' '),
 accounts:'id name nameKo nameEn email role accountEnabled showOnSchedule weeklyCapacity scheduleGroup source country viewScope m365Id mail companyName department jobTitle'.split(' '),
 people:'id name nameKo nameEn capacity status engineer accountId showOnSchedule country'.split(' '),
 holidays:'id country date name'.split(' '),
 capacityOverrides:['person','date','hours'],
 log:'id name role time actor action version'.split(' ')
};
function permissions(p){keys(p,['admin','office','engineer','viewer']);for(const r of Object.keys(p)){keys(p[r],SCREENS);for(const v of Object.values(p[r]))bool(v);}}
function rowCheck(k,r){
 keys(r,FIELDS[k]);if(k!=='capacityOverrides'&&k!=='log')id(r.id);if(k==='log'&&r.id!==undefined)id(r.id);
 for(const [key,v]of Object.entries(r)){
  if(['location','nameplate'].includes(key))continue;
  if(['accountEnabled','showOnSchedule','includeWeekends','pinned'].includes(key)){bool(v);continue;}
  if(['hours','capacity','weeklyCapacity','latitude','longitude','compressorCount','version'].includes(key)){
   if(v===null&&['latitude','longitude','compressorCount'].includes(key))continue;
   const ranges={hours:[k==='absences'?0.01:0,k==='capacityOverrides'?24:24,k==='slots'||k==='fieldReports'],capacity:[0,168,false],weeklyCapacity:[0,168,false],latitude:[-90,90,false],longitude:[-180,180,false],compressorCount:[0,100000,true],version:[0,2147483647,true]};num(v,...ranges[key]);continue;
  }
  str(v,['notes','body','workDetails','serviceIssue','serviceResult'].includes(key)?4000:1024);
  if(key==='person'||(key==='accountId'&&v)||key==='slotId')id(v);
  if(['date','endDate','startDate','due'].includes(key)&&v)date(v);
  if(key==='submittedAt')instant(v);
  if(key==='country')enumOf(v,['',...COUNTRIES]);
  if(key==='viewScope')enumOf(v,['all',...COUNTRIES]);
  if(key==='role')enumOf(v,ROLES);
  if(key==='scheduleGroup')enumOf(v,['engineer','office']);
  if(key==='website')link(v);
  if((key==='email'||key==='mail')&&v)email(v,k==='accounts'&&key==='email');
 }
 if(['slots','absences','fieldReports'].includes(k)){id(r.person);date(r.date);num(r.hours,k==='absences'?0.01:1,24,k!=='absences');if(r.endDate){date(r.endDate);if(r.endDate<r.date||(Date.parse(r.endDate)-Date.parse(r.date))/86400000>366)fail(400,'INVALID_DATE_RANGE');}}
 if(['slots','fieldReports'].includes(k)){str(r.name,150);if(!r.name.trim())fail(400,'NAME_REQUIRED');enumOf(r.type,['계약','Before Service','AS','고객 방문','출장','교육','내부 업무']);if(typeof r.time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.time))fail(400,'INVALID_TIME');if((r.latitude==null)!==(r.longitude==null))fail(400,'INVALID_COORDINATES');}
 if(k==='accounts'){email(r.email,true);enumOf(r.role,ROLES);bool(r.accountEnabled);enumOf(r.viewScope,['all',...COUNTRIES]);}
 if(k==='people'){str(r.name||r.nameKo||r.nameEn||'',150);num(r.capacity,0,168);enumOf(r.status,['활성','비활성']);enumOf(r.engineer,['예','아니요']);}
 if(k==='contacts'){str(r.name||r.nameKo||r.nameEn||'',150);}
 if(k==='changes'){date(r.due);enumOf(r.status,['진행 중','완료']);}
 if(k==='notices'){str(r.title,150);str(r.body,4000);enumOf(r.audience,['전체','사무직','엔지니어']);enumOf(r.status,['게시','임시저장']);if(r.startDate&&r.endDate&&r.startDate>r.endDate)fail(400,'INVALID_DATE_RANGE');}
 if(k==='holidays'){enumOf(r.country,COUNTRIES);date(r.date);}
 if(k==='capacityOverrides'){id(r.person);date(r.date);num(r.hours,0,24);}
 if(k==='fieldReports'){
  id(r.slotId);enumOf(r.source,['mobile-registration']);instant(r.submittedAt);
  if(r.location!==undefined&&r.location!==null){keys(r.location,['latitude','longitude','accuracy','capturedAt']);num(r.location.latitude,-90,90);num(r.location.longitude,-180,180);num(r.location.accuracy,0,1000000);instant(r.location.capturedAt);}
  if(r.nameplate!==undefined&&r.nameplate!==null){const n=r.nameplate;keys(n,['photoId','serial','ocrText','candidates','confidence','width','height','mimeType','capturedAt','userConfirmed']);id(n.photoId);str(n.serial,200);str(n.ocrText||'',16000);if(!Array.isArray(n.candidates)||n.candidates.length>50)fail(400,'INVALID_OCR');n.candidates.forEach(x=>str(x,200));num(n.confidence,0,100);for(const d of ['width','height'])if(n[d]!=null)num(n[d],1,12000,true);enumOf(n.mimeType,['image/jpeg','image/png','image/webp']);if(n.capturedAt)instant(n.capturedAt);bool(n.userConfirmed);}
 }
}
function validateState(s,{references=true}={}){
 keys(s,TOP);if(s.schemaVersion!==4)fail(400,'SCHEMA_VERSION_REQUIRED');permissions(s.screenAccess);permissions(s.screenWrite);
 for(const k of ARRAYS){if(!Array.isArray(s[k])||s[k].length>10000)fail(400,'INVALID_ARRAY');const seen=new Set();for(const r of s[k]){rowCheck(k,r);const key=k==='capacityOverrides'?r.person+'|'+r.date:k==='log'?null:r.id;if(key!==null){if(seen.has(key))fail(400,'DUPLICATE_ID');seen.add(key);}}}
 if(Buffer.byteLength(JSON.stringify(s))>MAX_STATE_BYTES)fail(413,'STATE_TOO_LARGE');
 const emails=s.accounts.map(a=>a.email.toLowerCase());if(new Set(emails).size!==emails.length)fail(400,'DUPLICATE_EMAIL');
 const linked=s.people.map(p=>p.accountId||p.id).filter(x=>s.accounts.some(a=>a.id===x));if(new Set(linked).size!==linked.length)fail(400,'DUPLICATE_ACCOUNT_LINK');
 if(references){const persons=new Set(s.people.map(p=>p.id));for(const k of ['slots','absences','fieldReports','capacityOverrides'])for(const r of s[k])if(!persons.has(r.person))fail(400,'PERSON_NOT_FOUND');for(const r of s.fieldReports)if(!s.slots.some(x=>x.id===r.slotId&&x.person===r.person))fail(400,'REPORT_SLOT_NOT_FOUND');for(const p of s.people)if(p.accountId&&!s.accounts.some(a=>a.id===p.accountId))fail(400,'ACCOUNT_LINK_NOT_FOUND');}
 return s;
}
function merge(current,proposed,me){
 validateState(proposed,{references:false});const view=project(current,me);let next;
 if(me.role==='admin'){next=clone(proposed);next.log=clone(current.log);if(!next.accounts.some(a=>a.role==='admin'&&a.accountEnabled===true))fail(400,'LAST_ADMIN_REQUIRED');}
 else {
  next=clone(current);
  for(const k of ['schemaVersion','screenAccess','screenWrite','accounts','people','holidays','capacityOverrides'])if(!same(proposed[k],view[k]))fail(403,'PROTECTED_COLLECTION');
  for(const k of Object.keys(SCREEN)){
   const before=new Map(view[k].map(r=>[r.id,r]));const all=new Map(current[k].map(r=>[r.id,r]));const after=new Map(proposed[k].map(r=>[r.id,r]));
   for(const [rid]of before)if(!after.has(rid))fail(403,'DELETE_FORBIDDEN');
   for(const r of proposed[k]){
    const old=before.get(r.id);if(old&&same(old,r))continue;
    if(!canWrite(current,me,SCREEN[k])||(k==='fieldReports'&&!canRead(current,me,'fieldMap')))fail(403,'SCREEN_WRITE_FORBIDDEN');
    if(all.has(r.id)&&!old)fail(403,'HIDDEN_ID_CONFLICT');
    if(!countryVisible(current,me,r,k))fail(403,'COUNTRY_FORBIDDEN');
    if(OWN.has(k)&&(!me.personId||r.person!==me.personId||(old&&old.person!==me.personId)))fail(403,'OWN_PERSON_REQUIRED');
    const ix=next[k].findIndex(x=>x.id===r.id);if(ix<0)next[k].push(clone(r));else next[k][ix]=clone(r);
   }
  }
 }
 validateState(next);return next;
}
function requestBody(req){
 if(req.rawBody&&Buffer.byteLength(req.rawBody)>MAX_STATE_BYTES+65536)fail(413,'PAYLOAD_TOO_LARGE');
 let b=req.body;try{if(typeof b==='string')b=JSON.parse(b);}catch{fail(400,'INVALID_JSON');}
 keys(b,['state','version']);num(b.version,0,2147483646,true);if(!object(b.state))fail(400,'STATE_REQUIRED');if(Buffer.byteLength(JSON.stringify(b))>MAX_STATE_BYTES+65536)fail(413,'PAYLOAD_TOO_LARGE');return b;
}
function checkPhoto(bytes,mime){
 if(!Buffer.isBuffer(bytes)||bytes.length<12||bytes.length>MAX_PHOTO_BYTES)fail(bytes?.length>MAX_PHOTO_BYTES?413:400,'INVALID_PHOTO_SIZE');
 let detected='';if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255)detected='image/jpeg';else if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))detected='image/png';else if(bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP')detected='image/webp';
 if(!detected||mime!==detected)fail(415,'INVALID_PHOTO_TYPE');return detected;
}
function mediaAccess(state,me,media,write=false){
 if(!canRead(state,me,'schedule'))fail(403,'MEDIA_READ_FORBIDDEN');
 const slot=state.slots.find(s=>s.id===media.slotId&&s.person===media.personId);
 if(!slot||!countryVisible(state,me,slot,'slots'))fail(404,'MEDIA_NOT_FOUND');
 if(write&&(!canWrite(state,me,'schedule')||(me.role!=='admin'&&(me.personId!==media.personId||media.ownerAccountId!==me.accountId))))fail(403,'MEDIA_OWNER_REQUIRED');
 return true;
}
module.exports={PolicyError,MAX_STATE_BYTES,MAX_PHOTO_BYTES,ARRAYS,SCREENS,initialState,principal,identify,canRead,canWrite,project,merge,validateState,requestBody,checkPhoto,mediaAccess,id,same,fail};

