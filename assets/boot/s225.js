
"use strict";
/* =====================================================================
   Exp 45 ONLY (Lab System V2, ninth conversion): the fullscreen
   workspace, mirroring the shipped Exp 83, Exp 62, Exp 40, Exp 86,
   Exp 84, Exp 85, Exp 31 and Exp 32 shells. Additive and confined
   to experiment 45: it wraps the desktop workspace hook so that,
   for this bench alone, the stage is rebuilt as a fullscreen
   three-zone workspace: a slim top bar (exit, title, counted chip),
   a stage/gates/samples rail, the bench scene centred as large as
   the viewport allows, a tools rail (table and graph panel buttons,
   instructions, a compact Orbi entry), and the bench's own table
   and graph blocks re-homed as panels: a dock beside the bench on
   desktop, a bottom sheet on mobile. The bench engine (LAB_SLIT,
   buildSlit2Bench, slitExtract, slit2Smp, the gates, tolerances,
   scoring and sample logic) is not touched: every node the builder
   creates is only re-parented, never rebuilt, and every reading
   still lands in the same table and graph through the same paint
   path. The rail names only what the bench itself states openly
   (the fitted sample and its stated slit separation, screen
   distance and span order, the target selected and the recorded
   positions' presence): the wavelength of every sample's laser
   and its true fringe spacing are the unknowns of this experiment,
   so the rail never names, computes or displays any wavelength,
   any true spacing or any extracted result. Sample switching from
   the rail goes through the bench's own fitSample, published
   on the session as _orbFitSample (Optics Realism Batch 4:
   no sample panel inside the scene). Every other experiment
   keeps the existing workspace exactly as it is, and leaving the
   lab removes the body class that scopes every style above, with
   no residue.
   ===================================================================== */
