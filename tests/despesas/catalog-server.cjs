const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),crypto=require('crypto');
function makeServer(){
 const cells=Array.from({length:210},()=>Array(26).fill('')),notes=cells.map(()=>Array(26).fill(''));cells[0][0]='Cadastro de Locais';cells[0][3]='Cadastro de Categorias';cells[1][1]='preserve B';cells[1][2]='preserve C';cells[1][4]='preserve E';notes[0][0]='Nota do usuário\n';let writes=0;
 const sheet={getSheetId:()=>1612216107,getName:()=> 'Cad_Locais-Categoria',getMaxRows:()=>cells.length,getRange(r,c,h=1,w=1){return {getValue:()=>cells[r-1][c-1],getValues:()=>cells.slice(r-1,r-1+h).map(x=>x.slice(c-1,c-1+w)),getFormulas:()=>Array.from({length:h},()=>Array(w).fill('')),getNote:()=>notes[r-1][c-1]}}};
 const context={console,SpreadsheetApp:{openById:()=>({getSheets:()=>[sheet]})},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},Utilities:{DigestAlgorithm:{SHA_256:'sha256'},Charset:{UTF_8:'utf8'},computeDigest:(_,text)=>[...crypto.createHash('sha256').update(text).digest()]},Sheets:{Spreadsheets:{batchUpdate({requests}){writes++;for(const req of requests){const u=req.updateCells;assert.equal(u.range.sheetId,1612216107);assert([0,3].includes(u.range.startColumnIndex));for(let i=0;i<u.rows.length;i++){const r=u.range.startRowIndex+i,c=u.range.startColumnIndex,value=u.rows[i].values[0];if(u.fields==='note')notes[r][c]=value.note;else {assert(r>0);cells[r][c]=value.userEnteredValue?.stringValue||''}}}}}}};vm.createContext(context);vm.runInContext(fs.readFileSync('despesas/Codigo.gs.txt','utf8'),context);
 return {context,cells,notes,get writes(){return writes}};
}
module.exports={makeServer};
if(require.main===module){const server=makeServer(),s=server.context;let serial=1;const op=(action,kind,name,newName)=>({id:'12345678-1234-4123-8123-'+String(serial++).padStart(12,'0'),issuedAt:Date.now(),action,kind,name,...(newName?{newName}:{})});
 assert.equal(s.listarCadastros_().protocol,6);
 const a=op('add','locations','Puerto Natales');s.alterarCadastro_(a);s.alterarCadastro_(op('add','locations','El Calafate'));s.alterarCadastro_(op('add','categories','Hospedagem'));
 const before=server.writes;assert(s.alterarCadastro_(a).duplicate);assert.equal(server.writes,before);
 s.alterarCadastro_(op('rename','locations','Puerto Natales','Natales'));s.alterarCadastro_(a);assert.deepEqual([...s.listarCadastros_().catalogs.locations],['Natales','El Calafate']);
 s.alterarCadastro_(op('delete','locations','Natales'));assert.deepEqual([...s.listarCadastros_().catalogs.locations],['El Calafate']);assert.deepEqual([...s.listarCadastros_().catalogs.categories],['Hospedagem']);
 assert.equal(server.cells[0][0],'Cadastro de Locais');assert.equal(server.cells[0][3],'Cadastro de Categorias');assert.equal(server.cells[1][1],'preserve B');assert.equal(server.cells[1][2],'preserve C');assert.equal(server.cells[1][4],'preserve E');assert(server.notes[0][0].startsWith('Nota do usuário\n'));
 assert.throws(()=>s.alterarCadastro_(op('rename','locations','Missing','New')),/nome original/);assert.throws(()=>s.alterarCadastro_({...a,name:'changed'}),/reutilizado/);
 console.log('PASS server: A/D only, headers and neighbors preserved, add/rename/delete, replay safety, conflict rejection.');}
