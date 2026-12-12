
"use strict";
/* =====================================================================
   Exp 73 ONLY (Heat Batch 2): the immersive workspace
   shell over the Joule law electrical heating bench, mirroring the optics shells.
   Additive and confined to experiment 73: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel73=null,curSession73=null,railObs73=null,railRaf73=false,railSigCache73=null,railGatesEl73=null,railListEl73=null;
function L73(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L73(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi73(s){return !!(s&&s.exp&&s.exp.n===73);}
function jl3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#jl3Scene"),state:st.querySelector("#jl3State"),
    tbl:st.querySelector("#jl3TblPanel"),data:st.querySelector("#jl3Data"),
    hint:st.querySelector("#jl3Hint"),rec:st.querySelector("#jl3Rec"),
    tally:st.querySelector("#jl3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel73(){
  var els=jl3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel73==="table"?"":"none";
  if(els.data)els.data.style.display=panel73==="graph"?"":"none";
  try{if(curSession73&&curSession73.bench)curSession73.bench.tblOpen=(panel73==="table");}catch(e){}
  var dock=document.getElementById("fs73Dock"),main=document.getElementById("fs73Main"),
      scrim=document.getElementById("fs73Scrim"),bT=document.getElementById("fs73BtnTable"),
      bG=document.getElementById("fs73BtnGraph"),title=document.getElementById("fs73DockTitle");
  if(dock)dock.classList.toggle("open",!!panel73);
  if(main)main.classList.toggle("dock-open",!!panel73);
  if(scrim)scrim.classList.toggle("open",!!panel73);
  if(bT){bT.classList.toggle("on",panel73==="table");bT.setAttribute("aria-pressed",panel73==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel73==="graph");bG.setAttribute("aria-pressed",panel73==="graph"?"true":"false");}
  if(title)title.textContent=panel73==="table"?TT("جدول القراءات","Readings table"):panel73==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample73(ix){
  var s=curSession73;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail73(){
  var s=curSession73;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof jl3Extract!=="function"||typeof jl3Smp!=="function")return;
    var smp=jl3Smp(b);
    var ex=jl3Extract(smp.rows,smp);
    var counted=ex.gates.counted;
    var doneN=b.samples.filter(function(sm){return jl3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs73Prog");
    if(prog)prog.textContent=TT("صفوف علامات ","Mark rows ")+NUM(counted)+" / "+NUM(smp.need)+TT(" · مراحل مكتملة "," · stages complete ")+NUM(doneN)+" / "+NUM(2);
    var railSig73=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+b.phase
      +"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return (sm.setup?"S":"-")+sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs73Gates");
    var list=document.getElementById("fs73Samples");
    var railStale73=railSig73!==railSigCache73||gates!==railGatesEl73||list!==railListEl73;
    if(gates&&railStale73){
      var rows=[
        [TT("المكافئ المائي معايَر من قراءاتك","Water equivalent calibrated from your readings"),b.W!=null],
        [TT("إعداد المرحلة مسجّل بجهدها","Stage setup recorded with its voltage"),!!smp.setup],
        [TT("صفوف علامات بهذه المرحلة ","Mark rows in this stage ")+NUM(counted)+" / "+NUM(smp.need),counted>=smp.need],
        [TT("ارتفاع الحرارة 10 °C على الأقل","Temperature rise at least 10 °C"),(ex.gates.rise||0)>=10],
        [TT("استخراج المرحلة مفتوح","The stage extraction is open"),ex.ok],
        [TT("مراحل مكتملة ","Completed stages ")+NUM(doneN)+" / "+NUM(2)+TT(" (لا بد من الاثنتين)"," (both are required)"),doneN>=2]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs73-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale73){
      var html='<div class="fs73-sgrp">'+TT("مرحلتا الجهد","Voltage stages")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=jl3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete")
          :TT("صفوف علامات ","Mark rows ")+NUM(e2.gates.counted)+" / "+NUM(sm.need);
        var nm=TT("مرحلة ","Stage ")+NUM(i+1)+(sm.setup?" · "+sm.setup.V+" V":"");
        html+='<button type="button" class="fs73-srow'+(fitted?" on":"")+'" data-smp73="'+i+'"><span class="fs73-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs73-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp73]").forEach(function(btn){
        btn.onclick=function(){fitSample73(+btn.getAttribute("data-smp73"));};
      });
    }
    if(railStale73){railSigCache73=railSig73;railGatesEl73=gates;railListEl73=list;}
    var badge=document.getElementById("fs73TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi73(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs73(session){
  curSession73=session;
  var els=jl3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs73-shell")){refreshRail73();return;}
  panel73=null;
  document.body.classList.add("fs73");
  stage.classList.add("fs73-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs73-shell";
  var top=document.createElement("div");top.className="fs73-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs73-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs73-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs73-prog";prog.id="fs73Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs73-main";main.id="fs73Main";
  var railS=document.createElement("aside");railS.className="fs73-rail fs73-rail-stage";
  var card1=document.createElement("div");card1.className="fs73-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs73Gates";gates.className="fs73-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs73-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs73Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs73-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs73-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs73-rail fs73-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs73-tool";bT.id="fs73BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs73-badge";badge.id="fs73TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel73=panel73==="table"?null:"table";applyPanel73();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs73-tool";bG.id="fs73BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel73=panel73==="graph"?null:"graph";applyPanel73();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs73-orbi";orbi.id="fs73OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs73-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi73;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs73-dock";dock.id="fs73Dock";
  var dhead=document.createElement("div");dhead.className="fs73-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs73DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs73-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel73=null;applyPanel73();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs73-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel73=null;applyPanel73();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs73-scrim";scrim.id="fs73Scrim";
  scrim.onclick=function(){panel73=null;applyPanel73();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel73();
  refreshRail73();
  if(railObs73){try{railObs73.disconnect();}catch(e){}railObs73=null;}
  if(els.state&&window.MutationObserver){
    railObs73=new MutationObserver(function(){
      if(railRaf73)return;railRaf73=true;
      requestAnimationFrame(function(){railRaf73=false;refreshRail73();});
    });
    railObs73.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown73(){
  document.body.classList.remove("fs73");
  panel73=null;curSession73=null;railSigCache73=null;railGatesEl73=null;railListEl73=null;
  if(railObs73){try{railObs73.disconnect();}catch(e){}railObs73=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel73){panel73=null;applyPanel73();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs73=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi73(session)){try{applyFs73(session);return;}catch(e){}}
      return prevWs73.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep73=showExpStep;
    showExpStep=function(step){var r=prevStep73.apply(this,arguments);try{if(step!=="lab")teardown73();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr73=showScreen;
    showScreen=function(id){var r=prevScr73.apply(this,arguments);try{if(id!=="scr-exp")teardown73();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns73=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns73.apply(this,arguments);try{teardown73();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs73=openExp;
    openExp=function(n){var r=prevOpenFs73.apply(this,arguments);try{if(+n!==73)teardown73();}catch(e){}return r;};
  }
}catch(e){}
})();
