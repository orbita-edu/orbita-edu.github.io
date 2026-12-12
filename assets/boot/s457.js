
"use strict";
/* =====================================================================
   Exp 74 ONLY (Heat Batch 2): the immersive workspace
   shell over the Lee disc thermal conductivity bench, mirroring the optics shells.
   Additive and confined to experiment 74: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel74=null,curSession74=null,railObs74=null,railRaf74=false,railSigCache74=null,railGatesEl74=null,railListEl74=null;
function L74(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L74(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi74(s){return !!(s&&s.exp&&s.exp.n===74);}
function ld3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#ld3Scene"),state:st.querySelector("#ld3State"),
    tbl:st.querySelector("#ld3TblPanel"),data:st.querySelector("#ld3Data"),
    hint:st.querySelector("#ld3Hint"),rec:st.querySelector("#ld3Rec"),
    tally:st.querySelector("#ld3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel74(){
  var els=ld3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel74==="table"?"":"none";
  if(els.data)els.data.style.display=panel74==="graph"?"":"none";
  try{if(curSession74&&curSession74.bench)curSession74.bench.tblOpen=(panel74==="table");}catch(e){}
  var dock=document.getElementById("fs74Dock"),main=document.getElementById("fs74Main"),
      scrim=document.getElementById("fs74Scrim"),bT=document.getElementById("fs74BtnTable"),
      bG=document.getElementById("fs74BtnGraph"),title=document.getElementById("fs74DockTitle");
  if(dock)dock.classList.toggle("open",!!panel74);
  if(main)main.classList.toggle("dock-open",!!panel74);
  if(scrim)scrim.classList.toggle("open",!!panel74);
  if(bT){bT.classList.toggle("on",panel74==="table");bT.setAttribute("aria-pressed",panel74==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel74==="graph");bG.setAttribute("aria-pressed",panel74==="graph"?"true":"false");}
  if(title)title.textContent=panel74==="table"?TT("جدول القراءات","Readings table"):panel74==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample74(ix){
  var s=curSession74;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail74(){
  var s=curSession74;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof ld3Extract!=="function"||typeof ld3Smp!=="function")return;
    var smp=ld3Smp(b);
    var ex=ld3Extract(smp.rows,smp);
    var counted=ex.gates.counted;
    var doneN=b.samples.filter(function(sm){return ld3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs74Prog");
    if(prog)prog.textContent=TT("صفوف تبريد ","Cooling rows ")+NUM(counted)+" / "+NUM(12)+TT(" · إعدادات مكتملة "," · setups complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig74=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+smp.phase
      +"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.phase+":"+(sm.steady?"S":"-")+sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs74Gates");
    var list=document.getElementById("fs74Samples");
    var railStale74=railSig74!==railSigCache74||gates!==railGatesEl74||list!==railListEl74;
    if(gates&&railStale74){
      var rows=[
        [TT("الأبعاد مقيسة ومسجّلة","Dimensions measured and recorded"),!!(smp.dims&&smp.dims.L!=null)],
        [TT("حرارتا الاستقرار مسجّلتان","Two steady temperatures recorded"),!!smp.steady],
        [TT("صفوف تبريد بهذا الإعداد ","Cooling rows with this setup ")+NUM(counted)+" / "+NUM(12),counted>=12],
        [TT("صفوف فوق الاستقرار وتحتتها كافية","Enough rows above and below the steady temperature"),(ex.gates.above||0)>=3&&(ex.gates.below||0)>=4],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("إعدادات مكتملة ","Completed setups ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs74-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale74){
      var html='<div class="fs74-sgrp">'+TT("إعدادات القرص","Disc setups")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=ld3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("صفوف تبريد ","Cooling rows ")+NUM(e2.gates.counted)+" / "+NUM(12);
        var nm=TT("إعداد قرص ","Disc setup ")+NUM(i+1);
        html+='<button type="button" class="fs74-srow'+(fitted?" on":"")+'" data-smp74="'+i+'"><span class="fs74-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs74-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp74]").forEach(function(btn){
        btn.onclick=function(){fitSample74(+btn.getAttribute("data-smp74"));};
      });
    }
    if(railStale74){railSigCache74=railSig74;railGatesEl74=gates;railListEl74=list;}
    var badge=document.getElementById("fs74TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi74(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs74(session){
  curSession74=session;
  var els=ld3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs74-shell")){refreshRail74();return;}
  panel74=null;
  document.body.classList.add("fs74");
  stage.classList.add("fs74-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs74-shell";
  var top=document.createElement("div");top.className="fs74-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs74-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs74-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs74-prog";prog.id="fs74Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs74-main";main.id="fs74Main";
  var railS=document.createElement("aside");railS.className="fs74-rail fs74-rail-stage";
  var card1=document.createElement("div");card1.className="fs74-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs74Gates";gates.className="fs74-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs74-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs74Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs74-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs74-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs74-rail fs74-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs74-tool";bT.id="fs74BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs74-badge";badge.id="fs74TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel74=panel74==="table"?null:"table";applyPanel74();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs74-tool";bG.id="fs74BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel74=panel74==="graph"?null:"graph";applyPanel74();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs74-orbi";orbi.id="fs74OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs74-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi74;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs74-dock";dock.id="fs74Dock";
  var dhead=document.createElement("div");dhead.className="fs74-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs74DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs74-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel74=null;applyPanel74();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs74-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel74=null;applyPanel74();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs74-scrim";scrim.id="fs74Scrim";
  scrim.onclick=function(){panel74=null;applyPanel74();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel74();
  refreshRail74();
  if(railObs74){try{railObs74.disconnect();}catch(e){}railObs74=null;}
  if(els.state&&window.MutationObserver){
    railObs74=new MutationObserver(function(){
      if(railRaf74)return;railRaf74=true;
      requestAnimationFrame(function(){railRaf74=false;refreshRail74();});
    });
    railObs74.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown74(){
  document.body.classList.remove("fs74");
  panel74=null;curSession74=null;railSigCache74=null;railGatesEl74=null;railListEl74=null;
  if(railObs74){try{railObs74.disconnect();}catch(e){}railObs74=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel74){panel74=null;applyPanel74();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs74=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi74(session)){try{applyFs74(session);return;}catch(e){}}
      return prevWs74.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep74=showExpStep;
    showExpStep=function(step){var r=prevStep74.apply(this,arguments);try{if(step!=="lab")teardown74();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr74=showScreen;
    showScreen=function(id){var r=prevScr74.apply(this,arguments);try{if(id!=="scr-exp")teardown74();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns74=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns74.apply(this,arguments);try{teardown74();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs74=openExp;
    openExp=function(n){var r=prevOpenFs74.apply(this,arguments);try{if(+n!==74)teardown74();}catch(e){}return r;};
  }
}catch(e){}
})();
