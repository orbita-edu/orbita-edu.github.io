
"use strict";
/* =====================================================================
   Exp 93 ONLY (Lab System V2, optics expansion): the
   immersive workspace shell over the Fabry-Perot bench,
   mirroring the Exp 92 and 94 shells. Additive and confined
   to experiment 93: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (LAB_FPR, buildFprBench, fprExtract, fpr2Smp, the gates,
   tolerances and scoring) is not touched.
   ===================================================================== */
(function(){
var panel93=null,curSession93=null,railObs93=null,railRaf93=false,railSigCache93=null,railGatesEl93=null,railListEl93=null;
function L93(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L93(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is93Session(s){return !!(s&&s.exp&&s.exp.n===93);}
function fprEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#fprScene"),state:st.querySelector("#fprState"),
    tbl:st.querySelector("#fprTblPanel"),data:st.querySelector("#fprData"),
    hint:st.querySelector("#fprHint"),rec:st.querySelector("#fprRec"),
    tally:st.querySelector("#fprCtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel93(){
  var els=fprEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel93==="table"?"":"none";
  if(els.data)els.data.style.display=panel93==="graph"?"":"none";
  try{if(curSession93&&curSession93.bench)curSession93.bench.tblOpen=(panel93==="table");}catch(e){}
  var dock=document.getElementById("fs93Dock"),main=document.getElementById("fs93Main"),
      scrim=document.getElementById("fs93Scrim"),bT=document.getElementById("fs93BtnTable"),
      bG=document.getElementById("fs93BtnGraph"),title=document.getElementById("fs93DockTitle");
  if(dock)dock.classList.toggle("open",!!panel93);
  if(main)main.classList.toggle("dock-open",!!panel93);
  if(scrim)scrim.classList.toggle("open",!!panel93);
  if(bT){bT.classList.toggle("on",panel93==="table");bT.setAttribute("aria-pressed",panel93==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel93==="graph");bG.setAttribute("aria-pressed",panel93==="graph"?"true":"false");}
  if(title)title.textContent=panel93==="table"?TT("جدول القراءات","Readings table"):panel93==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap93(x,y){
  var svg=document.getElementById("fpr2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:992,button:0}));}catch(e){}
}
function fitSample93(ix){
  var s=curSession93;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample
     (Optics Realism Batch 4: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap93(170,59+ix*29);
}
function refreshRail93(){
  var s=curSession93;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof fprExtract!=="function"||typeof fpr2Smp!=="function")return;
    var smp=fpr2Smp(b);
    var ex=fprExtract(smp.runs,LAB_FPR.SAMPLES[smp.ix0]);
    var counted=ex.gates.counted,scans=ex.gates.scans;
    var doneN=b.samples.filter(function(sm){return fprExtract(sm.runs,LAB_FPR.SAMPLES[sm.ix0]).ok;}).length;
    var prog=document.getElementById("fs93Prog");
    if(prog)prog.textContent=TT("حلقات محسوبة ","Counted rings ")+NUM(counted)+" / "+NUM(5)+TT(" · عينات مكتملة "," · samples complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig93=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)
      +"|"+(smp.stage||"rings")+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.runs.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
    var gates=document.getElementById("fs93Gates");
    var list=document.getElementById("fs93Samples");
    var railStale93=railSig93!==railSigCache93||gates!==railGatesEl93||list!==railListEl93;
    if(gates&&railStale93){
      var rows=[
        [TT("حلقات على الشاشة: طاقة المصباح تعمل","Rings on the screen: the lamp power is on"),!!b.power],
        [TT("حلقات محسوبة بهذا الإيتالون ","Counted rings with this etalon ")+NUM(counted)+" / "+NUM(5),counted>=5],
        [TT("قياسات مسح محسوبة ","Counted scan rows ")+NUM(scans)+" / "+NUM(1),scans>=1],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs93-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale93){
      var names=(typeof LANG!=="undefined"&&LANG==="en")?["Etalon A","Etalon B","Etalon C"]:["إيتالون أ","إيتالون ب","إيتالون ج"];
      var html='<div class="fs93-sgrp">'+TT("الإيتالونات","Etalons")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=fprExtract(sm.runs,LAB_FPR.SAMPLES[sm.ix0]);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("حلقات محسوبة ","Counted rings ")+NUM(e2.gates.counted)+" / "+NUM(5);
        html+='<button type="button" class="fs93-srow'+(fitted?" on":"")+'" data-smp93="'+i+'"><span class="fs93-snum">'+NUM(i+1)+'</span><span class="grow">'+names[i]+' · <span dir="ltr">632.8 nm</span></span>'+'<span class="fs93-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp93]").forEach(function(btn){
        btn.onclick=function(){fitSample93(+btn.getAttribute("data-smp93"));};
      });
    }
    if(railStale93){railSigCache93=railSig93;railGatesEl93=gates;railListEl93=list;}
    var badge=document.getElementById("fs93TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length);
  }catch(e){}
}
function openOrbi93(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs93(session){
  curSession93=session;
  var els=fprEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs93-shell")){refreshRail93();return;}
  panel93=null;
  document.body.classList.add("fs93");
  stage.classList.add("fs93-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs93-shell";
  var top=document.createElement("div");top.className="fs93-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs93-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs93-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs93-prog";prog.id="fs93Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs93-main";main.id="fs93Main";
  var railS=document.createElement("aside");railS.className="fs93-rail fs93-rail-stage";
  var card1=document.createElement("div");card1.className="fs93-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs93Gates";gates.className="fs93-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs93-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs93Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs93-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs93-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs93-rail fs93-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs93-tool";bT.id="fs93BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs93-badge";badge.id="fs93TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel93=panel93==="table"?null:"table";applyPanel93();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs93-tool";bG.id="fs93BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel93=panel93==="graph"?null:"graph";applyPanel93();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs93-orbi";orbi.id="fs93OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs93-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi93;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs93-dock";dock.id="fs93Dock";
  var dhead=document.createElement("div");dhead.className="fs93-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs93DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs93-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel93=null;applyPanel93();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs93-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel93=null;applyPanel93();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs93-scrim";scrim.id="fs93Scrim";
  scrim.onclick=function(){panel93=null;applyPanel93();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel93();
  refreshRail93();
  if(railObs93){try{railObs93.disconnect();}catch(e){}railObs93=null;}
  if(els.state&&window.MutationObserver){
    railObs93=new MutationObserver(function(){
      if(railRaf93)return;railRaf93=true;
      requestAnimationFrame(function(){railRaf93=false;refreshRail93();});
    });
    railObs93.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown93(){
  document.body.classList.remove("fs93");
  panel93=null;curSession93=null;railSigCache93=null;railGatesEl93=null;railListEl93=null;
  if(railObs93){try{railObs93.disconnect();}catch(e){}railObs93=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel93){panel93=null;applyPanel93();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs93=applyWorkspace;
    applyWorkspace=function(session){
      if(is93Session(session)){try{applyFs93(session);return;}catch(e){}}
      return prevWs93.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep93=showExpStep;
    showExpStep=function(step){var r=prevStep93.apply(this,arguments);try{if(step!=="lab")teardown93();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr93=showScreen;
    showScreen=function(id){var r=prevScr93.apply(this,arguments);try{if(id!=="scr-exp")teardown93();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns93=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns93.apply(this,arguments);try{teardown93();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs93=openExp;
    openExp=function(n){var r=prevOpenFs93.apply(this,arguments);try{if(+n!==93)teardown93();}catch(e){}return r;};
  }
}catch(e){}
})();
