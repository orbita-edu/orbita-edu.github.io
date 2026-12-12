
"use strict";
/* =====================================================================
   Exp 86 ONLY (Lab System V2, fourth conversion): the fullscreen
   workspace, mirroring the shipped Exp 62 and Exp 40 shells. Additive
   and confined to experiment 86: it wraps the desktop workspace hook
   so that, for this bench alone, the stage is rebuilt as a fullscreen
   three-zone workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/samples rail, the bench scene centred as large as the
   viewport allows, a tools rail (table and graph panel buttons,
   instructions, a compact Orbi entry), and the bench's own table and
   graph blocks re-homed as panels: a dock beside the bench on
   desktop, a bottom sheet on mobile. The bench engine (LAB_RIDX,
   buildRidxBench, ridxState, ridxExtract, the gates, tolerances,
   scoring, sample logic) is not touched: every node the builder
   creates is only re-parented, never rebuilt, and every reading still
   lands in the same table and graph through the same paint path. The
   rail never names a liquid's accepted refractive index: it stays
   hidden until the learner's own extraction reveals the fitted slope
   from their own readings, exactly as on the bench itself. Every
   other experiment keeps the existing workspace exactly as it is,
   and leaving the lab removes the body class that scopes every style
   above, with no residue.
   ===================================================================== */
