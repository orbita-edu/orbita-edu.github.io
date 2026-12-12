
"use strict";
/* =====================================================================
   Exp 47 ONLY (Lab System V2, twelfth conversion): the fullscreen
   workspace, mirroring the shipped Exp 83, Exp 62, Exp 40, Exp 86,
   Exp 84, Exp 85, Exp 31, Exp 32, Exp 45, Exp 88 and Exp 46 shells.
   Additive and confined to experiment 47: it wraps the desktop
   workspace hook so that, for this bench alone, the stage is rebuilt
   as a fullscreen three-zone workspace: a slim top bar (exit, title,
   counted chip), a stage/gates/samples rail, the bench scene centred
   as large as the viewport allows, a tools rail (table and graph
   panel buttons, instructions, a compact Orbi entry), and the
   bench's own table and graph blocks re-homed as panels: a dock
   beside the bench on desktop, a bottom sheet on mobile. The bench
   engine (lzGenUnit, laserD, michV, lz2Extract, buildLaserBench,
   paintLaserData, the gates, tolerances, scoring and unit logic) is
   not touched: every node the builder creates is only re-parented,
   never rebuilt, and every reading still lands in the same table
   and graph through the same paint path. The rail names only what
   the bench itself states openly (the fitted unit by its tray
   letter, the laser switch state, the stated distances and the
   stated best-visibility position, and the count of the learner's
   own recorded readings): the divergence, starting diameter and
   coherence travel of every unit are the unknowns of this
   experiment, so the rail never names, computes or displays any of
   them. Sample switching from the rail goes through the bench's own
   scene hit region (a synthetic pointer tap on the units tray),
   exactly as a learner's tap on the scene itself would. Every other
   experiment keeps the existing workspace exactly as it is, and
   leaving the lab removes the body class that scopes every style
   above, with no residue.
   ===================================================================== */
