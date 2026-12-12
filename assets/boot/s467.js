
"use strict";
/* =====================================================================
   Exp 91 ONLY (Heat Batch 2): the immersive workspace
   shell over the candle radiant power bench, mirroring the optics shells.
   Additive and confined to experiment 91: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel91=null,curSession91=null,railObs91=null,railRaf91=false,railSigCache91=null,railGatesEl91=null,railListEl91=null;
function L91(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L91(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi91(s){return !!(s&&s.exp&&s.exp.n===91);}
function cnd3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#cnd3Scene"),state:st.querySelector("#cnd3State"),
    tbl:st.querySelector("#cnd3TblPanel"),data:st.querySelector("#cnd3Data"),
    hint:st.querySelector("#cnd3Hint"),rec:st.querySelector("#cnd3Rec"),
    tally:st.querySelector("#cnd3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel91(){
  var els=cnd3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel91==="table"?"":"none";
  if(els.data)els.data.style.display=panel91==="graph"?"":"none";
  try{if(curSession91&&curSession91.bench)curSession91.bench.tblOpen=(panel91==="table");}catch(e){}
  var dock=document.getElementById("fs91Dock"),main=document.getElementById("fs91Main"),
      scrim=document.getElementById("fs91Scrim"),bT=document.getElementById("fs91BtnTable"),
      bG=document.getElementById("fs91BtnGraph"),title=document.getElementById("fs91DockTitle");
  if(dock)dock.classList.toggle("open",!!panel91);
  if(main)main.classList.toggle("dock-open",!!panel91);
  if(scrim)scrim.classList.toggle("open",!!panel91);
  if(bT){bT.classList.toggle("on",panel91==="table");bT.setAttribute("aria-pressed",panel91==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel91==="graph");bG.setAttribute("aria-pressed",panel91==="graph"?"true":"false");}
  if(title)title.textContent=panel91==="table"?TT("جدول القراءات","Readings table"):panel91==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample91(ix){
  var s=curSession91;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail91(){
  var s=curSession91;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof cnd3Extract!=="function"||typeof cnd3Smp!=="function")return;
    var smp=cnd3Smp(b);
    var ex=cnd3Extract(smp.rows,smp);
    var doneN=b.samples.filter(function(sm){return cnd3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs91Prog");
    if(prog)prog.textContent=TT("جولات محسوبة ","Counted runs ")+NUM(ex.gates.counted)+" / "+NUM(4)+TT(" · شموع مكتملة "," · candles complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig91=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+smp.d+"|"+(smp.lit?1:0)+"|"+(smp.running?1:0)
      +"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs91Gates");
    var list=document.getElementById("fs91Samples");
    var railStale91=railSig91!==railSigCache91||gates!==railGatesEl91||list!==railListEl91;
    if(gates&&railStale91){
      var rows=[
        [TT("الشمعة مشتعلة","Candle lit"),smp.lit],
        [TT("جولات محسوبة بهذه الشمعة ","Counted runs with this candle ")+NUM(ex.gates.counted)+" / "+NUM(4),ex.gates.counted>=4],
        [TT("مسافات مختلفة ","Different distances ")+NUM(ex.gates.distinct)+" / "+NUM(4),ex.gates.distinct>=4],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("شموع مكتملة ","Completed candles ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs91-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale91){
      var html='<div class="fs91-sgrp">'+TT("الشموع","Candles")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=cnd3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete")
          :TT("جولات محسوبة ","Counted runs ")+NUM(e2.gates.counted)+" / "+NUM(4);
        var nm=TT("شمعة ","Candle ")+NUM(i+1);
        html+='<button type="button" class="fs91-srow'+(fitted?" on":"")+'" data-smp91="'+i+'"><span class="fs91-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs91-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp91]").forEach(function(btn){
        btn.onclick=function(){fitSample91(+btn.getAttribute("data-smp91"));};
      });
    }
    if(railStale91){railSigCache91=railSig91;railGatesEl91=gates;railListEl91=list;}
    var badge=document.getElementById("fs91TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi91(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs91(session){
  curSession91=session;
  var els=cnd3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs91-shell")){refreshRail91();return;}
  panel91=null;
  document.body.classList.add("fs91");
  stage.classList.add("fs91-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs91-shell";
  var top=document.createElement("div");top.className="fs91-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs91-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs91-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs91-prog";prog.id="fs91Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs91-main";main.id="fs91Main";
  var railS=document.createElement("aside");railS.className="fs91-rail fs91-rail-stage";
  var card1=document.createElement("div");card1.className="fs91-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs91Gates";gates.className="fs91-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs91-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs91Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs91-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs91-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs91-rail fs91-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs91-tool";bT.id="fs91BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs91-badge";badge.id="fs91TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel91=panel91==="table"?null:"table";applyPanel91();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs91-tool";bG.id="fs91BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel91=panel91==="graph"?null:"graph";applyPanel91();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs91-orbi";orbi.id="fs91OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs91-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi91;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs91-dock";dock.id="fs91Dock";
  var dhead=document.createElement("div");dhead.className="fs91-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs91DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs91-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel91=null;applyPanel91();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs91-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel91=null;applyPanel91();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs91-scrim";scrim.id="fs91Scrim";
  scrim.onclick=function(){panel91=null;applyPanel91();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel91();
  refreshRail91();
  if(railObs91){try{railObs91.disconnect();}catch(e){}railObs91=null;}
  if(els.state&&window.MutationObserver){
    railObs91=new MutationObserver(function(){
      if(railRaf91)return;railRaf91=true;
      requestAnimationFrame(function(){railRaf91=false;refreshRail91();});
    });
    railObs91.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown91(){
  document.body.classList.remove("fs91");
  panel91=null;curSession91=null;railSigCache91=null;railGatesEl91=null;railListEl91=null;
  if(railObs91){try{railObs91.disconnect();}catch(e){}railObs91=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel91){panel91=null;applyPanel91();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs91=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi91(session)){try{applyFs91(session);return;}catch(e){}}
      return prevWs91.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep91=showExpStep;
    showExpStep=function(step){var r=prevStep91.apply(this,arguments);try{if(step!=="lab")teardown91();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr91=showScreen;
    showScreen=function(id){var r=prevScr91.apply(this,arguments);try{if(id!=="scr-exp")teardown91();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns91=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns91.apply(this,arguments);try{teardown91();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs91=openExp;
    openExp=function(n){var r=prevOpenFs91.apply(this,arguments);try{if(+n!==91)teardown91();}catch(e){}return r;};
  }
}catch(e){}
})();
