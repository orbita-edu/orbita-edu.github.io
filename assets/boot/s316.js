
"use strict";
/* =====================================================================
   Exp 26 ONLY (Lab System V2, twenty-seventh conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which coil sample is fitted, the set frequency,
   the displayed channel and its setting, whether the trigger
   level lies inside both waves, whether the channel 2 wave is
   readable at the chosen setting, how many of the five stated
   frequencies the fitted sample holds, whether the extraction
   is computed, and the gate name of the last record press the
   bench refused (predicted from the bench state at the press
   itself, by the module's own gate mirror, and confirmed by
   the recorded rows not changing). Nothing here writes to the
   bench: opening, navigating and closing the strip only read
   state, so the bench snapshot is untouched by the strip (the
   only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its supply amplitude, its sense resistance, its frequencies
   and its scope settings openly, so the strip may repeat those
   and the learner's own recorded rows and computed extraction;
   it never states a sample's hidden inductance, never computes
   the accepted inductance, and never says how close a computed
   extraction is to any target. The free-ask button opens the
   existing Orbi panel (the same shared conversation, whose
   bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on
   the session like other lab events. Only experiment 26 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej26=null,rejSeq26=0;
var FREQS26=[100,200,300,400,500];
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess26(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===26&&s.bench&&s.bench.samples)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess26();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf26(b){
  try{
    if(window.ORB_LAB_26&&typeof window.ORB_LAB_26.extract==="function")return window.ORB_LAB_26.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null};
}
function calcOf26(b){
  try{
    if(window.ORB_LAB_26&&typeof window.ORB_LAB_26.calc==="function")return window.ORB_LAB_26.calc(b);
  }catch(e){}
  return null;
}
function gateOf26(s){
  try{
    if(window.ORB_LAB_26&&typeof window.ORB_LAB_26.gateKey==="function")return window.ORB_LAB_26.gateKey(s);
  }catch(e){}
  return null;
}
function rowsSig26(s){
  try{return JSON.stringify((s.bench.rowsSet||[]).map(function(rs){return (rs||[]).map(function(r){return r.f+":"+r.Z;}).join(",");}));}catch(e){return "";}
}
function snap26(){
  var s=sess26();if(!s)return null;
  var c=calcOf26(s.bench);if(!c)return null;
  var ex=exOf26(s.bench);
  var fit=ex.fitted||{rows:0,distinct:0,done:false};
  var rows=s.rows||[];
  var have={};rows.forEach(function(r){have[r.f]=1;});
  var missing=FREQS26.filter(function(f){return !have[f];});
  return {s:s,c:c,ex:ex,fit:fit,missing:missing,finished:!!s.finished,
    doneSamples:ex.samples.filter(function(p){return p.done;}).length};
}
function gateName26(k){
  if(k==="trig")return G("بوابة الزناد المتدحرج (التسجيل مرفوض لأن مستوى الزناد خارج قمة إحدى الموجتين: الأثر يتدحرج على الشاشة، وسعة أثر متدحرج لا تُقرأ بصدق عند أصغر تدريج 0.2 قسم، فلا صف يُبنى عليه)","the rolling trigger gate (recording is refused because the trigger level is outside the peak of one of the two waves: the trace rolls across the screen, and the amplitude of a rolling trace cannot be read honestly at the 0.2 division least count, so no row can be built on it)");
  if(k==="clip")return G("بوابة خروج الموجة عن الشاشة (التسجيل مرفوض لأن موجة القناة الثانية تخرج عن الشاشة عند إعداد الفولت لكل قسم الحالي: قمتها غير مرئية أصلًا، فلا سعة توجد لتُقرأ)","the clipped wave gate (recording is refused because the channel 2 wave runs off the screen at the current volts per division setting: its peak is not even visible, so there is no amplitude in existence to read)");
  if(k==="small")return G("بوابة صغر الموجة (التسجيل مرفوض لأن موجة القناة الثانية أصغر من قسم ونصف عند الإعداد الحالي: عند أصغر تدريج 0.2 قسم يهيمن خطأ التقدير على السعة الصغيرة فيخرج صف المعاوقة بعيدًا عن المعاوقة الحقيقية)","the small wave gate (recording is refused because the channel 2 wave is smaller than one and a half divisions at the current setting: at the 0.2 division least count the estimation error dominates a small amplitude, so the impedance row would land far from the true impedance)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy26(k){
  if(k==="trig")return G("العلاج إجرائي: اسحب مقبض مستوى الزناد على واجهة الراسم بحركة دائرية حتى يقع خط الزناد داخل قمة الموجة الأصغر فيثبت الأثر، ثم حاول التسجيل من جديد.","The remedy is procedural: drag the trigger level knob on the scope's front panel in a circle until the trigger line falls inside the peak of the smaller wave and the trace holds steady, then try recording again.");
  if(k==="clip")return G("العلاج إجرائي: أدر مفتاح الفولت لكل قسم الدوّار على واجهة الراسم إلى إعداد أكبر (فولت لكل قسم أعلى) حتى ترى الموجة كاملة داخل الشاشة، ثم سجّل.","The remedy is procedural: turn the rotary volts per division switch on the scope's front panel to a larger setting (more volts per division) until you see the whole wave inside the screen, then record.");
  if(k==="small")return G("العلاج إجرائي: أدر مفتاح الفولت لكل قسم الدوّار على واجهة الراسم إلى إعداد أنعم (فولت لكل قسم أقل) حتى تكبر الموجة عن قسم ونصف، ثم سجّل.","The remedy is procedural: turn the rotary volts per division switch on the scope's front panel to a finer setting (fewer volts per division) until the wave grows beyond one and a half divisions, then record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps26(sn){
  var steps=[];
  var c=sn.c,fit=sn.fit;
  steps.push({id:"overview",txt:G(
    "هذه منصة التيار المتردد والمعاوقة: مولد دوال سعته المعلنة 6.0 فولت يغذي ملفًا حثه مخفي على التوالي مع مقاومة استشعار معلنة 2 Ω، وراسم إشارات يعرض موجة المصدر على القناة الأولى وموجة مقاومة الاستشعار على القناة الثانية. تقرأ سعتي الموجتين بالأقسام، وتحسب التيار من مقاومة الاستشعار والمعاوقة من قسمتهما، عند الترددات الخمسة المعلنة، ثم ترسم المنصة المعاوقة مقابل التردد فيخرج خط ميله 2πL: منه تستخرج حث ملفك.",
    "This is the alternating current and impedance bench: a function generator of stated amplitude 6.0 V feeds a coil of hidden inductance in series with a stated 2 Ω sense resistor, and an oscilloscope shows the supply wave on channel 1 and the sense resistor wave on channel 2. You read the two wave amplitudes in divisions, work out the current from the sense resistor and the impedance by dividing them, at the five stated frequencies; then the bench plots the impedance against frequency and a line comes out whose slope is 2 pi L: from it you extract your coil's inductance.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: أكملت الاستخراج على "+sn.doneSamples+" من العينات كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: you completed the extraction on "+sn.doneSamples+" samples, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(fit.done){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء على هذه العينة: حثك الذاتي المستخرج محسوب من ميل خطك، ولوحة الرسم والاستخراج تعرضه مع الحث المقبول ونسبة خطئك. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء. وإن أردت مزيدًا من التدريب ركّب عينة أخرى من الصينية وكرر العمل عليها.",
      "The finishing step on this sample: your extracted inductance is computed from the slope of your line, and the graph and extraction panel shows it with the accepted inductance and your percentage error. Open the Graph and extraction panel, read your result, then press the finish button. For more practice, fit another sample from the tray and repeat the work on it.")});
  }else if(!c.trigBoth){
    steps.push({id:"stage",txt:G(
      "خطوة تثبيت الأثر: مستوى الزناد خارج قمة إحدى الموجتين الآن على العينة المركبة "+(c.ix+1)+": الأثر يتدحرج على الشاشة والتسجيل متوقف مهما ضبطت باقي العناصر. اسحب مقبض مستوى الزناد على واجهة الراسم بحركة دائرية حتى يقع خط الزناد المتقطع داخل قمة الموجة الأصغر فيثبت الأثر قبل أي قياس.",
      "The trace steadying step: the trigger level is now outside the peak of one of the two waves on the fitted sample "+(c.ix+1)+": the trace rolls across the screen and recording is paused whatever you set the other controls to. Drag the trigger level knob on the scope's front panel in a circle until the dashed trigger line falls inside the peak of the smaller wave and the trace holds steady, before any measurement.")});
  }else if(c.guard==="clip"){
    steps.push({id:"stage",txt:G(
      "خطوة إدخال الموجة في الشاشة: موجة القناة الثانية تخرج عن الشاشة عند إعداد الفولت لكل قسم الحالي ("+c.vd2+" V لكل قسم) عند التردد "+c.f+" Hz، فلا يمكن قراءة قمتها. أدر مفتاح الفولت لكل قسم الدوّار على واجهة الراسم إلى إعداد أكبر حتى ترى الموجة كاملة، واختر بعدها أنعم إعداد يبقيها كاملة وكبيرة.",
      "The wave framing step: the channel 2 wave runs off the screen at the current volts per division setting ("+c.vd2+" V per division) at the frequency "+c.f+" Hz, so its peak cannot be read. Turn the rotary volts per division switch on the scope's front panel to a larger setting until you see the whole wave, then choose the finest setting that keeps it whole and large.")});
  }else if(c.guard==="small"){
    steps.push({id:"stage",txt:G(
      "خطوة تكبير الموجة: موجة القناة الثانية أصغر من قسم ونصف عند إعداد الفولت لكل قسم الحالي ("+c.vd2+" V لكل قسم) عند التردد "+c.f+" Hz، فلا تُقرأ بصدق عند أصغر تدريج 0.2 قسم. أدر مفتاح الفولت لكل قسم الدوّار على واجهة الراسم إلى إعداد أنعم حتى تكبر الموجة، ثم سجّل.",
      "The wave growing step: the channel 2 wave is smaller than one and a half divisions at the current volts per division setting ("+c.vd2+" V per division) at the frequency "+c.f+" Hz, so it cannot be read honestly at the 0.2 division least count. Turn the rotary volts per division switch on the scope's front panel to a finer setting until the wave grows, then record.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة القياس والتسجيل: الأثر ثابت والموجة مقروءة على العينة المركبة "+(c.ix+1)+"، وسجلت قراءات عند "+fit.distinct+" من 5 ترددات يحتاجها الاستخراج"+(sn.missing.length?"، والباقي: "+sn.missing.join(" و")+" Hz":"")+". اضبط التردد ببكرة المولد، واختر أنعم إعداد صالح للقناة الثانية، وابق مستوى الزناد داخل الموجتين، ثم اضغط «تسجيل القراءة».",
      "The measuring and recording step: the trace is steady and the wave is readable on the fitted sample "+(c.ix+1)+", and you have recorded readings at "+fit.distinct+" of the 5 frequencies the extraction needs"+(sn.missing.length?", the remaining ones being "+sn.missing.join(" and ")+" Hz":"")+". Set the frequency with the generator knob, choose the finest valid setting for channel 2, keep the trigger level inside both waves, then press «Record reading».")});
  }
  if(lastRej26){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName26(lastRej26.gate)+". "+gateRemedy26(lastRej26.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName26(lastRej26.gate)+". "+gateRemedy26(lastRej26.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: على العينة المركبة "+(c.ix+1)+" سجلت "+fit.rows+" قراءة عند "+fit.distinct+" ترددات مختلفة (المطلوب الترددات الخمسة المعلنة كلها)، والاستخراج على هذه العينة "+(fit.done?"محسوب من ميل خطك":"غير محسوب بعد")+"، وعينات أكملت استخراجها "+sn.doneSamples+" من 3، وإكمال أي عينة واحدة يحقق هدف التجربة.",
    "Your progress: on the fitted sample "+(c.ix+1)+" you have recorded "+fit.rows+" readings at "+fit.distinct+" different frequencies (all five stated frequencies are needed), the extraction on this sample is "+(fit.done?"computed from the slope of your line":"not computed yet")+", and the samples whose extraction you have completed are "+sn.doneSamples+" of 3, and completing any one sample achieves the goal of the experiment.")});
  if(fit.rows){
    steps.push({id:"table",txt:G(
      "عندك "+fit.rows+" قراءة مسجلة على العينة المركبة: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: التردد وسعة الجهد وسعة التيار المحسوبة من مقاومة الاستشعار والمعاوقة المحسوبة منهما. تذكّر أن البيانات المعروضة تخص العينة المركبة الآن وحدها: بدّل العينة من الصينية أعلى يسار المشهد لعرض بيانات عينة أخرى، فلكل عينة قراءاتها المحفوظة.",
      "You have "+fit.rows+" recorded readings on the fitted sample: open the Table panel from the tools rail and review every row: the frequency, the voltage amplitude, the current amplitude worked out from the sense resistor, and the impedance computed from them. Remember that the data shown belongs to the fitted sample alone: fit another sample from the tray at the top left of the scene to see its data, for each sample keeps its own readings.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قراءات العينة المركبة: كل صف فيه سعتا الموجتين اللتان التقطهما زر التسجيل عند أصغر تدريج الأداة والتيار والمعاوقة المحسوبان منهما. لا يوجد ما تكتبه بيدك: قراءة الشاشة في لحظة التسجيل هي القياس نفسه.",
      "The Table panel in the tools rail gathers the readings of the fitted sample: every row carries the two wave amplitudes the record button captured at the instrument's least count, and the current and impedance computed from them. There is nothing to type: reading the screen at the instant of recording is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:fit.done?G(
    "استخراجك محسوب على هذه العينة: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: ميل خط أفضل مطابقة، وحثك الذاتي المستخرج وهو الميل مقسومًا على 2π، والحث المقبول للملف ونسبة خطئك.",
    "Your extraction is computed on this sample: open the Graph and extraction panel and read it with your numbers: the slope of the best fit line, your extracted inductance, which is the slope divided by 2 pi, the accepted inductance of the coil and your percentage error.")
    :G(
    "لوحة الرسم والاستخراج تعرض خط أفضل مطابقة وميله وحثك الحالي من قراءتين فأكثر، لكن استخراجها النهائي مقفل على هذه العينة حتى تسجل قراءات عند الترددات الخمسة المعلنة كلها: ميل محسوب من ترددات ناقصة لا يمثل قانون الملف على مدى المنصة، ولهذا ترفض المنصة فتح الاستخراج قبله.",
    "The graph and extraction panel shows the best fit line, its slope and your current inductance from two or more readings, but its final extraction is locked on this sample until you record readings at all five stated frequencies: a slope computed from missing frequencies does not represent the coil's law over the bench's range, which is why the bench refuses to open the extraction before it.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :fit.done?G(
    "بياناتك مكتملة على هذه العينة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete on this sample: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين يكتمل الاستخراج على عينة واحدة على الأقل، فأكمل ما تبقى واضغطه من لوحة الاستخراج.",
    "The finish button appears inside the graph and extraction panel when the extraction is complete on at least one sample, so complete what remains and press it from the extraction panel.")});
  return steps;
}
function activeId26(sn){
  if(sn.finished)return "finish";
  if(sn.fit.done)return "finish";
  if(lastRej26)return "reject";
  return "stage";
}
function sig26(sn){
  return [sn.c.ix,sn.c.f,sn.c.chan,sn.c.vd2,sn.c.trig,sn.c.trigBoth?1:0,sn.c.guard,
    sn.ex.samples.map(function(p){return p.rows+":"+p.distinct+":"+(p.done?1:0);}).join(","),
    sn.finished?1:0,rejSeq26].join("|");
}
function scheduleGuide26(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide26(false);});
}
function renderGuide26(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap26();if(!sn)return;
  var sg=sig26(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps26(sn),act=activeId26(sn),actIx=0;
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
  var rb=document.getElementById("fs26OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide26(dir){
  var sn=snap26();if(!sn)return;
  var steps=steps26(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide26(true);
}
function openGuide26(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide26(true);
}
function closeGuide26(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide26(true);
}
function toggleGuide26(){
  if(!gEls)return;
  if(gOpen)closeGuide26("rail");else openGuide26();
}
function openPanel26(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:928,button:0}));}catch(e){}
  });
}
function buildStrip26(centre,shell){
  var strip=document.createElement("div");strip.className="fs26g-strip";strip.id="fs26Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs26g-img";
  var main=document.createElement("div");main.className="fs26g-main";
  var head=document.createElement("div");head.className="fs26g-head";
  var title=document.createElement("b");title.className="fs26g-title";
  var count=document.createElement("span");count.className="fs26g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs26g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs26g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs26g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs26g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs26g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs26g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs26g-btn fs26g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs26g-scrim";
  scrim.addEventListener("click",function(){closeGuide26("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide26(-1);});
  next.addEventListener("click",function(){navGuide26(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide26(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel26();});
  close.addEventListener("click",function(){closeGuide26("button");});
}
function ensureGuide26(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[26])return;
  var shell=document.querySelector("#expStage .fs26-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs26OrbiBtn");
  if(rb&&!rb.getAttribute("data-g26")){
    rb.setAttribute("data-g26","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide26();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs26-centre");
  if(centre&&!centre.querySelector("#fs26Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip26(centre,shell);
    renderGuide26(true);
  }
  var stEl=document.getElementById("acState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide26();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#acRecord"))return;
  var sn0=snap26();if(!sn0)return;
  var preSig=rowsSig26(sn0.s);
  var predicted=sn0.finished?null:gateOf26(sn0.s);
  setTimeout(function(){
    var sn1=snap26();if(!sn1)return;
    if(rowsSig26(sn1.s)!==preSig){
      if(lastRej26){lastRej26=null;rejSeq26++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej26={gate:predicted,t:Date.now()};rejSeq26++;
    }
    else if(lastRej26){lastRej26=null;rejSeq26++;}
    scheduleGuide26();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide26();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide26();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide26("escape");
});
try{ensureGuide26();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG26=applyLang;
    applyLang=function(l){
      var r=prevLangG26.apply(this,arguments);
      try{gSig="";ensureGuide26();renderGuide26(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
