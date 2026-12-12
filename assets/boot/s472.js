
"use strict";
/* =====================================================================
   Exp 92 ONLY (Lab System V2, optics expansion): the
   fullscreen workspace, mirroring the shipped optics
   shells. Additive and confined to experiment 92: it wraps
   the desktop workspace hook so that, for this bench alone,
   the stage is rebuilt as a fullscreen three-zone
   workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/samples rail, the bench scene centred as
   large as the viewport allows, a tools rail (table and
   graph panel buttons, instructions, a compact Orbi
   entry), and the bench's own table and graph blocks
   re-homed as panels: a dock beside the bench on desktop,
   a bottom sheet on mobile. The bench engine (LAB_MIC,
   buildMicBench, micExtract, mic2Smp, the gates,
   tolerances, scoring and sample logic) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same table
   and graph through the same paint path. The rail names
   only what the bench itself states openly (the fitted
   laser and its stated plate value, the power state,
   whether the pattern stands centred, the student's own
   tally, and the counted rows and displacement span of
   the learner's own table): the true wavelength is the
   unknown of this experiment, so the rail never names,
   computes or displays it. Sample switching from the rail
   goes through the bench's own fitSample, published on the
   session as _orbFitSample (no sample panel inside the
   scene). Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes
   the body class that scopes every style above, with no
   residue.
   ===================================================================== */
