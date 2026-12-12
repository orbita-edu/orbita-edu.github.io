
"use strict";
/* =====================================================================
   Exp 100 ONLY (Lab System V2, optics expansion): the
   the immersive workspace shell over the spectrograph bench,
   mirroring the Exp 92 and 94 shells. Additive and confined
   to experiment 100: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (LAB_SPEC100, buildSpec100Bench, spec100Extract, spec100Smp, the gates,
   tolerances and scoring) is not touched.
   ===================================================================== */
(function(){
var panel100=null,curSession100=null,railObs100=null,railRaf100=false,railSigCache100=null,railGatesEl100=null,railListEl100=null;
function L100(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L100(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is100Session(s){return !!(s&&s.exp&&s.exp.n===100);}
function specEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#spec100Scene"),state:st.querySelector("#spec100State"),
    tbl:st.querySelector("#spec100TblPanel"),data:st.querySelector("#spec100Data"),
    hint:st.querySelector("#spec100Hint"),rec:st.querySelector("#spec100Rec"),
    tally:st.querySelector("#spec100CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel100(){
  var els=specEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel100==="table"?"":"none";
  if(els.data)els.data.style.display=panel100==="graph"?"":"none";
  try{if(curSession100&&curSession100.bench)curSession100.bench.tblOpen=(panel100==="table");}catch(e){}
  var dock=document.getElementById("fs100Dock"),main=document.getElementById("fs100Main"),
      scrim=document.getElementById("fs100Scrim"),bT=document.getElementById("fs100BtnTable"),
      bG=document.getElementById("fs100BtnGraph"),title=document.getElementById("fs100DockTitle");
  if(dock)dock.classList.toggle("open",!!panel100);
  if(main)main.classList.toggle("dock-open",!!panel100);
  if(scrim)scrim.classList.toggle("open",!!panel100);
  if(bT){bT.classList.toggle("on",panel100==="table");bT.setAttribute("aria-pressed",panel100==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel100==="graph");bG.setAttribute("aria-pressed",panel100==="graph"?"true":"false");}
  if(title)title.textContent=panel100==="table"?TT("جدول القراءات","Readings table"):panel100==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap100(x,y){
  var svg=document.getElementById("spec100Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:992,button:0}));}catch(e){}
}
function fitSample100(ix){
  var s=curSession100;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap100(372,272);
}
function refreshRail100(){
  var s=curSession100;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof spec100Extract!=="function"||typeof spec100Smp!=="function")return;
    var smp=spec100Smp(b);
    var ex=spec100Extract(smp.runs,LAB_SPEC100.SAMPLES[smp.ix0]);
    var counted=ex.gates.counted;
    var doneN=b.samples.filter(function(sm){return spec100Extract(sm.runs,LAB_SPEC100.SAMPLES[sm.ix0]).ok;}).length;
    var prog=document.getElementById("fs100Prog");
    if(prog)prog.textContent=TT("معايرة ","Calibration ")+NUM(ex.gates.cal)+" / "+NUM(4)+TT(" · مجهول "," · unknown ")+NUM(ex.gates.unk)+" / "+NUM(3)+TT(" · مصابيح مكتملة "," · lamps complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig100=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)
      +"|"+smp.th+"|"+(smp.zeroed?1:0)+"|"+smp.slit+"|"+smp.lamp+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.runs.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs100Gates");
    var list=document.getElementById("fs100Samples");
    var railStale100=railSig100!==railSigCache100||gates!==railGatesEl100||list!==railListEl100;
    if(gates&&railStale100){
      var rows=[
        [TT("خطوط الطيف في العدسة العينية: طاقة المصباح تعمل","Spectral lines in the eyepiece: the lamp power is on"),!!b.power],
        [TT("صفر التلسكوب معاير على الحزمة المباشرة","Telescope zero set on the direct beam"),!!smp.zeroed],
        [TT("الشق ضيق فالخطوط حادة (0.12 mm أو أقل)","Slit narrow so the lines are sharp (0.12 mm or less)"),smp.slit<=0.12],
        [TT("خطوط معايرة زئبق محسوبة ","Counted mercury calibration lines ")+NUM(ex.gates.cal)+" / "+NUM(4),ex.gates.cal>=4],
        [TT("خطوط مجهولة محسوبة ","Counted unknown lines ")+NUM(ex.gates.unk)+" / "+NUM(3),ex.gates.unk>=3],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("مصابيح مكتملة ","Completed lamps ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs100-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale100){
      var names=(typeof LANG!=="undefined"&&LANG==="en")?["Mystery lamp A","Mystery lamp B","Mystery lamp C"]:["مصباح مجهول أ","مصباح مجهول ب","مصباح مجهول ج"];
      var html='<div class="fs100-sgrp">'+TT("المصابيح المجهولة","Mystery lamps")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=spec100Extract(sm.runs,LAB_SPEC100.SAMPLES[sm.ix0]);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("معايرة ","Calibration ")+NUM(e2.gates.cal)+" / "+NUM(4)+TT(" · مجهول "," · unknown ")+NUM(e2.gates.unk)+" / "+NUM(3);
        html+='<button type="button" class="fs100-srow'+(fitted?" on":"")+'" data-smp100="'+i+'"><span class="fs100-snum">'+NUM(i+1)+'</span><span class="grow">'+names[i]+' · <span dir="ltr">600 lines/mm</span></span>'+'<span class="fs100-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp100]").forEach(function(btn){
        btn.onclick=function(){fitSample100(+btn.getAttribute("data-smp100"));};
      });
    }
    if(railStale100){railSigCache100=railSig100;railGatesEl100=gates;railListEl100=list;}
    var badge=document.getElementById("fs100TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length);
  }catch(e){}
}
function openOrbi100(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs100(session){
  curSession100=session;
  var els=specEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs100-shell")){refreshRail100();return;}
  panel100=null;
  document.body.classList.add("fs100");
  stage.classList.add("fs100-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs100-shell";
  var top=document.createElement("div");top.className="fs100-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs100-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs100-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs100-prog";prog.id="fs100Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs100-main";main.id="fs100Main";
  var railS=document.createElement("aside");railS.className="fs100-rail fs100-rail-stage";
  var card1=document.createElement("div");card1.className="fs100-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs100Gates";gates.className="fs100-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs100-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs100Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs100-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs100-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs100-rail fs100-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs100-tool";bT.id="fs100BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs100-badge";badge.id="fs100TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel100=panel100==="table"?null:"table";applyPanel100();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs100-tool";bG.id="fs100BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel100=panel100==="graph"?null:"graph";applyPanel100();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs100-orbi";orbi.id="fs100OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs100-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi100;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs100-dock";dock.id="fs100Dock";
  var dhead=document.createElement("div");dhead.className="fs100-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs100DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs100-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel100=null;applyPanel100();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs100-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel100=null;applyPanel100();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs100-scrim";scrim.id="fs100Scrim";
  scrim.onclick=function(){panel100=null;applyPanel100();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel100();
  refreshRail100();
  if(railObs100){try{railObs100.disconnect();}catch(e){}railObs100=null;}
  if(els.state&&window.MutationObserver){
    railObs100=new MutationObserver(function(){
      if(railRaf100)return;railRaf100=true;
      requestAnimationFrame(function(){railRaf100=false;refreshRail100();});
    });
    railObs100.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown100(){
  document.body.classList.remove("fs100");
  panel100=null;curSession100=null;railSigCache100=null;railGatesEl100=null;railListEl100=null;
  if(railObs100){try{railObs100.disconnect();}catch(e){}railObs100=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel100){panel100=null;applyPanel100();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs100=applyWorkspace;
    applyWorkspace=function(session){
      if(is100Session(session)){try{applyFs100(session);return;}catch(e){}}
      return prevWs100.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep100=showExpStep;
    showExpStep=function(step){var r=prevStep100.apply(this,arguments);try{if(step!=="lab")teardown100();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr100=showScreen;
    showScreen=function(id){var r=prevScr100.apply(this,arguments);try{if(id!=="scr-exp")teardown100();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns100=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns100.apply(this,arguments);try{teardown100();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs100=openExp;
    openExp=function(n){var r=prevOpenFs100.apply(this,arguments);try{if(+n!==100)teardown100();}catch(e){}return r;};
  }
}catch(e){}
})();
