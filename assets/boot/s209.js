
"use strict";
/* =====================================================================
   Exp 85 ONLY (Lab System V2, sixth conversion): the fullscreen
   workspace, mirroring the shipped Exp 83, Exp 62, Exp 40, Exp 86
   and Exp 84 shells. Additive and confined to experiment 85: it
   wraps the desktop workspace hook so that, for this bench alone,
   the stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/samples rail,
   the bench scene centred as large as the viewport allows, a tools
   rail (table and graph panel buttons, instructions, a compact Orbi
   entry), and the bench's own table and graph blocks re-homed as
   panels: a dock beside the bench on desktop, a bottom sheet on
   mobile. The bench engine (LAB_CCV, buildCcvBench, ccvState,
   ccvExtract, ccvPerm, ccv2Smp, the gates, tolerances, scoring,
   sample logic, and the shared foc primitives focVTrue, FOC2,
   foc2X, focFmt in the shell) is not touched: every node the
   builder creates is only re-parented, never rebuilt, and every
   reading still lands in the same table and graph through the same
   paint path. The rail names only what the bench itself states
   openly (the two stages of the fitted sample, the counted runs and
   distinct lens placements, the samples completed): the focal
   length of every sample is the unknown of this experiment, so the
   rail never names, computes or displays any focal length, any true
   image position, any sharpness value or any extracted result.
   Sample switching from the rail goes through the bench's own scene
   hit region (a synthetic pointer tap on the samples tray), exactly
   as a learner's tap on the scene itself would. Every other
   experiment keeps the existing workspace exactly as it is, and
   leaving the lab removes the body class that scopes every style
   above, with no residue.
   ===================================================================== */
