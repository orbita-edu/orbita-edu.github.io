
"use strict";
/* =====================================================================
   Exp 28 ONLY (Magnetism Batch 1): the immersive workspace
   shell over the Exp 28 magnetism bench, mirroring the optics shells.
   Additive and confined to experiment 28: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel28=null,curSession28=null,railObs28=null,railRaf28=false,railSigCache28=null,railGatesEl28=null,railListEl28=null;
function L28(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L28(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi28(s){return !!(s&&s.exp&&s.exp.n===28);}
function tr3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#tr3Scene"),state:st.querySelector("#tr3State"),
    tbl:st.querySelector("#tr3TblPanel"),data:st.querySelector("#tr3Data"),
    hint:st.querySelector("#tr3Hint"),rec:st.querySelector("#tr3Rec"),
    tally:st.querySelector("#tr3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel28(){
  var els=tr3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel28==="table"?"":"none";
  if(els.data)els.data.style.display=panel28==="graph"?"":"none";
  try{if(curSession28&&curSession28.bench)curSession28.bench.tblOpen=(panel28==="table");}catch(e){}
  var dock=document.getElementById("fs28Dock"),main=document.getElementById("fs28Main"),
      scrim=document.getElementById("fs28Scrim"),bT=document.getElementById("fs28BtnTable"),
      bG=document.getElementById("fs28BtnGraph"),title=document.getElementById("fs28DockTitle");
  if(dock)dock.classList.toggle("open",!!panel28);
  if(main)main.classList.toggle("dock-open",!!panel28);
  if(scrim)scrim.classList.toggle("open",!!panel28);
  if(bT){bT.classList.toggle("on",panel28==="table");bT.setAttribute("aria-pressed",panel28==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel28==="graph");bG.setAttribute("aria-pressed",panel28==="graph"?"true":"false");}
  if(title)title.textContent=panel28==="table"?TT("جدول القراءات","Readings table"):panel28==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample28(ix){
  var s=curSession28;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail28(){
  var s=curSession28;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof tr3Extract!=="function"||typeof tr3Smp!=="function")return;
    var smp=tr3Smp(b);
    var ex=tr3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return tr3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs28Prog");
    if(prog)prog.textContent=TT("جهود محسوبة ","Counted voltages ")+NUM(counted)+" / "+NUM(6)+TT(" · أزواج مكتملة "," · pairs complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig28=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";")
      +"|"+JSON.stringify(Object.keys(b).filter(function(k){return k!=="samples"&&k!=="angle"&&k!=="magX"&&k!=="needle";}).map(function(k){return b[k];}));
    var gates=document.getElementById("fs28Gates");
    var list=document.getElementById("fs28Samples");
    var railStale28=railSig28!==railSigCache28||gates!==railGatesEl28||list!==railListEl28;
    if(gates&&railStale28){
      var rows=[
        [TT("المصدر متردد ويعمل","The source is AC and on"),!!(b.power&&!b.dc)],
        [TT("الحمل مفصول والدائرة مفتوحة","The load is disconnected, open circuit"),!b.load],
        [TT("جهود ابتدائي محسوبة بهذا الزوج ","Counted primary voltages on this pair ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("مدى Vp 7 V على الأقل","Vp span at least 7 V"),ex.gates.span>=7],
        [TT("جهد عند 11 V أو أكثر محسوب","A voltage at 11 V or more counted"),ex.gates.hasHigh],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("أزواج مكتملة ","Completed pairs ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs28-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale28){
      var html='<div class="fs28-sgrp">'+TT("أزواج اللفات","Turns tap pairs")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=tr3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("جهود محسوبة ","Counted voltages ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        var nm=TT(["خفض 300/150","عزل 300/300","رفع 300/600"][i],["Step-down 300/150","Isolating 300/300","Step-up 300/600"][i]);
        html+='<button type="button" class="fs28-srow'+(fitted?" on":"")+'" data-smp28="'+i+'"><span class="fs28-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs28-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp28]").forEach(function(btn){
        btn.onclick=function(){fitSample28(+btn.getAttribute("data-smp28"));};
      });
    }
    if(railStale28){railSigCache28=railSig28;railGatesEl28=gates;railListEl28=list;}
    var badge=document.getElementById("fs28TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi28(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs28(session){
  curSession28=session;
  var els=tr3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs28-shell")){refreshRail28();return;}
  panel28=null;
  document.body.classList.add("fs28");
  stage.classList.add("fs28-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs28-shell";
  var top=document.createElement("div");top.className="fs28-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs28-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs28-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs28-prog";prog.id="fs28Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs28-main";main.id="fs28Main";
  var railS=document.createElement("aside");railS.className="fs28-rail fs28-rail-stage";
  var card1=document.createElement("div");card1.className="fs28-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs28Gates";gates.className="fs28-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs28-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs28Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs28-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs28-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs28-rail fs28-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs28-tool";bT.id="fs28BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs28-badge";badge.id="fs28TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel28=panel28==="table"?null:"table";applyPanel28();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs28-tool";bG.id="fs28BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel28=panel28==="graph"?null:"graph";applyPanel28();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs28-orbi";orbi.id="fs28OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs28-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi28;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs28-dock";dock.id="fs28Dock";
  var dhead=document.createElement("div");dhead.className="fs28-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs28DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs28-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel28=null;applyPanel28();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs28-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel28=null;applyPanel28();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs28-scrim";scrim.id="fs28Scrim";
  scrim.onclick=function(){panel28=null;applyPanel28();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel28();
  refreshRail28();
  if(railObs28){try{railObs28.disconnect();}catch(e){}railObs28=null;}
  if(els.state&&window.MutationObserver){
    railObs28=new MutationObserver(function(){
      if(railRaf28)return;railRaf28=true;
      requestAnimationFrame(function(){railRaf28=false;refreshRail28();});
    });
    railObs28.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown28(){
  document.body.classList.remove("fs28");
  panel28=null;curSession28=null;railSigCache28=null;railGatesEl28=null;railListEl28=null;
  if(railObs28){try{railObs28.disconnect();}catch(e){}railObs28=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel28){panel28=null;applyPanel28();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs28=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi28(session)){try{applyFs28(session);return;}catch(e){}}
      return prevWs28.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep28=showExpStep;
    showExpStep=function(step){var r=prevStep28.apply(this,arguments);try{if(step!=="lab")teardown28();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr28=showScreen;
    showScreen=function(id){var r=prevScr28.apply(this,arguments);try{if(id!=="scr-exp")teardown28();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns28=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns28.apply(this,arguments);try{teardown28();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs28=openExp;
    openExp=function(n){var r=prevOpenFs28.apply(this,arguments);try{if(+n!==28)teardown28();}catch(e){}return r;};
  }
}catch(e){}
})();
