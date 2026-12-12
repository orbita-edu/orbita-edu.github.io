
"use strict";
/* =====================================================================
   Exp 87 ONLY (Lab System V2, thirteenth conversion): the fullscreen
   workspace, mirroring the shipped Exp 83, Exp 62, Exp 40, Exp 86,
   Exp 84, Exp 85, Exp 31, Exp 32, Exp 45, Exp 88, Exp 46 and Exp 47
   shells. Additive and confined to experiment 87: it wraps the
   desktop workspace hook so that, for this bench alone, the stage
   is rebuilt as a fullscreen three-zone workspace: a slim top bar
   (exit, title, counted chip), a stage/gates/samples rail, the
   bench scene centred as large as the viewport allows, a tools
   rail (table and graph panel buttons, instructions, a compact
   Orbi entry), and the bench's own table and graph blocks re-homed
   as panels: a dock beside the bench on desktop, a bottom sheet on
   mobile. The bench engine (LAB_POL, polGenZero, polState,
   polExtract, polScaleSVG, buildPl87Bench, paintPl87Data, the
   gates, tolerances, scoring and solution logic) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same table and
   graph through the same paint path. The rail names only what the
   bench itself states openly (the fitted solution by its tray
   letter, the learner's own recorded zero angle, what the tube
   holds now, whether an air bubble stands in the tube now, and the
   counts of the learner's own recorded runs): the accepted
   specific rotation and the true zero of every solution are the
   unknowns of this experiment, so the rail never names, computes
   or displays either of them. Sample switching from the rail goes
   through the bench's own scene hit region (a synthetic pointer
   tap on the solutions tray), exactly as a learner's tap on the
   scene itself would. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes the body
   class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel87=null,curSession87=null,railObs87=null,railRaf87=false,railSigCache87=null,railGatesEl87=null,railListEl87=null;
function L87(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L87(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is87Session(s){return !!(s&&s.exp&&s.exp.n===87);}
function plEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#plScene"),state:st.querySelector("#plState"),
    tbl:st.querySelector("#plTblPanel"),data:st.querySelector("#plData"),
    hint:st.querySelector("#plHint"),rec:st.querySelector("#plRec"),
    instr:st.querySelector("#labInstrBtn")};
}
var SOL_NAMES87=["A","B","C"];
function applyPanel87(){
  var els=plEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel87==="table"?"":"none";
  if(els.data)els.data.style.display=panel87==="graph"?"":"none";
  try{if(curSession87&&curSession87.bench)curSession87.bench.tblOpen=(panel87==="table");}catch(e){}
  var dock=document.getElementById("fs87Dock"),main=document.getElementById("fs87Main"),
      scrim=document.getElementById("fs87Scrim"),bT=document.getElementById("fs87BtnTable"),
      bG=document.getElementById("fs87BtnGraph"),title=document.getElementById("fs87DockTitle");
  if(dock)dock.classList.toggle("open",!!panel87);
  if(main)main.classList.toggle("dock-open",!!panel87);
  if(scrim)scrim.classList.toggle("open",!!panel87);
  if(bT){bT.classList.toggle("on",panel87==="table");bT.setAttribute("aria-pressed",panel87==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel87==="graph");bG.setAttribute("aria-pressed",panel87==="graph"?"true":"false");}
  if(title)title.textContent=panel87==="table"?TT("جدول القراءات","Readings table"):panel87==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap87(x,y){
  var svg=document.getElementById("pl2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/560);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-560*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:987,button:0}));}catch(e){}
}
function fitSample87(ix){
  var s=curSession87;if(!s||!s.bench)return;
  /* Optics Realism Batch 6: the in-scene sample tray is
     retired; the dock switches through the bench's own
     fit handler, published on the session. The synthetic
     tap remains only as a fallback for an older module. */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap87(160,52+ix*26);
}
function refreshRail87(){
  var s=curSession87;if(!s||!s.bench||!Array.isArray(s.bench.sols))return;
  var b=s.bench;
  try{
    if(typeof polExtract!=="function"||typeof polFmt1!=="function"||typeof polFmt2!=="function")return;
    var sol=b.sols[b.ix||0];
    var ex=polExtract(sol.runs);
    var doneN=b.sols.filter(function(ss){return polExtract(ss.runs).ok;}).length;
    var prog=document.getElementById("fs87Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted runs ")+NUM(ex.gates.counted)+" / "+NUM(5)+TT(" · محاليل مكتملة "," · completed solutions ")+NUM(doneN)+" / "+NUM(3);
    /* Perf pass, as on the fs83 and fs84 rails: the gates card and
       the samples list are rebuilt only when their inputs actually
       changed (fitted solution, language, finished flag, the fitted
       solution's recorded zero, tube content and bubble state, or
       the recorded runs of every solution). A drag move of the
       analyser changes none of them, so drag frames leave both
       panels untouched. */
    var railSig87=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+(sol.zeroRec==null?"-":sol.zeroRec)+"|"+sol.tubeC+"|"+(sol.bubble?1:0)
      +"|"+b.sols.map(function(ss){var e2=polExtract(ss.runs);return (ss.zeroRec==null?"-":ss.zeroRec)+","+ss.runs.length+","+e2.gates.counted+","+e2.gates.distinct+","+(e2.ok?1:0);}).join(";");
    var gates=document.getElementById("fs87Gates");
    var list=document.getElementById("fs87Samples");
    var railStale87=railSig87!==railSigCache87||gates!==railGatesEl87||list!==railListEl87;
    if(gates&&railStale87){
      var rows=[
        [sol.zeroRec!=null
          ?TT("زاوية الصفر بالماء المقطر مسجلة لهذا المحلول عند ","The distilled water zero angle is recorded for this solution at ")+polFmt1(sol.zeroRec)+"°"
          :TT("زاوية الصفر بالماء المقطر لم تُسجَّل بعد لهذا المحلول","The distilled water zero angle is not recorded yet for this solution"),sol.zeroRec!=null],
        [sol.bubble
          ?TT("في الأنبوبة فقاعة هواء الآن: أزلها من القائمة الجانبية قبل التسجيل","There is an air bubble in the tube now: clear it from the side menu before recording")
          :TT("لا فقاعة هواء في الأنبوبة الآن","There is no air bubble in the tube now"),!sol.bubble],
        [sol.tubeC>0
          ?TT("الأنبوبة الآن فيها محلول سكر تركيزه ","The tube now holds a sugar solution of concentration ")+polFmt2(sol.tubeC)+" g/mL"
          :TT("الأنبوبة الآن فيها ماء مقطر","The tube now holds distilled water"),sol.tubeC>0],
        [TT("قياسات محسوبة ","Counted runs ")+NUM(ex.gates.counted)+" / "+NUM(5),ex.gates.counted>=5],
        [TT("تركيزات مختلفة ","Distinct concentrations ")+NUM(ex.gates.distinct)+" / "+NUM(5),ex.gates.distinct>=5],
        [TT("الاستخراج مفتوح من قراءاتك","The extraction is open from your readings"),ex.ok],
        [TT("محاليل مكتملة ","Completed solutions ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs87-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale87){
      var html='<div class="fs87-sgrp">'+TT("محاليل السكر","Sugar solutions")+"</div>";
      b.sols.forEach(function(ss,i){
        var e2=polExtract(ss.runs);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("قياسات محسوبة ","Counted runs ")+NUM(e2.gates.counted)+" / "+NUM(5);
        html+='<button type="button" class="fs87-srow'+(fitted?" on":"")+'" data-smp87="'+i+'"><span class="fs87-snum">'+NUM(i+1)+'</span><span class="grow">'+TT("محلول ","Solution ")+SOL_NAMES87[i]+'</span><span class="fs87-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp87]").forEach(function(btn){
        btn.onclick=function(){fitSample87(+btn.getAttribute("data-smp87"));};
      });
    }
    if(railStale87){railSigCache87=railSig87;railGatesEl87=gates;railListEl87=list;}
    var badge=document.getElementById("fs87TblCount");
    if(badge)badge.textContent=NUM(sol.runs.length);
  }catch(e){}
}
function openOrbi87(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:988,button:0}));}catch(e){}
  });
}
function applyFs87(session){
  curSession87=session;
  var els=plEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs87-shell")){refreshRail87();return;}
  panel87=null;
  document.body.classList.add("fs87");
  stage.classList.add("fs87-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs87-shell";
  var top=document.createElement("div");top.className="fs87-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs87-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs87-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs87-prog";prog.id="fs87Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs87-main";main.id="fs87Main";
  var railS=document.createElement("aside");railS.className="fs87-rail fs87-rail-stage";
  var card1=document.createElement("div");card1.className="fs87-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs87Gates";gates.className="fs87-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs87-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs87Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs87-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs87-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs87-rail fs87-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs87-tool";bT.id="fs87BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs87-badge";badge.id="fs87TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel87=panel87==="table"?null:"table";applyPanel87();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs87-tool";bG.id="fs87BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel87=panel87==="graph"?null:"graph";applyPanel87();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs87-orbi";orbi.id="fs87OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs87-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi87;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs87-dock";dock.id="fs87Dock";
  var dhead=document.createElement("div");dhead.className="fs87-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs87DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs87-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel87=null;applyPanel87();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs87-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel87=null;applyPanel87();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs87-scrim";scrim.id="fs87Scrim";
  scrim.onclick=function(){panel87=null;applyPanel87();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel87();
  refreshRail87();
  if(railObs87){try{railObs87.disconnect();}catch(e){}railObs87=null;}
  if(els.state&&window.MutationObserver){
    railObs87=new MutationObserver(function(){
      if(railRaf87)return;railRaf87=true;
      requestAnimationFrame(function(){railRaf87=false;refreshRail87();});
    });
    railObs87.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown87(){
  document.body.classList.remove("fs87");
  panel87=null;curSession87=null;railSigCache87=null;railGatesEl87=null;railListEl87=null;
  if(railObs87){try{railObs87.disconnect();}catch(e){}railObs87=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel87){panel87=null;applyPanel87();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs87=applyWorkspace;
    applyWorkspace=function(session){
      if(is87Session(session)){try{applyFs87(session);return;}catch(e){}}
      return prevWs87.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep87=showExpStep;
    showExpStep=function(step){var r=prevStep87.apply(this,arguments);try{if(step!=="lab")teardown87();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr87=showScreen;
    showScreen=function(id){var r=prevScr87.apply(this,arguments);try{if(id!=="scr-exp")teardown87();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns87=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns87.apply(this,arguments);try{teardown87();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs87=openExp;
    openExp=function(n){var r=prevOpenFs87.apply(this,arguments);try{if(+n!==87)teardown87();}catch(e){}return r;};
  }
}catch(e){}
})();
