import {validateCatalog,prepareCatalogSync,readCatalogSync,mergeCatalogs,catalogFailure,allExpenses,settings,acknowledgeExpense,validateConnection,validateExpense,payloadForSync,mergeSheetExpenses,scheduleHistoricalConversions,reviseExpense} from './storage.js';
export function checkAck(message,item){
 return message?.type==='PATAGONIA_SYNC'&&message.token===item.token&&message.ok===true&&message.result?.id===(item.sourceId||'WEB-'+item.token)&&Number.isInteger(message.result.row)&&message.result.row>=4&&message.result.row<=202;
}
function exchange(item,connection,operation=''){
 const step=operation==='capabilities'?'Teste do receptor':operation==='list'?'Consulta do histórico':operation==='catalogs'?'Consulta dos cadastros':operation==='catalog_change'?'Envio do cadastro':'Envio do lançamento';
 validateConnection(connection);
 return new Promise((resolve,reject)=>{
  const nonce=crypto.randomUUID(),frame=document.createElement('iframe'),form=document.createElement('form');
  frame.name='sync-'+nonce;frame.hidden=true;frame.setAttribute('aria-hidden','true');
  form.method='POST';form.action=connection.endpoint;form.target=frame.name;form.hidden=true;
  for(const [name,value] of Object.entries({payload:JSON.stringify(operation?{token:item.token,operation,...(operation==='catalog_change'?{change:item.change}:{})}:payloadForSync(item)),apiKey:connection.apiKey,origin:location.origin,nonce})){
   const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;form.append(input);
  }
  function cleanup(){clearTimeout(timeout);window.removeEventListener('message',receive);form.remove();frame.remove()}
  function receive(event){
   if(!/^https:\/\/(?:script\.google\.com|[a-z0-9-]+\.googleusercontent\.com)$/.test(event.origin))return;
   const data=event.data;
   if(data?.nonce!==nonce||data?.token!==item.token||data?.type!=='PATAGONIA_SYNC')return;
   cleanup();
   if(operation==='capabilities'&&data.ok&&data.result?.protocol>=2)resolve(data.result);
   else if(operation==='list'&&data.ok&&data.result?.protocol>=3&&Array.isArray(data.result.expenses))resolve(data.result);
   else if(['catalogs','catalog_change'].includes(operation)&&data.ok&&data.result?.protocol>=6&&data.result.catalogs&&(!item.change||data.result.operationId===item.change.id))resolve(data.result);
   else if(!operation&&checkAck(data,item)&&(!(item.revision>0)||(data.result.protocol>=2&&data.result.revision===item.revision)))resolve(data.result);
   else reject(new Error(data.error||'A planilha não confirmou este lançamento.'));
  }
  window.addEventListener('message',receive);
  const timeout=setTimeout(()=>{cleanup();reject(new Error(step+': nenhuma resposta confirmada em 55 segundos. Origem deste aplicativo: '+location.origin+'. Confira APP_ORIGIN, acesso público da implantação e bloqueios do navegador. Os dados locais foram mantidos.'))},55000);
  document.body.append(frame,form);form.submit();
 });
}
export async function transport(item,connection){validateExpense(item);if(item.revision>0||item.location!==undefined||item.category!==undefined){const capability=await exchange(item,connection,'capabilities');if((item.location!==undefined||item.category!==undefined)&&capability.protocol<5)throw new Error('A conexão precisa ser atualizada para gravar Local e Categoria. Consulte Configurações → Geral → Guia de utilização. A despesa continua guardada.');if(item.conversionRequest==='current'&&capability.protocol<4||item.sourceId&&capability.protocol<3)throw new Error('O receptor precisa de uma versão mais recente para esta alteração. Atualize o Código.gs e a implantação existente. A alteração continua guardada.')}return exchange(item,connection)}
export async function downloadSheet(){const connection=await settings();if(!connection)throw new Error('Configure o endereço /exec e a chave em Conectar à planilha.');if(!navigator.onLine)throw new Error('Sem internet. Exibindo a última cópia guardada neste aparelho.');const request={token:crypto.randomUUID()};const capability=await exchange(request,connection,'capabilities');if(capability.protocol<3)throw new Error('Atualize o Código.gs com o pacote Histórico e publique Nova versão no Apps Script para consultar os lançamentos antigos.');const result=await exchange(request,connection,'list');const merged=await mergeSheetExpenses(result.expenses);if(capability.protocol>=4)await scheduleHistoricalConversions();if(capability.protocol>=6){try{const catalogs=await exchange({token:crypto.randomUUID()},connection,'catalogs');await mergeCatalogs(catalogs.catalogs,undefined,catalogs.stamp)}catch(error){merged.catalogError=error.message}}return merged}
// Não exclui despesas. Falha depois do envio continua pendente; mesmo UUID no reenvio.
export async function syncQueue({getItems=allExpenses,getSettings=settings,patch,send=transport,onChange=()=>{}}={}){
 const connection=await getSettings();if(!connection)return {notConfigured:true,sent:0,failed:0};validateConnection(connection);
 const items=(await getItems()).filter(x=>!x.discardedLocally&&x.status!=='synced').sort((a,b)=>a.createdAt-b.createdAt);
 let sent=0,failed=0,failure=null;
 for(const item of items){
  try{
   const result=await send(item,connection);
   if(result?.id!==(item.sourceId||'WEB-'+item.token)||!Number.isInteger(result.row)||result.row<4||result.row>202)throw new Error('Confirmação inválida; mantido no aparelho.');
   if(item.revision>0&&(!(result.protocol>=2)||result.revision!==item.revision))throw new Error('O receptor não confirmou a revisão. Atualize o Apps Script.');
   if(patch)await patch(item.token,{status:'synced',syncedAt:Date.now(),sheetRow:result.row,lastError:''});else await acknowledgeExpense(item,result);sent++;
  }catch(error){if(patch)await patch(item.token,{status:'pending',lastError:String(error.message||error).slice(0,800)});else await acknowledgeExpense(item,null,error);failed++;failure={description:item.description,deleted:item.deleted===true,message:String(error.message||error).slice(0,800)};await onChange();break}
  await onChange();
 }
 return {sent,failed,failure};
}

