
"use strict";
/* =====================================================================
   Exp 10 ONLY (Heat Batch 1): the immersive workspace
   shell over the Boyle law bench, mirroring the optics shells.
   Additive and confined to experiment 10: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel10=null,curSession10=null,railObs10=null,railRaf10=false,railSigCache10=null,railGatesEl10=null,railListEl10=null;
function L10(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L10(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Session(s){return !!(s&&s.exp&&s.exp.n===10);}
function boy3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#boy3Scene"),state:st.querySelector("#boy3State"),
    tbl:st.querySelector("#boy3TblPanel"),data:st.querySelector("#boy3Data"),
    hint:st.querySelector("#boy3Hint"),rec:st.querySelector("#boy3Rec"),
    tally:st.querySelector("#boy3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel10(){
  var els=boy3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel10==="table"?"":"none";
  if(els.data)els.data.style.display=panel10==="graph"?"":"none";
  try{if(curSession10&&curSession10.bench)curSession10.bench.tblOpen=(panel10==="table");}catch(e){}
  var dock=document.getElementById("fs10Dock"),main=document.getElementById("fs10Main"),
      scrim=document.getElementById("fs10Scrim"),bT=document.getElementById("fs10BtnTable"),
      bG=document.getElementById("fs10BtnGraph"),title=document.getElementById("fs10DockTitle");
  if(dock)dock.classList.toggle("open",!!panel10);
  if(main)main.classList.toggle("dock-open",!!panel10);
  if(scrim)scrim.classList.toggle("open",!!panel10);
  if(bT){bT.classList.toggle("on",panel10==="table");bT.setAttribute("aria-pressed",panel10==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel10==="graph");bG.setAttribute("aria-pressed",panel10==="graph"?"true":"false");}
  if(title)title.textContent=panel10==="table"?TT("جدول القراءات","Readings table"):panel10==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample10(ix){
  var s=curSession10;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail10(){
  var s=curSession10;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof boy3Extract!=="function"||typeof boy3Smp!=="function")return;
    var smp=boy3Smp(b);
    var ex=boy3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return boy3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs10Prog");
    if(prog)prog.textContent=TT("أحجام محسوبة ","Counted volumes ")+NUM(counted)+" / "+NUM(6)+TT(" · شحنات مكتملة "," · charges complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig10=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.tapOpen?1:0)
      +"|"+b.V+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs10Gates");
    var list=document.getElementById("fs10Samples");
    var railStale10=railSig10!==railSigCache10||gates!==railGatesEl10||list!==railListEl10;
    if(gates&&railStale10){
      var rows=[
        [TT("الصنبور مغلق والغاز محبوس","Tap closed and the gas trapped"),!b.tapOpen],
        [TT("أحجام محسوبة بهذه الشحنة ","Counted volumes with this charge ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("حجم 60 ml أو أقل محسوب","A volume of 60 mL or less counted"),ex.gates.hasLow],
        [TT("حجم 100 ml أو أكثر محسوب","A volume of 100 mL or more counted"),ex.gates.hasHigh],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("شحنات مكتملة ","Completed charges ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs10-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale10){
      var html='<div class="fs10-sgrp">'+TT("شحنات الهواء","Air charges")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=boy3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("أحجام محسوبة ","Counted volumes ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        var nm=TT("شحنة هواء ","Air charge ")+NUM(i+1);
        html+='<button type="button" class="fs10-srow'+(fitted?" on":"")+'" data-smp10="'+i+'"><span class="fs10-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs10-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp10]").forEach(function(btn){
        btn.onclick=function(){fitSample10(+btn.getAttribute("data-smp10"));};
      });
    }
    if(railStale10){railSigCache10=railSig10;railGatesEl10=gates;railListEl10=list;}
    var badge=document.getElementById("fs10TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi10(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs10(session){
  curSession10=session;
  var els=boy3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs10-shell")){refreshRail10();return;}
  panel10=null;
  document.body.classList.add("fs10");
  stage.classList.add("fs10-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs10-shell";
  var top=document.createElement("div");top.className="fs10-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs10-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs10-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs10-prog";prog.id="fs10Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs10-main";main.id="fs10Main";
  var railS=document.createElement("aside");railS.className="fs10-rail fs10-rail-stage";
  var card1=document.createElement("div");card1.className="fs10-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs10Gates";gates.className="fs10-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs10-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs10Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs10-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs10-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs10-rail fs10-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs10-tool";bT.id="fs10BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs10-badge";badge.id="fs10TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel10=panel10==="table"?null:"table";applyPanel10();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs10-tool";bG.id="fs10BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel10=panel10==="graph"?null:"graph";applyPanel10();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs10-orbi";orbi.id="fs10OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs10-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi10;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs10-dock";dock.id="fs10Dock";
  var dhead=document.createElement("div");dhead.className="fs10-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs10DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs10-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel10=null;applyPanel10();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs10-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel10=null;applyPanel10();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs10-scrim";scrim.id="fs10Scrim";
  scrim.onclick=function(){panel10=null;applyPanel10();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel10();
  refreshRail10();
  if(railObs10){try{railObs10.disconnect();}catch(e){}railObs10=null;}
  if(els.state&&window.MutationObserver){
    railObs10=new MutationObserver(function(){
      if(railRaf10)return;railRaf10=true;
      requestAnimationFrame(function(){railRaf10=false;refreshRail10();});
    });
    railObs10.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown10(){
  document.body.classList.remove("fs10");
  panel10=null;curSession10=null;railSigCache10=null;railGatesEl10=null;railListEl10=null;
  if(railObs10){try{railObs10.disconnect();}catch(e){}railObs10=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel10){panel10=null;applyPanel10();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs10=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Session(session)){try{applyFs10(session);return;}catch(e){}}
      return prevWs10.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep10=showExpStep;
    showExpStep=function(step){var r=prevStep10.apply(this,arguments);try{if(step!=="lab")teardown10();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr10=showScreen;
    showScreen=function(id){var r=prevScr10.apply(this,arguments);try{if(id!=="scr-exp")teardown10();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns10=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns10.apply(this,arguments);try{teardown10();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs10=openExp;
    openExp=function(n){var r=prevOpenFs10.apply(this,arguments);try{if(+n!==10)teardown10();}catch(e){}return r;};
  }
}catch(e){}
})();
