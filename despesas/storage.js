export const DB_NAME='patagonia-2027-offline-v1';
let opening;
export function openDB(){
 if(!opening)opening=new Promise((resolve,reject)=>{
  const request=indexedDB.open(DB_NAME,1);
  request.onupgradeneeded=()=>{const db=request.result;db.createObjectStore('expenses',{keyPath:'token'});db.createObjectStore('settings')};
  request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>{db.close();opening=null};resolve(db)};
  request.onerror=()=>{opening=null;reject(request.error)};
  request.onblocked=()=>{opening=null;reject(new Error('Feche outras abas deste app e tente novamente.'))};
 });
 return opening;
}
// Resolve somente no commit, não no sucesso isolado da requisição.
export async function transaction(store,mode,run){const db=await openDB();return new Promise((resolve,reject)=>{
 const tx=db.transaction(store,mode), object=tx.objectStore(store);let result;
 tx.oncomplete=()=>resolve(result);tx.onabort=()=>reject(tx.error||new Error('Não foi possível gravar no aparelho.'));tx.onerror=()=>{};
 try{const request=run(object);if(request){request.onsuccess=()=>result=request.result}}catch(error){tx.abort();reject(error)}
})}
export const allExpenses=()=>transaction('expenses','readonly',s=>s.getAll());
export const addExpense=item=>transaction('expenses','readwrite',s=>s.add(item));
export const readSetting=key=>transaction('settings','readonly',s=>s.get(key));
export const writeSetting=(key,value)=>transaction('settings','readwrite',s=>s.put(value,key));
export const settings=()=>readSetting('connection');
export function validateProfile(profile){
 if(!profile||typeof profile.name!=='string'||!profile.name.trim()||profile.name.trim().length>80||/[\r\n\x00-\x1f]/.test(profile.name))throw new Error('Informe seu nome, com até 80 caracteres.');
 if(typeof profile.email!=='string'||profile.email.trim().length>254||!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(profile.email.trim()))throw new Error('Informe um e-mail válido.');
 return {name:profile.name.trim(),email:profile.email.trim().toLowerCase()};
}
export const BOOKING_STATUSES=['Comprado','Reservar','Reservado'];
const bookingMarker=/^Status da compra ou reserva: (Comprado|Reservar|Reservado)$/m;
export function bookingStatusOf(p){return p.bookingStatus??p.notes?.match(bookingMarker)?.[1]??''}
export function validateExpense(p){
 if(!p||typeof p!=='object')throw new Error('Despesa inválida.');
 if(typeof p.description!=='string'||!p.description.trim()||p.description.length>200)throw new Error('Informe uma descrição de até 200 caracteres.');
 if(typeof p.notes!=='string'||p.notes.length>2000)throw new Error('Observações: limite de 2.000 caracteres.');
 if(!['ARS','CLP','BRL','USD'].includes(p.currency))throw new Error('Selecione uma moeda válida.');
 if(typeof p.amount!=='string'||!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(p.amount))throw new Error('Use um valor como 125,50 ou 1.250,50.');
 const value=Number(p.amount.replace(/\./g,'').replace(',','.'));
 if(!Number.isFinite(value)||value<=0||value>99999999.99)throw new Error('O valor deve ser maior que zero e até 99.999.999,99.');
 if(typeof p.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(p.date))throw new Error('Data inválida.');
 const ms=Date.parse(p.date+'T00:00:00Z');
 if(!Number.isFinite(ms)||new Date(ms).toISOString().slice(0,10)!==p.date||p.date<'1900-01-01'||p.date>'2100-12-31')throw new Error('Data inválida.');
 if(typeof p.token!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(p.token))throw new Error('Identificador inválido.');
 const classification={};
 for(const key of ['location','category'])if(p[key]!==undefined){if(typeof p[key]!=='string'||p[key].length>120||/[\r\n\x00-\x1f]/.test(p[key]))throw new Error('Local e Categoria devem ter até 120 caracteres, sem quebras de linha.');classification[key]=p[key].trim()}
 const bookingStatus=bookingStatusOf(p);
 if(!['',...BOOKING_STATUSES].includes(bookingStatus))throw new Error('Selecione um status válido.');
 const origin=expenseOrigin(p);
 const notes=p.notes.replace(bookingMarker,'').replace(originMarker,'').trim();
 const author=p.author===undefined?undefined:validateProfile(p.author);
 if(author&&notes.length>1600)throw new Error('Observações: limite de 1.600 caracteres para reservar espaço à identificação.');
 return {description:p.description.trim(),notes,bookingStatus,...classification,amount:p.amount,currency:p.currency,date:p.date,token:p.token.toLowerCase(),...(origin?{origin}:{}),...(author?{author}:{})};
}
// Compatível com o receptor Apps Script já fornecido: autoria vai em W,
// sem acrescentar colunas ou preencher o campo de quem pagou.
export function mutationFields(item){const revision=item.revision??0,baseRevision=item.baseRevision??0;if(!Number.isSafeInteger(revision)||revision<0||!Number.isSafeInteger(baseRevision)||baseRevision<0||baseRevision>revision)throw new Error('Revisão inválida.');if(item.sourceId!==undefined&&!/^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(item.sourceId))throw new Error('ID de origem inválido.');if(item.sourceFingerprint!==undefined&&!/^[a-f0-9]{64}$/.test(item.sourceFingerprint))throw new Error('Conferência da origem inválida.');if(item.conversionRequest!==undefined&&!['','current'].includes(item.conversionRequest))throw new Error('Pedido de conversão inválido.');return {revision,baseRevision,deleted:item.deleted===true,conversionRequest:item.conversionRequest||'',...(item.sourceId?{sourceId:item.sourceId}:{}),...(item.sourceFingerprint?{sourceFingerprint:item.sourceFingerprint}:{})}}
export function payloadForSync(item){if(item.discardedLocally)throw new Error('Registro descartado neste aparelho não pode ser enviado.');const p=validateExpense(item);const parts=[p.notes,p.bookingStatus?'Status da compra ou reserva: '+p.bookingStatus:'',p.origin?'Origem do registro: '+p.origin.platform+' | TPA-'+p.origin.id:'',p.author?`Registrado por: ${p.author.name} <${p.author.email}> (identificação informada)`:''];const notes=parts.filter(Boolean).join('\n\n');if(notes.length>2000)throw new Error('Reduza as observações para incluir a identificação do registro.');return {...p,...mutationFields(item),notes}}
export function validateConnection(p){
 if(!p||!/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(p.endpoint))throw new Error('Informe o endereço /exec do Apps Script.');
 if(typeof p.apiKey!=='string'||p.apiKey.length<32||p.apiKey.length>200)throw new Error('A chave precisa ter entre 32 e 200 caracteres.');
 return {endpoint:p.endpoint,apiKey:p.apiKey};
}
export function payloadKey(p){return JSON.stringify({...validateExpense(p),...mutationFields(p)})}
export async function importExpenses(items,catalogs){
 const clean=items.map(item=>({...validateExpense(item),...mutationFields(item),...conversionCache(item),createdAt:Number.isFinite(item.createdAt)?item.createdAt:Date.now(),status:'pending',lastError:'',...localDiscardFields(item)}));
 const incoming=catalogs?{locations:validateCatalog(catalogs.locations||[]),categories:validateCatalog(catalogs.categories||[])}:null;
 const db=await openDB();return new Promise((resolve,reject)=>{
  const tx=db.transaction(['expenses','settings'],'readwrite'),store=tx.objectStore('expenses'),settings=tx.objectStore('settings');
  tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error||new Error('Backup conflitante ou inválido. Nenhum dado foi alterado.'));tx.onerror=()=>{};
  for(const item of clean){const req=store.get(item.token);req.onsuccess=()=>{const old=req.result;if(old&&payloadKey(old)!==payloadKey(item)){tx.abort();return}if(!old)store.add(item)}}
  if(incoming)for(const kind of ['locations','categories']){const req=settings.get(catalogKey(kind));req.onsuccess=()=>{try{const old=validateCatalog(req.result||[]),known=new Set(old.map(x=>x.toLocaleLowerCase('pt-BR'))),merged=old.concat(incoming[kind].filter(x=>!known.has(x.toLocaleLowerCase('pt-BR'))));settings.put(validateCatalog(merged),catalogKey(kind))}catch{tx.abort()}}}
 });
}
export function updateExpense(token,change){return transaction('expenses','readwrite',store=>{
 const request=store.get(token);request.onsuccess=()=>{if(!request.result){store.transaction.abort();return}store.put({...request.result,...change})};
})}
export function reviseExpense(snapshot,fields,deleted=false){return transaction('expenses','readwrite',store=>{const req=store.get(snapshot.token);req.onsuccess=()=>{const old=req.result;if(!old||old.discardedLocally||payloadKey(old)!==payloadKey(snapshot)){store.transaction.abort();return}const clean=validateExpense({...old,...fields,token:old.token,author:old.author});const financial=['amount','currency','date'].some(k=>clean[k]!==old[k]);store.put({...old,...clean,...(financial?{conversion:null,conversionError:''}:{}),conversionRequest:fields.conversionRequest==='current'?'current':'',deleted,revision:(old.revision??0)+1,baseRevision:old.baseRevision??0,status:'pending',lastError:'',updatedAt:Date.now()})}})}
export function acknowledgeExpense(snapshot,result,error){return transaction('expenses','readwrite',store=>{const req=store.get(snapshot.token);req.onsuccess=()=>{const current=req.result;if(!current||current.discardedLocally)return;const same=(current.revision??0)===(snapshot.revision??0);if(error){if(same)store.put({...current,status:'pending',lastError:String(error.message||error).slice(0,800)});return}store.put({...current,baseRevision:result.revision??0,...(result.fingerprint?{sourceFingerprint:result.fingerprint}:{}),sheetRow:result.row,...(same?{status:'synced',syncedAt:Date.now(),lastError:'',...conversionCache(result)}:{status:'pending'})})}})}
export async function mergeSheetExpenses(items){
 if(!Array.isArray(items)||items.length>199)throw new Error('Histórico inválido.');
 const valid=[],readOnly=[],seen=new Set();
 for(const item of items){if(!item||typeof item.sourceId!=='string'||seen.has(item.sourceId)||!Number.isInteger(item.sheetRow)||item.sheetRow<4||item.sheetRow>202)throw new Error('IDs ou linhas inválidos no histórico.');seen.add(item.sourceId);mutationFields(item);try{valid.push({...validateExpense(item),...mutationFields(item),...conversionCache(item),fromSheet:true,sheetRow:item.sheetRow,createdAt:Date.parse(item.date+'T12:00:00Z'),status:'synced',lastError:''})}catch(error){readOnly.push({...item,status:'synced',readOnly:true,readOnlyReason:'Somente consulta: '+error.message+' Confira esse registro na planilha antes de editar pelo app.'})}}
 await transaction('expenses','readwrite',store=>{for(const item of valid){const req=store.get(item.token);req.onsuccess=()=>{const old=req.result;if(!old||(old.status==='synced'&&(old.revision??0)<=item.revision))store.put({...old,...item,author:item.author||old?.author})}}});
 await writeSetting('sheetReadOnly',readOnly);await writeSetting('sheetFetchedAt',Date.now());return {count:items.length,readOnly:readOnly.length};
}