(function(){
var panel85=null,curSession85=null,railObs85=null,railRaf85=false,railSigCache85=null,railGatesEl85=null,railListEl85=null;
function L85(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L85(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is85Session(s){return !!(s&&s.exp&&s.exp.n===85);}
function ccvEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#ccvScene"),state:st.querySelector("#ccvState"),
    tbl:st.querySelector("#ccvTblPanel"),data:st.querySelector("#ccvData"),
    hint:st.querySelector("#ccvHint"),rec:st.querySelector("#ccvRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel85(){
  var els=ccvEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel85==="table"?"":"none";
  if(els.data)els.data.style.display=panel85==="graph"?"":"none";
  try{if(curSession85&&curSession85.bench)curSession85.bench.tblOpen=(panel85==="table");}catch(e){}
  var dock=document.getElementById("fs85Dock"),main=document.getElementById("fs85Main"),
      scrim=document.getElementById("fs85Scrim"),bT=document.getElementById("fs85BtnTable"),
      bG=document.getElementById("fs85BtnGraph"),title=document.getElementById("fs85DockTitle");
  if(dock)dock.classList.toggle("open",!!panel85);
  if(main)main.classList.toggle("dock-open",!!panel85);
  if(scrim)scrim.classList.toggle("open",!!panel85);
  if(bT){bT.classList.toggle("on",panel85==="table");bT.setAttribute("aria-pressed",panel85==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel85==="graph");bG.setAttribute("aria-pressed",panel85==="graph"?"true":"false");}
  if(title)title.textContent=panel85==="table"?TT("جدول القراءات","Readings table"):panel85==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap85(x,y){
  var svg=document.getElementById("ccv2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:985,button:0}));}catch(e){}
}
function fitSample85(ix){
  var s=curSession85;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample. */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.sampleIx||0)!==ix)svgTap85(120,48+ix*28+13);
}
function refreshRail85(){
  var s=curSession85;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof ccvExtract!=="function"||typeof ccv2Smp!=="function")return;
    var smp=ccv2Smp(b);
    var ex=ccvExtract(smp.runs,smp.F),g=ex.gates;
    var doneN=b.samples.filter(function(sm){return ccvExtract(sm.runs,sm.F).ok;}).length;
    var prog=document.getElementById("fs85Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted runs ")+NUM(g.counted)+" / "+NUM(4);
    /* Perf pass, as on the fs83 and fs84 rails: the gates card and
       the samples list are rebuilt only when their inputs actually
       changed (fitted sample, language, stage state, or any recorded
       run). A drag move changes none of them, so drag frames leave
       both panels untouched. */
    var sigRun85=function(r){return r.a+"|"+r.b+"|"+r.lens+"|"+(r.counted?1:0)+"|"+(r.cause||"");};
    var railSig85=(typeof LANG!=="undefined"?LANG:"")+"|"+b.sampleIx+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return (sm.i1==null?"-":sm.i1)+":"+(sm.mounted?1:0)+":"+sm.runs.map(sigRun85).join(",");}).join(";");
    var gates=document.getElementById("fs85Gates");
    var list=document.getElementById("fs85Samples");
    var railStale85=railSig85!==railSigCache85||gates!==railGatesEl85||list!==railListEl85;
    if(gates&&railStale85){
      var rows=[
        [TT("المرحلة الأولى: موضع I1 مثبّت بقراءتك","Stage one: the position of I1 fixed by your recording"),smp.i1!=null],
        [TT("المرحلة الثانية: العدسة المقعرة مركّبة على القضيب","Stage two: the concave lens mounted on the rail"),!!smp.mounted],
        [TT("قياسات محسوبة ","Counted runs ")+NUM(g.counted)+" / "+NUM(4),g.counted>=4],
        [TT("مواضع مختلفة للعدسة ","Distinct lens placements ")+NUM(g.distinct)+" / "+NUM(4),g.distinct>=4],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs85-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale85){
      var html='<div class="fs85-sgrp">'+TT("عينات العدسة المقعرة","Concave lens samples")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=ccvExtract(sm.runs,sm.F),c2=sm.runs.filter(function(r){return r.counted;}).length;
        var fitted=(b.sampleIx||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete")
          :sm.i1==null?TT("لم تبدأ بعد","Not started yet")
          :TT("محسوبة ","Counted ")+NUM(c2)+" / "+NUM(4);
        html+='<button type="button" class="fs85-srow'+(fitted?" on":"")+'" data-smp85="'+i+'"><span class="fs85-snum">'+NUM(i+1)+'</span><span class="grow">'+TT("عدسة مقعرة ","Concave lens ")+NUM(i+1)+'</span><span class="fs85-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp85]").forEach(function(btn){
        btn.onclick=function(){fitSample85(+btn.getAttribute("data-smp85"));};
      });
    }
    if(railStale85){railSigCache85=railSig85;railGatesEl85=gates;railListEl85=list;}
    var badge=document.getElementById("fs85TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length);
  }catch(e){}
}
function openOrbi85(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:986,button:0}));}catch(e){}
  });
}
function applyFs85(session){
  curSession85=session;
  var els=ccvEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs85-shell")){refreshRail85();return;}
  panel85=null;
  document.body.classList.add("fs85");
  stage.classList.add("fs85-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs85-shell";
  var top=document.createElement("div");top.className="fs85-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs85-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs85-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs85-prog";prog.id="fs85Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs85-main";main.id="fs85Main";
  var railS=document.createElement("aside");railS.className="fs85-rail fs85-rail-stage";
  var card1=document.createElement("div");card1.className="fs85-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs85Gates";gates.className="fs85-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs85-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs85Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs85-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs85-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs85-rail fs85-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs85-tool";bT.id="fs85BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs85-badge";badge.id="fs85TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel85=panel85==="table"?null:"table";applyPanel85();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs85-tool";bG.id="fs85BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel85=panel85==="graph"?null:"graph";applyPanel85();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs85-orbi";orbi.id="fs85OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs85-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi85;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs85-dock";dock.id="fs85Dock";
  var dhead=document.createElement("div");dhead.className="fs85-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs85DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs85-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel85=null;applyPanel85();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs85-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel85=null;applyPanel85();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs85-scrim";scrim.id="fs85Scrim";
  scrim.onclick=function(){panel85=null;applyPanel85();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel85();
  refreshRail85();
  if(railObs85){try{railObs85.disconnect();}catch(e){}railObs85=null;}
  if(els.state&&window.MutationObserver){
    railObs85=new MutationObserver(function(){
      if(railRaf85)return;railRaf85=true;
      requestAnimationFrame(function(){railRaf85=false;refreshRail85();});
    });
    railObs85.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown85(){
  document.body.classList.remove("fs85");
  panel85=null;curSession85=null;railSigCache85=null;railGatesEl85=null;railListEl85=null;
  if(railObs85){try{railObs85.disconnect();}catch(e){}railObs85=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel85){panel85=null;applyPanel85();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs85=applyWorkspace;
    applyWorkspace=function(session){
      if(is85Session(session)){try{applyFs85(session);return;}catch(e){}}
      return prevWs85.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep85=showExpStep;
    showExpStep=function(step){var r=prevStep85.apply(this,arguments);try{if(step!=="lab")teardown85();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr85=showScreen;
    showScreen=function(id){var r=prevScr85.apply(this,arguments);try{if(id!=="scr-exp")teardown85();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns85=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns85.apply(this,arguments);try{teardown85();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs85=openExp;
    openExp=function(n){var r=prevOpenFs85.apply(this,arguments);try{if(+n!==85)teardown85();}catch(e){}return r;};
  }
}catch(e){}
})();
