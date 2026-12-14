
"use strict";
/* =====================================================================
   Exp 98 ONLY (Lab System V2, optics expansion): the
   the immersive workspace shell over the Lloyd mirror bench,
   mirroring the Exp 92 and 94 shells. Additive and confined
   to experiment 98: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (LAB_LLOY, buildLloyBench, lloyExtract, lloy2Smp, the gates,
   tolerances and scoring) is not touched.
   ===================================================================== */
(function(){
var panel98=null,curSession98=null,railObs98=null,railRaf98=false,railSigCache98=null,railGatesEl98=null,railListEl98=null;
function L98(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L98(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is98Session(s){return !!(s&&s.exp&&s.exp.n===98);}
function lloyEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#lloyScene"),state:st.querySelector("#lloyState"),
    tbl:st.querySelector("#lloyTblPanel"),data:st.querySelector("#lloyData"),
    hint:st.querySelector("#lloyHint"),rec:st.querySelector("#lloyRec"),
    tally:st.querySelector("#lloyCtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel98(){
  var els=lloyEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel98==="table"?"":"none";
  if(els.data)els.data.style.display=panel98==="graph"?"":"none";
  try{if(curSession98&&curSession98.bench)curSession98.bench.tblOpen=(panel98==="table");}catch(e){}
  var dock=document.getElementById("fs98Dock"),main=document.getElementById("fs98Main"),
      scrim=document.getElementById("fs98Scrim"),bT=document.getElementById("fs98BtnTable"),
      bG=document.getElementById("fs98BtnGraph"),title=document.getElementById("fs98DockTitle");
  if(dock)dock.classList.toggle("open",!!panel98);
  if(main)main.classList.toggle("dock-open",!!panel98);
  if(scrim)scrim.classList.toggle("open",!!panel98);
  if(bT){bT.classList.toggle("on",panel98==="table");bT.setAttribute("aria-pressed",panel98==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel98==="graph");bG.setAttribute("aria-pressed",panel98==="graph"?"true":"false");}
  if(title)title.textContent=panel98==="table"?TT("جدول القراءات","Readings table"):panel98==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap98(x,y){
  var svg=document.getElementById("lloy2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:992,button:0}));}catch(e){}
}
function fitSample98(ix){
  var s=curSession98;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap98(170,59+ix*29);
}
function refreshRail98(){
  var s=curSession98;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof lloyExtract!=="function"||typeof lloy2Smp!=="function")return;
    var smp=lloy2Smp(b);
    var ex=lloyExtract(smp.runs,smp.hRuns,LAB_LLOY.SAMPLES[smp.ix0],smp.verdict);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return lloyExtract(sm.runs,sm.hRuns,LAB_LLOY.SAMPLES[sm.ix0],sm.verdict).ok;}).length;
    var prog=document.getElementById("fs98Prog");
    if(prog)prog.textContent=TT("مسافات محسوبة ","Counted distances ")+NUM(counted)+" / "+NUM(6)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig98=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)
      +"|"+smp.L+"|"+(smp.gaugeIn?1:0)+"|"+smp.jaw+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.runs.map(function(r){return r.counted?"1":(r.cause||"x");}).join("")+"~"+sm.hRuns.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs98Gates");
    var list=document.getElementById("fs98Samples");
    var railStale98=railSig98!==railSigCache98||gates!==railGatesEl98||list!==railListEl98;
    if(gates&&railStale98){
      var rows=[
        [TT("هدب التداخل على وجه الشاشة: طاقة الليزر تعمل","Interference fringes on the screen face: the laser power is on"),!!b.power],
        [TT("مسافات محسوبة بهذه البطاقة ","Counted distances with this card ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("أطول مسافة L = 1100 mm محسوبة","The longest distance, L = 1100 mm, is counted"),ex.gates.hasLong],
        [TT("قراءات ارتفاع محسوبة ","Counted height readings ")+NUM(ex.gates.hN)+" / "+NUM(6),ex.gates.hasH],
        [TT("حكم التلامس: الهدبة الصفرية مظلمة","Contact verdict: the zero-order fringe is dark"),ex.gates.verdictOk],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs98-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale98){
      var names=(typeof LANG!=="undefined"&&LANG==="en")?["Card A","Card B","Card C"]:["بطاقة أ","بطاقة ب","بطاقة ج"];
      var html='<div class="fs98-sgrp">'+TT("بطاقات الارتفاع","Height cards")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=lloyExtract(sm.runs,sm.hRuns,LAB_LLOY.SAMPLES[sm.ix0],sm.verdict);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("مسافات محسوبة ","Counted distances ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        html+='<button type="button" class="fs98-srow'+(fitted?" on":"")+'" data-smp98="'+i+'"><span class="fs98-snum">'+NUM(i+1)+'</span><span class="grow">'+names[i]+' · <span dir="ltr">532 nm</span></span>'+'<span class="fs98-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp98]").forEach(function(btn){
        btn.onclick=function(){fitSample98(+btn.getAttribute("data-smp98"));};
      });
    }
    if(railStale98){railSigCache98=railSig98;railGatesEl98=gates;railListEl98=list;}
    var badge=document.getElementById("fs98TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length+smp.hRuns.length);
  }catch(e){}
}
function openOrbi98(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs98(session){
  curSession98=session;
  var els=lloyEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs98-shell")){refreshRail98();return;}
  panel98=null;
  document.body.classList.add("fs98");
  stage.classList.add("fs98-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs98-shell";
  var top=document.createElement("div");top.className="fs98-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs98-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs98-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs98-prog";prog.id="fs98Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs98-main";main.id="fs98Main";
  var railS=document.createElement("aside");railS.className="fs98-rail fs98-rail-stage";
  var card1=document.createElement("div");card1.className="fs98-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs98Gates";gates.className="fs98-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs98-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs98Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs98-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs98-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs98-rail fs98-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs98-tool";bT.id="fs98BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs98-badge";badge.id="fs98TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel98=panel98==="table"?null:"table";applyPanel98();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs98-tool";bG.id="fs98BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel98=panel98==="graph"?null:"graph";applyPanel98();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs98-orbi";orbi.id="fs98OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs98-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi98;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs98-dock";dock.id="fs98Dock";
  var dhead=document.createElement("div");dhead.className="fs98-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs98DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs98-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel98=null;applyPanel98();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs98-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel98=null;applyPanel98();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs98-scrim";scrim.id="fs98Scrim";
  scrim.onclick=function(){panel98=null;applyPanel98();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel98();
  refreshRail98();
  if(railObs98){try{railObs98.disconnect();}catch(e){}railObs98=null;}
  if(els.state&&window.MutationObserver){
    railObs98=new MutationObserver(function(){
      if(railRaf98)return;railRaf98=true;
      requestAnimationFrame(function(){railRaf98=false;refreshRail98();});
    });
    railObs98.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown98(){
  document.body.classList.remove("fs98");
  panel98=null;curSession98=null;railSigCache98=null;railGatesEl98=null;railListEl98=null;
  if(railObs98){try{railObs98.disconnect();}catch(e){}railObs98=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel98){panel98=null;applyPanel98();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs98=applyWorkspace;
    applyWorkspace=function(session){
      if(is98Session(session)){try{applyFs98(session);return;}catch(e){}}
      return prevWs98.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep98=showExpStep;
    showExpStep=function(step){var r=prevStep98.apply(this,arguments);try{if(step!=="lab")teardown98();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr98=showScreen;
    showScreen=function(id){var r=prevScr98.apply(this,arguments);try{if(id!=="scr-exp")teardown98();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns98=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns98.apply(this,arguments);try{teardown98();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs98=openExp;
    openExp=function(n){var r=prevOpenFs98.apply(this,arguments);try{if(+n!==98)teardown98();}catch(e){}return r;};
  }
}catch(e){}
})();