export function conversionCache(item){const c=item.conversion;if(c===undefined)return {};if(c===null)return {conversion:null,conversionError:String(item.conversionError||'').slice(0,300)};if(!c||!Number.isFinite(c.total)||c.total<0||c.total>1e15||c.rate!==null&&(!Number.isFinite(c.rate)||c.rate<=0)||c.date!==null&&!/^\d{4}-\d{2}-\d{2}$/.test(c.date)||!['BRL','manual','historical','current'].includes(c.mode))throw new Error('Conversão inválida no histórico.');return {conversion:{total:c.total,rate:c.rate,date:c.date,mode:c.mode,source:String(c.source||'').slice(0,80),requestedDate:c.requestedDate||null},conversionError:String(item.conversionError||'').slice(0,300)}}
export async function scheduleHistoricalConversions(){const now=new Date(),today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');for(const item of await allExpenses())if(item.status==='synced'&&!item.deleted&&item.currency!=='BRL'&&!item.conversion&&item.date<=today)await reviseExpense(item,{})}

export function canDiscardMissing(item){return !!item&&!item.discardedLocally&&item.status==='pending'&&String(item.lastError||'').includes('Lançamento original não encontrado.')}
export function localDiscardFields(item){return item.discardedLocally===true?{discardedLocally:true,deleted:true,status:'discarded',discardedAt:Number.isFinite(item.discardedAt)?item.discardedAt:Date.now()}:{}}
export function discardMissingExpense(snapshot){
 return transaction('expenses','readwrite',store=>{
  const request=store.get(snapshot.token);
  request.onsuccess=()=>{
   const old=request.result;
   if(!canDiscardMissing(old)||payloadKey(old)!==payloadKey(snapshot)){store.transaction.abort();return}
   store.put({...old,discardedLocally:true,deleted:true,status:'discarded',discardedAt:Date.now(),updatedAt:Date.now()});
  };
 });
}

export const RESET_EPOCH='despesas-2026-12-22-reinicio-1';
export async function resetExpensesOnce(){
 const db=await openDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['expenses','settings'],'readwrite'),expenses=tx.objectStore('expenses'),settings=tx.objectStore('settings');
  let count=0,didReset=false;
  tx.oncomplete=()=>resolve({didReset,count});
  tx.onabort=()=>reject(tx.error||new Error('Não foi possível preparar o reinício. Nenhum lançamento foi removido.'));
  tx.onerror=()=>{};
  const epoch=settings.get('resetEpoch');
  epoch.onsuccess=()=>{
   if(epoch.result===RESET_EPOCH)return;
   const all=expenses.getAll();
   all.onsuccess=()=>{
    const cached=settings.get('sheetReadOnly');
    cached.onsuccess=()=>{
     const rows=all.result||[];
     count=rows.length;
     settings.put({type:'patagonia-2027-backup',version:1,exportedAt:new Date().toISOString(),expenses:rows,sheetReadOnly:cached.result||[],resetEpoch:RESET_EPOCH},'beforeResetBackup');
     expenses.clear();
     for(const key of ['sheetReadOnly','sheetFetchedAt','draft'])settings.delete(key);
     settings.put(RESET_EPOCH,'resetEpoch');
     didReset=true;
    };
   };
  };
 });
}

