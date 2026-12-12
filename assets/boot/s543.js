
"use strict";
/* =====================================================================
   Exp 15 ONLY (Magnetism Batch 1): the immersive workspace
   shell over the Exp 15 magnetism bench, mirroring the optics shells.
   Additive and confined to experiment 15: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel15=null,curSession15=null,railObs15=null,railRaf15=false,railSigCache15=null,railGatesEl15=null,railListEl15=null;
function L15(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L15(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi15(s){return !!(s&&s.exp&&s.exp.n===15);}
function in3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#in3Scene"),state:st.querySelector("#in3State"),
    tbl:st.querySelector("#in3TblPanel"),data:st.querySelector("#in3Data"),
    hint:st.querySelector("#in3Hint"),rec:st.querySelector("#in3Rec"),
    tally:st.querySelector("#in3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel15(){
  var els=in3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel15==="table"?"":"none";
  if(els.data)els.data.style.display=panel15==="graph"?"":"none";
  try{if(curSession15&&curSession15.bench)curSession15.bench.tblOpen=(panel15==="table");}catch(e){}
  var dock=document.getElementById("fs15Dock"),main=document.getElementById("fs15Main"),
      scrim=document.getElementById("fs15Scrim"),bT=document.getElementById("fs15BtnTable"),
      bG=document.getElementById("fs15BtnGraph"),title=document.getElementById("fs15DockTitle");
  if(dock)dock.classList.toggle("open",!!panel15);
  if(main)main.classList.toggle("dock-open",!!panel15);
  if(scrim)scrim.classList.toggle("open",!!panel15);
  if(bT){bT.classList.toggle("on",panel15==="table");bT.setAttribute("aria-pressed",panel15==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel15==="graph");bG.setAttribute("aria-pressed",panel15==="graph"?"true":"false");}
  if(title)title.textContent=panel15==="table"?TT("جدول القراءات","Readings table"):panel15==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample15(ix){
  var s=curSession15;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail15(){
  var s=curSession15;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof in3Extract!=="function"||typeof in3Smp!=="function")return;
    var smp=in3Smp(b);
    var ex=in3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return in3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs15Prog");
    if(prog)prog.textContent=TT("قيم Nv محسوبة ","Counted Nv values ")+NUM(counted)+" / "+NUM(6)+TT(" · مغناطيسات مكتملة "," · magnets complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig15=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";")
      +"|"+JSON.stringify(Object.keys(b).filter(function(k){return k!=="samples"&&k!=="angle"&&k!=="magX"&&k!=="needle";}).map(function(k){return b[k];}));
    var gates=document.getElementById("fs15Gates");
    var list=document.getElementById("fs15Samples");
    var railStale15=railSig15!==railSigCache15||gates!==railGatesEl15||list!==railListEl15;
    if(gates&&railStale15){
      var rows=[
        [TT("قابس الملف موصول بالجلفانومتر","The coil plug is connected to the galvanometer"),!!b.plugged],
        [TT("قيم Nv محسوبة بهذا المغناطيس ","Counted Nv values on this magnet ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("مدى Nv 180 على الأقل","Nv span at least 180"),ex.gates.span>=180],
        [TT("قيمة Nv عند 350 أو أكثر محسوبة","An Nv value at 350 or more counted"),ex.gates.hasHigh],
        [TT("صف قطب مقلوب محسوب","A flipped-pole row is counted"),ex.gates.hasFlip],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("مغناطيسات مكتملة ","Completed magnets ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs15-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale15){
      var html='<div class="fs15-sgrp">'+TT("مغناطيسات العربة","Carriage magnets")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=in3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("قيم Nv محسوبة ","Counted Nv values ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        var nm=TT(["مغناطيس أ","مغناطيس ب","مغناطيس ج"][i],["Magnet A","Magnet B","Magnet C"][i]);
        html+='<button type="button" class="fs15-srow'+(fitted?" on":"")+'" data-smp15="'+i+'"><span class="fs15-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs15-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp15]").forEach(function(btn){
        btn.onclick=function(){fitSample15(+btn.getAttribute("data-smp15"));};
      });
    }
    if(railStale15){railSigCache15=railSig15;railGatesEl15=gates;railListEl15=list;}
    var badge=document.getElementById("fs15TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi15(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs15(session){
  curSession15=session;
  var els=in3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs15-shell")){refreshRail15();return;}
  panel15=null;
  document.body.classList.add("fs15");
  stage.classList.add("fs15-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs15-shell";
  var top=document.createElement("div");top.className="fs15-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs15-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs15-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs15-prog";prog.id="fs15Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs15-main";main.id="fs15Main";
  var railS=document.createElement("aside");railS.className="fs15-rail fs15-rail-stage";
  var card1=document.createElement("div");card1.className="fs15-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs15Gates";gates.className="fs15-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs15-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs15Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs15-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs15-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs15-rail fs15-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs15-tool";bT.id="fs15BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs15-badge";badge.id="fs15TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel15=panel15==="table"?null:"table";applyPanel15();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs15-tool";bG.id="fs15BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel15=panel15==="graph"?null:"graph";applyPanel15();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs15-orbi";orbi.id="fs15OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs15-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi15;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs15-dock";dock.id="fs15Dock";
  var dhead=document.createElement("div");dhead.className="fs15-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs15DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs15-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel15=null;applyPanel15();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs15-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel15=null;applyPanel15();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs15-scrim";scrim.id="fs15Scrim";
  scrim.onclick=function(){panel15=null;applyPanel15();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel15();
  refreshRail15();
  if(railObs15){try{railObs15.disconnect();}catch(e){}railObs15=null;}
  if(els.state&&window.MutationObserver){
    railObs15=new MutationObserver(function(){
      if(railRaf15)return;railRaf15=true;
      requestAnimationFrame(function(){railRaf15=false;refreshRail15();});
    });
    railObs15.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown15(){
  document.body.classList.remove("fs15");
  panel15=null;curSession15=null;railSigCache15=null;railGatesEl15=null;railListEl15=null;
  if(railObs15){try{railObs15.disconnect();}catch(e){}railObs15=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel15){panel15=null;applyPanel15();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs15=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi15(session)){try{applyFs15(session);return;}catch(e){}}
      return prevWs15.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep15=showExpStep;
    showExpStep=function(step){var r=prevStep15.apply(this,arguments);try{if(step!=="lab")teardown15();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr15=showScreen;
    showScreen=function(id){var r=prevScr15.apply(this,arguments);try{if(id!=="scr-exp")teardown15();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns15=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns15.apply(this,arguments);try{teardown15();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs15=openExp;
    openExp=function(n){var r=prevOpenFs15.apply(this,arguments);try{if(+n!==15)teardown15();}catch(e){}return r;};
  }
}catch(e){}
})();
