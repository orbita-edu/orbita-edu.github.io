
"use strict";
/* =====================================================================
   Exp 88 ONLY (Lab System V2, tenth conversion): the fullscreen
   workspace, mirroring the shipped Exp 83, Exp 62, Exp 40, Exp 86,
   Exp 84, Exp 85, Exp 31, Exp 32 and Exp 45 shells. Additive and
   confined to experiment 88: it wraps the desktop workspace hook so
   that, for this bench alone, the stage is rebuilt as a fullscreen
   three-zone workspace: a slim top bar (exit, title, counted chip),
   a stage/gates/samples rail, the bench scene centred as large as
   the viewport allows, a tools rail (table and graph panel buttons,
   instructions, a compact Orbi entry), and the bench's own table
   and graph blocks re-homed as panels: a dock beside the bench on
   desktop, a bottom sheet on mobile. The bench engine (LAB_SLD,
   buildSldBench, sldExtract, sld2Smp, the gates, tolerances,
   scoring and sample logic) is not touched: every node the builder
   creates is only re-parented, never rebuilt, and every reading
   still lands in the same table and graph through the same paint
   path. The rail names only what the bench itself states openly
   (the fitted cartridge and its stated slit width, the bench
   switch states, the standing cursor positions and the standing
   width between them, and the counted runs and distinct distances
   of the learner's own table): the accepted wavelength and the
   true positions of the minima are the unknowns of this
   experiment, so the rail never names, computes or displays any
   wavelength, any true minimum position or any extracted result.
   Sample switching from the rail goes through the bench's own
   fitSample, published on the session as _orbFitSample
   (Optics Realism Batch 4: no sample panel inside the scene).
   Every other experiment keeps the existing workspace exactly as
   it is, and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel88=null,curSession88=null,railObs88=null,railRaf88=false,railSigCache88=null,railGatesEl88=null,railListEl88=null;
function L88(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L88(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is88Session(s){return !!(s&&s.exp&&s.exp.n===88);}
function sldEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#sldScene"),state:st.querySelector("#sldState"),
    tbl:st.querySelector("#sldTblPanel"),data:st.querySelector("#sldData"),
    hint:st.querySelector("#sldHint"),rec:st.querySelector("#sldRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel88(){
  var els=sldEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel88==="table"?"":"none";
  if(els.data)els.data.style.display=panel88==="graph"?"":"none";
  try{if(curSession88&&curSession88.bench)curSession88.bench.tblOpen=(panel88==="table");}catch(e){}
  var dock=document.getElementById("fs88Dock"),main=document.getElementById("fs88Main"),
      scrim=document.getElementById("fs88Scrim"),bT=document.getElementById("fs88BtnTable"),
      bG=document.getElementById("fs88BtnGraph"),title=document.getElementById("fs88DockTitle");
  if(dock)dock.classList.toggle("open",!!panel88);
  if(main)main.classList.toggle("dock-open",!!panel88);
  if(scrim)scrim.classList.toggle("open",!!panel88);
  if(bT){bT.classList.toggle("on",panel88==="table");bT.setAttribute("aria-pressed",panel88==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel88==="graph");bG.setAttribute("aria-pressed",panel88==="graph"?"true":"false");}
  if(title)title.textContent=panel88==="table"?TT("جدول القراءات","Readings table"):panel88==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap88(x,y){
  var svg=document.getElementById("sld2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:988,button:0}));}catch(e){}
}
function fitSample88(ix){
  var s=curSession88;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap88(170,59+ix*29);
}
function refreshRail88(){
  var s=curSession88;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof sldExtract!=="function"||typeof sld2Smp!=="function")return;
    var smp=sld2Smp(b);
    var ex=sldExtract(smp.runs);
    var distinct=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return sldExtract(sm.runs).ok;}).length;
    var prog=document.getElementById("fs88Prog");
    if(prog)prog.textContent=TT("مسافات محسوبة ","Counted distances ")+NUM(distinct)+" / "+NUM(5)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    /* Perf pass, as on the fs83 and fs84 rails: the gates card and
       the samples list are rebuilt only when their inputs actually
       changed (fitted sample, language, switch states, finished
       flag, or the recorded runs of every sample). A drag move of
       the screen or of a cursor changes none of them, so drag
       frames leave both panels untouched. */
    var railSig88=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)+(b.shutter?1:0)+(b.lights?1:0)
      +"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.runs.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs88Gates");
    var list=document.getElementById("fs88Samples");
    var railStale88=railSig88!==railSigCache88||gates!==railGatesEl88||list!==railListEl88;
    if(gates&&railStale88){
      var rows=[
        [TT("نمط على الشاشة: الليزر يعمل ومصراعه مفتوح","A pattern on the screen: the laser is on and its shutter open"),!!(b.power&&b.shutter)],
        [TT("الغرفة مظلمة: إضاءة الغرفة مطفأة","The room is dark: the room lights are off"),!b.lights],
        [TT("مسافات مختلفة محسوبة بهذه الخرطوشة ","Counted distinct distances with this cartridge ")+NUM(distinct)+" / "+NUM(5),distinct>=5],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your runs"),ex.ok],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs88-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale88){
      var html='<div class="fs88-sgrp">'+TT("خراطيش الشق","Slit cartridges")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=sldExtract(sm.runs);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete")
          :TT("مسافات محسوبة ","Counted distances ")+NUM(e2.gates.distinct)+" / "+NUM(5);
        html+='<button type="button" class="fs88-srow'+(fitted?" on":"")+'" data-smp88="'+i+'"><span class="fs88-snum">'+NUM(i+1)+'</span><span class="grow" dir="ltr">a = '+sldFmt2(sm.a)+" mm</span>"+'<span class="fs88-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp88]").forEach(function(btn){
        btn.onclick=function(){fitSample88(+btn.getAttribute("data-smp88"));};
      });
    }
    if(railStale88){railSigCache88=railSig88;railGatesEl88=gates;railListEl88=list;}
    var badge=document.getElementById("fs88TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length);
  }catch(e){}
}
function openOrbi88(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs88(session){
  curSession88=session;
  var els=sldEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs88-shell")){refreshRail88();return;}
  panel88=null;
  document.body.classList.add("fs88");
  stage.classList.add("fs88-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs88-shell";
  var top=document.createElement("div");top.className="fs88-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs88-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs88-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs88-prog";prog.id="fs88Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs88-main";main.id="fs88Main";
  var railS=document.createElement("aside");railS.className="fs88-rail fs88-rail-stage";
  var card1=document.createElement("div");card1.className="fs88-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs88Gates";gates.className="fs88-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs88-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs88Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs88-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs88-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs88-rail fs88-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs88-tool";bT.id="fs88BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs88-badge";badge.id="fs88TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel88=panel88==="table"?null:"table";applyPanel88();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs88-tool";bG.id="fs88BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel88=panel88==="graph"?null:"graph";applyPanel88();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs88-orbi";orbi.id="fs88OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs88-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi88;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs88-dock";dock.id="fs88Dock";
  var dhead=document.createElement("div");dhead.className="fs88-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs88DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs88-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel88=null;applyPanel88();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs88-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel88=null;applyPanel88();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs88-scrim";scrim.id="fs88Scrim";
  scrim.onclick=function(){panel88=null;applyPanel88();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel88();
  refreshRail88();
  if(railObs88){try{railObs88.disconnect();}catch(e){}railObs88=null;}
  if(els.state&&window.MutationObserver){
    railObs88=new MutationObserver(function(){
      if(railRaf88)return;railRaf88=true;
      requestAnimationFrame(function(){railRaf88=false;refreshRail88();});
    });
    railObs88.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown88(){
  document.body.classList.remove("fs88");
  panel88=null;curSession88=null;railSigCache88=null;railGatesEl88=null;railListEl88=null;
  if(railObs88){try{railObs88.disconnect();}catch(e){}railObs88=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel88){panel88=null;applyPanel88();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs88=applyWorkspace;
    applyWorkspace=function(session){
      if(is88Session(session)){try{applyFs88(session);return;}catch(e){}}
      return prevWs88.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep88=showExpStep;
    showExpStep=function(step){var r=prevStep88.apply(this,arguments);try{if(step!=="lab")teardown88();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr88=showScreen;
    showScreen=function(id){var r=prevScr88.apply(this,arguments);try{if(id!=="scr-exp")teardown88();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns88=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns88.apply(this,arguments);try{teardown88();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs88=openExp;
    openExp=function(n){var r=prevOpenFs88.apply(this,arguments);try{if(+n!==88)teardown88();}catch(e){}return r;};
  }
}catch(e){}
})();
