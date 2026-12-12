
"use strict";
/* =====================================================================
   Exp 71 ONLY (Heat Batch 2): Orbi procedure guidance
   inside the Stefan-Boltzmann radiation workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 71 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej71=null,rejSeq71=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess71(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===71&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess71();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap71(){
  var s=sess71();if(!s)return null;
  var b=s.bench;
  if(typeof sb3Extract!=="function"||typeof sb3Smp!=="function"||typeof sb3State!=="function")return null;
  var sm=sb3Smp(b),ex=sb3Extract(sm.rows,sm),st=sb3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    power:st.power,setting:st.setting,shutter:st.shutter,settled:st.settled,
    dispT:st.dispT,V:st.V,base:!!sm.base,nextSetting:st.nextSetting,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    progress:(sm.base?1:0)+ex.gates.distinct,
    doneN:b.samples.filter(function(s2){return sb3Extract(s2.rows,s2).ok;}).length};
}
function gateName71(k){
  if(k==="repeat")return G("بوابة تكرار الدرجة (الدرجة محسوبة من قبل، فلا تضيف نقطة جديدة للرسم)","the repeated-setting gate (the setting is already counted, so it adds no new point to the graph)");
  if(k==="shutter")return G("بوابة الغالق المغلق (العمود لا يرى القرص فلا إشارة إشعاع تُقاس)","the closed-shutter gate (the thermopile cannot see the disc, so there is no radiation signal to measure)");
  if(k==="off")return G("بوابة السخّان المطفأ (القرص في حرارة الغرفة فلا صف تسخين يُسجَّل)","the heater-off gate (the disc is at room temperature, so there is no heating row to record)");
  if(k==="settling")return G("بوابة عدم الاستقرار (حرارة القرص ما زالت تتحرك فالقراءة لا تمثل الدرجة)","the settling gate (the disc temperature is still moving, so the reading does not represent the setting)");
  if(k==="hotbase")return G("بوابة الأساس الساخن (الأساس يُقاس والقرص في حرارة الغرفة فقط)","the hot-baseline gate (the baseline is measured with the disc at room temperature only)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الحالة)","the recording gate (the row was not accepted in this state)");
}
function gateRemedy71(k){
  if(k==="repeat")return G("العلاج إجرائي: هذه الدرجة محسوبة من قبل. اختر درجة أخرى متباعدة بمقبض السخّان أو من القائمة الجانبية، فالنقاط المتباعدة هي ما يحدد ميل الخط.","The remedy is procedural: this setting is already counted. Choose another well-spread setting with the heater knob or from the side menu, for well-spread points are what fix the slope of the line.");
  if(k==="shutter")return G("العلاج إجرائي: اسحب الغالق بيدك لفتحه حتى يرى العمود القرص، ثم اقرأ المللي فولتميتر وسجّل.","The remedy is procedural: drag the shutter open by hand so the thermopile sees the disc, then read the millivoltmeter and record.");
  if(k==="off")return G("العلاج إجرائي: شغّل السخّان بمفتاحه واختر درجة تسخين وانتظر استقرار حرارة القرص ثم سجّل.","The remedy is procedural: switch the heater on with its rocker, choose a heating setting, wait for the disc temperature to settle, then record.");
  if(k==="settling")return G("العلاج إجرائي: انتظر استقرار حرارة القرص على البيرومتر عند الدرجة المختارة ثم اقرأ وسجّل.","The remedy is procedural: wait for the disc temperature to settle on the pyrometer at the chosen setting, then read and record.");
  if(k==="hotbase")return G("العلاج إجرائي: أطفئ السخّان وانتظر عودة القرص إلى حرارة الغرفة ثم سجّل الأساس.","The remedy is procedural: switch the heater off, wait for the disc to return to room temperature, then record the baseline.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps71(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "المسافة قيد القياس: "+(sn.sm.d*100).toFixed(1)+" cm من 3 مسافات، ولكل مسافة أساسها وصفوفها واستخراجها محفوظة كما تركتها، وإكمال أي مسافة واحدة يكفي. هدفك ثابت ستيفان وبولتزمان σ من ميل رسم الإشارة الصافية ضد فرق القوى الرابعة.",
    "The distance in use: "+(sn.sm.d*100).toFixed(1)+" cm of 3 distances, and every distance keeps its own preserved baseline, rows and extraction exactly as you left them, and completing any one distance is enough. Your goal is the Stefan-Boltzmann constant σ from the slope of the net signal against the fourth-power difference.")});
  var stageTxt;
  if(!sn.base)stageTxt=G(
    "سجّل قراءة الأساس أولًا: السخّان مطفأ والقرص في حرارة الغرفة والغالق مفتوح، فالأساس ما يقرأه العمود من المحيط وحده ويُطرح من كل صف.",
    "Record the baseline first: heater off, disc at room temperature and shutter open, for the baseline is what the thermopile reads from the surroundings alone and is subtracted from every row.");
  else if(!sn.power)stageTxt=G(
    "الأساس مسجّل. شغّل السخّان بمفتاحه واختر درجة تسخين بمقبضه أو من القائمة الجانبية، وانتظر استقرار حرارة القرص على البيرومتر.",
    "The baseline is recorded. Switch the heater on with its rocker, choose a heating setting with its knob or from the side menu, and wait for the disc temperature to settle on the pyrometer.");
  else stageTxt=G(
    "السخّان يعمل عند الدرجة "+sn.setting+" وحرارة القرص "+Math.round(sn.dispT)+" °C وخرج العمود "+sn.V.toFixed(1)+" mV. افتح الغالق واقرأ الأداتين وسجّل الصف."+(sn.counted<6?" الدرجة المقترحة التالية "+sn.nextSetting+".":" الدرجات المقترحة كلها محسوبة."),
    "The heater runs at setting "+sn.setting+", the disc temperature is "+Math.round(sn.dispT)+" °C and the thermopile output is "+sn.V.toFixed(1)+" mV. Open the shutter, read the two instruments and record the row."+(sn.counted<6?" The next suggested setting is "+sn.nextSetting+".":" All the suggested settings are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej71?G(
    "آخر قياس رفضته "+gateName71(lastRej71.gate)+". "+gateRemedy71(lastRej71.gate),
    "Your last record was refused by "+gateName71(lastRej71.gate)+". "+gateRemedy71(lastRej71.gate))
    :G("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والغالق مغلق أو القرص يتحرك مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the shutter closed or the disc moving is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "درجات محسوبة "+sn.counted+" من 6، والأساس "+(sn.base?"مسجّل":"غير مسجّل")+"، ومسافات مكتملة "+sn.doneN+" من 3.",
    "Counted settings "+sn.counted+" of 6, the baseline "+(sn.base?"recorded":"not recorded")+", and distances complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بدرجته وحرارة قرصه وقراءة العمود وإشارته الصافية وفرق قواه الرابعة وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its setting, disc temperature, thermopile reading, net signal, fourth-power difference and status, counted or excluded with its cause beside it by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط الإشارة الصافية يعطي σ يساوي "+(ex.sig*1e8).toFixed(3)+"×10⁻⁸ W/m²/K⁴. افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the net signal line gives σ of "+(ex.sig*1e8).toFixed(3)+"×10⁻⁸ W/m²/K⁴. Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط الإشارة الصافية ضد فرق القوى الرابعة مرسومة من صفوفك، وخط الأصل يظهر مع النقاط الكافية. يفتح الاستخراج بأساس مسجّل وست درجات محسوبة بمدى 180 °C وأحدها عند 320 °C أو أكثر.",
       "Open the graph and extraction panel: the net signal points against the fourth-power difference are drawn from your rows, and the origin line appears with enough points. The extraction opens with a recorded baseline and six counted settings spanning 180 °C with one at 320 °C or more.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت σ للمسافة قيد القياس ويقارنه بالمقبول 5.67×10⁻⁸ ونسبة خطئه، وإكمال أي مسافة واحدة يكفي.",
    "The finish button in the graph and extraction panel fixes σ for the distance in use and compares it with the accepted 5.67×10⁻⁸ and its percentage error, and completing any one distance is enough.")});
  return steps;
}
function activeId71(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej71)return "reject";
  return "stage";
}
function sig71(sn){
  return [sn.ix,sn.power?1:0,sn.setting,sn.shutter?1:0,sn.settled?1:0,
    sn.base?1:0,sn.rowsN,sn.counted,sn.ex.ok?1:0,sn.finished?1:0,
    sn.doneN,rejSeq71].join("|");
}
function scheduleGuide71(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide71(false);});
}
function renderGuide71(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap71();if(!sn)return;
  var sg=sig71(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps71(sn),act=activeId71(sn),actIx=0;
  steps.forEach(function(st,i){if(st.id===act)actIx=i;});
  if(!gPinned||first){gIx=actIx;}
  else{
    var found=-1;
    steps.forEach(function(st,i){if(st.id===gCurId)found=i;});
    if(found>=0)gIx=found;else{gIx=actIx;gPinned=false;}
  }
  if(gIx<0)gIx=0;if(gIx>steps.length-1)gIx=steps.length-1;
  var cur=steps[gIx];gCurId=cur.id;
  gEls.title.textContent=G("إرشاد أوربي","Orbi guidance");
  gEls.count.textContent=G("خطوة ","Step ")+(gIx+1)+G(" من "," of ")+steps.length;
  gEls.text.textContent=cur.txt;
  gEls.prev.textContent=G("السابق","Previous");
  gEls.next.textContent=G("التالي","Next");
  gEls.ask.textContent=G("اسأل أوربي بحرية","Ask Orbi freely");
  gEls.close.setAttribute("aria-label",G("إغلاق الإرشاد","Close the guidance"));
  gEls.prev.disabled=gIx<=0;
  gEls.next.disabled=gIx>=steps.length-1;
  var showCur=gPinned&&cur.id!==act;
  gEls.cur.style.display=showCur?"":"none";
  gEls.cur.textContent=G("خطوتي الحالية الآن","My current step now");
  gEls.strip.classList.toggle("open",gOpen);
  if(gEls.scrim)gEls.scrim.classList.toggle("open",gOpen);
  var rb=document.getElementById("fs71OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide71(dir){
  var sn=snap71();if(!sn)return;
  var steps=steps71(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide71(true);
}
function openGuide71(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide71(true);
}
function closeGuide71(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide71(true);
}
function toggleGuide71(){
  if(!gEls)return;
  if(gOpen)closeGuide71("rail");else openGuide71();
}
function openPanel71(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip71(centre,shell){
  var strip=document.createElement("div");strip.className="fs71g-strip";strip.id="fs71Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs71g-img";
  var main=document.createElement("div");main.className="fs71g-main";
  var head=document.createElement("div");head.className="fs71g-head";
  var title=document.createElement("b");title.className="fs71g-title";
  var count=document.createElement("span");count.className="fs71g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs71g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs71g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs71g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs71g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs71g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs71g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs71g-btn fs71g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs71g-scrim";
  scrim.addEventListener("click",function(){closeGuide71("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide71(-1);});
  next.addEventListener("click",function(){navGuide71(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide71(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel71();});
  close.addEventListener("click",function(){closeGuide71("button");});
}
function ensureGuide71(){
  var shell=document.querySelector("#expStage .fs71-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs71OrbiBtn");
  if(rb&&!rb.getAttribute("data-g71")){
    rb.setAttribute("data-g71","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide71();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs71-centre");
  if(centre&&!centre.querySelector("#fs71Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip71(centre,shell);
    renderGuide71(true);
  }
  var stEl=document.getElementById("sb3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide71();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted sample
   recorded state before and after a press of the bench
   record button. A press that added a counted row
   landed; a press that added an excluded row was
   refused by the gate named on the row itself; a press
   that added nothing was refused before recording,
   with the cause read from the standing bench state.
   Row counts, causes and switch booleans only: no
   hidden value is read for display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#sb3Rec"))return;
  var sn0=snap71();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap71();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej71){lastRej71=null;rejSeq71++;}
      }else if(last&&last.cause){
        lastRej71={gate:last.cause,t:Date.now()};
        rejSeq71++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej71){lastRej71=null;rejSeq71++;}
    }
    else if(!sn1.finished){
      lastRej71={gate:!sn0.base?(sn0.power?"hotbase":"shutter"):!sn0.shutter?"shutter":!sn0.power||sn0.setting===0?"off":!sn0.settled?"settling":"repeat",t:Date.now()};
      rejSeq71++;
    }
    else if(lastRej71){lastRej71=null;rejSeq71++;}
    scheduleGuide71();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide71();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide71();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide71("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#sb3Rec"))scheduleGuide71();
});
try{ensureGuide71();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG71=applyLang;
    applyLang=function(l){
      var r=prevLangG71.apply(this,arguments);
      try{gSig="";ensureGuide71();renderGuide71(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
