'use strict';
const sql=require('mssql');const P=require('./policy');const S=require('./store');const D=require('./directory');let poolPromise;
async function pool(){if(!process.env.SQL_CONNECTION_STRING)P.fail(503,'STORAGE_UNAVAILABLE');if(!poolPromise)poolPromise=new sql.ConnectionPool(process.env.SQL_CONNECTION_STRING).connect().catch(e=>{poolPromise=null;throw e;});return poolPromise;}
async function transaction(fn){const tx=new sql.Transaction(await pool());await tx.begin(sql.ISOLATION_LEVEL.SERIALIZABLE);try{const result=await fn(tx);await tx.commit();return result;}catch(e){try{await tx.rollback();}catch{}throw e;}}
function request(tx){return new sql.Request(tx);}
async function initialize(identity){const cur=await S.getState(identity);D.requireAdmin(cur.me);}
async function lockedState(tx,identity){const result=await request(tx).query('SELECT StateJson,Version FROM dbo.PowerDeskState WITH (UPDLOCK,HOLDLOCK) WHERE Id=1');const row=result.recordset[0];if(!row)P.fail(503,'STORAGE_UNAVAILABLE');const state=JSON.parse(row.StateJson);const me=D.requireAdmin(P.identify(state,identity));return {state,version:row.Version,me};}
async function metadata(tx){const result=await request(tx).query('SELECT BuildKey,SourceName,CONVERT(varchar(10),SourceDate,23) AS SourceDate,ImportedAt,[RowCount] FROM dbo.DirectoryMeta WITH (HOLDLOCK) WHERE Id=1');const row=result.recordset[0];if(!row)P.fail(503,'DIRECTORY_NOT_READY');return row;}
function source(row){return {name:row.SourceName,date:row.SourceDate,importedAt:new Date(row.ImportedAt).toISOString(),buildKey:row.BuildKey,total:row.RowCount};}
async function search(identity,query){await initialize(identity);return transaction(async tx=>{
 const cur=await lockedState(tx,identity);const meta=await metadata(tx);
 const departments=(await request(tx).input('build',sql.NVarChar(64),meta.BuildKey).query("SELECT DISTINCT Department FROM dbo.DirectoryUsers WHERE BuildKey=@build AND Department<>N'' ORDER BY Department")).recordset.map(r=>r.Department);
 let users=[];let total=0;
 if(query.q){
  const result=await request(tx).input('build',sql.NVarChar(64),meta.BuildKey).input('pattern',sql.NVarChar(162),'%'+D.escapeLike(query.q)+'%').input('department',sql.NVarChar(256),query.department).query("SELECT ID,Name,NameEn,Email,Department,JobTitle,COUNT(*) OVER() AS MatchCount FROM dbo.DirectoryUsers WHERE BuildKey=@build AND (@department=N'' OR Department=@department) AND (Name LIKE @pattern ESCAPE N'~' OR NameEn LIKE @pattern ESCAPE N'~' OR Email LIKE @pattern ESCAPE N'~' OR Department LIKE @pattern ESCAPE N'~') ORDER BY Name,Email OFFSET 0 ROWS FETCH NEXT 50 ROWS ONLY");
  const registered=new Set(cur.state.accounts.map(a=>a.email.toLowerCase()));
  total=result.recordset[0]?.MatchCount??0;
  users=result.recordset.map(r=>({id:r.ID,name:r.Name,nameEn:r.NameEn,email:r.Email,department:r.Department,jobTitle:r.JobTitle,registered:registered.has(r.Email.toLowerCase())}));
 }
 return {source:source(meta),departments,users,total,version:cur.version};
});}
async function register(identity,input){await initialize(identity);return transaction(async tx=>{
 const cur=await lockedState(tx,identity);if(cur.version!==input.version)P.fail(409,'VERSION_CONFLICT');if(cur.version>=2147483646)P.fail(503,'VERSION_EXHAUSTED');
 const meta=await metadata(tx);if(meta.BuildKey!==input.buildKey)P.fail(409,'DIRECTORY_BUILD_CONFLICT');
 const found=await request(tx).input('id',sql.Int,input.directoryId).input('build',sql.NVarChar(64),meta.BuildKey).query('SELECT ID,Name,NameEn,Email,Department,JobTitle,BuildKey FROM dbo.DirectoryUsers WITH (HOLDLOCK) WHERE ID=@id AND BuildKey=@build');
 const next=D.merge(cur.state,identity,input,found.recordset[0],meta.BuildKey,cur.version);
 const updated=await request(tx).input('state',sql.NVarChar(sql.MAX),JSON.stringify(next.state)).input('version',sql.Int,next.version).input('old',sql.Int,cur.version).query('UPDATE dbo.PowerDeskState SET StateJson=@state,Version=@version,UpdatedAt=SYSUTCDATETIME() WHERE Id=1 AND Version=@old');if(updated.rowsAffected[0]!==1)P.fail(409,'VERSION_CONFLICT');
 await request(tx).input('actor',sql.NVarChar(128),cur.me.accountId).input('action',sql.NVarChar(64),'directory.register').input('version',sql.Int,next.version).input('detail',sql.NVarChar(4000),JSON.stringify({...next.detail,sourceName:meta.SourceName,sourceDate:meta.SourceDate})).query('INSERT INTO dbo.PowerDeskAudit(ActorAccountId,Action,StateVersion,Detail) VALUES(@actor,@action,@version,@detail)');
 return {state:P.project(next.state,next.me),version:next.version,me:next.me};
});}
module.exports={search,register};
