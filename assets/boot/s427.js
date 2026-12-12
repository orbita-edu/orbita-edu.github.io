
"use strict";
/* =====================================================================
   Exp 4 ONLY (Heat Batch 1): the immersive workspace
   shell over the Searle apparatus bench, mirroring the optics shells.
   Additive and confined to experiment 4: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel4=null,curSession4=null,railObs4=null,railRaf4=false,railSigCache4=null,railGatesEl4=null,railListEl4=null;
function L4(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L4(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is4Session(s){return !!(s&&s.exp&&s.exp.n===4);}
function sea3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#sea3Scene"),state:st.querySelector("#sea3State"),
    tbl:st.querySelector("#sea3TblPanel"),data:st.querySelector("#sea3Data"),
    hint:st.querySelector("#sea3Hint"),rec:st.querySelector("#sea3Rec"),
    tally:st.querySelector("#sea3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel4(){
  var els=sea3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel4==="table"?"":"none";
  if(els.data)els.data.style.display=panel4==="graph"?"":"none";
  try{if(curSession4&&curSession4.bench)curSession4.bench.tblOpen=(panel4==="table");}catch(e){}
  var dock=document.getElementById("fs4Dock"),main=document.getElementById("fs4Main"),
      scrim=document.getElementById("fs4Scrim"),bT=document.getElementById("fs4BtnTable"),
      bG=document.getElementById("fs4BtnGraph"),title=document.getElementById("fs4DockTitle");
  if(dock)dock.classList.toggle("open",!!panel4);
  if(main)main.classList.toggle("dock-open",!!panel4);
  if(scrim)scrim.classList.toggle("open",!!panel4);
  if(bT){bT.classList.toggle("on",panel4==="table");bT.setAttribute("aria-pressed",panel4==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel4==="graph");bG.setAttribute("aria-pressed",panel4==="graph"?"true":"false");}
  if(title)title.textContent=panel4==="table"?TT("جدول القراءات","Readings table"):panel4==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample4(ix){
  var s=curSession4;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail4(){
  var s=curSession4;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof sea3Extract!=="function"||typeof sea3Smp!=="function")return;
    var smp=sea3Smp(b);
    var ex=sea3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return sea3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs4Prog");
    if(prog)prog.textContent=TT("محطات محسوبة ","Counted stations ")+NUM(counted)+" / "+NUM(5)+TT(" · قضبان مكتملة "," · bars complete ")+NUM(doneN)+" / "+NUM(4);
    var railSig4=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.steam?1:0)
      +"|"+smp.station+"|"+(b.collecting?1:0)+"|"+(b.watchRun?1:0)+"|"+Math.round(b.vol||0)+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs4Gates");
    var list=document.getElementById("fs4Samples");
    var railStale4=railSig4!==railSigCache4||gates!==railGatesEl4||list!==railListEl4;
    if(gates&&railStale4){
      var rows=[
        [TT("البخار يعمل والحالة مستقرة","Steam on and the steady state standing"),!!b.steam],
        [TT("محطات محسوبة بهذا القضيب ","Counted stations with this bar ")+NUM(counted)+" / "+NUM(5),counted>=5],
        [TT("المحطة الطرفية الدنيا محسوبة","Lowest steam station counted"),ex.gates.hasLow],
        [TT("المحطة الطرفية العليا محسوبة","Highest steam station counted"),ex.gates.hasHigh],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("قضبان مكتملة ","Completed bars ")+NUM(doneN)+" / "+NUM(4)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs4-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale4){
      var html='<div class="fs4-sgrp">'+TT("القضبان المعدنية","Metal bars")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=sea3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("محطات محسوبة ","Counted stations ")+NUM(e2.gates.distinct)+" / "+NUM(5);
        var nm=(typeof LANG!=="undefined"&&LANG==="en")?LAB_SEA3.SAMPLES[sm.ix0].nameEn:LAB_SEA3.SAMPLES[sm.ix0].nameAr;
        html+='<button type="button" class="fs4-srow'+(fitted?" on":"")+'" data-smp4="'+i+'"><span class="fs4-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs4-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp4]").forEach(function(btn){
        btn.onclick=function(){fitSample4(+btn.getAttribute("data-smp4"));};
      });
    }
    if(railStale4){railSigCache4=railSig4;railGatesEl4=gates;railListEl4=list;}
    var badge=document.getElementById("fs4TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi4(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs4(session){
  curSession4=session;
  var els=sea3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs4-shell")){refreshRail4();return;}
  panel4=null;
  document.body.classList.add("fs4");
  stage.classList.add("fs4-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs4-shell";
  var top=document.createElement("div");top.className="fs4-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs4-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs4-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs4-prog";prog.id="fs4Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs4-main";main.id="fs4Main";
  var railS=document.createElement("aside");railS.className="fs4-rail fs4-rail-stage";
  var card1=document.createElement("div");card1.className="fs4-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs4Gates";gates.className="fs4-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs4-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs4Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs4-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs4-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs4-rail fs4-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs4-tool";bT.id="fs4BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs4-badge";badge.id="fs4TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel4=panel4==="table"?null:"table";applyPanel4();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs4-tool";bG.id="fs4BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel4=panel4==="graph"?null:"graph";applyPanel4();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs4-orbi";orbi.id="fs4OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs4-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi4;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs4-dock";dock.id="fs4Dock";
  var dhead=document.createElement("div");dhead.className="fs4-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs4DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs4-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel4=null;applyPanel4();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs4-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel4=null;applyPanel4();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs4-scrim";scrim.id="fs4Scrim";
  scrim.onclick=function(){panel4=null;applyPanel4();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel4();
  refreshRail4();
  if(railObs4){try{railObs4.disconnect();}catch(e){}railObs4=null;}
  if(els.state&&window.MutationObserver){
    railObs4=new MutationObserver(function(){
      if(railRaf4)return;railRaf4=true;
      requestAnimationFrame(function(){railRaf4=false;refreshRail4();});
    });
    railObs4.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown4(){
  document.body.classList.remove("fs4");
  panel4=null;curSession4=null;railSigCache4=null;railGatesEl4=null;railListEl4=null;
  if(railObs4){try{railObs4.disconnect();}catch(e){}railObs4=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel4){panel4=null;applyPanel4();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs4=applyWorkspace;
    applyWorkspace=function(session){
      if(is4Session(session)){try{applyFs4(session);return;}catch(e){}}
      return prevWs4.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep4=showExpStep;
    showExpStep=function(step){var r=prevStep4.apply(this,arguments);try{if(step!=="lab")teardown4();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr4=showScreen;
    showScreen=function(id){var r=prevScr4.apply(this,arguments);try{if(id!=="scr-exp")teardown4();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns4=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns4.apply(this,arguments);try{teardown4();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs4=openExp;
    openExp=function(n){var r=prevOpenFs4.apply(this,arguments);try{if(+n!==4)teardown4();}catch(e){}return r;};
  }
}catch(e){}
})();
