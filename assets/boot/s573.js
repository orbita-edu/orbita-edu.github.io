
"use strict";
/* =====================================================================
   Exp 82 ONLY (Magnetism Batch 2): the immersive workspace
   shell over the Exp 82 magnetism bench, mirroring the optics shells.
   Additive and confined to experiment 82: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel82=null,curSession82=null,railObs82=null,railRaf82=false,railSigCache82=null,railGatesEl82=null,railListEl82=null;
function L82(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L82(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi82(s){return !!(s&&s.exp&&s.exp.n===82);}
function ca3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#ca3Scene"),state:st.querySelector("#ca3State"),
    tbl:st.querySelector("#ca3TblPanel"),data:st.querySelector("#ca3Data"),
    hint:st.querySelector("#ca3Hint"),rec:st.querySelector("#ca3Rec"),
    tally:st.querySelector("#ca3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel82(){
  var els=ca3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel82==="table"?"":"none";
  if(els.data)els.data.style.display=panel82==="graph"?"":"none";
  try{if(curSession82&&curSession82.bench)curSession82.bench.tblOpen=(panel82==="table");}catch(e){}
  var dock=document.getElementById("fs82Dock"),main=document.getElementById("fs82Main"),
      scrim=document.getElementById("fs82Scrim"),bT=document.getElementById("fs82BtnTable"),
      bG=document.getElementById("fs82BtnGraph"),title=document.getElementById("fs82DockTitle");
  if(dock)dock.classList.toggle("open",!!panel82);
  if(main)main.classList.toggle("dock-open",!!panel82);
  if(scrim)scrim.classList.toggle("open",!!panel82);
  if(bT){bT.classList.toggle("on",panel82==="table");bT.setAttribute("aria-pressed",panel82==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel82==="graph");bG.setAttribute("aria-pressed",panel82==="graph"?"true":"false");}
  if(title)title.textContent=panel82==="table"?TT("جدول القراءات","Readings table"):panel82==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample82(ix){
  var s=curSession82;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail82(){
  var s=curSession82;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof ca3Extract!=="function"||typeof ca3Smp!=="function")return;
    var smp=ca3Smp(b);
    var ex=ca3Extract(smp.rows,smp);
    var counted=ex.gates.distinct;
    var doneN=b.samples.filter(function(sm){return ca3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs82Prog");
    if(prog)prog.textContent=TT("مواضع محسوبة ","Counted positions ")+NUM(counted)+" / "+NUM(9)+TT(" · ملفات مكتملة "," · coils complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig82=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";")
      +"|"+JSON.stringify([b.power,b.tilt,b.shift,b.ist,b.x]);
    var gates=document.getElementById("fs82Gates");
    var list=document.getElementById("fs82Samples");
    var railStale82=railSig82!==railSigCache82||gates!==railGatesEl82||list!==railListEl82;
    if(gates&&railStale82){
      var rows=[
        [TT("المصدر يعمل","The supply is on"),!!b.power],
        [TT("ميل المجس صفر وعلى خط المحور","The probe tilt is zero and on the axis line"),b.tilt===0&&!b.shift],
        [TT("مواضع محسوبة بهذا الملف ","Counted positions on this coil ")+NUM(counted)+" / "+NUM(9),counted>=9],
        [TT("مدى المواضع 20 cm على الأقل","Position span at least 20 cm"),ex.gates.span>=20],
        [TT("المركز محسوب لقيمة b₀","The centre counted for the b0 value"),ex.gates.hasCentre],
        [TT("ثلاثة مواضع على كل جانب","Three positions on each side"),ex.gates.left>=3&&ex.gates.right>=3],
        [TT("موضع عند 11 cm أو أكثر محسوب","A position at 11 cm or more counted"),ex.gates.hasFar],
        [TT("الاستخراج مفتوح من قياساتك","The extraction is open from your rows"),ex.ok],
        [TT("ملفات مكتملة ","Completed coils ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs82-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale82){
      var html='<div class="fs82-sgrp">'+TT("الملفات الدائرية","Circular coils")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=ca3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("مواضع محسوبة ","Counted positions ")+NUM(e2.gates.distinct)+" / "+NUM(9);
        var nm=TT(["ملف دائري أ · 200 لفة · R = 4 cm","ملف دائري ب · 300 لفة · R = 5 cm","ملف دائري ج · 400 لفة · R = 6 cm"][i],["Coil A · 200 turns · R = 4 cm","Coil B · 300 turns · R = 5 cm","Coil C · 400 turns · R = 6 cm"][i]);
        html+='<button type="button" class="fs82-srow'+(fitted?" on":"")+'" data-smp82="'+i+'"><span class="fs82-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs82-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp82]").forEach(function(btn){
        btn.onclick=function(){fitSample82(+btn.getAttribute("data-smp82"));};
      });
    }
    if(railStale82){railSigCache82=railSig82;railGatesEl82=gates;railListEl82=list;}
    var badge=document.getElementById("fs82TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi82(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs82(session){
  curSession82=session;
  var els=ca3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs82-shell")){refreshRail82();return;}
  panel82=null;
  document.body.classList.add("fs82");
  stage.classList.add("fs82-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs82-shell";
  var top=document.createElement("div");top.className="fs82-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs82-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs82-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs82-prog";prog.id="fs82Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs82-main";main.id="fs82Main";
  var railS=document.createElement("aside");railS.className="fs82-rail fs82-rail-stage";
  var card1=document.createElement("div");card1.className="fs82-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs82Gates";gates.className="fs82-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs82-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs82Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs82-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs82-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs82-rail fs82-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs82-tool";bT.id="fs82BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs82-badge";badge.id="fs82TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel82=panel82==="table"?null:"table";applyPanel82();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs82-tool";bG.id="fs82BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel82=panel82==="graph"?null:"graph";applyPanel82();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs82-orbi";orbi.id="fs82OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs82-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi82;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs82-dock";dock.id="fs82Dock";
  var dhead=document.createElement("div");dhead.className="fs82-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs82DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs82-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel82=null;applyPanel82();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs82-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel82=null;applyPanel82();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs82-scrim";scrim.id="fs82Scrim";
  scrim.onclick=function(){panel82=null;applyPanel82();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel82();
  refreshRail82();
  if(railObs82){try{railObs82.disconnect();}catch(e){}railObs82=null;}
  if(els.state&&window.MutationObserver){
    railObs82=new MutationObserver(function(){
      if(railRaf82)return;railRaf82=true;
      requestAnimationFrame(function(){railRaf82=false;refreshRail82();});
    });
    railObs82.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown82(){
  document.body.classList.remove("fs82");
  panel82=null;curSession82=null;railSigCache82=null;railGatesEl82=null;railListEl82=null;
  if(railObs82){try{railObs82.disconnect();}catch(e){}railObs82=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel82){panel82=null;applyPanel82();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs82=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi82(session)){try{applyFs82(session);return;}catch(e){}}
      return prevWs82.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep82=showExpStep;
    showExpStep=function(step){var r=prevStep82.apply(this,arguments);try{if(step!=="lab")teardown82();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr82=showScreen;
    showScreen=function(id){var r=prevScr82.apply(this,arguments);try{if(id!=="scr-exp")teardown82();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns82=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns82.apply(this,arguments);try{teardown82();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs82=openExp;
    openExp=function(n){var r=prevOpenFs82.apply(this,arguments);try{if(+n!==82)teardown82();}catch(e){}return r;};
  }
}catch(e){}
})();
