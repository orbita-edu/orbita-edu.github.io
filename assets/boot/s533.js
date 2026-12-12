
"use strict";
/* =====================================================================
   Exp 13 ONLY (Magnetism Batch 1): the immersive workspace
   shell over the Exp 13 magnetism bench, mirroring the optics shells.
   Additive and confined to experiment 13: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel13=null,curSession13=null,railObs13=null,railRaf13=false,railSigCache13=null,railGatesEl13=null,railListEl13=null;
function L13(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L13(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi13(s){return !!(s&&s.exp&&s.exp.n===13);}
function wf3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#wf3Scene"),state:st.querySelector("#wf3State"),
    tbl:st.querySelector("#wf3TblPanel"),data:st.querySelector("#wf3Data"),
    hint:st.querySelector("#wf3Hint"),rec:st.querySelector("#wf3Rec"),
    tally:st.querySelector("#wf3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel13(){
  var els=wf3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel13==="table"?"":"none";
  if(els.data)els.data.style.display=panel13==="graph"?"":"none";
  try{if(curSession13&&curSession13.bench)curSession13.bench.tblOpen=(panel13==="table");}catch(e){}
  var dock=document.getElementById("fs13Dock"),main=document.getElementById("fs13Main"),
      scrim=document.getElementById("fs13Scrim"),bT=document.getElementById("fs13BtnTable"),
      bG=document.getElementById("fs13BtnGraph"),title=document.getElementById("fs13DockTitle");
  if(dock)dock.classList.toggle("open",!!panel13);
  if(main)main.classList.toggle("dock-open",!!panel13);
  if(scrim)scrim.classList.toggle("open",!!panel13);
  if(bT){bT.classList.toggle("on",panel13==="table");bT.setAttribute("aria-pressed",panel13==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel13==="graph");bG.setAttribute("aria-pressed",panel13==="graph"?"true":"false");}
  if(title)title.textContent=panel13==="table"?TT("جدول القراءات","Readings table"):panel13==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample13(ix){
  var s=curSession13;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail13(){
  var s=curSession13;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof wf3Extract!=="function"||typeof wf3Smp!=="function")return;
    var smp=wf3Smp(b);
    var ex=wf3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return wf3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs13Prog");
    if(prog)prog.textContent=TT("تيارات محسوبة ","Counted currents ")+NUM(counted)+" / "+NUM(6)+TT(" · أبعاد مكتملة "," · distances complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig13=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";")
      +"|"+JSON.stringify(Object.keys(b).filter(function(k){return k!=="samples"&&k!=="angle"&&k!=="magX"&&k!=="needle";}).map(function(k){return b[k];}));
    var gates=document.getElementById("fs13Gates");
    var list=document.getElementById("fs13Samples");
    var railStale13=railSig13!==railSigCache13||gates!==railGatesEl13||list!==railListEl13;
    if(gates&&railStale13){
      var rows=[
        [TT("المصدر يعمل والتيار في السلك","The supply is on and current flows in the wire"),!!b.power],
        [TT("تيارات محسوبة بهذا البعد ","Counted currents at this distance ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("مدى التيار 2.0 A على الأقل","Current span at least 2.0 A"),ex.gates.span>=2.0],
        [TT("صف عكسي محسوب","A reversed row is counted"),ex.gates.hasRev],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("أبعاد مكتملة ","Completed distances ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs13-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale13){
      var html='<div class="fs13-sgrp">'+TT("أبعاد البوصلة","Compass distances")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=wf3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("تيارات محسوبة ","Counted currents ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        var nm=TT("بعد ","Distance ")+(sm.r*100).toFixed(1)+" cm";
        html+='<button type="button" class="fs13-srow'+(fitted?" on":"")+'" data-smp13="'+i+'"><span class="fs13-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs13-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp13]").forEach(function(btn){
        btn.onclick=function(){fitSample13(+btn.getAttribute("data-smp13"));};
      });
    }
    if(railStale13){railSigCache13=railSig13;railGatesEl13=gates;railListEl13=list;}
    var badge=document.getElementById("fs13TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi13(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs13(session){
  curSession13=session;
  var els=wf3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs13-shell")){refreshRail13();return;}
  panel13=null;
  document.body.classList.add("fs13");
  stage.classList.add("fs13-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs13-shell";
  var top=document.createElement("div");top.className="fs13-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs13-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs13-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs13-prog";prog.id="fs13Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs13-main";main.id="fs13Main";
  var railS=document.createElement("aside");railS.className="fs13-rail fs13-rail-stage";
  var card1=document.createElement("div");card1.className="fs13-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs13Gates";gates.className="fs13-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs13-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs13Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs13-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs13-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs13-rail fs13-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs13-tool";bT.id="fs13BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs13-badge";badge.id="fs13TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel13=panel13==="table"?null:"table";applyPanel13();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs13-tool";bG.id="fs13BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel13=panel13==="graph"?null:"graph";applyPanel13();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs13-orbi";orbi.id="fs13OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs13-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi13;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs13-dock";dock.id="fs13Dock";
  var dhead=document.createElement("div");dhead.className="fs13-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs13DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs13-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel13=null;applyPanel13();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs13-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel13=null;applyPanel13();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs13-scrim";scrim.id="fs13Scrim";
  scrim.onclick=function(){panel13=null;applyPanel13();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel13();
  refreshRail13();
  if(railObs13){try{railObs13.disconnect();}catch(e){}railObs13=null;}
  if(els.state&&window.MutationObserver){
    railObs13=new MutationObserver(function(){
      if(railRaf13)return;railRaf13=true;
      requestAnimationFrame(function(){railRaf13=false;refreshRail13();});
    });
    railObs13.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown13(){
  document.body.classList.remove("fs13");
  panel13=null;curSession13=null;railSigCache13=null;railGatesEl13=null;railListEl13=null;
  if(railObs13){try{railObs13.disconnect();}catch(e){}railObs13=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel13){panel13=null;applyPanel13();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs13=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi13(session)){try{applyFs13(session);return;}catch(e){}}
      return prevWs13.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep13=showExpStep;
    showExpStep=function(step){var r=prevStep13.apply(this,arguments);try{if(step!=="lab")teardown13();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr13=showScreen;
    showScreen=function(id){var r=prevScr13.apply(this,arguments);try{if(id!=="scr-exp")teardown13();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns13=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns13.apply(this,arguments);try{teardown13();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs13=openExp;
    openExp=function(n){var r=prevOpenFs13.apply(this,arguments);try{if(+n!==13)teardown13();}catch(e){}return r;};
  }
}catch(e){}
})();
