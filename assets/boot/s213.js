
"use strict";
/* =====================================================================
   Converted experiments ONLY (Lab System V2: 31, 32, 40, 62, 83, 84, 85, 86):
   the PREP CONTRACT ACCORDION. One shared layer over the six shipped
   prep contracts: it takes the five contract sections each contract
   already builds (the Aim goal card, the Method, Learning objectives
   and Principle cards, and the theory panel) and re-homes them into
   accordion items — a title row with a chevron that expands and
   collapses its section, one section open at a time, the Aim open by
   default. The prediction card is never wrapped: it stays fully
   visible below the accordion, and the enter-lab bar stays after it
   (sticky at the bottom on mobile, per the styles above). No text is
   changed, added or removed anywhere: the sections keep their own
   content, order and inner numbering exactly as their contracts
   authored them; only their presentation collapses. The contracts
   re-render on open, language switch and prediction choice, and
   their repositioning passes move the sections back out of the items
   for a moment; a MutationObserver on the prep container re-wraps
   them in the same frame, and the open section is remembered across
   re-wraps. For every other experiment the layer unwraps completely
   and removes its class, so their prep screens stay byte for byte
   the old ones. Nothing here touches a bench, a gate or a reading:
   it runs only on the prep screen.
   ===================================================================== */
(function(){
var CONV={4:1,5:1,10:1,17:1,31:1,32:1,40:1,45:1,46:1,47:1,48:1,62:1,83:1,84:1,85:1,86:1,87:1,88:1,91:1,92:1,93:1,94:1,95:1,96:1,97:1,98:1,99:1,100:1};
var accFor=null,accOpen="aim",accBusy=false;
var CHEV='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function curN(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function sections(n){
  var prep=document.getElementById("expPrep");if(!prep)return null;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel");
  var method=document.getElementById("exp"+n+"Method"),obj=document.getElementById("exp"+n+"Objectives"),
      princ=document.getElementById("exp"+n+"Principle"),pred=document.getElementById("exp"+n+"Predict");
  if(!goal||!theory||!method||!obj||!princ)return null;
  return {prep:prep,goal:goal,method:method,obj:obj,theory:theory,princ:princ,pred:pred,
    cta:prep.querySelector(".prep-cta"),
    list:[["aim",goal],["method",method],["obj",obj],["theory",theory],["princ",princ]]};
}
function titleOf(sec){
  var h=sec.querySelector(":scope > h2")||sec.querySelector(":scope > summary span")||sec.querySelector(":scope > summary");
  return h?h.textContent.trim():"";
}
function buildItem(key,sec){
  var item=document.createElement("div");item.className="acc-item";item.setAttribute("data-acc",key);
  var head=document.createElement("button");head.type="button";head.className="acc-head";
  head.setAttribute("aria-expanded","false");
  var t=document.createElement("span");t.className="acc-title";t.textContent=titleOf(sec);
  var c=document.createElement("span");c.className="acc-chev";c.innerHTML=CHEV;
  head.appendChild(t);head.appendChild(c);
  var body=document.createElement("div");body.className="acc-body";
  var inner=document.createElement("div");inner.className="acc-inner";
  sec.classList.add("acc-sec");
  inner.appendChild(sec);
  body.appendChild(inner);
  item.appendChild(head);item.appendChild(body);
  return item;
}
function syncOpen(wrap){
  wrap.querySelectorAll(".acc-item").forEach(function(it){
    var on=it.getAttribute("data-acc")===accOpen;
    it.classList.toggle("open",on);
    var h=it.querySelector(".acc-head");if(h)h.setAttribute("aria-expanded",on?"true":"false");
  });
}
function refreshTitles(wrap,s){
  s.list.forEach(function(pair){
    var it=wrap.querySelector('[data-acc="'+pair[0]+'"]');if(!it)return;
    var t=it.querySelector(".acc-title");if(t)t.textContent=titleOf(pair[1]);
  });
}
function wrappedOK(wrap,s){
  return s.list.every(function(pair){
    var it=wrap.querySelector('[data-acc="'+pair[0]+'"]');
    return it&&it.querySelector(".acc-inner")&&it.querySelector(".acc-inner").contains(pair[1]);
  });
}
function unwrap(prep){
  if(!prep)return;
  var wrap=prep.querySelector(".acc-wrap");
  if(wrap){
    wrap.querySelectorAll(".acc-sec").forEach(function(sec){prep.insertBefore(sec,wrap);sec.classList.remove("acc-sec");});
    /* rescue anything else that ended up inside the wrap (above
       all the enter-lab bar): unwrapping must never delete it */
    var cta=wrap.querySelector(".prep-cta");
    if(cta)prep.insertBefore(cta,wrap);
    wrap.remove();
  }
  prep.classList.remove("acc-on");
  accFor=null;
}
function applyAccordion(){
  if(accBusy)return;
  var prep=document.getElementById("expPrep");if(!prep)return;
  var n=curN();
  if(!n||!CONV[n]){if(accFor!==null||prep.classList.contains("acc-on"))unwrap(prep);return;}
  var s=sections(n);if(!s)return;
  accBusy=true;
  try{
    var wrap=prep.querySelector(".acc-wrap");
    if(wrap&&accFor===n&&wrappedOK(wrap,s)){refreshTitles(wrap,s);syncOpen(wrap);prep.classList.add("acc-on");accBusy=false;return;}
    if(accFor!==n){accOpen="aim";}
    if(wrap)unwrap(prep);
    wrap=document.createElement("div");wrap.className="acc-wrap";
    s.list.forEach(function(pair){wrap.appendChild(buildItem(pair[0],pair[1]));});
    var anchor=s.pred||s.cta;
    if(anchor&&anchor.parentElement===prep)prep.insertBefore(wrap,anchor);
    else prep.insertBefore(wrap,prep.firstChild);
    accFor=n;
    prep.classList.add("acc-on");
    syncOpen(wrap);
  }catch(e){}
  accBusy=false;
}
document.addEventListener("click",function(e){
  var t=e.target;if(!t||!t.closest)return;
  var head=t.closest(".acc-head");if(!head)return;
  var prep=document.getElementById("expPrep");if(!prep||!prep.classList.contains("acc-on"))return;
  var item=head.closest(".acc-item");if(!item)return;
  var key=item.getAttribute("data-acc");
  accOpen=(accOpen===key)?"":key;
  var wrap=prep.querySelector(".acc-wrap");if(wrap)syncOpen(wrap);
});
if(window.MutationObserver){
  var accObs=new MutationObserver(function(){applyAccordion();});
  var prepRoot=document.getElementById("expPrep");
  if(prepRoot)accObs.observe(prepRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var pr=document.getElementById("expPrep");
    if(pr&&accObs)accObs.observe(pr,{childList:true});
    applyAccordion();
  });
}
try{
  if(typeof openExp==="function"){
    var prevOpenAcc=openExp;
    openExp=function(){var r=prevOpenAcc.apply(this,arguments);try{applyAccordion();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangAcc=applyLang;
    applyLang=function(l){var r=prevLangAcc.apply(this,arguments);try{applyAccordion();}catch(e){}return r;};
  }
}catch(e){}
try{applyAccordion();}catch(e){}
})();
