
"use strict";
/* PWA install: manifest + icons ship in the static head. When the browser offers
   an install offer in a top-level context, surface it on the Settings install
   button; inside embedded browsers without a prompt, the written menu steps on
   the card are the route and the button simply stays hidden. */
let _deferredInstall=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();_deferredInstall=e;var b=document.getElementById("installBtn");if(b)b.style.display="block";});
window.addEventListener("appinstalled",function(){_deferredInstall=null;var b=document.getElementById("installBtn");if(b)b.style.display="none";var d=document.getElementById("installDone");if(d)d.style.display="block";var st=document.getElementById("installSteps");if(st)st.style.display="none";});
(function(){var b=document.getElementById("installBtn");if(b)b.addEventListener("click",async function(){if(!_deferredInstall)return;_deferredInstall["prompt"]();try{await _deferredInstall.userChoice;}catch(e){}_deferredInstall=null;b.style.display="none";});
try{if(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches){var d=document.getElementById("installDone");if(d)d.style.display="block";var st=document.getElementById("installSteps");if(st)st.style.display="none";}}catch(e){}})();