const ORIGIN_PLATFORMS=['Android','Windows','iOS','macOS','Linux','Outro'];
const originMarker=/^Origem do registro: (Android|Windows|iOS|macOS|Linux|Outro) \| TPA-([A-F0-9]{32})$/m;
export function expenseOrigin(item){
 const match=String(item.notes||'').match(originMarker);
 const origin=item.origin??(match?{platform:match[1],id:match[2]}:undefined);
 if(origin===undefined)return undefined;
 if(!origin||!ORIGIN_PLATFORMS.includes(origin.platform)||!/^([A-F0-9]{32})$/.test(origin.id))throw new Error('Identificação de origem inválida.');
 return {platform:origin.platform,id:origin.id};
}
export function devicePlatform(ua){
 return /Android/i.test(ua)?'Android':/iPhone|iPad|iPod/i.test(ua)?'iOS':/Windows/i.test(ua)?'Windows':/Macintosh|Mac OS/i.test(ua)?'macOS':/Linux/i.test(ua)?'Linux':'Outro';
}
export function originLabel(item){const origin=expenseOrigin(item);return origin?origin.platform+' · TPA-'+origin.id.slice(0,8):''}
export async function ensureDeviceOrigin(){
 const db=await openDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('settings','readwrite'),store=tx.objectStore('settings');let origin;
  tx.oncomplete=()=>resolve(origin);tx.onabort=()=>reject(tx.error||new Error('Não foi possível guardar a identificação deste aparelho.'));tx.onerror=()=>{};
  const req=store.get('deviceOrigin');
  req.onsuccess=()=>{try{origin=req.result?expenseOrigin({origin:req.result}):{platform:devicePlatform(navigator.userAgent||''),id:crypto.randomUUID().replace(/-/g,'').toUpperCase()};if(!req.result)store.put(origin,'deviceOrigin')}catch{tx.abort()}};
 });
}


