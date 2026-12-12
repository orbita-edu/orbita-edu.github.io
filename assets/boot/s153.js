
/* ================= DECLUTTER PASS (2026-12-02) =================
   One organization engine for the whole platform, appended last so
   it wraps nothing and rewires nothing: it only regroups already
   rendered DOM into tabs and collapsible sections. Moving nodes
   keeps every id, listener and bench state intact, so no bench
   behaviour, gate or completion flow changes. Re-renders rebuild
   the raw markup and this pass simply regroups it again, restoring
   the learner's last open tab or section from memory. */
(function(){
"use strict";
var CHEV='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function txt(el){return (el.textContent||"").replace(/\s+/g," ").trim();}
function kids(el){return Array.prototype.slice.call(el.childNodes);}
function chev(){var s=document.createElement("span");s.className="dc-chev";s.innerHTML=CHEV;return s;}
var openState={};   /* collapsible sections and cards, by stable key */
var tabState={};    /* bench data tabs, by container id */

/* ---------- collapsible sections grouped by headings ---------- */
function sectionize(container,opt){
  if(!container)return;
  if(container.querySelector(":scope > .dc-sec"))return;
  var keepNode=opt.keepNode||null;
  var groups=[],cur=null;
  kids(container).forEach(function(n){
    if(keepNode&&n===keepNode)return;
    if(n.nodeType===1&&opt.heads.indexOf(n.tagName)>=0){cur={head:n,nodes:[],label:txt(n)};groups.push(cur);}
    else if(cur)cur.nodes.push(n);
  });
  if(groups.length<2)return;
  groups.forEach(function(g,idx){
    var sec=document.createElement("div");sec.className="dc-sec";
    var head=document.createElement("button");head.type="button";head.className="dc-sec-head";
    head.appendChild(document.createTextNode(g.label));head.appendChild(chev());
    var body=document.createElement("div");body.className="dc-sec-body";
    g.nodes.forEach(function(n){body.appendChild(n);});
    var key=opt.prefix+"|"+g.label;
    var open=(key in openState)?openState[key]:!!opt.openFn(g.label,idx);
    if(open)sec.classList.add("open");
    head.addEventListener("click",function(){
      var now=!sec.classList.contains("open");
      sec.classList.toggle("open",now);openState[key]=now;
    });
    sec.appendChild(head);sec.appendChild(body);
    container.insertBefore(sec,keepNode||null);
    g.head.parentNode&&g.head.parentNode.removeChild(g.head);
  });
}

/* ---------- collapsible cards (heading becomes the tap) ---------- */
function collapseCard(card,key,defaultOpen){
  if(card.querySelector(":scope > .dc-cardbody"))return;
  var h=null;
  kids(card).forEach(function(n){if(!h&&n.nodeType===1&&(n.tagName==="H2"||n.tagName==="H3"))h=n;});
  if(!h)return;
  var label=txt(h);
  var body=document.createElement("div");body.className="dc-cardbody";
  kids(card).forEach(function(n){if(n!==h)body.appendChild(n);});
  card.appendChild(body);
  h.appendChild(chev());
  h.classList.add("dc-cardhead");h.setAttribute("role","button");h.setAttribute("tabindex","0");
  var k=key+"|"+label;
  var open=(k in openState)?openState[k]:defaultOpen;
  function apply(){body.style.display=open?"":"none";card.classList.toggle("dc-open",open);}
  h.addEventListener("click",function(){open=!open;openState[k]=open;apply();});
  h.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open=!open;openState[k]=open;apply();}});
  apply();
}
function cardRule(root,keep,key){
  if(!root)return;
  var cards=kids(root).filter(function(n){return n.nodeType===1&&n.classList&&n.classList.contains("card");});
  var seen=0;
  cards.forEach(function(c){
    var has=false;
    kids(c).forEach(function(n){if(n.nodeType===1&&(n.tagName==="H2"||n.tagName==="H3"))has=true;});
    if(!has)return;
    collapseCard(c,key,seen<keep);seen++;
  });
}

