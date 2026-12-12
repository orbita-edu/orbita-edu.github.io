
"use strict";
/* =====================================================================
   Exp 84 ONLY (Lab System V2, fifth conversion): the fullscreen
   workspace, mirroring the shipped Exp 83, Exp 62, Exp 40 and Exp 86
   shells. Additive and confined to experiment 84: it wraps the
   desktop workspace hook so that, for this bench alone, the stage is
   rebuilt as a fullscreen three-zone workspace: a slim top bar
   (exit, title, counted chip), a stage/gates/samples rail, the bench
   scene centred as large as the viewport allows, a tools rail (table
   and graph panel buttons, instructions, a compact Orbi entry), and
   the bench's own table and graph blocks re-homed as panels: a dock
   beside the bench on desktop, a bottom sheet on mobile. The bench
   engine (LAB_CMB, buildCmbBench, cmb2State, cmbExtract, cmb2Smp,
   cmb2F0, the gates, tolerances, scoring, sample logic, and the
   shared foc primitives focVTrue, FOC2, foc2X, focFmt in the shell)
   is not touched: every node the builder creates is only
   re-parented, never rebuilt, and every reading still lands in the
   same table and graph through the same paint path. The rail names
   only what the bench itself states openly (the three stages, the
   stated nominal focal lengths, the fitted sample and its counted
   runs): no hidden value exists on this bench to leak, and the rail
   never computes or displays a true image position, a sharpness
   value or an extracted result. Stage and sample switching from the
   rail goes through the bench's own scene hit regions (synthetic
   pointer taps on the tray and the stages panel), exactly as a
   learner's tap on the scene itself would. Every other experiment
   keeps the existing workspace exactly as it is, and leaving the lab
   removes the body class that scopes every style above, with no
   residue.
   ===================================================================== */
