
"use strict";
/* =====================================================================
   Exp 46 ONLY (Lab System V2, eleventh conversion): the fullscreen
   workspace, mirroring the shipped Exp 83, Exp 62, Exp 40, Exp 86,
   Exp 84, Exp 85, Exp 31, Exp 32, Exp 45 and Exp 88 shells. Additive
   and confined to experiment 46: it wraps the desktop workspace
   hook so that, for this bench alone, the stage is rebuilt as a
   fullscreen three-zone workspace: a slim top bar (exit, title,
   counted chip), a stage/gates/samples rail, the bench scene
   centred as large as the viewport allows, a tools rail (table and
   graph panel buttons, instructions, a compact Orbi entry), and
   the bench's own table and graph blocks re-homed as panels: a
   dock beside the bench on desktop, a bottom sheet on mobile. The
   bench engine (LAB_SPEC, buildSpecBench, spec2Extract, spec2Smp,
   the gates, tolerances, scoring and sample logic) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same table and
   graph through the same paint path. The rail names only what the
   bench itself states openly (the fitted cartridge by its tray
   label, the bench switch and warm-up states, and the count of
   the learner's own recorded angles): the spacing and line density
   of every cartridge and the wavelengths of the two unknown lines
   are the unknowns of this experiment, so the rail never names,
   computes or displays any spacing, density or unknown wavelength.
   Sample switching from the rail goes through the bench's own
   scene hit region (a synthetic pointer tap on the cartridges
   tray), exactly as a learner's tap on the scene itself would.
   Every other experiment keeps the existing workspace exactly as
   it is, and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel46=null,curSession46=null,railObs46=null,railRaf46=false,railSigCache46=null,railGatesEl46=null,railListEl46=null;
function L46(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L46(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is46Session(s){return !!(s&&s.exp&&s.exp.n===46);}
function specEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#specScene"),state:st.querySelector("#specState"),
    tbl:st.querySelector("#specTblPanel"),data:st.querySelector("#specData"),
    hint:st.querySelector("#specHint"),rec:st.querySelector("#specRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function recCount46(sm){return ["R1","R2","UA1","UA2","UB1","UB2"].filter(function(k){return sm.rec[k]&&sm.rec[k].counted;}).length;}
function applyPanel46(){
  var els=specEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel46==="table"?"":"none";
  if(els.data)els.data.style.display=panel46==="graph"?"":"none";
  try{if(curSession46&&curSession46.bench)curSession46.bench.tblOpen=(panel46==="table");}catch(e){}
  var dock=document.getElementById("fs46Dock"),main=document.getElementById("fs46Main"),
      scrim=document.getElementById("fs46Scrim"),bT=document.getElementById("fs46BtnTable"),
      bG=document.getElementById("fs46BtnGraph"),title=document.getElementById("fs46DockTitle");
  if(dock)dock.classList.toggle("open",!!panel46);
  if(main)main.classList.toggle("dock-open",!!panel46);
  if(scrim)scrim.classList.toggle("open",!!panel46);
  if(bT){bT.classList.toggle("on",panel46==="table");bT.setAttribute("aria-pressed",panel46==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel46==="graph");bG.setAttribute("aria-pressed",panel46==="graph"?"true":"false");}
  if(title)title.textContent=panel46==="table"?TT("جدول القراءات","Readings table"):panel46==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap46(x,y){
  var svg=document.getElementById("spec2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:946,button:0}));}catch(e){}
}
function fitSample46(ix){
  var s=curSession46;if(!s||!s.bench)return;
  /* Optics Realism Batch 6: the in-scene sample tray is
     retired; the dock switches through the bench's own
     fit handler, published on the session. The synthetic
     tap remains only as a fallback for an older module. */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap46(170,59+ix*29);
}
function refreshRail46(){
  var s=curSession46;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof spec2Extract!=="function")return;
    var smp=b.samples[b.ix||0];
    var ex=spec2Extract(b,smp);
    var cnt=recCount46(smp);
    var doneN=b.samples.filter(function(sm){return spec2Extract(b,sm).ok;}).length;
    var prog=document.getElementById("fs46Prog");
    if(prog)prog.textContent=TT("زوايا مسجلة ","Recorded angles ")+NUM(cnt)+" / "+NUM(4)+TT(" · خراطيش مكتملة "," · completed cartridges ")+NUM(doneN)+" / "+NUM(4);
    /* Perf pass, as on the fs83 and fs84 rails: the gates card and
       the samples list are rebuilt only when their inputs actually
       changed (fitted sample, language, switch and warm-up states,
       finished flag, or the recorded angles of every sample). A
       drag move of the telescope changes none of them, so drag
       frames leave both panels untouched. */
    var railSig46=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(b.power?1:0)+(b.warm?1:0)
      +"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return ["R1","R2","UA1","UA2","UB1","UB2"].map(function(k){return sm.rec[k]==null?"-":sm.rec[k].ang+(sm.rec[k].counted?"":"x");}).join(",");}).join(";");
    var gates=document.getElementById("fs46Gates");
    var list=document.getElementById("fs46Samples");
    var railStale46=railSig46!==railSigCache46||gates!==railGatesEl46||list!==railListEl46;
    if(gates&&railStale46){
      var rows=[
        [TT("مصدر الجهد العالي يعمل: المصباح مضيء","The high-voltage supply is on: the lamp is lit"),!!b.power],
        [TT("التفريغ مستقر: انتهى الإحماء وثبتت الخطوط","The discharge is settled: the warm-up is over and the lines are steady"),!!(b.power&&!b.warm)],
        [TT("زوايا محسوبة لهذه الخرطوشة ","Counted angles of this cartridge ")+NUM(cnt)+" / "+NUM(6),cnt>=6],
        [TT("الاستخراج مفتوح من زواياك","The extraction is open from your angles"),ex.ok],
        [TT("خراطيش مكتملة ","Completed cartridges ")+NUM(doneN)+" / "+NUM(4)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs46-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale46){
      var html='<div class="fs46-sgrp">'+TT("خراطيش المحززات","Grating cartridges")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=spec2Extract(b,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete")
          :TT("زوايا محسوبة ","Counted angles ")+NUM(recCount46(sm))+" / "+NUM(6);
        html+='<button type="button" class="fs46-srow'+(fitted?" on":"")+'" data-smp46="'+i+'"><span class="fs46-snum">'+NUM(i+1)+'</span><span class="grow">'+TT("خرطوشة المحزز ","Grating cartridge ")+"G"+(i+1)+'</span><span class="fs46-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp46]").forEach(function(btn){
        btn.onclick=function(){fitSample46(+btn.getAttribute("data-smp46"));};
      });
    }
    if(railStale46){railSigCache46=railSig46;railGatesEl46=gates;railListEl46=list;}
    var badge=document.getElementById("fs46TblCount");
    if(badge)badge.textContent=NUM(cnt);
  }catch(e){}
}
function openOrbi46(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:947,button:0}));}catch(e){}
  });
}
function applyFs46(session){
  curSession46=session;
  var els=specEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs46-shell")){refreshRail46();return;}
  panel46=null;
  document.body.classList.add("fs46");
  stage.classList.add("fs46-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs46-shell";
  var top=document.createElement("div");top.className="fs46-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs46-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs46-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs46-prog";prog.id="fs46Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs46-main";main.id="fs46Main";
  var railS=document.createElement("aside");railS.className="fs46-rail fs46-rail-stage";
  var card1=document.createElement("div");card1.className="fs46-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs46Gates";gates.className="fs46-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs46-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs46Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs46-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs46-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs46-rail fs46-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs46-tool";bT.id="fs46BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs46-badge";badge.id="fs46TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel46=panel46==="table"?null:"table";applyPanel46();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs46-tool";bG.id="fs46BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel46=panel46==="graph"?null:"graph";applyPanel46();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs46-orbi";orbi.id="fs46OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs46-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi46;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs46-dock";dock.id="fs46Dock";
  var dhead=document.createElement("div");dhead.className="fs46-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs46DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs46-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel46=null;applyPanel46();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs46-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel46=null;applyPanel46();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs46-scrim";scrim.id="fs46Scrim";
  scrim.onclick=function(){panel46=null;applyPanel46();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel46();
  refreshRail46();
  if(railObs46){try{railObs46.disconnect();}catch(e){}railObs46=null;}
  if(els.state&&window.MutationObserver){
    railObs46=new MutationObserver(function(){
      if(railRaf46)return;railRaf46=true;
      requestAnimationFrame(function(){railRaf46=false;refreshRail46();});
    });
    railObs46.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown46(){
  document.body.classList.remove("fs46");
  panel46=null;curSession46=null;railSigCache46=null;railGatesEl46=null;railListEl46=null;
  if(railObs46){try{railObs46.disconnect();}catch(e){}railObs46=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel46){panel46=null;applyPanel46();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs46=applyWorkspace;
    applyWorkspace=function(session){
      if(is46Session(session)){try{applyFs46(session);return;}catch(e){}}
      return prevWs46.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep46=showExpStep;
    showExpStep=function(step){var r=prevStep46.apply(this,arguments);try{if(step!=="lab")teardown46();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr46=showScreen;
    showScreen=function(id){var r=prevScr46.apply(this,arguments);try{if(id!=="scr-exp")teardown46();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns46=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns46.apply(this,arguments);try{teardown46();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs46=openExp;
    openExp=function(n){var r=prevOpenFs46.apply(this,arguments);try{if(+n!==46)teardown46();}catch(e){}return r;};
  }
}catch(e){}
})();
