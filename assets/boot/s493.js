
"use strict";
/* =====================================================================
   Exp 95 ONLY (Lab System V2, optics expansion): the
   the immersive workspace shell over the Newton rings bench,
   mirroring the Exp 92 and 94 shells. Additive and confined
   to experiment 95: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (LAB_NEWT, buildNewtBench, newtExtract, newt2Smp, the gates,
   tolerances and scoring) is not touched.
   ===================================================================== */
(function(){
var panel95=null,curSession95=null,railObs95=null,railRaf95=false,railSigCache95=null,railGatesEl95=null,railListEl95=null;
function L95(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L95(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is93Session(s){return !!(s&&s.exp&&s.exp.n===95);}
function newtEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#newtScene"),state:st.querySelector("#newtState"),
    tbl:st.querySelector("#newtTblPanel"),data:st.querySelector("#newtData"),
    hint:st.querySelector("#newtHint"),rec:st.querySelector("#newtRec"),
    tally:st.querySelector("#newtCtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel95(){
  var els=newtEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel95==="table"?"":"none";
  if(els.data)els.data.style.display=panel95==="graph"?"":"none";
  try{if(curSession95&&curSession95.bench)curSession95.bench.tblOpen=(panel95==="table");}catch(e){}
  var dock=document.getElementById("fs95Dock"),main=document.getElementById("fs95Main"),
      scrim=document.getElementById("fs95Scrim"),bT=document.getElementById("fs95BtnTable"),
      bG=document.getElementById("fs95BtnGraph"),title=document.getElementById("fs95DockTitle");
  if(dock)dock.classList.toggle("open",!!panel95);
  if(main)main.classList.toggle("dock-open",!!panel95);
  if(scrim)scrim.classList.toggle("open",!!panel95);
  if(bT){bT.classList.toggle("on",panel95==="table");bT.setAttribute("aria-pressed",panel95==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel95==="graph");bG.setAttribute("aria-pressed",panel95==="graph"?"true":"false");}
  if(title)title.textContent=panel95==="table"?TT("جدول القراءات","Readings table"):panel95==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap95(x,y){
  var svg=document.getElementById("newt2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:992,button:0}));}catch(e){}
}
function fitSample95(ix){
  var s=curSession95;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap95(170,59+ix*29);
}
function refreshRail95(){
  var s=curSession95;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof newtExtract!=="function"||typeof newt2Smp!=="function")return;
    var smp=newt2Smp(b);
    var ex=newtExtract(smp.runs,LAB_NEWT.SAMPLES[smp.ix0]);
    var counted=ex.gates.counted,span=ex.gates.span;
    var doneN=b.samples.filter(function(sm){return newtExtract(sm.runs,LAB_NEWT.SAMPLES[sm.ix0]).ok;}).length;
    var prog=document.getElementById("fs95Prog");
    if(prog)prog.textContent=TT("حلقات محسوبة ","Counted rings ")+NUM(counted)+" / "+NUM(6)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig95=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)
      +"|"+(smp.pending?smp.pending.m:0)+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.runs.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs95Gates");
    var list=document.getElementById("fs95Samples");
    var railStale95=railSig95!==railSigCache95||gates!==railGatesEl95||list!==railListEl95;
    if(gates&&railStale95){
      var rows=[
        [TT("حلقات في منظر العينية: طاقة مصباح الصوديوم تعمل","Rings in the eyepiece field: the sodium lamp power is on"),!!b.power],
        [TT("حلقات مظلمة محسوبة بهذه العدسة ","Counted dark rings with this lens ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("مدى رتب الحلقات المحسوبة ","Order span of the counted rings ")+NUM(span)+" / "+NUM(14),span>=14],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs95-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale95){
      var names=(typeof LANG!=="undefined"&&LANG==="en")?["Lens A","Lens B","Lens C"]:["عدسة أ","عدسة ب","عدسة ج"];
      var html='<div class="fs95-sgrp">'+TT("العدسات","Lenses")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=newtExtract(sm.runs,LAB_NEWT.SAMPLES[sm.ix0]);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("حلقات محسوبة ","Counted rings ")+NUM(e2.gates.counted)+" / "+NUM(6);
        html+='<button type="button" class="fs95-srow'+(fitted?" on":"")+'" data-smp95="'+i+'"><span class="fs95-snum">'+NUM(i+1)+'</span><span class="grow">'+names[i]+' · <span dir="ltr">589 nm</span></span>'+'<span class="fs95-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp95]").forEach(function(btn){
        btn.onclick=function(){fitSample95(+btn.getAttribute("data-smp95"));};
      });
    }
    if(railStale95){railSigCache95=railSig95;railGatesEl95=gates;railListEl95=list;}
    var badge=document.getElementById("fs95TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length);
  }catch(e){}
}
function openOrbi95(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs95(session){
  curSession95=session;
  var els=newtEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs95-shell")){refreshRail95();return;}
  panel95=null;
  document.body.classList.add("fs95");
  stage.classList.add("fs95-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs95-shell";
  var top=document.createElement("div");top.className="fs95-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs95-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs95-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs95-prog";prog.id="fs95Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs95-main";main.id="fs95Main";
  var railS=document.createElement("aside");railS.className="fs95-rail fs95-rail-stage";
  var card1=document.createElement("div");card1.className="fs95-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs95Gates";gates.className="fs95-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs95-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs95Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs95-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs95-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs95-rail fs95-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs95-tool";bT.id="fs95BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs95-badge";badge.id="fs95TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel95=panel95==="table"?null:"table";applyPanel95();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs95-tool";bG.id="fs95BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel95=panel95==="graph"?null:"graph";applyPanel95();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs95-orbi";orbi.id="fs95OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs95-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi95;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs95-dock";dock.id="fs95Dock";
  var dhead=document.createElement("div");dhead.className="fs95-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs95DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs95-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel95=null;applyPanel95();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs95-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel95=null;applyPanel95();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs95-scrim";scrim.id="fs95Scrim";
  scrim.onclick=function(){panel95=null;applyPanel95();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel95();
  refreshRail95();
  if(railObs95){try{railObs95.disconnect();}catch(e){}railObs95=null;}
  if(els.state&&window.MutationObserver){
    railObs95=new MutationObserver(function(){
      if(railRaf95)return;railRaf95=true;
      requestAnimationFrame(function(){railRaf95=false;refreshRail95();});
    });
    railObs95.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown95(){
  document.body.classList.remove("fs95");
  panel95=null;curSession95=null;railSigCache95=null;railGatesEl95=null;railListEl95=null;
  if(railObs95){try{railObs95.disconnect();}catch(e){}railObs95=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel95){panel95=null;applyPanel95();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs95=applyWorkspace;
    applyWorkspace=function(session){
      if(is93Session(session)){try{applyFs95(session);return;}catch(e){}}
      return prevWs95.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep95=showExpStep;
    showExpStep=function(step){var r=prevStep95.apply(this,arguments);try{if(step!=="lab")teardown95();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr95=showScreen;
    showScreen=function(id){var r=prevScr95.apply(this,arguments);try{if(id!=="scr-exp")teardown95();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns95=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns95.apply(this,arguments);try{teardown95();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs95=openExp;
    openExp=function(n){var r=prevOpenFs95.apply(this,arguments);try{if(+n!==95)teardown95();}catch(e){}return r;};
  }
}catch(e){}
})();