(function(){
var panel45=null,curSession45=null,railObs45=null,railRaf45=false,railSigCache45=null,railGatesEl45=null,railListEl45=null;
function L45(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L45(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is45Session(s){return !!(s&&s.exp&&s.exp.n===45);}
function slitEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#slitScene"),state:st.querySelector("#slitState"),
    tbl:st.querySelector("#slitTblPanel"),data:st.querySelector("#slitData"),
    hint:st.querySelector("#slitHint"),rec:st.querySelector("#slitRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel45(){
  var els=slitEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel45==="table"?"":"none";
  if(els.data)els.data.style.display=panel45==="graph"?"":"none";
  try{if(curSession45&&curSession45.bench)curSession45.bench.tblOpen=(panel45==="table");}catch(e){}
  var dock=document.getElementById("fs45Dock"),main=document.getElementById("fs45Main"),
      scrim=document.getElementById("fs45Scrim"),bT=document.getElementById("fs45BtnTable"),
      bG=document.getElementById("fs45BtnGraph"),title=document.getElementById("fs45DockTitle");
  if(dock)dock.classList.toggle("open",!!panel45);
  if(main)main.classList.toggle("dock-open",!!panel45);
  if(scrim)scrim.classList.toggle("open",!!panel45);
  if(bT){bT.classList.toggle("on",panel45==="table");bT.setAttribute("aria-pressed",panel45==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel45==="graph");bG.setAttribute("aria-pressed",panel45==="graph"?"true":"false");}
  if(title)title.textContent=panel45==="table"?TT("جدول القراءات","Readings table"):panel45==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap45(x,y){
  var svg=document.getElementById("slit2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:941,button:0}));}catch(e){}
}
function fitSample45(ix){
  var s=curSession45;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap45(120,48+ix*28+13);
}
function refreshRail45(){
  var s=curSession45;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof slitExtract!=="function"||typeof slit2Smp!=="function")return;
    var smp=slit2Smp(b),ex=slitExtract(smp);
    var doneN=b.samples.filter(function(sm){return slitExtract(sm).ok;}).length;
    var prog=document.getElementById("fs45Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted rows ")+NUM(ex.counted)+" / "+NUM(6)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig45=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return (sm.rows||[]).map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs45Gates");
    var list=document.getElementById("fs45Samples");
    var railStale45=railSig45!==railSigCache45||gates!==railGatesEl45||list!==railListEl45;
    if(gates&&railStale45){
      var rows=[
        [TT("قياسات محسوبة بهذه العينة ","Counted rows with this sample ")+NUM(ex.counted)+" / "+NUM(6),ex.counted>=6],
        [TT("مدى بعد القياسات المحسوبة ","Distance span of the counted rows ")+NUM(Math.round(ex.spanD*100))+" / 50 cm",ex.spanD>=0.50],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs45-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale45){
      var html='<div class="fs45-sgrp">'+TT("عينات الشق المزدوج","Double slit samples")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=slitExtract(sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete")
          :TT("قياسات محسوبة ","Counted rows ")+NUM(e2.counted)+" / "+NUM(6);
        html+='<button type="button" class="fs45-srow'+(fitted?" on":"")+'" data-smp45="'+i+'"><span class="fs45-snum">'+NUM(i+1)+'</span><span class="grow" dir="ltr">d = '+sm.d.toFixed(2)+' mm</span><span class="fs45-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp45]").forEach(function(btn){
        btn.onclick=function(){fitSample45(+btn.getAttribute("data-smp45"));};
      });
    }
    if(railStale45){railSigCache45=railSig45;railGatesEl45=gates;railListEl45=list;}
    var badge=document.getElementById("fs45TblCount");
    if(badge)badge.textContent=NUM(ex.rows);
  }catch(e){}
}
function openOrbi45(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:942,button:0}));}catch(e){}
  });
}
function applyFs45(session){
  curSession45=session;
  var els=slitEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs45-shell")){refreshRail45();return;}
  panel45=null;
  document.body.classList.add("fs45");
  stage.classList.add("fs45-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs45-shell";
  var top=document.createElement("div");top.className="fs45-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs45-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs45-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs45-prog";prog.id="fs45Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs45-main";main.id="fs45Main";
  var railS=document.createElement("aside");railS.className="fs45-rail fs45-rail-stage";
  var card1=document.createElement("div");card1.className="fs45-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs45Gates";gates.className="fs45-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs45-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs45Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs45-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs45-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs45-rail fs45-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs45-tool";bT.id="fs45BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs45-badge";badge.id="fs45TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel45=panel45==="table"?null:"table";applyPanel45();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs45-tool";bG.id="fs45BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel45=panel45==="graph"?null:"graph";applyPanel45();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs45-orbi";orbi.id="fs45OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs45-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi45;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs45-dock";dock.id="fs45Dock";
  var dhead=document.createElement("div");dhead.className="fs45-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs45DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs45-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel45=null;applyPanel45();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs45-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel45=null;applyPanel45();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs45-scrim";scrim.id="fs45Scrim";
  scrim.onclick=function(){panel45=null;applyPanel45();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel45();
  refreshRail45();
  if(railObs45){try{railObs45.disconnect();}catch(e){}railObs45=null;}
  if(els.state&&window.MutationObserver){
    railObs45=new MutationObserver(function(){
      if(railRaf45)return;railRaf45=true;
      requestAnimationFrame(function(){railRaf45=false;refreshRail45();});
    });
    railObs45.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown45(){
  document.body.classList.remove("fs45");
  panel45=null;curSession45=null;railSigCache45=null;railGatesEl45=null;railListEl45=null;
  if(railObs45){try{railObs45.disconnect();}catch(e){}railObs45=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel45){panel45=null;applyPanel45();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs45=applyWorkspace;
    applyWorkspace=function(session){
      if(is45Session(session)){try{applyFs45(session);return;}catch(e){}}
      return prevWs45.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep45=showExpStep;
    showExpStep=function(step){var r=prevStep45.apply(this,arguments);try{if(step!=="lab")teardown45();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr45=showScreen;
    showScreen=function(id){var r=prevScr45.apply(this,arguments);try{if(id!=="scr-exp")teardown45();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns45=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns45.apply(this,arguments);try{teardown45();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs45=openExp;
    openExp=function(n){var r=prevOpenFs45.apply(this,arguments);try{if(+n!==45)teardown45();}catch(e){}return r;};
  }
}catch(e){}
})();
