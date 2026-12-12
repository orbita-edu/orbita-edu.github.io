
"use strict";
/* =====================================================================
   Exp 40 ONLY (Lab System V2, third conversion): Orbi inside the lab.
   The compact Orbi entry in the workspace rail now opens a guidance
   strip instead of jumping straight to the chat panel. The strip
   shows ONE step at a time, and every step text is generated at render
   time from the live state of this bench alone (the bench's own pure
   helpers over session.bench): which lamp configuration is in use,
   whether the lamp is on, which task the record button serves, the
   standing analyzer angle and grid orientation, which angles and
   verdicts are already recorded for this configuration, whether the
   standing angle already has a row, and the gate name of the last
   record press the bench declined (tracked by comparing the bench
   state before and after the press, never by reading a hidden
   value). Nothing here writes to the bench: opening, navigating and
   closing the strip only read state, so the bench snapshot is
   untouched by the strip (the only writes are the guidance usage
   events appended to session.guideLog, beside the bench state, never
   inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden true value (a configuration's
   unstated zero degree intensity I0), never says how far a standing
   position is from any target, and never fills or suggests a
   reading; the only standing readings it repeats are the ones the
   bench's own state line already displays, and the only recorded
   values it repeats are the learner's own rows and verdicts. The
   free-ask button opens the existing Orbi panel (the same shared
   conversation, whose bench-context answers read this same bench
   through the platform's live harvest), and guidance usage is logged
   on the session like other lab events. Only experiment 40 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej40=null,rejSeq40=0;
var CFG_NAMES=["A","B","C"];
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess40(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===40&&s.bench&&Array.isArray(s.bench.cfgs))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess40();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap40(){
  var s=sess40();if(!s)return null;
  var b=s.bench;
  if(typeof pl40Extract!=="function"||typeof pl40Cfg!=="function")return null;
  var cfg=pl40Cfg(b);
  if(!cfg)return null;
  var ex=pl40Extract(cfg);
  var vDone=[0,45,90].filter(function(g){return !!cfg.verdicts[g];});
  var vMissing=[0,45,90].filter(function(g){return !cfg.verdicts[g];});
  var standingRow=null;
  cfg.rows.forEach(function(r){if(r.th===(b.th||0))standingRow=r;});
  return {s:s,b:b,cfg:cfg,ex:ex,finished:!!s.finished,ix:b.ix||0,
    rowsN:cfg.rows.length,vDone:vDone,vMissing:vMissing,standingRow:standingRow,
    gangStated:[0,45,90].indexOf(b.gang||0)>=0,
    doneN:b.cfgs.filter(function(c){return pl40Extract(c).ok;}).length};
}
function gateName40(k){
  return k==="power"?G("بوابة المصباح","the lamp gate")
    :k==="orientation"?G("بوابة الاتجاه المعلن","the stated orientation gate")
    :G("بوابة اختيار الحكم","the verdict choice gate");
}
function steps40(sn){
  var b=sn.b,cfg=sn.cfg,ex=sn.ex;
  var steps=[];
  steps.push({id:"fit",txt:G(
    "الإعداد قيد القياس الآن: إعداد المصباح "+CFG_NAMES[sn.ix]+" من 3، وشدته عند صفر درجة غير معلنة وستقيسها أنت بنفسك من قراءاتك. كل إعداد يحتفظ بزواياه وأحكامه لو بدّلت بين الإعدادات ورجعت له بعد ذلك، وإكمال أي إعداد واحد يحقق هدف التجربة، والإعداد المعتمد عند الإنهاء هو قيد القياس وقت الضغط على زر الإنهاء.",
    "The configuration in use now: lamp configuration "+CFG_NAMES[sn.ix]+" of 3, its zero degree intensity unstated and you will measure it yourself from your own readings. Every configuration keeps its angles and verdicts if you swap configurations and come back to it later, completing any one configuration satisfies the goal of the experiment, and the configuration adopted at the finish is the one in use when you press the finish button.")});
  if(!b.power){
    steps.push({id:"power",txt:G(
      "المصباح مطفأ الآن: لا شعاع ولا قراءة على مقياس الإضاءة، ولا يقبل أي تسجيل وهو مطفأ. اضغط جسم المصباح في المشهد لتشغيله، فهذه هي خطوتك الأولى قبل أي قياس.",
      "The lamp is off now: no beam and no reading on the light meter, and no recording is accepted while it is off. Tap the lamp body in the scene to switch it on; this is your first step before any measurement.")});
  }
  if(b.task!=="grid"){
    steps.push({id:"angles",txt:G(
      "المهمة الحالية هي مرحلة زاوية المحلّل: دوّر المحلّل بسحب قرصه بيدك حول مركزه حتى يقف مؤشره على الزاوية التي تريدها على حلقة الدرجات المطبوعة حوله (خطوة التدريج 5 درجات وتُقدَّر الزاوية لأقرب درجة)، وراقب قراءة مقياس الإضاءة وهي تتبع موضع القرص نفسه. زوايا هذا الإعداد المسجلة حتى الآن: "+sn.rowsN+"، ويلزم سبع على الأقل موزعة على المدى كله من 0 إلى 90 درجة وبينها الزاويتان 0 و90 نفسيهما، فصف 90 درجة هو فحص التعامد.",
      "The current task is the analyzer angle stage: rotate the analyzer by dragging its disc by hand around its centre until its pointer stands at the angle you want on the printed degree ring around it (the scale steps are 5 degrees and the angle is estimated to the nearest degree), and watch the light meter reading follow the position of the disc itself. The recorded angles of this configuration so far: "+sn.rowsN+", and at least seven are required, spread over the whole range from 0 to 90 degrees and including the 0 and 90 degree angles themselves, for the 90 degree row is the crossed check.")});
  }
  if(b.task!=="grid"&&b.power){
    steps.push({id:"record",txt:sn.standingRow?G(
      "الزاوية الواقفة الآن "+(b.th||0)+"° مسجلة أصلًا لهذا الإعداد بقراءتك "+sn.standingRow.I+" لوكس: الضغط على زر التسجيل هنا يعيد ختم صفها بالزاوية والقراءة الواقفتين من جديد. دوّر القرص إلى زاوية غير مسجلة لتضيف صفًا جديدًا إلى جدولك.",
      "The standing angle of "+(b.th||0)+" degrees is already recorded for this configuration with your reading of "+sn.standingRow.I+" lux: pressing the record button here re-stamps its row with the standing angle and reading afresh. Turn the disc to an angle that is not recorded yet to add a new row to your table.")
      :G(
      "زر التسجيل الآن يخدم زاوية المحلّل: الضغط عليه يسجّل الزاوية الواقفة "+(b.th||0)+"° وقراءة مقياس الإضاءة عندها في جدول هذا الإعداد، مختومة بالزاوية التي وقف عندها القرص فعلًا.",
      "The record button now serves the analyzer angle: pressing it records the standing angle of "+(b.th||0)+" degrees and the light meter reading there in the table of this configuration, stamped with the angle the disc actually stood at.")});
  }
  if(b.task==="grid"){
    var gtxt;
    if(!sn.gangStated){
      gtxt=G(
        "المهمة الحالية هي مرحلة حكم الشبكة، والشبكة واقفة الآن عند "+(b.gang||0)+"° وهو ليس من الاتجاهات المعلنة: دوّر الشبكة بسحبها بيدك حتى تقف عند 0° أو 45° أو 90° بالضبط، فالأحكام تُسجَّل على الاتجاهات المعلنة وحدها.",
        "The current task is the grid verdict stage, and the grid now stands at "+(b.gang||0)+" degrees, which is not one of the stated orientations: rotate the grid by dragging it by hand until it stands at exactly 0, 45 or 90 degrees, for verdicts are recorded on the stated orientations only.");
    }else if(!b.verdictSel){
      gtxt=G(
        "الشبكة واقفة عند اتجاه معلن هو "+(b.gang||0)+"°: اقرأ لوحة المستقبِل الرقمية في المشهد، واختر حكمك من القائمة الجانبية (يمر، يمر جزئيًا، محجوب) حاكمًا من قراءة المستقبِل لا من شكل الشبكة، ثم اضغط زر التسجيل. الأحكام المسجلة لهذا الإعداد حتى الآن: "+ex.nV+" من 3.",
        "The grid stands at a stated orientation, "+(b.gang||0)+" degrees: read the digital receiver panel in the scene, choose your verdict in the side menu (passes, partly passes, blocked), judging from the receiver reading and not from the look of the grid, then press the record button. The verdicts recorded for this configuration so far: "+ex.nV+" of 3.");
    }else{
      gtxt=G(
        "الشبكة واقفة عند اتجاه معلن هو "+(b.gang||0)+"° وحكمك مختار: اضغط زر التسجيل فيُحفظ حكمك على هذا الاتجاه لهذا الإعداد مختومًا بقراءة المستقبِل عنده، ثم دوّر الشبكة إلى الاتجاه المعلن التالي واحكم من جديد. الأحكام المسجلة حتى الآن: "+ex.nV+" من 3.",
        "The grid stands at a stated orientation, "+(b.gang||0)+" degrees, and your verdict is chosen: press the record button and your verdict on this orientation is saved for this configuration, stamped with the receiver reading there, then rotate the grid to the next stated orientation and judge again. The verdicts recorded so far: "+ex.nV+" of 3.");
    }
    steps.push({id:"grid",txt:gtxt});
    if(!(sn.rowsN>=7&&ex.has0&&ex.has90)){
      steps.push({id:"backtoangles",txt:G(
        "تذكير بالمرحلة الأولى لهذا الإعداد: زواياه المسجلة "+sn.rowsN+" من 7 على الأقل"+(ex.has0?"":"، وصف 0° نفسه ناقص")+(ex.has90?"":"، وصف 90° نفسه ناقص")+". زر التسجيل الآن يخدم مهمة الشبكة المختارة في القائمة الجانبية، فبدّل المهمة منها حين تريد تسجيل زوايا.",
        "A reminder of stage 1 for this configuration: its recorded angles are "+sn.rowsN+" of at least 7"+(ex.has0?"":", and the 0 degree row itself is missing")+(ex.has90?"":", and the 90 degree row itself is missing")+". The record button now serves the grid task selected in the tasks panel at the top of the scene, so switch the task from that same panel when you want to record angles.")});
    }
  }
  if(lastRej40){
    var rk=lastRej40.gate;
    var remedy=rk==="power"?G("العلاج إجرائي: اضغط جسم المصباح في المشهد لتشغيله، ثم أعد المحاولة.","The remedy is procedural: tap the lamp body in the scene to switch it on, then try again.")
      :rk==="orientation"?G("العلاج إجرائي: دوّر الشبكة بسحبها حتى تقف عند أحد اتجاهاتها المعلنة بالضبط: 0° أو 45° أو 90°، ثم أعد المحاولة.","The remedy is procedural: rotate the grid by dragging it until it stands at exactly one of its stated orientations, 0, 45 or 90 degrees, then try again.")
      :G("العلاج إجرائي: اختر حكمك أولًا من القائمة الجانبية، حاكمًا من قراءة المستقبِل، ثم أعد المحاولة.","The remedy is procedural: choose your verdict first in the side menu, judging from the receiver reading, then try again.");
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل لك لم تُحفَظ كقياس، والسبب هو سبب البوابة نفسها: "+gateName40(rk)+". "+remedy,
      "Your last record press was not saved as a measurement, and the reason is the gate's own: "+gateName40(rk)+". "+remedy)});
  }
  var prog=G("تقدم هذا الإعداد: زوايا مسجلة "+sn.rowsN+" من 7 على الأقل (صف 0°: "+(ex.has0?"مسجل":"ناقص")+"، صف 90°: "+(ex.has90?"مسجل":"ناقص")+")، وأحكام شبكة "+ex.nV+" من 3.",
    "Progress of this configuration: "+sn.rowsN+" recorded angles of at least 7 (the 0 degree row: "+(ex.has0?"recorded":"missing")+", the 90 degree row: "+(ex.has90?"recorded":"missing")+"), and "+ex.nV+" grid verdicts of 3.");
  if(sn.vMissing.length)prog+=G(" والاتجاهات الناقصة أحكامها: "," And the orientations still missing their verdicts: ")+sn.vMissing.join("° · ")+"°.";
  if(ex.ok)prog+=G(" وبوابات استخراج هذا الإعداد اكتملت كلها."," And every gate of this configuration's extraction is now met.");
  steps.push({id:"progress",txt:prog});
  if(sn.rowsN>=2){
    steps.push({id:"plot",txt:G(
      "عندك "+sn.rowsN+" زوايا مسجلة، وهي كافية لرسم المنحنى: افتح لوحة «الرسم» من شريط الأدوات وشاهد الشدة مقابل مربع جيب تمام الزاوية، وكل نقطة فيه من قراءاتك أنت.",
      "You have "+sn.rowsN+" recorded angles, enough to draw the curve: open the Graph panel from the tools rail and watch the intensity against cos squared of the angle, every point of it from your own readings.")});
  }else{
    steps.push({id:"plot",txt:G(
      "الرسم يبدأ من زاويتين مسجلتين على الأقل: سجّل زاويتين مختلفتين أولًا، ثم افتح لوحة «الرسم» من شريط الأدوات.",
      "The graph starts from at least two recorded angles: record two different angles first, then open the Graph panel from the tools rail.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذا الإعداد اكتمل من قراءاتك: افتح لوحة «الرسم» واقرأ ميل خطك وقراءتك عند صفر درجة ونسبة الفرق بينهما وفحص التعامد عند 90° وتصحيح أحكامك الثلاثة، وقارن بنفسك.",
    "The extraction of this configuration is complete from your readings: open the Graph panel and read the slope of your line, your reading at zero degrees, the percentage difference between them, the crossed check at 90 degrees and the marking of your three verdicts, and compare for yourself.")
    :G(
    "الاستخراج مقفول لهذا الإعداد حتى تكتمل زواياه السبع بينها صفا 0° و90° وأحكامه الثلاثة، وعندما يفتح يُحسب من قراءاتك أنت داخل لوحة الرسم والاستخراج: ميل خط شدتك مقابل مربع جيب التمام يُقارن بالشدة التي قرأتها أنت عند صفر درجة، لا بقيمة جاهزة.",
    "The extraction is locked for this configuration until its seven angles, including the 0 and 90 degree rows, and its three verdicts are complete, and when it opens it is computed from your own readings inside the graph and extraction panel: the slope of your line of intensity against cos squared is compared with the intensity you yourself read at zero degrees, not with a ready value.")});
  steps.push({id:"other",txt:G(
    "الإعدادات المكتملة الآن: "+sn.doneN+" من 3. هدف التجربة يتحقق بإكمال أي إعداد واحد، وزر الإنهاء في استخراج الإعداد المكتمل يعتمد الإعداد قيد القياس وقت الضغط عليه، فركّب الإعداد الذي تريد اعتماد نتيجته قبل الإنهاء.",
    "The completed configurations now: "+sn.doneN+" of 3. The goal of the experiment is satisfied by completing any one configuration, and the finish button in a completed configuration's extraction adopts the configuration in use at the moment you press it, so fit the configuration whose result you want adopted before finishing.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذا الإعداد مكتمل واستخراجه مفتوح: افتح لوحة «الرسم» واضغط زر الإنهاء هناك لحفظ نتيجتك، وتذكّر أن المعتمد هو الإعداد قيد القياس وقت الضغط.",
    "This configuration is complete and its extraction is open: open the Graph panel and press the finish button there to save your result, remembering that the adopted configuration is the one in use when you press it.")
    :G(
    "زر الإنهاء يظهر داخل استخراج أي إعداد تكتمل زواياه السبع وأحكامه الثلاثة، فركّب الإعداد المكتمل الذي تريد اعتماده واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of any configuration whose seven angles and three verdicts are complete, so fit the completed configuration you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId40(sn){
  if(sn.finished)return "finish";
  if(!sn.b.power)return "power";
  if(sn.ex.ok)return "finish";
  if(lastRej40)return "reject";
  if(sn.b.task==="grid")return "grid";
  return "record";
}
function sig40(sn){
  return [sn.ix,sn.b.task,sn.b.power?1:0,sn.b.th||0,sn.b.gang||0,sn.b.verdictSel||"",
    sn.rowsN,sn.ex.has0?1:0,sn.ex.has90?1:0,sn.ex.nV,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,
    sn.standingRow?1:0,sn.gangStated?1:0,rejSeq40].join("|");
}
function scheduleGuide40(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide40(false);});
}
function renderGuide40(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap40();if(!sn)return;
  var sg=sig40(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps40(sn),act=activeId40(sn),actIx=0;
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
  var rb=document.getElementById("fs40OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide40(dir){
  var sn=snap40();if(!sn)return;
  var steps=steps40(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide40(true);
}
function openGuide40(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide40(true);
}
function closeGuide40(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide40(true);
}
function toggleGuide40(){
  if(!gEls)return;
  if(gOpen)closeGuide40("rail");else openGuide40();
}
function openPanel40(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:943,button:0}));}catch(e){}
  });
}
function buildStrip40(centre,shell){
  var strip=document.createElement("div");strip.className="fs40g-strip";strip.id="fs40Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs40g-img";
  var main=document.createElement("div");main.className="fs40g-main";
  var head=document.createElement("div");head.className="fs40g-head";
  var title=document.createElement("b");title.className="fs40g-title";
  var count=document.createElement("span");count.className="fs40g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs40g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs40g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs40g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs40g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs40g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs40g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs40g-btn fs40g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs40g-scrim";
  scrim.addEventListener("click",function(){closeGuide40("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide40(-1);});
  next.addEventListener("click",function(){navGuide40(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide40(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel40();});
  close.addEventListener("click",function(){closeGuide40("button");});
}
function ensureGuide40(){
  var shell=document.querySelector("#expStage .fs40-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs40OrbiBtn");
  if(rb&&!rb.getAttribute("data-g40")){
    rb.setAttribute("data-g40","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide40();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs40-centre");
  if(centre&&!centre.querySelector("#fs40Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip40(centre,shell);
    renderGuide40(true);
  }
  var stEl=document.getElementById("mzState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide40();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted configuration's
   recorded state before and after a press of the bench's own record
   button. A press that changed nothing was declined by one of the
   bench's gates; the gate is named by re-checking the bench's own
   public gate conditions in the bench's own order (the lamp, then
   for the grid task the stated orientation, then the verdict
   choice). A press on the analyzer task that changed nothing was an
   accepted re-stamp of the standing angle's own row, not a
   rejection, so no gate is named for it. Booleans only: no
   intensity, slope or hidden value is read for display here. */
