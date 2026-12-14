
"use strict";
/* =====================================================================
   Exp 94 ONLY (Lab System V2, optics expansion): the
   fullscreen workspace, mirroring the shipped optics
   shells. Additive and confined to experiment 94: it wraps
   the desktop workspace hook so that, for this bench alone,
   the stage is rebuilt as a fullscreen three-zone
   workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/samples rail, the bench scene centred as
   large as the viewport allows, a tools rail (table and
   graph panel buttons, instructions, a compact Orbi
   entry), and the bench's own table and graph blocks
   re-homed as panels: a dock beside the bench on desktop,
   a bottom sheet on mobile. The bench engine (LAB_GLS,
   buildGlsBench, glsExtract, gls2Smp, the gates,
   tolerances, scoring and sample logic) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same table
   and graph through the same paint path. The rail names
   only what the bench itself states openly (the fitted
   plate and its stated laser wavelength, the power state,
   whether the pattern stands centred, whether the zero
   check is done, the student's own tally, and the
   counted rows and angle span of the learner's own
   table): the true refractive index is the unknown of
   this experiment, so the rail never names, computes or
   displays it. Sample switching from the rail
   goes through the bench's own fitSample, published on the
   session as _orbFitSample (no sample panel inside the
   scene). Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes
   the body class that scopes every style above, with no
   residue.
   ===================================================================== */