(function(){
var panel92=null,curSession92=null,railObs92=null,railRaf92=false,railSigCache92=null,railGatesEl92=null,railListEl92=null;
function L92(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L92(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is92Session(s){return !!(s&&s.exp&&s.exp.n===92);}
function micEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#micScene"),state:st.querySelector("#micState"),
    tbl:st.querySelector("#micTblPanel"),data:st.querySelector("#micData"),
    hint:st.querySelector("#micHint"),rec:st.querySelector("#micRec"),
    tally:st.querySelector("#micTallyRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel92(){
  var els=micEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel92==="table"?"":"none";
  if(els.data)els.data.style.display=panel92==="graph"?"":"none";
  try{if(curSession92&&curSession92.bench)curSession92.bench.tblOpen=(panel92==="table");}catch(e){}
  var dock=document.getElementById("fs92Dock"),main=document.getElementById("fs92Main"),
      scrim=document.getElementById("fs92Scrim"),bT=document.getElementById("fs92BtnTable"),
      bG=document.getElementById("fs92BtnGraph"),title=document.getElementById("fs92DockTitle");
  if(dock)dock.classList.toggle("open",!!panel92);
  if(main)main.classList.toggle("dock-open",!!panel92);
  if(scrim)scrim.classList.toggle("open",!!panel92);
  if(bT){bT.classList.toggle("on",panel92==="table");bT.setAttribute("aria-pressed",panel92==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel92==="graph");bG.setAttribute("aria-pressed",panel92==="graph"?"true":"false");}
  if(title)title.textContent=panel92==="table"?TT("جدول القراءات","Readings table"):panel92==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap92(x,y){
  var svg=document.getElementById("mic2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:992,button:0}));}catch(e){}
}
function fitSample92(ix){
  var s=curSession92;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap92(170,59+ix*29);
}
function refreshRail92(){
  var s=curSession92;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof micExtract!=="function"||typeof mic2Smp!=="function")return;
    var smp=mic2Smp(b);
    var ex=micExtract(smp.runs,smp.plate);
    var counted=ex.gates.counted,span=ex.gates.span;
    var doneN=b.samples.filter(function(sm){return micExtract(sm.runs,sm.plate).ok;}).length;
    var centred=Math.hypot(smp.tx,smp.ty)<=16;
    var prog=document.getElementById("fs92Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted rows ")+NUM(counted)+" / "+NUM(5)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig92=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)+(centred?1:0)
      +"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.runs.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs92Gates");
    var list=document.getElementById("fs92Samples");
    var railStale92=railSig92!==railSigCache92||gates!==railGatesEl92||list!==railListEl92;
    if(gates&&railStale92){
      var rows=[
        [TT("هدب على الشاشة: طاقة الليزر تعمل","Fringes on the screen: the laser power is on"),!!b.power],
        [TT("النمط موسّط على الصليب","The pattern is centred on the crosshair"),centred],
        [TT("قياسات محسوبة بهذا الليزر ","Counted rows with this laser ")+NUM(counted)+" / "+NUM(5),counted>=5],
        [TT("مدى إزاحة القياسات المحسوبة ","Displacement span of the counted rows ")+span.toFixed(1)+" / 40 µm",span>=40],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs92-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale92){
      var names=(typeof LANG!=="undefined"&&LANG==="en")?["Green laser","Helium-neon laser","Red diode laser"]:["ليزر أخضر","ليزر هيليوم نيون","ليزر أحمر"];
      var html='<div class="fs92-sgrp">'+TT("الليزرات","Lasers")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=micExtract(sm.runs,sm.plate);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("قياسات محسوبة ","Counted rows ")+NUM(e2.gates.counted)+" / "+NUM(5);
        html+='<button type="button" class="fs92-srow'+(fitted?" on":"")+'" data-smp92="'+i+'"><span class="fs92-snum">'+NUM(i+1)+'</span><span class="grow">'+names[i]+' · <span dir="ltr">'+sm.plate+' nm</span></span>'+'<span class="fs92-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp92]").forEach(function(btn){
        btn.onclick=function(){fitSample92(+btn.getAttribute("data-smp92"));};
      });
    }
    if(railStale92){railSigCache92=railSig92;railGatesEl92=gates;railListEl92=list;}
    var badge=document.getElementById("fs92TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length);
  }catch(e){}
}
function openOrbi92(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs92(session){
  curSession92=session;
  var els=micEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs92-shell")){refreshRail92();return;}
  panel92=null;
  document.body.classList.add("fs92");
  stage.classList.add("fs92-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs92-shell";
  var top=document.createElement("div");top.className="fs92-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs92-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs92-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs92-prog";prog.id="fs92Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs92-main";main.id="fs92Main";
  var railS=document.createElement("aside");railS.className="fs92-rail fs92-rail-stage";
  var card1=document.createElement("div");card1.className="fs92-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs92Gates";gates.className="fs92-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs92-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs92Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs92-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs92-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs92-rail fs92-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs92-tool";bT.id="fs92BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs92-badge";badge.id="fs92TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel92=panel92==="table"?null:"table";applyPanel92();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs92-tool";bG.id="fs92BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel92=panel92==="graph"?null:"graph";applyPanel92();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs92-orbi";orbi.id="fs92OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs92-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi92;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs92-dock";dock.id="fs92Dock";
  var dhead=document.createElement("div");dhead.className="fs92-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs92DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs92-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel92=null;applyPanel92();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs92-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel92=null;applyPanel92();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs92-scrim";scrim.id="fs92Scrim";
  scrim.onclick=function(){panel92=null;applyPanel92();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel92();
  refreshRail92();
  if(railObs92){try{railObs92.disconnect();}catch(e){}railObs92=null;}
  if(els.state&&window.MutationObserver){
    railObs92=new MutationObserver(function(){
      if(railRaf92)return;railRaf92=true;
      requestAnimationFrame(function(){railRaf92=false;refreshRail92();});
    });
    railObs92.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown92(){
  document.body.classList.remove("fs92");
  panel92=null;curSession92=null;railSigCache92=null;railGatesEl92=null;railListEl92=null;
  if(railObs92){try{railObs92.disconnect();}catch(e){}railObs92=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel92){panel92=null;applyPanel92();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs92=applyWorkspace;
    applyWorkspace=function(session){
      if(is92Session(session)){try{applyFs92(session);return;}catch(e){}}
      return prevWs92.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep92=showExpStep;
    showExpStep=function(step){var r=prevStep92.apply(this,arguments);try{if(step!=="lab")teardown92();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr92=showScreen;
    showScreen=function(id){var r=prevScr92.apply(this,arguments);try{if(id!=="scr-exp")teardown92();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns92=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns92.apply(this,arguments);try{teardown92();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs92=openExp;
    openExp=function(n){var r=prevOpenFs92.apply(this,arguments);try{if(+n!==92)teardown92();}catch(e){}return r;};
  }
}catch(e){}
})();
