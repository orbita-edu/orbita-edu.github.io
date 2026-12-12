
"use strict";
/* =====================================================================
   Exp 33 ONLY (Lab System V2, thirty-fifth conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which metal is fitted, whether the lamp is on,
   which source stands in the beam and whether the wheel is
   turning, whether this source emits for this metal as the
   record button itself states, whether the photocurrent panel
   reads zero, how many recorded, emitting and no-emission rows
   the fitted metal holds, whether the extraction is open, and
   the gate name of the last press the bench refused (predicted
   from the bench state at the press itself, by the module's own
   gate mirror, and confirmed by the recorded state not
   changing). Nothing here writes to the bench: opening,
   navigating and closing the strip only read state, so the
   bench snapshot is untouched by the strip (the only writes are
   the guidance usage events appended to session.guideLog, beside
   the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its source frequencies, its work function set and its
   instrument grids openly, so the strip may repeat those and
   the learner's own recorded rows and computed extraction; it
   never states a metal's hidden work function, a stopping
   voltage still to be found, or how close the standing setting
   or a computed extraction is to any target. The free-ask
   button opens the existing Orbi panel (the same shared
   conversation, whose bench-context answers read this same
   bench through the platform's live harvest), and guidance
   usage is logged on the session like other lab events. Only
   experiment 33 is affected; every other bench keeps its
   existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej33=null,rejSeq33=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess33(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===33&&s.bench&&s.bench.metals)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess33();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf33(b){
  try{
    if(window.ORB_LAB_33&&typeof window.ORB_LAB_33.extract==="function")return window.ORB_LAB_33.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf33(b){
  try{
    if(window.ORB_LAB_33&&typeof window.ORB_LAB_33.calc==="function")return window.ORB_LAB_33.calc(b);
  }catch(e){}
  return null;
}
function gateOf33(s){
  try{
    if(window.ORB_LAB_33&&typeof window.ORB_LAB_33.gateKey==="function")return window.ORB_LAB_33.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig33(s){
  try{var b=s.bench,m=b.metals[b.ix||0];return JSON.stringify({ix:b.ix,p:b.power,src:b.src,fw:b.fwTurn,rows:m.rows});}catch(e){return "";}
}
function snap33(){
  var s=sess33();if(!s)return null;
  var c=calcOf33(s.bench);if(!c)return null;
  var ex=exOf33(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,em:c.em,rows:c.rows,none:c.none,ok:!!c.ok};
}
function gateName33(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والمنصة مطفأة: لا ضوء ولا تيار ضوئي ولا قراءة على الفولتميتر، فلا جهد إيقاف يُلتقط ولا حكم على الانبعاث حتى تشغّل الطاقة بضغط جسم المصباح)","the power first gate (recording is refused while the bench is off: no light, no photocurrent and no reading on the voltmeter, so there is no stopping voltage to capture and no judgement on emission until you switch the power on by tapping the lamp body)");
  if(k==="wheelTurning")return G("بوابة استقرار عجلة المرشحات (التسجيل مرفوض والعجلة تدور: الشعاع محجوب، فصفر لوحة التيار الآن ليس جهد إيقاف ولا دليلًا على أن المصدر تحت العتبة)","the filter wheel settled gate (recording is refused while the wheel is turning: the beam is blocked, so the panel zero now is neither a stopping voltage nor evidence that the source is below threshold)");
  if(k==="currentNotZero")return G("بوابة صفر التيار الضوئي (التسجيل مرفوض والتيار لم يصل إلى الصفر بعد: الإعداد الواقف ما زال دون جهد الإيقاف، فتسجيله الآن يختم جهدًا أصغر من جهد إيقاف هذا المصدر ويفسد نقطة الرسم)","the photocurrent zero gate (recording is refused while the current has not reached zero yet: the standing setting is still below the stopping voltage, so recording it now would stamp a voltage smaller than this source's stopping voltage and spoil the graph point)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy33(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط جسم المصباح في المشهد لتشغيل الطاقة، ثم اختر مصدرًا وانتظر استقرار عجلة المرشحات، وقِس وسجّل.","The remedy is procedural: tap the lamp body in the scene to switch the power on, then choose a source, wait for the filter wheel to settle, and measure and record.");
  if(k==="wheelTurning")return G("العلاج إجرائي: انتظر حتى تستقر العجلة ويجلس المرشح في الشعاع، ثم انظر إلى لوحة التيار عند جهد إعاقة صفر لتعرف إن كان المصدر باعثًا، وقِس وسجّل.","The remedy is procedural: wait until the wheel settles and the filter sits in the beam, then look at the current panel at zero retarding voltage to know whether the source emits, and measure and record.");
  if(k==="currentNotZero")return G("العلاج إجرائي: واصل رفع جهد الإعاقة بالمقبض الخشن ببطء ثم بمقبض الفيرنيه نقرة نقرة حتى تقرأ لوحة التيار 0.00 بالضبط، وارجع بالفيرنيه نقرة نقرة ما دامت عند 0.00، فآخر إعداد يقرأ صفرًا هو جهد إيقافك، ثم سجّله.","The remedy is procedural: keep raising the retarding voltage slowly with the coarse knob, then with the vernier knob one click at a time, until the current panel reads exactly 0.00, and click the vernier back while it stays at 0.00, for the last setting still reading zero is your stopping voltage, then record it.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps33(sn){
  var steps=[];
  var c=sn.c;
  var srcName=c.f.toFixed(1)+" ×10¹⁴ Hz";
  steps.push({id:"overview",txt:G(
    "هذه منصة التأثير الكهروضوئي: صينية ثلاثة معادن كاثود A وB وC دالة شغل كل منها من المجموعة المعلنة 1.9 و2.1 و2.3 eV ومخفية حتى استخراجها، وسبعة مصادر ضوء تردداتها معلومة من 4.2 إلى 7.8 ×10¹⁴ هرتز على عجلة مرشحات دوارة، وخلية ضوئية ومصباح ومصدر جهد إعاقة بمقبض خشن وفيرنيه وفولتميتر ولوحة تيار ضوئي. ترفع جهد الإعاقة عند كل مصدر باعث حتى يصفر التيار فتسجّل جهد الإيقاف، وتسجّل «لا انبعاث» للمصادر تحت العتبة، والاستخراج ثابت بلانك من ميل رسم جهد الإيقاف مقابل التردد ودالة الشغل من تردد العتبة.",
    "This is the photoelectric effect bench: a tray of three cathode metals A, B and C, the work function of each from the stated set 1.9, 2.1 and 2.3 eV and hidden until its extraction; seven light sources of stated frequency from 4.2 to 7.8 x10^14 Hz on a rotating filter wheel; a photocell, a lamp, a retarding supply with a coarse knob and a vernier, a voltmeter and a photocurrent panel. You raise the retarding voltage at each emitting source until the current is zero and record the stopping voltage, record no emission for the sources below threshold, and the extraction is Planck's constant from the slope of the stopping voltage against frequency graph and the work function from the threshold frequency.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من صفوفك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your rows, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: استخراج معدن "+c.metal+" محسوب من "+sn.em+" مصادر باعثة سجلتها بنفسك، ولوحة الرسم والاستخراج تعرض رسم جهد إيقافك مقابل التردد وخط أفضل مطابقة وخطوات الاستخراج بأرقامك: ثابت بلانك من الميل في شحنة الإلكترون، وتردد عتبتك من مقطع الخط، ودالة شغلك منهما. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها والمعدن المكتمل مركّب.",
      "The finishing step: the extraction of metal "+c.metal+" is computed from "+sn.em+" emitting sources you recorded yourself, and the graph and extraction panel shows the graph of your stopping voltage against frequency, its best fit line and the extraction steps with your numbers: Planck's constant from the slope times the electron charge, your threshold frequency from the intercept of the line, and your work function from the two. Open the Graph and extraction panel, read your result, then press the finish button in it with the completed metal fitted.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة والمعدن المركّب "+c.metal+"، فلا ضوء ولا تيار ولا تسجيل. اضغط جسم المصباح في المشهد لتشغيل الطاقة، ثم اختر أول مصدر من لوحة المصادر أو من عجلة المرشحات وانتظر حتى تستقر العجلة في الشعاع، وانظر إلى لوحة التيار عند جهد إعاقة صفر: التيار الكامل يعني مصدرًا باعثًا، والصفر يعني ترددًا تحت عتبة هذا المعدن.",
      "The switching the bench on step: the power is off and the fitted metal is "+c.metal+", so there is no light, no current and no recording. Tap the lamp body in the scene to switch the power on, then choose the first source from the sources panel or the filter wheel and wait until the wheel settles into the beam, and look at the current panel at zero retarding voltage: the full current means an emitting source, and zero means a frequency below the threshold of this metal.")});
  }else if(c.fwTurn){
    steps.push({id:"stage",txt:G(
      "خطوة انتظار عجلة المرشحات: العجلة تدور الآن والشعاع محجوب، فصفر لوحة التيار الآن ليس جهد إيقاف ولا حكمًا على الانبعاث والتسجيل مرفوض. انتظر حتى تستقر العجلة ويجلس المرشح في الشعاع، ثم قِس من جديد.",
      "The waiting for the filter wheel step: the wheel is turning now and the beam is blocked, so the panel zero now is neither a stopping voltage nor a judgement on emission, and recording is refused. Wait until the wheel settles and the filter sits in the beam, then measure afresh.")});
  }else if(!c.emits){
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل «لا انبعاث»: المصدر الواقف في الشعاع "+srcName+" لا انبعاث منه لمعدن "+c.metal+" لأن تردده تحت عتبته، ومهما اشتد الضوء لن يحرر إلكترونات لأن الشدة تزيد عدد الفوتونات لا طاقة الفوتون الواحد. اضغط زر التسجيل فيُسجَّل «لا انبعاث» بصدق في جدول هذا المعدن، ثم انتقل إلى مصدر أعلى ترددًا. هذه الصفوف لا تدخل خط الاستخراج، لكنها تثبت موضع العتبة من تحتها.",
      "The recording no emission step: the source standing in the beam, "+srcName+", gives no emission for metal "+c.metal+" because its frequency is below its threshold, and however bright the light it will free no electrons, because intensity raises the number of photons, not the energy of one photon. Press the record button to record an honest no emission in the table of this metal, then move to a higher frequency source. These rows do not enter the extraction line, but they prove where the threshold lies from below.")});
  }else if(!c.currentZero){
    steps.push({id:"stage",txt:G(
      "خطوة إيجاد جهد الإيقاف: المصدر "+srcName+" باعث لمعدن "+c.metal+" والتيار الضوئي لم يصل إلى الصفر بعد، فالإعداد الواقف ما زال دون جهد الإيقاف. ارفع جهد الإعاقة ببطء بسحب المقبض الخشن بحركة دائرية وأنت تقرأ الفولتميتر حتى تقترب لوحة التيار من الصفر، ثم أكمل بمقبض الفيرنيه نقرة نقرة حتى تقرأ 0.00 بالضبط. مدى الفولتميتر 3 V أصغر تدريج فيه 0.1 V ويناسب جهود الإيقاف كلها.",
      "The finding the stopping voltage step: the source "+srcName+" emits for metal "+c.metal+" and the photocurrent has not reached zero yet, so the standing setting is still below the stopping voltage. Raise the retarding voltage slowly by dragging the coarse knob in a circle while reading the voltmeter until the current panel nears zero, then finish with the vernier knob one click at a time until it reads exactly 0.00. The 3 V voltmeter range has a least count of 0.1 V and suits every stopping voltage.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل جهد الإيقاف: التيار الضوئي صفر عند الإعداد الواقف لهذا المصدر الباعث. ارجع بمقبض الفيرنيه نقرة نقرة ما دامت اللوحة عند 0.00، فآخر إعداد ما زال يقرأ صفرًا هو جهد إيقافك بدقة المللي فولت، ثم اضغط زر التسجيل فيُلتقط الإعداد الفعّال الواقف نفسه الذي رسمته إبرة الفولتميتر ومقبضا المصدر، مختومًا بتردد المصدر وطوله الموجي ومرشحه.",
      "The recording the stopping voltage step: the photocurrent is zero at the standing setting for this emitting source. Click the vernier knob back one click at a time while the panel stays at 0.00, for the last setting still reading zero is your stopping voltage to the millivolt, then press the record button so the standing effective setting itself, as the voltmeter needle and the two supply knobs drew it, is captured, stamped with the frequency, wavelength and filter of the source.")});
  }
  if(lastRej33){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName33(lastRej33.gate)+". "+gateRemedy33(lastRej33.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName33(lastRej33.gate)+". "+gateRemedy33(lastRej33.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك على معدن "+c.metal+": سجلت "+sn.rows+" صفًا، منها "+sn.em+" مصادر باعثة و"+sn.none+" «لا انبعاث»، والاستخراج يحتاج أربعة مصادر باعثة على الأقل لهذا المعدن، واستخراجك "+(sn.ok?"محسوب من صفوفك":"لم يفتح بعد")+"، والمعادن المكتملة "+c.completed+" من 3. صفوف كل معدن محفوظة عند التبديل، وإكمال أي معدن واحد يكفي.",
    "Your progress on metal "+c.metal+": you have recorded "+sn.rows+" rows, of which "+sn.em+" are emitting sources and "+sn.none+" no emission, and the extraction needs at least four emitting sources for this metal, and your extraction is "+(sn.ok?"computed from your rows":"not open yet")+", and the completed metals are "+c.completed+" of 3. The rows of every metal are preserved when you switch, and completing any one metal is enough.")});
  if(sn.rows){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows+" صف مسجل لمعدن "+c.metal+": افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: تردد المصدر وطوله الموجي ومرشحه وجهد إيقافه كما التقطه زر التسجيل، أو «لا انبعاث» للمصادر تحت العتبة. صفوف «لا انبعاث» مستبعدة من خط الاستخراج وسببها معلن: ترددها تحت عتبة هذا المعدن. واحذف أي صف خاطئ من زره ثم قِس من جديد.",
      "You have "+sn.rows+" recorded rows for metal "+c.metal+": open the Table panel from the tools rail and review every row: the frequency of the source, its wavelength and filter, and its stopping voltage as the record button captured it, or no emission for the sources below threshold. The no-emission rows are excluded from the extraction line and their cause is stated: their frequency is below the threshold of this metal. Delete any wrong row from its button and measure afresh.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوف المعدن المركّب: كل صف فيه تردد المصدر وطوله الموجي ومرشحه وجهد إيقافه، أو «لا انبعاث» إن كان تحت العتبة. لا يوجد ما تكتبه بيدك: الإعداد الفعّال الواقف لحظة التسجيل، كما رسمته إبرة الفولتميتر ومقبضا المصدر، هو القياس نفسه.",
      "The Table panel in the tools rail gathers the rows of the fitted metal: every row carries the frequency of the source, its wavelength and filter, and its stopping voltage, or no emission if it is below threshold. There is nothing to type: the standing effective setting at the instant of recording, as the voltmeter needle and the two supply knobs drew it, is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: رسم جهد إيقافك مقابل التردد وخط أفضل مطابقة، وثابت بلانك من ميل الخط مضروبًا في شحنة الإلكترون، وتردد عتبتك من مقطع الخط مع محور التردد، ودالة شغلك منهما، ومقارنتها بالقيم المقبولة التي لم تظهر إلا هنا، بعد أن قستها بنفسك.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: the graph of your stopping voltage against frequency and its best fit line, Planck's constant from the slope of the line times the electron charge, your threshold frequency from the intercept of the line on the frequency axis, and your work function from the two, compared with the accepted values, which appeared only here, after you measured them yourself.")
    :G(
    "لوحة الرسم والاستخراج ترسم جهد إيقافك مقابل التردد وتحسب ثابت بلانك من الميل وتردد العتبة من المقطع ودالة الشغل منهما متى سجلت أربعة مصادر باعثة على الأقل لهذا المعدن، لكنها مقفلة قبل ذلك وتسمّي ما ينقصك، لأن خطًا من نقطة أو نقطتين ليس حكمًا على ثابت بلانك.",
    "The graph and extraction panel plots your stopping voltage against frequency and computes Planck's constant from the slope, the threshold frequency from the intercept and the work function from the two once you have recorded at least four emitting sources for this metal, but it is locked before that and names what you are missing, because a line from one or two points is not a verdict on Planck's constant.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها والمعدن المكتمل مركّب، فرسمك واستخراجك ودرجتك تُحفَظ من صفوفك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it with the completed metal fitted, for your graph, your extraction and your score are saved from your own rows.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين يكتمل استخراج المعدن المركّب بأربعة مصادر باعثة على الأقل، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the extraction of the fitted metal is complete with at least four emitting sources, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId33(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej33)return "reject";
  return "stage";
}
function sig33(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.src,sn.c.fwTurn?1:0,sn.c.emits?1:0,
    sn.c.currentZero?1:0,sn.rows,sn.em,sn.none,sn.ok?1:0,sn.finished?1:0,rejSeq33].join("|");
}
function scheduleGuide33(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide33(false);});
}
function renderGuide33(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap33();if(!sn)return;
  var sg=sig33(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps33(sn),act=activeId33(sn),actIx=0;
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
  var rb=document.getElementById("fs33OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide33(dir){
  var sn=snap33();if(!sn)return;
  var steps=steps33(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide33(true);
}
function openGuide33(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide33(true);
}
function closeGuide33(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide33(true);
}
function toggleGuide33(){
  if(!gEls)return;
  if(gOpen)closeGuide33("rail");else openGuide33();
}
function openPanel33(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip33(centre,shell){
  var strip=document.createElement("div");strip.className="fs33g-strip";strip.id="fs33Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs33g-img";
  var main=document.createElement("div");main.className="fs33g-main";
  var head=document.createElement("div");head.className="fs33g-head";
  var title=document.createElement("b");title.className="fs33g-title";
  var count=document.createElement("span");count.className="fs33g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs33g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs33g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs33g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs33g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs33g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs33g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs33g-btn fs33g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs33g-scrim";
  scrim.addEventListener("click",function(){closeGuide33("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide33(-1);});
  next.addEventListener("click",function(){navGuide33(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide33(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel33();});
  close.addEventListener("click",function(){closeGuide33("button");});
}
function ensureGuide33(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[33])return;
  var shell=document.querySelector("#expStage .fs33-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs33OrbiBtn");
  if(rb&&!rb.getAttribute("data-g33")){
    rb.setAttribute("data-g33","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide33();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs33-centre");
  if(centre&&!centre.querySelector("#fs33Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip33(centre,shell);
    renderGuide33(true);
  }
  var stEl=document.getElementById("peState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide33();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var isRec=!!t.closest("#peRec");
  if(!isRec)return;
  var sn0=snap33();if(!sn0)return;
  var preSig=stateSig33(sn0.s);
  var predicted=sn0.finished?null:gateOf33(sn0.s);
  setTimeout(function(){
    var sn1=snap33();if(!sn1)return;
    if(stateSig33(sn1.s)!==preSig){
      if(lastRej33){lastRej33=null;rejSeq33++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej33={gate:predicted,t:Date.now()};rejSeq33++;
    }
    else if(lastRej33){lastRej33=null;rejSeq33++;}
    scheduleGuide33();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide33();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide33();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide33("escape");
});
try{ensureGuide33();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG33=applyLang;
    applyLang=function(l){
      var r=prevLangG33.apply(this,arguments);
      try{gSig="";ensureGuide33();renderGuide33(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
