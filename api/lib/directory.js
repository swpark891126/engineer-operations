'use strict';
// Pure validation/merging only. No directory snapshot or external dependencies.
const P=require('./policy');
const POST_FIELDS=['directoryId','buildKey','version','role','country','viewScope','scheduleGroup','weeklyCapacity','showOnSchedule'];
function object(value){return value!==null&&typeof value==='object'&&!Array.isArray(value)&&[Object.prototype,null].includes(Object.getPrototypeOf(value));}
function keys(value,allowed){if(!object(value)||Object.keys(value).some(k=>!allowed.includes(k)))P.fail(400,'UNKNOWN_FIELD_OR_OBJECT');}
function text(value,max,required=false){if(typeof value!=='string'||value.length>max||/[\u0000-\u001f\u007f]/.test(value)||(required&&!value.trim()))P.fail(400,'INVALID_DIRECTORY_STRING');return value;}
function integer(value,min,max){if(!Number.isSafeInteger(value)||value<min||value>max)P.fail(400,'INVALID_DIRECTORY_NUMBER');}
function requireAdmin(me){if(me?.role!=='admin')P.fail(403,'ADMIN_REQUIRED');return me;}
function query(value={}){keys(value,['q','department']);const q=text(value.q??'',80).trim();const department=text(value.department??'',256).trim();return {q,department};}
function escapeLike(value){return value.replace(/[~%_\[\]]/g,'~$&');}
function body(req){if(req.rawBody&&Buffer.byteLength(req.rawBody)>8192)P.fail(413,'PAYLOAD_TOO_LARGE');let value=req.body;try{if(typeof value==='string')value=JSON.parse(value);}catch{P.fail(400,'INVALID_JSON');}keys(value,POST_FIELDS);if(Buffer.byteLength(JSON.stringify(value))>8192)P.fail(413,'PAYLOAD_TOO_LARGE');for(const key of POST_FIELDS)if(!Object.hasOwn(value,key))P.fail(400,'DIRECTORY_FIELD_REQUIRED');integer(value.directoryId,1,2147483647);integer(value.version,0,2147483646);text(value.buildKey,64,true);for(const [key,values] of Object.entries({role:['admin','office','engineer','viewer'],country:['SA','AE','KR'],viewScope:['all','SA','AE','KR'],scheduleGroup:['engineer','office']}))if(!values.includes(value[key]))P.fail(400,'INVALID_DIRECTORY_ENUM');if(typeof value.weeklyCapacity!=='number'||!Number.isFinite(value.weeklyCapacity)||value.weeklyCapacity<0||value.weeklyCapacity>168)P.fail(400,'INVALID_DIRECTORY_NUMBER');if(typeof value.showOnSchedule!=='boolean')P.fail(400,'INVALID_DIRECTORY_BOOLEAN');return {...value};}
function origin(req,env=process.env){const value=req.headers?.origin??req.headers?.Origin;if(!value)return;let host;try{host=new URL(value).host;}catch{P.fail(403,'ORIGIN_FORBIDDEN');}if(!env.PUBLIC_APP_HOST||host.toLowerCase()!==env.PUBLIC_APP_HOST.toLowerCase())P.fail(403,'ORIGIN_FORBIDDEN');}
function merge(state,identity,input,row,buildKey,version,now=new Date().toISOString()){
 const actor=requireAdmin(P.identify(state,identity));
 if(version!==input.version)P.fail(409,'VERSION_CONFLICT');
 if(version>=2147483646)P.fail(503,'VERSION_EXHAUSTED');
 if(buildKey!==input.buildKey)P.fail(409,'DIRECTORY_BUILD_CONFLICT');
 if(!row||row.ID!==input.directoryId||row.BuildKey!==buildKey)P.fail(404,'DIRECTORY_USER_NOT_FOUND');
 // SQL/import is the sole authority for personal profile fields.
 integer(row.ID,1,2147483647);text(row.Name,150,true);text(row.NameEn,150);text(row.Department,256);text(row.JobTitle,256);text(row.Email,320,true);
 if(!/^[^\s@]+@hanwha\.com$/i.test(row.Email))P.fail(503,'DIRECTORY_DATA_INVALID');
 const email=row.Email.toLowerCase();if(state.accounts.some(a=>a.email.toLowerCase()===email))P.fail(409,'DIRECTORY_EMAIL_ALREADY_REGISTERED');
 const accountId='directory-'+row.ID;const personId='staff-'+accountId;
 if(state.accounts.some(a=>a.id===accountId)||state.people.some(p=>p.id===personId))P.fail(409,'DIRECTORY_ID_ALREADY_REGISTERED');
 const next=structuredClone(state);const nextVersion=version+1;
 next.accounts.push({id:accountId,name:row.Name,nameKo:row.Name,nameEn:row.NameEn,email,department:row.Department,jobTitle:row.JobTitle,role:input.role,accountEnabled:true,source:'directory',country:input.country,viewScope:input.viewScope,scheduleGroup:input.scheduleGroup,weeklyCapacity:input.weeklyCapacity,showOnSchedule:input.showOnSchedule});
 next.people.push({id:personId,accountId,name:row.Name,nameKo:row.Name,nameEn:row.NameEn,capacity:input.weeklyCapacity,status:'활성',engineer:input.scheduleGroup==='engineer'?'예':'아니요',country:input.country,showOnSchedule:input.showOnSchedule});
 next.log=[{id:'audit-'+nextVersion,name:actor.name,role:actor.role,time:now,actor:actor.accountId,action:'directory.register',version:nextVersion},...state.log].slice(0,1000);
 P.validateState(next);const me=requireAdmin(P.identify(next,identity));
 return {state:next,version:nextVersion,me,detail:{directoryId:row.ID,buildKey,accountId,personId}};
}
module.exports={POST_FIELDS,query,body,escapeLike,origin,requireAdmin,merge};
