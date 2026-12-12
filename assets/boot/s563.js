
"use strict";
/* =====================================================================
   Exp 80 ONLY (Magnetism Batch 2): the immersive workspace
   shell over the Exp 80 magnetism bench, mirroring the optics shells.
   Additive and confined to experiment 80: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel80=null,curSession80=null,railObs80=null,railRaf80=false,railSigCache80=null,railGatesEl80=null,railListEl80=null;
function L80(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L80(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi80(s){return !!(s&&s.exp&&s.exp.n===80);}
function sc3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#sc3Scene"),state:st.querySelector("#sc3State"),
    tbl:st.querySelector("#sc3TblPanel"),data:st.querySelector("#sc3Data"),
    hint:st.querySelector("#sc3Hint"),rec:st.querySelector("#sc3Rec"),
    tally:st.querySelector("#sc3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel80(){
  var els=sc3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel80==="table"?"":"none";
  if(els.data)els.data.style.display=panel80==="graph"?"":"none";
  try{if(curSession80&&curSession80.bench)curSession80.bench.tblOpen=(panel80==="table");}catch(e){}
  var dock=document.getElementById("fs80Dock"),main=document.getElementById("fs80Main"),
      scrim=document.getElementById("fs80Scrim"),bT=document.getElementById("fs80BtnTable"),
      bG=document.getElementById("fs80BtnGraph"),title=document.getElementById("fs80DockTitle");
  if(dock)dock.classList.toggle("open",!!panel80);
  if(main)main.classList.toggle("dock-open",!!panel80);
  if(scrim)scrim.classList.toggle("open",!!panel80);
  if(bT){bT.classList.toggle("on",panel80==="table");bT.setAttribute("aria-pressed",panel80==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel80==="graph");bG.setAttribute("aria-pressed",panel80==="graph"?"true":"false");}
  if(title)title.textContent=panel80==="table"?TT("جدول القراءات","Readings table"):panel80==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample80(ix){
  var s=curSession80;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail80(){
  var s=curSession80;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof sc3Extract!=="function"||typeof sc3Smp!=="function")return;
    var smp=sc3Smp(b);
    var ex=sc3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return sc3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs80Prog");
    if(prog)prog.textContent=TT("تيارات محسوبة ","Counted currents ")+NUM(counted)+" / "+NUM(6)+TT(" · ملفات مكتملة "," · solenoids complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig80=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";")
      +"|"+JSON.stringify([b.power,b.mode,b.tilt,b.ist,b.thrown]);
    var gates=document.getElementById("fs80Gates");
    var list=document.getElementById("fs80Samples");
    var railStale80=railSig80!==railSigCache80||gates!==railGatesEl80||list!==railListEl80;
    if(gates&&railStale80){
      var rows=[
        [TT("المصدر يعمل","The supply is on"),!!b.power],
        [TT("ميل ملف البحث صفر","The search-coil tilt is zero"),b.tilt===0],
        [TT("تيارات محسوبة بهذا الملف ","Counted currents on this solenoid ")+NUM(counted)+" / "+NUM(6),counted>=6],
        [TT("مدى التيار 2.0 A على الأقل","Current span at least 2.0 A"),ex.gates.span>=2.0],
        [TT("تيار عند 2.5 A أو أكثر محسوب","A current at 2.5 A or more counted"),ex.gates.hasHigh],
        [TT("قلب وسحب محسوبان","A counted flip and withdrawal"),ex.gates.hasFlip&&ex.gates.hasWith],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("ملفات مكتملة ","Completed solenoids ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs80-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale80){
      var html='<div class="fs80-sgrp">'+TT("الملفات اللولبية","Solenoids")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=sc3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("تيارات محسوبة ","Counted currents ")+NUM(e2.gates.distinct)+" / "+NUM(6);
        var nm=TT(["ملف لولبي أ · n = 900 /m","ملف لولبي ب · n = 1000 /m","ملف لولبي ج · n = 1100 /m"][i],["Solenoid A · n = 900 /m","Solenoid B · n = 1000 /m","Solenoid C · n = 1100 /m"][i]);
        html+='<button type="button" class="fs80-srow'+(fitted?" on":"")+'" data-smp80="'+i+'"><span class="fs80-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs80-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp80]").forEach(function(btn){
        btn.onclick=function(){fitSample80(+btn.getAttribute("data-smp80"));};
      });
    }
    if(railStale80){railSigCache80=railSig80;railGatesEl80=gates;railListEl80=list;}
    var badge=document.getElementById("fs80TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi80(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs80(session){
  curSession80=session;
  var els=sc3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs80-shell")){refreshRail80();return;}
  panel80=null;
  document.body.classList.add("fs80");
  stage.classList.add("fs80-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs80-shell";
  var top=document.createElement("div");top.className="fs80-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs80-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs80-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs80-prog";prog.id="fs80Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs80-main";main.id="fs80Main";
  var railS=document.createElement("aside");railS.className="fs80-rail fs80-rail-stage";
  var card1=document.createElement("div");card1.className="fs80-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs80Gates";gates.className="fs80-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs80-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs80Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs80-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs80-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs80-rail fs80-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs80-tool";bT.id="fs80BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs80-badge";badge.id="fs80TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel80=panel80==="table"?null:"table";applyPanel80();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs80-tool";bG.id="fs80BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel80=panel80==="graph"?null:"graph";applyPanel80();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs80-orbi";orbi.id="fs80OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs80-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi80;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs80-dock";dock.id="fs80Dock";
  var dhead=document.createElement("div");dhead.className="fs80-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs80DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs80-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel80=null;applyPanel80();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs80-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel80=null;applyPanel80();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs80-scrim";scrim.id="fs80Scrim";
  scrim.onclick=function(){panel80=null;applyPanel80();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel80();
  refreshRail80();
  if(railObs80){try{railObs80.disconnect();}catch(e){}railObs80=null;}
  if(els.state&&window.MutationObserver){
    railObs80=new MutationObserver(function(){
      if(railRaf80)return;railRaf80=true;
      requestAnimationFrame(function(){railRaf80=false;refreshRail80();});
    });
    railObs80.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown80(){
  document.body.classList.remove("fs80");
  panel80=null;curSession80=null;railSigCache80=null;railGatesEl80=null;railListEl80=null;
  if(railObs80){try{railObs80.disconnect();}catch(e){}railObs80=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel80){panel80=null;applyPanel80();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs80=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi80(session)){try{applyFs80(session);return;}catch(e){}}
      return prevWs80.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep80=showExpStep;
    showExpStep=function(step){var r=prevStep80.apply(this,arguments);try{if(step!=="lab")teardown80();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr80=showScreen;
    showScreen=function(id){var r=prevScr80.apply(this,arguments);try{if(id!=="scr-exp")teardown80();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns80=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns80.apply(this,arguments);try{teardown80();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs80=openExp;
    openExp=function(n){var r=prevOpenFs80.apply(this,arguments);try{if(+n!==80)teardown80();}catch(e){}return r;};
  }
}catch(e){}
})();
