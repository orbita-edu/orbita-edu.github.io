
"use strict";
/* =====================================================================
   Exp 61 ONLY (Lab System V2, thirtieth conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which unknown sample is fitted, the power and
   tap key states, the two ratio arms and the box reading, the
   needle's deflection and the detector current, how many
   balances and distinct ratios the fitted sample holds, whether
   its extraction is open, and the gate name of the last press
   the bench refused (predicted from the bench state at the
   press itself, by the module's own gate mirror, and confirmed
   by the recorded state not changing). Nothing here writes to
   the bench: opening, navigating and closing the strip only
   read state, so the bench snapshot is untouched by the strip
   (the only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its supply voltage, its arm values, its box reading and its
   needle deflection openly, so the strip may repeat those and
   the learner's own recorded rows and computed extraction; it
   never states a sample's hidden resistance, never says which
   dial position balances, and never says how close a computed
   extraction is to any target. The free-ask button opens the
   existing Orbi panel (the same shared conversation, whose
   bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on the
   session like other lab events. Only experiment 61 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej61=null,rejSeq61=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess61(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===61&&s.bench&&s.bench.samples)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess61();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf61(b){
  try{
    if(window.ORB_LAB_61&&typeof window.ORB_LAB_61.extract==="function")return window.ORB_LAB_61.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null,doneSample:null};
}
function calcOf61(b){
  try{
    if(window.ORB_LAB_61&&typeof window.ORB_LAB_61.calc==="function")return window.ORB_LAB_61.calc(b);
  }catch(e){}
  return null;
}
function gateOf61(s){
  try{
    if(window.ORB_LAB_61&&typeof window.ORB_LAB_61.gateKey==="function")return window.ORB_LAB_61.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig61(s){
  try{return JSON.stringify({r:s.bench.rowsSet||[]});}catch(e){return "";}
}
function snap61(){
  var s=sess61();if(!s)return null;
  var c=calcOf61(s.bench);if(!c)return null;
  var ex=exOf61(s.bench);
  var fit=ex.fitted||{rows:0,distinct:0,slope:null,done:false};
  return {s:s,c:c,ex:ex,fit:fit,finished:!!s.finished,
    doneSamples:ex.samples.filter(function(p){return p.done;}).length};
}
function gateName61(k){
  if(k==="off")return G("بوابة الطاقة المطفأة (التسجيل مرفوض لأن مفتاح الطاقة على واجهة المصدر مطفأ: الدائرة مقطوعة، فالإبرة عند الصفر تعني فرعًا مقطوعًا لا اتزانًا، ولا قراءة توجد لتُسجَّل)","the power off gate (recording is refused because the power switch on the supply's front panel is off: the circuit is cut, so a needle at zero means a broken circuit, not a balance, and there is no reading in existence to record)");
  if(k==="key")return G("بوابة مفتاح التلامس المفتوح (التسجيل مرفوض لأن مفتاح التلامس على لوحة القنطرة مفتوح: فرع الكاشف مقطوع والإبرة عند الصفر مهما كان الاختلال، فلا قراءة حقيقية توجد لتُسجَّل)","the open tap key gate (recording is refused because the tap key on the bridge board is open: the detector branch is cut and the needle rests at zero whatever the imbalance, so there is no real reading in existence to record)");
  if(k==="null")return G("بوابة عدم بلوغ الاتزان (التسجيل مرفوض لأن الإبرة ليست عند أصغر انحراف لها عند قيم العجلات الحالية: المنصة تقبل الموازنة عند الموضع الذي يكبر عنده الانحراف في الاتجاهين معًا فقط، بدقة خطوة الصندوق الأخيرة 1 Ω)","the not at balance gate (recording is refused because the needle is not at its smallest deflection at the current dial values: the bench accepts a balance only at the position where the deflection grows in both directions, at the granularity of the box's last step of 1 Ω)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy61(k){
  if(k==="off")return G("العلاج إجرائي: اضغط مفتاح التشغيل على واجهة المصدر في المشهد حتى يعمل وتضيء شاشته بجهد 6.0 V، ثم أغلق مفتاح التلامس ووازِن وسجّل.","The remedy is procedural: press the power rocker on the supply's front panel in the scene until it is on and its display lights at 6.0 V, then close the tap key, balance and record.");
  if(k==="key")return G("العلاج إجرائي: اضغط مفتاح التلامس على لوحة القنطرة في المشهد لإغلاق فرع الكاشف، فتتحرك الإبرة مع العجلات، ثم وازِن وسجّل من قراءة بالمفتاح مغلقًا.","The remedy is procedural: press the tap key on the bridge board in the scene to close the detector branch, so the needle moves with the dials, then balance and record from a reading with the key closed.");
  if(k==="null")return G("العلاج إجرائي: قرّب بالعجلات من الأكبر إلى الأصغر حتى يصغر الانحراف، وعند عجلة الآحاد اسحب خطوة في كل اتجاه: الاتزان هو الموضع الذي يكبر عنده الانحراف في الاتجاهين معًا، وعنده تُقبل ضغطة التسجيل.","The remedy is procedural: approach with the dials from the largest to the smallest until the deflection shrinks, and at the units dial drag one step in each direction: balance is the position where the deflection grows in both directions, and there the record press is accepted.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps61(sn){
  var steps=[];
  var c=sn.c,fit=sn.fit;
  steps.push({id:"overview",txt:G(
    "هذه منصة قنطرة ويتستون للقياس بطريقة الصفر: مصدر 6 V بمفتاح تشغيل، وذراعا نسبة R1 وR2 ببكرات قيمها 200 و500 و1000 Ω، وصندوق مقاومات عشري R3 بأربع عجلات أصغر خطوة فيه 1 Ω، وجلفانومتر ذو صفر مركزي تدريجه ±30 قسمًا بمفتاح مدى ×1 و×10، ومفتاح تلامس على لوحة القنطرة يصل فرع الكاشف، وثلاث عينات مقاومة مجهولة على الصينية. توازن المجهولة المركبة بيدك عند ثلاث نسب مختلفة على الأقل، وميل خط R3 مقابل النسبة R1/R2 المار بالأصل هو مقاومتك المستخرجة.",
    "This is the Wheatstone bridge bench for measurement by the null method: a 6 V supply with a power rocker, ratio arms R1 and R2 on knobs whose values are 200, 500 and 1000 Ω, a decade resistance box R3 with four dials whose smallest step is 1 Ω, a centre-zero galvanometer whose scale is ±30 divisions with a range switch of ×1 and ×10, a tap key on the bridge board connecting the detector branch, and three unknown resistor samples on the tray. You balance the fitted unknown by hand at at least three different ratios, and the slope of the line of R3 against the ratio R1/R2 through the origin is your extracted resistance.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: أكملت الاستخراج على "+sn.doneSamples+" من العينات كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: you completed the extraction on "+sn.doneSamples+" samples, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(fit.done){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء على هذه العينة: ميل خطك محسوب من موازناتك ولوحة الرسم والاستخراج تعرضه مع خطواته وقيمة العينة الحقيقية ونسبة خطئك. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها. وإن أردت مزيدًا من التدريب ركّب عينة أخرى من الصينية وكرر العمل عليها.",
      "The finishing step on this sample: the slope of your line is computed from your balances, and the graph and extraction panel shows it with its steps, the sample's true value and your percentage error. Open the Graph and extraction panel, read your result, then press the finish button in it. For more practice, fit another sample from the tray and repeat the work on it.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل الطاقة: مفتاح التشغيل على واجهة المصدر مطفأ، فشاشة المصدر مظلمة والإبرة عند الصفر لأن الدائرة مقطوعة لا لأن القنطرة متزنة، والتسجيل متوقف. اضغط الروكر على واجهة المصدر في المشهد حتى يعمل، ثم أغلق مفتاح التلامس على لوحة القنطرة.",
      "The switching the power on step: the power rocker on the supply's front panel is off, so the supply display is dark and the needle rests at zero because the circuit is cut, not because the bridge is balanced, and recording is paused. Press the rocker on the supply's front panel in the scene until it is on, then close the tap key on the bridge board.")});
  }else if(!c.key){
    steps.push({id:"stage",txt:G(
      "خطوة إغلاق مفتاح التلامس: الطاقة تعمل لكن مفتاح التلامس على لوحة القنطرة مفتوح، ففرع الكاشف مقطوع والإبرة عند الصفر مهما كان الاختلال. اضغط المفتاح على لوحة القنطرة في المشهد لإغلاقه، فهو مفتاح القراءة نفسه: لا انحراف يُقرأ ولا تسجيل يُقبل والمفتاح مفتوح.",
      "The closing the tap key step: the power is on but the tap key on the bridge board is open, so the detector branch is cut and the needle rests at zero whatever the imbalance. Press the key on the bridge board in the scene to close it, for it is the reading key itself: no deflection is read and no recording is accepted with the key open.")});
  }else if(!c.atNull){
    steps.push({id:"stage",txt:G(
      "خطوة صيد الاتزان عند النسبة الحالية: ذراعا النسبة الآن R1 تساوي "+c.R1+" Ω وR2 تساوي "+c.R2+" Ω (النسبة "+(c.R1/c.R2).toFixed(2)+")، وقراءة الصندوق "+c.r3+" Ω، والإبرة عند "+c.div.toFixed(1)+" قسم وتيار الكاشف "+c.ig.toFixed(1)+" µA. اسحب عجلات الصندوق من الأكبر إلى الأصغر مقتربًا من الصفر، وجهة الانحراف تدلك على جهة الاختلال، وبدّل مدى الجلفانومتر إن خرجت الإبرة عن التدريج أو بالكاد تحركت. وعند عجلة الآحاد جرّب خطوة في كل اتجاه: الاتزان هو الموضع الذي يكبر عنده الانحراف في الاتجاهين معًا.",
      "The hunting the balance step at the current ratio: the ratio arms are now R1 = "+c.R1+" Ω and R2 = "+c.R2+" Ω (ratio "+(c.R1/c.R2).toFixed(2)+"), the box reading is "+c.r3+" Ω, the needle is at "+c.div.toFixed(1)+" divisions and the detector current is "+c.ig.toFixed(1)+" µA. Drag the box dials from the largest to the smallest approaching zero; the direction of the deflection shows you the direction of the imbalance, and switch the galvanometer range if the needle leaves the scale or barely moves. At the units dial try one step in each direction: balance is the position where the deflection grows in both directions.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل الاتزان: الإبرة عند أصغر انحراف لها عند القيم الحالية (R1 تساوي "+c.R1+" Ω وR2 تساوي "+c.R2+" Ω وقراءة الصندوق "+c.r3+" Ω)، فضغطة «تسجيل الاتزان» تُقبل الآن وتحفظ الصف بهذه القيم كما هي. سجّل، ثم بدّل النسبة بالبكرتين ووازِن المجهولة نفسها من جديد: عندك "+fit.rows+" موازنة عند "+fit.distinct+" من 3 نسب مختلفة على الأقل يحتاجها الاستخراج.",
      "The recording the balance step: the needle is at its smallest deflection at the current values (R1 = "+c.R1+" Ω, R2 = "+c.R2+" Ω and the box reading "+c.r3+" Ω), so a press of «Record the balance» is accepted now and stores the row with these values as they are. Record, then change the ratio with the two knobs and balance the same unknown again: you have "+fit.rows+" balances at "+fit.distinct+" of the at least 3 distinct ratios the extraction needs.")});
  }
  if(lastRej61){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName61(lastRej61.gate)+". "+gateRemedy61(lastRej61.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName61(lastRej61.gate)+". "+gateRemedy61(lastRej61.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: على العينة المركبة "+(c.ix+1)+" سجلت "+fit.rows+" موازنة عند "+fit.distinct+" نسبة مختلفة، واستخراجها "+(fit.done?"محسوب من موازناتك":"لم يفتح بعد")+"، وعينات أكملت استخراجها "+sn.doneSamples+" من 3، وإكمال أي عينة واحدة يحقق هدف التجربة.",
    "Your progress: on the fitted sample "+(c.ix+1)+" you have recorded "+fit.rows+" balances at "+fit.distinct+" distinct ratios, and its extraction is "+(fit.done?"computed from your balances":"not open yet")+", and the samples whose extraction you have completed are "+sn.doneSamples+" of 3, and completing any one sample achieves the goal of the experiment.")});
  if(fit.rows){
    steps.push({id:"table",txt:G(
      "عندك "+fit.rows+" موازنة مسجلة على العينة المركبة: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: قيم R1 وR2 وR3 كما ضبطتها، والنسبة R1/R2، وقيمة Rx من الصف وحده (R2×R3/R1). اتساق قيم الصفوف المنفردة حول قيمة واحدة هو شهادة جودة موازناتك قبل أن يجمعها الميل، والصف الشاذ عن الباقين هو غالبًا موازنة سُجّلت قبل بلوغ أصغر انحراف.",
      "You have "+fit.rows+" recorded balances on the fitted sample: open the Table panel from the tools rail and review every row: the R1, R2 and R3 values as you set them, the ratio R1/R2, and the value of Rx from the row alone (R2×R3/R1). The consistency of the single-row values around one value is the certificate of the quality of your balances before the slope gathers them, and the row that strays from the rest is most likely a balance recorded before reaching the smallest deflection.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع موازنات العينة المركبة: كل صف فيه قيم R1 وR2 وR3 كما ضبطتها بالبكرات والعجلات لحظة التسجيل، ونسبتها، وقيمة Rx من الصف وحده. لا يوجد ما تكتبه بيدك: قراءة العجلات عند أصغر انحراف للإبرة هي القياس نفسه.",
      "The Table panel in the tools rail gathers the balances of the fitted sample: every row carries the R1, R2 and R3 values as you set them with the knobs and dials at the instant of recording, its ratio, and the value of Rx from the row alone. There is nothing to type: reading the dials at the needle's smallest deflection is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:fit.done?G(
    "استخراجك محسوب على هذه العينة: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: نقاطك على خط يمر بالأصل، وخطوتا جمع الميل من صفوفك، ومقاومتك المستخرجة، وقيمة العينة الحقيقية التي كُشفت عند الاستخراج، ونسبة خطئك وحكم المنصة عليها.",
    "Your extraction is computed on this sample: open the Graph and extraction panel and read it with your numbers: your points on a line through the origin, the two sum steps of the slope from your rows, your extracted resistance, the true value of the sample revealed at extraction, your percentage error and the bench's verdict on it.")
    :G(
    "لوحة الرسم والاستخراج ترسم R3 مقابل النسبة R1/R2 من صفوفك وتحسب ميل الخط المار بالأصل بخطواته الصريحة متى اكتملت ثلاث نسب مختلفة على العينة، لكنها مقفلة قبل ذلك وتسمّي ما ينقصك بعدد الموازنات عند نسب جديدة: صفوف النسبة الواحدة مهما تكررت لا تصنع خطًا، فالميل يحتاج نقاطًا عند نسب متباعدة.",
    "The graph and extraction panel plots R3 against the ratio R1/R2 from your rows and computes the slope of the line through the origin with its explicit steps once three distinct ratios are complete on the sample, but it is locked before that and names what you are missing as a count of balances at new ratios: rows at one ratio, however often repeated, cannot make a line, for the slope needs points at spread ratios.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :fit.done?G(
    "بياناتك مكتملة على هذه العينة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من موازناتك أنت.",
    "Your data is complete on this sample: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own balances.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين يكتمل الاستخراج على عينة واحدة على الأقل، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the extraction is complete on at least one sample, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId61(sn){
  if(sn.finished)return "finish";
  if(sn.fit.done)return "finish";
  if(lastRej61)return "reject";
  return "stage";
}
function sig61(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.key?1:0,sn.c.range,sn.c.R1,sn.c.R2,sn.c.r3,sn.c.div.toFixed(1),
    sn.ex.samples.map(function(p){return p.rows+":"+p.distinct+":"+(p.done?1:0);}).join(","),
    sn.finished?1:0,rejSeq61].join("|");
}
function scheduleGuide61(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide61(false);});
}
function renderGuide61(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap61();if(!sn)return;
  var sg=sig61(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps61(sn),act=activeId61(sn),actIx=0;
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
  var rb=document.getElementById("fs61OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide61(dir){
  var sn=snap61();if(!sn)return;
  var steps=steps61(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide61(true);
}
function openGuide61(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide61(true);
}
function closeGuide61(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide61(true);
}
function toggleGuide61(){
  if(!gEls)return;
  if(gOpen)closeGuide61("rail");else openGuide61();
}
function openPanel61(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:962,button:0}));}catch(e){}
  });
}
function buildStrip61(centre,shell){
  var strip=document.createElement("div");strip.className="fs61g-strip";strip.id="fs61Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs61g-img";
  var main=document.createElement("div");main.className="fs61g-main";
  var head=document.createElement("div");head.className="fs61g-head";
  var title=document.createElement("b");title.className="fs61g-title";
  var count=document.createElement("span");count.className="fs61g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs61g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs61g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs61g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs61g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs61g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs61g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs61g-btn fs61g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs61g-scrim";
  scrim.addEventListener("click",function(){closeGuide61("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide61(-1);});
  next.addEventListener("click",function(){navGuide61(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide61(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel61();});
  close.addEventListener("click",function(){closeGuide61("button");});
}
function ensureGuide61(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[61])return;
  var shell=document.querySelector("#expStage .fs61-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs61OrbiBtn");
  if(rb&&!rb.getAttribute("data-g61")){
    rb.setAttribute("data-g61","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide61();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs61-centre");
  if(centre&&!centre.querySelector("#fs61Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip61(centre,shell);
    renderGuide61(true);
  }
  var stEl=document.getElementById("wsState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide61();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#wsRec"))return;
  var sn0=snap61();if(!sn0)return;
  var preSig=stateSig61(sn0.s);
  var predicted=sn0.finished?null:gateOf61(sn0.s);
  setTimeout(function(){
    var sn1=snap61();if(!sn1)return;
    if(stateSig61(sn1.s)!==preSig){
      if(lastRej61){lastRej61=null;rejSeq61++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej61={gate:predicted,t:Date.now()};rejSeq61++;
    }
    else if(lastRej61){lastRej61=null;rejSeq61++;}
    scheduleGuide61();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide61();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide61();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide61("escape");
});
try{ensureGuide61();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG61=applyLang;
    applyLang=function(l){
      var r=prevLangG61.apply(this,arguments);
      try{gSig="";ensureGuide61();renderGuide61(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
