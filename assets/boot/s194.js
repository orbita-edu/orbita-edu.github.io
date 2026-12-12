
"use strict";
/* =====================================================================
   Exp 40 ONLY (Lab System V2, third conversion): the fullscreen
   workspace, mirroring the shipped Exp 62 shell. Additive and
   confined to experiment 40: it wraps the desktop workspace hook so
   that, for this bench alone, the stage is rebuilt as a fullscreen
   three-zone workspace: a slim top bar (exit, title, counted chip),
   a stage/gates/configurations rail, the bench scene centred as
   large as the viewport allows, a tools rail (table and graph panel
   buttons, instructions, a compact Orbi entry), and the bench's own
   table and graph blocks re-homed as panels: a dock beside the
   bench on desktop, a bottom sheet on mobile. The bench engine
   (LAB_PZ, buildPl40Bench, pl40Extract, polI, polTrans, the gates,
   tolerances, scoring, configuration logic) is not touched: every
   node the builder creates is only re-parented, never rebuilt, and
   every reading still lands in the same table and graph through the
   same paint path. The rail never names a configuration's zero
   degree intensity I0: it stays unstated until the learner's own
   extraction reveals the fitted slope from their own readings,
   exactly as on the bench itself. Every other experiment keeps the
   existing workspace exactly as it is, and leaving the lab removes
   the body class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel40=null,curSession40=null,railObs40=null,railRaf40=false,railSigCache40=null,railGatesEl40=null,railListEl40=null;
var CFG_NAMES=["A","B","C"];
function L40(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L40(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is40Session(s){return !!(s&&s.exp&&s.exp.n===40);}
function mzEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#mzScene"),state:st.querySelector("#mzState"),
    tbl:st.querySelector("#mzTblPanel"),data:st.querySelector("#mzData"),
    hint:st.querySelector("#mzHint"),rec:st.querySelector("#mzRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel40(){
  var els=mzEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel40==="table"?"":"none";
  if(els.data)els.data.style.display=panel40==="graph"?"":"none";
  try{if(curSession40&&curSession40.bench)curSession40.bench.tblOpen=(panel40==="table");}catch(e){}
  var dock=document.getElementById("fs40Dock"),main=document.getElementById("fs40Main"),
      scrim=document.getElementById("fs40Scrim"),bT=document.getElementById("fs40BtnTable"),
      bG=document.getElementById("fs40BtnGraph"),title=document.getElementById("fs40DockTitle");
  if(dock)dock.classList.toggle("open",!!panel40);
  if(main)main.classList.toggle("dock-open",!!panel40);
  if(scrim)scrim.classList.toggle("open",!!panel40);
  if(bT){bT.classList.toggle("on",panel40==="table");bT.setAttribute("aria-pressed",panel40==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel40==="graph");bG.setAttribute("aria-pressed",panel40==="graph"?"true":"false");}
  if(title)title.textContent=panel40==="table"?TT("جدول القراءات","Readings table"):panel40==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap40(x,y){
  var svg=document.getElementById("mz2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/640);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-640*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:940,button:0}));}catch(e){}
}
function fitCfg40(ix){
  var s=curSession40;if(!s||!s.bench)return;
  /* Dock-only configuration switching through the bench's
     fitCfg (Optics Realism Batch 5: no tray, tasks panel or
     verdict pads inside the scene). */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.ix||0)!==ix)svgTap40(160,40+ix*26+12);
}
function cfgSig40(cc){
  return cc.rows.map(function(r){return r.th+":"+r.I;}).join(",")+"#"
    +[0,45,90].map(function(g){return cc.verdicts[g]?cc.verdicts[g].v:"-";}).join(",");
}
function refreshRail40(){
  var s=curSession40;if(!s||!s.bench||!Array.isArray(s.bench.cfgs))return;
  var b=s.bench;
  try{
    if(typeof pl40Extract!=="function"||typeof pl40Cfg!=="function")return;
    var cfg=pl40Cfg(b),ex=pl40Extract(cfg);
    var prog=document.getElementById("fs40Prog");
    if(prog)prog.textContent=TT("قراءات محسوبة ","Counted readings ")+NUM(cfg.rows.length+ex.nV)+" / "+NUM(10);
    var railSig40=(typeof LANG!=="undefined"?LANG:"")+"|"+(b.ix||0)+"|"+(s.finished?1:0)+"|"+b.cfgs.map(cfgSig40).join(";");
    var gates=document.getElementById("fs40Gates");
    var list=document.getElementById("fs40Samples");
    var railStale40=railSig40!==railSigCache40||gates!==railGatesEl40||list!==railListEl40;
    if(gates&&railStale40){
      var rows=[
        [TT("المصباح يعمل","The lamp is on"),!!b.power],
        [TT("زوايا المرحلة 1 المسجلة ","Recorded stage 1 angles ")+NUM(cfg.rows.length)+" / "+NUM(7)+TT(" (بينها 0° و90°)"," (including 0 and 90 degrees)"),cfg.rows.length>=7&&ex.has0&&ex.has90],
        [TT("أحكام المرحلة 2 على الشبكة ","Stage 2 grid verdicts ")+NUM(ex.nV)+" / "+NUM(3),ex.nV>=3],
        [TT("استخراج هذا الإعداد مفتوح","This configuration's extraction is open"),!!ex.ok]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs40-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale40){
      var html="";
      b.cfgs.forEach(function(cc,i){
        var e2=pl40Extract(cc);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete"):TT("زوايا ","Angles ")+NUM(cc.rows.length)+" / "+NUM(7)+TT(" · أحكام "," · verdicts ")+NUM(Object.keys(cc.verdicts).length)+" / "+NUM(3);
        html+='<button type="button" class="fs40-srow'+(fitted?" on":"")+'" data-ix="'+i+'"><span class="fs40-snum">'+CFG_NAMES[i]+'</span><span class="grow">'+TT("إعداد المصباح ","Lamp configuration ")+CFG_NAMES[i]+'</span><span class="fs40-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll(".fs40-srow").forEach(function(btn){
        btn.onclick=function(){fitCfg40(+btn.getAttribute("data-ix"));};
      });
    }
    if(railStale40){railSigCache40=railSig40;railGatesEl40=gates;railListEl40=list;}
    var badge=document.getElementById("fs40TblCount");
    if(badge)badge.textContent=NUM(cfg.rows.length+ex.nV);
  }catch(e){}
}
function openOrbi40(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:941,button:0}));}catch(e){}
  });
}
function applyFs40(session){
  curSession40=session;
  var els=mzEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs40-shell")){refreshRail40();return;}
  panel40=null;
  document.body.classList.add("fs40");
  stage.classList.add("fs40-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs40-shell";
  var top=document.createElement("div");top.className="fs40-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs40-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs40-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs40-prog";prog.id="fs40Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs40-main";main.id="fs40Main";
  var railS=document.createElement("aside");railS.className="fs40-rail fs40-rail-stage";
  var card1=document.createElement("div");card1.className="fs40-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs40Gates";gates.className="fs40-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs40-card";
  var h2=document.createElement("h3");h2.textContent=TT("إعدادات المصباح","Lamp configurations");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs40Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs40-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs40-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs40-rail fs40-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs40-tool";bT.id="fs40BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs40-badge";badge.id="fs40TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel40=panel40==="table"?null:"table";applyPanel40();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs40-tool";bG.id="fs40BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel40=panel40==="graph"?null:"graph";applyPanel40();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs40-orbi";orbi.id="fs40OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs40-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi40;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs40-dock";dock.id="fs40Dock";
  var dhead=document.createElement("div");dhead.className="fs40-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs40DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs40-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel40=null;applyPanel40();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs40-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel40=null;applyPanel40();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs40-scrim";scrim.id="fs40Scrim";
  scrim.onclick=function(){panel40=null;applyPanel40();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel40();
  refreshRail40();
  if(railObs40){try{railObs40.disconnect();}catch(e){}railObs40=null;}
  if(els.state&&window.MutationObserver){
    railObs40=new MutationObserver(function(){
      if(railRaf40)return;railRaf40=true;
      requestAnimationFrame(function(){railRaf40=false;refreshRail40();});
    });
    railObs40.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown40(){
  document.body.classList.remove("fs40");
  panel40=null;curSession40=null;railSigCache40=null;railGatesEl40=null;railListEl40=null;
  if(railObs40){try{railObs40.disconnect();}catch(e){}railObs40=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel40){panel40=null;applyPanel40();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs40=applyWorkspace;
    applyWorkspace=function(session){
      if(is40Session(session)){try{applyFs40(session);return;}catch(e){}}
      return prevWs40.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep40=showExpStep;
    showExpStep=function(step){var r=prevStep40.apply(this,arguments);try{if(step!=="lab")teardown40();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr40=showScreen;
    showScreen=function(id){var r=prevScr40.apply(this,arguments);try{if(id!=="scr-exp")teardown40();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns40=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns40.apply(this,arguments);try{teardown40();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs40=openExp;
    openExp=function(n){var r=prevOpenFs40.apply(this,arguments);try{if(+n!==40)teardown40();}catch(e){}return r;};
  }
}catch(e){}
})();
