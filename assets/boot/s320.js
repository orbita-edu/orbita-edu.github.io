
"use strict";
/* =====================================================================
   Exp 27 ONLY (Lab System V2, twenty-eighth conversion and the
   eighth of the electricity specialty): the fullscreen
   workspace, mirroring the shipped shells of Experiments 11,
   12, 16, 17, 18, 19 and 26. Additive and confined to experiment
   27: it wraps the desktop workspace hook so that, for this
   bench alone, the stage is rebuilt as a fullscreen three-zone
   workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/samples rail, the bench scene centred as large
   as the viewport allows with the record button and the hint
   under it, a tools rail (table and graph/extraction panel
   buttons, instructions, a compact Orbi entry), and the
   bench's own data block re-homed as a panel: a dock beside
   the bench on desktop, a bottom sheet on mobile, the table
   and graph buttons opening the same dock scrolled to their
   own section of the bench's block. The bench engine (LAB_RLC,
   rlcTrueI, rlcAutoVd, rlcRowErrPct, rlcHalfPower, rlcFreq,
   buildRlc2Bench, paintRlc2Data, the gates, tolerances,
   scoring and extraction) is not touched: every node the
   builder creates is only re-parented, never rebuilt, and
   every reading still lands in the same rows, graph,
   extraction and score through the same paint path. The
   samples rail lists only what the bench itself states openly
   and what the learner's own work shows (the sample number,
   its recorded row count and its own measured peak current):
   the rail never displays a sample's hidden inductance or any
   value the learner has not read on the scope screen. Every
   other experiment keeps the existing workspace exactly as it
   is, and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel27=null,curSession27=null,railObs27=null,railRaf27=false,railSigCache27=null,railGatesEl27=null,railListEl27=null;
function L27(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L27(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is27Session(s){return !!(s&&s.exp&&s.exp.n===27);}
function rlcEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#rlc2Scene"),state:st.querySelector("#rlc2State"),
    settings:st.querySelector("#rlc2Settings"),
    data:st.querySelector("#rlc2Data"),hint:st.querySelector("#rlc2Hint"),
    rec:st.querySelector("#rlc2Record"),instr:st.querySelector("#labInstrBtn")};
}
function exOf27(b){
  try{
    if(window.ORB_LAB_27&&typeof window.ORB_LAB_27.extract==="function")return window.ORB_LAB_27.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null};
}
function calcOf27(b){
  try{
    if(window.ORB_LAB_27&&typeof window.ORB_LAB_27.calc==="function")return window.ORB_LAB_27.calc(b);
  }catch(e){}
  return null;
}
function scrollDock27(){
  if(!panel27)return;
  var db=document.getElementById("fs27DockBody");if(!db)return;
  var data=document.getElementById("rlc2Data");if(!data)return;
  var target=null;
  var h3s=data.querySelectorAll("h3");
  if(panel27==="table")target=h3s[0]||data;
  else if(panel27==="graph")target=h3s[h3s.length-1]||data;
  if(target){
    var top=target.getBoundingClientRect().top-db.getBoundingClientRect().top+db.scrollTop-6;
    db.scrollTop=Math.max(0,top);
  }
}
function applyPanel27(){
  var els=rlcEls();if(!els)return;
  var dock=document.getElementById("fs27Dock"),main=document.getElementById("fs27Main"),
      scrim=document.getElementById("fs27Scrim"),bT=document.getElementById("fs27BtnTable"),
      bG=document.getElementById("fs27BtnGraph"),title=document.getElementById("fs27DockTitle");
  if(dock)dock.classList.toggle("open",!!panel27);
  if(main)main.classList.toggle("dock-open",!!panel27);
  if(scrim)scrim.classList.toggle("open",!!panel27);
  if(bT){bT.classList.toggle("on",panel27==="table");bT.setAttribute("aria-pressed",panel27==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel27==="graph");bG.setAttribute("aria-pressed",panel27==="graph"?"true":"false");}
  if(title)title.textContent=panel27==="table"?TT("جدول القراءات","Readings table"):panel27==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
  if(panel27)setTimeout(scrollDock27,30);
}
function refreshRail27(){
  var s=curSession27;if(!s||!s.bench||!s.bench.samples)return;
  var b=s.bench;
  try{
    var c=calcOf27(b);if(!c)return;
    var ex=exOf27(b);
    var fit=ex.fitted||{rows:0,stage:"few",done:false};
    var prog=document.getElementById("fs27Prog");
    if(prog)prog.textContent=TT("قراءات مسجلة ","Recorded readings ")+NUM(fit.rows)+TT(" · العينة "," · sample ")+NUM(c.ix+1)+TT(" من 3"," of 3")+(fit.done?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig27=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+c.fEff+"|"+c.vd+"|"+c.guard+"|"+(c.errPct>3?1:0)
      +"|"+ex.samples.map(function(p){return p.rows+":"+p.stage;}).join(",");
    var gates=document.getElementById("fs27Gates");
    var list=document.getElementById("fs27Samples");
    var stand=document.getElementById("fs27Stand");
    var railStale27=railSig27!==railSigCache27||gates!==railGatesEl27||list!==railListEl27;
    if(gates&&railStale27){
      var grows=[
        [c.guard===""?TT("موجة مقاومة الاستشعار مقروءة عند الإعداد الحالي: قمتها داخل الشاشة ولا تقل عن قسم ونصف","The sense resistor wave is readable at the current setting: its peak is inside the screen and no less than one and a half divisions"):c.guard==="clip"?TT("الموجة تخرج عن الشاشة عند إعداد الفولت لكل قسم الحالي: أدر مفتاح الراسم الدوّار إلى إعداد أكبر حتى تراها كاملة","The wave runs off the screen at the current volts per division setting: turn the scope's rotary switch to a larger setting until you see it whole"):TT("الموجة أصغر من قسم ونصف عند الإعداد الحالي: أدر مفتاح الراسم الدوّار إلى إعداد أنعم حتى تكبر الموجة","The wave is smaller than one and a half divisions at the current setting: turn the scope's rotary switch to a finer setting until the wave grows"),c.guard===""],
        [c.errPct<=3?TT("تقريب 0.2 قسم عند هذا التردد والإعداد يبقي خطأ التيار داخل 3٪: التسجيل يقبل هنا","The 0.2 division rounding at this frequency and setting keeps the current's error within 3 percent: recording is accepted here"):TT("عند هذا التردد والإعداد بعينهما يحرّك تقريب 0.2 قسم وحده التيار أكثر من 3٪: التسجيل مرفوض هنا، حرّك التردد هرتزات قليلة بمقبض الضبط الدقيق أو غيّر الإعداد","At this exact frequency and setting the 0.2 division rounding alone would move the current by more than 3 percent: recording is refused here, so nudge the frequency by a few hertz with the fine tuning knob or change the setting"),c.errPct<=3],
        [fit.rows>=7?TT("صفوف مسجلة على العينة المركبة: ","Rows recorded on the fitted sample: ")+NUM(fit.rows)+TT(" (بلغت السبعة المطلوبة)"," (the required seven are reached)"):TT("صفوف مسجلة على العينة المركبة: ","Rows recorded on the fitted sample: ")+NUM(fit.rows)+TT(" من 7 على الأقل لفتح الاستخراج"," of at least 7 to unlock the extraction"),fit.rows>=7],
        [fit.stage==="edge"?TT("أعلى صف عند طرف مدى تردداتك: القمة لم تُحصر بعد، سجّل أبعد من ذلك الطرف","Your highest row is at the edge of your frequency range: the peak is not bracketed yet, record beyond that end"):fit.stage==="peakgap"?TT("القمة محصورة، لكن أعلى صف ليس مثبّتًا بصفوف ضمن 50 Hz من جانبيه","The peak is bracketed, but your highest row is not pinned by rows within 50 Hz on both of its sides"):fit.stage==="few"?TT("القمة تُحصر من الجانبين بعد اكتمال الصفوف السبعة","The peak is bracketed from both sides once the seven rows are complete"):TT("القمة محصورة ومثبّتة بصفوف قريبة من جانبيها","The peak is bracketed and pinned by close rows on both of its sides"),fit.stage!=="edge"&&fit.stage!=="peakgap"&&fit.stage!=="few"],
        [fit.stage==="half"?TT("التيار لم ينخفض بعد دون القمة مقسومة على الجذر التربيعي لاثنين في: ","The current has not yet fallen below the peak divided by the square root of two on: ")+(fit.missL&&fit.missR?TT("الجانبين","both sides"):fit.missL?TT("الجانب الأيسر","the left side"):TT("الجانب الأيمن","the right side")):fit.stage==="wide"?TT("نقطتا نصف القدرة موجودتان، لكن الاستيفاء في أحد الجانبين بين صفين متباعدين أكثر من 50 Hz","Both half power points exist, but on one side the interpolation is between two rows more than 50 Hz apart"):fit.done?TT("نقطتا نصف القدرة مستوفتان من صفوفك، بصفوف حول كل انخفاض لا تتباعد أكثر من 50 Hz","The two half power points are interpolated from your rows, with rows around each fall no more than 50 Hz apart"):TT("نقطتا نصف القدرة تظهران بعد حصر القمة وانخفاض التيار في الجانبين","The two half power points appear after the peak is bracketed and the current falls on both sides"),fit.done],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :fit.done?TT("الاستخراج محسوب من صفوفك على العينة المركبة: الإنهاء من لوحة الرسم والاستخراج","The extraction is computed from your rows on the fitted sample: finishing is from the graph and extraction panel")
          :TT("الاستخراج مقفل حتى تكتمل الشروط على عينة واحدة","The extraction is locked until the conditions are complete on one sample"),!!s.finished||fit.done]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs27-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale27){
      var html="";
      ex.samples.forEach(function(p,i){
        html+='<div class="fs27-lrow"><span class="grow">'+TT("العينة ","Sample ")+NUM(i+1)+TT(" · قراءات "," · readings ")+NUM(p.rows)+(p.rows?TT(" · أعلى تيار مقيس "," · measured peak current ")+p.Imax.toFixed(3)+" A":"")+'</span><span class="fs27-lstat">'+(p.done?TT("الاستخراج جاهز","extraction ready"):i===c.ix?TT("مركّبة الآن","fitted now"):TT("على الصينية","on the tray"))+"</span></div>";
      });
      html+='<p class="fs27-lnote">'+TT("ركّب أي عينة بلمسها على الصينية أعلى يسار المشهد، ولكل عينة قراءاتها ورسمها المحفوظة عند التبديل. أكمل الشروط على عينة واحدة واستخرج تردد رنينها وحثها الذاتي: إكمال أي عينة واحدة يحقق هدف التجربة.","Fit any sample by tapping it on the tray at the top left of the scene; each sample keeps its own readings and graph when you switch. Complete the conditions on one sample and extract its resonance frequency and inductance: completing any one sample achieves the goal of the experiment.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var tb="";try{if(typeof oscTbText==="function")tb=oscTbText(c.fEff);}catch(e){}
      stand.innerHTML='<p style="margin:0">'+TT("العينة المركبة: ","Fitted sample: ")+"<b>"+NUM(c.ix+1)+"</b>"+TT(" من 3"," of 3")+"<br>"
        +TT("التردد الفعّال: ","Effective frequency: ")+"<b dir=\"ltr\">"+c.fEff+" Hz</b>"+TT(" (خشن "," (coarse ")+"<b dir=\"ltr\">"+c.f+"</b>"+TT(" + دقيق "," + fine ")+"<b dir=\"ltr\">"+(c.fine>0?"+":"")+c.fine+"</b>)<br>"
        +TT("إعداد الراسم: ","Scope setting: ")+"<b dir=\"ltr\">"+c.vd+" V/div</b>"+TT(" عبر مقاومة الاستشعار وحدها"," across the sense resistor alone")+"<br>"
        +TT("قمة الموجة المعروضة الآن: ","Peak of the displayed wave now: ")+"<b dir=\"ltr\">"+c.amp.toFixed(1)+" div</b>"+TT(" · الملتقطة عند التسجيل "," · captured on recording ")+"<b dir=\"ltr\">"+c.d.toFixed(1)+" div</b>"
        +(tb?"<br>"+TT("قاعدة الزمن: ","Timebase: ")+"<b dir=\"ltr\">"+tb+"</b>":"")+"</p>";
    }
    if(railStale27){railSigCache27=railSig27;railGatesEl27=gates;railListEl27=list;}
    var badge=document.getElementById("fs27TblCount");
    if(badge)badge.textContent=NUM(fit.rows);
  }catch(e){}
}
function openOrbi27(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:927,button:0}));}catch(e){}
  });
}
function applyFs27(session){
  curSession27=session;
  var els=rlcEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs27-shell")){refreshRail27();return;}
  panel27=null;
  document.body.classList.add("fs27");
  stage.classList.add("fs27-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs27-shell";
  var top=document.createElement("div");top.className="fs27-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs27-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs27-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs27-prog";prog.id="fs27Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs27-main";main.id="fs27Main";
  var railS=document.createElement("aside");railS.className="fs27-rail fs27-rail-stage";
  var card1=document.createElement("div");card1.className="fs27-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs27Gates";gates.className="fs27-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs27-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات الملفات","Your coil samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs27Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs27-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs27Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs27-centre";
  if(els.settings)centre.appendChild(els.settings);
  centre.appendChild(els.scene);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs27-rail fs27-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs27-tool";bT.id="fs27BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs27-badge";badge.id="fs27TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel27=panel27==="table"?null:"table";applyPanel27();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs27-tool";bG.id="fs27BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel27=panel27==="graph"?null:"graph";applyPanel27();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs27-orbi";orbi.id="fs27OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs27-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi27;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs27-dock";dock.id="fs27Dock";
  var dhead=document.createElement("div");dhead.className="fs27-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs27DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs27-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel27=null;applyPanel27();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs27-dock-body";dbody.id="fs27DockBody";
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel27=null;applyPanel27();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs27-scrim";scrim.id="fs27Scrim";
  scrim.onclick=function(){panel27=null;applyPanel27();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel27();
  refreshRail27();
  if(railObs27){try{railObs27.disconnect();}catch(e){}railObs27=null;}
  if(window.MutationObserver){
    railObs27=new MutationObserver(function(){
      if(railRaf27)return;railRaf27=true;
      requestAnimationFrame(function(){railRaf27=false;refreshRail27();});
    });
    if(els.state)railObs27.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.data)railObs27.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs27.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown27(){
  document.body.classList.remove("fs27");
  panel27=null;curSession27=null;railSigCache27=null;railGatesEl27=null;railListEl27=null;
  if(railObs27){try{railObs27.disconnect();}catch(e){}railObs27=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel27){panel27=null;applyPanel27();}
});
if(window.MutationObserver){
  var shellObs27=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs27"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#rlc2Scene")&&!st.querySelector(".fs27-shell")&&curSession27)applyFs27(curSession27);
    }catch(e){}
  });
  var stageRootFs27=document.getElementById("expStage");
  if(stageRootFs27)shellObs27.observe(stageRootFs27,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs27=applyWorkspace;
    applyWorkspace=function(session){
      if(is27Session(session)){try{applyFs27(session);return;}catch(e){}}
      return prevWs27.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep27=showExpStep;
    showExpStep=function(step){var r=prevStep27.apply(this,arguments);try{if(step!=="lab")teardown27();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr27=showScreen;
    showScreen=function(id){var r=prevScr27.apply(this,arguments);try{if(id!=="scr-exp")teardown27();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns27=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns27.apply(this,arguments);try{teardown27();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs27=openExp;
    openExp=function(n){var r=prevOpenFs27.apply(this,arguments);try{if(+n!==27)teardown27();}catch(e){}return r;};
  }
}catch(e){}
})();
