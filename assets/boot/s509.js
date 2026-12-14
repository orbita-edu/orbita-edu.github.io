
"use strict";
/* =====================================================================
   Exp 97 ONLY (Lab System V2, optics expansion): the
   the immersive workspace shell over the Fresnel biprism bench,
   mirroring the Exp 92 and 94 shells. Additive and confined
   to experiment 97: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (LAB_BIPR, buildBiprBench, biprExtract, bipr2Smp, the gates,
   tolerances and scoring) is not touched.
   ===================================================================== */
(function(){
var panel97=null,curSession97=null,railObs97=null,railRaf97=false,railSigCache97=null,railGatesEl97=null,railListEl97=null;
function L97(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L97(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is97Session(s){return !!(s&&s.exp&&s.exp.n===97);}
function biprEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#biprScene"),state:st.querySelector("#biprState"),
    tbl:st.querySelector("#biprTblPanel"),data:st.querySelector("#biprData"),
    hint:st.querySelector("#biprHint"),rec:st.querySelector("#biprRec"),
    tally:st.querySelector("#biprCtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel97(){
  var els=biprEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel97==="table"?"":"none";
  if(els.data)els.data.style.display=panel97==="graph"?"":"none";
  try{if(curSession97&&curSession97.bench)curSession97.bench.tblOpen=(panel97==="table");}catch(e){}
  var dock=document.getElementById("fs97Dock"),main=document.getElementById("fs97Main"),
      scrim=document.getElementById("fs97Scrim"),bT=document.getElementById("fs97BtnTable"),
      bG=document.getElementById("fs97BtnGraph"),title=document.getElementById("fs97DockTitle");
  if(dock)dock.classList.toggle("open",!!panel97);
  if(main)main.classList.toggle("dock-open",!!panel97);
  if(scrim)scrim.classList.toggle("open",!!panel97);
  if(bT){bT.classList.toggle("on",panel97==="table");bT.setAttribute("aria-pressed",panel97==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel97==="graph");bG.setAttribute("aria-pressed",panel97==="graph"?"true":"false");}
  if(title)title.textContent=panel97==="table"?TT("جدول القراءات","Readings table"):panel97==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap97(x,y){
  var svg=document.getElementById("bipr2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:992,button:0}));}catch(e){}
}
function fitSample97(ix){
  var s=curSession97;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap97(170,59+ix*29);
}
function refreshRail97(){
  var s=curSession97;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof biprExtract!=="function"||typeof bipr2Smp!=="function")return;
    var smp=bipr2Smp(b);
    var ex=biprExtract(smp.runs,smp.lensRuns,LAB_BIPR.SAMPLES[smp.ix0]);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return biprExtract(sm.runs,sm.lensRuns,LAB_BIPR.SAMPLES[sm.ix0]).ok;}).length;
    var prog=document.getElementById("fs97Prog");
    if(prog)prog.textContent=TT("مسافات محسوبة ","Counted distances ")+NUM(counted)+" / "+NUM(6)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig97=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)
      +"|"+smp.L+"|"+(smp.lensIn?1:0)+"|"+smp.lensX+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.runs.map(function(r){return r.counted?"1":(r.cause||"x");}).join("")+"~"+sm.lensRuns.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs97Gates");
    var list=document.getElementById("fs97Samples");
    var railStale97=railSig97!==railSigCache97||gates!==railGatesEl97||list!==railListEl97;
    if(gates&&railStale97){
      var rows=[
        [TT("هدب التداخل على وجه الشاشة: طاقة المصباح تعمل","Interference fringes on the screen face: the lamp power is on"),!!b.power],
        [TT("مسافات محسوبة بهذا المنشور ","Counted distances with this biprism ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("أطول مسافة L = 1100 mm محسوبة","The longest distance, L = 1100 mm, is counted"),ex.gates.hasLong],
        [TT("تباعد الصورتين الأول d1 محسوب","The first image separation d1 is counted"),ex.gates.hasD1],
        [TT("تباعد الصورتين الثاني d2 محسوب","The second image separation d2 is counted"),ex.gates.hasD2],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs97-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale97){
      var names=(typeof LANG!=="undefined"&&LANG==="en")?["Biprism A","Biprism B","Biprism C"]:["منشور أ","منشور ب","منشور ج"];
      var html='<div class="fs97-sgrp">'+TT("المناشير","Biprisms")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=biprExtract(sm.runs,sm.lensRuns,LAB_BIPR.SAMPLES[sm.ix0]);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("مسافات محسوبة ","Counted distances ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        html+='<button type="button" class="fs97-srow'+(fitted?" on":"")+'" data-smp97="'+i+'"><span class="fs97-snum">'+NUM(i+1)+'</span><span class="grow">'+names[i]+' · <span dir="ltr">589 nm</span></span>'+'<span class="fs97-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp97]").forEach(function(btn){
        btn.onclick=function(){fitSample97(+btn.getAttribute("data-smp97"));};
      });
    }
    if(railStale97){railSigCache97=railSig97;railGatesEl97=gates;railListEl97=list;}
    var badge=document.getElementById("fs97TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length+smp.lensRuns.length);
  }catch(e){}
}
function openOrbi97(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs97(session){
  curSession97=session;
  var els=biprEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs97-shell")){refreshRail97();return;}
  panel97=null;
  document.body.classList.add("fs97");
  stage.classList.add("fs97-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs97-shell";
  var top=document.createElement("div");top.className="fs97-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs97-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs97-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs97-prog";prog.id="fs97Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs97-main";main.id="fs97Main";
  var railS=document.createElement("aside");railS.className="fs97-rail fs97-rail-stage";
  var card1=document.createElement("div");card1.className="fs97-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs97Gates";gates.className="fs97-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs97-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs97Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs97-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs97-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs97-rail fs97-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs97-tool";bT.id="fs97BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs97-badge";badge.id="fs97TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel97=panel97==="table"?null:"table";applyPanel97();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs97-tool";bG.id="fs97BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel97=panel97==="graph"?null:"graph";applyPanel97();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs97-orbi";orbi.id="fs97OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs97-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi97;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs97-dock";dock.id="fs97Dock";
  var dhead=document.createElement("div");dhead.className="fs97-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs97DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs97-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel97=null;applyPanel97();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs97-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel97=null;applyPanel97();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs97-scrim";scrim.id="fs97Scrim";
  scrim.onclick=function(){panel97=null;applyPanel97();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel97();
  refreshRail97();
  if(railObs97){try{railObs97.disconnect();}catch(e){}railObs97=null;}
  if(els.state&&window.MutationObserver){
    railObs97=new MutationObserver(function(){
      if(railRaf97)return;railRaf97=true;
      requestAnimationFrame(function(){railRaf97=false;refreshRail97();});
    });
    railObs97.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown97(){
  document.body.classList.remove("fs97");
  panel97=null;curSession97=null;railSigCache97=null;railGatesEl97=null;railListEl97=null;
  if(railObs97){try{railObs97.disconnect();}catch(e){}railObs97=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel97){panel97=null;applyPanel97();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs97=applyWorkspace;
    applyWorkspace=function(session){
      if(is97Session(session)){try{applyFs97(session);return;}catch(e){}}
      return prevWs97.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep97=showExpStep;
    showExpStep=function(step){var r=prevStep97.apply(this,arguments);try{if(step!=="lab")teardown97();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr97=showScreen;
    showScreen=function(id){var r=prevScr97.apply(this,arguments);try{if(id!=="scr-exp")teardown97();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns97=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns97.apply(this,arguments);try{teardown97();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs97=openExp;
    openExp=function(n){var r=prevOpenFs97.apply(this,arguments);try{if(+n!==97)teardown97();}catch(e){}return r;};
  }
}catch(e){}
})();
