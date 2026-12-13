
/* Service-worker hygiene: the standalone deployment ships sw.js v2, which
   never intercepts cross-origin API traffic. Register it here so every
   visitor gets it, and purge any pre-v2 Cache Storage cache on load — the
   old v1 worker cached Supabase GET reads under a cache name that never
   changed, which froze signed-in users' server data at its first-read
   state while writes kept working. */
try{
  if("serviceWorker" in navigator&&window.fetch){fetch("./sw.js",{method:"HEAD"}).then(function(r){if(r.ok)navigator.serviceWorker.register("./sw.js").catch(function(){});}).catch(function(){});}
  if(window.caches&&caches.keys){caches.keys().then(function(ks){ks.forEach(function(k){if(k!=="intuition-lab-v2")caches.delete(k);});}).catch(function(){});}
}catch(e){}
