
"use strict";
/* =====================================================================
   Exp 49 ONLY (Magnetism Batch 2): the immersive workspace
   shell over the Exp 49 magnetism bench, mirroring the optics shells.
   Additive and confined to experiment 49: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel49=null,curSession49=null,railObs49=null,railRaf49=false,railSigCache49=null,railGatesEl49=null,railListEl49=null;
function L49(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L49(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi49(s){return !!(s&&s.exp&&s.exp.n===49);}
function ef3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#ef3Scene"),state:st.querySelector("#ef3State"),
    tbl:st.querySelector("#ef3TblPanel"),data:st.querySelector("#ef3Data"),
    hint:st.querySelector("#ef3Hint"),rec:st.querySelector("#ef3Rec"),
    tally:st.querySelector("#ef3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel49(){
  var els=ef3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel49==="table"?"":"none";
  if(els.data)els.data.style.display=panel49==="graph"?"":"none";
  try{if(curSession49&&curSession49.bench)curSession49.bench.tblOpen=(panel49==="table");}catch(e){}
  var dock=document.getElementById("fs49Dock"),main=document.getElementById("fs49Main"),
      scrim=document.getElementById("fs49Scrim"),bT=document.getElementById("fs49BtnTable"),
      bG=document.getElementById("fs49BtnGraph"),title=document.getElementById("fs49DockTitle");
  if(dock)dock.classList.toggle("open",!!panel49);
  if(main)main.classList.toggle("dock-open",!!panel49);
  if(scrim)scrim.classList.toggle("open",!!panel49);
  if(bT){bT.classList.toggle("on",panel49==="table");bT.setAttribute("aria-pressed",panel49==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel49==="graph");bG.setAttribute("aria-pressed",panel49==="graph"?"true":"false");}
  if(title)title.textContent=panel49==="table"?TT("جدول القراءات","Readings table"):panel49==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample49(ix){
  var s=curSession49;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail49(){
  var s=curSession49;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof ef3Extract!=="function"||typeof ef3Smp!=="function")return;
    var smp=ef3Smp(b);
    var ex=ef3Extract(b,smp);
    var counted=ex.gates.dipDistinct+ex.gates.timeDistinct;
    var doneN=b.samples.filter(function(sm){return ef3Extract(b,sm).ok;}).length;
    var prog=document.getElementById("fs49Prog");
    if(prog)prog.textContent=TT("سمتات ","Azimuths ")+NUM(ex.gates.dipDistinct)+" / "+NUM(6)+TT(" · أعداد "," · counts ")+NUM(ex.gates.timeDistinct)+" / "+NUM(6)+TT(" · مغناطيسات مكتملة "," · magnets complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig49=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+(b.dipRows||[]).map(function(r){return r.counted?"1":(r.cause||"x");}).join("")
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";")
      +"|"+JSON.stringify([b.stage,b.azIx,b.nIx]);
    var gates=document.getElementById("fs49Gates");
    var list=document.getElementById("fs49Samples");
    var railStale49=railSig49!==railSigCache49||gates!==railGatesEl49||list!==railListEl49;
    if(gates&&railStale49){
      var rows=[
        [TT("سمتات ميل محسوبة ","Counted dip azimuths ")+NUM(ex.gates.dipDistinct)+" / "+NUM(6),ex.gates.dipDistinct>=6],
        [TT("خط الزوال صفر محسوب","The meridian at zero counted"),ex.gates.dipHasZero],
        [TT("سمت عند 45° أو أكثر محسوب","An azimuth at 45° or more counted"),ex.gates.dipHasFar],
        [TT("أعداد توقيت محسوبة بهذا المغناطيس ","Counted timing counts on this magnet ")+NUM(ex.gates.timeDistinct)+" / "+NUM(6),ex.gates.timeDistinct>=6],
        [TT("مدى الأعداد 12 على الأقل","Count span at least 12"),ex.gates.timeSpan>=12],
        [TT("عدد عند 18 أو أكثر محسوب","A count at 18 or more counted"),ex.gates.timeHasHigh],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("مغناطيسات مكتملة ","Completed magnets ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs49-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale49){
      var html='<div class="fs49-sgrp">'+TT("المغناطيسات المعلّقة","Suspended magnets")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=ef3Extract(b,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("أعداد محسوبة ","Counted counts ")+NUM(e2.gates.timeDistinct)+" / "+NUM(6);
        var nm=TT(["المغناطيس أ · m = 0.90 A·m²","المغناطيس ب · m = 0.60 A·m²","المغناطيس ج · m = 1.35 A·m²"][i],["Magnet A · m = 0.90 A·m²","Magnet B · m = 0.60 A·m²","Magnet C · m = 1.35 A·m²"][i]);
        html+='<button type="button" class="fs49-srow'+(fitted?" on":"")+'" data-smp49="'+i+'"><span class="fs49-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs49-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp49]").forEach(function(btn){
        btn.onclick=function(){fitSample49(+btn.getAttribute("data-smp49"));};
      });
    }
    if(railStale49){railSigCache49=railSig49;railGatesEl49=gates;railListEl49=list;}
    var badge=document.getElementById("fs49TblCount");
    if(badge)badge.textContent=NUM((b.dipRows||[]).length+smp.rows.length);
  }catch(e){}
}
function openOrbi49(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs49(session){
  curSession49=session;
  var els=ef3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs49-shell")){refreshRail49();return;}
  panel49=null;
  document.body.classList.add("fs49");
  stage.classList.add("fs49-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs49-shell";
  var top=document.createElement("div");top.className="fs49-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs49-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs49-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs49-prog";prog.id="fs49Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs49-main";main.id="fs49Main";
  var railS=document.createElement("aside");railS.className="fs49-rail fs49-rail-stage";
  var card1=document.createElement("div");card1.className="fs49-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs49Gates";gates.className="fs49-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs49-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs49Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs49-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs49-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs49-rail fs49-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs49-tool";bT.id="fs49BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs49-badge";badge.id="fs49TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel49=panel49==="table"?null:"table";applyPanel49();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs49-tool";bG.id="fs49BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel49=panel49==="graph"?null:"graph";applyPanel49();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs49-orbi";orbi.id="fs49OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs49-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi49;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs49-dock";dock.id="fs49Dock";
  var dhead=document.createElement("div");dhead.className="fs49-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs49DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs49-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel49=null;applyPanel49();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs49-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel49=null;applyPanel49();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs49-scrim";scrim.id="fs49Scrim";
  scrim.onclick=function(){panel49=null;applyPanel49();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel49();
  refreshRail49();
  if(railObs49){try{railObs49.disconnect();}catch(e){}railObs49=null;}
  if(els.state&&window.MutationObserver){
    railObs49=new MutationObserver(function(){
      if(railRaf49)return;railRaf49=true;
      requestAnimationFrame(function(){railRaf49=false;refreshRail49();});
    });
    railObs49.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown49(){
  document.body.classList.remove("fs49");
  panel49=null;curSession49=null;railSigCache49=null;railGatesEl49=null;railListEl49=null;
  if(railObs49){try{railObs49.disconnect();}catch(e){}railObs49=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel49){panel49=null;applyPanel49();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs49=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi49(session)){try{applyFs49(session);return;}catch(e){}}
      return prevWs49.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep49=showExpStep;
    showExpStep=function(step){var r=prevStep49.apply(this,arguments);try{if(step!=="lab")teardown49();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr49=showScreen;
    showScreen=function(id){var r=prevScr49.apply(this,arguments);try{if(id!=="scr-exp")teardown49();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns49=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns49.apply(this,arguments);try{teardown49();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs49=openExp;
    openExp=function(n){var r=prevOpenFs49.apply(this,arguments);try{if(+n!==49)teardown49();}catch(e){}return r;};
  }
}catch(e){}
})();
