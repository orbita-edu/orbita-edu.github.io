
/* ================= STABILITY SAFETY NET — loads FIRST, on purpose =================
   Registered before every other script on the page so no later failure can
   slip past it. Three jobs, all deliberately quiet on the happy path:
   1) window 'error' + 'unhandledrejection' handlers that only LOG — unless
      the failure actually left the app blank (no visible screen, or the boot
      splash wedged), in which case a recovery card is shown. A minor error
      that does not break rendering never pops UI at the user.
   2) safeMap(): the per-item list guard used by the long list builders —
      one row whose render throws is skipped (and logged); the list lives.
   3) A boot watchdog keyed on boot PROGRESS, not a fixed deadline: the
      boot path beats a heartbeat at every awaited server step (sbCall),
      and the watchdog only shows the recovery card when the boot has
      made NO progress for a full stall window (20s — longer than the
      longest single awaited step, sbCall's 15s timeout, so one slow
      fetch can never trip it), or when the whole boot passes a 60s
      ceiling after the document finished loading. A slow-but-progressing
      session restore therefore never sees the card; a genuinely wedged
      boot (no step ever resolves) still does. And if the card was shown
      and the boot then completes, boot completion retracts it — a
      finished restore never leaves the overlay standing over a working
      app. (The previous fixed ~6s deadline fired spuriously on exactly
      that: a teacher restore whose sequential hydration reads took
      longer than 6s on a real connection, then completed and rendered
      the workspace correctly BEHIND the card, which nothing removed.) */
