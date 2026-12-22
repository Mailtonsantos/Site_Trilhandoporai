const CACHE='patagonia-despesas-v26';
const FILES=['./','./styles.css','./app.js','./storage.js','./sync.js','./review.js','./totals.js','./settings.js','./guia.html','./guia.md','./manifest.webmanifest','./icon.svg'];
// A hospedagem redireciona index.html para /. Respostas reconstruídas não
// carregam o indicador de redirect, que invalida navegações no Chrome.
async function cleanResponse(response){
 if(!response.ok||response.type==='opaque'||response.type==='opaqueredirect')throw new Error('Resposta inválida para o cache offline.');
 const headers=new Headers(response.headers);headers.delete('content-encoding');headers.delete('content-length');
 return new Response(await response.arrayBuffer(),{status:response.status,statusText:response.statusText,headers});
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await Promise.all(FILES.map(async file=>{const url=new URL(file,self.registration.scope).href;const response=await fetch(url,{cache:'reload',credentials:'same-origin',redirect:'follow'});await cache.put(url,await cleanResponse(response))}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('patagonia-despesas-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
 if(event.request.mode==='navigate'){
  const root=new URL('./',self.registration.scope),index=new URL('./index.html',self.registration.scope);
  if(url.pathname===root.pathname||url.pathname===index.pathname){
   event.respondWith((async()=>{const cache=await caches.open(CACHE);const shell=await cache.match(root.href);if(shell)return cleanResponse(shell);return cleanResponse(await fetch(event.request.url,{credentials:'same-origin',redirect:'follow'}))})());return;
  }
  // Documentos e downloads recebem o próprio recurso, nunca o formulário.
  if(FILES.some(file=>new URL(file,self.registration.scope).pathname===url.pathname)){
   event.respondWith((async()=>{const cache=await caches.open(CACHE),cached=await cache.match(new URL(url.pathname,self.location.origin).href);return cached?cleanResponse(cached):fetch(event.request)})());
  }
  return;
 }
 if(FILES.some(file=>new URL(file,self.registration.scope).pathname===url.pathname))event.respondWith((async()=>{const cached=await caches.match(event.request,{ignoreSearch:true});return cached||fetch(event.request)})());
});


