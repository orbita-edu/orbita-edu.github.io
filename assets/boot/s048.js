
/* ================= STABILITY: PER-SCREEN CONTAINMENT (wraps the router LAST) =================
   The final showScreen wrapper: every screen navigation runs the whole
   existing chain inside a try/catch. If a screen's render throws, the user
   gets an in-app error card ON that screen («تعذّر عرض هذه الشاشة» + Retry +
   Back to Home) instead of a blank or half-broken page — and because
   showScreen itself survives, navigation to every other screen keeps
   working afterwards. On the happy path this wrapper changes nothing: it
   calls the previous chain exactly as before and returns. */
(function(){
  "use strict";
  /* NOTE — boot completion is deliberately NOT inferred in this block. An
     earlier version wrapped bootHideSplash() so that ANY splash lift
     flagged the boot done (__ilBootDone) and retracted the recovery card;
     that was wrong, because the 12s splash fallback lifts the splash
     unconditionally — a wedged restore (no step ever resolves) was
     falsely marked complete at 12s, the head watchdog stopped, and the
     recovery card never surfaced (or was removed). Completion is now
     flagged only by bootComplete(), which only the genuine boot-decision
     paths call (session restored / definitively no session / recovery
     link / accounts library missing — including the no-library path,
     which calls it directly during parse, so no retroactive inference
     from BOOT_SPLASH_GONE is needed either). The fallback's plain visual
     lift leaves boot state untouched. Nothing to install here. */
  function ilT(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
  function ilScreenError(id){
    try{
      var sec=document.getElementById(id);
      if(!sec){if(window.__ilShowRecovery)window.__ilShowRecovery();return;}
      document.querySelectorAll(".screen").forEach(function(s){s.classList.toggle("on",s.id===id);});
      var sp=document.getElementById("bootSplash");if(sp)sp.style.display="none";
      var old=document.getElementById("ilScreenErr");if(old)old.remove();
      var card=document.createElement("div");
      card.id="ilScreenErr";card.className="card";
      card.style.marginTop="14px";card.style.textAlign="center";
      card.innerHTML='<h2 style="margin-top:0">'+ilT("تعذّر عرض هذه الشاشة","This screen could not be displayed")+'</h2>'
        +'<p class="small">'+ilT("حصلت مشكلة أثناء تجهيز الشاشة دي. جرّب تاني، أو ارجع للرئيسية وكمّل من هناك — بقية الموقع شغّال عادي.","Something went wrong while preparing this screen. Try again, or go back to Home and continue from there — the rest of the app is fine.")+'</p>'
        +'<div class="ctlrow" style="justify-content:center;margin-top:10px">'
        +'<button class="btn primary" id="ilScrRetry">'+ilT("إعادة المحاولة","Retry")+'</button>'
        +'<button class="btn" id="ilScrHome">'+ilT("العودة للرئيسية","Back to Home")+'</button></div>';
      sec.insertBefore(card,sec.firstChild);
      document.getElementById("ilScrRetry").onclick=function(){var c=document.getElementById("ilScreenErr");if(c)c.remove();showScreen(id);};
      document.getElementById("ilScrHome").onclick=function(){
        var signed=(typeof SESSION!=="undefined"&&SESSION&&SESSION.mode&&SESSION.mode!=="none");
        showScreen(signed?"scr-home":"scr-login");
      };
      window.scrollTo(0,0);
    }catch(e){if(window.__ilShowRecovery)window.__ilShowRecovery();}
  }
  /* exposed so the formula-fit showScreen wrapper earlier in the chain can
     render this same card from its own catch around the _ssFit(id) call */
  window.__ilScreenError=ilScreenError;
  var _prevShowIl=showScreen;
  showScreen=function(id){
    try{_prevShowIl(id);}
    catch(e){
      try{console.error("[stability] screen render failed:",id,e);}catch(_){}
      ilScreenError(id);
    }
  };
})();
