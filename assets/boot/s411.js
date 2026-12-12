
"use strict";
/* =====================================================================
   Exp 60 ONLY (Lab System V2, forty-sixth conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 60, like the other fs60 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the power on, waiting for
   the analysers to settle, counting the current setting over
   the full stated interval, and finishing. It also remembers
   the last refused record press: the gate name of the last
   press the bench refused (predicted from the bench state at
   the press itself, by the module's own gate mirror, and
   confirmed by the recorded state not changing). Nothing here
   writes to the bench: opening, navigating and closing the
   strip only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events
   appended to session.guideLog, beside the bench state, never
   inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   the two angles of every setting and the counting interval
   openly, and the station windows themselves display the
   standing angles, so the strip may repeat those and the
   learner's own recorded counts and computed extraction, but
   it never states a session parameter, and never hints what
   count a setting will give before the learner counts it. The
   free-ask button opens the existing Orbi panel (the same
   shared conversation, whose bench-context answers read this
   same bench through the platform's live harvest), and
   guidance usage is logged on the session like other lab
   events. Only experiment 60 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej60=null,rejSeq60=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess60(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===60&&s.bench&&Array.isArray(s.bench.coinc))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess60();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf60(b){
  try{
    if(window.ORB_LAB_60&&typeof window.ORB_LAB_60.extract==="function")return window.ORB_LAB_60.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf60(b){
  try{
    if(window.ORB_LAB_60&&typeof window.ORB_LAB_60.calc==="function")return window.ORB_LAB_60.calc(b);
  }catch(e){}
  return null;
}
function gateOf60(s){
  try{
    if(window.ORB_LAB_60&&typeof window.ORB_LAB_60.gateKey==="function")return window.ORB_LAB_60.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig60(s){
  try{return JSON.stringify({singA:s.bench.singA,singB:s.bench.singB,coinc:s.bench.coinc});}catch(e){return "";}
}
function snap60(){
  var s=sess60();if(!s)return null;
  var c=calcOf60(s.bench);if(!c)return null;
  var ex=exOf60(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.done,ok:!!c.ok};
}
function gateName60(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والطاقة مطفأة: العدّادات مظلمة، فلا مصدر أزواج ولا عدّ حتى تشغّل الطاقة بضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد)","the power first gate (recording is refused while the power is off: the counters are dark, so there is no pair source and no counting until you switch the power on by tapping the power rocker on the control deck at the foot of the scene)");
  if(k==="turning")return G("بوابة استقرار المحلّلين (التسجيل مرفوض لأن القرصين ما زالا يدوران نحو الزاويتين المضبوطتين: انتظر حتى يقفا على التدريج المطبوع، فالعدّ يُسجَّل بالزاوية التي بلغها القرص فعلًا لا بالمطلوبة وحدها)","the analysers settling gate (recording is refused because the two discs are still turning to the set angles: wait until they stop on the printed scale, for the count is recorded at the angle the disc actually reached, not the requested angle alone)");
  if(k==="watchRunning")return G("بوابة ساعة الإيقاف (التسجيل مرفوض والساعة ما زالت تعمل: أوقفها أولًا عند نهاية فترة العدّ، ثم سجّل العدّ والزمن معًا)","the stopwatch gate (recording is refused while the watch is still running: stop it first at the end of the counting interval, then record the count and the time together)");
  if(k==="countShort")return G("بوابة فترة العدّ الكاملة (التسجيل مرفوض لأن العدّ أقصر من الفترة المعلنة: عدّ 20 ثانية من زمن التجربة كاملة عند كل إعداد وبنفس الأمانة، والمنصة ترفض أي عدّ أقصر من 19.5 ثانية)","the full counting interval gate (recording is refused because the count is shorter than the stated interval: count the full 20 s of experiment time at every setting and with the same honesty, and the bench refuses any count shorter than 19.5 s)");
  if(k==="anglesOffPlan")return G("بوابة إعداد الخطة (التسجيل مرفوض لأن الزاويتين الحاليتين لا تطابقان أي إعداد في خطة القياس: اختر إعدادًا من شرائح الخطة فيضبط الزاويتين بالضبط، أو اسحب القرصين حتى تقفا على زاويتي إعداد معلن بالضبط)","the plan setting gate (recording is refused because the current angles match no setting in the measurement plan: choose a setting from the plan chips and they set the two angles exactly, or drag the two discs until they stand exactly on the angles of a stated setting)");
  if(k==="noCount")return G("بوابة العدّ المجموع (العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا وعدّ الفترة المعلنة كاملة، ثم أوقف الساعة وسجّل)","the accumulated count gate (the counter has accumulated nothing yet: start the count with the stopwatch first and count the full stated interval, then stop the watch and record)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy60(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط مفتاح الطاقة على لوحة التحكم لتشغيل المنصة، ثم أكمل عدّك كما كنت.","The remedy is procedural: tap the power rocker on the control deck to switch the bench on, then continue your count as you were.");
  if(k==="turning")return G("العلاج إجرائي: انتظر حتى يستقر القرصان على الزاويتين المضبوطتين، ثم عدّ الفترة الكاملة وسجّل.","The remedy is procedural: wait until the two discs settle on the set angles, then count the full interval and record.");
  if(k==="watchRunning")return G("العلاج إجرائي: دع الساعة تكمل الفترة المعلنة ثم أوقفها، وبعدها اضغط تسجيل العدّ.","The remedy is procedural: let the watch complete the stated interval, stop it, and then press Record the count.");
  if(k==="countShort")return G("العلاج إجرائي: أعد العدّ عند الإعداد نفسه على الفترة الكاملة 20 ثانية، فالمعدلات لا تُقارن إلا بعدّات متساوية الفترة.","The remedy is procedural: count again at the same setting over the full interval of 20 s, for rates are comparable only from counts of equal interval.");
  if(k==="anglesOffPlan")return G("العلاج إجرائي: اختر شريحة الإعداد من خطة القياس فوق المشهد، وانتظر استقرار القرصين، ثم عدّ وسجّل.","The remedy is procedural: choose the setting chip from the measurement plan above the scene, wait for the two discs to settle, then count and record.");
  if(k==="noCount")return G("العلاج إجرائي: شغّل ساعة الإيقاف وعدّ الفترة المعلنة كاملة ثم أوقفها وسجّل.","The remedy is procedural: run the stopwatch, count the full stated interval, stop it, and record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps60(sn){
  var steps=[];
  var c=sn.c;
  var miss=[];
  if(!c.singA)miss.push(G("عدّ مفردات أ","the singles count at A"));
  if(!c.singB)miss.push(G("عدّ مفردات ب","the singles count at B"));
  if(c.doneC<8)miss.push(G("عدّات التوافقات: ","coincidence counts: ")+c.doneC+G(" من "," of ")+8);
  var curName=c.mode==="sA"?G("مفردات أ وحدها","singles at A alone")
    :c.mode==="sB"?G("مفردات ب وحدها","singles at B alone")
    :c.curTag?G("إعداد ","setting ")+c.curTag
    :G("زاويتان خارج الخطة","angles off the plan");
  steps.push({id:"overview",txt:G(
    "هذه منصة اختبار بل بخطة CHSH: مصدر أزواج فوتونات متشابكة في المنتصف على سكة بصرية، ومحطتا استقطاب أ وب لكل منهما تدريج درجات مطبوع وقرص مستقطب يُسحب باليد وكاشف ونافذة زاوية واقفة، ووحدة عدّ توافقات بثلاثة عدّادات رقمية، ولوحة تحكم أسفل المشهد فيها مفتاح طاقة ووسادات خطوة ‎±0.5° لكل قرص، وشرائح خطة قياس وساعة إيقاف. لا عينة هنا: تعدّ مفردات كل محطة وحدها ثم التوافقات عند ثمانية إعدادات معلنة، كل عدّ على الفترة المعلنة كاملة 20 ثانية، فتخرج ارتباطاتك الأربع وقيمتك S من معدلاتك وتحكم إن تجاوزت الحد الكلاسيكي 2.",
    "This is the Bell test bench on the CHSH plan: an entangled photon pair source in the centre on an optical rail, two polarizer stations, A and B, each with a printed degree scale, a hand-dragged polarizer disc, a detector and a standing angle window, a coincidence counting unit with three digital counters, a control deck at the foot of the scene carrying a power rocker and ±0.5° step pads for each disc, measurement plan chips and a stopwatch. There is no sample here: you count the singles at each station alone, then the coincidences at eight stated settings, every count over the full stated interval of 20 s, so your four correlations and your value S come from your rates and you judge whether it passes the classical bound of 2.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من عدّاتك العشرة كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your ten counts, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: اكتملت خطة القياس بعدّاتها العشرة، ولوحة الرسم والاستخراج تعرض رسم ارتباطاتك الأربع مقابل فرق الزاويتين وخطوات حساب كل E من زوج معدلاته وقيمتك S "+c.S.toFixed(3)+" مقابل الحد الكلاسيكي 2.000 وقيمة النموذج في هذه الجلسة والحكم. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها.",
      "The finishing step: the measurement plan is complete with its ten counts, and the graph and extraction panel shows the graph of your four correlations against the angle difference, the steps computing each E from its pair of rates, your value S, "+c.S.toFixed(3)+", against the classical bound of 2.000 and the model value of this session, and the verdict. Open the Graph and extraction panel, read your result, then press the finish button in it.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة والعدّادات مظلمة، فلا عدّ ولا تسجيل. الإعداد الحالي "+curName+" وفترة العدّ المعلنة 20 ثانية عند كل إعداد. اضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد لتشغيل مصدر الأزواج والعدّادات.",
      "The switching the bench on step: the power is off and the counters are dark, so there is no counting and no recording. The current setting is "+curName+" and the stated counting interval is 20 s at every setting. Tap the power rocker on the control deck at the foot of the scene to switch the pair source and the counters on.")});
  }else if(c.turning){
    steps.push({id:"stage",txt:G(
      "خطوة استقرار المحلّلين: القرصان يدوران الآن نحو زاويتي "+curName+" المضبوطتين، والتسجيل ينتظر حتى يستقرا على التدريج المطبوع، لأن العدّ يُسجَّل بالزاوية التي بلغها القرص فعلًا. الزاويتان الواقفتان الآن أ "+c.discA.toFixed(1)+"° وب "+c.discB.toFixed(1)+"° في نافذتي المحطتين.",
      "The analysers settling step: the two discs are turning to the set angles of "+curName+", and recording waits until they settle on the printed scale, because the count is recorded at the angle the disc actually reached. The standing angles now are A "+c.discA.toFixed(1)+"° and B "+c.discB.toFixed(1)+"° in the station windows.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة العدّ: الطاقة تعمل والإعداد الحالي "+curName+" بزاويتين واقفتين أ "+c.discA.toFixed(1)+"° وب "+c.discB.toFixed(1)+"°، وسجلت "+c.done+" عدًّا من 10. شغّل ساعة الإيقاف وعدّ الفترة المعلنة كاملة 20 ثانية من زمن التجربة، ثم أوقف الساعة واضغط زر تسجيل العدّ، واختر الإعداد التالي من شرائح الخطة وكرر بنفس الأمانة. ولا تغيّر أي زاوية أثناء العدّ، فتغييرها يصفّر الساعة والعدّاد.",
      "The counting step: the power is on, the current setting is "+curName+" with standing angles A "+c.discA.toFixed(1)+"° and B "+c.discB.toFixed(1)+"°, and you have recorded "+c.done+" counts of 10. Run the stopwatch and count the full stated interval of 20 s of experiment time, then stop the watch and press Record the count, choose the next setting from the plan chips, and repeat with the same honesty. Do not change either angle during a count, for changing it resets the watch and the counter.")});
  }
  if(lastRej60){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName60(lastRej60.gate)+". "+gateRemedy60(lastRej60.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName60(lastRej60.gate)+". "+gateRemedy60(lastRej60.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+c.done+" عدًّا من 10، مفردات "+((c.singA?1:0)+(c.singB?1:0))+" من 2 وتوافقات "+c.doneC+" من 8"+(miss.length?("، والناقص الآن: "+miss.join(" · ")):"، واكتملت الخطة")+"، واستخراجك "+(sn.ok?"محسوب من معدلاتك":"لم يكتمل بعد")+". كل عدّ على الفترة الكاملة نفسها، وإعادة عدّ إعداد من شريحته وتسجيله هي طريق تصحيحه.",
    "Your progress: you have recorded "+c.done+" counts of 10, singles "+((c.singA?1:0)+(c.singB?1:0))+" of 2 and coincidences "+c.doneC+" of 8"+(miss.length?(", and still missing: "+miss.join(" · ")):", and the plan is complete")+", and your extraction is "+(sn.ok?"computed from your rates":"not complete yet")+". Every count is over the same full interval, and recounting a setting from its chip and recording it afresh is the way to correct it.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" عدًّا مسجلًا: افتح لوحة «الجدول» من شريط الأدوات وراجعها: عدّا المفردات بمعدليهما، وعدّات التوافقات الثمانية بزاويتي كل إعداد وعدّه وزمنه ومعدله لكل 20 ثانية. كل عدّ مسجل يدخل الرسم والاستخراج، فلا صفوف مستبعدة، لأن البوابات ترفض العدّ القصير أو الخارج عن الخطة قبل وقوعه.",
      "You have "+sn.done+" recorded counts: open the Table panel from the tools rail and review them: the two singles counts with their rates, and the eight coincidence counts with the two angles of each setting, its count, its time and its rate per 20 s. Every recorded count enters the graph and the extraction, so there are no excluded rows, because the gates refuse a short count or one off the plan before it can land.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع عدّاتك: مفردات كل محطة وحدها، وتوافقات الإعدادات الثمانية بزاويتيها وعدّها وزمنها ومعدلها. لا يوجد ما تكتبه بيدك: العدّ الذي جمعه العدّاد والزمن الذي أوقفت الساعة عنده لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers your counts: the singles at each station alone, and the coincidences of the eight settings with their two angles, count, time and rate. There is nothing to type: the count the counter accumulated and the time at which you stopped the watch, at the instant of recording, are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بمعدلاتك: رسم ارتباطاتك الأربع مقابل فرق الزاويتين، وخطوة حساب كل E من زوج معدلاته، وقيمتك S "+c.S.toFixed(3)+" بعلامات CHSH مقابل الحد الكلاسيكي 2.000 وقيمة النموذج الكمومية في هذه الجلسة ونسبة الفرق والحكم، بعد أن عددت كل إعداد بنفسك على الفترة الكاملة.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your rates: the graph of your four correlations against the angle difference, the step computing each E from its pair of rates, your value S, "+c.S.toFixed(3)+", with the CHSH signs against the classical bound of 2.000 and the quantum model value of this session, the percentage difference and the verdict, after you counted every setting yourself over the full interval.")
    :G(
    "لوحة الرسم والاستخراج تستخرج ارتباطاتك الأربع وقيمتك S متى اكتملت العدّات العشرة، لكنها مقفلة قبل ذلك وتسمّي الناقص، لأن قيمة E لا توجد من عدّ واحد بل من زوج الإعداد وعموديته، وقيمة S لا توجد من ارتباطات ناقصة. الناقص الآن: "+miss.join(" · ")+".",
    "The graph and extraction panel extracts your four correlations and your value S once all ten counts are complete, but it is locked before that and names what is missing, because an E value does not exist from one count but from the pair of a setting and its perpendicular, and S does not exist from incomplete correlations. Still missing: "+miss.join(" · ")+".")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من عدّاتك العشرة أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own ten counts.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تكتمل عدّات الخطة العشرة: مفردتا المحطتين وتوافقات الإعدادات الثمانية، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the ten counts of the plan are complete: the singles of the two stations and the coincidences of the eight settings, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId60(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej60)return "reject";
  return "stage";
}
function sig60(sn){
  return [sn.c.power?1:0,sn.c.mode,sn.c.aA,sn.c.aB,sn.c.turning?1:0,
    sn.c.singA?1:0,sn.c.singB?1:0,sn.c.doneC,
    sn.ok?1:0,sn.finished?1:0,rejSeq60].join("|");
}
function scheduleGuide60(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide60(false);});
}
function renderGuide60(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap60();if(!sn)return;
  var sg=sig60(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps60(sn),act=activeId60(sn),actIx=0;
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
  var rb=document.getElementById("fs60OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide60(dir){
  var sn=snap60();if(!sn)return;
  var steps=steps60(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide60(true);
}
function openGuide60(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide60(true);
}
function closeGuide60(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide60(true);
}
function toggleGuide60(){
  if(!gEls)return;
  if(gOpen)closeGuide60("rail");else openGuide60();
}
function openPanel60(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip60(centre,shell){
  var strip=document.createElement("div");strip.className="fs60g-strip";strip.id="fs60Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs60g-img";
  var main=document.createElement("div");main.className="fs60g-main";
  var head=document.createElement("div");head.className="fs60g-head";
  var title=document.createElement("b");title.className="fs60g-title";
  var count=document.createElement("span");count.className="fs60g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs60g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs60g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs60g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs60g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs60g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs60g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs60g-btn fs60g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs60g-scrim";
  scrim.addEventListener("click",function(){closeGuide60("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide60(-1);});
  next.addEventListener("click",function(){navGuide60(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide60(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel60();});
  close.addEventListener("click",function(){closeGuide60("button");});
}
function ensureGuide60(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[60])return;
  var shell=document.querySelector("#expStage .fs60-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs60OrbiBtn");
  if(rb&&!rb.getAttribute("data-g60")){
    rb.setAttribute("data-g60","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide60();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs60-centre");
  if(centre&&!centre.querySelector("#fs60Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip60(centre,shell);
    renderGuide60(true);
  }
  var stEl=document.getElementById("blState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide60();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#blRec"))return;
  var sn0=snap60();if(!sn0)return;
  var preSig=stateSig60(sn0.s);
  var predicted=sn0.finished?null:gateOf60(sn0.s);
  setTimeout(function(){
    var sn1=snap60();if(!sn1)return;
    if(stateSig60(sn1.s)!==preSig){
      if(lastRej60){lastRej60=null;rejSeq60++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej60={gate:predicted,t:Date.now()};rejSeq60++;
    }
    else if(lastRej60){lastRej60=null;rejSeq60++;}
    scheduleGuide60();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide60();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide60();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide60("escape");
});
try{ensureGuide60();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG60=applyLang;
    applyLang=function(l){
      var r=prevLangG60.apply(this,arguments);
      try{gSig="";ensureGuide60();renderGuide60(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
