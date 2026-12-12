
"use strict";
/* =====================================================================
   Exp 66 ONLY (Lab System V2, nineteenth conversion and the fourth
   of the mechanics specialty): the fullscreen workspace, mirroring
   the shipped mechanics shells of Experiments 21, 22, 23 and 65.
   Additive and confined to experiment 66: it wraps the desktop
   workspace hook so that, for this bench alone, the stage is
   rebuilt as a fullscreen three-zone workspace: a slim top bar
   (exit, title, counted chip), a stage/gates/positions rail, the
   bench scene centred as large as the viewport allows with the
   bench's own stopwatch row, its stop and reset controls and the
   record button under it, a tools rail (table and graph panel
   buttons, instructions, a compact Orbi entry), and the bench's
   own table and graph blocks re-homed as panels: a dock beside
   the bench on desktop, a bottom sheet on mobile. The bench
   engine (LAB_CPD, cpT, cpFit, cpGates, cp2SceneSVG,
   buildCp2Bench, paintCp2Data, the gates, tolerances, scoring
   and extraction) is not touched: every node the builder creates
   is only re-parented, never rebuilt, and every reading still
   lands in the same table and graph through the same paint path.
   This bench has no samples by nature (its unknowns are the
   universal constant g itself and the radius of gyration of the
   one uniform bar, as with g in experiment 22), so the second
   rail card lists only the learner's own recorded hole positions,
   read from the learner's own rows: it never names, computes or
   displays any value the bench keeps hidden, and the true k
   appears only where the bench itself states it, inside its own
   extraction. Every other experiment keeps the existing workspace
   exactly as it is, and leaving the lab removes the body class
   that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel66=null,curSession66=null,railObs66=null,railRaf66=false,railSigCache66=null,railGatesEl66=null,railListEl66=null;
function L66(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L66(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is66Session(s){return !!(s&&s.exp&&s.exp.n===66);}
function cpEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  var watch=st.querySelector("#cp2Watch"),rec=st.querySelector("#cp2RecBtn");
  return {stage:st,scene:st.querySelector("#cp2Scene"),state:st.querySelector("#cp2Read"),
    watchRow:watch?watch.parentNode:null,btnRow:rec?rec.parentNode:null,
    tbl:st.querySelector("#cp2TblPanel"),data:st.querySelector("#cp2Data"),
    hint:st.querySelector("#cp2Hint"),rec:rec,stat:st.querySelector("#cp2Stat"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf66(s){
  try{
    if(window.ORB_LAB_66&&typeof window.ORB_LAB_66.extract==="function")return window.ORB_LAB_66.extract(s.rows);
  }catch(e){}
  return {ok:false,distinct:0,below:0,above:0};
}
function gatesOf66(s){
  var seen={},below=0,above=0;
  (s.rows||[]).forEach(function(r){if(!seen[r.h]){seen[r.h]=1;if(r.h<0.25)below++;if(r.h>0.33)above++;}});
  return {distinct:Object.keys(seen).length,below:below,above:above};
}
function applyPanel66(){
  var els=cpEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel66==="table"?"":"none";
  if(els.data)els.data.style.display=panel66==="graph"?"":"none";
  var dock=document.getElementById("fs66Dock"),main=document.getElementById("fs66Main"),
      scrim=document.getElementById("fs66Scrim"),bT=document.getElementById("fs66BtnTable"),
      bG=document.getElementById("fs66BtnGraph"),title=document.getElementById("fs66DockTitle");
  if(dock)dock.classList.toggle("open",!!panel66);
  if(main)main.classList.toggle("dock-open",!!panel66);
  if(scrim)scrim.classList.toggle("open",!!panel66);
  if(bT){bT.classList.toggle("on",panel66==="table");bT.setAttribute("aria-pressed",panel66==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel66==="graph");bG.setAttribute("aria-pressed",panel66==="graph"?"true":"false");}
  if(title)title.textContent=panel66==="table"?TT("جدول القراءات","Readings table"):panel66==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail66(){
  var s=curSession66;if(!s||!s.bench||!Array.isArray(s.rows))return;
  var b=s.bench,rows=s.rows;
  try{
    var ex=exOf66(s),g=gatesOf66(s);
    var prog=document.getElementById("fs66Prog");
    if(prog)prog.textContent=TT("صفوف ","Rows ")+NUM(rows.length)+TT(" · مواضع مختلفة "," · distinct positions ")+NUM(g.distinct)+" / "+NUM(6)+TT(" · تحت الأدنى "," · below ")+NUM(g.below)+TT(" · فوقه "," · above ")+NUM(g.above);
    var railSig66=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+b.phase+"|"+b.hole+"|"+b.watch.state+"|"+(b.stopCount==null?"-":b.stopCount)+"|"+b.count
      +"|"+rows.map(function(r){return r.h+","+r.t;}).join(";");
    var gates=document.getElementById("fs66Gates");
    var list=document.getElementById("fs66Holes");
    var stand=document.getElementById("fs66Stand");
    var railStale66=railSig66!==railSigCache66||gates!==railGatesEl66||list!==railListEl66;
    if(gates&&railStale66){
      var timingReady=b.phase==="stopped"&&b.stopCount===10;
      var grows=[
        [b.phase==="ready"
          ?TT("القضيب ساكن على الثقب الحالي: اسحبه وأفلته لبدء تشغيل","The bar rests on the current hole: pull it and release it to start a run")
          :b.phase==="pulled"
          ?TT("أنت تمسك القضيب مسحوبًا: أفلت المؤشر لبدء التأرجح والتوقيت معًا","You are holding the bar pulled: release the pointer to start the swing and the timing together")
          :b.phase==="swinging"
          ?TT("التشغيل جارٍ: القضيب يتأرجح والساعة تعمل من نفسها مع الإفلات والعدّاد يعدّ","A run is in progress: the bar is swinging, the watch is running by itself from the release and the counter is counting")
          :TT("التشغيل اكتمل بإيقافك الساعة: قراءة زمن العشر ذبذبات متجمدة كما تظهر","The run is complete with your stop of the watch: the frozen time of ten oscillations stands as displayed"),b.phase==="stopped"],
        [timingReady
          ?TT("توقيت واقف جاهز للختم: عشر ذبذبات كاملة تمامًا على العدّاد","A standing timing ready to stamp: exactly ten complete oscillations on the counter")
          :b.phase==="stopped"
          ?TT("الإيقاف لم يكن عند عشر ذبذبات كاملة: صفّر التشغيل وكرر التوقيت","The stop was not at ten complete oscillations: reset the run and repeat the timing")
          :TT("لا توقيت واقفًا بعد: أوقف الساعة لحظة إتمام العداد عشر ذبذبات كاملة","No standing timing yet: stop the watch at the instant the counter completes ten full oscillations"),timingReady],
        [TT("مواضع مختلفة ","Distinct positions ")+NUM(g.distinct)+" / "+NUM(5),g.distinct>=5],
        [TT("مواضع تحت الأدنى ","Positions below the minimum ")+NUM(g.below)+" / "+NUM(2),g.below>=2],
        [TT("مواضع فوق الأدنى ","Positions above the minimum ")+NUM(g.above)+" / "+NUM(2),g.above>=2],
        [TT("الاستخراج مفتوح من قراءاتك","The extraction is open from your readings"),ex.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الرسم والاستخراج بعد فتح الاستخراج","Finishing is from the graph and extraction panel once the extraction opens"),!!s.finished||ex.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs66-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale66){
      var HOLES=[0.05,0.10,0.15,0.20,0.25,0.30,0.35,0.40,0.45];
      var html="";
      HOLES.forEach(function(h){
        var row=rows.filter(function(r){return r.h===h;})[0];
        html+='<div class="fs66-lrow"><span class="grow" dir="ltr">h = '+(h*100).toFixed(0)+' cm</span><span class="fs66-lstat">'+(row?TT("مسجل","recorded"):TT("غير مسجل","not recorded"))+"</span></div>";
      });
      html+='<p class="fs66-lnote">'+TT("سجّل خمسة مواضع مختلفة على الأقل، اثنان تحت 25 cm واثنان فوق 33 cm، حتى يثبت خطك ميله ومقطعه من جانبي الأدنى.","Record at least five different positions, two below 25 cm and two above 33 cm, so your line fixes its slope and intercept from both sides of the minimum.")+"</p>";
      list.innerHTML=html;
    }
    if(stand&&railStale66){
      var wv=document.querySelector("#expStage #cp2Watch");
      stand.innerHTML='<p style="margin:0">'+TT("الثقب الحالي: ","Current hole: ")+"<b dir=\"ltr\">h = "+(b.hole*100).toFixed(0)+" cm</b><br>"
        +TT("ساعة الإيقاف: ","Stopwatch: ")+"<b dir=\"ltr\">"+(wv?wv.textContent:"0.00")+" s</b><br>"
        +TT("العدّاد: ","Counter: ")+(b.phase==="swinging"?NUM(b.count):(b.stopCount!=null?NUM(b.stopCount):NUM(0)))+" / "+NUM(10)+"</p>";
    }
    if(railStale66){railSigCache66=railSig66;railGatesEl66=gates;railListEl66=list;}
    var badge=document.getElementById("fs66TblCount");
    if(badge)badge.textContent=NUM(rows.length);
  }catch(e){}
}
function openOrbi66(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:986,button:0}));}catch(e){}
  });
}
function applyFs66(session){
  curSession66=session;
  var els=cpEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs66-shell")){refreshRail66();return;}
  panel66=null;
  document.body.classList.add("fs66");
  stage.classList.add("fs66-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs66-shell";
  var top=document.createElement("div");top.className="fs66-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs66-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs66-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs66-prog";prog.id="fs66Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs66-main";main.id="fs66Main";
  var railS=document.createElement("aside");railS.className="fs66-rail fs66-rail-stage";
  var card1=document.createElement("div");card1.className="fs66-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs66Gates";gates.className="fs66-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs66-card";
  var h2=document.createElement("h3");h2.textContent=TT("مواضع ثقوبك","Your hole positions");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs66Holes";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs66-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs66Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs66-centre";
  centre.appendChild(els.scene);
  var ctl=document.createElement("div");ctl.className="fs66-ctl";
  if(els.watchRow)ctl.appendChild(els.watchRow);
  if(els.btnRow)ctl.appendChild(els.btnRow);
  centre.appendChild(ctl);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs66-rail fs66-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs66-tool";bT.id="fs66BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs66-badge";badge.id="fs66TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel66=panel66==="table"?null:"table";applyPanel66();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs66-tool";bG.id="fs66BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel66=panel66==="graph"?null:"graph";applyPanel66();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs66-orbi";orbi.id="fs66OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs66-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi66;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs66-dock";dock.id="fs66Dock";
  var dhead=document.createElement("div");dhead.className="fs66-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs66DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs66-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel66=null;applyPanel66();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs66-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel66=null;applyPanel66();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs66-scrim";scrim.id="fs66Scrim";
  scrim.onclick=function(){panel66=null;applyPanel66();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel66();
  refreshRail66();
  if(railObs66){try{railObs66.disconnect();}catch(e){}railObs66=null;}
  if(window.MutationObserver){
    railObs66=new MutationObserver(function(){
      if(railRaf66)return;railRaf66=true;
      requestAnimationFrame(function(){railRaf66=false;refreshRail66();});
    });
    if(els.state)railObs66.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs66.observe(els.tbl,{childList:true,subtree:true});
  }
}
function teardown66(){
  document.body.classList.remove("fs66");
  panel66=null;curSession66=null;railSigCache66=null;railGatesEl66=null;railListEl66=null;
  if(railObs66){try{railObs66.disconnect();}catch(e){}railObs66=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel66){panel66=null;applyPanel66();}
});
if(window.MutationObserver){
  var shellObs66=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs66"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#cp2Scene")&&!st.querySelector(".fs66-shell")&&curSession66)applyFs66(curSession66);
    }catch(e){}
  });
  var stageRootFs66=document.getElementById("expStage");
  if(stageRootFs66)shellObs66.observe(stageRootFs66,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs66=applyWorkspace;
    applyWorkspace=function(session){
      if(is66Session(session)){try{applyFs66(session);return;}catch(e){}}
      return prevWs66.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep66=showExpStep;
    showExpStep=function(step){var r=prevStep66.apply(this,arguments);try{if(step!=="lab")teardown66();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr66=showScreen;
    showScreen=function(id){var r=prevScr66.apply(this,arguments);try{if(id!=="scr-exp")teardown66();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns66=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns66.apply(this,arguments);try{teardown66();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs66=openExp;
    openExp=function(n){var r=prevOpenFs66.apply(this,arguments);try{if(+n!==66)teardown66();}catch(e){}return r;};
  }
}catch(e){}
})();
