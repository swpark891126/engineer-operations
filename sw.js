/* Power Desk 3.0.0 Azure. Never persist authenticated app, API or auth responses. */
const VERSION='power-desk-v3.0.0-azure';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('engineer-desk-')||k.startsWith('power-desk-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(url.origin!==self.location.origin||event.request.method!=='GET')return;if(url.pathname.startsWith('/api/')||url.pathname.startsWith('/.auth/'))return;event.respondWith(fetch(new Request(event.request,{cache:'no-store'})));});
