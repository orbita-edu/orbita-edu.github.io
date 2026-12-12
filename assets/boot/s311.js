
"use strict";
/* =====================================================================
   Exp 19 ONLY (Lab System V2, twenty-sixth conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which lamp sample is fitted, whether the knife
   switch is closed, the two displays' standing readings, how
   many readings at how many different voltages the fitted
   sample holds, whether the recorded voltages span the whole
   range, whether the extraction is computed, and the gate name
   of the last record press the bench refused (predicted from
   the bench state at the press itself, by the module's own
   gate mirror, and confirmed by the recorded rows not
   changing). Nothing here writes to the bench: opening,
   navigating and closing the strip only read state, so the
   bench snapshot is untouched by the strip (the only writes
   are the guidance usage events appended to session.guideLog,
   beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its rated voltage and its display readings openly, so the
   strip may repeat those and the learner's own recorded rows
   and computed extraction; it never states a sample's hidden
   resistance, never computes the accepted resistance, and
   never says how close a computed extraction is to any target.
   The free-ask button opens the existing Orbi panel (the same
   shared conversation, whose bench-context answers read this
   same bench through the platform's live harvest), and
   guidance usage is logged on the session like other lab
   events. Only experiment 19 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej19=null,rejSeq19=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess19(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===19&&s.bench&&s.bench.samples)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess19();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf19(b){
  try{
    if(window.ORB_LAB_19&&typeof window.ORB_LAB_19.extract==="function")return window.ORB_LAB_19.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null};
}
function calcOf19(b){
  try{
    if(window.ORB_LAB_19&&typeof window.ORB_LAB_19.calc==="function")return window.ORB_LAB_19.calc(b);
  }catch(e){}
  return null;
}
function gateOf19(s){
  try{
    if(window.ORB_LAB_19&&typeof window.ORB_LAB_19.gateKey==="function")return window.ORB_LAB_19.gateKey(s);
  }catch(e){}
  return null;
}
function rowsSig19(s){
  var ex=exOf19(s.bench);
  return ex.samples.map(function(p){return p.rows+":"+(p.done?1:0);}).join(",");
}
function snap19(){
  var s=sess19();if(!s)return null;
  var c=calcOf19(s.bench);if(!c)return null;
  var ex=exOf19(s.bench);
  var fit=ex.fitted||{rows:0,distinct:0,spanOk:false,done:false};
  var rows=s.rows||[];
  var mnV=null,mxV=null;
  rows.forEach(function(r){var v=+r.V;if(mnV===null||v<mnV)mnV=v;if(mxV===null||v>mxV)mxV=v;});
  return {s:s,c:c,ex:ex,fit:fit,mnV:mnV,mxV:mxV,finished:!!s.finished,
    doneSamples:ex.samples.filter(function(p){return p.done;}).length};
}
function gateName19(k){
  if(k==="open")return G("بوابة المفتاح المفتوح (التسجيل مرفوض لأن مفتاح السكين مفتوح: الدائرة مقطوعة والشاشتان عند الصفر والمصباح بارد، فلا قراءة توجد أصلًا لتُسجَّل)","the open switch gate (recording is refused because the knife switch is open: the circuit is broken, both displays read zero and the lamp is cold, so there is no reading in existence to record)");
  if(k==="low")return G("بوابة حد التيار (التسجيل مرفوض لأن التيار المعروض على الأميتر أصغر من 0.30 أمبير: دقة الأميتر 0.02 أمبير، وعند التيارات الصغيرة يهيمن خطأ تقريب العرض على حاصل ضرب الجهد في التيار فيخرج صف القدرة بعيدًا عن القدرة الحقيقية)","the current floor gate (recording is refused because the current shown on the ammeter is below 0.30 A: the ammeter's resolution is 0.02 A, and at small currents the display rounding error dominates the product of voltage and current, so the power row would land far from the true power)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy19(k){
  if(k==="open")return G("العلاج إجرائي: المس شفرة مفتاح السكين في الخط الرئيسي أعلى المشهد لإغلاق الدائرة، واقرأ الشاشتين، ثم حاول التسجيل من جديد.","The remedy is procedural: tap the blade of the knife switch in the main line at the top of the scene to close the circuit, read the two displays, then try recording again.");
  if(k==="low")return G("العلاج إجرائي: اسحب بكرة جهد المصدر بحركة دائرية لرفع الجهد حتى يتجاوز التيار المعروض على الأميتر 0.30 أمبير، ثم سجّل القراءة.","The remedy is procedural: drag the supply voltage knob in a circle to raise the voltage until the current shown on the ammeter passes 0.30 A, then record the reading.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps19(sn){
  var steps=[];
  var c=sn.c,fit=sn.fit;
  steps.push({id:"overview",txt:G(
    "هذه منصة القدرة الكهربائية: مصباح صغير مقاومته مخفية وجهده المقنن المعلن 12 فولت، يغذيه مصدر تيار مستمر تضبطه ببكرته، وفولتميتر رقمي عبر المصباح وحده وأميتر رقمي على التوالي معه، ومفتاح سكين في الخط الرئيسي يبدأ مفتوحًا. تسجل قراءات عند جهود متدرجة، وكل صف يحسب قدرته من حاصل ضرب قراءتيك المعروضتين، ثم ترسم المنصة القدرة مقابل مربع الجهد فيخرج خط مستقيم ميله مقلوب المقاومة: منه تستخرج مقاومة مصباحك، ومن خطك تتنبأ بقدرته عند جهده المقنن.",
    "This is the electrical power bench: a small lamp of hidden resistance and a stated rated voltage of 12 V, fed by a DC supply you set with its knob, a digital voltmeter across the lamp alone and a digital ammeter in series with it, and a knife switch in the main line that starts open. You record readings at stepped voltages, and every row computes its power from the product of your two displayed readings; then the bench plots the power against the voltage squared and a straight line comes out whose slope is the reciprocal of the resistance: from it you extract your lamp's resistance, and from your line you predict its power at its rated voltage.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: أكملت الاستخراج على "+sn.doneSamples+" من العينات كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: you completed the extraction on "+sn.doneSamples+" samples, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(fit.done){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء على هذه العينة: مقاومتك المستخرجة وقدرتك المتنبأ بها عند الجهد المقنن محسوبة من ميل خطك، ولوحة الرسم والاستخراج تعرضهما مع المقاومة المقبولة ونسبة خطئك والقدرة المقننة الحقيقية. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء. وإن أردت مزيدًا من التدريب ركّب عينة أخرى من الصينية وكرر العمل عليها.",
      "The finishing step on this sample: your extracted resistance and your power predicted at the rated voltage are computed from the slope of your line, and the graph and extraction panel shows them with the accepted resistance, your percentage error and the true rated power. Open the Graph and extraction panel, read your result, then press the finish button. For more practice, fit another sample from the tray and repeat the work on it.")});
  }else if(!c.on){
    steps.push({id:"stage",txt:G(
      "خطوة إغلاق الدائرة: مفتاح السكين مفتوح الآن على العينة المركبة "+(c.ix+1)+": الشاشتان عند الصفر والمصباح بارد والتسجيل متوقف مهما ضبطت البكرة. المس شفرة المفتاح في الخط الرئيسي أعلى المشهد لإغلاقه وإكمال الدائرة قبل أي قياس.",
      "The circuit closing step: the knife switch is now open on the fitted sample "+(c.ix+1)+": both displays read zero, the lamp is cold and recording is paused whatever you set the knob to. Tap the blade of the switch in the main line at the top of the scene to close it and complete the circuit before any measurement.")});
  }else if(fit.distinct<5){
    steps.push({id:"stage",txt:G(
      "خطوة القياس والتسجيل: الدائرة مكتملة على العينة المركبة "+(c.ix+1)+" وسجلت "+fit.rows+" قراءة عند "+fit.distinct+" من 5 جهود مختلفة يحتاجها الاستخراج. اسحب بكرة جهد المصدر بحركة دائرية إلى جهد جديد، واقرأ الجهد على الفولتميتر والتيار على الأميتر، وتأكد أن التيار المعروض لا يقل عن 0.30 أمبير، ثم اضغط «تسجيل القراءة».",
      "The measuring and recording step: the circuit is complete on the fitted sample "+(c.ix+1)+" and you have recorded "+fit.rows+" readings at "+fit.distinct+" of the 5 different voltages the extraction needs. Drag the supply voltage knob in a circle to a new voltage, read the voltage on the voltmeter and the current on the ammeter, make sure the displayed current is at least 0.30 A, then press «Record reading».")});
  }else if(!fit.spanOk){
    var miss=[];
    if(sn.mnV===null||sn.mnV>7.5)miss.push(G("قراءة عند جهد 7.5 فولت أو أقل","a reading at a voltage of 7.5 V or less"));
    if(sn.mxV===null||sn.mxV<14)miss.push(G("قراءة عند جهد 14 فولت أو أكثر","a reading at a voltage of 14 V or more"));
    steps.push({id:"stage",txt:G(
      "خطوة توزيع الجهود: عندك "+fit.distinct+" جهود مختلفة على العينة المركبة، لكنها ليست موزعة على مدى القياس كله بعد: أضف "+miss.join(" و")+" لفتح الاستخراج. الميل المستخرج من جهود متقاربة في نطاق ضيق تهيمن عليه أخطاء تقريب عرض الأميتر، فتخرج المقاومة والقدرة المتنبأ بها بعيدة عن قيمتيهما الحقيقيتين.",
      "The voltage spread step: you have "+fit.distinct+" different voltages on the fitted sample, but they are not spread over the whole measurement range yet: add "+miss.join(" and ")+" to unlock the extraction. A slope fitted to voltages bunched in a narrow band is dominated by the ammeter's display rounding errors, so the resistance and the predicted power come out far from their true values.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة الاستخراج: شروط العينة المركبة "+(c.ix+1)+" مكتملة: افتح لوحة «الرسم والاستخراج» واقرأ ميل خطك ومقاومتك المستخرجة وقدرتك المتنبأ بها عند الجهد المقنن 12 فولت، ثم اضغط زر الإنهاء.",
      "The extraction step: the conditions of the fitted sample "+(c.ix+1)+" are complete: open the Graph and extraction panel and read the slope of your line, your extracted resistance and your power predicted at the rated voltage of 12 V, then press the finish button.")});
  }
  if(lastRej19){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName19(lastRej19.gate)+". "+gateRemedy19(lastRej19.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName19(lastRej19.gate)+". "+gateRemedy19(lastRej19.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: على العينة المركبة "+(c.ix+1)+" سجلت "+fit.rows+" قراءة عند "+fit.distinct+" جهود مختلفة (المطلوب 5 على الأقل موزعة على المدى كله)، والاستخراج على هذه العينة "+(fit.done?"محسوب من ميل خطك":"غير محسوب بعد")+"، وعينات أكملت استخراجها "+sn.doneSamples+" من 3، وإكمال أي عينة واحدة يحقق هدف التجربة.",
    "Your progress: on the fitted sample "+(c.ix+1)+" you have recorded "+fit.rows+" readings at "+fit.distinct+" different voltages (at least 5 spread over the whole range are needed), the extraction on this sample is "+(fit.done?"computed from the slope of your line":"not computed yet")+", and the samples whose extraction you have completed are "+sn.doneSamples+" of 3, and completing any one sample achieves the goal of the experiment.")});
  if(fit.rows){
    steps.push({id:"table",txt:G(
      "عندك "+fit.rows+" قراءة مسجلة على العينة المركبة: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: الجهد والتيار كما عرضتهما الشاشتان، والقدرة المحسوبة من قراءتيك، ومربع الجهد. تذكّر أن البيانات المعروضة تخص العينة المركبة الآن وحدها: بدّل العينة من الصينية أعلى يسار المشهد لعرض بيانات عينة أخرى، فلكل عينة قراءاتها المحفوظة.",
      "You have "+fit.rows+" recorded readings on the fitted sample: open the Table panel from the tools rail and review every row: the voltage and current as the two displays showed them, the power computed from your readings, and the voltage squared. Remember that the data shown belongs to the fitted sample alone: fit another sample from the tray at the top left of the scene to see its data, for each sample keeps its own readings.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قراءات العينة المركبة: كل صف فيه قراءتا الشاشتين اللتان التقطهما زر التسجيل وقدرة الصف ومربع جهده. لا يوجد ما تكتبه بيدك: قراءة الشاشتين في لحظة التسجيل هي القياس نفسه.",
      "The Table panel in the tools rail gathers the readings of the fitted sample: every row carries the two display readings the record button captured, the row's power and its voltage squared. There is nothing to type: reading the two displays at the instant of recording is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:fit.done?G(
    "استخراجك محسوب على هذه العينة: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: ميل خط أفضل مطابقة، ومقاومتك المستخرجة وهي مقلوب الميل، والمقاومة المقبولة ونسبة خطئك، وقدرة المصباح المتنبأ بها عند جهده المقنن من خطك مقابل قدرته المقننة الحقيقية ونسبة فرق التنبؤ.",
    "Your extraction is computed on this sample: open the Graph and extraction panel and read it with your numbers: the slope of the best fit line, your extracted resistance, which is the reciprocal of the slope, the accepted resistance and your percentage error, and the lamp power predicted at its rated voltage from your line against its true rated power and the percentage difference of the prediction.")
    :G(
    "لوحة الرسم والاستخراج تعرض خط أفضل مطابقة وميله ومقاومتك الحالية من قراءتين فأكثر، لكن استخراجها النهائي مقفل على هذه العينة حتى تسجل 5 جهود مختلفة على الأقل موزعة على مدى القياس كله: ميل محسوب من جهود متقاربة في نطاق ضيق وحده لا يمثل قانون المصباح، ولهذا ترفض المنصة فتح الاستخراج قبله.",
    "The graph and extraction panel shows the best fit line, its slope and your current resistance from two or more readings, but its final extraction is locked on this sample until you record at least 5 different voltages spread over the whole measurement range: a slope computed from voltages bunched in a narrow band alone does not represent the lamp's law, which is why the bench refuses to open the extraction before it.")});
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
function activeId19(sn){
  if(sn.finished)return "finish";
  if(sn.fit.done)return "finish";
  if(lastRej19)return "reject";
  return "stage";
}
function sig19(sn){
  return [sn.c.ix,sn.c.on?1:0,sn.c.dispS.toFixed(1),
    sn.ex.samples.map(function(p){return p.rows+":"+p.distinct+":"+(p.done?1:0);}).join(","),
    sn.finished?1:0,rejSeq19].join("|");
}
function scheduleGuide19(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide19(false);});
}
function renderGuide19(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap19();if(!sn)return;
  var sg=sig19(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps19(sn),act=activeId19(sn),actIx=0;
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
  var rb=document.getElementById("fs19OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide19(dir){
  var sn=snap19();if(!sn)return;
  var steps=steps19(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide19(true);
}
function openGuide19(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide19(true);
}
function closeGuide19(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide19(true);
}
function toggleGuide19(){
  if(!gEls)return;
  if(gOpen)closeGuide19("rail");else openGuide19();
}
function openPanel19(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:928,button:0}));}catch(e){}
  });
}
function buildStrip19(centre,shell){
  var strip=document.createElement("div");strip.className="fs19g-strip";strip.id="fs19Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs19g-img";
  var main=document.createElement("div");main.className="fs19g-main";
  var head=document.createElement("div");head.className="fs19g-head";
  var title=document.createElement("b");title.className="fs19g-title";
  var count=document.createElement("span");count.className="fs19g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs19g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs19g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs19g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs19g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs19g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs19g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs19g-btn fs19g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs19g-scrim";
  scrim.addEventListener("click",function(){closeGuide19("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide19(-1);});
  next.addEventListener("click",function(){navGuide19(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide19(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel19();});
  close.addEventListener("click",function(){closeGuide19("button");});
}
function ensureGuide19(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[19])return;
  var shell=document.querySelector("#expStage .fs19-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs19OrbiBtn");
  if(rb&&!rb.getAttribute("data-g19")){
    rb.setAttribute("data-g19","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide19();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs19-centre");
  if(centre&&!centre.querySelector("#fs19Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip19(centre,shell);
    renderGuide19(true);
  }
  var stEl=document.getElementById("powState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide19();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#powRecord"))return;
  var sn0=snap19();if(!sn0)return;
  var preSig=rowsSig19(sn0.s);
  var predicted=sn0.finished?null:gateOf19(sn0.s);
  setTimeout(function(){
    var sn1=snap19();if(!sn1)return;
    if(rowsSig19(sn1.s)!==preSig){
      if(lastRej19){lastRej19=null;rejSeq19++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej19={gate:predicted,t:Date.now()};rejSeq19++;
    }
    else if(lastRej19){lastRej19=null;rejSeq19++;}
    scheduleGuide19();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide19();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide19();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide19("escape");
});
try{ensureGuide19();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG19=applyLang;
    applyLang=function(l){
      var r=prevLangG19.apply(this,arguments);
      try{gSig="";ensureGuide19();renderGuide19(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