function cfgStateSig40(sn){
  return sn.cfg.rows.map(function(r){return r.th+":"+r.I;}).join(",")+"#"
    +[0,45,90].map(function(g){return sn.cfg.verdicts[g]?sn.cfg.verdicts[g].v:"-";}).join(",");
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#mzRec"))return;
  var sn0=snap40();if(!sn0)return;
  var pre=cfgStateSig40(sn0);
  setTimeout(function(){
    var sn1=snap40();if(!sn1)return;
    var changed=cfgStateSig40(sn1)!==pre;
    if(changed){if(lastRej40){lastRej40=null;rejSeq40++;}}
    else if(!sn1.finished){
      var gate=!sn1.b.power?"power"
        :sn1.b.task==="grid"&&!sn1.gangStated?"orientation"
        :sn1.b.task==="grid"&&!sn1.b.verdictSel?"verdict"
        :null;
      if(gate){lastRej40={gate:gate,t:Date.now()};rejSeq40++;}
    }
    scheduleGuide40();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide40();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide40();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide40("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#mzRec"))scheduleGuide40();
});
try{ensureGuide40();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG40=applyLang;
    applyLang=function(l){
      var r=prevLangG40.apply(this,arguments);
      try{gSig="";ensureGuide40();renderGuide40(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
