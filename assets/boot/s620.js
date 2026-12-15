
"use strict";
/* Launch gate at the app entry funnel: only the owner and Everest test
   accounts enter until the official launch; everyone else (including
   existing ordinary accounts and guests) sees the professional notice.
   The server stays fully operational: this gates entry, not data. */
(function(){
  if(typeof enterApp!=="function"||window.__orbLaunchGate)return;
  window.__orbLaunchGate=true;
  var prevEnter=enterApp;
  function allowed(){
    try{
      if(typeof SESSION==="undefined"||!SESSION)return false;
      if(SESSION.mode==="owner")return true;
      if(typeof isOwnerSession==="function"&&isOwnerSession())return true;
      /* Only an account explicitly marked tester on its profile
         enters. An email that merely contains a test-like word is
         not proof Everest created it, and public registration
         stays closed, so nobody can mint their own exception. */
      var acc=(typeof ACCOUNTS!=="undefined"&&SESSION.email)?ACCOUNTS[SESSION.email]:null;
      if(acc&&(acc.role==="owner"||acc.role==="tester"||acc.role==="test"))return true;
      return false;
    }catch(e){return false;}
  }
  enterApp=function(){
    if(allowed()){prevEnter();return;}
    try{SESSION.mode="none";}catch(e){}
    if(typeof showScreen==="function")showScreen("scr-login");
    var msg=document.getElementById("siMsg");
    if(msg){
      msg.textContent=(typeof LANG!=="undefined"&&LANG==="en")
        ?"Entry is suspended until the official launch. Your account and progress are safe on the server: see you at launch."
        :"الدخول معلّق حتى الإطلاق الرسمي. حسابك وتقدمك محفوظان بأمان على السيرفر: نراك في الإطلاق.";
      msg.classList.add("show");
    }
    var note=document.getElementById("launchNote");
    if(note)note.scrollIntoView({behavior:"smooth",block:"center"});
  };
  window.__orbLaunchAllowed=allowed;
})();
/* Launch-gate UI on the sign-in screen itself (2026-12-13 final
   pre-launch check): the banner + disabled register/guest controls
   used to live only in s618, which lazy-loads with the Courses pack:
   so a first-time visitor saw registration and guest entry looking
   open, with no launch notice, and a guest tap answered with the
   suspended message inside the sign-in error box. Same wording and
   behaviour as s618's launchGate, now applied from boot; s618's copy
   no-ops when the note already exists. */
(function(){
  function en(){return typeof LANG!=="undefined"&&LANG==="en";}
  function apply(){
    var card=document.querySelector("#scr-login .card");
    if(!card)return;
    if(!document.getElementById("launchNote")){
      var note=document.createElement("div");
      note.className="launch-note";note.id="launchNote";
      note.innerHTML="<b>"+(en()?"Entry is temporarily suspended until the official launch":"الدخول معلّق مؤقتًا حتى الإطلاق الرسمي")+"</b><br>"+
        (en()?"Orbita is in final launch preparation. New accounts and guest entry are temporarily paused; owner and test-team accounts work as usual from sign-in below. See you at the official launch soon."
            :"أوربيتا في مرحلة الإعداد النهائي للإطلاق. إنشاء الحسابات الجديدة والدخول كزائر متوقفان مؤقتًا، وحسابات المالك وفريق الاختبار تعمل كالمعتاد من تسجيل الدخول بالأسفل. نراكم في الإطلاق الرسمي قريبًا بإذن الله.");
      card.parentNode.insertBefore(note,card);
    }
    var tab=document.getElementById("tabRegister");
    if(tab){tab.disabled=true;tab.style.opacity=".45";tab.style.pointerEvents="none";
      tab.title=en()?"Paused until launch":"متوقف حتى الإطلاق";}
    var guest=document.getElementById("btnGuest");
    if(guest){guest.disabled=true;guest.style.opacity=".45";guest.style.pointerEvents="none";
      guest.textContent=en()?"Guest entry paused until launch":"الدخول كزائر متوقف حتى الإطلاق";}
    var pane=document.getElementById("paneRegister");
    if(pane)pane.style.display="none";
    /* the server-down note must not promise open guest entry while
       the launch gate pauses it (same screen, one state) */
    var down=document.getElementById("sbDownNote");
    if(down)down.textContent=en()
      ?"Connection unavailable right now: please try again shortly."
      :"الاتصال غير متاح الآن: حاول مرة أخرى بعد قليل.";
  }
  function reapply(){
    var note=document.getElementById("launchNote");
    if(note)note.remove();
    apply();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply);
  else apply();
  /* language switches re-render the guest label from i18n; re-apply
     after the switch so banner and paused labels follow the language */
  ["lgLangToggle","apprLangAr","apprLangEn"].forEach(function(id){
    var b=document.getElementById(id);
    if(b)b.addEventListener("click",function(){setTimeout(reapply,60);});
  });
  window.__orbLaunchGateUI=apply;
})();
