
"use strict";
/* =====================================================================
   Exp 72 ONLY (Heat Batch 2): the immersive workspace
   shell over the latent heat of fusion bench, mirroring the optics shells.
   Additive and confined to experiment 72: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel72=null,curSession72=null,railObs72=null,railRaf72=false,railSigCache72=null,railGatesEl72=null,railListEl72=null;
function L72(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L72(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi72(s){return !!(s&&s.exp&&s.exp.n===72);}
function lh3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#lh3Scene"),state:st.querySelector("#lh3State"),
    tbl:st.querySelector("#lh3TblPanel"),data:st.querySelector("#lh3Data"),
    hint:st.querySelector("#lh3Hint"),rec:st.querySelector("#lh3Rec"),
    tally:st.querySelector("#lh3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel72(){
  var els=lh3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel72==="table"?"":"none";
  if(els.data)els.data.style.display=panel72==="graph"?"":"none";
  try{if(curSession72&&curSession72.bench)curSession72.bench.tblOpen=(panel72==="table");}catch(e){}
  var dock=document.getElementById("fs72Dock"),main=document.getElementById("fs72Main"),
      scrim=document.getElementById("fs72Scrim"),bT=document.getElementById("fs72BtnTable"),
      bG=document.getElementById("fs72BtnGraph"),title=document.getElementById("fs72DockTitle");
  if(dock)dock.classList.toggle("open",!!panel72);
  if(main)main.classList.toggle("dock-open",!!panel72);
  if(scrim)scrim.classList.toggle("open",!!panel72);
  if(bT){bT.classList.toggle("on",panel72==="table");bT.setAttribute("aria-pressed",panel72==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel72==="graph");bG.setAttribute("aria-pressed",panel72==="graph"?"true":"false");}
  if(title)title.textContent=panel72==="table"?TT("جدول القراءات","Readings table"):panel72==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample72(ix){
  var s=curSession72;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail72(){
  var s=curSession72;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof lh3Extract!=="function"||typeof lh3Smp!=="function")return;
    var smp=lh3Smp(b);
    var ex=lh3Extract(smp.rows,smp);
    var counted=ex.gates.counted;
    var doneN=b.samples.filter(function(sm){return lh3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs72Prog");
    if(prog)prog.textContent=TT("حصص محسوبة ","Counted portions ")+NUM(counted)+" / "+NUM(4)+TT(" · إعدادات مكتملة "," · setups complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig72=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+smp.phase
      +"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.phase+":"+(sm.W!=null?"W":"-")+sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs72Gates");
    var list=document.getElementById("fs72Samples");
    var railStale72=railSig72!==railSigCache72||gates!==railGatesEl72||list!==railListEl72;
    if(gates&&railStale72){
      var rows=[
        [TT("المكافئ المائي معايَر من قراءاتك","Water equivalent calibrated from your readings"),smp.W!=null],
        [TT("إعداد الماء الدافئ مسجّل","Warm-water setup recorded"),!!smp.setup],
        [TT("حصص محسوبة بهذا الإعداد ","Counted portions with this setup ")+NUM(counted)+" / "+NUM(4),counted>=4],
        [TT("انخفاض الحرارة الكلي 15 °C على الأقل","Total temperature fall at least 15 °C"),(ex.gates.fall||0)>=15],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("إعدادات مكتملة ","Completed setups ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs72-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale72){
      var html='<div class="fs72-sgrp">'+TT("إعدادات المسعر","Calorimeter setups")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=lh3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("حصص محسوبة ","Counted portions ")+NUM(e2.gates.counted)+" / "+NUM(4);
        var nm=TT("إعداد مسعر ","Calorimeter setup ")+NUM(i+1);
        html+='<button type="button" class="fs72-srow'+(fitted?" on":"")+'" data-smp72="'+i+'"><span class="fs72-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs72-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp72]").forEach(function(btn){
        btn.onclick=function(){fitSample72(+btn.getAttribute("data-smp72"));};
      });
    }
    if(railStale72){railSigCache72=railSig72;railGatesEl72=gates;railListEl72=list;}
    var badge=document.getElementById("fs72TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi72(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs72(session){
  curSession72=session;
  var els=lh3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs72-shell")){refreshRail72();return;}
  panel72=null;
  document.body.classList.add("fs72");
  stage.classList.add("fs72-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs72-shell";
  var top=document.createElement("div");top.className="fs72-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs72-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs72-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs72-prog";prog.id="fs72Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs72-main";main.id="fs72Main";
  var railS=document.createElement("aside");railS.className="fs72-rail fs72-rail-stage";
  var card1=document.createElement("div");card1.className="fs72-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs72Gates";gates.className="fs72-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs72-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs72Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs72-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs72-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs72-rail fs72-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs72-tool";bT.id="fs72BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs72-badge";badge.id="fs72TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel72=panel72==="table"?null:"table";applyPanel72();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs72-tool";bG.id="fs72BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel72=panel72==="graph"?null:"graph";applyPanel72();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs72-orbi";orbi.id="fs72OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs72-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi72;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs72-dock";dock.id="fs72Dock";
  var dhead=document.createElement("div");dhead.className="fs72-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs72DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs72-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel72=null;applyPanel72();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs72-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel72=null;applyPanel72();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs72-scrim";scrim.id="fs72Scrim";
  scrim.onclick=function(){panel72=null;applyPanel72();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel72();
  refreshRail72();
  if(railObs72){try{railObs72.disconnect();}catch(e){}railObs72=null;}
  if(els.state&&window.MutationObserver){
    railObs72=new MutationObserver(function(){
      if(railRaf72)return;railRaf72=true;
      requestAnimationFrame(function(){railRaf72=false;refreshRail72();});
    });
    railObs72.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown72(){
  document.body.classList.remove("fs72");
  panel72=null;curSession72=null;railSigCache72=null;railGatesEl72=null;railListEl72=null;
  if(railObs72){try{railObs72.disconnect();}catch(e){}railObs72=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel72){panel72=null;applyPanel72();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs72=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi72(session)){try{applyFs72(session);return;}catch(e){}}
      return prevWs72.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep72=showExpStep;
    showExpStep=function(step){var r=prevStep72.apply(this,arguments);try{if(step!=="lab")teardown72();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr72=showScreen;
    showScreen=function(id){var r=prevScr72.apply(this,arguments);try{if(id!=="scr-exp")teardown72();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns72=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns72.apply(this,arguments);try{teardown72();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs72=openExp;
    openExp=function(n){var r=prevOpenFs72.apply(this,arguments);try{if(+n!==72)teardown72();}catch(e){}return r;};
  }
}catch(e){}
})();
