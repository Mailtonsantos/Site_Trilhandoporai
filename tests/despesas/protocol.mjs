import fs from 'node:fs';import assert from 'node:assert/strict';
let code=fs.readFileSync('despesas/sync.js','utf8').replace(/^import .*?;\n/,'const validateExpense=()=>{},validateConnection=()=>{},payloadForSync=x=>x;');const {transport}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
let callback,protocol=4,calls=[];globalThis.window={addEventListener:(_,cb)=>callback=cb,removeEventListener(){}};globalThis.location={origin:'https://trilhandoporai.com'};
globalThis.document={createElement(tag){const inputs=[];return {append:x=>inputs.push(x),remove(){},setAttribute(){},submit(){const sent=Object.fromEntries(inputs.map(x=>[x.name,x.value])),payload=JSON.parse(sent.payload);calls.push(payload.operation||'save');callback({origin:'https://script.google.com',data:{nonce:sent.nonce,token:payload.token,type:'PATAGONIA_SYNC',ok:true,result:payload.operation?{protocol}:{protocol,id:'WEB-'+payload.token,row:4}}})}}},body:{append(){}}};
const item={token:'test',location:'Puerto Natales',category:'Transporte'};
await assert.rejects(transport(item,{}),/atualizada para gravar Local e Categoria/);assert.deepEqual(calls,['capabilities']);
protocol=5;calls=[];const result=await transport(item,{});assert.equal(result.row,4);assert.deepEqual(calls,['capabilities','save']);
console.log('PASS transport: protocol 4 cannot silently drop fields; protocol 5 sends after capability check.');
