
"use strict";
/* Launch gate at the app entry funnel: only the owner and Everest test
   accounts enter until the official launch; everyone else (including
   existing ordinary accounts and guests) sees the professional notice.
   The server stays fully operational — this gates entry, not data. */
(function(){
  if(typeof enterApp!=="function"||window.__orbLaunchGate)return;
  window.__orbLaunchGate=true;
  var prevEnter=enterApp;
  function allowed(){
    try{
      if(typeof SESSION==="undefined")return true;
      if(SESSION.mode==="owner")return true;
      if(typeof isOwnerSession==="function"&&isOwnerSession())return true;
      var email=(SESSION.email||"").toLowerCase();
      if(/test|everest|orbita-qa|qa@/.test(email))return true;
      var acc=(typeof ACCOUNTS!=="undefined"&&SESSION.email)?ACCOUNTS[SESSION.email]:null;
      if(acc&&(acc.role==="owner"||acc.role==="tester"||acc.role==="test"))return true;
      return false;
    }catch(e){return true;}
  }
  enterApp=function(){
    if(allowed()){prevEnter();return;}
    try{SESSION.mode="none";}catch(e){}
    if(typeof showScreen==="function")showScreen("scr-login");
    var msg=document.getElementById("siMsg");
    if(msg){
      msg.textContent=(typeof LANG!=="undefined"&&LANG==="en")
        ?"Entry is suspended until the official launch. Your account and progress are safe on the server — see you at launch."
        :"الدخول معلّق حتى الإطلاق الرسمي. حسابك وتقدمك محفوظان بأمان على السيرفر — نراك في الإطلاق.";
      msg.classList.add("show");
    }
    var note=document.getElementById("launchNote");
    if(note)note.scrollIntoView({behavior:"smooth",block:"center"});
  };
  window.__orbLaunchAllowed=allowed;
})();
