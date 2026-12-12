
"use strict";
/* =====================================================================
   Exp 48 ONLY (Lab System V2, fourteenth conversion): the fullscreen
   workspace, mirroring the shipped Exp 83, Exp 62, Exp 40, Exp 86,
   Exp 84, Exp 85, Exp 31, Exp 32, Exp 45, Exp 88, Exp 46, Exp 47 and
   Exp 87 shells. Additive and confined to experiment 48: it wraps
   the desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim top
   bar (exit, title, counted chip), a stage/gates/samples rail, the
   bench scene centred as large as the viewport allows, a tools
   rail (table and graph panel buttons, instructions, a compact
   Orbi entry), and the bench's own table and graph blocks re-homed
   as panels: a dock beside the bench on desktop, a bottom sheet on
   mobile. The bench engine (LAB_FIBRE, fibreR, fibreP, fib2Extract,
   fib2SceneInner, buildFibreBench, paintFibreData, the gates,
   tolerances, scoring and cartridge logic) is not touched: every
   node the builder creates is only re-parented, never rebuilt, and
   every reading still lands in the same table and graph through
   the same paint path. The rail names only what the bench itself
   states openly (the fitted cartridge by its tray letter and
   jacket colour, whether the laser is on, the learner's own
   recorded edges and powers and their counts, the selected cut
   length and the standing marker position): the numerical
   aperture and the attenuation of every cartridge are the
   unknowns of this experiment, so the rail never names, computes
   or displays either of them. Sample switching from the rail goes
   through the bench's own scene hit region (a synthetic pointer
   tap on the cartridges tray), exactly as a learner's tap on the
   scene itself would. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes the body
   class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel48=null,curSession48=null,railObs48=null,railRaf48=false,railSigCache48=null,railGatesEl48=null,railListEl48=null;
function L48(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L48(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is48Session(s){return !!(s&&s.exp&&s.exp.n===48);}
function fibEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#fibScene"),state:st.querySelector("#fibState"),
    tbl:st.querySelector("#fibTblPanel"),data:st.querySelector("#fibData"),
    hint:st.querySelector("#fibHint"),rec:st.querySelector("#fibRec"),
    instr:st.querySelector("#labInstrBtn")};
}
var CART_TAGS48=["A","B","C"];
function cartEx48(b,cc,i){
  return fib2Extract(i===(b.fib||0)?b:Object.assign({},b,{NA:cc.NA,alpha:cc.alpha}),cc);
}
function cartCnt48(cart){
  return (cart.naRows||[]).filter(function(r){return r.counted;}).length+cart.rows.length;
}
function applyPanel48(){
  var els=fibEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel48==="table"?"":"none";
  if(els.data)els.data.style.display=panel48==="graph"?"":"none";
  try{if(curSession48&&curSession48.bench)curSession48.bench.tblOpen=(panel48==="table");}catch(e){}
  var dock=document.getElementById("fs48Dock"),main=document.getElementById("fs48Main"),
      scrim=document.getElementById("fs48Scrim"),bT=document.getElementById("fs48BtnTable"),
      bG=document.getElementById("fs48BtnGraph"),title=document.getElementById("fs48DockTitle");
  if(dock)dock.classList.toggle("open",!!panel48);
  if(main)main.classList.toggle("dock-open",!!panel48);
  if(scrim)scrim.classList.toggle("open",!!panel48);
  if(bT){bT.classList.toggle("on",panel48==="table");bT.setAttribute("aria-pressed",panel48==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel48==="graph");bG.setAttribute("aria-pressed",panel48==="graph"?"true":"false");}
  if(title)title.textContent=panel48==="table"?TT("جدول القراءات","Readings table"):panel48==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap48(x,y){
  var svg=document.getElementById("fib2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/600);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-600*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:987,button:0}));}catch(e){}
}
function fitSample48(ix){
  var s=curSession48;if(!s||!s.bench)return;
  /* Optics Realism Batch 6: the in-scene sample tray is
     retired; the dock switches through the bench's own
     fit handler, published on the session. The synthetic
     tap remains only as a fallback for an older module. */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if((s.bench.fib||0)!==ix)svgTap48(160,57+ix*30);
}
function refreshRail48(){
  var s=curSession48;if(!s||!s.bench||!Array.isArray(s.bench.carts))return;
  var b=s.bench;
  try{
    if(typeof fib2Extract!=="function"||typeof fibreCart!=="function")return;
    var cart=fibreCart(b);
    var ex=fib2Extract(b,cart);
    var cnt=cartCnt48(cart);
    var doneN=b.carts.filter(function(cc,i){return cartEx48(b,cc,i).ok;}).length;
    var prog=document.getElementById("fs48Prog");
    if(prog)prog.textContent=TT("قراءات محسوبة ","Counted readings ")+NUM(cnt)+" / "+NUM(10)+TT(" · خراطيش مكتملة "," · completed cartridges ")+NUM(doneN)+" / "+NUM(3);
    /* Perf pass, as on the fs83 and fs84 rails: the gates card and
       the samples list are rebuilt only when their inputs actually
       changed (fitted cartridge, language, finished flag, laser
       state, selected target and length, or the recorded edges and
       powers of every cartridge). A drag move of the marker
       changes none of them, so drag frames leave both panels
       untouched. */
    var railSig48=(typeof LANG!=="undefined"?LANG:"")+"|"+b.fib+"|"+(s.finished?1:0)
      +"|"+(b.power?1:0)+"|"+b.target+"|"+cart.lenSel
      +"|"+b.carts.map(function(cc,i){var e2=cartEx48(b,cc,i);return (cc.naRows||[]).map(function(r){return r.L+":"+r.D+(r.counted?"":"x");}).join(",")+","+cc.rows.length+","+(e2.ok?1:0);}).join(";");
    var gates=document.getElementById("fs48Gates");
    var list=document.getElementById("fs48Samples");
    var railStale48=railSig48!==railSigCache48||gates!==railGatesEl48||list!==railListEl48;
    if(gates&&railStale48){
      var rows=[
        [b.power
          ?TT("الليزر يعمل: مخروط الخروج على الشاشة ولوحة القدرة مضيئة","The laser is on: the output cone is on the screen and the power panel is lit")
          :TT("الليزر مطفأ: اضغط جسمه في المشهد لتشغيله، فلا تسجيل وهو مطفأ","The laser is off: tap its body in the scene to switch it on, for there is no recording while it is off"),!!b.power],
        [TT("أقطار مخروط محسوبة ","Counted cone diameters ")+NUM(ex.naCount)+" / "+NUM(5),ex.naDone],
        [TT("قدرات مسجلة ","Recorded powers ")+NUM(cart.rows.length)+" / "+NUM(5)+TT(" (يلزم أربعة أطوال على الأقل)"," (at least four lengths are required)"),cart.rows.length>=4],
        [TT("الاستخراج مفتوح من قراءاتك","The extraction is open from your readings"),ex.ok],
        [TT("خراطيش مكتملة ","Completed cartridges ")+NUM(doneN)+" / "+NUM(3)+TT(" (يكفي أي واحد)"," (any one is enough)"),doneN>=1]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs48-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale48){
      var html='<div class="fs48-sgrp">'+TT("خراطيش الليف","Fibre cartridges")+"</div>";
      b.carts.forEach(function(cc,i){
        var e2=cartEx48(b,cc,i);
        var fitted=(b.fib||0)===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete")
          :TT("قراءات محسوبة ","Counted readings ")+NUM(cartCnt48(cc))+" / "+NUM(10);
        var jack=(typeof LAB_FIBRE!=="undefined"&&LAB_FIBRE.carts[i])?LAB_FIBRE.carts[i].jack:"#999";
        html+='<button type="button" class="fs48-srow'+(fitted?" on":"")+'" data-smp48="'+i+'"><span class="fs48-snum">'+NUM(i+1)+'</span><span class="fs48-sdot" style="background:'+jack+'"></span><span class="grow">'+TT("خرطوشة ","Cartridge ")+CART_TAGS48[i]+'</span><span class="fs48-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll("[data-smp48]").forEach(function(btn){
        btn.onclick=function(){fitSample48(+btn.getAttribute("data-smp48"));};
      });
    }
    if(railStale48){railSigCache48=railSig48;railGatesEl48=gates;railListEl48=list;}
    var badge=document.getElementById("fs48TblCount");
    if(badge)badge.textContent=NUM(cnt);
  }catch(e){}
}
function openOrbi48(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:988,button:0}));}catch(e){}
  });
}
function applyFs48(session){
  curSession48=session;
  var els=fibEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs48-shell")){refreshRail48();return;}
  panel48=null;
  document.body.classList.add("fs48");
  stage.classList.add("fs48-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs48-shell";
  var top=document.createElement("div");top.className="fs48-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs48-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs48-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs48-prog";prog.id="fs48Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs48-main";main.id="fs48Main";
  var railS=document.createElement("aside");railS.className="fs48-rail fs48-rail-stage";
  var card1=document.createElement("div");card1.className="fs48-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs48Gates";gates.className="fs48-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs48-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs48Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs48-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs48-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs48-rail fs48-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs48-tool";bT.id="fs48BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs48-badge";badge.id="fs48TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel48=panel48==="table"?null:"table";applyPanel48();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs48-tool";bG.id="fs48BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel48=panel48==="graph"?null:"graph";applyPanel48();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs48-orbi";orbi.id="fs48OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs48-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi48;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs48-dock";dock.id="fs48Dock";
  var dhead=document.createElement("div");dhead.className="fs48-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs48DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs48-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel48=null;applyPanel48();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs48-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel48=null;applyPanel48();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs48-scrim";scrim.id="fs48Scrim";
  scrim.onclick=function(){panel48=null;applyPanel48();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel48();
  refreshRail48();
  if(railObs48){try{railObs48.disconnect();}catch(e){}railObs48=null;}
  if(els.state&&window.MutationObserver){
    railObs48=new MutationObserver(function(){
      if(railRaf48)return;railRaf48=true;
      requestAnimationFrame(function(){railRaf48=false;refreshRail48();});
    });
    railObs48.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown48(){
  document.body.classList.remove("fs48");
  panel48=null;curSession48=null;railSigCache48=null;railGatesEl48=null;railListEl48=null;
  if(railObs48){try{railObs48.disconnect();}catch(e){}railObs48=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel48){panel48=null;applyPanel48();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs48=applyWorkspace;
    applyWorkspace=function(session){
      if(is48Session(session)){try{applyFs48(session);return;}catch(e){}}
      return prevWs48.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep48=showExpStep;
    showExpStep=function(step){var r=prevStep48.apply(this,arguments);try{if(step!=="lab")teardown48();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr48=showScreen;
    showScreen=function(id){var r=prevScr48.apply(this,arguments);try{if(id!=="scr-exp")teardown48();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns48=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns48.apply(this,arguments);try{teardown48();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs48=openExp;
    openExp=function(n){var r=prevOpenFs48.apply(this,arguments);try{if(+n!==48)teardown48();}catch(e){}return r;};
  }
}catch(e){}
})();
