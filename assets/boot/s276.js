
"use strict";
/* =====================================================================
   Exp 66 ONLY (Lab System V2, nineteenth conversion): Orbi inside
   the lab. The compact Orbi entry in the workspace rail now opens
   a guidance strip instead of jumping straight to the chat
   panel. The strip shows ONE step at a time, and every step text
   is generated at render time from the live state of this bench
   alone: the bench phase, the current hole the bench itself
   displays, the stopwatch state and the count at the stop, the
   learner's own recorded rows and their spread across the period
   minimum, whether the extraction is open, and the gate name of
   the last record press the bench refused (predicted from the
   bench state at the press itself, by the bench's own gate
   conditions, and confirmed for the record press by the recorded
   rows not changing). Nothing here writes to the bench: opening,
   navigating and closing the strip only read state, so the bench
   snapshot is untouched by the strip (the only writes are the
   guidance usage events appended to session.guideLog, beside the
   bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: the true radius of
   gyration is the unknown of this experiment until the bench's
   own extraction reveals it, so the strip never names it and
   never says how close a result is to it; the only values it
   repeats are the ones the bench itself states openly (the
   current hole and the period law the scene draws, the standing
   watch reading the learner reads, the stated five positions
   spread over both sides of the minimum, and the learner's own
   recorded rows and counts). The free-ask button opens the
   existing Orbi panel (the same shared conversation, whose
   bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on the
   session like other lab events. Only experiment 66 is affected;
   every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej66=null,rejSeq66=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess66(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===66&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess66();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf66(s){
  try{
    if(window.ORB_LAB_66&&typeof window.ORB_LAB_66.extract==="function")return window.ORB_LAB_66.extract(s.rows);
  }catch(e){}
  return {ok:false,distinct:0,below:0,above:0};
}
function rowsSig66(s){
  return (s.rows||[]).map(function(r){return r.h+","+r.t;}).join(";");
}
function snap66(){
  var s=sess66();if(!s)return null;
  var b=s.bench,rows=s.rows,ex=exOf66(s);
  return {s:s,b:b,rows:rows,ex:ex,
    finished:!!s.finished,phase:b.phase,hole:b.hole,
    watchState:b.watch?b.watch.state:"idle",
    stopCount:(b.stopCount!=null)?b.stopCount:null,count:b.count||0};
}
function gateName66(k){
  if(k==="norun")return G("بوابة غياب التشغيل (لا شيء يُختم قبل أن يوجد توقيت مكتمل: التسجيل يختم زمن عشر ذبذبات متجمدًا على ساعة أُوقفت عند العداد التام، فلا قراءة من الذاكرة ولا من تشغيل لم يبدأ)","the no run gate (nothing is stamped before a completed timing exists: recording stamps the frozen time of ten oscillations from a watch stopped at the full count, so there is no reading from memory and none from a run that never started)");
  if(k==="phase")return G("بوابة اكتمال التوقيت (زر التسجيل لا يعمل والتوقيت لم يكتمل: الصف يحتاج ساعة موقوفة عند عشر ذبذبات كاملة، والقضيب ما زال مسحوبًا أو يتأرجح)","the timing completion gate (the record button does not act while the timing is incomplete: the row needs a watch stopped at ten complete oscillations, and the bar is still held or swinging)");
  if(k==="count")return G("بوابة عدد الذبذبات (الساعة أُوقفت عند عدد غير العشر الكاملة: الصف يحتاج عشر ذبذبات كاملة بالضبط، لأن الزمن الدوري هو زمن العشر مقسومًا على عشرة)","the oscillation count gate (the watch was stopped at a count other than ten complete: the row needs exactly ten complete oscillations, because the period is the time of the ten divided by ten)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy66(k){
  if(k==="norun")return G("العلاج إجرائي: اسحب القضيب إلى زاوية وأفلته، وأوقف الساعة عند عشر ذبذبات كاملة، ثم سجّل.","The remedy is procedural: pull the bar to an angle and release it, stop the watch at ten complete oscillations, then record.");
  if(k==="phase")return G("العلاج إجرائي: أفلت القضيب إن كنت تمسكه، واتركه يتأرجح، وأوقف الساعة لحظة إتمام العداد عشر ذبذبات كاملة، ثم سجّل.","The remedy is procedural: release the bar if you are holding it, let it swing, stop the watch at the instant the counter completes ten full oscillations, then record.");
  if(k==="count")return G("العلاج إجرائي: صفّر التشغيل من زره وكرر التوقيت، وأوقف الساعة لحظة بلوغ العداد العاشرة بالضبط.","The remedy is procedural: reset the run from its button and repeat the timing, stopping the watch at the exact instant the counter reaches the tenth.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps66(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "هذه منصة البندول المركب: قضيب معدني منتظم طوله متر تعلّقه من ثقب فوق مركزه على حافة سكين، وتسحبه بيدك إلى زاوية وتفلته فيتأرجح، وتوقّت عشر ذبذبات كاملة بساعة الإيقاف عند كل موضع. من خمسة مواضع على الأقل على جانبي أدنى الزمن يرسم خط T²h مقابل h²، وميله يعطي عجلة الجاذبية g ونسبة مقطعه إلى ميله تعطي نصف قطر الدوران k.",
    "This is the compound pendulum bench: a uniform metal bar one metre long that you hang from a hole above its centre on a knife edge; you pull it by hand to an angle and release it so it swings, and you time ten complete oscillations with the stopwatch at every position. From at least five positions on both sides of the minimum period, the line of T squared h against h squared is plotted; its slope gives the acceleration of gravity g, and its intercept over its slope gives the radius of gyration k.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: صفوفك "+sn.rows.length+" كما تركتها عند "+ex.distinct+" مواضع مختلفة. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your rows are "+sn.rows.length+", as you left them, at "+ex.distinct+" different positions. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.phase==="pulled"){
    steps.push({id:"stage",txt:G(
      "خطوة الإفلات: أنت تمسك القضيب مسحوبًا عند الثقب h يساوي "+(sn.hole*100).toFixed(0)+" cm. أفلت المؤشر فيبدأ التأرجح وتبدأ ساعة الإيقاف معه من اللحظة نفسها من نفسها، فلا ضغطة بداية منك ولا زمن رد فعل عند البداية. وإن كانت زاويتك أصغر من 8 درجات سيرجع القضيب ساكنًا وينبّهك أن تسحب أبعد.",
      "The release step: you are holding the bar pulled at the hole h = "+(sn.hole*100).toFixed(0)+" cm. Release the pointer and the swing begins and the stopwatch starts with it by itself from the same instant, so there is no start press from you and no reaction time at the start. If your angle is smaller than 8 degrees, the bar will settle back at rest and tell you to pull farther.")});
  }else if(sn.phase==="swinging"){
    steps.push({id:"stage",txt:G(
      "خطوة التوقيت: القضيب يتأرجح عند الثقب h يساوي "+(sn.hole*100).toFixed(0)+" cm والساعة تعمل، والعدّاد أتمّ "+sn.count+" من عشر ذبذبات وسعة التأرجح تخمد تدريجيًا بينما يبقى الإيقاع ثابتًا. لحظة إتمام العدّاد العاشرة هي لحظتك: اضغط زر إيقاف الساعة عندها بالضبط، فالإيقاف المبكر أو المتأخر يرفض الصف ويخبرك بالعدد عند إيقافك.",
      "The timing step: the bar is swinging at the hole h = "+(sn.hole*100).toFixed(0)+" cm and the watch is running; the counter has completed "+sn.count+" of ten oscillations, and the swing amplitude is decaying gradually while the rhythm stays constant. The instant the counter completes the tenth is your instant: press the stop the watch button exactly then, for an early or late stop refuses the row and tells you the count at your stop.")});
  }else if(sn.phase==="stopped"){
    steps.push({id:"stage",txt:G(
      "خطوة التسجيل: أوقفت الساعة عند "+(sn.stopCount!=null?sn.stopCount:0)+" ذبذبات. "+(sn.stopCount===10?"العدد تام: اضغط «تسجيل الصف» فيُختم الصف بالثقب وزمن العشر ذبذبات كما تجمد على ساعتك، ثم أعد تركيب القضيب على ثقب آخر بلمسه وكرر.":"العدد ليس عشرًا كاملة، فهذا التشغيل لا يصلح صفًا: صفّر التشغيل من زره وكرر التوقيت عند الثقب نفسه."),
      "The recording step: you stopped the watch at "+(sn.stopCount!=null?sn.stopCount:0)+" oscillations. "+(sn.stopCount===10?"The count is exact: press Record row and the row is stamped with the hole and the time of the ten oscillations exactly as it froze on your watch; then re-seat the bar on another hole by tapping it and repeat.":"The count is not ten complete, so this run cannot be a row: reset the run from its button and repeat the timing at the same hole."))});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة إعادة التركيب والسحب: القضيب معلق من الثقب h يساوي "+(sn.hole*100).toFixed(0)+" cm فوق المركز. المس ثقبًا آخر في القضيب في المشهد لإعادة تركيبه، أو اسحب القضيب نفسه جانبًا إلى زاوية بين 8 و32 درجة وأفلته. ولمس الثقوب يعمل من أول ضغطة، وحواف الثقب كله منطقة لمس.",
      "The re-seating and pull step: the bar hangs from the hole h = "+(sn.hole*100).toFixed(0)+" cm above the centre. Tap another hole in the bar in the scene to re-seat it, or drag the bar itself sideways to an angle between 8 and 32 degrees and release it. Hole taps act at the first press, and the whole hole is a touch area.")});
  }
  if(lastRej66){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل جدولك، والسبب هو سبب البوابة نفسها: "+gateName66(lastRej66.gate)+". "+gateRemedy66(lastRej66.gate),
      "The last press did not enter your table, and the reason is the gate's own: "+gateName66(lastRej66.gate)+". "+gateRemedy66(lastRej66.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: صفوف مسجلة عند "+ex.distinct+" من خمسة مواضع مختلفة يلزمها الاستخراج، منها "+(ex.below||0)+" تحت منطقة الأدنى و"+(ex.above||0)+" فوقها، والاستخراج "+(ex.ok?"مفتوح من قراءاتك":"مقفول حتى يكتمل التوزيع على الجانبين")+". ولاحظ أن تسجيل صف عند ثقب سجلته من قبل يحدّث ذلك الصف بقياسك الجديد، فمواضعك المختلفة هي صفوفك نفسها.",
    "Your progress: rows recorded at "+ex.distinct+" of the five different positions the extraction requires, of which "+(ex.below||0)+" are below the minimum region and "+(ex.above||0)+" above it, and the extraction is "+(ex.ok?"open from your readings":"locked until the spread over both sides is complete")+". Note that recording a row at a hole you already recorded updates that row with your new measurement, so your different positions are your rows themselves.")});
  if(sn.rows.length){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows.length+" صفوف في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف بثقبه وزمن عشر ذبذباته وزمنه الدوري وكمية رسمه وإحداثيها، واحذف أي صف من زر حذفه إن كان توقيته مشكوكًا فيه ثم أعد قياسه. صف واحد بتوقيت خاطئ يلوث خطك كله.",
      "You have "+sn.rows.length+" rows in the table: open the Table panel from the tools rail and review every row with its hole, its time of ten oscillations, its period, its graph quantity and its coordinate, deleting any row from its delete button if its timing is doubtful, then measure it again. One row with a wrong timing pollutes your whole line.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوفك: ستجد فيها لكل قياس ثقبه وزمن عشر ذبذباته كما تجمد على ساعتك بدقة 0.01 s، والزمن الدوري T، وكمية الرسم T²h وإحداثيها h²، وزرًا لحذف أي صف. لا يوجد ما تكتبه بيدك: الصف يختم القراءات الواقفة كما تظهر.",
      "The Table panel in the tools rail gathers your rows: for every measurement you will find its hole, its time of ten oscillations exactly as it froze on your watch to 0.01 s, the period T, the graph quantity T squared h and its coordinate h squared, with a button to delete any row. There is nothing to type: the row stamps the standing readings as displayed.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراجك مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ خطواته بأرقامك: خط أفضل مطابقة بالمربعات الصغرى على نقاط T²h مقابل h²، وخطوتا ميله ومقطعه صريحتان من مجاميع صفوفك، فمن الميل g ومن المقطع على الميل k، مقابل المقبولة 9.81 m/s² والقيمة الحقيقية للقضيب التي تُكشف هناك ونسبتا خطئك وحكم الاستخراج.",
    "Your extraction is open from your readings: open the Graph panel and read its steps with your numbers: a least squares best fit line over your points of T squared h against h squared, its slope and intercept steps made explicit from the sums of your rows, so g comes from the slope and k from the intercept over the slope, against the accepted 9.81 m/s squared and the true value for the bar revealed there, your two percentage errors and the extraction verdict.")
    :G(
    "الاستخراج مقفول حتى تسجل صفوفًا عند خمسة مواضع ثقوب مختلفة على الأقل، اثنان منها تحت منطقة الأدنى واثنان فوقها: الخط لا يثبت ميله ومقطعه إلا بنقاط على جانبي الأدنى متباعدة في h²، فصفوف جانب واحد قد تعطي مقطعًا سالبًا لا يخرج منه k حقيقي، وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction is locked until you record rows at at least five different hole positions, at least two of them below the minimum region and at least two above it: the line fixes its slope and intercept only with points on both sides of the minimum, spread in h squared, and rows on one side only can give a negative intercept from which no real k comes; all of it is computed from your own readings inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، فرسمك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete: open the Graph panel and press the Finish the experiment and save my result button there, for your graph, extraction and score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل الاستخراج حين تكتمل صفوف خمسة مواضع موزعة على جانبي الأدنى، فأكمل ما تبقى واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction when rows at five positions spread over both sides of the minimum are complete, so complete what remains and press it from the graph and extraction panel.")});
  return steps;
}
function activeId66(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej66)return "reject";
  return "stage";
}
function sig66(sn){
  return [sn.phase,sn.hole,sn.watchState,sn.stopCount==null?"-":sn.stopCount,sn.count,sn.rows.length,sn.ex.distinct,
    sn.ex.ok?1:0,sn.finished?1:0,rejSeq66].join("|");
}
function scheduleGuide66(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide66(false);});
}
function renderGuide66(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap66();if(!sn)return;
  var sg=sig66(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps66(sn),act=activeId66(sn),actIx=0;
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
  var rb=document.getElementById("fs66OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide66(dir){
  var sn=snap66();if(!sn)return;
  var steps=steps66(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide66(true);
}
function openGuide66(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide66(true);
}
function closeGuide66(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide66(true);
}
function toggleGuide66(){
  if(!gEls)return;
  if(gOpen)closeGuide66("rail");else openGuide66();
}
function openPanel66(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:988,button:0}));}catch(e){}
  });
}
function buildStrip66(centre,shell){
  var strip=document.createElement("div");strip.className="fs66g-strip";strip.id="fs66Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs66g-img";
  var main=document.createElement("div");main.className="fs66g-main";
  var head=document.createElement("div");head.className="fs66g-head";
  var title=document.createElement("b");title.className="fs66g-title";
  var count=document.createElement("span");count.className="fs66g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs66g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs66g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs66g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs66g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs66g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs66g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs66g-btn fs66g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs66g-scrim";
  scrim.addEventListener("click",function(){closeGuide66("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide66(-1);});
  next.addEventListener("click",function(){navGuide66(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide66(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel66();});
  close.addEventListener("click",function(){closeGuide66("button");});
}
function ensureGuide66(){
  var shell=document.querySelector("#expStage .fs66-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs66OrbiBtn");
  if(rb&&!rb.getAttribute("data-g66")){
    rb.setAttribute("data-g66","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide66();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs66-centre");
  if(centre&&!centre.querySelector("#fs66Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip66(centre,shell);
    renderGuide66(true);
  }
  var stEl=document.getElementById("cp2Read");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide66();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#cp2RecBtn"))return;
  var sn0=snap66();if(!sn0)return;
  var preSig=rowsSig66(sn0.s);
  var predicted=null;
  if(!sn0.finished){
    if(sn0.phase==="ready")predicted="norun";
    else if(sn0.phase==="pulled"||sn0.phase==="swinging")predicted="phase";
    else if(sn0.phase==="stopped"&&sn0.stopCount!==10)predicted="count";
  }
  setTimeout(function(){
    var sn1=snap66();if(!sn1)return;
    if(rowsSig66(sn1.s)!==preSig){
      if(lastRej66){lastRej66=null;rejSeq66++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej66={gate:predicted,t:Date.now()};rejSeq66++;
    }
    else if(lastRej66){lastRej66=null;rejSeq66++;}
    scheduleGuide66();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide66();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide66();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide66("escape");
});
try{ensureGuide66();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG66=applyLang;
    applyLang=function(l){
      var r=prevLangG66.apply(this,arguments);
      try{gSig="";ensureGuide66();renderGuide66(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