(function(){
var panel86=null,curSession86=null,railObs86=null,railRaf86=false,railSigCache86=null,railGatesEl86=null,railListEl86=null;
function L86(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L86(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is86Session(s){return !!(s&&s.exp&&s.exp.n===86);}
function ridxEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#ridxScene"),state:st.querySelector("#ridxState"),
    tbl:st.querySelector("#ridxTblPanel"),data:st.querySelector("#ridxData"),
    hint:st.querySelector("#ridxHint"),rec:st.querySelector("#ridxRec"),
    snote:st.querySelector("#ridxSNote"),refocus:st.querySelector("#ridxRefocusRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel86(){
  var els=ridxEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel86==="table"?"":"none";
  if(els.data)els.data.style.display=panel86==="graph"?"":"none";
  try{if(curSession86&&curSession86.bench)curSession86.bench.tblOpen=(panel86==="table");}catch(e){}
  var dock=document.getElementById("fs86Dock"),main=document.getElementById("fs86Main"),
      scrim=document.getElementById("fs86Scrim"),bT=document.getElementById("fs86BtnTable"),
      bG=document.getElementById("fs86BtnGraph"),title=document.getElementById("fs86DockTitle");
  if(dock)dock.classList.toggle("open",!!panel86);
  if(main)main.classList.toggle("dock-open",!!panel86);
  if(scrim)scrim.classList.toggle("open",!!panel86);
  if(bT){bT.classList.toggle("on",panel86==="table");bT.setAttribute("aria-pressed",panel86==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel86==="graph");bG.setAttribute("aria-pressed",panel86==="graph"?"true":"false");}
  if(title)title.textContent=panel86==="table"?TT("جدول القراءات","Readings table"):panel86==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap86(x,y){
  var svg=document.getElementById("ridx2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:986,button:0}));}catch(e){}
}
function fitSmp86(ix){
  var s=curSession86;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample. */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap86(174,62+ix*28);
}
function smpSig86(sm){
  return (sm.bRec==null?"-":sm.bRec)+"|"+sm.runs.length+"|"+sm.runs.filter(function(r){return r.counted;}).length;
}
function refreshRail86(){
  var s=curSession86;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof ridxExtract!=="function"||typeof LAB_RIDX==="undefined")return;
    var sm=b.samples[b.ix||0];if(!sm)return;
    var ex=ridxExtract(sm.runs,LAB_RIDX.LIQ[sm.liq].n);
    var doneN=b.samples.filter(function(s2){return ridxExtract(s2.runs,LAB_RIDX.LIQ[s2.liq].n).ok;}).length;
    var prog=document.getElementById("fs86Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted runs ")+NUM(ex.gates.counted)+" / "+NUM(LAB_RIDX.RUNS);
    var railSig86=(typeof LANG!=="undefined"?LANG:"")+"|"+(b.ix||0)+"|"+(s.finished?1:0)+"|"+b.samples.map(smpSig86).join(";");
    var gates=document.getElementById("fs86Gates");
    var list=document.getElementById("fs86Samples");
    var railStale86=railSig86!==railSigCache86||gates!==railGatesEl86||list!==railListEl86;
    if(gates&&railStale86){
      var rows=[
        [TT("قراءة القاع B مسجلة لهذه العينة","The bottom reading B is recorded for this sample"),sm.bRec!=null],
        [TT("قياسات محسوبة ","Counted runs ")+NUM(ex.gates.counted)+" / "+NUM(LAB_RIDX.RUNS)+TT(" عند أعماق مختلفة "," at distinct depths ")+NUM(ex.gates.distinct)+" / "+NUM(LAB_RIDX.RUNS),ex.gates.counted>=LAB_RIDX.RUNS&&ex.gates.distinct>=LAB_RIDX.RUNS],
        [TT("استخراج هذه العينة مفتوح","This sample's extraction is open"),!!ex.ok],
        [TT("عينات مكتملة ","Completed samples ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحدة)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs86-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale86){
      var html="";
      b.samples.forEach(function(s2,i){
        var e2=ridxExtract(s2.runs,LAB_RIDX.LIQ[s2.liq].n);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete"):e2.gates.counted>0?TT("محسوبة ","Counted ")+NUM(e2.gates.counted)+" / "+NUM(LAB_RIDX.RUNS):s2.bRec!=null?TT("بدأت: B مسجلة","Started: B recorded"):TT("لم تبدأ","Not started");
        html+='<button type="button" class="fs86-srow'+(fitted?" on":"")+'" data-ix="'+i+'"><span class="fs86-snum">'+NUM(i+1)+'</span><span class="grow">'+TT(LAB_RIDX.LIQ[s2.liq].ar,LAB_RIDX.LIQ[s2.liq].en)+'</span><span class="fs86-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll(".fs86-srow").forEach(function(btn){
        btn.onclick=function(){fitSmp86(+btn.getAttribute("data-ix"));};
      });
    }
    if(railStale86){railSigCache86=railSig86;railGatesEl86=gates;railListEl86=list;}
    var badge=document.getElementById("fs86TblCount");
    if(badge)badge.textContent=NUM(sm.runs.length);
  }catch(e){}
}
function openOrbi86(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:987,button:0}));}catch(e){}
  });
}
function applyFs86(session){
  curSession86=session;
  var els=ridxEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs86-shell")){refreshRail86();return;}
  panel86=null;
  document.body.classList.add("fs86");
  stage.classList.add("fs86-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs86-shell";
  var top=document.createElement("div");top.className="fs86-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs86-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs86-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs86-prog";prog.id="fs86Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs86-main";main.id="fs86Main";
  var railS=document.createElement("aside");railS.className="fs86-rail fs86-rail-stage";
  var card1=document.createElement("div");card1.className="fs86-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs86Gates";gates.className="fs86-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs86-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات السوائل","Liquid samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs86Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs86-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs86-recrow");centre.appendChild(recRow);}
  if(els.snote)centre.appendChild(els.snote);
  if(els.refocus)centre.appendChild(els.refocus);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs86-rail fs86-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs86-tool";bT.id="fs86BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs86-badge";badge.id="fs86TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel86=panel86==="table"?null:"table";applyPanel86();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs86-tool";bG.id="fs86BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel86=panel86==="graph"?null:"graph";applyPanel86();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs86-orbi";orbi.id="fs86OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs86-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi86;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs86-dock";dock.id="fs86Dock";
  var dhead=document.createElement("div");dhead.className="fs86-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs86DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs86-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel86=null;applyPanel86();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs86-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel86=null;applyPanel86();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs86-scrim";scrim.id="fs86Scrim";
  scrim.onclick=function(){panel86=null;applyPanel86();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel86();
  refreshRail86();
  if(railObs86){try{railObs86.disconnect();}catch(e){}railObs86=null;}
  if(els.state&&window.MutationObserver){
    railObs86=new MutationObserver(function(){
      if(railRaf86)return;railRaf86=true;
      requestAnimationFrame(function(){railRaf86=false;refreshRail86();});
    });
    railObs86.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown86(){
  document.body.classList.remove("fs86");
  panel86=null;curSession86=null;railSigCache86=null;railGatesEl86=null;railListEl86=null;
  if(railObs86){try{railObs86.disconnect();}catch(e){}railObs86=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel86){panel86=null;applyPanel86();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs86=applyWorkspace;
    applyWorkspace=function(session){
      if(is86Session(session)){try{applyFs86(session);return;}catch(e){}}
      return prevWs86.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep86=showExpStep;
    showExpStep=function(step){var r=prevStep86.apply(this,arguments);try{if(step!=="lab")teardown86();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr86=showScreen;
    showScreen=function(id){var r=prevScr86.apply(this,arguments);try{if(id!=="scr-exp")teardown86();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns86=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns86.apply(this,arguments);try{teardown86();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs86=openExp;
    openExp=function(n){var r=prevOpenFs86.apply(this,arguments);try{if(+n!==86)teardown86();}catch(e){}return r;};
  }
}catch(e){}
})();
