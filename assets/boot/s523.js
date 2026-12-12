
"use strict";
/* =====================================================================
   Exp 98 ONLY (Lab System V2, optics expansion): the
   the immersive workspace shell over the Brewster mirror bench,
   mirroring the Exp 92 and 94 shells. Additive and confined
   to experiment 98: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (LAB_BREW, buildLloyBench, brewExtract, brew2Smp, the gates,
   tolerances and scoring) is not touched.
   ===================================================================== */
(function(){
var panel99=null,curSession99=null,railObs99=null,railRaf99=false,railSigCache99=null,railGatesEl99=null,railListEl99=null;
function L99(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L99(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is99Session(s){return !!(s&&s.exp&&s.exp.n===99);}
function brewEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#brewScene"),state:st.querySelector("#brewState"),
    tbl:st.querySelector("#brewTblPanel"),data:st.querySelector("#brewData"),
    hint:st.querySelector("#brewHint"),rec:st.querySelector("#brewRec"),
    tally:st.querySelector("#brewCtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel99(){
  var els=brewEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel99==="table"?"":"none";
  if(els.data)els.data.style.display=panel99==="graph"?"":"none";
  try{if(curSession99&&curSession99.bench)curSession99.bench.tblOpen=(panel99==="table");}catch(e){}
  var dock=document.getElementById("fs99Dock"),main=document.getElementById("fs99Main"),
      scrim=document.getElementById("fs99Scrim"),bT=document.getElementById("fs99BtnTable"),
      bG=document.getElementById("fs99BtnGraph"),title=document.getElementById("fs99DockTitle");
  if(dock)dock.classList.toggle("open",!!panel99);
  if(main)main.classList.toggle("dock-open",!!panel99);
  if(scrim)scrim.classList.toggle("open",!!panel99);
  if(bT){bT.classList.toggle("on",panel99==="table");bT.setAttribute("aria-pressed",panel99==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel99==="graph");bG.setAttribute("aria-pressed",panel99==="graph"?"true":"false");}
  if(title)title.textContent=panel99==="table"?TT("جدول القراءات","Readings table"):panel99==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap99(x,y){
  var svg=document.getElementById("brew2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:992,button:0}));}catch(e){}
}
function fitSample99(ix){
  var s=curSession99;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap99(392,272);
}
function refreshRail99(){
  var s=curSession99;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof brewExtract!=="function"||typeof brew2Smp!=="function")return;
    var smp=brew2Smp(b);
    var ex=brewExtract(smp.runs,LAB_BREW.SAMPLES[smp.ix0]);
    var counted=ex.gates.counted;
    var doneN=b.samples.filter(function(sm){return brewExtract(sm.runs,LAB_BREW.SAMPLES[sm.ix0]).ok;}).length;
    var prog=document.getElementById("fs99Prog");
    if(prog)prog.textContent=TT("زوايا محسوبة ","Counted angles ")+NUM(counted)+" / "+NUM(9)+TT(" · كتل مكتملة "," · blocks complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig99=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)
      +"|"+smp.th+"|"+(smp.zeroed?1:0)+"|"+Math.round(smp.pol)+"|"+Math.round(smp.ana)+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.runs.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs99Gates");
    var list=document.getElementById("fs99Samples");
    var railStale99=railSig99!==railSigCache99||gates!==railGatesEl99||list!==railListEl99;
    if(gates&&railStale99){
      var rows=[
        [TT("الحزمة المنعكسة على ذراع الكاشف: طاقة الليزر تعمل","Reflected beam on the detector arm: the laser power is on"),!!b.power],
        [TT("صفر المنصة معاير عند السقوط العمودي","Stage zero calibrated at normal incidence"),!!smp.zeroed],
        [TT("المستقطب عند 45° والمحلّل قاطع مركبة s عند 90°","Polariser at 45 degrees and analyser crossing the s part at 90"),Math.abs(smp.pol-45)<=4&&Math.abs(smp.ana-90)<=4],
        [TT("زوايا محسوبة بهذه الكتلة ","Counted angles with this block ")+NUM(counted)+" / "+NUM(9),counted>=9],
        [TT("مدى الزوايا ","Angle span ")+NUM(Math.round(ex.gates.span))+"° / "+NUM(18)+"°",ex.gates.span>=18],
        [TT("على جانبي الحد الأدنى ","Either side of the minimum ")+NUM(ex.gates.below)+" / "+NUM(ex.gates.above),ex.gates.below>=3&&ex.gates.above>=3],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("كتل مكتملة ","Completed blocks ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs99-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale99){
      var names=(typeof LANG!=="undefined"&&LANG==="en")?["Glass block A","Glass block B","Glass block C"]:["كتلة زجاج أ","كتلة زجاج ب","كتلة زجاج ج"];
      var html='<div class="fs99-sgrp">'+TT("الكتل الزجاجية","Glass blocks")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=brewExtract(sm.runs,LAB_BREW.SAMPLES[sm.ix0]);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("زوايا محسوبة ","Counted angles ")+NUM(e2.gates.counted)+" / "+NUM(9);
        html+='<button type="button" class="fs99-srow'+(fitted?" on":"")+'" data-smp99="'+i+'"><span class="fs99-snum">'+NUM(i+1)+'</span><span class="grow">'+names[i]+' · <span dir="ltr">650 nm</span></span>'+'<span class="fs99-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp99]").forEach(function(btn){
        btn.onclick=function(){fitSample99(+btn.getAttribute("data-smp99"));};
      });
    }
    if(railStale99){railSigCache99=railSig99;railGatesEl99=gates;railListEl99=list;}
    var badge=document.getElementById("fs99TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length);
  }catch(e){}
}
function openOrbi99(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs99(session){
  curSession99=session;
  var els=brewEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs99-shell")){refreshRail99();return;}
  panel99=null;
  document.body.classList.add("fs99");
  stage.classList.add("fs99-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs99-shell";
  var top=document.createElement("div");top.className="fs99-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs99-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs99-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs99-prog";prog.id="fs99Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs99-main";main.id="fs99Main";
  var railS=document.createElement("aside");railS.className="fs99-rail fs99-rail-stage";
  var card1=document.createElement("div");card1.className="fs99-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs99Gates";gates.className="fs99-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs99-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs99Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs99-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs99-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs99-rail fs99-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs99-tool";bT.id="fs99BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs99-badge";badge.id="fs99TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel99=panel99==="table"?null:"table";applyPanel99();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs99-tool";bG.id="fs99BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel99=panel99==="graph"?null:"graph";applyPanel99();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs99-orbi";orbi.id="fs99OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs99-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi99;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs99-dock";dock.id="fs99Dock";
  var dhead=document.createElement("div");dhead.className="fs99-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs99DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs99-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel99=null;applyPanel99();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs99-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel99=null;applyPanel99();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs99-scrim";scrim.id="fs99Scrim";
  scrim.onclick=function(){panel99=null;applyPanel99();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel99();
  refreshRail99();
  if(railObs99){try{railObs99.disconnect();}catch(e){}railObs99=null;}
  if(els.state&&window.MutationObserver){
    railObs99=new MutationObserver(function(){
      if(railRaf99)return;railRaf99=true;
      requestAnimationFrame(function(){railRaf99=false;refreshRail99();});
    });
    railObs99.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown99(){
  document.body.classList.remove("fs99");
  panel99=null;curSession99=null;railSigCache99=null;railGatesEl99=null;railListEl99=null;
  if(railObs99){try{railObs99.disconnect();}catch(e){}railObs99=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel99){panel99=null;applyPanel99();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs99=applyWorkspace;
    applyWorkspace=function(session){
      if(is99Session(session)){try{applyFs99(session);return;}catch(e){}}
      return prevWs99.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep99=showExpStep;
    showExpStep=function(step){var r=prevStep99.apply(this,arguments);try{if(step!=="lab")teardown99();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr99=showScreen;
    showScreen=function(id){var r=prevScr99.apply(this,arguments);try{if(id!=="scr-exp")teardown99();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns99=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns99.apply(this,arguments);try{teardown99();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs99=openExp;
    openExp=function(n){var r=prevOpenFs99.apply(this,arguments);try{if(+n!==99)teardown99();}catch(e){}return r;};
  }
}catch(e){}
})();
