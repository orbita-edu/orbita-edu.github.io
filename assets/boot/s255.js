
"use strict";
/* =====================================================================
   Exp 21 ONLY (Lab System V2, fifteenth conversion and the first
   of the mechanics specialty): the fullscreen workspace, mirroring
   the shipped optics shells. Additive and confined to experiment
   21: it wraps the desktop workspace hook so that, for this bench
   alone, the stage is rebuilt as a fullscreen three-zone
   workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/lengths rail, the bench scene centred as large as
   the viewport allows with the kit stopwatch and the release and
   record buttons under it, a tools rail (table and graph panel
   buttons, instructions, a compact Orbi entry), and the bench's
   own table and graph blocks re-homed as panels: a dock beside
   the bench on desktop, a bottom sheet on mobile. The bench
   engine (LAB_PEND, pendT, pendPos, pendSceneSVG, buildPendBench,
   paintPendData, the gates, tolerances, scoring and extraction)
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
var panel21=null,curSession21=null,railObs21=null,railRaf21=false,railSigCache21=null,railGatesEl21=null,railListEl21=null;
function L21(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L21(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is21Session(s){return !!(s&&s.exp&&s.exp.n===21);}
function pdEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#pdScene"),state:st.querySelector("#pdState"),
    tbl:st.querySelector("#pdPaneT"),data:st.querySelector("#pdPaneG"),
    hint:st.querySelector("#pdHint"),rec:st.querySelector("#pdRecord"),
    rel:st.querySelector("#pdRelease"),swWrap:st.querySelector("#pdSw"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf21(rows){
  try{
    if(window.ORB_LAB_21&&typeof window.ORB_LAB_21.extract==="function")return window.ORB_LAB_21.extract(rows);
  }catch(e){}
  var seen={},distinct=0;
  (rows||[]).forEach(function(r){if(!seen[r.L]){seen[r.L]=1;distinct++;}});
  if(distinct<5)return {ok:false,distinct:distinct};
  var n=rows.length,sx=0,sy=0,sxx=0,sxy=0;
  rows.forEach(function(r){var x=r.L,y=r.T2;sx+=x;sy+=y;sxx+=x*x;sxy+=x*y;});
  var den=n*sxx-sx*sx;if(!den)return {ok:false,distinct:distinct};
  var slope=(n*sxy-sx*sy)/den;if(!(slope>0))return {ok:false,distinct:distinct};
  return {ok:true,distinct:distinct,slope:slope};
}
function distinct21(rows){
  var seen={},d=0;
  (rows||[]).forEach(function(r){if(!seen[r.L]){seen[r.L]=1;d++;}});
  return d;
}
function applyPanel21(){
  var els=pdEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel21==="table"?"":"none";
  if(els.data)els.data.style.display=panel21==="graph"?"":"none";
  var dock=document.getElementById("fs21Dock"),main=document.getElementById("fs21Main"),
      scrim=document.getElementById("fs21Scrim"),bT=document.getElementById("fs21BtnTable"),
      bG=document.getElementById("fs21BtnGraph"),title=document.getElementById("fs21DockTitle");
  if(dock)dock.classList.toggle("open",!!panel21);
  if(main)main.classList.toggle("dock-open",!!panel21);
  if(scrim)scrim.classList.toggle("open",!!panel21);
  if(bT){bT.classList.toggle("on",panel21==="table");bT.setAttribute("aria-pressed",panel21==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel21==="graph");bG.setAttribute("aria-pressed",panel21==="graph"?"true":"false");}
  if(title)title.textContent=panel21==="table"?TT("جدول القراءات","Readings table"):panel21==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail21(){
  var s=curSession21;if(!s||!s.bench||!Array.isArray(s.rows))return;
  var b=s.bench,rows=s.rows;
  try{
    var ex=exOf21(rows),dist=distinct21(rows);
    var prog=document.getElementById("fs21Prog");
    if(prog)prog.textContent=TT("قراءات ","Readings ")+NUM(rows.length)+TT(" · أطوال مختلفة "," · distinct lengths ")+NUM(dist)+" / "+NUM(6);
    /* Perf pass, as on the optics rails: the gates card and the
       lengths list are rebuilt only when their inputs actually
       changed (language, finished flag, clamp state, set length,
       or the learner's recorded rows). A swing frame changes none
       of them, so animation frames leave both panels untouched. */
    var railSig21=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+(b.held?1:0)+"|"+b.L
      +"|"+rows.map(function(r){return r.L+","+r.t;}).join(";");
    var gates=document.getElementById("fs21Gates");
    var list=document.getElementById("fs21Lengths");
    var railStale21=railSig21!==railSigCache21||gates!==railGatesEl21||list!==railListEl21;
    if(gates&&railStale21){
      var swRun=!!(s.sw&&s.sw.isRunning&&s.sw.isRunning());
      var grows=[
        [b.held
          ?TT("الماسك ممسك بالكرة عند وضع البداية: السحب يضبط الطول، وساعة الإيقاف لا تبدأ وهي ممسوكة","The clamp grips the bob at its start position: dragging sets the length, and the stopwatch cannot start while it is held")
          :swRun
          ?TT("الكرة تتأرجح وساعة الإيقاف تعمل بضغطاتك: عُدّ ١٠ ذبذبات كاملة وأوقفها عند أدنى نقطة","The bob is swinging and the stopwatch is running on your taps: count 10 complete oscillations and stop it at the lowest point")
          :TT("الكرة تتأرجح والماسك مفتوح: شغّل الساعة عند مرورها بأدنى نقطة","The bob is swinging and the clamp is open: start the watch as it passes the lowest point"),!b.held],
        [TT("أطوال مختلفة مسجلة ","Distinct lengths recorded ")+NUM(dist)+" / "+NUM(5),dist>=5],
        [TT("الاستخراج مفتوح من قراءاتك","The extraction is open from your readings"),ex.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الرسم والاستخراج بعد فتح الاستخراج","Finishing is from the graph and extraction panel once the extraction opens"),!!s.finished||ex.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs21-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale21){
      var html="";
      if(!rows.length){
        html='<p class="fs21-lnote">'+TT("لا أطوال مسجلة بعد. المدى المتاح على المسطرة من 0.20 m إلى 2.00 m بخطوات 0.05 m، ويلزم خمسة أطوال مختلفة على الأقل لفتح الاستخراج.","No lengths recorded yet. The range on the ruler runs from 0.20 m to 2.00 m in steps of 0.05 m, and at least five different lengths are required to open the extraction.")+"</p>";
      }else{
        var counts={};
        rows.forEach(function(r){counts[r.L]=(counts[r.L]||0)+1;});
        Object.keys(counts).map(Number).sort(function(a,c){return a-c;}).forEach(function(Lv){
          html+='<div class="fs21-lrow"><span class="grow" dir="ltr">L = '+Lv.toFixed(2)+' m</span><span class="fs21-lstat">'+TT("قراءات ","readings ")+NUM(counts[Lv])+"</span></div>";
        });
        html+='<p class="fs21-lnote">'+TT("أطوال مختلفة ","Distinct lengths ")+NUM(dist)+" / "+NUM(5)+TT(" · وزّع أطوالك على المدى كله حتى يقوى خطك."," · spread your lengths over the whole range so your line is strong.")+"</p>";
      }
      list.innerHTML=html;
    }
    if(railStale21){railSigCache21=railSig21;railGatesEl21=gates;railListEl21=list;}
    var badge=document.getElementById("fs21TblCount");
    if(badge)badge.textContent=NUM(rows.length);
  }catch(e){}
}
function openOrbi21(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:987,button:0}));}catch(e){}
  });
}
function applyFs21(session){
  curSession21=session;
  var els=pdEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs21-shell")){refreshRail21();return;}
  panel21=null;
  document.body.classList.add("fs21");
  stage.classList.add("fs21-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs21-shell";
  var top=document.createElement("div");top.className="fs21-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs21-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs21-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs21-prog";prog.id="fs21Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs21-main";main.id="fs21Main";
  var railS=document.createElement("aside");railS.className="fs21-rail fs21-rail-stage";
  var card1=document.createElement("div");card1.className="fs21-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs21Gates";gates.className="fs21-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs21-card";
  var h2=document.createElement("h3");h2.textContent=TT("أطوالك المقاسة","Your measured lengths");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs21Lengths";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs21-centre";
  centre.appendChild(els.scene);
  var ctl=document.createElement("div");ctl.className="fs21-ctl";
  if(els.swWrap)ctl.appendChild(els.swWrap);
  if(els.rel)ctl.appendChild(els.rel);
  if(els.rec)ctl.appendChild(els.rec);
  centre.appendChild(ctl);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs21-rail fs21-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs21-tool";bT.id="fs21BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs21-badge";badge.id="fs21TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel21=panel21==="table"?null:"table";applyPanel21();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs21-tool";bG.id="fs21BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel21=panel21==="graph"?null:"graph";applyPanel21();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs21-orbi";orbi.id="fs21OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs21-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi21;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs21-dock";dock.id="fs21Dock";
  var dhead=document.createElement("div");dhead.className="fs21-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs21DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs21-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel21=null;applyPanel21();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs21-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel21=null;applyPanel21();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs21-scrim";scrim.id="fs21Scrim";
  scrim.onclick=function(){panel21=null;applyPanel21();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel21();
  refreshRail21();
  if(railObs21){try{railObs21.disconnect();}catch(e){}railObs21=null;}
  if(window.MutationObserver){
    railObs21=new MutationObserver(function(){
      if(railRaf21)return;railRaf21=true;
      requestAnimationFrame(function(){railRaf21=false;refreshRail21();});
    });
    if(els.state)railObs21.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs21.observe(els.tbl,{childList:true,subtree:true});
  }
}
function teardown21(){
  document.body.classList.remove("fs21");
  panel21=null;curSession21=null;railSigCache21=null;railGatesEl21=null;railListEl21=null;
  if(railObs21){try{railObs21.disconnect();}catch(e){}railObs21=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel21){panel21=null;applyPanel21();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs21=applyWorkspace;
    applyWorkspace=function(session){
      if(is21Session(session)){try{applyFs21(session);return;}catch(e){}}
      return prevWs21.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep21=showExpStep;
    showExpStep=function(step){var r=prevStep21.apply(this,arguments);try{if(step!=="lab")teardown21();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr21=showScreen;
    showScreen=function(id){var r=prevScr21.apply(this,arguments);try{if(id!=="scr-exp")teardown21();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns21=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns21.apply(this,arguments);try{teardown21();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs21=openExp;
    openExp=function(n){var r=prevOpenFs21.apply(this,arguments);try{if(+n!==21)teardown21();}catch(e){}return r;};
  }
}catch(e){}
})();
