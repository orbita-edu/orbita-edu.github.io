
"use strict";
/* =====================================================================
   Exp 65 ONLY (Lab System V2, eighteenth conversion and the third
   of the mechanics specialty): the fullscreen workspace, mirroring
   the shipped mechanics shells of Experiments 21, 22 and 23.
   Additive and confined to experiment 65: it wraps the desktop
   workspace hook so that, for this bench alone, the stage is
   rebuilt as a fullscreen three-zone workspace: a slim top bar
   (exit, title, counted chip), a stage/gates/masses rail, the
   bench scene centred as large as the viewport allows with the
   bench's own mode, mass and shelf chips, its stopwatch row, its
   release and wind controls and the record button under it, a
   tools rail (table and graph panel buttons, instructions, a
   compact Orbi entry), and the bench's own table and graph
   blocks re-homed as panels: a dock beside the bench on desktop,
   a bottom sheet on mobile. The bench engine (LAB_FLY, fwRun,
   fwYX, fwSlope, fwSceneSVG, buildFlyBench, paintFlyData, the
   gates, tolerances, scoring and extraction) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same table and
   graph through the same paint path. This bench has no samples
   by nature (the unknown is the moment of inertia of this one
   wheel), so the second rail card lists only the learner's own
   recorded masses and the check row state, read from the
   learner's own rows: it never names, computes or displays any
   value the bench keeps hidden, and the true I appears only
   where the bench itself states it, inside its own extraction.
   Every other experiment keeps the existing workspace exactly
   as it is, and leaving the lab removes the body class that
   scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel65=null,curSession65=null,railObs65=null,railRaf65=false,railSigCache65=null,railGatesEl65=null,railListEl65=null;
function L65(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L65(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is65Session(s){return !!(s&&s.exp&&s.exp.n===65);}
function flyEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  var watch=st.querySelector("#fwWatch"),rel=st.querySelector("#fwRelease");
  return {stage:st,scene:st.querySelector("#fwScene"),state:st.querySelector("#fwState"),
    read:st.querySelector("#fwRead"),modes:st.querySelector("#fwModes"),masses:st.querySelector("#fwMasses"),
    shelf:st.querySelector("#fwShelfRow"),watchRow:watch?watch.parentNode:null,actRow:rel?rel.parentNode:null,
    tbl:st.querySelector("#fwPaneT"),data:st.querySelector("#fwPaneG"),
    hint:st.querySelector("#fwHint"),rec:st.querySelector("#fwRec"),
    instr:st.querySelector("#labInstrBtn")};
}

function exOf65(s){
  try{
    if(window.ORB_LAB_65&&typeof window.ORB_LAB_65.extract==="function")return window.ORB_LAB_65.extract(s.rows,s.check||null);
  }catch(e){}
  return {ok:false,distinct:distinct65(s?s.rows:[])};
}

function distinct65(rows){
  var seen={},d=0;
  (rows||[]).forEach(function(r){if(!seen[r.m]){seen[r.m]=1;d++;}});
  return d;
}

function applyPanel65(){
  var els=flyEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel65==="table"?"":"none";
  if(els.data)els.data.style.display=panel65==="graph"?"":"none";
  var dock=document.getElementById("fs65Dock"),main=document.getElementById("fs65Main"),
      scrim=document.getElementById("fs65Scrim"),bT=document.getElementById("fs65BtnTable"),
      bG=document.getElementById("fs65BtnGraph"),title=document.getElementById("fs65DockTitle");
  if(dock)dock.classList.toggle("open",!!panel65);
  if(main)main.classList.toggle("dock-open",!!panel65);
  if(scrim)scrim.classList.toggle("open",!!panel65);
  if(bT){bT.classList.toggle("on",panel65==="table");bT.setAttribute("aria-pressed",panel65==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel65==="graph");bG.setAttribute("aria-pressed",panel65==="graph"?"true":"false");}
  if(title)title.textContent=panel65==="table"?TT("جدول القراءات","Readings table"):panel65==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail65(){
  var s=curSession65;if(!s||!s.bench||!Array.isArray(s.rows))return;
  var b=s.bench,rows=s.rows;
  try{
    var ex=exOf65(s),dist=distinct65(rows);
    var prog=document.getElementById("fs65Prog");
    if(prog)prog.textContent=TT("صفوف ","Rows ")+NUM(rows.length)+TT(" · كتل مختلفة "," · distinct masses ")+NUM(dist)+" / "+NUM(6)+TT(" · التحقق "," · check ")+(s.check?TT("مسجل","recorded"):TT("غير مسجل","not recorded"));
    var railSig65=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+b.mode+"|"+b.mass+"|"+b.shelf+"|"+b.phase+"|"+b.watch.state+"|"+(b.watch.lap==null?0:1)+"|"+(s.check?1:0)
      +"|"+rows.map(function(r){return r.m+","+r.t;}).join(";");
    var gates=document.getElementById("fs65Gates");
    var list=document.getElementById("fs65Masses");
    var railStale65=railSig65!==railSigCache65||gates!==railGatesEl65||list!==railListEl65;
    if(gates&&railStale65){
      var runReady=b.phase==="stopped"&&b.watch.state==="done"&&b.watch.lap!=null;
      var grows=[
        [b.phase==="wound"
          ?TT("المنصة جاهزة: الخيط ملفوف بالكامل والدبوس في موضعه والساعة والعدّاد مصفّران","The bench is ready: the cord is fully wound, the pin is in place and the watch and counter are zeroed")
          :b.phase==="falling"
          ?TT("التشغيل جارٍ: الكتلة تسقط والساعة تعمل من نفسها مع الإفلات","A run is in progress: the mass is falling and the watch is running by itself from the release")
          :b.phase==="rundown"
          ?TT("التشغيل جارٍ: انفصل الخيط والعجلة تتباطأ وحدها بالاحتكاك","A run is in progress: the cord has detached and the wheel is running down alone under friction")
          :b.phase==="winding"
          ?TT("جارٍ إعادة لفّ الخيط بالضغط المطوّل: التشغيل السابق انتهى دون تسجيل ما لم يكن قد سُجّل","The cord is being wound back by press and hold: the previous run ended unrecorded unless it was recorded")
          :TT("التشغيل اكتمل بوقوف العجلة التام: قراءات ساعتك والعدّاد واقفة كما تظهر","The run is complete with the wheel fully at rest: your watch and counter readings stand as displayed"),b.phase==="wound"||b.phase==="stopped"],
        [runReady
          ?TT("قراءات واقفة جاهزة للختم: زمن سقوط مفصول ولفات عدّاد واقفة وساعة موقوفة","Standing readings ready to stamp: a lapped fall time, standing counter revolutions and a stopped watch")
          :b.phase==="stopped"&&b.watch.state!=="done"
          ?TT("العجلة واقفة لكن الساعة ما زالت تعمل: أوقفها بزر الإيقاف قبل التسجيل","The wheel is at rest but the watch is still running: stop it with the stop button before recording")
          :b.phase==="stopped"&&b.watch.lap==null
          ?TT("لا زمن سقوط لهذا التشغيل: لم يُضغط LAP عند الانفصال، فأعد اللف وكرر التشغيل","This run has no fall time: LAP was not pressed at detachment, so wind back up and repeat the run")
          :TT("لا قراءات واقفة بعد: اسحب الدبوس وافصل الساعة عند الانفصال واترك العجلة حتى تقف","No standing readings yet: pull the pin, lap the watch at detachment and let the wheel come to rest"),runReady],
        [TT("كتل مختلفة في المرحلة الأولى ","Distinct masses in stage 1 ")+NUM(dist)+" / "+NUM(6),dist>=6],
        [TT("الاستخراج مفتوح من قراءاتك","The extraction is open from your readings"),ex.ok],
        [s.check
          ?TT("صف التحقق مسجل عند ارتفاع مختلف","The check row is recorded at a different height")
          :TT("صف التحقق غير مسجل بعد: كتلة مسجلة عند ارتفاع مختلف في وضع المرحلة الثانية","The check row is not recorded yet: a recorded mass at a different height in stage 2 mode"),!!s.check],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الرسم والاستخراج بعد فتح الاستخراج وتسجيل صف التحقق","Finishing is from the graph and extraction panel once the extraction opens and the check row is recorded"),!!s.finished||(ex.ok&&!!s.check)]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs65-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale65){
      var html="";
      var MS=[0.5,1.0,1.5,2.0,2.5,3.0];
      MS.forEach(function(m){
        var has=rows.some(function(r){return r.m===m;});
        html+='<div class="fs65-lrow"><span class="grow" dir="ltr">'+m.toFixed(1)+" kg</span>"+'<span class="fs65-lstat">'+(has?TT("مسجلة","recorded"):TT("غير مسجلة","not recorded"))+"</span></div>";
      });
      html+='<p class="fs65-lnote">'+(s.check
        ?TT("صف التحقق مسجل عند ارتفاع ","The check row is recorded at a height of ")+s.check.h.toFixed(3)+" m"+TT(" للكتلة "," for the mass ")+s.check.m.toFixed(1)+" kg."
        :TT("لا صف تحقق بعد: بعد فتح الاستخراج بدّل إلى وضع المرحلة الثانية وسجّل كتلة مسجلة عند ارتفاع مختلف.","No check row yet: once the extraction opens, switch to stage 2 mode and record a recorded mass at a different height."))+"</p>";
      list.innerHTML=html;
    }
    if(railStale65){railSigCache65=railSig65;railGatesEl65=gates;railListEl65=list;}
    var badge=document.getElementById("fs65TblCount");
    if(badge)badge.textContent=NUM(rows.length);
  }catch(e){}
}

function openOrbi65(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:987,button:0}));}catch(e){}
  });
}
function applyFs65(session){
  curSession65=session;
  var els=flyEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs65-shell")){refreshRail65();return;}
  panel65=null;
  document.body.classList.add("fs65");
  stage.classList.add("fs65-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs65-shell";
  var top=document.createElement("div");top.className="fs65-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs65-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs65-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs65-prog";prog.id="fs65Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs65-main";main.id="fs65Main";
  var railS=document.createElement("aside");railS.className="fs65-rail fs65-rail-stage";
  var card1=document.createElement("div");card1.className="fs65-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs65Gates";gates.className="fs65-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs65-card";
  var h2=document.createElement("h3");h2.textContent=TT("كتلك وصف التحقق","Your masses and the check row");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs65Masses";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs65-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  if(els.read)card3.appendChild(els.read);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs65-centre";
  centre.appendChild(els.scene);
  var ctl=document.createElement("div");ctl.className="fs65-ctl";
  if(els.modes)ctl.appendChild(els.modes);
  if(els.masses)ctl.appendChild(els.masses);
  if(els.shelf)ctl.appendChild(els.shelf);
  if(els.watchRow)ctl.appendChild(els.watchRow);
  if(els.actRow)ctl.appendChild(els.actRow);
  if(els.rec)ctl.appendChild(els.rec);
  centre.appendChild(ctl);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs65-rail fs65-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs65-tool";bT.id="fs65BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs65-badge";badge.id="fs65TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel65=panel65==="table"?null:"table";applyPanel65();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs65-tool";bG.id="fs65BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel65=panel65==="graph"?null:"graph";applyPanel65();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs65-orbi";orbi.id="fs65OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs65-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi65;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs65-dock";dock.id="fs65Dock";
  var dhead=document.createElement("div");dhead.className="fs65-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs65DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs65-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel65=null;applyPanel65();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs65-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel65=null;applyPanel65();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs65-scrim";scrim.id="fs65Scrim";
  scrim.onclick=function(){panel65=null;applyPanel65();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel65();
  refreshRail65();
  if(railObs65){try{railObs65.disconnect();}catch(e){}railObs65=null;}
  if(window.MutationObserver){
    railObs65=new MutationObserver(function(){
      if(railRaf65)return;railRaf65=true;
      requestAnimationFrame(function(){railRaf65=false;refreshRail65();});
    });
    if(els.state)railObs65.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs65.observe(els.tbl,{childList:true,subtree:true});
    if(els.read)railObs65.observe(els.read,{childList:true,characterData:true,subtree:true});
  }
}

function teardown65(){
  document.body.classList.remove("fs65");
  panel65=null;curSession65=null;railSigCache65=null;railGatesEl65=null;railListEl65=null;
  if(railObs65){try{railObs65.disconnect();}catch(e){}railObs65=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel65){panel65=null;applyPanel65();}
});
/* The bench's own delete-row path rebuilds the stage through
   its builder; when that happens under the fullscreen shell,
   re-apply the shell around the rebuilt bench (the same hook
   the platform itself uses), so the workspace survives the
   bench's own repaint paths untouched. */
if(window.MutationObserver){
  var shellObs65=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs65"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#fwScene")&&!st.querySelector(".fs65-shell")&&curSession65)applyFs65(curSession65);
    }catch(e){}
  });
  var stageRootFs65=document.getElementById("expStage");
  if(stageRootFs65)shellObs65.observe(stageRootFs65,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs65=applyWorkspace;
    applyWorkspace=function(session){
      if(is65Session(session)){try{applyFs65(session);return;}catch(e){}}
      return prevWs65.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep65=showExpStep;
    showExpStep=function(step){var r=prevStep65.apply(this,arguments);try{if(step!=="lab")teardown65();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr65=showScreen;
    showScreen=function(id){var r=prevScr65.apply(this,arguments);try{if(id!=="scr-exp")teardown65();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns65=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns65.apply(this,arguments);try{teardown65();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs65=openExp;
    openExp=function(n){var r=prevOpenFs65.apply(this,arguments);try{if(+n!==65)teardown65();}catch(e){}return r;};
  }
}catch(e){}
})();
