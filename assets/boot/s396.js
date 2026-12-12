
"use strict";
/* =====================================================================
   Exp 56 ONLY (Lab System V2, forty-third conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 56, like the other fs56 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the power on, opening the
   coolant valve, turning the temperature knob and waiting for
   settling, recording the stage one resistance points across
   the transition, the stage two probe readings, the expulsion
   verdict, and finishing. It also remembers the last refused
   record press: the gate name of the last press the bench
   refused (predicted from the bench state at the press itself,
   by the module's own gate mirror, and confirmed by the
   recorded state not changing). Nothing here writes to the
   bench: opening, navigating and closing the strip only read
   state, so the bench snapshot is untouched by the strip (the
   only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its normal resistances, magnet fields and instrument grids
   openly, and the meter panels themselves display the standing
   resistance and field, so the strip may repeat those and the
   learner's own recorded rows and computed extraction, but it
   never states a sample's critical temperature before the
   learner's own extraction reveals it, and never hints how
   close the standing temperature is to the transition. The
   free-ask button opens the existing Orbi panel (the same
   shared conversation, whose bench-context answers read this
   same bench through the platform's live harvest), and
   guidance usage is logged on the session like other lab
   events. Only experiment 56 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej56=null,rejSeq56=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess56(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===56&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess56();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf56(b){
  try{
    if(window.ORB_LAB_56&&typeof window.ORB_LAB_56.extract==="function")return window.ORB_LAB_56.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf56(b){
  try{
    if(window.ORB_LAB_56&&typeof window.ORB_LAB_56.calc==="function")return window.ORB_LAB_56.calc(b);
  }catch(e){}
  return null;
}
function gateOf56(s){
  try{
    if(window.ORB_LAB_56&&typeof window.ORB_LAB_56.gateKey==="function")return window.ORB_LAB_56.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig56(s){
  try{return JSON.stringify({ix:s.bench.ix,stage:s.bench.stage,samples:s.bench.samples.map(function(x){return [x.rows.length,x.rows.map(function(r){return r.T;}).join(","),x.meiss.length,x.meiss.map(function(r){return r.T;}).join(","),x.verdict||""];})});}catch(e){return "";}
}
function snap56(){
  var s=sess56();if(!s)return null;
  var c=calcOf56(s.bench);if(!c)return null;
  var ex=exOf56(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.rows,ok:!!c.ok};
}
function gateName56(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والطاقة مطفأة: لوحتا العدّادين مظلمتان، فلا مقاومة تُقاس ولا مجال يُقرأ حتى تشغّل الطاقة بضغط مفتاح الطاقة على واجهة المتحكم في المشهد)","the power first gate (recording is refused while the power is off: both meter panels are dark, so there is no resistance to measure and no field to read until you switch the power on by tapping the power rocker on the controller front in the scene)");
  if(k==="valveClosed")return G("بوابة صمام المبرّد (التسجيل مرفوض لأن الحرارة الفعلية لا تتحرك والصمام مغلق، فهي غير مستقرة على القيمة المضبوطة: افتح الصمام بضغط عجلته على أنبوب التبريد وانتظر استقرار الترمومتر)","the coolant valve gate (recording is refused because the actual temperature cannot move while the valve is closed, so it is not settled on the set value: open the valve by tapping its wheel on the cooling pipe and wait for the thermometer to settle)");
  if(k==="notSettled")return G("بوابة استقرار الحرارة (التسجيل مرفوض لأن الحرارة الفعلية ما زالت تتحرك نحو القيمة المضبوطة: التسجيل يكون بالحرارة الفعلية المستقرة على الترمومتر وحدها، فانتظر حتى يستقر تمامًا)","the temperature settling gate (recording is refused because the actual temperature is still moving towards the set value: recording uses the settled actual temperature on the thermometer only, so wait until it settles exactly)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy56(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط مفتاح الطاقة على واجهة المتحكم لتشغيل المنصة، ثم أكمل خطوتك كما كنت.","The remedy is procedural: tap the power rocker on the controller front to switch the bench on, then continue your step as you were.");
  if(k==="valveClosed")return G("العلاج إجرائي: اضغط عجلة صمام المبرّد على أنبوب التبريد لفتحه، وانتظر حتى يستقر الترمومتر على القيمة المضبوطة، ثم سجّل.","The remedy is procedural: tap the coolant valve wheel on the cooling pipe to open it, wait until the thermometer settles on the set value, then record.");
  if(k==="notSettled")return G("العلاج إجرائي: انتظر حتى يستقر الترمومتر على القيمة المضبوطة تمامًا، ثم سجّل بالحرارة الفعلية المستقرة.","The remedy is procedural: wait until the thermometer settles exactly on the set value, then record at the settled actual temperature.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps56(sn){
  var steps=[];
  var c=sn.c;
  var miss=[];
  if(c.rows<c.minRows)miss.push(G("نقاط مسجلة: ","recorded points: ")+c.rows+G(" من "," of ")+c.minRows);
  if(c.rows){
    if(!c.low)miss.push(G("نقطة أسفل الانتقال بمقاومة شبه صفرية","a point below the transition with near zero resistance"));
    if(!c.high)miss.push(G("نقطة فوق الانتقال بالمقاومة العادية الكاملة","a point above the transition with the full normal resistance"));
    if(c.midN<2)miss.push(G("نقطتان على الأقل داخل هبوط المقاومة نفسه بخطوات 1 أو 2 K","at least two points inside the resistance drop itself, at steps of 1 or 2 K"));
    if(!c.plateauHi)miss.push(G("نقطة على الهضبة العادية المسطحة بعيدًا فوق الانتقال (ابدأ من 120 K)","a point on the flat normal plateau well above the transition (start from 120 K)"));
    if(!c.plateauLo)miss.push(G("نقطة أسفل الانتقال بكثير حيث استقرت المقاومة عند الصفر","a point well below the transition where the resistance has settled to zero"));
    if(c.bracketWidth!=null&&c.bracketWidth>4)miss.push(G("نقطتان تحيطان بمنتصف الهبوط وبينهما 4 K على الأكثر","two points bracketing the midpoint of the drop at most 4 K apart"));
  }
  var miss2=[];
  if(!c.meissHiOk)miss2.push(G("قراءة مجس فوق انتقالك بعشر درجات على الأقل","a probe reading at least ten degrees above your transition"));
  if(!c.meissLoOk)miss2.push(G("قراءة مجس أسفل انتقالك بعشر درجات على الأقل","a probe reading at least ten degrees below your transition"));
  steps.push({id:"overview",txt:G(
    "هذه منصة الموصلية الفائقة: كريوستات فيه عينة سيراميكية فوقها مغناطيس، وصمام مبرّد بعجلة على أنبوب التبريد، وواجهة متحكم فيها مفتاح طاقة ومقبض حرارة دوّار ونافذة قيمة مضبوطة ووسادتا خطوة ±1 K، وترمومتر زجاجي للحرارة الفعلية، ولوحة عدّاد هي الأومميتر في المرحلة الأولى ومجس المجال في الثانية، وثلاث عينات A وB وC مقاومتها العادية ومجال مغناطيسها معلنان وحرارتها الحرجة هي المجهول. تختار عينة، وتسجّل مقاومتها عبر الانتقال فيخرج منحنى هبوطه الحاد حرارتك الحرجة من نقطة منتصفه، ثم تقرأ مجس المجال فوق الانتقال وأسفله وتحكم على طرد مايسنر من نسبة قراءتيك.",
    "This is the superconductivity bench: a cryostat holding a ceramic sample with a magnet above it, a coolant valve with a wheel on the cooling pipe, a controller front carrying a power rocker, a rotary temperature knob, a setpoint window and two step pads of 1 K, a glass thermometer for the actual temperature, a meter panel that is the ohmmeter in stage one and the field probe in stage two, and three samples, A, B and C, each with a stated normal resistance and magnet field and a critical temperature that is the unknown. You choose a sample, record its resistance across the transition so the sharp drop of its curve gives your critical temperature from its midpoint, then read the field probe above and below the transition and judge the Meissner expulsion from the ratio of your two readings.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من نقاطك وقراءتي مجسك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your points and your two probe readings, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: اكتملت العينة "+c.sampleName+" بمرحلتيها وحكمك على الطرد، ولوحة الرسم والاستخراج تعرض رسم مقاومتك مقابل الحرارة وخطوات الاستخراج بأرقامك: حرارتك الحرجة من منتصف هبوط منحنى قراءاتك وقراءتا مجسك ونسبتهما. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها، أو اختر عينة أخرى بشريحتها وقسها.",
      "The finishing step: sample "+c.sampleName+" is complete in both its stages with your expulsion verdict, and the graph and extraction panel shows the graph of your resistance against temperature and the extraction steps with your numbers: your critical temperature from the midpoint of the drop of your own readings curve, and your two probe readings and their ratio. Open the Graph and extraction panel, read your result, then press the finish button in it, or choose another sample with its chip and measure it.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة ولوحتا العدّادين مظلمتان، فلا قياس ولا تسجيل. العينة قيد القياس الآن "+c.sampleName+" بمقاومتها العادية المعلنة Rn = "+c.Rn.toFixed(2)+" Ω ومجال مغناطيسها المعلن B0 = "+c.B0+" mT، ولو أردت غيرها اخترها بشريحتها فوق المشهد. اضغط مفتاح الطاقة على واجهة المتحكم في المشهد لتشغيل المنصة، وافتح صمام المبرّد بضغط عجلته على أنبوب التبريد.",
      "The switching the bench on step: the power is off and both meter panels are dark, so there is no measurement and no recording. The sample in use now is "+c.sampleName+", with a stated normal resistance of Rn = "+c.Rn.toFixed(2)+" ohm and a stated magnet field of B0 = "+c.B0+" mT; if you want a different one, choose it with its chip above the scene. Tap the power rocker on the controller front in the scene to switch the bench on, and open the coolant valve by tapping its wheel on the cooling pipe.")});
  }else if(!c.settled&&!c.valve){
    steps.push({id:"stage",txt:G(
      "خطوة فتح صمام المبرّد: الصمام مغلق فالحرارة الفعلية ثابتة عند "+c.Tact+" K على الترمومتر مهما غيّرت القيمة المضبوطة "+c.Tset+" K، ولا تسجيل بحرارة غير مستقرة. اضغط عجلة الصمام على أنبوب التبريد في المشهد لفتحه، وانتظر حتى يستقر الترمومتر على القيمة المضبوطة تمامًا قبل التسجيل.",
      "The opening the coolant valve step: the valve is closed, so the actual temperature is holding at "+c.Tact+" K on the thermometer whatever you set ("+c.Tset+" K), and there is no recording at an unsettled temperature. Tap the valve wheel on the cooling pipe in the scene to open it, and wait until the thermometer settles exactly on the set value before recording.")});
  }else if(!c.settled){
    steps.push({id:"stage",txt:G(
      "خطوة انتظار الاستقرار: الحرارة الفعلية "+c.Tact+" K على الترمومتر تتحرك نحو القيمة المضبوطة "+c.Tset+" K. التسجيل يكون بالحرارة الفعلية المستقرة وحدها، فانتظر حتى يستقر الترمومتر على القيمة المضبوطة تمامًا ثم سجّل.",
      "The waiting for settling step: the actual temperature, "+c.Tact+" K on the thermometer, is moving towards the set value of "+c.Tset+" K. Recording uses the settled actual temperature only, so wait until the thermometer settles exactly on the set value, then record.")});
  }else if(c.stage===2&&c.meissReady){
    steps.push({id:"stage",txt:G(
      "خطوة حكم الطرد: قراءتا مجسك فوق الانتقال وأسفله جاهزتان للعينة "+c.sampleName+". افتح لوحة «الرسم والاستخراج» واقرأ القراءتين ونسبة السفلى إلى العليا بأرقامك، واحكم بنفسك: هل طردت العينة المجال من داخلها حين أصبحت فائقة التوصيل؟ اختر حكمك من الزرين في اللوحة ثم اضغط زر الإنهاء فيها.",
      "The expulsion verdict step: your two probe readings above and below the transition are ready for sample "+c.sampleName+". Open the Graph and extraction panel, read the two readings and the ratio of the lower to the upper with your numbers, and judge yourself: did the sample expel the field from its interior when it became superconducting? Choose your verdict from the two buttons in the panel, then press the finish button in it.")});
  }else if(c.stage===2){
    steps.push({id:"stage",txt:G(
      "خطوة قراءتي مجس المجال: أنت في المرحلة الثانية على العينة "+c.sampleName+" وحرارتك الحرجة من منحنى قراءاتك "+(c.tcHat!=null?c.tcHat.toFixed(1):"")+" K. سجّل قراءة المجس عند حرارة فوق انتقالك بعشر درجات على الأقل، ثم برّد أسفل منه بعشر درجات على الأقل وسجّل القراءة الثانية، بالحرارة المستقرة على الترمومتر وحدها. الناقص الآن: "+miss2.join(" · ")+".",
      "The two field probe readings step: you are in stage two on sample "+c.sampleName+", and your critical temperature from your own readings curve is "+(c.tcHat!=null?c.tcHat.toFixed(1):"")+" K. Record a probe reading at a temperature at least ten degrees above your transition, then cool at least ten degrees below it and record the second reading, at the settled thermometer temperature only. Still missing: "+miss2.join(" · ")+".")});
  }else if(c.stage1){
    steps.push({id:"stage",txt:G(
      "خطوة فتح المرحلة الثانية: اكتملت المرحلة الأولى للعينة "+c.sampleName+" وفتح رسمها واستخراجها، وحرارتك الحرجة من منتصف هبوط منحنى قراءاتك "+(c.tcHat!=null?c.tcHat.toFixed(1):"")+" K. افتح المرحلة الثانية من شريحتها فوق المشهد وسجّل قراءتي مجس المجال فوق انتقالك وأسفله بعشر درجات على الأقل في كل اتجاه.",
      "The opening stage two step: stage one of sample "+c.sampleName+" is complete, opening its graph and extraction, and your critical temperature from the midpoint of the drop of your own readings curve is "+(c.tcHat!=null?c.tcHat.toFixed(1):"")+" K. Open stage two from its chip above the scene and record the two field probe readings at least ten degrees above and below your transition.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة نقاط المرحلة الأولى: الطاقة تعمل والعينة قيد القياس "+c.sampleName+"، وسجلت "+c.rows+" نقطة من "+c.minRows+" على الأقل عبر الانتقال. أدر مقبض الحرارة بسحبه حول مركزه إلى درجة حرارة، واضبطها بوسادتي الخطوة ±1 K أو بأسهم لوحة المفاتيح، وانتظر استقرار الترمومتر، واقرأ المقاومة على الأومميتر، ثم اضغط زر تسجيل هذه النقطة. انزل بخطوات واسعة بعيدًا عن الهبوط وبخطوات 1 أو 2 K عبر الهبوط نفسه. الحرارة الفعلية الواقفة الآن "+c.Tact+" K والمقاومة المعروضة "+(c.Rstanding!=null?c.Rstanding.toFixed(2):"")+" Ω.",
      "The stage one points step: the power is on, the sample in use is "+c.sampleName+", and you have recorded "+c.rows+" points of at least "+c.minRows+" across the transition. Rotate the temperature knob by dragging it around its centre to a temperature, refine it with the step pads of 1 K or with the keyboard arrows, wait for the thermometer to settle, read the resistance on the ohmmeter, then press Record this point. Come down in wide steps far from the drop and in steps of 1 or 2 K across the drop itself. The standing actual temperature now is "+c.Tact+" K and the displayed resistance is "+(c.Rstanding!=null?c.Rstanding.toFixed(2):"")+" ohm.")});
  }
  if(lastRej56){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName56(lastRej56.gate)+". "+gateRemedy56(lastRej56.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName56(lastRej56.gate)+". "+gateRemedy56(lastRej56.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+c.rows+" نقطة مرحلة أولى للعينة "+c.sampleName+" و"+c.meiss+" قراءة مجس"+(miss.length&&!c.stage1?("، والناقص للمرحلة الأولى الآن: "+miss.join(" · ")):"، واكتملت مرحلتها الأولى")+"، والعينات المكتملة "+c.doneSamples+" من 3، واستخراج العينة قيد القياس "+(sn.ok?"محسوب من أرقامك":"لم يكتمل بعد")+". إكمال عينة واحدة يكفي هدف التجربة، ولكل عينة صفوفها وقراءات مجسها المحفوظة.",
    "Your progress: you have recorded "+c.rows+" stage one points for sample "+c.sampleName+" and "+c.meiss+" probe readings"+(miss.length&&!c.stage1?(", and still missing for stage one: "+miss.join(" · ")):", and its stage one is complete")+", completed samples "+c.doneSamples+" of 3, and the extraction of the sample in use is "+(sn.ok?"computed from your numbers":"not complete yet")+". Completing one sample is enough for the goal of the experiment, and each sample keeps its own preserved rows and probe readings.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" نقطة مسجلة للعينة "+c.sampleName+": افتح لوحة «الجدول» من شريط الأدوات وراجع كل نقطة: الحرارة الفعلية المستقرة والمقاومة المعروضة لحظة التسجيل، وقراءات مجس المجال أسفلها. كل نقطة مسجلة تدخل الرسم والاستخراج، فلا صفوف مستبعدة، لأن البوابات ترفض التسجيل الخاطئ قبل وقوعه، ونقطة جديدة عند حرارة مسجلة تحل محل نقطة تلك الحرارة.",
      "You have "+sn.done+" recorded points for sample "+c.sampleName+": open the Table panel from the tools rail and review every point: the settled actual temperature and the displayed resistance at the moment of recording, with the field probe readings below them. Every recorded point enters the graph and the extraction, so there are no excluded rows, because the gates refuse a wrong recording before it lands, and a new point at a recorded temperature replaces the point of that temperature.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع نقاط العينة قيد القياس: كل نقطة فيها الحرارة الفعلية المستقرة على الترمومتر والمقاومة كما عرضها الأومميتر لحظة التسجيل، وقراءات مجس المجال في المرحلة الثانية. لا يوجد ما تكتبه بيدك: الترمومتر المستقر وقراءة العدّاد لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers the points of the sample in use: every point carries the settled actual temperature on the thermometer and the resistance as the ohmmeter displayed it at the moment of recording, with the field probe readings in stage two. There is nothing to type: the settled thermometer and the meter reading at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:c.stage1?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: رسم مقاومتك مقابل الحرارة، ومنتصف الهبوط بين أعلى مقاومة سجلتها وأدناها، والاستيفاء الخطي بين نقطتيك المحيطتين به، فحرارتك الحرجة مقابل المقبولة لهذه العينة وفرقها ونسبة خطئك، بعد أن سجلت كل نقطة بنفسك عبر الانتقال.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: the graph of your resistance against temperature, the midpoint of the drop between the highest and lowest resistances you recorded, and the linear interpolation between your two bracketing points, so your critical temperature against the accepted value of this sample, its difference and your percentage error, after you recorded every point yourself across the transition.")
    :G(
    "لوحة الرسم والاستخراج ترسم مقاومتك مقابل الحرارة وتستخرج حرارتك الحرجة من منتصف الهبوط متى سجلت ثماني نقاط على الأقل تمتد من الهضبة العادية فوق الانتقال إلى الصفر أسفله، بنقطتين داخل الهبوط ونقطتين تحيطان بمنتصفه وبينهما 4 K على الأكثر لعينة واحدة، لكنها مقفلة قبل ذلك وتسمّي الناقص، لأن منتصفًا من نقاط متباعدة عبر الهبوط يضيع بينها.",
    "The graph and extraction panel plots your resistance against temperature and extracts your critical temperature from the midpoint of the drop once you have recorded at least eight points spanning from the normal plateau above the transition to zero below it, with two points inside the drop and two bracketing its midpoint at most 4 K apart, for one sample, but it is locked before that and names what is missing, because a midpoint from distant points across the drop is lost between them.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك وحكمك ودرجتك تُحفَظ من نقاطك وقراءتي مجسك أنت. ولو أردت عينة أخرى اخترها بشريحتها أولًا، فالإنهاء يعتمد العينة قيد القياس المكتملة.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction, your verdict and your score are saved from your own points and probe readings. If you want another sample, choose it with its chip first, for finishing adopts the completed sample in use.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تكتمل مرحلتا عينة واحدة: ثماني نقاط على الأقل عبر الانتقال في الأولى، وقراءتا مجس فوق الانتقال وأسفله وحكمك على الطرد في الثانية، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when both stages of one sample are complete: at least eight points across the transition in stage one, and the two probe readings above and below the transition with your expulsion verdict in stage two, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId56(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej56)return "reject";
  return "stage";
}
function sig56(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.valve?1:0,sn.c.stage,sn.c.Tset,sn.c.Tact,
    sn.c.rows,sn.c.meiss,sn.c.stage1?1:0,sn.c.meissReady?1:0,sn.c.verdict||"",
    sn.ok?1:0,sn.finished?1:0,sn.c.doneSamples,rejSeq56].join("|");
}
function scheduleGuide56(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide56(false);});
}
function renderGuide56(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap56();if(!sn)return;
  var sg=sig56(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps56(sn),act=activeId56(sn),actIx=0;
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
  var rb=document.getElementById("fs56OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide56(dir){
  var sn=snap56();if(!sn)return;
  var steps=steps56(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide56(true);
}
function openGuide56(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide56(true);
}
function closeGuide56(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide56(true);
}
function toggleGuide56(){
  if(!gEls)return;
  if(gOpen)closeGuide56("rail");else openGuide56();
}
function openPanel56(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip56(centre,shell){
  var strip=document.createElement("div");strip.className="fs56g-strip";strip.id="fs56Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs56g-img";
  var main=document.createElement("div");main.className="fs56g-main";
  var head=document.createElement("div");head.className="fs56g-head";
  var title=document.createElement("b");title.className="fs56g-title";
  var count=document.createElement("span");count.className="fs56g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs56g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs56g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs56g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs56g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs56g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs56g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs56g-btn fs56g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs56g-scrim";
  scrim.addEventListener("click",function(){closeGuide56("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide56(-1);});
  next.addEventListener("click",function(){navGuide56(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide56(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel56();});
  close.addEventListener("click",function(){closeGuide56("button");});
}
function ensureGuide56(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[56])return;
  var shell=document.querySelector("#expStage .fs56-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs56OrbiBtn");
  if(rb&&!rb.getAttribute("data-g56")){
    rb.setAttribute("data-g56","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide56();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs56-centre");
  if(centre&&!centre.querySelector("#fs56Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip56(centre,shell);
    renderGuide56(true);
  }
  var stEl=document.getElementById("scState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide56();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#scRec"))return;
  var sn0=snap56();if(!sn0)return;
  var preSig=stateSig56(sn0.s);
  var predicted=sn0.finished?null:gateOf56(sn0.s);
  setTimeout(function(){
    var sn1=snap56();if(!sn1)return;
    if(stateSig56(sn1.s)!==preSig){
      if(lastRej56){lastRej56=null;rejSeq56++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej56={gate:predicted,t:Date.now()};rejSeq56++;
    }
    else if(lastRej56){lastRej56=null;rejSeq56++;}
    scheduleGuide56();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide56();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide56();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide56("escape");
});
try{ensureGuide56();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG56=applyLang;
    applyLang=function(l){
      var r=prevLangG56.apply(this,arguments);
      try{gSig="";ensureGuide56();renderGuide56(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
