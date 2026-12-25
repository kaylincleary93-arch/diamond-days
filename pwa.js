'use strict';
(function(){
 const status=document.getElementById('pwaStatus');
 function say(t){if(status)status.textContent=t}
 if(!('serviceWorker' in navigator)||!window.isSecureContext){say('Offline installation needs HTTPS (or localhost for testing).');return}
 say('Preparing offline copy… keep this page open.');
 let timeout=setTimeout(()=>say('Still preparing offline copy. Stay online and reopen Help to check.'),30000);
 navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready).then(async reg=>{
  clearTimeout(timeout);
  const result=await fetch('./offline-files.json',{cache:'no-store'}).then(r=>r.json()).catch(()=>null);
  if(!result){say('Offline worker ready; cache completeness could not be checked.');return}
  const cache=await caches.open(result.cachePrefix+reg.scope+':'+result.version);
  const tests=await Promise.all(result.files.map(f=>cache.match(new URL(f,reg.scope).href)));
  say(tests.every(Boolean)?'✓ Offline ready — all 20 pages cached.':'Offline copy incomplete. Stay online and reload.');
 }).catch(e=>{clearTimeout(timeout);say('Offline setup unavailable. Painting may still work online.');window.DDNote&&window.DDNote(e.message||String(e))});
})();
