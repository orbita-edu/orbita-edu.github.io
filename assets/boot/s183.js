
"use strict";
/* =====================================================================
   Exp 83 ONLY (Lab System V2, pilot): the fullscreen workspace.
   Additive and confined to experiment 83: it wraps the desktop
   workspace hook so that, for this bench alone, the stage is rebuilt
   as a fullscreen three-zone workspace: a slim top bar (exit, title,
   stage progress), a stage-and-samples rail, the bench scene centred
   as large as the viewport allows, a tools rail (table and graph
   panel buttons, instructions, a compact Orbi entry), and the bench's
   own table and graph blocks re-homed as panels: a dock beside the
   bench on desktop, a bottom sheet on mobile. The bench engine
   (LAB_FOC, buildFocBench, focExtract, paintFocData, gates,
   tolerances, scoring, sample logic) is not touched: every node the
   builder creates is only re-parented, never rebuilt, and every
   reading still lands in the same table and graph through the same
   paint path. Every other experiment keeps the existing workspace
   exactly as it is, and leaving the lab removes the body class that
   scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel83=null,curSession83=null,railObs83=null,railRaf83=false,railSigCache83=null,railGatesEl83=null,railListEl83=null;
function L83(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L83(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is83Session(s){return !!(s&&s.exp&&s.exp.n===83);}
function focEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#focScene"),state:st.querySelector("#focState"),
    tbl:st.querySelector("#focTblPanel"),data:st.querySelector("#focData"),
    hint:st.querySelector("#focHint"),rec:st.querySelector("#focRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel83(){
  var els=focEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel83==="table"?"":"none";
  if(els.data)els.data.style.display=panel83==="graph"?"":"none";
  try{if(curSession83&&curSession83.bench)curSession83.bench.tblOpen=(panel83==="table");}catch(e){}
  var dock=document.getElementById("fs83Dock"),main=document.getElementById("fs83Main"),
      scrim=document.getElementById("fs83Scrim"),bT=document.getElementById("fs83BtnTable"),
      bG=document.getElementById("fs83BtnGraph"),title=document.getElementById("fs83DockTitle");
  if(dock)dock.classList.toggle("open",!!panel83);
  if(main)main.classList.toggle("dock-open",!!panel83);
  if(scrim)scrim.classList.toggle("open",!!panel83);
  if(bT){bT.classList.toggle("on",panel83==="table");bT.setAttribute("aria-pressed",panel83==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel83==="graph");bG.setAttribute("aria-pressed",panel83==="graph"?"true":"false");}
  if(title)title.textContent=panel83==="table"?TT("جدول القراءات","Readings table"):panel83==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap83(x,y){
  var svg=document.getElementById("foc2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:983,button:0}));}catch(e){}
}
function fitSample83(el,ix){
  var s=curSession83;if(!s||!s.bench)return;
  /* Dock-only sample switching: call the bench's own fitSample
     through the session; no sample panel or tap zone exists in
     the scene any more. The svgTap path remains only as a
     fallback for a stale cached bench module. */
  if(typeof s._orbFitSample==="function"){
    if(s.bench.mode===el&&(el==="lens"?s.bench.ixL:s.bench.ixM)===ix)return;
    s._orbFitSample(el,ix);return;
  }
  if(s.bench.mode!==el){svgTap83(626,78);setTimeout(function(){svgTap83(120,48+ix*28+13);},120);}
  else svgTap83(120,48+ix*28+13);
}
function refreshRail83(){
  var s=curSession83;if(!s||!s.bench||!Array.isArray(s.bench.sL))return;
  var b=s.bench;
  try{
    if(typeof focState!=="function"||typeof focExtract!=="function")return;
    var smp=b.mode==="lens"?b.sL[b.ixL]:b.sM[b.ixM];
    var ex=focExtract(smp.runs,smp.f,b.mode),g=ex.gates;
    var prog=document.getElementById("fs83Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted runs ")+NUM(g.counted)+" / "+NUM(6);
    /* Perf pass: the gates card and the samples list below are
       rebuilt only when their inputs actually changed (fitted
       element or sample, language, or any sample's recorded
       runs). A drag move changes none of them, so drag frames
       leave both panels untouched; they repaint on the record
       and gate events that change the runs. */
    var sigSm83=function(sm){var h=sm.f+":"+sm.runs.length;sm.runs.forEach(function(r){h+=","+r.u+"|"+r.v+"|"+(r.counted?1:0)+"|"+(r.cause||"");});return h;};
    var railSig83=(typeof LANG!=="undefined"?LANG:"")+"|"+b.mode+"|"+b.ixL+"|"+b.ixM+"|"+b.sL.map(sigSm83).join(";")+"|"+b.sM.map(sigSm83).join(";");
    var gates=document.getElementById("fs83Gates");
    var list=document.getElementById("fs83Samples");
    var railStale83=railSig83!==railSigCache83||gates!==railGatesEl83||list!==railListEl83;
    if(gates&&railStale83){
      var rows=[
        [TT("قياسات محسوبة","Counted runs")+" "+NUM(g.counted)+" / "+NUM(6),g.counted>=6],
        [TT("أبعاد جسم مختلفة","Distinct object distances")+" "+NUM(g.distinct)+" / "+NUM(6),g.distinct>=6],
        [TT("الانتشار: أكبر بعد 1.6 مرة أصغرها على الأقل","Spread: the largest distance at least 1.6 times the smallest"),!!g.spread],
        [TT("قياس قريب: بعد لا يتجاوز ضعف البعد البؤري","A near run: a distance not exceeding twice the focal length"),!!g.anchor]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs83-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale83){
      var html="";
      [["lens",TT("العدسة المحدبة","Convex lens")],["mirror",TT("المرآة المقعرة","Concave mirror")]].forEach(function(grp){
        var arr=grp[0]==="lens"?b.sL:b.sM;
        html+='<div class="fs83-sgrp">'+grp[1]+"</div>";
        arr.forEach(function(sm,i){
          var e2=focExtract(sm.runs,sm.f,grp[0]);
          var fitted=b.mode===grp[0]&&((grp[0]==="lens"?b.ixL:b.ixM)===i);
          var cnt=sm.runs.filter(function(r){return r.counted;}).length;
          var stat=fitted?TT("مركّبة الآن","Fitted now"):e2.ok?TT("مكتملة","Complete"):TT("محسوبة ","Counted ")+NUM(cnt)+" / "+NUM(6);
          html+='<button type="button" class="fs83-srow'+(fitted?" on":"")+'" data-el="'+grp[0]+'" data-ix="'+i+'"><span class="fs83-snum">'+NUM(i+1)+'</span><span class="grow" dir="ltr">f = '+sm.f+' cm</span><span class="fs83-sstat">'+stat+"</span></button>";
        });
      });
      list.innerHTML=html;
      list.querySelectorAll(".fs83-srow").forEach(function(btn){
        btn.onclick=function(){fitSample83(btn.getAttribute("data-el"),+btn.getAttribute("data-ix"));};
      });
    }
    if(railStale83){railSigCache83=railSig83;railGatesEl83=gates;railListEl83=list;}
    var badge=document.getElementById("fs83TblCount");
    if(badge)badge.textContent=NUM(smp.runs.length);
  }catch(e){}
}
function openOrbi83(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:991,button:0}));}catch(e){}
  });
}
function applyFs83(session){
  curSession83=session;
  var els=focEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs83-shell")){refreshRail83();return;}
  panel83=null;
  document.body.classList.add("fs83");
  stage.classList.add("fs83-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs83-shell";
  var top=document.createElement("div");top.className="fs83-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs83-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs83-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs83-prog";prog.id="fs83Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs83-main";main.id="fs83Main";
  var railS=document.createElement("aside");railS.className="fs83-rail fs83-rail-stage";
  var card1=document.createElement("div");card1.className="fs83-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs83Gates";gates.className="fs83-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs83-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs83Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs83-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs83-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs83-rail fs83-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs83-tool";bT.id="fs83BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs83-badge";badge.id="fs83TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel83=panel83==="table"?null:"table";applyPanel83();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs83-tool";bG.id="fs83BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel83=panel83==="graph"?null:"graph";applyPanel83();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs83-orbi";orbi.id="fs83OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs83-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi83;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs83-dock";dock.id="fs83Dock";
  var dhead=document.createElement("div");dhead.className="fs83-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs83DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs83-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel83=null;applyPanel83();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs83-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel83=null;applyPanel83();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs83-scrim";scrim.id="fs83Scrim";
  scrim.onclick=function(){panel83=null;applyPanel83();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel83();
  refreshRail83();
  if(railObs83){try{railObs83.disconnect();}catch(e){}railObs83=null;}
  if(els.state&&window.MutationObserver){
    railObs83=new MutationObserver(function(){
      if(railRaf83)return;railRaf83=true;
      requestAnimationFrame(function(){railRaf83=false;refreshRail83();});
    });
    railObs83.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown83(){
  document.body.classList.remove("fs83");
  panel83=null;curSession83=null;railSigCache83=null;railGatesEl83=null;railListEl83=null;
  if(railObs83){try{railObs83.disconnect();}catch(e){}railObs83=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel83){panel83=null;applyPanel83();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs83=applyWorkspace;
    applyWorkspace=function(session){
      if(is83Session(session)){try{applyFs83(session);return;}catch(e){}}
      return prevWs83.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep83=showExpStep;
    showExpStep=function(step){var r=prevStep83.apply(this,arguments);try{if(step!=="lab")teardown83();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr83=showScreen;
    showScreen=function(id){var r=prevScr83.apply(this,arguments);try{if(id!=="scr-exp")teardown83();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns83=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns83.apply(this,arguments);try{teardown83();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs83=openExp;
    openExp=function(n){var r=prevOpenFs83.apply(this,arguments);try{if(+n!==83)teardown83();}catch(e){}return r;};
  }
}catch(e){}
})();
