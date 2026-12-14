
"use strict";
/* =====================================================================
   Exp 96 ONLY (Lab System V2, optics expansion): the
   the immersive workspace shell over the Airyon rings bench,
   mirroring the Exp 92 and 94 shells. Additive and confined
   to experiment 96: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (LAB_AIRY, buildAiryBench, airyExtract, airy2Smp, the gates,
   tolerances and scoring) is not touched.
   ===================================================================== */
(function(){
var panel96=null,curSession96=null,railObs96=null,railRaf96=false,railSigCache96=null,railGatesEl96=null,railListEl96=null;
function L96(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L96(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is93Session(s){return !!(s&&s.exp&&s.exp.n===96);}
function airyEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#airyScene"),state:st.querySelector("#airyState"),
    tbl:st.querySelector("#airyTblPanel"),data:st.querySelector("#airyData"),
    hint:st.querySelector("#airyHint"),rec:st.querySelector("#airyRec"),
    tally:st.querySelector("#airyCtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel96(){
  var els=airyEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel96==="table"?"":"none";
  if(els.data)els.data.style.display=panel96==="graph"?"":"none";
  try{if(curSession96&&curSession96.bench)curSession96.bench.tblOpen=(panel96==="table");}catch(e){}
  var dock=document.getElementById("fs96Dock"),main=document.getElementById("fs96Main"),
      scrim=document.getElementById("fs96Scrim"),bT=document.getElementById("fs96BtnTable"),
      bG=document.getElementById("fs96BtnGraph"),title=document.getElementById("fs96DockTitle");
  if(dock)dock.classList.toggle("open",!!panel96);
  if(main)main.classList.toggle("dock-open",!!panel96);
  if(scrim)scrim.classList.toggle("open",!!panel96);
  if(bT){bT.classList.toggle("on",panel96==="table");bT.setAttribute("aria-pressed",panel96==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel96==="graph");bG.setAttribute("aria-pressed",panel96==="graph"?"true":"false");}
  if(title)title.textContent=panel96==="table"?TT("جدول القراءات","Readings table"):panel96==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap96(x,y){
  var svg=document.getElementById("airy2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:992,button:0}));}catch(e){}
}
function fitSample96(ix){
  var s=curSession96;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap96(170,59+ix*29);
}
function refreshRail96(){
  var s=curSession96;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof airyExtract!=="function"||typeof airy2Smp!=="function")return;
    var smp=airy2Smp(b);
    var ex=airyExtract(smp.runs,LAB_AIRY.SAMPLES[smp.ix0]);
    var counted=ex.gates.distinct,span=ex.gates.hasLong?675:0;
    var doneN=b.samples.filter(function(sm){return airyExtract(sm.runs,LAB_AIRY.SAMPLES[sm.ix0]).ok;}).length;
    var prog=document.getElementById("fs96Prog");
    if(prog)prog.textContent=TT("أبعاد بؤرية محسوبة ","Counted focal lengths ")+NUM(counted)+" / "+NUM(6)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig96=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)
      +"|"+smp.f+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.runs.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs96Gates");
    var list=document.getElementById("fs96Samples");
    var railStale96=railSig96!==railSigCache96||gates!==railGatesEl96||list!==railListEl96;
    if(gates&&railStale96){
      var rows=[
        [TT("نمط آيري على وجه الشاشة: طاقة الليزر تعمل","Airy pattern on the screen face: the laser power is on"),!!b.power],
        [TT("أبعاد بؤرية محسوبة بهذه الفتحة ","Counted focal lengths with this aperture ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("أطول بعد f = 675 mm محسوب","The longest focal length, f = 675 mm, is counted"),ex.gates.hasLong],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs96-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale96){
      var names=(typeof LANG!=="undefined"&&LANG==="en")?["Aperture A","Aperture B","Aperture C"]:["فتحة أ","فتحة ب","فتحة ج"];
      var html='<div class="fs96-sgrp">'+TT("الفتحات","Apertures")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=airyExtract(sm.runs,LAB_AIRY.SAMPLES[sm.ix0]);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("أبعاد محسوبة ","Counted focal lengths ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        html+='<button type="button" class="fs96-srow'+(fitted?" on":"")+'" data-smp96="'+i+'"><span class="fs96-snum">'+NUM(i+1)+'</span><span class="grow">'+names[i]+' · <span dir="ltr">532 nm</span></span>'+'<span class="fs96-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp96]").forEach(function(btn){
        btn.onclick=function(){fitSample96(+btn.getAttribute("data-smp96"));};
      });
    }
    if(railStale96){railSigCache96=railSig96;railGatesEl96=gates;railListEl96=list;}
    var badge=document.getElementById("fs96TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length);
  }catch(e){}
}
function openOrbi96(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs96(session){
  curSession96=session;
  var els=airyEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs96-shell")){refreshRail96();return;}
  panel96=null;
  document.body.classList.add("fs96");
  stage.classList.add("fs96-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs96-shell";
  var top=document.createElement("div");top.className="fs96-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs96-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs96-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs96-prog";prog.id="fs96Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs96-main";main.id="fs96Main";
  var railS=document.createElement("aside");railS.className="fs96-rail fs96-rail-stage";
  var card1=document.createElement("div");card1.className="fs96-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs96Gates";gates.className="fs96-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs96-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs96Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs96-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs96-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs96-rail fs96-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs96-tool";bT.id="fs96BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs96-badge";badge.id="fs96TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel96=panel96==="table"?null:"table";applyPanel96();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs96-tool";bG.id="fs96BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel96=panel96==="graph"?null:"graph";applyPanel96();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs96-orbi";orbi.id="fs96OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs96-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi96;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs96-dock";dock.id="fs96Dock";
  var dhead=document.createElement("div");dhead.className="fs96-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs96DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs96-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel96=null;applyPanel96();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs96-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel96=null;applyPanel96();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs96-scrim";scrim.id="fs96Scrim";
  scrim.onclick=function(){panel96=null;applyPanel96();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel96();
  refreshRail96();
  if(railObs96){try{railObs96.disconnect();}catch(e){}railObs96=null;}
  if(els.state&&window.MutationObserver){
    railObs96=new MutationObserver(function(){
      if(railRaf96)return;railRaf96=true;
      requestAnimationFrame(function(){railRaf96=false;refreshRail96();});
    });
    railObs96.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown96(){
  document.body.classList.remove("fs96");
  panel96=null;curSession96=null;railSigCache96=null;railGatesEl96=null;railListEl96=null;
  if(railObs96){try{railObs96.disconnect();}catch(e){}railObs96=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel96){panel96=null;applyPanel96();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs96=applyWorkspace;
    applyWorkspace=function(session){
      if(is93Session(session)){try{applyFs96(session);return;}catch(e){}}
      return prevWs96.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep96=showExpStep;
    showExpStep=function(step){var r=prevStep96.apply(this,arguments);try{if(step!=="lab")teardown96();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr96=showScreen;
    showScreen=function(id){var r=prevScr96.apply(this,arguments);try{if(id!=="scr-exp")teardown96();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns96=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns96.apply(this,arguments);try{teardown96();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs96=openExp;
    openExp=function(n){var r=prevOpenFs96.apply(this,arguments);try{if(+n!==96)teardown96();}catch(e){}return r;};
  }
}catch(e){}
})();
