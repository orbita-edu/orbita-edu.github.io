
"use strict";
/* =====================================================================
   Exp 79 ONLY (Lab System V2, thirty-fourth conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which unknown is fitted, its phase, whether the
   zero adjustment is confirmed, the chosen range and its stated
   internal resistance, whether the unknown is connected and
   whether the finger pad is on, how many counted, distinct and
   excluded runs the table holds with their named causes,
   whether the extraction is open, and the gate name of the last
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
   its centre-scale value, its ranges and their internal
   resistances and its deflection window openly, so the strip
   may repeat those and the learner's own recorded rows and
   computed extraction; it never states an unknown's hidden
   true value, the knob error, the body resistance or the scale
   reading standing on the dial, and never says how close a
   computed extraction is to any target. The free-ask button
   opens the existing Orbi panel (the same shared conversation,
   whose bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on the
   session like other lab events. Only experiment 79 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej79=null,rejSeq79=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess79(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===79&&s.bench&&s.bench.runs)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess79();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf79(b){
  try{
    if(window.ORB_LAB_79&&typeof window.ORB_LAB_79.extract==="function")return window.ORB_LAB_79.extract(b);
  }catch(e){}
  return {ok:false,counted:[],excluded:[],gates:{counted:0,distinct:0,need:4}};
}
function calcOf79(b){
  try{
    if(window.ORB_LAB_79&&typeof window.ORB_LAB_79.calc==="function")return window.ORB_LAB_79.calc(b);
  }catch(e){}
  return null;
}
function gateOf79(s){
  try{
    if(window.ORB_LAB_79&&typeof window.ORB_LAB_79.gateKey==="function")return window.ORB_LAB_79.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig79(s){
  try{var b=s.bench;return JSON.stringify({p:b.phase,z:b.zeroOk,c:b.connected,u:b.unk,m:b.range,t:b.touch,r:b.runs});}catch(e){return "";}
}
function snap79(){
  var s=sess79();if(!s)return null;
  var c=calcOf79(s.bench);if(!c)return null;
  var ex=exOf79(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,counted:c.counted,distinct:c.distinct,total:c.runs,excluded:c.excluded,ok:!!c.ok};
}
function gateName79(k){
  if(k==="zeroFirst")return G("بوابة الضبط الصفري أولًا (لا تسجيل والطرفان مقصّران في خطوة الضبط: لا توجد مجهولة موصّلة ولا قراءة تدريج تُلتقط حتى تؤكد الضبط الصفري والمؤشر على صفر أوم وتنتقل المنصة إلى القياس)","the zero adjustment first gate (no recording while the leads are shorted in the adjustment step: there is no connected unknown and no scale reading to capture until you confirm the zero adjustment with the needle on zero ohm and the bench moves to measuring)");
  if(k==="zeroOff")return G("بوابة وقوف المؤشر على الصفر (تأكيد الضبط مرفوض والمؤشر لا يقف على علامة صفر أوم بعد: المقاومة الداخلية ما زالت مزاحة عن قيمتها المعايرة، فتأكيدها الآن يترك إزاحة منهجية في كل قياس تالٍ)","the needle standing on zero gate (confirming the adjustment is refused while the needle does not stand on the zero ohm mark yet: the internal resistance is still shifted from its calibrated value, so confirming it now would leave a systematic shift in every following measurement)");
  if(k==="offScale")return G("بوابة قراءة المؤشر داخل التدريج (المؤشر خارج مدى التدريج المقروء على هذا المدى، فلا قيمة تدريج صادقة تُلتقط: المدى أصغر بكثير من المجهولة حتى التصق المؤشر بطرف اللانهاية)","the needle reading inside the scale gate (the needle is outside the readable span of the scale on this range, so there is no honest scale value to capture: the range is far smaller than the unknown, so the needle is pressed against the infinity end)");
  if(k==="maxRuns")return G("بوابة الحد الأقصى للقياسات (بلغ جدولك عشرة قياسات، فلا توصيل ولا تسجيل جديد حتى تحذف قياسًا من الجدول أو تمسح الكل وتبدأ من جديد أو تكمل من لوحة الرسم والاستخراج)","the maximum runs gate (your table holds ten runs, so there is no new connection or recording until you delete a run from the table, or clear all and start afresh, or continue from the graph and extraction panel)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy79(k){
  if(k==="zeroFirst")return G("العلاج إجرائي: اسحب مقبض الضبط الصفري دائريًا، أو المس نصفه لخطوات دقيقة، حتى يقف المؤشر على علامة صفر أوم والطرفان مقصّران، ثم اضغط زر تأكيد الضبط الصفري، وبعدها ركّب مجهولة واختر مداها ووصّلها وسجّل.","The remedy is procedural: drag the zero adjustment knob in a circle, or tap its half for fine steps, until the needle stands on the zero ohm mark with the leads shorted, then press the confirm zero adjustment button, and after that fit an unknown, choose its range, connect it and record.");
  if(k==="zeroOff")return G("العلاج إجرائي: واصل سحب مقبض الضبط الصفري في الاتجاه الذي يقرّب المؤشر من علامة الصفر، بخطوات دقيقة بلمس نصف المقبض عند الاقتراب، حتى يقف المؤشر على الصفر تمامًا أو على بُعد شعرة منه، ثم أكّد الضبط من جديد.","The remedy is procedural: keep dragging the zero adjustment knob in the direction that brings the needle closer to the zero mark, with fine steps by tapping the half of the knob as you approach, until the needle stands exactly on zero or a hair's breadth from it, then confirm the adjustment anew.");
  if(k==="offScale")return G("العلاج إجرائي: افصل المجهولة بلمسها في المقبس، وارفع مضاعف المدى بمفتاح المدى الدوّار حتى يعود المؤشر داخل التدريج قرب منتصف المقياس، ثم وصّلها من جديد وسجّل قراءتها.","The remedy is procedural: release the unknown by tapping it in the socket, raise the range multiplier with the rotary range switch until the needle returns inside the scale near its centre, then connect it again and record its reading.");
  if(k==="maxRuns")return G("العلاج إجرائي: افتح لوحة الجدول واحذف قياسًا لا تحتاجه، أو امسح كل القياسات وابدأ من جديد، أو أكمل من لوحة الرسم والاستخراج إن كان استخراجك مكتملًا.","The remedy is procedural: open the Table panel and delete a run you do not need, or clear all the runs and start afresh, or continue from the graph and extraction panel if your extraction is complete.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps79(sn){
  var steps=[];
  var c=sn.c;
  steps.push({id:"overview",txt:G(
    "هذه منصة أفوميتر تناظري لقياس مقاومات مجهولة في قسم الأومميتر: قرص بتدريج أوم أحمر معكوس غير خطي صفره يمينًا ولانهايته يسارًا وقيمة منتصفه المطبوعة 20 Ω، ومقبض ضبط صفري، ومفتاح مدى دوّار بمضاعفات ×1 و×10 و×100 و×1000، وصينية خمس مجهولات ومقبس قياس ولوحة لمس الطرفين بالأصابع. تضبط الصفر والطرفان مقصّران، ثم تختار لكل مجهولة مدى يضع المؤشر قرب منتصف المقياس، وتسجّل قراءة التدريج في مضاعف المدى، والاستخراج متوسط نسبة خطأ قياساتك ودقتها المتوسطة ضد القيم الحقيقية.",
    "This is an analog avometer bench for measuring unknown resistances in its ohmmeter section: a dial with a reversed nonlinear red ohm scale, zero on the right and infinity on the left and its printed centre value 20 ohm; a zero adjustment knob; a rotary range switch with multipliers times 1, times 10, times 100 and times 1000; a tray of five unknowns, a test socket and a touch both ends finger pad. You adjust the zero with the leads shorted, then choose for each unknown a range that puts the needle near the centre of the scale, and record the scale reading times the range multiplier, and the extraction is the mean percentage error of your measurements and their mean accuracy against the true values.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من قياساتك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your runs, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: استخراجك محسوب من قياساتك على "+sn.distinct+" مجهولات مختلفة، ولوحة الرسم والاستخراج تعرض لكل مجهولة قراءتك في مضاعف مداها ومقارنتها بقيمتها الحقيقية ونسبة خطئها، ثم متوسط نسب الخطأ ودقتك المتوسطة. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها.",
      "The finishing step: your extraction is computed from your runs over "+sn.distinct+" different unknowns, and the graph and extraction panel shows for every unknown your reading times its range multiplier, its comparison with its true value and its percentage error, then the mean of the percentage errors and your mean accuracy. Open the Graph and extraction panel, read your result, then press the finish button in it.")});
  }else if(c.phase==="zero"&&c.zeroSide==="on"){
    steps.push({id:"stage",txt:G(
      "خطوة تأكيد الضبط الصفري: الطرفان مقصّران والمؤشر يقف على علامة صفر أوم، فالمقاومة الداخلية الآن معايرة كما يجب. اضغط زر «تأكيد الضبط الصفري: المؤشر على صفر أوم» فوق المشهد فتنتقل المنصة إلى القياس، ثم ركّب أول مجهولة من الصينية واختر مداها.",
      "The confirming the zero adjustment step: the leads are shorted and the needle stands on the zero ohm mark, so the internal resistance is now calibrated as it should be. Press the Confirm zero adjustment: the needle is on zero ohm button above the scene and the bench moves to measuring, then fit the first unknown from the tray and choose its range.")});
  }else if(c.phase==="zero"){
    steps.push({id:"stage",txt:G(
      "خطوة الضبط الصفري: الطرفان مقصّران بسلك في مقبس القياس، والمؤشر لا يقف على الصفر لأن بطارية الجهاز ضعفت مع العمر. اسحب مقبض الضبط الصفري أسفل القرص دائريًا، أو المس نصفه الأيمن أو الأيسر لخطوات دقيقة، حتى يقف المؤشر على علامة صفر أوم، ثم أكّد الضبط. تخطي هذه الخطوة يزيح كل قياساتك إزاحة منهجية وتُستبعد كلها.",
      "The zero adjustment step: the leads are shorted by a wire in the test socket, and the needle does not stand on zero because the battery of the instrument has weakened with age. Drag the zero adjustment knob below the dial in a circle, or tap its right or left half for fine steps, until the needle stands on the zero ohm mark, then confirm the adjustment. Skipping this step shifts all your measurements by a systematic shift and they are all excluded.")});
  }else if(c.connected&&c.touch){
    steps.push({id:"stage",txt:G(
      "خطوة التسجيل وأصابعك على الطرفين: المجهولة "+(c.unk+1)+" موصّلة على مدى ×"+c.range+" وأصابعك تلمس طرفيها معًا، فمقاومة جسمك على التوازي معها الآن والمؤشر منزاح عن موضعه الطبيعي. اضغط زر التسجيل إن شئت لترى الاستبعاد بنفسك مع المجهولات الكبيرة، ثم أطفئ لوحة لمس الطرفين وأعد القياس نظيفًا.",
      "The recording with your fingers on both ends step: unknown "+(c.unk+1)+" is connected on the times "+c.range+" range and your fingers touch both its ends together, so your body resistance is in parallel with it now and the needle is displaced from its natural position. Press the record button if you wish to see the exclusion yourself with the large unknowns, then switch off the touch both ends pad and repeat the measurement cleanly.")});
  }else if(c.connected){
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل قراءة المؤشر: المجهولة "+(c.unk+1)+" موصّلة على مدى ×"+c.range+" ومقاومته الداخلية على هذا المدى "+c.ri+" Ω، والمؤشر يقف على تدريج الأوم الأحمر. اقرأ موضعه بنفسك، ثم اضغط زر التسجيل فيُلتقط كما يعرض بالضبط وتُحسب المقاومة بضرب قراءة التدريج في مضاعف المدى. إن وقف المؤشر في الطرف المضغوط أو ملتصقًا بالصفر فالقياس مستبعد، وعلاجُه تغيير المدى خطوة نحو المنتصف.",
      "The recording the needle reading step: unknown "+(c.unk+1)+" is connected on the times "+c.range+" range, its internal resistance on this range is "+c.ri+" ohm, and the needle stands on the red ohm scale. Read its position yourself, then press the record button and it is captured exactly as displayed and the resistance is computed by multiplying the scale reading by the range multiplier. If the needle stands in the compressed end or pressed against zero the run is excluded, and its remedy is to change the range one step toward the centre.")});
  }else if(!c.zeroOk){
    steps.push({id:"stage",txt:G(
      "خطوة الرجوع إلى الضبط الصفري: أنت في القياس والضبط الصفري غير مؤكد، فكل قياس تسجّله الآن منزاح إزاحة منهجية ويُستبعد من الاستخراج. اضغط زر «قصّر الطرفين وإعادة الضبط الصفري» فوق المشهد، واسحب المقبض حتى يقف المؤشر على صفر أوم، وأكّد الضبط، ثم أعد قياساتك بمديات مناسبة.",
      "The returning to the zero adjustment step: you are measuring with the zero adjustment unconfirmed, so every run you record now is shifted by a systematic shift and is excluded from the extraction. Press the Short the leads and repeat the zero adjustment button above the scene, drag the knob until the needle stands on zero ohm, confirm the adjustment, then repeat your measurements at suitable ranges.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة اختيار المجهولة والمدى: الضبط الصفري مؤكد، والمجهولة المركبة "+(c.unk+1)+" على مدى ×"+c.range+" ومقاومته الداخلية "+c.ri+" Ω، وقياساتك المحسوبة "+sn.counted+" لمجهولات مختلفة "+sn.distinct+". ركّب المجهولة التي تريدها من الصينية، واختر بمفتاح المدى الدوّار مدى يضع المؤشر قرب منتصف المقياس، ثم المس المقاومة في المقبس لتوصيلها. واترك لوحة لمس الطرفين مطفأة.",
      "The choosing the unknown and the range step: the zero adjustment is confirmed, the fitted unknown is "+(c.unk+1)+" on the times "+c.range+" range with an internal resistance of "+c.ri+" ohm, and your counted runs are "+sn.counted+" for distinct unknowns "+sn.distinct+". Fit the unknown you want from the tray, choose with the rotary range switch a range that puts the needle near the centre of the scale, then tap the resistor in the socket to connect it. And leave the touch both ends pad off.")});
  }
  if(lastRej79){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName79(lastRej79.gate)+". "+gateRemedy79(lastRej79.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName79(lastRej79.gate)+". "+gateRemedy79(lastRej79.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+sn.total+" قياسًا، منها "+sn.counted+" محسوب لمجهولات مختلفة "+sn.distinct+" و"+sn.excluded+" مستبعد، والاستخراج يحتاج 4 قياسات محسوبة لأربع مجهولات مختلفة، واستخراجك "+(sn.ok?"محسوب من قياساتك":"لم يفتح بعد")+"، والضبط الصفري "+(c.zeroOk?"مؤكد":"غير مؤكد بعد")+". قياس المجهولة نفسها أكثر من مرة يُجمع في متوسطها، لكنه لا يغني عن تعدد المجهولات.",
    "Your progress: you have recorded "+sn.total+" runs, of which "+sn.counted+" are counted for distinct unknowns "+sn.distinct+" and "+sn.excluded+" excluded, and the extraction needs 4 counted runs for four different unknowns, and your extraction is "+(sn.ok?"computed from your runs":"not open yet")+", and the zero adjustment is "+(c.zeroOk?"confirmed":"not confirmed yet")+". Measuring the same unknown more than once gathers into its mean, but it does not replace multiplying the unknowns.")});
  if(sn.total){
    steps.push({id:"table",txt:G(
      "عندك "+sn.total+" قياس مسجل: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: المجهولة والمدى وقراءة التدريج كما التقطها زر التسجيل والمقاومة المحسوبة وحالة القياس. الصف المستبعد يسمّي الجدول سببه بعينه: ضبط صفري غير مؤكد، أو مؤشر خارج نافذة الانحراف الصادقة، أو لمس الطرفين معًا على مقاومة كبيرة.",
      "You have "+sn.total+" recorded runs: open the Table panel from the tools rail and review every row: the unknown, the range, the scale reading as the record button captured it, the computed resistance and the status of the run. The table names the exact cause of an excluded row: zero adjustment unconfirmed, or needle outside the honest deflection window, or both terminals touched together on a large resistance.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياساتك: كل صف فيه المجهولة والمدى وقراءة التدريج والمقاومة المحسوبة بضربها في مضاعف المدى وحالة القياس محسوبًا أو مستبعدًا وسبب الاستبعاد. لا يوجد ما تكتبه بيدك: موضع المؤشر كما يعرض لحظة التسجيل هو القياس نفسه.",
      "The Table panel in the tools rail gathers your runs: every row carries the unknown, the range, the scale reading, the resistance computed by multiplying it by the range multiplier, and the status of the run, counted or excluded and the cause of the exclusion. There is nothing to type: the position of the needle as it shows at the instant of recording is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: لكل مجهولة قراءتك في مضاعف مداها، ومتوسط قياساتها ضد قيمتها الحقيقية ونسبة خطئها، ونقطة كل مجهولة على الرسم ارتفاعها نسبة خطئها والخط المتقطع عند قاعدة الدقة 3.5 بالمئة، ثم متوسط نسب الخطأ ودقتك المتوسطة. لاحظ أن القيم الحقيقية لم تظهر إلا هنا، بعد أن قستها بنفسك.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: for every unknown your reading times its range multiplier, the mean of its measurements against its true value and its percentage error, and every unknown's point on the graph, its height its percentage error with the dashed line at the 3.5 percent accuracy rule, then the mean of the percentage errors and your mean accuracy. Note that the true values appeared only here, after you measured them yourself.")
    :G(
    "لوحة الرسم والاستخراج ترسم نسبة خطأ كل مجهولة محسوبة ضد قيمتها الحقيقية وتحسب متوسط نسب الخطأ والدقة المتوسطة متى اكتملت 4 قياسات محسوبة لأربع مجهولات مختلفة، لكنها مقفلة قبل ذلك وتسمّي ما ينقصك، لأن متوسط خطأ من مجهولة أو اثنتين ليس حكمًا على قياسك كله.",
    "The graph and extraction panel plots the percentage error of every counted unknown against its true value and computes the mean of the percentage errors and the mean accuracy once 4 counted runs for four different unknowns are complete, but it is locked before that and names what you are missing, because a mean error from one or two unknowns is not a verdict on your whole measurement.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من قياساتك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own runs.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين يكتمل الاستخراج بأربع قياسات محسوبة لمجهولات مختلفة، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the extraction is complete with four counted runs for different unknowns, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId79(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej79)return "reject";
  return "stage";
}
function sig79(sn){
  return [sn.c.phase,sn.c.zeroOk?1:0,sn.c.zeroSide||"",sn.c.unk,sn.c.range,
    sn.c.touch?1:0,sn.c.connected?1:0,sn.total,sn.counted,sn.distinct,sn.excluded,
    sn.ok?1:0,sn.finished?1:0,rejSeq79].join("|");
}
function scheduleGuide79(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide79(false);});
}
function renderGuide79(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap79();if(!sn)return;
  var sg=sig79(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps79(sn),act=activeId79(sn),actIx=0;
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
  var rb=document.getElementById("fs79OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide79(dir){
  var sn=snap79();if(!sn)return;
  var steps=steps79(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide79(true);
}
function openGuide79(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide79(true);
}
function closeGuide79(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide79(true);
}
function toggleGuide79(){
  if(!gEls)return;
  if(gOpen)closeGuide79("rail");else openGuide79();
}
function openPanel79(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip79(centre,shell){
  var strip=document.createElement("div");strip.className="fs79g-strip";strip.id="fs79Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs79g-img";
  var main=document.createElement("div");main.className="fs79g-main";
  var head=document.createElement("div");head.className="fs79g-head";
  var title=document.createElement("b");title.className="fs79g-title";
  var count=document.createElement("span");count.className="fs79g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs79g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs79g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs79g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs79g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs79g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs79g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs79g-btn fs79g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs79g-scrim";
  scrim.addEventListener("click",function(){closeGuide79("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide79(-1);});
  next.addEventListener("click",function(){navGuide79(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide79(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel79();});
  close.addEventListener("click",function(){closeGuide79("button");});
}
function ensureGuide79(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[79])return;
  var shell=document.querySelector("#expStage .fs79-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs79OrbiBtn");
  if(rb&&!rb.getAttribute("data-g79")){
    rb.setAttribute("data-g79","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide79();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs79-centre");
  if(centre&&!centre.querySelector("#fs79Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip79(centre,shell);
    renderGuide79(true);
  }
  var stEl=document.getElementById("avState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide79();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var isRec=!!t.closest("#avRec"),isConf=!!t.closest("#avConfirm");
  if(!isRec&&!isConf)return;
  var sn0=snap79();if(!sn0)return;
  var preSig=stateSig79(sn0.s);
  var predicted=sn0.finished?null:(isConf
    ?((sn0.c.phase==="zero"&&sn0.c.zeroSide!=="on")?"zeroOff":null)
    :gateOf79(sn0.s));
  setTimeout(function(){
    var sn1=snap79();if(!sn1)return;
    if(stateSig79(sn1.s)!==preSig){
      if(lastRej79){lastRej79=null;rejSeq79++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej79={gate:predicted,t:Date.now()};rejSeq79++;
    }
    else if(lastRej79){lastRej79=null;rejSeq79++;}
    scheduleGuide79();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide79();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide79();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide79("escape");
});
try{ensureGuide79();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG79=applyLang;
    applyLang=function(l){
      var r=prevLangG79.apply(this,arguments);
      try{gSig="";ensureGuide79();renderGuide79(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