(function(){
var panel84=null,curSession84=null,railObs84=null,railRaf84=false,railSigCache84=null,railGatesEl84=null,railListEl84=null;
function L84(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L84(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is84Session(s){return !!(s&&s.exp&&s.exp.n===84);}
function cmbEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#cmbScene"),state:st.querySelector("#cmbState"),
    tbl:st.querySelector("#cmbTblPanel"),data:st.querySelector("#cmbData"),
    hint:st.querySelector("#cmbHint"),rec:st.querySelector("#cmbRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel84(){
  var els=cmbEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel84==="table"?"":"none";
  if(els.data)els.data.style.display=panel84==="graph"?"":"none";
  try{if(curSession84&&curSession84.bench)curSession84.bench.tblOpen=(panel84==="table");}catch(e){}
  var dock=document.getElementById("fs84Dock"),main=document.getElementById("fs84Main"),
      scrim=document.getElementById("fs84Scrim"),bT=document.getElementById("fs84BtnTable"),
      bG=document.getElementById("fs84BtnGraph"),title=document.getElementById("fs84DockTitle");
  if(dock)dock.classList.toggle("open",!!panel84);
  if(main)main.classList.toggle("dock-open",!!panel84);
  if(scrim)scrim.classList.toggle("open",!!panel84);
  if(bT){bT.classList.toggle("on",panel84==="table");bT.setAttribute("aria-pressed",panel84==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel84==="graph");bG.setAttribute("aria-pressed",panel84==="graph"?"true":"false");}
  if(title)title.textContent=panel84==="table"?TT("جدول القراءات","Readings table"):panel84==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap84(x,y){
  var svg=document.getElementById("cmb2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:984,button:0}));}catch(e){}
}
var STAGES84=["lens1","lens2","combo"];
function fitStage84(stg){
  var s=curSession84;if(!s||!s.bench)return;
  var ix=STAGES84.indexOf(stg);if(ix<0||s.bench.stage===stg)return;
  svgTap84(626,48+ix*28+13);
}
function fitSample84(ix){
  var s=curSession84;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample. */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap84(120,48+ix*28+13);
}
function stageName84(st){
  return st==="lens1"?TT("العدسة الأولى وحدها","The first lens alone")
    :st==="lens2"?TT("العدسة الثانية وحدها","The second lens alone")
    :TT("التركيبة متلاصقة","The combination in contact");
}
function refreshRail84(){
  var s=curSession84;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof cmbExtract!=="function"||typeof cmb2Smp!=="function"||typeof cmb2F0!=="function"||typeof cmb2State!=="function")return;
    var smp=cmb2Smp(b);
    var ex1=cmbExtract(b.runs1,b.f1,"lens1"),ex2=cmbExtract(smp.runs,smp.f,"lens2"),exC=cmbExtract(smp.runs,cmb2F0(b,smp),"combo");
    var exCur=b.stage==="lens1"?ex1:b.stage==="lens2"?ex2:exC,g=exCur.gates;
    var st=cmb2State(b);
    var doneN=b.samples.filter(function(sm){return cmbExtract(sm.runs,sm.f,"lens2").ok&&cmbExtract(sm.runs,cmb2F0(b,sm),"combo").ok;}).length;
    var prog=document.getElementById("fs84Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted runs ")+NUM(g.counted)+" / "+NUM(6);
    /* Perf pass, as on the fs83 rail: the gates card and the
       stage/sample lists are rebuilt only when their inputs actually
       changed (mounted stage or sample, language, or any recorded
       run). A drag move changes none of them, so drag frames leave
       both panels untouched. */
    var sigRun84=function(r){return r.el+"|"+r.u+"|"+r.v+"|"+(r.counted?1:0)+"|"+(r.cause||"");};
    var railSig84=(typeof LANG!=="undefined"?LANG:"")+"|"+b.stage+"|"+b.ix+"|"+b.f1+"|"+(s.finished?1:0)
      +"|"+b.runs1.map(sigRun84).join(",")
      +"|"+b.samples.map(function(sm){return sm.f+":"+sm.runs.map(sigRun84).join(",");}).join(";");
    var gates=document.getElementById("fs84Gates");
    var list=document.getElementById("fs84Samples");
    var railStale84=railSig84!==railSigCache84||gates!==railGatesEl84||list!==railListEl84;
    if(gates&&railStale84){
      var rows=[
        [TT("قياسات محسوبة ","Counted runs ")+NUM(g.counted)+" / "+NUM(6),g.counted>=6],
        [TT("أبعاد جسم مختلفة ","Distinct object distances ")+NUM(g.distinct)+" / "+NUM(6),g.distinct>=6],
        [TT("الانتشار: أكبر بعد 1.6 مرة أصغرها على الأقل","Spread: the largest distance at least 1.6 times the smallest"),!!g.spread],
        [TT("قياس قريب: بعد لا يتجاوز ضعف البعد البؤري","A near run: a distance not exceeding twice the focal length"),!!g.anchor]
      ];
      if(b.stage==="combo")rows.push([TT("العدستان ملتصقتان تمامًا (الفجوة صفر)","The two lenses pressed fully together (gap zero)"),st.gap<=0]);
      rows.push([TT("عينات مكتملة بمرحلتيها ","Samples complete in both stages ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة مع العدسة الأولى)"," (any one, with the first lens, is enough)"),doneN>=1&&ex1.ok]);
      gates.innerHTML=rows.map(function(r){return '<div class="fs84-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale84){
      var html='<div class="fs84-sgrp">'+TT("المراحل","Stages")+"</div>";
      STAGES84.forEach(function(stg,i){
        var ex=stg==="lens1"?ex1:stg==="lens2"?ex2:exC;
        var nom=stg==="lens1"?"f = "+b.f1+" cm":stg==="lens2"?"f = "+smp.f+" cm":"F = "+cmbFs(cmb2F0(b,smp))+" cm";
        var mounted=b.stage===stg;
        var stat=mounted?TT("مركّبة الآن","Mounted now"):ex.ok?TT("مكتملة","Complete"):TT("محسوبة ","Counted ")+NUM(ex.gates.counted)+" / "+NUM(6);
        html+='<button type="button" class="fs84-srow'+(mounted?" on":"")+'" data-stage84="'+stg+'"><span class="fs84-snum">'+NUM(i+1)+'</span><span class="grow">'+stageName84(stg)+'<br><span dir="ltr">'+nom+'</span></span><span class="fs84-sstat">'+stat+"</span></button>";
      });
      html+='<div class="fs84-sgrp">'+TT("عينات العدسة الثانية","Second lens samples")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=cmbExtract(sm.runs,sm.f,"lens2"),eC=cmbExtract(sm.runs,cmb2F0(b,sm),"combo");
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):(e2.ok&&eC.ok)?TT("مكتملة","Complete")
          :TT("ثانية ","Second ")+NUM(e2.gates.counted)+" / "+NUM(6)+TT(" · تركيبة "," · combination ")+NUM(eC.gates.counted)+" / "+NUM(6);
        html+='<button type="button" class="fs84-srow'+(fitted?" on":"")+'" data-smp84="'+i+'"><span class="fs84-snum">'+NUM(i+1)+'</span><span class="grow" dir="ltr">f = '+sm.f+' cm</span><span class="fs84-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-stage84]").forEach(function(btn){
        btn.onclick=function(){fitStage84(btn.getAttribute("data-stage84"));};
      });
      list.querySelectorAll("[data-smp84]").forEach(function(btn){
        btn.onclick=function(){fitSample84(+btn.getAttribute("data-smp84"));};
      });
    }
    if(railStale84){railSigCache84=railSig84;railGatesEl84=gates;railListEl84=list;}
    var badge=document.getElementById("fs84TblCount");
    if(badge)badge.textContent=NUM(b.stage==="lens1"?b.runs1.length:smp.runs.filter(function(r){return r.el===b.stage;}).length);
  }catch(e){}
}
function openOrbi84(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:985,button:0}));}catch(e){}
  });
}
function applyFs84(session){
  curSession84=session;
  var els=cmbEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs84-shell")){refreshRail84();return;}
  panel84=null;
  document.body.classList.add("fs84");
  stage.classList.add("fs84-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs84-shell";
  var top=document.createElement("div");top.className="fs84-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs84-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs84-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs84-prog";prog.id="fs84Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs84-main";main.id="fs84Main";
  var railS=document.createElement("aside");railS.className="fs84-rail fs84-rail-stage";
  var card1=document.createElement("div");card1.className="fs84-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs84Gates";gates.className="fs84-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs84-card";
  var h2=document.createElement("h3");h2.textContent=TT("المراحل والعينات","Stages and samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs84Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs84-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs84-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs84-rail fs84-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs84-tool";bT.id="fs84BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs84-badge";badge.id="fs84TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel84=panel84==="table"?null:"table";applyPanel84();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs84-tool";bG.id="fs84BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel84=panel84==="graph"?null:"graph";applyPanel84();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs84-orbi";orbi.id="fs84OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs84-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi84;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs84-dock";dock.id="fs84Dock";
  var dhead=document.createElement("div");dhead.className="fs84-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs84DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs84-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel84=null;applyPanel84();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs84-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel84=null;applyPanel84();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs84-scrim";scrim.id="fs84Scrim";
  scrim.onclick=function(){panel84=null;applyPanel84();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel84();
  refreshRail84();
  if(railObs84){try{railObs84.disconnect();}catch(e){}railObs84=null;}
  if(els.state&&window.MutationObserver){
    railObs84=new MutationObserver(function(){
      if(railRaf84)return;railRaf84=true;
      requestAnimationFrame(function(){railRaf84=false;refreshRail84();});
    });
    railObs84.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown84(){
  document.body.classList.remove("fs84");
  panel84=null;curSession84=null;railSigCache84=null;railGatesEl84=null;railListEl84=null;
  if(railObs84){try{railObs84.disconnect();}catch(e){}railObs84=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel84){panel84=null;applyPanel84();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs84=applyWorkspace;
    applyWorkspace=function(session){
      if(is84Session(session)){try{applyFs84(session);return;}catch(e){}}
      return prevWs84.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep84=showExpStep;
    showExpStep=function(step){var r=prevStep84.apply(this,arguments);try{if(step!=="lab")teardown84();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr84=showScreen;
    showScreen=function(id){var r=prevScr84.apply(this,arguments);try{if(id!=="scr-exp")teardown84();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns84=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns84.apply(this,arguments);try{teardown84();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs84=openExp;
    openExp=function(n){var r=prevOpenFs84.apply(this,arguments);try{if(+n!==84)teardown84();}catch(e){}return r;};
  }
}catch(e){}
})();
