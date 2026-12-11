'use strict';
const P=require('../lib/policy');const S=require('../lib/store');const D=require('../lib/directory');const DS=require('../lib/directory-store');const H=require('../lib/http');
module.exports=async function(context,req){await H.run(context,req,async identity=>{
 // Authorize before validation, metadata, departments or any directory response.
 const cur=await S.getState(identity);D.requireAdmin(cur.me);
 if(req.method==='GET'){H.response(context,200,await DS.search(identity,D.query(req.query??{})));return;}
 if(req.method!=='POST')P.fail(405,'METHOD_NOT_ALLOWED');
 // Existing H.run covers PUT/DELETE only. Enforce the same Origin rule for POST.
 D.origin(req);
 if(!/^application\/json(?:;|$)/i.test(req.headers?.['content-type']||req.headers?.['Content-Type']||''))P.fail(415,'JSON_REQUIRED');
 H.response(context,200,await DS.register(identity,D.body(req)));
});};
