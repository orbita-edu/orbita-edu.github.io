
"use strict";
/* =====================================================================
   Exp 31 ONLY (Lab System V2, seventh conversion): the fullscreen
   workspace, mirroring the shipped Exp 83, Exp 62, Exp 40, Exp 86,
   Exp 84 and Exp 85 shells. Additive and confined to experiment 31:
   it wraps the desktop workspace hook so that, for this bench alone,
   the stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/samples rail,
   the bench scene centred as large as the viewport allows, a tools
   rail (table and graph panel buttons, instructions, a compact Orbi
   entry), and the bench's own table and graph blocks re-homed as
   panels: a dock beside the bench on desktop, a bottom sheet on
   mobile. The bench engine (LAB_FILM, buildFilmBench, filmExtract,
   film2Smp, film2PanelI, the gates, tolerances, scoring and sample
   logic) is not touched: every node the builder creates is only
   re-parented, never rebuilt, and every reading still lands in the
   same table and graph through the same paint path. The rail names
   only what the bench itself states openly (the fitted sample and
   its stated material, refractive index, source and order, the
   recorded rows and the bracket gate counts from the learner's own
   rows): the accepted thickness of every sample and its true
   minimum angle are the unknowns of this experiment, so the rail
   never names, computes or displays any thickness, any true angle
   or any extracted result. Sample switching from the rail goes
   through the bench's own scene hit region (a synthetic pointer tap
   on the samples tray), exactly as a learner's tap on the scene
   itself would. Every other experiment keeps the existing workspace
   exactly as it is, and leaving the lab removes the body class that
   scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel31=null,curSession31=null,railObs31=null,railRaf31=false,railSigCache31=null,railGatesEl31=null,railListEl31=null;
function L31(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L31(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is31Session(s){return !!(s&&s.exp&&s.exp.n===31);}
function filmEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#filmScene"),state:st.querySelector("#filmState"),
    tbl:st.querySelector("#filmTblPanel"),data:st.querySelector("#filmData"),
    hint:st.querySelector("#filmHint"),rec:st.querySelector("#filmRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel31(){
  var els=filmEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel31==="table"?"":"none";
  if(els.data)els.data.style.display=panel31==="graph"?"":"none";
  try{if(curSession31&&curSession31.bench)curSession31.bench.tblOpen=(panel31==="table");}catch(e){}
  var dock=document.getElementById("fs31Dock"),main=document.getElementById("fs31Main"),
      scrim=document.getElementById("fs31Scrim"),bT=document.getElementById("fs31BtnTable"),
      bG=document.getElementById("fs31BtnGraph"),title=document.getElementById("fs31DockTitle");
  if(dock)dock.classList.toggle("open",!!panel31);
  if(main)main.classList.toggle("dock-open",!!panel31);
  if(scrim)scrim.classList.toggle("open",!!panel31);
  if(bT){bT.classList.toggle("on",panel31==="table");bT.setAttribute("aria-pressed",panel31==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel31==="graph");bG.setAttribute("aria-pressed",panel31==="graph"?"true":"false");}
  if(title)title.textContent=panel31==="table"?TT("جدول القراءات","Readings table"):panel31==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap31(x,y){
  var svg=document.getElementById("film2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:931,button:0}));}catch(e){}
}
function fitSample31(ix){
  var s=curSession31;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 5: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap31(120,48+ix*28+13);
}
function refreshRail31(){
  var s=curSession31;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof filmExtract!=="function"||typeof film2Smp!=="function")return;
    var smp=film2Smp(b);
    var ex=filmExtract(smp.rows);
    var doneN=b.samples.filter(function(sm){return filmExtract(sm.rows).ok;}).length;
    var prog=document.getElementById("fs31Prog");
    if(prog)prog.textContent=TT("صفوف ","Rows ")+NUM(smp.rows.length)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    /* Perf pass, as on the fs83 and fs84 rails: the gates card and
       the samples list are rebuilt only when their inputs actually
       changed (fitted sample, language, shutter, finished flag, or
       any recorded row). A drag move changes none of them, so drag
       frames leave both panels untouched. */
    var sigRow31=function(r){return r.a+"="+r.I;};
    var railSig31=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.shut?1:0)+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(sigRow31).join(",");}).join(";");
    var gates=document.getElementById("fs31Gates");
    var list=document.getElementById("fs31Samples");
    var railStale31=railSig31!==railSigCache31||gates!==railGatesEl31||list!==railListEl31;
    if(gates&&railStale31){
      var rows=[
        [TT("المصراع مفتوح والإضاءة واصلة إلى الغشاء","Shutter open, the illumination on the film"),!b.shut],
        [TT("زوايا مسجلة ","Recorded angles ")+NUM(ex.count)+" / "+NUM(7),ex.count>=7],
        [TT("زوايا تحت أدنى قراءة ","Angles below the lowest reading ")+NUM(ex.count?ex.below:0)+" / "+NUM(2),ex.count>0&&ex.below>=2],
        [TT("زوايا فوق أدنى قراءة ","Angles above the lowest reading ")+NUM(ex.count?ex.above:0)+" / "+NUM(2),ex.count>0&&ex.above>=2],
        [TT("أقرب زاوية تحت الأدنى على بعد 3 درجات أو أقل","Nearest angle below the minimum within 3 degrees"),ex.below>=2&&ex.gapB<=3],
        [TT("أقرب زاوية فوق الأدنى على بعد 3 درجات أو أقل","Nearest angle above the minimum within 3 degrees"),ex.above>=2&&ex.gapA<=3],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs31-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale31){
      var html='<div class="fs31-sgrp">'+TT("عينات الأغشية","Film samples")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=filmExtract(sm.rows);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete")
          :TT("صفوف ","Rows ")+NUM(sm.rows.length);
        html+='<button type="button" class="fs31-srow'+(fitted?" on":"")+'" data-smp31="'+i+'"><span class="fs31-snum">'+NUM(i+1)+'</span><span class="grow">'+TT(sm.film.ar,sm.film.en)+'</span><span class="fs31-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp31]").forEach(function(btn){
        btn.onclick=function(){fitSample31(+btn.getAttribute("data-smp31"));};
      });
    }
    if(railStale31){railSigCache31=railSig31;railGatesEl31=gates;railListEl31=list;}
    var badge=document.getElementById("fs31TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi31(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:932,button:0}));}catch(e){}
  });
}
function applyFs31(session){
  curSession31=session;
  var els=filmEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs31-shell")){refreshRail31();return;}
  panel31=null;
  document.body.classList.add("fs31");
  stage.classList.add("fs31-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs31-shell";
  var top=document.createElement("div");top.className="fs31-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs31-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs31-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs31-prog";prog.id="fs31Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs31-main";main.id="fs31Main";
  var railS=document.createElement("aside");railS.className="fs31-rail fs31-rail-stage";
  var card1=document.createElement("div");card1.className="fs31-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs31Gates";gates.className="fs31-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs31-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs31Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs31-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs31-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs31-rail fs31-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs31-tool";bT.id="fs31BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs31-badge";badge.id="fs31TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel31=panel31==="table"?null:"table";applyPanel31();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs31-tool";bG.id="fs31BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel31=panel31==="graph"?null:"graph";applyPanel31();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs31-orbi";orbi.id="fs31OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs31-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi31;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs31-dock";dock.id="fs31Dock";
  var dhead=document.createElement("div");dhead.className="fs31-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs31DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs31-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel31=null;applyPanel31();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs31-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel31=null;applyPanel31();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs31-scrim";scrim.id="fs31Scrim";
  scrim.onclick=function(){panel31=null;applyPanel31();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel31();
  refreshRail31();
  if(railObs31){try{railObs31.disconnect();}catch(e){}railObs31=null;}
  if(els.state&&window.MutationObserver){
    railObs31=new MutationObserver(function(){
      if(railRaf31)return;railRaf31=true;
      requestAnimationFrame(function(){railRaf31=false;refreshRail31();});
    });
    railObs31.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown31(){
  document.body.classList.remove("fs31");
  panel31=null;curSession31=null;railSigCache31=null;railGatesEl31=null;railListEl31=null;
  if(railObs31){try{railObs31.disconnect();}catch(e){}railObs31=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel31){panel31=null;applyPanel31();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs31=applyWorkspace;
    applyWorkspace=function(session){
      if(is31Session(session)){try{applyFs31(session);return;}catch(e){}}
      return prevWs31.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep31=showExpStep;
    showExpStep=function(step){var r=prevStep31.apply(this,arguments);try{if(step!=="lab")teardown31();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr31=showScreen;
    showScreen=function(id){var r=prevScr31.apply(this,arguments);try{if(id!=="scr-exp")teardown31();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns31=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns31.apply(this,arguments);try{teardown31();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs31=openExp;
    openExp=function(n){var r=prevOpenFs31.apply(this,arguments);try{if(+n!==31)teardown31();}catch(e){}return r;};
  }
}catch(e){}
})();
