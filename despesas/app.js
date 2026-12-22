import {setupSettings} from './settings.js';
import {renderTotals} from './totals.js';
import {setupReview} from './review.js';
import {prepareCatalogSync,validateCatalog,exportCatalogs,ensureDeviceOrigin,resetExpensesOnce,addExpense,allExpenses,writeSetting,readSetting,validateExpense,validateConnection,importExpenses,validateProfile} from './storage.js';
import {syncCatalogs,syncQueue,diagnoseConnection,queueSummary} from './sync.js';
const $=id=>document.getElementById(id),form=$('expenseForm'),fields=['description','amount','date','notes','bookingStatus','location','category'];let resetting=false,diagnosing=false,syncing=false,saving=false,draftTimer,draftWrites=Promise.resolve(),available=false,swReady=false;
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
let profile=null;
function showIdentity(edit=false){$('identityGate').hidden=!!profile&&!edit;$('identityCard').hidden=!profile||edit;form.hidden=!profile||edit;if(!profile||edit)void preferences.open('general');if(profile){$('identityLabel').textContent=`${profile.name} · ${profile.email}`;$('personName').value=profile.name;$('personEmail').value=profile.email}}
$('identityForm').addEventListener('submit',async event=>{event.preventDefault();if(!available){message('identityNotice','O armazenamento ainda não está disponível.',true);return}const button=$('identitySave');button.disabled=true;try{const selected=validateProfile({name:$('personName').value,email:$('personEmail').value});await writeSetting('profile',selected);profile=selected;showIdentity();message('identityNotice','');$('settingsDialog').close();$('description').focus()}catch(error){message('identityNotice',error.message,true)}finally{button.disabled=false}});
$('changePerson').addEventListener('click',()=>{showIdentity(true);$('personName').focus()});
function message(id,text,error=false){if(id==='syncNotice'&&$('settingsDialog').open)id='settingsNotice';$(id).textContent=text;$(id).className='message'+(error?' error':'')}
function formValue(){return {...Object.fromEntries(fields.map(id=>[id,$(id).value.trim()])),currency:form.querySelector('[name="currency"]:checked').value}}
function formBusy(on){saving=on;$('save').disabled=on;form.querySelectorAll('input,textarea,select').forEach(el=>el.disabled=on)}
async function render(){
 const saved=await allExpenses(),items=saved.filter(item=>!item.deleted&&!item.discardedLocally).sort((a,b)=>b.createdAt-a.createdAt),summary=queueSummary(saved),pending=summary.pending;
 $('counts').textContent=`${pending} pendente${pending===1?'':'s'} · ${summary.synced} sincronizado${summary.synced===1?'':'s'}`;
 $('pendingDeletionHint').hidden=!summary.deletedPending;
 $('pendingDeletionHint').textContent=summary.deletedPending+' exclusão(ões) ainda aguarda(m) envio. Para conferir, abra Conferir lançamentos e selecione Excluídos em Mostrar.';
 renderTotals($('expenseTotals'),items);
 $('expenses').replaceChildren();
 if(!items.length){const li=document.createElement('li');li.textContent='Nenhum lançamento ativo neste aparelho.';$('expenses').append(li)}
 for(const item of items)$('expenses').append(review.cardFor(item));
 window.dispatchEvent(new Event('patagonia-render'));
}
const review=setupReview(async()=>{await render();void synchronize()});
const preferences=setupSettings({onCatalogChange:()=>{void synchronizeCatalogLists()},onCatalogSync:synchronizeCatalogLists,beforeReset:async()=>{if(saving||syncing||diagnosing)throw new Error('Aguarde o salvamento, envio ou teste de conexão terminar.');resetting=true;clearTimeout(draftTimer);await draftWrites},afterReset:()=>{resetting=false},onReset:async()=>{form.reset();$('date').value=today();await render();message('syncNotice','Fila local reiniciada. A planilha foi mantida.')}});
function queueDraft(value){draftWrites=draftWrites.catch(()=>{}).then(()=>writeSetting('draft',value));return draftWrites}
form.addEventListener('input',()=>{if(!available)return;clearTimeout(draftTimer);draftTimer=setTimeout(()=>queueDraft(formValue()).catch(()=>message('notice','Não foi possível guardar o rascunho. Confira o espaço disponível.',true)),300)});
form.addEventListener('submit',async event=>{
 event.preventDefault();if(saving||!available)return;
 if(!profile){showIdentity();return}
 formBusy(true);
 let item;try{const author=validateProfile(await readSetting('profile'));profile=author;showIdentity();item={...validateExpense({...formValue(),author,origin:await ensureDeviceOrigin(),token:crypto.randomUUID()}),status:'pending',createdAt:Date.now(),lastError:''}}catch(error){message('notice',error.message,true);formBusy(false);return}
 formBusy(true);let committed=false;
 try{
  await addExpense(item);committed=true; // Somente agora a despesa existe de forma durável.
  clearTimeout(draftTimer);form.reset();$('date').value=today();
  message('notice','✓ Guardado neste celular. Aguardando confirmação da planilha.');
  try{await queueDraft(null)}catch{message('notice','✓ Despesa guardada. Não foi possível limpar o rascunho anterior; evite lançá-lo novamente.',true)}
  try{await render()}catch{message('notice','✓ Despesa guardada. Reabra o app para atualizar a lista.',true)}
  void ensureStorage();void synchronize();
 }catch(error){message('notice',committed?'Despesa guardada. Reabra o app para conferir.':'Não foi possível guardar no celular. Seus campos foram mantidos. '+error.message,true)}
 finally{formBusy(false)}
});
function connection(){ const mode=navigator.onLine?'Online':'Offline'; $('modeLabel').textContent=mode; document.title='Patagônia 2027 · '+mode; $('connection').textContent=navigator.onLine?'Online · envio sujeito à confirmação':'Offline · guardando no celular'}
async function synchronize(){
 if(resetting||diagnosing||syncing||!available)return;
 if(!navigator.onLine){message('syncNotice','Sem internet. Os lançamentos continuam guardados neste celular.');return}
 syncing=true;$('sync').disabled=true;message('syncNotice','Conferindo e enviando pendências…');
 try{
  const run=async()=>{let catalogs,catalogError='';try{catalogs=await syncCatalogs()}catch(error){catalogError=error.message}const result=await syncQueue({onChange:render});return {...result,catalogs,catalogError}};
  const result=navigator.locks?await navigator.locks.request('patagonia-sync',{ifAvailable:true},lock=>lock?run():null):await run();
  if(!result)message('syncNotice','Outra aba está sincronizando.');
  else if(result.notConfigured)message('syncNotice','Despesas guardadas. Configure a conexão com a planilha para sincronizar.');
  else if(result.failed)message('syncNotice','Envio interrompido em “'+(result.failure?.description||'lançamento')+'”: '+(result.failure?.message||'Confira o motivo na lista.')+(result.failure?.deleted?' Este lançamento está em Conferir lançamentos → Mostrar → Excluídos.':'')+' Os demais lançamentos continuam guardados.',true);
  else message('syncNotice',result.sent?`✓ ${result.sent} lançamento(s) confirmado(s) pela planilha.`:'Nenhuma pendência para enviar.');
  if(result?.catalogs?.sent&&!result.failed){const id=$('settingsDialog').open?'settingsNotice':'syncNotice';message(id,$(id).textContent+' '+result.catalogs.sent+' alteração(ões) de cadastro confirmada(s).')}
  if(result?.catalogError){const id=$('settingsDialog').open?'settingsNotice':'syncNotice';message(id,$(id).textContent+' Cadastros: '+result.catalogError,true)}
  await preferences.populate();
 }catch(error){message('syncNotice','Não foi possível sincronizar. As cópias locais foram mantidas. '+error.message,true)}
 finally{syncing=false;$('sync').disabled=false}
}
async function synchronizeCatalogLists(){
 if(syncing||diagnosing||resetting){message('settingsNotice','Aguarde o envio ou teste atual terminar e tente novamente.',true);return}
 syncing=true;$('sync').disabled=true;message('settingsNotice','Consultando e enviando Locais e Categorias…');
 try{const run=()=>syncCatalogs(),result=navigator.locks?await navigator.locks.request('patagonia-sync',{ifAvailable:true},lock=>lock?run():null):await run();
  if(!result)message('settingsNotice','Outra aba está sincronizando. Tente novamente em instantes.',true);
  else if(result.notConfigured)message('settingsNotice','Cadastros guardados. Configure e salve a conexão na aba Geral para sincronizar.');
  else message('settingsNotice','Cadastros consultados na planilha. '+result.sent+' alteração(ões) confirmada(s).'+(result.pending?' Ainda há '+result.pending+' pendência(s).':''));
 }catch(error){message('settingsNotice',error.message,true)}finally{syncing=false;$('sync').disabled=false;await preferences.populate()}
}
$('sync').addEventListener('click',synchronize);
$('testConnection').addEventListener('click',async()=>{
 if(resetting||diagnosing)return;
 if(syncing){message('connectionTestNotice','Aguarde o envio atual terminar e tente o teste novamente.',true);return}
 diagnosing=true;$('testConnection').disabled=true;$('sync').disabled=true;
 const update=text=>message('connectionTestNotice',text);
 try{
  const config=validateConnection({endpoint:$('endpoint').value.trim(),apiKey:$('apiKey').value.trim()});
  const run=()=>diagnoseConnection(config,update);
  const result=navigator.locks?await navigator.locks.request('patagonia-sync',{ifAvailable:true},lock=>lock?run():null):await run();
  if(!result)throw new Error('Outra aba está usando a conexão. Aguarde e tente novamente.');
  update('✓ Conexão e consulta confirmadas. '+result.count+' lançamento(s) encontrado(s) na planilha. Nenhuma despesa foi criada ou alterada. O teste usou os campos acima; salve a conexão se os modificou.'+(result.catalogCounts?' '+result.catalogCounts.locations+' local(is) e '+result.catalogCounts.categories+' categoria(s) consultados.':'')+(result.protocol<6?' Atualize o receptor conforme o guia para sincronizar os cadastros compartilhados.':' Cadastros compartilhados habilitados.'));
 }catch(error){message('connectionTestNotice',String(error.message||error)+' Nenhum lançamento foi enviado pelo teste.',true)}
 finally{diagnosing=false;$('testConnection').disabled=false;$('sync').disabled=false}
});
$('generateKey').addEventListener('click',()=>{if($('apiKey').value){message('syncNotice','Já existe uma chave preenchida. Use a mesma chave configurada no Apps Script.',true);return}$('apiKey').value=(crypto.randomUUID()+crypto.randomUUID()).replace(/-/g,'');$('apiKey').type='text';$('showKey').textContent='Ocultar chave';message('syncNotice','Copie a chave gerada para SYNC_KEY nas propriedades do Apps Script. Depois salve a conexão neste aparelho.')});
$('showKey').addEventListener('click',()=>{const show=$('apiKey').type==='password';$('apiKey').type=show?'text':'password';$('showKey').textContent=show?'Ocultar chave':'Mostrar chave'});
window.addEventListener('online',()=>{connection();void synchronize()});window.addEventListener('offline',connection);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){connection();if(available){void render();void synchronize()}}else if(available&&!saving){clearTimeout(draftTimer);void queueDraft(formValue()).catch(()=>{})}});
setInterval(()=>{if(!document.hidden&&navigator.onLine)void synchronize()},60000);
$('settingsForm').addEventListener('submit',async e=>{
 e.preventDefault();try{const config=validateConnection({endpoint:$('endpoint').value.trim(),apiKey:$('apiKey').value.trim()});await writeSetting('connection',config);message('syncNotice','Conexão guardada neste celular.');message('connectionTestNotice','Conexão salva neste aparelho.');void synchronize()}catch(error){message('syncNotice',error.message,true)}
});
$('exportBeforeReset').addEventListener('click',async()=>{
 try{
  const backup=await readSetting('lastManualResetBackup')||await readSetting('beforeResetBackup');if(!backup)throw new Error('Nenhum backup anterior encontrado neste aparelho.');
  const url=URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:'application/json'})),link=document.createElement('a');
  link.href=url;link.download='patagonia-backup-antes-reinicio-'+backup.exportedAt.slice(0,10)+'.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  message('syncNotice','Backup anterior exportado. Guarde para consulta; importar esse arquivo recolocará os registros antigos no controle.');
 }catch(error){message('syncNotice','Falha ao exportar backup anterior: '+error.message,true)}
});
$('export').addEventListener('click',async()=>{
 try{const backup={type:'patagonia-2027-backup',version:1,exportedAt:new Date().toISOString(),expenses:await allExpenses(),catalogs:await exportCatalogs()};const url=URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download=`patagonia-backup-${today()}.json`;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);message('syncNotice','Backup gerado. Confira o arquivo em Downloads ou Arquivos e guarde uma cópia fora deste aparelho.')}catch(error){message('syncNotice','Falha ao exportar: '+error.message,true)}
});
$('import').addEventListener('change',async event=>{
 const file=event.target.files[0];if(!file)return;
 try{if(file.size>5*1024*1024)throw new Error('Arquivo muito grande. Limite: 5 MB.');const data=JSON.parse(await file.text());if(data.type!=='patagonia-2027-backup'||data.version!==1||!Array.isArray(data.expenses)||data.expenses.length>5000)throw new Error('Formato de backup inválido.');if(data.catalogs){validateCatalog(data.catalogs.locations||[]);validateCatalog(data.catalogs.categories||[])}await importExpenses(data.expenses,data.catalogs);await prepareCatalogSync();await preferences.populate();await render();message('syncNotice','Backup importado. Os identificadores originais foram mantidos para evitar duplicações.');void synchronize()}catch(error){message('syncNotice','Não foi possível importar. Nada foi sobrescrito. '+error.message,true)}finally{event.target.value=''}
});
async function ensureStorage(){
 try{const persistent=await navigator.storage?.persist?.();$('storageNotice').textContent=persistent?'Armazenamento persistente concedido pelo navegador. Mantenha também seu backup.':'O navegador não garantiu armazenamento persistente. Mantenha backups das pendências.'}catch{$('storageNotice').textContent='Mantenha um backup das pendências antes de limpar dados do site.'}
}
async function prepareOffline(){
 if(!('serviceWorker' in navigator)){ $('offlineReady').textContent='Este navegador não permite preparar o app offline';return}
 try{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready;swReady=true;$('offlineReady').textContent='✓ Pronto para abrir offline'}catch{$('offlineReady').textContent='Offline não preparado · abra com internet e tente novamente'}
}
async function init(){
 connection();$('date').value=today();
 try{
  const reset=await resetExpensesOnce();
  const oldBackup=await readSetting('lastManualResetBackup')||await readSetting('beforeResetBackup');$('exportBeforeReset').hidden=!oldBackup?.expenses?.length;
  if(reset.didReset)message('resetNotice','Controle reiniciado neste aparelho. Os registros anteriores foram arquivados em Backup anterior ao reinício. Nome e conexão foram mantidos.');
  await allExpenses();available=true;
  try{profile=validateProfile(await readSetting('profile'))}catch{profile=null}showIdentity();
  const config=await readSetting('connection');if(config){$('endpoint').value=config.endpoint;$('apiKey').value=config.apiKey}
  await prepareCatalogSync();await preferences.populate();
  const draft=await readSetting('draft');if(draft){for(const id of fields)if(typeof draft[id]==='string'){const el=$(id);if(el.tagName==='SELECT'&&draft[id]&&![...el.options].some(o=>o.value===draft[id]))el.add(new Option(draft[id],draft[id]));el.value=draft[id]};const currency=form.querySelector(`[name="currency"][value="${['ARS','CLP','BRL','USD'].includes(draft.currency)?draft.currency:'BRL'}"]`);currency.checked=true}
  await render();void synchronize();
 }catch(error){formBusy(true);$('identityGate').hidden=false;$('identitySave').disabled=true;message('identityNotice','O armazenamento deste navegador está indisponível. Não é seguro lançar despesas aqui. Use o navegador normal e confira o espaço livre. '+error.message,true);void preferences.open('general')}
 void prepareOffline();
}
void init();


