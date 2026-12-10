(()=>{'use strict';
const countries={
 SA:{code:'SA',ko:'사우디아라비아',en:'Saudi Arabia',short:['사우디','KSA'],workdays:[0,1,2,3,4],weekKo:'일–목 근무',weekEn:'Sun–Thu'},
 AE:{code:'AE',ko:'아부다비(UAE)',en:'Abu Dhabi (UAE)',short:['UAE','AD'],workdays:[1,2,3,4,5],weekKo:'월–금 근무',weekEn:'Mon–Fri'},
 KR:{code:'KR',ko:'한국 본사',en:'Korea HQ',short:['한국','KR'],workdays:[1,2,3,4,5],weekKo:'월–금 근무',weekEn:'Mon–Fri'}
};
const order=['SA','AE','KR'];
const shapes={"SA":[[[34.955,29.356],[36.071,29.197],[36.503,29.505],[36.74,29.866],[37.503,30.005],[37.669,30.338],[38,30.509],[37.003,31.509],[39.005,32.01],[39.195,32.161],[40.401,31.89],[41.888,31.189],[44.711,29.179],[46.568,29.099],[47.461,29.003],[47.709,28.525],[48.415,28.552],[48.807,27.689],[49.301,27.461],[49.47,27.11],[50.154,26.689],[50.212,26.278],[50.114,25.944],[50.24,25.607],[50.528,25.328],[50.662,25],[50.809,24.754],[51.112,24.556],[51.389,24.627],[51.58,24.245],[51.619,24.015],[52.001,23.001],[55.007,22.496],[55.208,22.708],[55.666,22],[55,20],[52.001,19],[49.117,18.617],[48.185,18.167],[47.468,17.117],[47,16.95],[46.748,17.283],[46.367,17.233],[45.398,17.334],[45.218,17.434],[44.063,17.41],[43.793,17.321],[43.382,17.579],[43.116,17.089],[43.217,16.667],[42.781,16.347],[42.648,16.774],[42.349,17.075],[42.27,17.475],[41.755,17.833],[41.222,18.671],[40.938,19.487],[40.247,20.174],[39.8,20.338],[39.138,21.291],[39.023,21.987],[39.066,22.579],[38.493,23.688],[38.025,24.079],[37.485,24.285],[37.154,24.859],[37.208,25.084],[36.931,25.602],[36.639,25.826],[36.251,26.57],[35.639,27.376],[35.131,28.063],[34.631,28.058],[34.789,28.608],[34.832,28.957],[34.955,29.356]]],"AE":[[[51.58,24.245],[51.756,24.294],[51.796,24.02],[52.577,24.177],[53.405,24.152],[54.01,24.121],[54.694,24.798],[55.439,25.44],[56.072,26.056],[56.26,25.714],[56.396,24.925],[55.885,24.92],[55.802,24.27],[55.982,24.131],[55.529,23.933],[55.525,23.525],[55.234,23.111],[55.208,22.708],[55.007,22.496],[52.001,23.001],[51.619,24.015],[51.58,24.245]]],"KR":[[[126.176,37.75],[126.237,37.841],[126.683,37.806],[127.072,38.256],[127.781,38.305],[128.206,38.371],[128.35,38.613],[129.214,37.433],[129.459,36.785],[129.47,35.632],[129.092,35.082],[128.185,34.891],[127.385,34.476],[126.485,34.39],[126.374,34.935],[126.557,35.685],[126.118,36.726],[126.86,36.893],[126.176,37.75]]]};
const dow=d=>new Date(d+'T00:00:00Z').getUTCDay();
const valid=c=>Object.hasOwn(countries,c);
function rule(c){return countries[valid(c)?c:'KR'];}
function label(c,lang){if(!valid(c))return lang==='en'?'Unassigned':'미지정';return lang==='en'?countries[c].en:countries[c].ko;}
function isWorkday(c,date){return rule(c).workdays.includes(dow(date));}
function inRing(x,y,ring){let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [xi,yi]=ring[i],[xj,yj]=ring[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))inside=!inside;}return inside;}
function inPolygon(x,y,poly){return inRing(x,y,poly[0])&&!poly.slice(1).some(hole=>inRing(x,y,hole));}
function segDist(x,y,[ax,ay],[bx,by]){const dx=bx-ax,dy=by-ay,t=dx||dy?Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy))):0;return Math.hypot(x-ax-t*dx,y-ay-t*dy);}
function locate(lat,lng){lat=Number(lat);lng=Number(lng);if(!Number.isFinite(lat)||!Number.isFinite(lng))return '';
 for(const c of order)if(inPolygon(lng,lat,shapes[c]))return c;
 let best='',dist=0.6;for(const c of order){const ring=shapes[c][0];for(let i=0;i<ring.length-1;i++){const d=segDist(lng,lat,ring[i],ring[i+1]);if(d<dist){dist=d;best=c;}}}return best;}
function fromText(text){const t=String(text||'').toLowerCase();if(!t.trim())return '';
 if(/사우디|saudi|ksa|riyadh|리야드|jeddah|제다|dammam|담맘|jubail|주베일/.test(t))return 'SA';
 if(/아부다비|abu ?dhabi|uae|아랍에미리트|emirates|두바이|dubai|ruwais|루와이스/.test(t))return 'AE';
 if(/한국|korea|대한민국|서울|seoul|창원|changwon|판교/.test(t))return 'KR';return '';}
function slotCountry(slot){if(!slot)return '';return locate(slot.latitude,slot.longitude)||fromText(slot.tripCountry)||'';}
function slotEnd(s){return s.endDate||s.date;}
function dayCountry(state,person,date){if(!person)return '';
 if(person.engineer==='예'){const found=(state.slots||[]).filter(s=>s.person===person.id&&s.date<=date&&slotEnd(s)>=date).map(slotCountry).find(Boolean);if(found)return found;}
 return valid(person.country)?person.country:'';}
function holiday(state,c,date){const code=valid(c)?c:'KR';return (state.holidays||[]).find(h=>h&&h.country===code&&h.date===date);}
function normalizeHolidays(rows){if(!Array.isArray(rows))return [];const seen=new Set();return rows.filter(r=>r&&valid(r.country)&&/^\d{4}-\d{2}-\d{2}$/.test(r.date||'')).map(r=>({id:String(r.id||('hol-'+r.country+'-'+r.date)),country:r.country,date:r.date,name:String(r.name||'').slice(0,80)})).filter(r=>{const k=r.country+'|'+r.date;if(seen.has(k))return false;seen.add(k);return true;}).sort((a,b)=>a.date.localeCompare(b.date)||a.country.localeCompare(b.country));}
window.PowerDeskCountry=Object.freeze({countries,order,valid,rule,label,isWorkday,locate,fromText,slotCountry,dayCountry,holiday,normalizeHolidays,dow});
})();
