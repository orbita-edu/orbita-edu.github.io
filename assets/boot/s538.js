
"use strict";
/* =====================================================================
   Exp 14 ONLY (Magnetism Batch 1): the immersive workspace
   shell over the Exp 14 magnetism bench, mirroring the optics shells.
   Additive and confined to experiment 14: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel14=null,curSession14=null,railObs14=null,railRaf14=false,railSigCache14=null,railGatesEl14=null,railListEl14=null;
function L14(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L14(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi14(s){return !!(s&&s.exp&&s.exp.n===14);}
function em3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#em3Scene"),state:st.querySelector("#em3State"),
    tbl:st.querySelector("#em3TblPanel"),data:st.querySelector("#em3Data"),
    hint:st.querySelector("#em3Hint"),rec:st.querySelector("#em3Rec"),
    tally:st.querySelector("#em3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel14(){
  var els=em3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel14==="table"?"":"none";
  if(els.data)els.data.style.display=panel14==="graph"?"":"none";
  try{if(curSession14&&curSession14.bench)curSession14.bench.tblOpen=(panel14==="table");}catch(e){}
  var dock=document.getElementById("fs14Dock"),main=document.getElementById("fs14Main"),
      scrim=document.getElementById("fs14Scrim"),bT=document.getElementById("fs14BtnTable"),
      bG=document.getElementById("fs14BtnGraph"),title=document.getElementById("fs14DockTitle");
  if(dock)dock.classList.toggle("open",!!panel14);
  if(main)main.classList.toggle("dock-open",!!panel14);
  if(scrim)scrim.classList.toggle("open",!!panel14);
  if(bT){bT.classList.toggle("on",panel14==="table");bT.setAttribute("aria-pressed",panel14==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel14==="graph");bG.setAttribute("aria-pressed",panel14==="graph"?"true":"false");}
  if(title)title.textContent=panel14==="table"?TT("جدول القراءات","Readings table"):panel14==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample14(ix){
  var s=curSession14;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail14(){
  var s=curSession14;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof em3Extract!=="function"||typeof em3Smp!=="function")return;
    var smp=em3Smp(b);
    var ex=em3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return em3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs14Prog");
    if(prog)prog.textContent=TT("قيم NI محسوبة ","Counted NI values ")+NUM(counted)+" / "+NUM(6)+TT(" · قلوب مكتملة "," · cores complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig14=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";")
      +"|"+JSON.stringify(Object.keys(b).filter(function(k){return k!=="samples"&&k!=="angle"&&k!=="magX"&&k!=="needle";}).map(function(k){return b[k];}));
    var gates=document.getElementById("fs14Gates");
    var list=document.getElementById("fs14Samples");
    var railStale14=railSig14!==railSigCache14||gates!==railGatesEl14||list!==railListEl14;
    if(gates&&railStale14){
      var rows=[
        [TT("المصدر يعمل والتيار في الملف","The supply is on and current flows in the coil"),!!b.power],
        [TT("قيم NI محسوبة بهذا القلب ","Counted NI values on this core ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("مدى NI 300 على الأقل","NI span at least 300"),ex.gates.span>=300],
        [TT("قيمة NI عند 420 أو أكثر محسوبة","An NI value at 420 or more counted"),ex.gates.hasHigh],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("قلوب مكتملة ","Completed cores ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs14-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale14){
      var html='<div class="fs14-sgrp">'+TT("قلوب الملف","Coil cores")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=em3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("قيم NI محسوبة ","Counted NI values ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        var nm=TT(["قلب حديدي","قلب صلب","قلب فيرايت"][i],["Iron core","Steel core","Ferrite core"][i]);
        html+='<button type="button" class="fs14-srow'+(fitted?" on":"")+'" data-smp14="'+i+'"><span class="fs14-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs14-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp14]").forEach(function(btn){
        btn.onclick=function(){fitSample14(+btn.getAttribute("data-smp14"));};
      });
    }
    if(railStale14){railSigCache14=railSig14;railGatesEl14=gates;railListEl14=list;}
    var badge=document.getElementById("fs14TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi14(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs14(session){
  curSession14=session;
  var els=em3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs14-shell")){refreshRail14();return;}
  panel14=null;
  document.body.classList.add("fs14");
  stage.classList.add("fs14-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs14-shell";
  var top=document.createElement("div");top.className="fs14-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs14-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs14-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs14-prog";prog.id="fs14Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs14-main";main.id="fs14Main";
  var railS=document.createElement("aside");railS.className="fs14-rail fs14-rail-stage";
  var card1=document.createElement("div");card1.className="fs14-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs14Gates";gates.className="fs14-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs14-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs14Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs14-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs14-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs14-rail fs14-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs14-tool";bT.id="fs14BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs14-badge";badge.id="fs14TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel14=panel14==="table"?null:"table";applyPanel14();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs14-tool";bG.id="fs14BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel14=panel14==="graph"?null:"graph";applyPanel14();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs14-orbi";orbi.id="fs14OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs14-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi14;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs14-dock";dock.id="fs14Dock";
  var dhead=document.createElement("div");dhead.className="fs14-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs14DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs14-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel14=null;applyPanel14();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs14-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel14=null;applyPanel14();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs14-scrim";scrim.id="fs14Scrim";
  scrim.onclick=function(){panel14=null;applyPanel14();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel14();
  refreshRail14();
  if(railObs14){try{railObs14.disconnect();}catch(e){}railObs14=null;}
  if(els.state&&window.MutationObserver){
    railObs14=new MutationObserver(function(){
      if(railRaf14)return;railRaf14=true;
      requestAnimationFrame(function(){railRaf14=false;refreshRail14();});
    });
    railObs14.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown14(){
  document.body.classList.remove("fs14");
  panel14=null;curSession14=null;railSigCache14=null;railGatesEl14=null;railListEl14=null;
  if(railObs14){try{railObs14.disconnect();}catch(e){}railObs14=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel14){panel14=null;applyPanel14();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs14=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi14(session)){try{applyFs14(session);return;}catch(e){}}
      return prevWs14.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep14=showExpStep;
    showExpStep=function(step){var r=prevStep14.apply(this,arguments);try{if(step!=="lab")teardown14();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr14=showScreen;
    showScreen=function(id){var r=prevScr14.apply(this,arguments);try{if(id!=="scr-exp")teardown14();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns14=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns14.apply(this,arguments);try{teardown14();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs14=openExp;
    openExp=function(n){var r=prevOpenFs14.apply(this,arguments);try{if(+n!==14)teardown14();}catch(e){}return r;};
  }
}catch(e){}
})();
