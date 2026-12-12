
"use strict";
/* Appearance page segmented controls (desktop card): the two
   segmented rows drive the SAME single theme/language state as
   every other door (applyTheme/applyLang), and their pressed
   state re-syncs whenever that state changes anywhere. */
(function(){
  function sync(){
    var dark=document.documentElement.dataset.theme==="dark";
    var en=document.documentElement.lang==="en";
    var b;
    b=document.getElementById("apprThLight");if(b)b.classList.toggle("on",!dark);
    b=document.getElementById("apprThDark");if(b)b.classList.toggle("on",dark);
    b=document.getElementById("apprLangAr");if(b)b.classList.toggle("on",!en);
    b=document.getElementById("apprLangEn");if(b)b.classList.toggle("on",en);
  }
  function wire(id,fn){var b=document.getElementById(id);if(b)b.onclick=function(){try{fn();}catch(e){}sync();};}
  wire("apprThLight",function(){applyTheme("light");});
  wire("apprThDark",function(){applyTheme("dark");});
  wire("apprLangAr",function(){applyLang("ar");});
  wire("apprLangEn",function(){applyLang("en");});
  if(window.MutationObserver)new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme","lang"]});
  sync();
})();