(function(){
var panel94=null,curSession94=null,railObs94=null,railRaf94=false,railSigCache94=null,railGatesEl94=null,railListEl94=null;
function L94(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L94(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is94Session(s){return !!(s&&s.exp&&s.exp.n===94);}
function glsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#glsScene"),state:st.querySelector("#glsState"),
    tbl:st.querySelector("#glsTblPanel"),data:st.querySelector("#glsData"),
    hint:st.querySelector("#glsHint"),rec:st.querySelector("#glsRec"),
    tally:st.querySelector("#glsTallyRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel94(){
  var els=glsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel94==="table"?"":"none";
  if(els.data)els.data.style.display=panel94==="graph"?"":"none";
  try{if(curSession94&&curSession94.bench)curSession94.bench.tblOpen=(panel94==="table");}catch(e){}
  var dock=document.getElementById("fs94Dock"),main=document.getElementById("fs94Main"),
      scrim=document.getElementById("fs94Scrim"),bT=document.getElementById("fs94BtnTable"),
      bG=document.getElementById("fs94BtnGraph"),title=document.getElementById("fs94DockTitle");
  if(dock)dock.classList.toggle("open",!!panel94);
  if(main)main.classList.toggle("dock-open",!!panel94);
  if(scrim)scrim.classList.toggle("open",!!panel94);
  if(bT){bT.classList.toggle("on",panel94==="table");bT.setAttribute("aria-pressed",panel94==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel94==="graph");bG.setAttribute("aria-pressed",panel94==="graph"?"true":"false");}
  if(title)title.textContent=panel94==="table"?TT("جدول القراءات","Readings table"):panel94==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap94(x,y){
  var svg=document.getElementById("gls2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:992,button:0}));}catch(e){}
}
function fitSample94(ix){
  var s=curSession94;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap94(170,59+ix*29);
}
function refreshRail94(){
  var s=curSession94;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof glsExtract!=="function"||typeof gls2Smp!=="function")return;
    var smp=gls2Smp(b);
    var ex=glsExtract(smp.runs,smp.plate);
    var counted=ex.gates.counted,span=ex.gates.span;
    var doneN=b.samples.filter(function(sm){return glsExtract(sm.runs,LAB_GLS.SAMPLES[sm.ix0]).ok;}).length;
    var centred=Math.hypot(smp.tx,smp.ty)<=16;
    var zeroSet=!!smp.zeroSet;
    var prog=document.getElementById("fs94Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted rows ")+NUM(counted)+" / "+NUM(6)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig94=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)+(centred?1:0)
      +"|"+(zeroSet?1:0)+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.runs.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs94Gates");
    var list=document.getElementById("fs94Samples");
    var railStale94=railSig94!==railSigCache94||gates!==railGatesEl94||list!==railListEl94;
    if(gates&&railStale94){
      var rows=[
        [TT("هدب على الشاشة: طاقة الليزر تعمل","Fringes on the screen: the laser power is on"),!!b.power],
        [TT("النمط موسّط على الصليب","The pattern is centred on the crosshair"),centred],
        [TT("فحص الصفر تم عند التعامد","The zero check is done at normal incidence"),zeroSet],
        [TT("قياسات محسوبة بهذا اللوح ","Counted rows with this plate ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("مدى زاوية القياسات المحسوبة ","Angle span of the counted rows ")+span.toFixed(1)+" / 5°",span>=5],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs94-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale94){
      var names=(typeof LANG!=="undefined"&&LANG==="en")?["Glass plate A · green laser","Glass plate B · helium-neon laser","Glass plate C · red laser"]:["لوح زجاجي أ · ليزر أخضر","لوح زجاجي ب · ليزر هيليوم نيون","لوح زجاجي ج · ليزر أحمر"];
      var html='<div class="fs94-sgrp">'+TT("الألواح الزجاجية","Glass plates")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=glsExtract(sm.runs,LAB_GLS.SAMPLES[sm.ix0]);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("قياسات محسوبة ","Counted rows ")+NUM(e2.gates.counted)+" / "+NUM(5);
        html+='<button type="button" class="fs94-srow'+(fitted?" on":"")+'" data-smp94="'+i+'"><span class="fs94-snum">'+NUM(i+1)+'</span><span class="grow">'+names[i]+' · <span dir="ltr">'+sm.plate+' nm</span></span>'+'<span class="fs94-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp94]").forEach(function(btn){
        btn.onclick=function(){fitSample94(+btn.getAttribute("data-smp94"));};
      });
    }
    if(railStale94){railSigCache94=railSig94;railGatesEl94=gates;railListEl94=list;}
    var badge=document.getElementById("fs94TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length);
  }catch(e){}
}
function openOrbi94(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs94(session){
  curSession94=session;
  var els=glsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs94-shell")){refreshRail94();return;}
  panel94=null;
  document.body.classList.add("fs94");
  stage.classList.add("fs94-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs94-shell";
  var top=document.createElement("div");top.className="fs94-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs94-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs94-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs94-prog";prog.id="fs94Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs94-main";main.id="fs94Main";
  var railS=document.createElement("aside");railS.className="fs94-rail fs94-rail-stage";
  var card1=document.createElement("div");card1.className="fs94-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs94Gates";gates.className="fs94-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs94-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs94Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs94-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs94-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs94-rail fs94-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs94-tool";bT.id="fs94BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs94-badge";badge.id="fs94TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel94=panel94==="table"?null:"table";applyPanel94();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs94-tool";bG.id="fs94BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel94=panel94==="graph"?null:"graph";applyPanel94();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs94-orbi";orbi.id="fs94OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs94-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi94;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs94-dock";dock.id="fs94Dock";
  var dhead=document.createElement("div");dhead.className="fs94-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs94DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs94-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel94=null;applyPanel94();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs94-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel94=null;applyPanel94();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs94-scrim";scrim.id="fs94Scrim";
  scrim.onclick=function(){panel94=null;applyPanel94();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel94();
  refreshRail94();
  if(railObs94){try{railObs94.disconnect();}catch(e){}railObs94=null;}
  if(els.state&&window.MutationObserver){
    railObs94=new MutationObserver(function(){
      if(railRaf94)return;railRaf94=true;
      requestAnimationFrame(function(){railRaf94=false;refreshRail94();});
    });
    railObs94.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown94(){
  document.body.classList.remove("fs94");
  panel94=null;curSession94=null;railSigCache94=null;railGatesEl94=null;railListEl94=null;
  if(railObs94){try{railObs94.disconnect();}catch(e){}railObs94=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel94){panel94=null;applyPanel94();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs94=applyWorkspace;
    applyWorkspace=function(session){
      if(is94Session(session)){try{applyFs94(session);return;}catch(e){}}
      return prevWs94.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep94=showExpStep;
    showExpStep=function(step){var r=prevStep94.apply(this,arguments);try{if(step!=="lab")teardown94();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr94=showScreen;
    showScreen=function(id){var r=prevScr94.apply(this,arguments);try{if(id!=="scr-exp")teardown94();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns94=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns94.apply(this,arguments);try{teardown94();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs94=openExp;
    openExp=function(n){var r=prevOpenFs94.apply(this,arguments);try{if(+n!==94)teardown94();}catch(e){}return r;};
  }
}catch(e){}
})();
