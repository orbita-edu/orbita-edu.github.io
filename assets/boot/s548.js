
"use strict";
/* =====================================================================
   Exp 20 ONLY (Magnetism Batch 1): the immersive workspace
   shell over the Exp 20 magnetism bench, mirroring the optics shells.
   Additive and confined to experiment 20: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel20=null,curSession20=null,railObs20=null,railRaf20=false,railSigCache20=null,railGatesEl20=null,railListEl20=null;
function L20(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L20(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi20(s){return !!(s&&s.exp&&s.exp.n===20);}
function mt3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#mt3Scene"),state:st.querySelector("#mt3State"),
    tbl:st.querySelector("#mt3TblPanel"),data:st.querySelector("#mt3Data"),
    hint:st.querySelector("#mt3Hint"),rec:st.querySelector("#mt3Rec"),
    tally:st.querySelector("#mt3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel20(){
  var els=mt3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel20==="table"?"":"none";
  if(els.data)els.data.style.display=panel20==="graph"?"":"none";
  try{if(curSession20&&curSession20.bench)curSession20.bench.tblOpen=(panel20==="table");}catch(e){}
  var dock=document.getElementById("fs20Dock"),main=document.getElementById("fs20Main"),
      scrim=document.getElementById("fs20Scrim"),bT=document.getElementById("fs20BtnTable"),
      bG=document.getElementById("fs20BtnGraph"),title=document.getElementById("fs20DockTitle");
  if(dock)dock.classList.toggle("open",!!panel20);
  if(main)main.classList.toggle("dock-open",!!panel20);
  if(scrim)scrim.classList.toggle("open",!!panel20);
  if(bT){bT.classList.toggle("on",panel20==="table");bT.setAttribute("aria-pressed",panel20==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel20==="graph");bG.setAttribute("aria-pressed",panel20==="graph"?"true":"false");}
  if(title)title.textContent=panel20==="table"?TT("جدول القراءات","Readings table"):panel20==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample20(ix){
  var s=curSession20;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail20(){
  var s=curSession20;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof mt3Extract!=="function"||typeof mt3Smp!=="function")return;
    var smp=mt3Smp(b);
    var ex=mt3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return mt3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs20Prog");
    if(prog)prog.textContent=TT("جهود محسوبة ","Counted voltages ")+NUM(counted)+" / "+NUM(6)+TT(" · محركات مكتملة "," · motors complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig20=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";")
      +"|"+JSON.stringify(Object.keys(b).filter(function(k){return k!=="samples"&&k!=="angle"&&k!=="magX"&&k!=="needle";}).map(function(k){return b[k];}));
    var gates=document.getElementById("fs20Gates");
    var list=document.getElementById("fs20Samples");
    var railStale20=railSig20!==railSigCache20||gates!==railGatesEl20||list!==railListEl20;
    if(gates&&railStale20){
      var rows=[
        [TT("المصدر يعمل والمحرك يدور","The supply is on and the motor turns"),!!(b.power&&b.vst>=1)],
        [TT("جهود محسوبة بهذا المحرك ","Counted voltages on this motor ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("مدى الجهد 6 V على الأقل","Voltage span at least 6 V"),ex.gates.span>=6],
        [TT("جهد عند 10 V أو أكثر محسوب","A voltage at 10 V or more counted"),ex.gates.hasHigh],
        [TT("صف اتجاه عكسي محسوب","A reversed-direction row is counted"),ex.gates.hasRev],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("محركات مكتملة ","Completed motors ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs20-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale20){
      var html='<div class="fs20-sgrp">'+TT("محركات المنصة","Bench motors")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=mt3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("جهود محسوبة ","Counted voltages ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        var nm=TT(["محرك أ","محرك ب","محرك ج"][i],["Motor A","Motor B","Motor C"][i]);
        html+='<button type="button" class="fs20-srow'+(fitted?" on":"")+'" data-smp20="'+i+'"><span class="fs20-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs20-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp20]").forEach(function(btn){
        btn.onclick=function(){fitSample20(+btn.getAttribute("data-smp20"));};
      });
    }
    if(railStale20){railSigCache20=railSig20;railGatesEl20=gates;railListEl20=list;}
    var badge=document.getElementById("fs20TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi20(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs20(session){
  curSession20=session;
  var els=mt3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs20-shell")){refreshRail20();return;}
  panel20=null;
  document.body.classList.add("fs20");
  stage.classList.add("fs20-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs20-shell";
  var top=document.createElement("div");top.className="fs20-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs20-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs20-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs20-prog";prog.id="fs20Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs20-main";main.id="fs20Main";
  var railS=document.createElement("aside");railS.className="fs20-rail fs20-rail-stage";
  var card1=document.createElement("div");card1.className="fs20-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs20Gates";gates.className="fs20-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs20-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs20Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs20-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs20-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs20-rail fs20-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs20-tool";bT.id="fs20BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs20-badge";badge.id="fs20TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel20=panel20==="table"?null:"table";applyPanel20();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs20-tool";bG.id="fs20BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel20=panel20==="graph"?null:"graph";applyPanel20();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs20-orbi";orbi.id="fs20OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs20-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi20;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs20-dock";dock.id="fs20Dock";
  var dhead=document.createElement("div");dhead.className="fs20-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs20DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs20-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel20=null;applyPanel20();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs20-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel20=null;applyPanel20();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs20-scrim";scrim.id="fs20Scrim";
  scrim.onclick=function(){panel20=null;applyPanel20();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel20();
  refreshRail20();
  if(railObs20){try{railObs20.disconnect();}catch(e){}railObs20=null;}
  if(els.state&&window.MutationObserver){
    railObs20=new MutationObserver(function(){
      if(railRaf20)return;railRaf20=true;
      requestAnimationFrame(function(){railRaf20=false;refreshRail20();});
    });
    railObs20.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown20(){
  document.body.classList.remove("fs20");
  panel20=null;curSession20=null;railSigCache20=null;railGatesEl20=null;railListEl20=null;
  if(railObs20){try{railObs20.disconnect();}catch(e){}railObs20=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel20){panel20=null;applyPanel20();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs20=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi20(session)){try{applyFs20(session);return;}catch(e){}}
      return prevWs20.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep20=showExpStep;
    showExpStep=function(step){var r=prevStep20.apply(this,arguments);try{if(step!=="lab")teardown20();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr20=showScreen;
    showScreen=function(id){var r=prevScr20.apply(this,arguments);try{if(id!=="scr-exp")teardown20();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns20=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns20.apply(this,arguments);try{teardown20();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs20=openExp;
    openExp=function(n){var r=prevOpenFs20.apply(this,arguments);try{if(+n!==20)teardown20();}catch(e){}return r;};
  }
}catch(e){}
})();