(function(){
var panel47=null,curSession47=null,railObs47=null,railRaf47=false,railSigCache47=null,railGatesEl47=null,railListEl47=null;
function L47(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L47(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is47Session(s){return !!(s&&s.exp&&s.exp.n===47);}
function lzEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#lzScene"),state:st.querySelector("#lzState"),
    tbl:st.querySelector("#lzTblPanel"),data:st.querySelector("#lzData"),
    hint:st.querySelector("#lzHint"),rec:st.querySelector("#lzRec"),
    instr:st.querySelector("#labInstrBtn")};
}
var UNIT_NAMES47=["A","B","C"];
function unitCount47(u,ex){return ex.total;}
function applyPanel47(){
  var els=lzEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel47==="table"?"":"none";
  if(els.data)els.data.style.display=panel47==="graph"?"":"none";
  try{if(curSession47&&curSession47.bench)curSession47.bench.tblOpen=(panel47==="table");}catch(e){}
  var dock=document.getElementById("fs47Dock"),main=document.getElementById("fs47Main"),
      scrim=document.getElementById("fs47Scrim"),bT=document.getElementById("fs47BtnTable"),
      bG=document.getElementById("fs47BtnGraph"),title=document.getElementById("fs47DockTitle");
  if(dock)dock.classList.toggle("open",!!panel47);
  if(main)main.classList.toggle("dock-open",!!panel47);
  if(scrim)scrim.classList.toggle("open",!!panel47);
  if(bT){bT.classList.toggle("on",panel47==="table");bT.setAttribute("aria-pressed",panel47==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel47==="graph");bG.setAttribute("aria-pressed",panel47==="graph"?"true":"false");}
  if(title)title.textContent=panel47==="table"?TT("جدول القراءات","Readings table"):panel47==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap47(x,y){
  var svg=document.getElementById("lz2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/640);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-640*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:947,button:0}));}catch(e){}
}
function fitSample47(ix){
  var s=curSession47;if(!s||!s.bench)return;
  /* Optics Realism Batch 6: the in-scene sample tray is
     retired; the dock switches through the bench's own
     fit handler, published on the session. The synthetic
     tap remains only as a fallback for an older module. */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap47(160,52+ix*26);
}
function refreshRail47(){
  var s=curSession47;if(!s||!s.bench||!Array.isArray(s.bench.units))return;
  var b=s.bench;
  try{
    if(typeof lz2Extract!=="function")return;
    var u=b.units[b.ix||0];
    var ex=lz2Extract(b,u);
    var cnt=unitCount47(u,ex);
    var doneN=b.units.filter(function(uu){return lz2Extract(b,uu).ok;}).length;
    var prog=document.getElementById("fs47Prog");
    if(prog)prog.textContent=TT("قراءات محسوبة ","Counted readings ")+NUM(cnt)+" / "+NUM(12)+TT(" · وحدات مكتملة "," · completed units ")+NUM(doneN)+" / "+NUM(3);
    /* Perf pass, as on the fs83 and fs84 rails: the gates card and
       the samples list are rebuilt only when their inputs actually
       changed (fitted unit, language, switch state, finished flag,
       or the recorded readings of every unit). A drag move of the
       marker, the screen or the mirror changes none of them, so
       drag frames leave both panels untouched. */
    var railSig47=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)
      +"|"+(s.finished?1:0)
      +"|"+b.units.map(function(uu){return (uu.rows||[]).map(function(r){return r.L+":"+r.D+(r.counted?"":"x");}).join(",")+"|"+(uu.vrows||[]).map(function(r){return r.travel+":"+r.V+(r.counted?"":"x");}).join(",");}).join(";");
    var gates=document.getElementById("fs47Gates");
    var list=document.getElementById("fs47Samples");
    var railStale47=railSig47!==railSigCache47||gates!==railGatesEl47||list!==railListEl47;
    if(gates&&railStale47){
      var rows=[
        [TT("الليزر يعمل: البقعة على الشاشة والأهداب في نافذة مايكلسون","The laser is on: the spot is on the screen and the fringes are in the Michelson window"),!!b.power],
        [TT("أقطار بقعة محسوبة ","Counted spot diameters ")+NUM(ex.dCount)+" / "+NUM(6),ex.stage1Done],
        [TT("رؤى أهداب محسوبة ","Counted fringe visibilities ")+NUM(ex.vCount)+" / "+NUM(6),ex.stage2Done],
        [TT("الاستخراج مفتوح من قراءاتك","The extraction is open from your readings"),ex.ok],
        [TT("وحدات مكتملة ","Completed units ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs47-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale47){
      var html='<div class="fs47-sgrp">'+TT("وحدات الليزر","Laser units")+"</div>";
      b.units.forEach(function(uu,i){
        var e2=lz2Extract(b,uu);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete")
          :TT("قراءات محسوبة ","Counted readings ")+NUM(unitCount47(uu,e2))+" / "+NUM(12);
        html+='<button type="button" class="fs47-srow'+(fitted?" on":"")+'" data-smp47="'+i+'"><span class="fs47-snum">'+NUM(i+1)+'</span><span class="grow">'+"Laser "+UNIT_NAMES47[i]+'</span><span class="fs47-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp47]").forEach(function(btn){
        btn.onclick=function(){fitSample47(+btn.getAttribute("data-smp47"));};
      });
    }
    if(railStale47){railSigCache47=railSig47;railGatesEl47=gates;railListEl47=list;}
    var badge=document.getElementById("fs47TblCount");
    if(badge)badge.textContent=NUM(cnt);
  }catch(e){}
}
function openOrbi47(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:948,button:0}));}catch(e){}
  });
}
function applyFs47(session){
  curSession47=session;
  var els=lzEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs47-shell")){refreshRail47();return;}
  panel47=null;
  document.body.classList.add("fs47");
  stage.classList.add("fs47-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs47-shell";
  var top=document.createElement("div");top.className="fs47-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs47-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs47-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs47-prog";prog.id="fs47Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs47-main";main.id="fs47Main";
  var railS=document.createElement("aside");railS.className="fs47-rail fs47-rail-stage";
  var card1=document.createElement("div");card1.className="fs47-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs47Gates";gates.className="fs47-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs47-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs47Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs47-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs47-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs47-rail fs47-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs47-tool";bT.id="fs47BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs47-badge";badge.id="fs47TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel47=panel47==="table"?null:"table";applyPanel47();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs47-tool";bG.id="fs47BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel47=panel47==="graph"?null:"graph";applyPanel47();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs47-orbi";orbi.id="fs47OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs47-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi47;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs47-dock";dock.id="fs47Dock";
  var dhead=document.createElement("div");dhead.className="fs47-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs47DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs47-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel47=null;applyPanel47();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs47-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel47=null;applyPanel47();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs47-scrim";scrim.id="fs47Scrim";
  scrim.onclick=function(){panel47=null;applyPanel47();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel47();
  refreshRail47();
  if(railObs47){try{railObs47.disconnect();}catch(e){}railObs47=null;}
  if(els.state&&window.MutationObserver){
    railObs47=new MutationObserver(function(){
      if(railRaf47)return;railRaf47=true;
      requestAnimationFrame(function(){railRaf47=false;refreshRail47();});
    });
    railObs47.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown47(){
  document.body.classList.remove("fs47");
  panel47=null;curSession47=null;railSigCache47=null;railGatesEl47=null;railListEl47=null;
  if(railObs47){try{railObs47.disconnect();}catch(e){}railObs47=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel47){panel47=null;applyPanel47();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs47=applyWorkspace;
    applyWorkspace=function(session){
      if(is47Session(session)){try{applyFs47(session);return;}catch(e){}}
      return prevWs47.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep47=showExpStep;
    showExpStep=function(step){var r=prevStep47.apply(this,arguments);try{if(step!=="lab")teardown47();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr47=showScreen;
    showScreen=function(id){var r=prevScr47.apply(this,arguments);try{if(id!=="scr-exp")teardown47();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns47=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns47.apply(this,arguments);try{teardown47();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs47=openExp;
    openExp=function(n){var r=prevOpenFs47.apply(this,arguments);try{if(+n!==47)teardown47();}catch(e){}return r;};
  }
}catch(e){}
})();
