
"use strict";
/* =====================================================================
   Exp 32 ONLY (Lab System V2, eighth conversion): the fullscreen
   workspace, mirroring the shipped Exp 83, Exp 62, Exp 40, Exp 86,
   Exp 84 and Exp 85 shells. Additive and confined to experiment 32:
   it wraps the desktop workspace hook so that, for this bench alone,
   the stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/samples rail,
   the bench scene centred as large as the viewport allows, a tools
   rail (table and graph panel buttons, instructions, a compact Orbi
   entry), and the bench's own table and graph blocks re-homed as
   panels: a dock beside the bench on desktop, a bottom sheet on
   mobile. The bench engine (LAB_WEDGE, buildWedgeBench, wedgeExtract,
   wedge2Smp, the gates, tolerances, scoring and sample
   logic) is not touched: every node the builder creates is only
   re-parented, never rebuilt, and every reading still lands in the
   same table and graph through the same paint path. The rail names
   only what the bench itself states openly (the fitted sample and
   its stated liquid, refractive index, base length and asked
   distance, the recorded rows and the gate counts from the learner's
   own rows and fixed reading): the wedge angle and accepted
   thickness of every sample are the unknowns of this experiment, so
   the rail never names, computes or displays any angle, any true
   spacing, any end thickness or any extracted result. Sample switching from the rail goes
   through the bench's own scene hit region (a synthetic pointer tap
   on the samples tray), exactly as a learner's tap on the scene
   itself would. Every other experiment keeps the existing workspace
   exactly as it is, and leaving the lab removes the body class that
   scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel32=null,curSession32=null,railObs32=null,railRaf32=false,railSigCache32=null,railGatesEl32=null,railListEl32=null;
function L32(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L32(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is32Session(s){return !!(s&&s.exp&&s.exp.n===32);}
function wedgeEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#wedgeScene"),state:st.querySelector("#wedgeState"),
    tbl:st.querySelector("#wedgeTblPanel"),data:st.querySelector("#wedgeData"),
    hint:st.querySelector("#wedgeHint"),rec:st.querySelector("#wedgeRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel32(){
  var els=wedgeEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel32==="table"?"":"none";
  if(els.data)els.data.style.display=panel32==="graph"?"":"none";
  try{if(curSession32&&curSession32.bench)curSession32.bench.tblOpen=(panel32==="table");}catch(e){}
  var dock=document.getElementById("fs32Dock"),main=document.getElementById("fs32Main"),
      scrim=document.getElementById("fs32Scrim"),bT=document.getElementById("fs32BtnTable"),
      bG=document.getElementById("fs32BtnGraph"),title=document.getElementById("fs32DockTitle");
  if(dock)dock.classList.toggle("open",!!panel32);
  if(main)main.classList.toggle("dock-open",!!panel32);
  if(scrim)scrim.classList.toggle("open",!!panel32);
  if(bT){bT.classList.toggle("on",panel32==="table");bT.setAttribute("aria-pressed",panel32==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel32==="graph");bG.setAttribute("aria-pressed",panel32==="graph"?"true":"false");}
  if(title)title.textContent=panel32==="table"?TT("جدول القراءات","Readings table"):panel32==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap32(x,y){
  var svg=document.getElementById("wedge2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:931,button:0}));}catch(e){}
}
function fitSample32(ix){
  var s=curSession32;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 5: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap32(120,48+ix*28+13);
}
function refreshRail32(){
  var s=curSession32;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof wedgeExtract!=="function"||typeof wedge2Smp!=="function")return;
    var smp=wedge2Smp(b);
    var ex=wedgeExtract(smp);
    var doneN=b.samples.filter(function(sm){return wedgeExtract(sm).ok;}).length;
    var prog=document.getElementById("fs32Prog");
    if(prog)prog.textContent=TT("أهداب ","Fringes ")+NUM(smp.rows.length)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    /* Perf pass, as on the fs83 and fs84 rails: the gates card and
       the samples list are rebuilt only when their inputs actually
       changed (fitted sample, language, shutter, finished flag, the
       fixed micrometer reading, or any recorded row). A drag move
       changes none of them, so drag frames leave both panels
       untouched. */
    var sigRow32=function(r){return r.k+"="+r.x;};
    var railSig32=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.shut?1:0)+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(sigRow32).join(",")+"@"+(sm.micro==null?"-":sm.micro);}).join(";");
    var gates=document.getElementById("fs32Gates");
    var list=document.getElementById("fs32Samples");
    var railStale32=railSig32!==railSigCache32||gates!==railGatesEl32||list!==railListEl32;
    if(gates&&railStale32){
      var rows=[
        [TT("مصراع المصباح مفتوح والإضاءة واصلة إلى الغشاء","Lamp shutter open, the illumination on the film"),!b.shut],
        [TT("أهداب مسجلة ","Recorded fringes ")+NUM(ex.count)+" / "+NUM(6),ex.count>=6],
        [ex.hasMicro?TT("قراءة الميكرومتر مثبتة عند ","Micrometer reading fixed at ")+NUM(smp.micro.toFixed(2))+TT(" مليمتر"," mm"):TT("قراءة الميكرومتر غير مثبتة بعد","Micrometer reading not fixed yet"),ex.hasMicro],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs32-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale32){
      var html='<div class="fs32-sgrp">'+TT("عينات الإسفين","Wedge samples")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=wedgeExtract(sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete")
          :TT("أهداب ","Fringes ")+NUM(sm.rows.length);
        html+='<button type="button" class="fs32-srow'+(fitted?" on":"")+'" data-smp32="'+i+'"><span class="fs32-snum">'+NUM(i+1)+'</span><span class="grow">'+TT(sm.liq.ar,sm.liq.en)+'</span><span class="fs32-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp32]").forEach(function(btn){
        btn.onclick=function(){fitSample32(+btn.getAttribute("data-smp32"));};
      });
    }
    if(railStale32){railSigCache32=railSig32;railGatesEl32=gates;railListEl32=list;}
    var badge=document.getElementById("fs32TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi32(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:932,button:0}));}catch(e){}
  });
}
function applyFs32(session){
  curSession32=session;
  var els=wedgeEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs32-shell")){refreshRail32();return;}
  panel32=null;
  document.body.classList.add("fs32");
  stage.classList.add("fs32-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs32-shell";
  var top=document.createElement("div");top.className="fs32-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs32-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs32-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs32-prog";prog.id="fs32Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs32-main";main.id="fs32Main";
  var railS=document.createElement("aside");railS.className="fs32-rail fs32-rail-stage";
  var card1=document.createElement("div");card1.className="fs32-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs32Gates";gates.className="fs32-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs32-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs32Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs32-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs32-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs32-rail fs32-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs32-tool";bT.id="fs32BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs32-badge";badge.id="fs32TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel32=panel32==="table"?null:"table";applyPanel32();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs32-tool";bG.id="fs32BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel32=panel32==="graph"?null:"graph";applyPanel32();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs32-orbi";orbi.id="fs32OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs32-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi32;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs32-dock";dock.id="fs32Dock";
  var dhead=document.createElement("div");dhead.className="fs32-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs32DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs32-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel32=null;applyPanel32();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs32-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel32=null;applyPanel32();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs32-scrim";scrim.id="fs32Scrim";
  scrim.onclick=function(){panel32=null;applyPanel32();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel32();
  refreshRail32();
  if(railObs32){try{railObs32.disconnect();}catch(e){}railObs32=null;}
  if(els.state&&window.MutationObserver){
    railObs32=new MutationObserver(function(){
      if(railRaf32)return;railRaf32=true;
      requestAnimationFrame(function(){railRaf32=false;refreshRail32();});
    });
    railObs32.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown32(){
  document.body.classList.remove("fs32");
  panel32=null;curSession32=null;railSigCache32=null;railGatesEl32=null;railListEl32=null;
  if(railObs32){try{railObs32.disconnect();}catch(e){}railObs32=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel32){panel32=null;applyPanel32();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs32=applyWorkspace;
    applyWorkspace=function(session){
      if(is32Session(session)){try{applyFs32(session);return;}catch(e){}}
      return prevWs32.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep32=showExpStep;
    showExpStep=function(step){var r=prevStep32.apply(this,arguments);try{if(step!=="lab")teardown32();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr32=showScreen;
    showScreen=function(id){var r=prevScr32.apply(this,arguments);try{if(id!=="scr-exp")teardown32();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns32=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns32.apply(this,arguments);try{teardown32();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs32=openExp;
    openExp=function(n){var r=prevOpenFs32.apply(this,arguments);try{if(+n!==32)teardown32();}catch(e){}return r;};
  }
}catch(e){}
})();