/* ---------- bench data containers: table / graph tabs ---------- */
var HEAD_T=["جدول القراءات","Readings table"];
var HEAD_G=["الرسم والاستخراج","Graph and extraction","الرسوم والاستخراج"];
function tabifyData(wrap){
  if(wrap.querySelector(":scope > .dc-tabs"))return;
  var list=kids(wrap),groups=[],cur=null,firstHead=null;
  list.forEach(function(n){
    if(n.nodeType===1&&n.tagName==="H3"){cur={head:n,nodes:[],label:txt(n)};groups.push(cur);if(!firstHead)firstHead=n;}
    else if(cur)cur.nodes.push(n);
  });
  if(groups.length<2||!firstHead)return;
  if(HEAD_T.indexOf(groups[0].label)<0&&HEAD_G.indexOf(groups[0].label)<0)return;
  var key="bench|"+(wrap.id||"data");
  var bar=document.createElement("div");bar.className="dc-tabs";
  wrap.insertBefore(bar,firstHead);
  var panes=[];
  groups.forEach(function(g,gi){
    var b=document.createElement("button");b.type="button";b.className="dc-tab";b.textContent=g.label;
    bar.appendChild(b);
    var pane=document.createElement("div");pane.className="dc-pane";
    wrap.insertBefore(pane,firstHead);
    g.head.classList.add("dc-panehead");
    pane.appendChild(g.head);
    g.nodes.forEach(function(n){pane.appendChild(n);});
    panes.push(pane);
    b.addEventListener("click",function(){activate(gi);});
  });
  function activate(gi){
    tabState[key]=gi;
    panes.forEach(function(p,pi){p.style.display=pi===gi?"":"none";});
    Array.prototype.forEach.call(bar.children,function(b,bi){b.classList.toggle("on",bi===gi);});
  }
  var start=(key in tabState)?tabState[key]:0;
  if(start>=panes.length)start=0;
  activate(start);
}

/* ---------- the generic bench: table card and graph card as tabs ---------- */
function genericBenchTabs(stage){
  var tc=stage.querySelector("#labTableCard"),gc=stage.querySelector("#labGraphCard");
  if(!tc||!gc)return;
  if(!stage.querySelector(".dc-tabs")){
    var bar=document.createElement("div");bar.className="dc-tabs";
    var hT=tc.querySelector("h3"),hG=gc.querySelector("h3");
    var bT=document.createElement("button");bT.type="button";bT.className="dc-tab";bT.textContent=hT?txt(hT):"Readings table";
    var bG=document.createElement("button");bG.type="button";bG.className="dc-tab";bG.textContent=hG?txt(hG):"Graph and extraction";
    bar.appendChild(bT);bar.appendChild(bG);
    stage.insertBefore(bar,tc);
    stage.dataset.dcToken=String(Math.random());
    delete stage.dataset.dcChosen;
    function act(w){
      stage.dataset.dcAct=w;
      bT.classList.toggle("on",w==="t");bG.classList.toggle("on",w==="g");
    }
    bT.addEventListener("click",function(){stage.dataset.dcChosen="1";act("t");});
    bG.addEventListener("click",function(){stage.dataset.dcChosen="1";act("g");});
    stage._dcAct=act;
    act("t");
  }
  /* When the extraction unlocks (its Finish button appears), open the
     graph tab once so the learner lands on the result, unless they
     already picked a tab themselves on this bench. */
  if(!stage.dataset.dcChosen&&stage._dcAct&&gc.querySelector("#labFinish")&&stage.dataset.dcAutoG!==stage.dataset.dcToken){
    stage.dataset.dcAutoG=stage.dataset.dcToken;
    stage._dcAct("g");
  }
}

