
"use strict";
/* =====================================================================
   Exp 5 ONLY (Heat Batch 1): the immersive workspace
   shell over the Linear expansion bench, mirroring the optics shells.
   Additive and confined to experiment 5: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel5=null,curSession5=null,railObs5=null,railRaf5=false,railSigCache5=null,railGatesEl5=null,railListEl5=null;
function L5(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L5(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is5Session(s){return !!(s&&s.exp&&s.exp.n===5);}
function rod3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#rod3Scene"),state:st.querySelector("#rod3State"),
    tbl:st.querySelector("#rod3TblPanel"),data:st.querySelector("#rod3Data"),
    hint:st.querySelector("#rod3Hint"),rec:st.querySelector("#rod3Rec"),
    tally:st.querySelector("#rod3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel5(){
  var els=rod3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel5==="table"?"":"none";
  if(els.data)els.data.style.display=panel5==="graph"?"":"none";
  try{if(curSession5&&curSession5.bench)curSession5.bench.tblOpen=(panel5==="table");}catch(e){}
  var dock=document.getElementById("fs5Dock"),main=document.getElementById("fs5Main"),
      scrim=document.getElementById("fs5Scrim"),bT=document.getElementById("fs5BtnTable"),
      bG=document.getElementById("fs5BtnGraph"),title=document.getElementById("fs5DockTitle");
  if(dock)dock.classList.toggle("open",!!panel5);
  if(main)main.classList.toggle("dock-open",!!panel5);
  if(scrim)scrim.classList.toggle("open",!!panel5);
  if(bT){bT.classList.toggle("on",panel5==="table");bT.setAttribute("aria-pressed",panel5==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel5==="graph");bG.setAttribute("aria-pressed",panel5==="graph"?"true":"false");}
  if(title)title.textContent=panel5==="table"?TT("جدول القراءات","Readings table"):panel5==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample5(ix){
  var s=curSession5;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail5(){
  var s=curSession5;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof rod3Extract!=="function"||typeof rod3Smp!=="function")return;
    var smp=rod3Smp(b);
    var ex=rod3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return rod3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs5Prog");
    if(prog)prog.textContent=TT("ارتفاعات محسوبة ","Counted rises ")+NUM(counted)+" / "+NUM(6)+TT(" · قضبان مكتملة "," · rods complete ")+NUM(doneN)+" / "+NUM(4);
    var railSig5=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.steam?1:0)
      +"|"+b.rise+"|"+(b.heated?1:0)+"|"+(b.heating?1:0)+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs5Gates");
    var list=document.getElementById("fs5Samples");
    var railStale5=railSig5!==railSigCache5||gates!==railGatesEl5||list!==railListEl5;
    if(gates&&railStale5){
      var rows=[
        [TT("صمام البخار مفتوح","Steam valve open"),!!b.steam],
        [TT("ارتفاعات محسوبة بهذا القضيب ","Counted rises with this rod ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("مدى الارتفاعات ","Rise span ")+NUM(Math.round(ex.gates.span))+" K / "+NUM(45)+" K",ex.gates.span>=45],
        [TT("ارتفاع 65 K أو أكثر محسوب","A rise of 65 K or more counted"),ex.gates.hasHigh],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("قضبان مكتملة ","Completed rods ")+NUM(doneN)+" / "+NUM(4)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs5-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale5){
      var html='<div class="fs5-sgrp">'+TT("القضبان المعدنية","Metal rods")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=rod3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("ارتفاعات محسوبة ","Counted rises ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        var nm=(typeof LANG!=="undefined"&&LANG==="en")?LAB_ROD3.SAMPLES[sm.ix0].nameEn:LAB_ROD3.SAMPLES[sm.ix0].nameAr;
        html+='<button type="button" class="fs5-srow'+(fitted?" on":"")+'" data-smp5="'+i+'"><span class="fs5-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs5-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp5]").forEach(function(btn){
        btn.onclick=function(){fitSample5(+btn.getAttribute("data-smp5"));};
      });
    }
    if(railStale5){railSigCache5=railSig5;railGatesEl5=gates;railListEl5=list;}
    var badge=document.getElementById("fs5TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi5(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs5(session){
  curSession5=session;
  var els=rod3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs5-shell")){refreshRail5();return;}
  panel5=null;
  document.body.classList.add("fs5");
  stage.classList.add("fs5-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs5-shell";
  var top=document.createElement("div");top.className="fs5-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs5-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs5-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs5-prog";prog.id="fs5Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs5-main";main.id="fs5Main";
  var railS=document.createElement("aside");railS.className="fs5-rail fs5-rail-stage";
  var card1=document.createElement("div");card1.className="fs5-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs5Gates";gates.className="fs5-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs5-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs5Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs5-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs5-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs5-rail fs5-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs5-tool";bT.id="fs5BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs5-badge";badge.id="fs5TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel5=panel5==="table"?null:"table";applyPanel5();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs5-tool";bG.id="fs5BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel5=panel5==="graph"?null:"graph";applyPanel5();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs5-orbi";orbi.id="fs5OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs5-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi5;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs5-dock";dock.id="fs5Dock";
  var dhead=document.createElement("div");dhead.className="fs5-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs5DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs5-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel5=null;applyPanel5();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs5-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel5=null;applyPanel5();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs5-scrim";scrim.id="fs5Scrim";
  scrim.onclick=function(){panel5=null;applyPanel5();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel5();
  refreshRail5();
  if(railObs5){try{railObs5.disconnect();}catch(e){}railObs5=null;}
  if(els.state&&window.MutationObserver){
    railObs5=new MutationObserver(function(){
      if(railRaf5)return;railRaf5=true;
      requestAnimationFrame(function(){railRaf5=false;refreshRail5();});
    });
    railObs5.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown5(){
  document.body.classList.remove("fs5");
  panel5=null;curSession5=null;railSigCache5=null;railGatesEl5=null;railListEl5=null;
  if(railObs5){try{railObs5.disconnect();}catch(e){}railObs5=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel5){panel5=null;applyPanel5();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs5=applyWorkspace;
    applyWorkspace=function(session){
      if(is5Session(session)){try{applyFs5(session);return;}catch(e){}}
      return prevWs5.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep5=showExpStep;
    showExpStep=function(step){var r=prevStep5.apply(this,arguments);try{if(step!=="lab")teardown5();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr5=showScreen;
    showScreen=function(id){var r=prevScr5.apply(this,arguments);try{if(id!=="scr-exp")teardown5();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns5=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns5.apply(this,arguments);try{teardown5();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs5=openExp;
    openExp=function(n){var r=prevOpenFs5.apply(this,arguments);try{if(+n!==5)teardown5();}catch(e){}return r;};
  }
}catch(e){}
})();
