// Keeps Stride's own files on the device. Health numbers never pass through here.
const V='stride-1d01e34a26',OCR='stride-ocr-1',F=['./','manifest.json','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('stride-')&&n!=V&&n!=OCR).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('push',e=>{let t={};try{t=e.data.json()}catch(x){}e.waitUntil(self.registration.showNotification(t.title||'Check-in day.',{body:t.body||'The tape wants a word.',tag:'check-in',icon:'icon-192.png'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l[0];if(!c)return clients.openWindow('./#body');c.postMessage('body');return c.focus()}))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||!u.href.startsWith(registration.scope))return;
 if(r.mode=='navigate')return e.respondWith(caches.match('./',{cacheName:V}).then(h=>h||fetch(r)));
 const ocr=u.pathname.includes('/ocr/');
 e.respondWith(caches.match(r,{cacheName:ocr?OCR:V}).then(h=>h||fetch(r).then(a=>{if(ocr&&a.ok){const c=a.clone();e.waitUntil(caches.open(OCR).then(k=>k.put(r,c)))}return a})))});
