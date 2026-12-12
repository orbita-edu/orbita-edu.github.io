
"use strict";
/* =====================================================================
   Exp 71 ONLY (Heat Batch 2): the immersive workspace
   shell over the Stefan-Boltzmann radiation bench, mirroring the optics shells.
   Additive and confined to experiment 71: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel71=null,curSession71=null,railObs71=null,railRaf71=false,railSigCache71=null,railGatesEl71=null,railListEl71=null;
function L71(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L71(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi71(s){return !!(s&&s.exp&&s.exp.n===71);}
function sb3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#sb3Scene"),state:st.querySelector("#sb3State"),
    tbl:st.querySelector("#sb3TblPanel"),data:st.querySelector("#sb3Data"),
    hint:st.querySelector("#sb3Hint"),rec:st.querySelector("#sb3Rec"),
    tally:st.querySelector("#sb3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel71(){
  var els=sb3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel71==="table"?"":"none";
  if(els.data)els.data.style.display=panel71==="graph"?"":"none";
  try{if(curSession71&&curSession71.bench)curSession71.bench.tblOpen=(panel71==="table");}catch(e){}
  var dock=document.getElementById("fs71Dock"),main=document.getElementById("fs71Main"),
      scrim=document.getElementById("fs71Scrim"),bT=document.getElementById("fs71BtnTable"),
      bG=document.getElementById("fs71BtnGraph"),title=document.getElementById("fs71DockTitle");
  if(dock)dock.classList.toggle("open",!!panel71);
  if(main)main.classList.toggle("dock-open",!!panel71);
  if(scrim)scrim.classList.toggle("open",!!panel71);
  if(bT){bT.classList.toggle("on",panel71==="table");bT.setAttribute("aria-pressed",panel71==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel71==="graph");bG.setAttribute("aria-pressed",panel71==="graph"?"true":"false");}
  if(title)title.textContent=panel71==="table"?TT("جدول القراءات","Readings table"):panel71==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample71(ix){
  var s=curSession71;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail71(){
  var s=curSession71;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof sb3Extract!=="function"||typeof sb3Smp!=="function")return;
    var smp=sb3Smp(b);
    var ex=sb3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return sb3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs71Prog");
    if(prog)prog.textContent=TT("درجات محسوبة ","Counted settings ")+NUM(counted)+" / "+NUM(6)+TT(" · مسافات مكتملة "," · distances complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig71=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)
      +"|"+b.setting+"|"+(b.shutter?1:0)+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return (sm.base?"B":"-")+sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs71Gates");
    var list=document.getElementById("fs71Samples");
    var railStale71=railSig71!==railSigCache71||gates!==railGatesEl71||list!==railListEl71;
    if(gates&&railStale71){
      var rows=[
        [TT("قراءة الأساس مسجّلة والسخّان مطفأ","Baseline recorded with the heater off"),ex.gates.hasBase],
        [TT("درجات محسوبة بهذه المسافة ","Counted settings at this distance ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("مدى الدرجات 180 °C على الأقل","Settings span at least 180 °C"),ex.gates.span>=180],
        [TT("درجة عند 320 °C أو أكثر محسوبة","A setting at 320 °C or more counted"),ex.gates.hasHigh],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("مسافات مكتملة ","Completed distances ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs71-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale71){
      var html='<div class="fs71-sgrp">'+TT("مسافات الكاشف","Detector distances")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=sb3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("درجات محسوبة ","Counted settings ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        var nm=TT("مسافة ","Distance ")+(sm.d*100).toFixed(1)+" cm";
        html+='<button type="button" class="fs71-srow'+(fitted?" on":"")+'" data-smp71="'+i+'"><span class="fs71-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs71-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp71]").forEach(function(btn){
        btn.onclick=function(){fitSample71(+btn.getAttribute("data-smp71"));};
      });
    }
    if(railStale71){railSigCache71=railSig71;railGatesEl71=gates;railListEl71=list;}
    var badge=document.getElementById("fs71TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi71(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs71(session){
  curSession71=session;
  var els=sb3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs71-shell")){refreshRail71();return;}
  panel71=null;
  document.body.classList.add("fs71");
  stage.classList.add("fs71-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs71-shell";
  var top=document.createElement("div");top.className="fs71-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs71-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs71-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs71-prog";prog.id="fs71Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs71-main";main.id="fs71Main";
  var railS=document.createElement("aside");railS.className="fs71-rail fs71-rail-stage";
  var card1=document.createElement("div");card1.className="fs71-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs71Gates";gates.className="fs71-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs71-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs71Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs71-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs71-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs71-rail fs71-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs71-tool";bT.id="fs71BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs71-badge";badge.id="fs71TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel71=panel71==="table"?null:"table";applyPanel71();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs71-tool";bG.id="fs71BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel71=panel71==="graph"?null:"graph";applyPanel71();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs71-orbi";orbi.id="fs71OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs71-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi71;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs71-dock";dock.id="fs71Dock";
  var dhead=document.createElement("div");dhead.className="fs71-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs71DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs71-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel71=null;applyPanel71();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs71-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel71=null;applyPanel71();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs71-scrim";scrim.id="fs71Scrim";
  scrim.onclick=function(){panel71=null;applyPanel71();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel71();
  refreshRail71();
  if(railObs71){try{railObs71.disconnect();}catch(e){}railObs71=null;}
  if(els.state&&window.MutationObserver){
    railObs71=new MutationObserver(function(){
      if(railRaf71)return;railRaf71=true;
      requestAnimationFrame(function(){railRaf71=false;refreshRail71();});
    });
    railObs71.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown71(){
  document.body.classList.remove("fs71");
  panel71=null;curSession71=null;railSigCache71=null;railGatesEl71=null;railListEl71=null;
  if(railObs71){try{railObs71.disconnect();}catch(e){}railObs71=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel71){panel71=null;applyPanel71();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs71=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi71(session)){try{applyFs71(session);return;}catch(e){}}
      return prevWs71.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep71=showExpStep;
    showExpStep=function(step){var r=prevStep71.apply(this,arguments);try{if(step!=="lab")teardown71();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr71=showScreen;
    showScreen=function(id){var r=prevScr71.apply(this,arguments);try{if(id!=="scr-exp")teardown71();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns71=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns71.apply(this,arguments);try{teardown71();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs71=openExp;
    openExp=function(n){var r=prevOpenFs71.apply(this,arguments);try{if(+n!==71)teardown71();}catch(e){}return r;};
  }
}catch(e){}
})();
