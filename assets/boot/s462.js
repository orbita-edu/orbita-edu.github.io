
"use strict";
/* =====================================================================
   Exp 75 ONLY (Heat Batch 2): the immersive workspace
   shell over the melting point of wax bench, mirroring the optics shells.
   Additive and confined to experiment 75: it wraps the bench stage into a
   full-screen room with a stage rail, the apparatus in the
   centre, a tools rail, and the table and graph as glass
   drawers (a bottom sheet on mobile). The bench engine
   (the bench module, its gates, tolerances and scoring)
   is not touched.
   ===================================================================== */
(function(){
var panel75=null,curSession75=null,railObs75=null,railRaf75=false,railSigCache75=null,railGatesEl75=null,railListEl75=null;
function L75(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L75(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is10Sessi75(s){return !!(s&&s.exp&&s.exp.n===75);}
function mp3Els(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#mp3Scene"),state:st.querySelector("#mp3State"),
    tbl:st.querySelector("#mp3TblPanel"),data:st.querySelector("#mp3Data"),
    hint:st.querySelector("#mp3Hint"),rec:st.querySelector("#mp3Rec"),
    tally:st.querySelector("#mp3CtlRow"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel75(){
  var els=mp3Els();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel75==="table"?"":"none";
  if(els.data)els.data.style.display=panel75==="graph"?"":"none";
  try{if(curSession75&&curSession75.bench)curSession75.bench.tblOpen=(panel75==="table");}catch(e){}
  var dock=document.getElementById("fs75Dock"),main=document.getElementById("fs75Main"),
      scrim=document.getElementById("fs75Scrim"),bT=document.getElementById("fs75BtnTable"),
      bG=document.getElementById("fs75BtnGraph"),title=document.getElementById("fs75DockTitle");
  if(dock)dock.classList.toggle("open",!!panel75);
  if(main)main.classList.toggle("dock-open",!!panel75);
  if(scrim)scrim.classList.toggle("open",!!panel75);
  if(bT){bT.classList.toggle("on",panel75==="table");bT.setAttribute("aria-pressed",panel75==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel75==="graph");bG.setAttribute("aria-pressed",panel75==="graph"?"true":"false");}
  if(title)title.textContent=panel75==="table"?TT("جدول القراءات","Readings table"):panel75==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function fitSample75(ix){
  var s=curSession75;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench fitSample
     (Heat Batch 1: no sample panel in the scene). */
  if(typeof s._orbFitSample==="function")s._orbFitSample(ix);
}
function refreshRail75(){
  var s=curSession75;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof mp3Extract!=="function"||typeof mp3Smp!=="function")return;
    var smp=mp3Smp(b);
    var ex=mp3Extract(smp.rows,smp);
    var doneN=b.samples.filter(function(sm){return mp3Extract(sm.rows,sm).ok;}).length;
    var prog=document.getElementById("fs75Prog");
    if(prog)prog.textContent=TT("صفوف تسخين/تبريد ","Heating/cooling rows ")+NUM(ex.gates.hRows)+"/"+NUM(ex.gates.cRows)+TT(" · أنابيب مكتملة "," · tubes complete ")+NUM(doneN)+" / "+NUM(3);
    var railSig75=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+smp.phase+"|"+smp.flameIx
      +"|"+(s.finished?1:0)
      +"|"+b.samples.map(function(sm){return sm.phase+":"+sm.rows.length;}).join(";");
    var gates=document.getElementById("fs75Gates");
    var list=document.getElementById("fs75Samples");
    var railStale75=railSig75!==railSigCache75||gates!==railGatesEl75||list!==railListEl75;
    if(gates&&railStale75){
      var rows=[
        [TT("لهب لطيف أو متوسط مختار","Gentle or medium flame chosen"),smp.flameIx<2],
        [TT("صفوف تسخين ","Heating rows ")+NUM(ex.gates.hRows)+" / "+NUM(10),ex.gates.hRows>=10],
        [TT("هضبة الانصهار متكونة","Melting plateau formed"),ex.gates.plateauH],
        [TT("صفوف تبريد ","Cooling rows ")+NUM(ex.gates.cRows)+" / "+NUM(8),ex.gates.cRows>=8],
        [TT("هضبة التجمد متكونة ومتفقة","Freezing plateau formed and agreeing"),ex.gates.plateauC&&ex.gates.agree],
        [TT("أنابيب مكتملة ","Completed tubes ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs75-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale75){
      var html='<div class="fs75-sgrp">'+TT("أنابيب الشمع","Wax tubes")+"</div>";
      b.samples.forEach(function(sm,i){
        var e2=mp3Extract(sm.rows,sm);
        var fitted=(b.ix||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتمل","Complete")
          :TT("صفوف تسخين/تبريد ","Heating/cooling rows ")+NUM(e2.gates.hRows)+"/"+NUM(e2.gates.cRows);
        var nm=TT("أنبوب شمع ","Wax tube ")+NUM(i+1);
        html+='<button type="button" class="fs75-srow'+(fitted?" on":"")+'" data-smp75="'+i+'"><span class="fs75-snum">'+NUM(i+1)+'</span><span class="grow">'+nm+'</span>'+'<span class="fs75-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp75]").forEach(function(btn){
        btn.onclick=function(){fitSample75(+btn.getAttribute("data-smp75"));};
      });
    }
    if(railStale75){railSigCache75=railSig75;railGatesEl75=gates;railListEl75=list;}
    var badge=document.getElementById("fs75TblCount");
    if(badge)badge.textContent=NUM(smp.rows.length);
  }catch(e){}
}
function openOrbi75(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function applyFs75(session){
  curSession75=session;
  var els=mp3Els();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs75-shell")){refreshRail75();return;}
  panel75=null;
  document.body.classList.add("fs75");
  stage.classList.add("fs75-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs75-shell";
  var top=document.createElement("div");top.className="fs75-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs75-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs75-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs75-prog";prog.id="fs75Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs75-main";main.id="fs75Main";
  var railS=document.createElement("aside");railS.className="fs75-rail fs75-rail-stage";
  var card1=document.createElement("div");card1.className="fs75-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs75Gates";gates.className="fs75-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs75-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs75Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs75-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs75-recrow");centre.appendChild(recRow);}
  if(els.tally)centre.appendChild(els.tally);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs75-rail fs75-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs75-tool";bT.id="fs75BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs75-badge";badge.id="fs75TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel75=panel75==="table"?null:"table";applyPanel75();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs75-tool";bG.id="fs75BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel75=panel75==="graph"?null:"graph";applyPanel75();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs75-orbi";orbi.id="fs75OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs75-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi75;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs75-dock";dock.id="fs75Dock";
  var dhead=document.createElement("div");dhead.className="fs75-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs75DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs75-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel75=null;applyPanel75();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs75-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel75=null;applyPanel75();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs75-scrim";scrim.id="fs75Scrim";
  scrim.onclick=function(){panel75=null;applyPanel75();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel75();
  refreshRail75();
  if(railObs75){try{railObs75.disconnect();}catch(e){}railObs75=null;}
  if(els.state&&window.MutationObserver){
    railObs75=new MutationObserver(function(){
      if(railRaf75)return;railRaf75=true;
      requestAnimationFrame(function(){railRaf75=false;refreshRail75();});
    });
    railObs75.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown75(){
  document.body.classList.remove("fs75");
  panel75=null;curSession75=null;railSigCache75=null;railGatesEl75=null;railListEl75=null;
  if(railObs75){try{railObs75.disconnect();}catch(e){}railObs75=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel75){panel75=null;applyPanel75();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs75=applyWorkspace;
    applyWorkspace=function(session){
      if(is10Sessi75(session)){try{applyFs75(session);return;}catch(e){}}
      return prevWs75.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep75=showExpStep;
    showExpStep=function(step){var r=prevStep75.apply(this,arguments);try{if(step!=="lab")teardown75();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr75=showScreen;
    showScreen=function(id){var r=prevScr75.apply(this,arguments);try{if(id!=="scr-exp")teardown75();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns75=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns75.apply(this,arguments);try{teardown75();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs75=openExp;
    openExp=function(n){var r=prevOpenFs75.apply(this,arguments);try{if(+n!==75)teardown75();}catch(e){}return r;};
  }
}catch(e){}
})();
