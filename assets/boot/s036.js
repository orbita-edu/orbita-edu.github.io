
"use strict";
/* ================= PASSWORD VISIBILITY: eye toggle inside EVERY password field =================
   Wraps each password input (sign-in, registration + confirm, owner setup, recovery)
   in a positioned container and adds one small eye button inside the field itself.
   One tap flips type password<->text and swaps the eye / slashed-eye icon; the
   button lives at the inline-end edge, so it works identically in RTL and LTR and
   never disturbs the mobile layout. */
(function(){
  var EYE='<svg class="ic-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYEOFF='<svg class="ic-eyeoff" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 8 10 8a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/></svg>';
  document.querySelectorAll('input[type="password"]').forEach(function(inp){
    if(inp.closest(".pwwrap"))return;
    var wrap=document.createElement("div");wrap.className="pwwrap";
    inp.parentNode.insertBefore(wrap,inp);wrap.appendChild(inp);
    var b=document.createElement("button");
    b.type="button";b.className="pwtoggle";b.setAttribute("aria-pressed","false");
    b.innerHTML=EYE+EYEOFF;
    /* ONE label setter for every toggle: aria-label AND title, always in the
       ACTIVE language (through T), always matching the field's current state
       (shown -> "Hide password", hidden -> "Show password"). */
    var setLbl=function(){
      var s=inp.type==="text"?T("إخفاء كلمة السر","Hide password"):T("إظهار كلمة السر","Show password");
      b.setAttribute("aria-label",s);b.setAttribute("title",s);
    };
    b._pwSetLbl=setLbl;setLbl();
    b.addEventListener("click",function(){
      var show=inp.type==="password";
      inp.type=show?"text":"password";
      wrap.classList.toggle("on",show);
      b.setAttribute("aria-pressed",show?"true":"false");
      setLbl();
      try{inp.focus({preventScroll:true});}catch(e){inp.focus();}
    });
    wrap.appendChild(b);
  });
  /* A language switch re-renders the page's static strings through applyLang;
     hook the toggles into that same pass so their labels follow the language
     too: in both directions, on every form that has an eye button. */
  window.refreshPwToggleLabels=function(){
    document.querySelectorAll(".pwtoggle").forEach(function(b){if(b._pwSetLbl)b._pwSetLbl();});
  };
  if(typeof applyLang==="function"){
    var _alPwT=applyLang;
    applyLang=function(l){_alPwT(l);window.refreshPwToggleLabels();};
  }
})();
