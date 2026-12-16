
"use strict";
/* ================= CENTRAL CURRENT-USER (single source of truth) =================
   The greeting and every future account feature read the name from HERE only.
   When the online/email-login phase arrives, the login flow will set
   CURRENT_USER.name / nameEn from the signed-in account, no screen edits needed. */
const CURRENT_USER={name:"محمد",nameEn:"Mohamed"};
function setGreeting(){const el=document.getElementById("homeGreet");if(!el)return;const hr=new Date().getHours();const g=hr<12?["صباح الخير","Good morning"]:hr<17?["نهارك سعيد","Good afternoon"]:["مساء الخير","Good evening"];let nm="";try{const a=(typeof curAccount==="function")?curAccount():null;if(a&&!a.guest)nm=(LANG==="en"?(a.nameEn||a.name):a.name)||"";}catch(e){}if(!nm&&typeof CURRENT_USER!=="undefined")nm=LANG==="en"?CURRENT_USER.nameEn:CURRENT_USER.name;nm=(nm||"").trim().split(/\s+/)[0]||"";el.textContent=(LANG==="en"?g[1]:g[0])+(nm?((LANG==="en"?", ":"، ")+nm):"");}
const _applyLangFull=applyLang;
applyLang=function(l){_applyLangFull(l);setGreeting();};
setGreeting();