export function validateCatalog(items){
 if(!Array.isArray(items)||items.length>200)throw new Error('Cada cadastro aceita até 200 opções.');
 const seen=new Set();return items.map(value=>{if(typeof value!=='string'||!value.trim()||value.length>120||/[\r\n\x00-\x1f]/.test(value))throw new Error('Informe um nome de até 120 caracteres.');const clean=value.trim(),key=clean.toLocaleLowerCase('pt-BR');if(seen.has(key))throw new Error('Esse nome já está cadastrado.');seen.add(key);return clean});
}
export function catalogKey(kind){if(!['locations','categories'].includes(kind))throw new Error('Cadastro inválido.');return 'catalog:'+kind}
export async function readCatalog(kind){return validateCatalog(await readSetting(catalogKey(kind))||[])}
export async function writeCatalog(kind,items){return writeSetting(catalogKey(kind),validateCatalog(items))}
export async function exportCatalogs(){return {locations:await readCatalog('locations'),categories:await readCatalog('categories')}}

export async function resetDeviceExpenses(){
 const db=await openDB();return new Promise((resolve,reject)=>{
  const tx=db.transaction(['expenses','settings'],'readwrite'),expenses=tx.objectStore('expenses'),settings=tx.objectStore('settings');let count=0;
  tx.oncomplete=()=>resolve(count);tx.onabort=()=>reject(tx.error||new Error('Não foi possível reiniciar. Dados preservados.'));tx.onerror=()=>{};
  const req=expenses.getAll();req.onsuccess=()=>{const rows=req.result||[];count=rows.length;const catalogs={};let waiting=2;for(const kind of ['locations','categories']){const lookup=settings.get(catalogKey(kind));lookup.onsuccess=()=>{try{catalogs[kind]=validateCatalog(lookup.result||[]);if(--waiting)return;const archive={type:'patagonia-2027-backup',version:1,exportedAt:new Date().toISOString(),expenses:rows,catalogs};settings.put(archive,'lastManualResetBackup');settings.put(archive,'manualResetArchive:'+Date.now()+':'+crypto.randomUUID());expenses.clear();for(const key of ['sheetReadOnly','sheetFetchedAt','draft'])settings.delete(key)}catch{tx.abort()}}}};
 });
}