(function(){
  "use strict";
  var T0=Date.now();
  window.__ilBootDone=false;
  /* boot-progress heartbeat: the boot/restore path calls __ilBootBeat()
     as each awaited step STARTS (sbCall wraps every server read of the
     restore: session, profile, ledgers, progress, purchases, invites),
     so a restore that is still working keeps beating at least once per
     step. The watchdog below reads this clock — never a fixed deadline. */
  window.__ilBootLastBeat=T0;
  window.__ilBootBeat=function(){window.__ilBootLastBeat=Date.now();};
  window.__ilHideRecovery=function(){
    try{var d=document.getElementById("ilRecovery");if(d)d.remove();}catch(e){}
  };
  var IL_STALL_MS=20000,IL_CEIL_MS=60000,ilLoadedAt=0;
  function bootStalled(){return Date.now()-window.__ilBootLastBeat>IL_STALL_MS;}
  window.safeMap=function(arr,fn){
    var out=[];
    if(!arr||typeof arr.length!=="number")return out;
    for(var i=0;i<arr.length;i++){
      try{out.push(fn(arr[i],i,arr));}
      catch(e){try{console.error("[stability] list item skipped:",e);}catch(_){}}
    }
    return out;
  };
  function langEn(){try{return document.documentElement.lang==="en";}catch(e){return false;}}
  function appBlank(){
    var on=document.querySelector(".screen.on");
    if(!on)return true;
    if(!on.textContent||!String(on.textContent).trim())return true;
    return false;
  }
  function splashUp(){
    var sp=document.getElementById("bootSplash");
    if(!sp)return false;
    if(sp.style.display==="none")return false;
    try{return getComputedStyle(sp).display!=="none";}catch(e){return true;}
  }
  window.__ilShowRecovery=function(){
    try{
      if(!document.body){setTimeout(function(){window.__ilShowRecovery();},600);return;}
      if(document.getElementById("ilRecovery"))return;
      var sp=document.getElementById("bootSplash");if(sp)sp.style.display="none";
      var en=langEn();
      var d=document.createElement("div");d.id="ilRecovery";d.setAttribute("role","alert");
      d.style.cssText="position:fixed;inset:0;z-index:4000;display:flex;align-items:center;justify-content:center;padding:20px;background:var(--bg,#f2f5f4)";
      d.innerHTML='<div style="max-width:420px;width:100%;background:var(--surface,#ffffff);color:var(--ink,#15222b);border:1px solid var(--line,#d8e0dc);border-radius:14px;box-shadow:0 2px 10px rgba(16,42,50,.12);padding:22px;text-align:center">'
        +'<h2 style="margin:0 0 8px;font-size:1.15rem">'+(en?"Something unexpected happened":"حصلت مشكلة غير متوقعة")+'</h2>'
        +'<p style="margin:0 0 16px;color:var(--muted,#5b6d77);font-size:.95rem;line-height:1.7">'+(en?"The app hit an unexpected error. Reloading usually fixes it — your saved progress is not affected.":"الموقع واجه خطأ غير متوقع. إعادة التحميل بتحل المشكلة غالبًا — وتقدّمك المحفوظ مش هيتأثر.")+'</p>'
        +'<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">'
        +'<button id="ilRecReload" style="background:var(--teal,#2f5d5a);color:#fff;border:0;border-radius:10px;padding:10px 18px;font:inherit;font-weight:700;cursor:pointer">'+(en?"Reload":"إعادة التحميل")+'</button>'
        +'<button id="ilRecHome" style="background:transparent;color:var(--ink,#15222b);border:1px solid var(--line,#d8e0dc);border-radius:10px;padding:10px 18px;font:inherit;font-weight:600;cursor:pointer">'+(en?"Back to Home":"العودة للرئيسية")+'</button>'
        +'</div></div>';
      document.body.appendChild(d);
      document.getElementById("ilRecReload").onclick=function(){location.reload();};
      document.getElementById("ilRecHome").onclick=function(){
        try{
          d.remove();
          var signed=(typeof SESSION!=="undefined"&&SESSION&&SESSION.mode&&SESSION.mode!=="none");
          if(typeof showScreen==="function")showScreen(signed?"scr-home":"scr-login");
          else location.reload();
        }catch(e){location.reload();}
      };
    }catch(e){}
  };
  function checkAfterError(){
    setTimeout(function(){
      try{
        if(appBlank())window.__ilShowRecovery();
        /* splash still up after an error: only a STALLED boot (no step
           has beaten for a full stall window) means trouble — a slow
           restore that is still fetching is progressing, not crashed,
           and must never be carded for a stray rejection on the way */
        else if(splashUp()&&!window.__ilBootDone&&bootStalled())window.__ilShowRecovery();
      }catch(e){}
    },350);
  }
  window.addEventListener("error",function(e){
    if(!e||!e.message)return; /* resource-load errors (img/script) are not app crashes */
    try{console.error("[stability] uncaught error:",e.message,e.error||"");}catch(_){}
    checkAfterError();
  });
  window.addEventListener("unhandledrejection",function(e){
    try{console.error("[stability] unhandled rejection:",e&&e.reason);}catch(_){}
    checkAfterError();
  });
  /* boot watchdog: keyed on boot PROGRESS. It ticks once a second and:
       • the moment boot completion is observed, it RETRACTS the recovery
         card if one is standing and stops — a restore that finishes late
         (after a stall already carded it) takes its card down with it;
       • while the document itself is still loading, the page is by
         definition still arriving — that counts as progress, so a slow
         download of the page can never be mistaken for a wedged boot;
       • otherwise it cards the boot only when it has demonstrably
         stalled: no heartbeat for IL_STALL_MS (20s — beyond the longest
         single awaited step, sbCall's 15s timeout + retry backoff, so a
         slow-but-working restore keeps beating and is never carded), or
         the boot as a whole passes IL_CEIL_MS (60s) after the document
         finished loading — a restore that never resolves surfaces the
         recovery card either way, just never a healthy one. */
  var ilWatch=setInterval(function(){
    try{
      if(window.__ilBootDone){window.__ilHideRecovery();clearInterval(ilWatch);return;}
      if(document.readyState==="loading"){window.__ilBootBeat();return;}
      if(!ilLoadedAt)ilLoadedAt=Date.now();
      if(bootStalled()||Date.now()-ilLoadedAt>IL_CEIL_MS)window.__ilShowRecovery();
    }catch(e){}
  },1000);
})();
