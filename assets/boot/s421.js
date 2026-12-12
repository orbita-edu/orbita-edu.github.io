
"use strict";
/* =====================================================================
   Exp 3 ONLY (Lab System V2, forty-eighth conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 3, like the other fs3 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the supply on, choosing a
   heating time, running the heater, recording runs at
   different energies, and finishing. It also remembers the
   last refused record press: the gate name of the last press
   the bench refused (predicted from the bench state at the
   press itself, by the module's own gate mirror, and confirmed
   by the recorded rows not changing). Nothing here writes to
   the bench: opening, navigating and closing the strip only
   read state, so the bench snapshot is untouched by the strip
   (the only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   the heater power P = 24 W, the knob time range and the metal
   names openly, and the balance and thermometer themselves
   display the standing mass and temperature, so the strip may
   repeat those and the learner's own recorded rows and
   computed extraction, but it never states a specific heat
   before the extraction, and never hints what rise a later run
   will give. The free-ask button opens the existing Orbi panel
   (the same shared conversation, whose bench-context answers
   read this same bench through the platform's live harvest),
   and guidance usage is logged on the session like other lab
   events. Only experiment 3 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej3=null,rejSeq3=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess3(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===3&&s.bench&&s.bench.mat)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess3();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf3(s){
  try{
    if(window.ORB_LAB_3&&typeof window.ORB_LAB_3.extract==="function")return window.ORB_LAB_3.extract(s);
  }catch(e){}
  return {ok:false};
}
function calcOf3(s){
  try{
    if(window.ORB_LAB_3&&typeof window.ORB_LAB_3.calc==="function")return window.ORB_LAB_3.calc(s);
  }catch(e){}
  return null;
}
function gateOf3(s){
  try{
    if(window.ORB_LAB_3&&typeof window.ORB_LAB_3.gateKey==="function")return window.ORB_LAB_3.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig3(s){
  try{return JSON.stringify(s.rows);}catch(e){return "";}
}
function snap3(){
  var s=sess3();if(!s)return null;
  var c=calcOf3(s);if(!c)return null;
  var ex=exOf3(s);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.total,ok:!!c.ok};
}
function gateName3(k){
  if(k==="powerOff")return G("بوابة مصدر الطاقة (التسجيل مرفوض لأن مصدر الطاقة مطفأ: لمبته مطفأة، فشغّله بلمس مفتاحه المتأرجح المرسوم على واجهته أولًا، ثم سخّن وسجّل)","the power supply gate (recording is refused because the power supply is off: its lamp is dark, so switch it on by tapping its drawn rocker switch on its front first, then heat and record)");
  if(k==="heating")return G("بوابة انتهاء التسخين (التسجيل مرفوض لأن السخان ما زال يعمل وعمود الترمومتر يصعد: انتظر حتى يستقر عند الحرارة النهائية، ثم سجّل)","the heating finished gate (recording is refused because the heater is still running and the thermometer column is climbing: wait until it settles at the final temperature, then record)");
  if(k==="notHeated")return G("بوابة تشغيل السخان (التسجيل مرفوض لأن هذا التشغيل لم يُسخَّن بعد: اختر زمن التسخين بقرص الزمن والمس وسادة التسخين وانتظر الحرارة النهائية، ثم سجّل)","the running the heater gate (recording is refused because this run has not been heated yet: choose the heating time with the time knob, tap the heater pad and wait for the final temperature, then record)");
  if(k==="riseTooSmall")return G("بوابة ارتفاع الحرارة (التسجيل مرفوض لأن الحرارة النهائية ليست أعلى من الابتدائية: راجع قراءتيك، أو سخّن زمنًا أطول)","the temperature rise gate (recording is refused because the final temperature is not higher than the initial one: check your two readings, or heat for longer)");
  if(k==="riseBelow15")return G("بوابة الارتفاع الأدنى (التسجيل مرفوض لأن ارتفاع الحرارة في هذا التشغيل أصغر من 15 درجة: الترمومتر يقرأ بدرجات كاملة، وعند ارتفاع صغير يجعل خطأ القراءة وحده الحرارة النوعية غير موثوقة، والعينة نفسها جاهزة من جديد لزمن أطول)","the minimum rise gate (recording is refused because the temperature rise in this run is smaller than 15 degrees: the thermometer reads in whole degrees, and at a small rise the reading error alone makes the specific heat unreliable, and the same sample is ready again for a longer time)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy3(k){
  if(k==="powerOff")return G("العلاج إجرائي: المس مفتاح المصدر المتأرجح حتى تضيء لمبته، ثم اختر الزمن وسخّن وسجّل.","The remedy is procedural: tap the rocker switch of the supply until its lamp lights, then choose the time, heat and record.");
  if(k==="heating")return G("العلاج إجرائي: انتظر استقرار عمود الترمومتر عند الحرارة النهائية، ثم اقرأها وسجّل الصف.","The remedy is procedural: wait for the thermometer column to settle at the final temperature, then read it and record the row.");
  if(k==="notHeated")return G("العلاج إجرائي: اختر زمن التسخين بقرص الزمن والمس وسادة التسخين المرسومة، وانتظر الحرارة النهائية قبل التسجيل.","The remedy is procedural: choose the heating time with the time knob and tap the drawn heater pad, and wait for the final temperature before recording.");
  if(k==="riseTooSmall")return G("العلاج إجرائي: راجع قراءتي الحرارة الابتدائية والنهائية، وسخّن زمنًا أطول في التشغيل التالي.","The remedy is procedural: check your initial and final temperature readings, and heat for longer in the next run.");
  if(k==="riseBelow15")return G("العلاج إجرائي: العينة نفسها بردت وجاهزة من جديد، فاختر زمن تسخين أطول بقرص الزمن وسخّن مرة أخرى حتى يتجاوز الارتفاع 15 درجة.","The remedy is procedural: the same sample has cooled and is ready again, so choose a longer heating time with the time knob and heat once more until the rise passes 15 degrees.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps3(sn){
  var steps=[];
  var c=sn.c;
  var mn=(typeof LANG!=="undefined"&&LANG==="en")?LAB_MATS[c.mat].en:LAB_MATS[c.mat].ar;
  var xn=c.xMat?((typeof LANG!=="undefined"&&LANG==="en")?LAB_MATS[c.xMat].en:LAB_MATS[c.xMat].ar):mn;
  var miss=[];
  if(c.distinct<5)miss.push(G("طاقات مختلفة ","different energies ")+c.distinct+G(" من 5 لمعدن "," of 5 for ")+mn);
  steps.push({id:"overview",txt:G(
    "هذه منصة الحرارة النوعية بالتسخين الكهربائي: سخان قدرته الثابتة المعلنة P = 24 W يعمل زمنًا تختاره بقرص الزمن المرسوم فيسلّم طاقة Q تساوي 24 في الزمن إلى عينة معدن كتلتها على الميزان القرصي المرسوم، وترمومتر مرسوم بشريط مكبر يقرأ حرارتها قبل التسخين وبعده، وصينية عينات فيها المعادن الأربعة. تسخّن العينة نفسها بأزمنة مختلفة وتسجّل صفوفها، فيخرج خط ارتفاع الحرارة ضد الطاقة مارًا بنقطة الأصل وتخرج الحرارة النوعية c لمعدنك من مقلوب حاصل ضرب كتلته في ميل الخط، وإكمال معدن واحد يكفي.",
    "This is the specific heat by electrical heating bench: a heater of fixed stated power P = 24 W runs for a time you choose with the drawn time knob and delivers energy Q equal to 24 times the time to a metal sample whose mass is on the drawn dial balance, a drawn thermometer with a magnified strip reads its temperature before and after heating, and a sample tray holds the four metals. You heat the same sample at different times and record its rows, so the line of temperature rise against energy passes through the origin and the specific heat c of your metal comes from the reciprocal of its mass times the slope of the line, and completing one metal is enough.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من صفوف معدنك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your metal's rows, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: اكتملت بوابات معدن "+xn+"، ولوحة الرسم والاستخراج تعرض رسم ارتفاع الحرارة ضد الطاقة مع خط أفضل مطابقة المار بنقطة الأصل وخطوة الميل بأرقامك والحرارة النوعية c "+c.c.toFixed(0)+" J/(kg·K) مقابل المقبولة لمعدنك ونسبة خطئك. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها.",
      "The finishing step: the gates of "+xn+" are complete, and the graph and extraction panel shows the graph of temperature rise against energy with the best fit line through the origin, the slope step in your own numbers, and your specific heat c, "+c.c.toFixed(0)+" J/(kg·K), against the accepted value for your metal and your percentage error. Open the Graph and extraction panel, read your result, then press the finish button in it.")});
  }else if(!c.powerOn){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل مصدر الطاقة: المصدر مطفأ ولمبته مطفأة، وقرص الزمن ووسادة السخان لا يعملان والتسجيل متوقف. عينتك الحالية "+mn+" وكتلتها على الميزان "+c.massG+" جم. المس مفتاح المصدر المتأرجح المرسوم على واجهته حتى تضيء لمبته ويصير يعمل.",
      "The switching the power supply on step: the supply is off and its lamp is dark, the time knob and the heater pad do not work, and recording is paused. Your current sample is "+mn+" and its mass on the balance is "+c.massG+" g. Tap the drawn rocker switch on the front of the supply until its lamp lights and it reads ON.")});
  }else if(c.heating){
    steps.push({id:"stage",txt:G(
      "خطوة التسخين: السخان يعمل لعينة "+mn+" وعمود الترمومتر يصعد نحو الحرارة النهائية، والحرارة الابتدائية محفوظة على شاشة المصدر. انتظر حتى يستقر العمود، ثم اقرأ الحرارة النهائية على الشريط المكبر واضغط تسجيل الصف.",
      "The heating step: the heater is running for the "+mn+" sample and the thermometer column is climbing toward the final temperature, with the initial temperature held on the supply screen. Wait until the column settles, then read the final temperature on the magnified strip and press Record row.")});
  }else if(c.heated){
    steps.push({id:"stage",txt:G(
      "خطوة التسجيل: انتهى تسخين عينة "+mn+" واستقر الترمومتر عند الحرارة النهائية، والحرارة الابتدائية محفوظة على شاشة المصدر. اقرأ الكتلة عند إبرة الميزان والحرارة النهائية على الشريط المكبر، ثم اضغط تسجيل الصف فيُختم الصف بالقيم الواقفة نفسها. ولا يُسجَّل صف بارتفاع أقل من 15 درجة.",
      "The recording step: heating of the "+mn+" sample is done and the thermometer has settled at the final temperature, with the initial temperature held on the supply screen. Read the mass at the balance needle and the final temperature on the magnified strip, then press Record row and the row is stamped with the standing values themselves. No row is recorded with a rise below 15 degrees.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة اختيار الزمن والتسخين: عينتك الحالية "+mn+" وكتلتها على الميزان "+c.massG+" جم، وسجلت لها "+c.n+" صفًا بطاقات مختلفة "+c.distinct+" من 5، وزمن التسخين الواقف على القرص "+c.tSec+" ثانية. اقرأ الحرارة الابتدائية على الترمومتر، واختر زمنًا مختلفًا عن أزمنتك المسجلة وطويلًا بما يكفي لارتفاع 15 درجة على الأقل بسحب قرص الزمن أو وسادتي خطوته، ثم المس وسادة التسخين.",
      "The choosing the time and heating step: your current sample is "+mn+", its mass on the balance is "+c.massG+" g, you have recorded "+c.n+" rows for it at "+c.distinct+" of 5 different energies, and the heating time standing on the knob is "+c.tSec+" s. Read the initial temperature on the thermometer, choose a time different from your recorded times and long enough for a rise of at least 15 degrees by dragging the time knob or with its step pads, then tap the heater pad.")});
  }
  if(lastRej3){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName3(lastRej3.gate)+". "+gateRemedy3(lastRej3.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName3(lastRej3.gate)+". "+gateRemedy3(lastRej3.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك في معدن "+mn+": سجلت "+c.n+" صفًا بطاقات مختلفة "+c.distinct+" من 5"+(miss.length?("، والناقص الآن: "+miss.join(" · ")):"، واكتملت البوابات")+"، واستخراجك "+(sn.ok?"محسوب من صفوفك":"لم يكتمل بعد")+". كتلة عينة كل معدن وصفوفه محفوظة، فتبديل المعدن لا يمسح عملك.",
    "Your progress on "+mn+": you have recorded "+c.n+" rows at "+c.distinct+" of 5 different energies"+(miss.length?(", and still missing: "+miss.join(" · ")):", and the gates are complete")+", and your extraction is "+(sn.ok?"computed from your rows":"not complete yet")+". The sample mass and rows of every metal are kept, so changing the metal does not wipe your work.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" صفًا مسجلًا في جدولك: افتح لوحة «الجدول» من شريط الأدوات وراجعها: المعدن والكتلة وزمن التسخين والطاقة Q وارتفاع الحرارة ΔT لكل صف، واحذف أي صف تريد إعادة قياسه. كل صف يختم الكتلة الواقفة على الميزان والزمن الواقف على القرص والحرارتين الواقفتين لحظة التسجيل، ولا صف في الجدول بارتفاع أقل من 15 درجة لأن البوابة ترفضه قبل دخوله.",
      "You have "+sn.done+" recorded rows in your table: open the Table panel from the tools rail and review them: the metal, mass, heating time, energy Q and temperature rise ΔT of every row, and delete any row you want to measure again. Every row stamps the mass standing on the balance, the time standing on the knob and the two standing temperatures at the moment of recording, and no row in the table has a rise below 15 degrees because the gate refuses it before it enters.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوفك: المعدن والكتلة وزمن التسخين والطاقة Q وارتفاع الحرارة ΔT. لا يوجد ما تكتبه بيدك: الكتلة الواقفة على الميزان والزمن الواقف على القرص والحرارتان الواقفتان على الترمومتر لحظة التسجيل هي القياس نفسه.",
      "The Table panel in the tools rail gathers your rows: the metal, mass, heating time, energy Q and temperature rise ΔT. There is nothing to type: the mass standing on the balance, the time standing on the knob and the two temperatures standing on the thermometer at the moment of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بصفوفك: رسم ارتفاع الحرارة ضد الطاقة مع خط أفضل مطابقة المار بنقطة الأصل، وخطوة الميل من تغيّر الارتفاع على مدى طاقاتك، والحرارة النوعية c "+c.c.toFixed(0)+" J/(kg·K) مقابل المقبولة لمعدن "+xn+" ونسبة خطئك، بعد أن سجلت كل صف بنفسك بطاقات مختلفة.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your rows: the graph of temperature rise against energy with the best fit line through the origin, the slope step from the change of the rise over your energy span, and your specific heat c, "+c.c.toFixed(0)+" J/(kg·K), against the accepted value for "+xn+" and your percentage error, after you recorded every row yourself at different energies.")
    :G(
    "لوحة الرسم والاستخراج تستخرج الحرارة النوعية c متى اكتملت بوابات معدن واحد، لكنها مقفلة قبل ذلك وتسمّي الناقص، لأن ميلًا من طاقات قليلة أو متقاربة يبقى رهينة تقريب الدرجة الواحدة. الناقص الآن: "+miss.join(" · ")+".",
    "The graph and extraction panel extracts the specific heat c once the gates of one metal are complete, but it is locked before that and names what is missing, because a slope from few or clustered energies stays a hostage to the one degree rounding. Still missing: "+miss.join(" · ")+".")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من صفوفك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own rows.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تكتمل بوابات معدن واحد: 5 تشغيلات بطاقات مختلفة، وكل صف بارتفاع 15 درجة على الأقل، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the gates of one metal are complete: 5 runs at different energies, every row with a rise of at least 15 degrees, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId3(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej3)return "reject";
  return "stage";
}
function sig3(sn){
  return [sn.c.mat,sn.c.xMat||"",sn.c.powerOn?1:0,sn.c.heating?1:0,sn.c.heated?1:0,
    sn.c.tSec,sn.c.n,sn.c.distinct,sn.c.total,
    sn.ok?1:0,sn.finished?1:0,rejSeq3].join("|");
}
function scheduleGuide3(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide3(false);});
}
function renderGuide3(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap3();if(!sn)return;
  var sg=sig3(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps3(sn),act=activeId3(sn),actIx=0;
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
  var rb=document.getElementById("fs3OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide3(dir){
  var sn=snap3();if(!sn)return;
  var steps=steps3(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide3(true);
}
function openGuide3(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide3(true);
}
function closeGuide3(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide3(true);
}
function toggleGuide3(){
  if(!gEls)return;
  if(gOpen)closeGuide3("rail");else openGuide3();
}
function openPanel3(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip3(centre,shell){
  var strip=document.createElement("div");strip.className="fs3g-strip";strip.id="fs3Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs3g-img";
  var main=document.createElement("div");main.className="fs3g-main";
  var head=document.createElement("div");head.className="fs3g-head";
  var title=document.createElement("b");title.className="fs3g-title";
  var count=document.createElement("span");count.className="fs3g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs3g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs3g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs3g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs3g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs3g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs3g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs3g-btn fs3g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs3g-scrim";
  scrim.addEventListener("click",function(){closeGuide3("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide3(-1);});
  next.addEventListener("click",function(){navGuide3(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide3(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel3();});
  close.addEventListener("click",function(){closeGuide3("button");});
}
function ensureGuide3(){
  var shell=document.querySelector("#expStage .fs3-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs3OrbiBtn");
  if(rb&&!rb.getAttribute("data-g3")){
    rb.setAttribute("data-g3","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide3();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs3-centre");
  if(centre&&!centre.querySelector("#fs3Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip3(centre,shell);
    renderGuide3(true);
  }
  var stEl=document.getElementById("cal2State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide3();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#cal2Rec"))return;
  var sn0=snap3();if(!sn0)return;
  var preSig=stateSig3(sn0.s);
  var predicted=sn0.finished?null:gateOf3(sn0.s);
  setTimeout(function(){
    var sn1=snap3();if(!sn1)return;
    if(stateSig3(sn1.s)!==preSig){
      if(lastRej3){lastRej3=null;rejSeq3++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej3={gate:predicted,t:Date.now()};rejSeq3++;
    }
    else if(lastRej3){lastRej3=null;rejSeq3++;}
    scheduleGuide3();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide3();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide3();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide3("escape");
});
try{ensureGuide3();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG3=applyLang;
    applyLang=function(l){
      var r=prevLangG3.apply(this,arguments);
      try{gSig="";ensureGuide3();renderGuide3(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
