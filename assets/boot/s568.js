
"use strict";
/* =====================================================================
   Exp 81 ONLY (Magnetism Batch 2): the immersive workspace
   shell over the Exp 81 magnetism bench, mirroring the optics shells.
   Additive and confined to experiment 81: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel81=null,curSession81=null,railObs81=null,railRaf81=false,railSigCache81=null,railGatesEl81=null,railListEl81=null;
function L81(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L81(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi81(s){return !!(s&&s.exp&&s.exp.n===81);}
function sm3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#sm3Scene"),state:st.querySelector("#sm3State"),
    tbl:st.querySelector("#sm3TblPanel"),data:st.querySelector("#sm3Data"),
    hint:st.querySelector("#sm3Hint"),rec:st.querySelector("#sm3Rec"),
    tally:st.querySelector("#sm3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel81(){
  var els=sm3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel81==="table"?"":"none";
  if(els.data)els.data.style.display=panel81==="graph"?"":"none";
  try{if(curSession81&&curSession81.bench)curSession81.bench.tblOpen=(panel81==="table");}catch(e){}
  var dock=document.getElementById("fs81Dock"),main=document.getElementById("fs81Main"),
      scrim=document.getElementById("fs81Scrim"),bT=document.getElementById("fs81BtnTable"),
      bG=document.getElementById("fs81BtnGraph"),title=document.getElementById("fs81DockTitle");
  if(dock)dock.classList.toggle("open",!!panel81);
  if(main)main.classList.toggle("dock-open",!!panel81);
  if(scrim)scrim.classList.toggle("open",!!panel81);
  if(bT){bT.classList.toggle("on",panel81==="table");bT.setAttribute("aria-pressed",panel81==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel81==="graph");bG.setAttribute("aria-pressed",panel81==="graph"?"true":"false");}
  if(title)title.textContent=panel81==="table"?TT("جدول القراءات","Readings table"):panel81==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample81(ix){
  var s=curSession81;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail81(){
  var s=curSession81;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof sm3Extract!=="function"||typeof sm3Smp!=="function")return;
    var smp=sm3Smp(b);
    var ex=sm3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return sm3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs81Prog");
    if(prog)prog.textContent=TT("مواضع محسوبة ","Counted positions ")+NUM(counted)+" / "+NUM(8)+TT(" · ملفات مكتملة "," · solenoids complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig81=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";")
      +"|"+JSON.stringify([b.power,b.tilt,b.ist,b.x]);
    var gates=document.getElementById("fs81Gates");
    var list=document.getElementById("fs81Samples");
    var railStale81=railSig81!==railSigCache81||gates!==railGatesEl81||list!==railListEl81;
    if(gates&&railStale81){
      var rows=[
        [TT("المصدر يعمل والتيار مستقر","The supply is on and the current settled"),!!b.power],
        [TT("ميل مجس هول صفر","The Hall-probe tilt is zero"),b.tilt===0],
        [TT("مواضع محسوبة بهذا الملف ","Counted positions on this solenoid ")+NUM(counted)+" / "+NUM(8),counted>=8],
        [TT("مدى المواضع 55 cm على الأقل","Position span at least 55 cm"),ex.gates.span>=55],
        [TT("المركز محسوب","The centre counted"),ex.gates.hasCentre],
        [TT("وجهَا الطرفين محسوبان","Both end faces counted"),ex.gates.hasLeftEnd&&ex.gates.hasRightEnd],
        [TT("موضع خارج الملف محسوب","A position outside the solenoid counted"),ex.gates.hasOutside],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("ملفات مكتملة ","Completed solenoids ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs81-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale81){
      var html='<div class="fs81-sgrp">'+TT("الملفات اللولبية","Solenoids")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=sm3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("مواضع محسوبة ","Counted positions ")+NUM(e2.gates.distinct)+" / "+NUM(8);
        var nm=TT(["ملف لولبي أ · n = 800 /m","ملف لولبي ب · n = 1000 /m","ملف لولبي ج · n = 1200 /m"][i],["Solenoid A · n = 800 /m","Solenoid B · n = 1000 /m","Solenoid C · n = 1200 /m"][i]);
        html+='<button type="button" class="fs81-srow'+(fitted?" on":"")+'" data-smp81="'+i+'"><span class="fs81-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs81-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp81]").forEach(function(btn){
        btn.onclick=function(){fitSample81(+btn.getAttribute("data-smp81"));};
      });
    }
    if(railStale81){railSigCache81=railSig81;railGatesEl81=gates;railListEl81=list;}
    var badge=document.getElementById("fs81TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi81(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs81(session){
  curSession81=session;
  var els=sm3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs81-shell")){refreshRail81();return;}
  panel81=null;
  document.body.classList.add("fs81");
  stage.classList.add("fs81-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs81-shell";
  var top=document.createElement("div");top.className="fs81-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs81-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs81-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs81-prog";prog.id="fs81Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs81-main";main.id="fs81Main";
  var railS=document.createElement("aside");railS.className="fs81-rail fs81-rail-stage";
  var card1=document.createElement("div");card1.className="fs81-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs81Gates";gates.className="fs81-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs81-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs81Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs81-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs81-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs81-rail fs81-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs81-tool";bT.id="fs81BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs81-badge";badge.id="fs81TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel81=panel81==="table"?null:"table";applyPanel81();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs81-tool";bG.id="fs81BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel81=panel81==="graph"?null:"graph";applyPanel81();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs81-orbi";orbi.id="fs81OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs81-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi81;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs81-dock";dock.id="fs81Dock";
  var dhead=document.createElement("div");dhead.className="fs81-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs81DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs81-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel81=null;applyPanel81();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs81-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel81=null;applyPanel81();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs81-scrim";scrim.id="fs81Scrim";
  scrim.onclick=function(){panel81=null;applyPanel81();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel81();
  refreshRail81();
  if(railObs81){try{railObs81.disconnect();}catch(e){}railObs81=null;}
  if(els.state&&window.MutationObserver){
    railObs81=new MutationObserver(function(){
      if(railRaf81)return;railRaf81=true;
      requestAnimationFrame(function(){railRaf81=false;refreshRail81();});
    });
    railObs81.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown81(){
  document.body.classList.remove("fs81");
  panel81=null;curSession81=null;railSigCache81=null;railGatesEl81=null;railListEl81=null;
  if(railObs81){try{railObs81.disconnect();}catch(e){}railObs81=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel81){panel81=null;applyPanel81();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs81=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi81(session)){try{applyFs81(session);return;}catch(e){}}
      return prevWs81.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep81=showExpStep;
    showExpStep=function(step){var r=prevStep81.apply(this,arguments);try{if(step!=="lab")teardown81();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr81=showScreen;
    showScreen=function(id){var r=prevScr81.apply(this,arguments);try{if(id!=="scr-exp")teardown81();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns81=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns81.apply(this,arguments);try{teardown81();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs81=openExp;
    openExp=function(n){var r=prevOpenFs81.apply(this,arguments);try{if(+n!==81)teardown81();}catch(e){}return r;};
  }
}catch(e){}
})();