/* ---------- the instructions screen: five parts, steps up front ---------- */
function instructionsSections(stage){
  var startBtn=stage.querySelector("#labStartBtn");
  if(!startBtn)return;
  sectionize(stage,{heads:["H3"],keepNode:startBtn,prefix:"instr",
    openFn:function(label,idx){return false;}}); /* calm: instructions folded, bench first; Orbi explains on ask */
  /* tag the sections for the desktop two-column reading layout
     (polishStyles): the steps section takes the main column, the
     aim/idea/extract/watch sections and the start button the side
     column. Classes only — DOM order (and mobile) is untouched. */
  stage.querySelectorAll(":scope > .dc-sec").forEach(function(sec){
    var head=sec.querySelector(".dc-sec-head");
    var isSteps=/خطوات|step/i.test(head?head.textContent:"");
    sec.classList.toggle("dc-sec-steps",isSteps);
    sec.classList.toggle("dc-sec-side",!isSteps);
  });
}

/* ---------- scan: regroup whatever is on screen right now ---------- */
var busy=false,lastSig="__none__";
function signature(){
  var parts=[];
  var stage=document.getElementById("expStage");
  if(stage)parts.push("s:"+(stage.querySelector("#labStartBtn")?1:0)+":"+(stage.querySelector(".dc-tabs")?1:0)+":"+(stage.querySelector(".dc-sec")?1:0)+":"+stage.querySelectorAll("h3").length);
  ["infoBody","instSheetBody","certsMain","friendsMain","csBody","storeZone"].forEach(function(id){
    var el=document.getElementById(id);
    if(el)parts.push(id+":"+(el.querySelector(".dc-sec,.dc-cardbody")?1:0)+":"+el.querySelectorAll("h2,h3").length);
  });
  var rk=document.querySelector("#scr-rank .wrap"),pg=document.querySelector("#scr-progress .wrap"),ep=document.getElementById("expPrep");
  if(rk)parts.push("rank:"+(rk.querySelector(".dc-cardbody")?1:0));
  if(pg)parts.push("prog:"+(pg.querySelector(".dc-cardbody")?1:0));
  if(ep)parts.push("prep:"+(ep.querySelector(".dc-cardbody")?1:0));
  return parts.join("|");
}
function scan(){
  if(busy)return;
  var sig=signature();
  if(sig===lastSig)return;
  lastSig=sig;
  busy=true;
  try{
    var stage=document.getElementById("expStage");
    if(stage){
      if(stage.querySelector("#labStartBtn"))instructionsSections(stage);
      else{
        genericBenchTabs(stage);
        tabifyData(stage);
        var divs=stage.querySelectorAll("div");
        for(var i=0;i<divs.length;i++){
          var d=divs[i];
          if(d.querySelector(":scope > .dc-tabs"))continue;
          if(/Pane[TG]$/.test(d.id||""))continue;
          if(d.closest&&d.closest(".dc-pane"))continue;
          if(d.closest&&d.closest('[id$="PaneT"]'))continue;
          if(d.closest&&d.closest('[id$="PaneG"]'))continue;
          tabifyData(d);
        }
      }
    }
    cardRule(document.getElementById("infoBody"),1,"about");
    cardRule(document.getElementById("instSheetBody"),1,"inst");
    cardRule(document.querySelector("#scr-rank .wrap"),1,"rank");
    cardRule(document.getElementById("certsMain"),1,"certs");
    cardRule(document.querySelector("#scr-certs .wrap"),1,"certsTop");
    cardRule(document.getElementById("friendsMain"),1,"friends");
    cardRule(document.getElementById("csBody"),1,"course");
    cardRule(document.querySelector("#scr-progress .wrap"),1,"progress");
    cardRule(document.getElementById("expPrep"),2,"prep");
    var sz=document.getElementById("storeZone");
    if(sz)sectionize(sz,{heads:["H3"],prefix:"store",openFn:function(){return false;}});
  }catch(e){/* regrouping must never break a screen */}
  busy=false;
}
var timer=null;
function queue(){if(timer)return;timer=setTimeout(function(){timer=null;scan();},120);}
if(window.MutationObserver){
  var mo=new MutationObserver(queue);
  mo.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",scan);
else scan();
})();