export async function requestCurrentConversion(item){if(!navigator.onLine)throw new Error('Sem internet. A última conversão foi mantida.');const connection=await settings();if(!connection)throw new Error('Configure a conexão com a planilha antes de atualizar a cotação.');const capability=await exchange({token:crypto.randomUUID()},connection,'capabilities');if(capability.protocol<4)throw new Error('Atualize Código.gs e appsscript.json e publique Nova versão do Apps Script para habilitar a conversão.');await reviseExpense(item,{conversionRequest:'current'})}

/** Diagnóstico somente leitura: não grava lançamentos, não importa histórico e não altera a fila. */
export async function diagnoseConnection(connection,onProgress=()=>{},send=exchange){
 validateConnection(connection);
 if(!navigator.onLine)throw new Error('Sem internet. Conecte o aparelho para testar.');
 const request={token:crypto.randomUUID()};
 onProgress('Verificando resposta e chave do receptor…');
 const capability=await send(request,connection,'capabilities');
 if(!(capability.protocol>=3))throw new Error('Receptor respondeu, mas não suporta consulta do histórico. Atualize a implantação do Apps Script.');
 onProgress('Receptor respondeu. Consultando acesso à aba Despesas 2027…');
 const result=await send(request,connection,'list');
 if(!Array.isArray(result.expenses))throw new Error('O receptor respondeu sem um histórico válido.');
 let catalogCounts;if(capability.protocol>=6){onProgress('Consultando Locais e Categorias compartilhados…');const response=await send(request,connection,'catalogs');catalogCounts={locations:validateCatalog(response.catalogs?.locations).length,categories:validateCatalog(response.catalogs?.categories).length}}
 return {count:result.expenses.length,protocol:capability.protocol,catalogCounts};
}

export function queueSummary(items){
 const queue=items.filter(item=>!item.discardedLocally&&item.status!=='synced');
 return {pending:queue.length,deletedPending:queue.filter(item=>item.deleted).length,synced:items.filter(item=>!item.deleted&&!item.discardedLocally&&item.status==='synced').length};
}



export async function syncCatalogs(connection,send=exchange){
 if(!connection)connection=await settings();
 if(!connection)return {notConfigured:true,sent:0};
 if(!navigator.onLine)throw new Error('Sem internet. Cadastros e alterações continuam guardados neste aparelho.');
 validateConnection(connection);
 try{
  await prepareCatalogSync();
  const request={token:crypto.randomUUID()},capability=await send(request,connection,'capabilities');
  if(capability.protocol<6)throw new Error('Atualize o Código.gs conforme o guia para sincronizar Locais e Categorias com Cad_Locais-Categoria.');
  let response=await send(request,connection,'catalogs');await mergeCatalogs(response.catalogs,undefined,response.stamp);let sent=0;
  const pending=(await readCatalogSync()).pending;
  for(const change of pending){const result=await send({token:crypto.randomUUID(),change},connection,'catalog_change');if(result.operationId!==change.id)throw new Error('O receptor não confirmou esta alteração de cadastro.');await mergeCatalogs(result.catalogs,change.id,result.stamp);sent++}
  return {sent,pending:(await readCatalogSync()).pending.length};
 }catch(error){await catalogFailure(error);throw error}
}
