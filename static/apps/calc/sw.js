// 공학용 계산기: 한 번 연 뒤에는 인터넷이 없어도 열리게(화면 파일만 보관). 새 판이 있으면 항상 새 판을 먼저 받는다.
var C='pf-calc-v1';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['/apps/calc/','/apps/calc/icon-192.png']);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('pf-calc-')===0&&k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf('/apps/calc/')!==0)return;
  e.respondWith(fetch(e.request).then(function(r){if(r&&r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(u.pathname==='/apps/calc/'?'/apps/calc/':e.request,cp);});}return r;}).catch(function(){return caches.match(u.pathname==='/apps/calc/'?'/apps/calc/':e.request);}));
});
