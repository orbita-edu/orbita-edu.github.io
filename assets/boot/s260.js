
"use strict";
/* =====================================================================
   Exp 22 ONLY (Lab System V2, sixteenth conversion and the first
   of the mechanics specialty): the fullscreen workspace, mirroring
   the shipped optics shells. Additive and confined to experiment
   21: it wraps the desktop workspace hook so that, for this bench
   alone, the stage is rebuilt as a fullscreen three-zone
   workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/heights rail, the bench scene centred as large as
   the viewport allows with the kit stopwatch and the release and
   record buttons under it, a tools rail (table and graph panel
   buttons, instructions, a compact Orbi entry), and the bench's
   own table and graph blocks re-homed as panels: a dock beside
   the bench on desktop, a bottom sheet on mobile. The bench
   engine (LAB_FF, ffSceneSVG, buildFFBench,
   paintFFData, the gates, tolerances, scoring and extraction)
   is not touched: every node the builder creates is only
   re-parented, never rebuilt, and every reading still lands in
   the same table and graph through the same paint path. This
   bench has no samples by nature (the unknown is the universal
   constant g itself), so the second rail card lists only the
   learner's own recorded lengths and their counts, read from
   the learner's own rows: it never names, computes or displays
   any value the bench keeps hidden, and the accepted g appears
   only where the bench itself states it, inside its own
   extraction. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes the
   body class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel22=null,curSession22=null,railObs22=null,railRaf22=false,railSigCache22=null,railGatesEl22=null,railListEl22=null;
function L22(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L22(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is22Session(s){return !!(s&&s.exp&&s.exp.n===22);}
function ffEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#ffScene"),state:st.querySelector("#ffState"),
    tbl:st.querySelector("#ffPaneT"),data:st.querySelector("#ffPaneG"),
    hint:st.querySelector("#ffHint"),rec:st.querySelector("#ffRecord"),
    rel:st.querySelector("#ffRelease"),swWrap:st.querySelector("#ffSw"),
    instr:st.querySelector("#labInstrBtn"),hline:st.querySelector("#ffHLine"),note:st.querySelector("#ffMagNote")};
}
function exOf22(rows){
  try{
    if(window.ORB_LAB_22&&typeof window.ORB_LAB_22.extract==="function")return window.ORB_LAB_22.extract(rows);
  }catch(e){}
  var seen={},distinct=0;
  (rows||[]).forEach(function(r){if(!seen[r.h]){seen[r.h]=1;distinct++;}});
  if(distinct<5)return {ok:false,distinct:distinct};
  var sxy=0,sxx=0;
  rows.forEach(function(r){sxy+=r.t2*r.h;sxx+=r.t2*r.t2;});
  var slope=sxx?sxy/sxx:0;if(!(slope>0))return {ok:false,distinct:distinct};
  return {ok:true,distinct:distinct,slope:slope};
}
function distinct22(rows){
  var seen={},d=0;
  (rows||[]).forEach(function(r){if(!seen[r.h]){seen[r.h]=1;d++;}});
  return d;
}
function applyPanel22(){
  var els=ffEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel22==="table"?"":"none";
  if(els.data)els.data.style.display=panel22==="graph"?"":"none";
  var dock=document.getElementById("fs22Dock"),main=document.getElementById("fs22Main"),
      scrim=document.getElementById("fs22Scrim"),bT=document.getElementById("fs22BtnTable"),
      bG=document.getElementById("fs22BtnGraph"),title=document.getElementById("fs22DockTitle");
  if(dock)dock.classList.toggle("open",!!panel22);
  if(main)main.classList.toggle("dock-open",!!panel22);
  if(scrim)scrim.classList.toggle("open",!!panel22);
  if(bT){bT.classList.toggle("on",panel22==="table");bT.setAttribute("aria-pressed",panel22==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel22==="graph");bG.setAttribute("aria-pressed",panel22==="graph"?"true":"false");}
  if(title)title.textContent=panel22==="table"?TT("جدول القراءات","Readings table"):panel22==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail22(){
  var s=curSession22;if(!s||!s.bench||!Array.isArray(s.rows))return;
  var b=s.bench,rows=s.rows;
  try{
    var ex=exOf22(rows),dist=distinct22(rows);
    var prog=document.getElementById("fs22Prog");
    if(prog)prog.textContent=TT("قراءات ","Readings ")+NUM(rows.length)+TT(" · ارتفاعات مختلفة "," · distinct heights ")+NUM(dist)+" / "+NUM(6);
    /* Perf pass, as on the optics rails: the gates card and the
       lengths list are rebuilt only when their inputs actually
       changed (language, finished flag, clamp state, set length,
       or the learner's recorded rows). A swing frame changes none
       of them, so animation frames leave both panels untouched. */
    var railSig22=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+(b.magnet?1:0)+"|"+(b.falling?1:0)+"|"+(b.landed?1:0)+"|"+b.h
      +"|"+rows.map(function(r){return r.h+","+r.t;}).join(";");
    var gates=document.getElementById("fs22Gates");
    var list=document.getElementById("fs22Lengths");
    var railStale22=railSig22!==railSigCache22||gates!==railGatesEl22||list!==railListEl22;
    if(gates&&railStale22){
      var swRun=!!(s.sw&&s.sw.isRunning&&s.sw.isRunning());
      var grows=[
        [b.magnet
          ?TT("المغناطيس ممسك بالكرة عند الارتفاع المختار: السحب يضبط الارتفاع، وساعة الإيقاف لا تبدأ وهي ممسوكة","The magnet holds the ball at the chosen height: dragging sets the height, and the stopwatch cannot start while it is held")
          :b.falling
          ?TT("الكرة تهبط بزمن التجربة وساعة الإيقاف في يدك: أوقفها بضغطتك لحظة ملامسة الكرة الأرض","The ball is falling in experiment time and the stopwatch is in your hand: stop it with your tap at the instant the ball touches the ground")
          :b.landed
          ?TT("الكرة لامست الأرض: أوقف الساعة إن لم توقفها بعد ثم اضغط تسجيل القراءة","The ball has touched the ground: stop the watch if you have not yet, then press Record reading")
          :TT("المغناطيس مقطوع والكرة حرة: سجّل قراءتك الواقفة أو أعد تفعيل المغناطيس لتشغيل جديد","The magnet is cut and the ball is free: record your standing reading or re-arm the magnet for a new run"),!b.magnet],
        [TT("ارتفاعات مختلفة مسجلة ","Distinct heights recorded ")+NUM(dist)+" / "+NUM(5),dist>=5],
        [TT("الاستخراج مفتوح من قراءاتك","The extraction is open from your readings"),ex.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الرسم والاستخراج بعد فتح الاستخراج","Finishing is from the graph and extraction panel once the extraction opens"),!!s.finished||ex.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs22-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale22){
      var html="";
      if(!rows.length){
        html='<p class="fs22-lnote">'+TT("لا ارتفاعات مسجلة بعد. المدى المتاح على تدريج البرج من 0.40 m إلى 2.00 m بخطوات 0.05 m، ويلزم خمسة ارتفاعات مختلفة على الأقل لفتح الاستخراج.","No heights recorded yet. The range on the tower scale runs from 0.40 m to 2.00 m in steps of 0.05 m, and at least five different heights are required to open the extraction.")+"</p>";
      }else{
        var counts={};
        rows.forEach(function(r){counts[r.h]=(counts[r.h]||0)+1;});
        Object.keys(counts).map(Number).sort(function(a,c){return a-c;}).forEach(function(Lv){
          html+='<div class="fs22-lrow"><span class="grow" dir="ltr">h = '+Lv.toFixed(2)+' m</span><span class="fs22-lstat">'+TT("قراءات ","readings ")+NUM(counts[Lv])+"</span></div>";
        });
        html+='<p class="fs22-lnote">'+TT("ارتفاعات مختلفة ","Distinct heights ")+NUM(dist)+" / "+NUM(5)+TT(" · وزّع ارتفاعاتك على مدى البرج كله حتى يقوى خطك."," · spread your heights over the whole tower so your line is strong.")+"</p>";
      }
      list.innerHTML=html;
    }
    if(railStale22){railSigCache22=railSig22;railGatesEl22=gates;railListEl22=list;}
    var badge=document.getElementById("fs22TblCount");
    if(badge)badge.textContent=NUM(rows.length);
  }catch(e){}
}
function openOrbi22(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:987,button:0}));}catch(e){}
  });
}
function applyFs22(session){
  curSession22=session;
  var els=ffEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs22-shell")){refreshRail22();return;}
  panel22=null;
  document.body.classList.add("fs22");
  stage.classList.add("fs22-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs22-shell";
  var top=document.createElement("div");top.className="fs22-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs22-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs22-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs22-prog";prog.id="fs22Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs22-main";main.id="fs22Main";
  var railS=document.createElement("aside");railS.className="fs22-rail fs22-rail-stage";
  var card1=document.createElement("div");card1.className="fs22-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs22Gates";gates.className="fs22-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs22-card";
  var h2=document.createElement("h3");h2.textContent=TT("ارتفاعاتك المقاسة","Your measured heights");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs22Lengths";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs22-centre";
  centre.appendChild(els.scene);
  var ctl=document.createElement("div");ctl.className="fs22-ctl";
  if(els.swWrap)ctl.appendChild(els.swWrap);
  if(els.rel)ctl.appendChild(els.rel);
  if(els.rec)ctl.appendChild(els.rec);
  centre.appendChild(ctl);
  if(els.hline)centre.appendChild(els.hline);
  if(els.note)centre.appendChild(els.note);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs22-rail fs22-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs22-tool";bT.id="fs22BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs22-badge";badge.id="fs22TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel22=panel22==="table"?null:"table";applyPanel22();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs22-tool";bG.id="fs22BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel22=panel22==="graph"?null:"graph";applyPanel22();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs22-orbi";orbi.id="fs22OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs22-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi22;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs22-dock";dock.id="fs22Dock";
  var dhead=document.createElement("div");dhead.className="fs22-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs22DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs22-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel22=null;applyPanel22();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs22-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel22=null;applyPanel22();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs22-scrim";scrim.id="fs22Scrim";
  scrim.onclick=function(){panel22=null;applyPanel22();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel22();
  refreshRail22();
  if(railObs22){try{railObs22.disconnect();}catch(e){}railObs22=null;}
  if(window.MutationObserver){
    railObs22=new MutationObserver(function(){
      if(railRaf22)return;railRaf22=true;
      requestAnimationFrame(function(){railRaf22=false;refreshRail22();});
    });
    if(els.state)railObs22.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs22.observe(els.tbl,{childList:true,subtree:true});
  }
}
function teardown22(){
  document.body.classList.remove("fs22");
  panel22=null;curSession22=null;railSigCache22=null;railGatesEl22=null;railListEl22=null;
  if(railObs22){try{railObs22.disconnect();}catch(e){}railObs22=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel22){panel22=null;applyPanel22();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs22=applyWorkspace;
    applyWorkspace=function(session){
      if(is22Session(session)){try{applyFs22(session);return;}catch(e){}}
      return prevWs22.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep22=showExpStep;
    showExpStep=function(step){var r=prevStep22.apply(this,arguments);try{if(step!=="lab")teardown22();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr22=showScreen;
    showScreen=function(id){var r=prevScr22.apply(this,arguments);try{if(id!=="scr-exp")teardown22();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns22=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns22.apply(this,arguments);try{teardown22();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs22=openExp;
    openExp=function(n){var r=prevOpenFs22.apply(this,arguments);try{if(+n!==21)teardown22();}catch(e){}return r;};
  }
}catch(e){}
})();
