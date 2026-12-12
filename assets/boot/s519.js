
"use strict";
/* =====================================================================
   Exp 98 ONLY (Lab System V2, optics expansion): Orbi
   procedure guidance inside the Lloyd mirror workspace,
   mirroring the Exp 92 and 94 guides. It reads the bench
   state (stage, state (counted distances, screen station, height stage, last rejected
   record and its gate cause) and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   source separation or true value is read for display.
   Only experiment 98 is affected; every other bench keeps
   its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej98=null,rejSeq98=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess98(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===98&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess98();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap98(){
  var s=sess98();if(!s)return null;
  var b=s.bench;
  if(typeof lloyExtract!=="function"||typeof lloy2Smp!=="function")return null;
  var sm=lloy2Smp(b),ex=lloyExtract(sm.runs,sm.hRuns,LAB_LLOY.SAMPLES[sm.ix0],sm.verdict);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,on:!!b.power,L:sm.L,gaugeIn:!!sm.gaugeIn,jaw:sm.jaw,
    nextL:(typeof lloyNextL==="function")?lloyNextL(sm):600,
    runsN:sm.runs.length+sm.hRuns.length,counted:ex.gates.distinct,hasLong:ex.gates.hasLong,
    hN:ex.gates.hN,hasH:ex.gates.hasH,verdictOk:ex.gates.verdictOk,
    doneN:b.samples.filter(function(s2){return lloyExtract(s2.runs,s2.hRuns,LAB_LLOY.SAMPLES[s2.ix0],s2.verdict).ok;}).length};
}
function gateName98(k){
  if(k==="offringe")return G("بوابة الهدبة المضيئة (علامة لم تقف على قلب هدبة مضيئة، فالمسافة بين العلامتين ليست عرض عشرين هدبة)","the bright-fringe gate (a marker did not stand on the heart of a bright fringe, so the distance between the markers is not the width of twenty fringes)");
  if(k==="count")return G("بوابة عدّ الهدب (بين العلامتين تسع عشرة هدبة أو إحدى وعشرون لا عشرون، فالقسمة على عشرين تعطي عرض هدبة خاطئًا)","the fringe-count gate (nineteen or twenty-one fringes stand between the markers, not twenty, so dividing by twenty gives a wrong fringe width)");
  if(k==="touch")return G("بوابة ملامسة المرآة (فك مقياس الارتفاع واقف على سطح المرآة فالقراءة صفر تقريبًا، كأن المصدر يلامسها وارتفاعه صفر)","the mirror-contact gate (the height gauge jaw stands on the mirror surface, so the reading is about zero, as if the source touched it and its height were zero)");
  if(k==="offsource")return G("بوابة خط المصدر (فك مقياس الارتفاع لم يقف على خط المصدر، فالقراءة ليست ارتفاع المصدر فوق المرآة)","the source-line gate (the height gauge jaw did not stand on the source line, so the reading is not the height of the source above the mirror)");
  if(k==="repeat")return G("بوابة التكرار (هذه المسافة محسوبة في جدولك من قبل، وتكرارها لا يضيف جديدًا)","the repeat gate (this distance is already counted in your table, and repeating it adds nothing new)");
  if(k==="swap")return G("بوابة تقاطع العلامتين (العلامة العلوية ليست فوق السفلية، فلا عرض بين العلامتين)","the crossed-markers gate (the upper marker does not stand above the lower one, so there is no width between the markers)");
  if(k==="nopattern")return G("بوابة غياب الهدب (الليزر مطفأ، فلا هدب على وجه الشاشة والتسجيل مرفوض)","the no-fringes gate (the laser is off, so there are no fringes on the screen face and recording is refused)");
  return G("بوابة امتلاء جدول البطاقة (بلغت البطاقة حدها الأقصى من القياسات)","the card table limit gate (the card has reached its maximum number of rows)");
}
function gateRemedy98(k){
  if(k==="offringe"||k==="count")return G("العلاج إجرائي: اسحب كل علامة بيدك ببطء حتى تستقر على ألمع قلب في هدبة مضيئة أفقية، وعدّ الهدب المضيئة بين العلامتين عدًّا صريحًا حتى تكون عشرين بالضبط، ثم سجّل.","The remedy is procedural: drag each marker by hand slowly until it rests on the brightest heart of a horizontal bright fringe, and count the bright fringes between the markers explicitly until they are exactly twenty, then record.");
  if(k==="touch"||k==="offsource")return G("العلاج إجرائي: اسحب فك مقياس الارتفاع بيدك ببطء حتى يستقر على خط المصدر المضيء نفسه فوق سطح المرآة، لا على السطح ولا بعيدًا عن الخط، واقرأ الفيرنيه المكبر لأقرب 0.01 mm وسجّل، وكرر حتى ثلاث قراءات محسوبة ومتوسطها.","The remedy is procedural: drag the height gauge jaw by hand slowly until it rests on the bright source line itself above the mirror surface, neither on the surface nor away from the line, read the magnified vernier to the nearest 0.01 mm and record, and repeat to three counted readings and their mean.");
  if(k==="repeat")return G("العلاج إجرائي: اسحب الشاشة إلى مسافة أخرى لم تُحسب بعد وقِس عرض عشرين هدبة عندها، حتى أربع مسافات محسوبة منها الأطول وثلاث قراءات ارتفاع وحكم التلامس.","The remedy is procedural: drag the screen to another distance not counted yet and measure the width of twenty fringes there, to four counted distances including the longest, three height readings and the contact verdict.");
  if(k==="swap")return G("العلاج إجرائي: العلامة السفلية تحت العلوية وكلتاهما على قلب هدبة مضيئة وبينهما عشرون هدبة، فالعرض هو العلوية ناقص السفلية، ثم سجّل من جديد.","The remedy is procedural: the lower marker below the upper one, both on the heart of a bright fringe with twenty fringes between them, so the width is the upper minus the lower, then record afresh.");
  if(k==="nopattern")return G("العلاج إجرائي: شغّل طاقة الليزر الأخضر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح الليزر حتى تظهر الهدب الأفقية على وجه الشاشة، ثم ضع العلامتين عبر عشرين هدبة مضيئة وسجّل.","The remedy is procedural: switch the green laser power on at the bench switches in the side menu or at the laser switch until the horizontal fringes stand on the screen face, then stand the markers across twenty bright fringes and record.");
  return G("العلاج إجرائي: افتح جدول البطاقة من شريط الأدوات واحذف قياسًا لا تحتاجه، أو امسح قياسات البطاقة وابدأ من جديد، ثم سجّل.","The remedy is procedural: open the card table from the tools rail and delete a row you do not need, or clear the rows of the card and start afresh, then record.");
}
function steps98(sn){
  var ex=sn.ex,sm=sn.sm;
  var names=(typeof LANG!=="undefined"&&LANG==="en")?["Card A","Card B","Card C"]:["بطاقة أ","بطاقة ب","بطاقة ج"];
  var steps=[];
  steps.push({id:"overview",txt:G(
    "البطاقة قيد القياس: "+names[sn.ix]+" بطول موجي معلن على لوحة الليزر 532 nm، البطاقة "+(sn.ix+1)+" من 3، ولكل بطاقة قياساتها ومواضع شاشتها وفكها وعلاماتها وحكمها واستخراجها محفوظة كما تركتها، وارتفاع مصدرها الحقيقي مخفي حتى الاستخراج، وإكمال أي بطاقة واحدة يكفي.",
    "The card in use: "+names[sn.ix]+" of stated wavelength 532 nm on the laser plate, card "+(sn.ix+1)+" of 3, and every card keeps its own preserved rows, screen, jaw and marker positions, verdict and extraction exactly as you left them, with its true source height hidden until the extraction, and completing any one card is enough.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قياسات البطاقة "+(sn.ix+1)+" المسجلة "+sn.runsN+"، منها مسافات محسوبة "+sn.counted+". ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the recorded rows of card "+(sn.ix+1)+" are "+sn.runsN+", of which "+sn.counted+" are counted distances. To redo it, leave the lab and enter the experiment afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل: طاقة الليزر الأخضر مطفأة الآن، فلا هدب على وجه الشاشة والتسجيل مرفوض. شغّلها من مفاتيح المنصة في القائمة الجانبية أو من مفتاح الليزر في المشهد حتى تظهر الهدب الأفقية مظلمة عند خط التلامس، ثم اسحب العلامتين عبر عشرين هدبة مضيئة.",
      "The switching-on step: the green laser power is off now, so there are no fringes on the screen face and recording is refused. Switch it on at the bench switches in the side menu or at the laser switch in the scene until the horizontal fringes stand, dark at the contact line, then drag the markers across twenty bright fringes.")});
  }else if(ex.ok){
    steps.push({id:"stage",txt:G(
      "بيانات هذه البطاقة مكتملة: عندك "+sn.counted+" مسافات محسوبة منها الأطول وثلاث قراءات ارتفاع وحكم التلامس مظلمة من قياساتك واستخراجها مفتوح في لوحة الرسم والاستخراج. مسافة محسوبة أخرى تقوّي الميل، أو افتح اللوحة واقرأ خطوات الميل ومتوسط الارتفاع والتعويض حتى الطول الموجي بالنانومتر ثم اضغط زر الإنهاء.",
      "The data of this card is complete: you hold "+sn.counted+" counted distances including the longest, three height readings and the dark contact verdict from your measurements and its extraction is open in the graph and extraction panel. Another counted distance strengthens the slope, or open the panel and read the slope, mean-height and substitution steps to the wavelength in nanometres, then press the finish button.")});
  }else if(sn.gaugeIn){
    steps.push({id:"stage",txt:G(
      "خطوة مرحلة الارتفاع: مقياس الارتفاع مرفوع وفكه عند h تساوي "+sn.jaw+" mm وقراءاتك المحسوبة "+sn.hN+" من 3. اسحب الفك بيدك ببطء حتى يقف على خط المصدر فوق سطح المرآة الأمامي، واقرأ الفيرنيه المكبر لأقرب 0.01 mm وسجّل، ثم أعد إجلاسه بعيدًا عن الخط ورجّعه إليه وسجّل من جديد حتى ثلاث قراءات محسوبة ومتوسطها، فقراءة واحدة تخاطر بنحو 2.5 بالمئة من h وحده.",
      "The height-stage step: the height gauge is raised with its jaw at h equals "+sn.jaw+" mm and your counted readings are "+sn.hN+" of 3. Drag the jaw by hand slowly until it stands on the source line above the front surface of the mirror, read the magnified vernier to the nearest 0.01 mm and record, then re-seat it away from the line and bring it back and record again, to three counted readings and their mean, for a single reading risks about 2.5 percent from h alone.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة القياس: الشاشة عند L تساوي "+sn.L+" mm والمسافة التالية المقترحة L تساوي "+sn.nextL+" mm. اسحب عربة الشاشة إلى محطتها على السكة أو اخترها من القائمة الجانبية، ثم اسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشرون هدبة بالضبط، وعدّها صراحة، واقرأ المسطرة المكبرة لأقرب 0.05 mm وسجّل. وبعد أربع مسافات محسوبة منها الأطول L تساوي 1100 mm ارفع مقياس الارتفاع من القائمة الجانبية لقراءة h ثلاث مرات، وانظر الهدبة عند خط التلامس وسجّل حكمك من القائمة الجانبية.",
      "The measuring step: the screen stands at L equals "+sn.L+" mm and the next distance suggested is L equals "+sn.nextL+" mm. Drag the screen carriage to its station on the rail or choose it in the side menu, then drag the two measuring markers by hand until each stands on the heart of a bright fringe with exactly twenty fringes between them, counting them explicitly, read the magnified ruler to the nearest 0.05 mm, and record. After four counted distances including the longest, L equals 1100 mm, raise the height gauge from the side menu to read h three times, and look at the fringe at the contact line and record your verdict from the side menu.")});
  }
  if(lastRej98){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذه البطاقة لم تُحسَب في الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName98(lastRej98.gate)+". "+gateRemedy98(lastRej98.gate),
      "The last record press in this card did not count in the extraction, and the reason is the gate's own: "+gateName98(lastRej98.gate)+". "+gateRemedy98(lastRej98.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم البطاقة "+(sn.ix+1)+": قياسات مسجلة "+sn.runsN+"، منها مسافات محسوبة "+sn.counted+" من 4"+(sn.hasLong?" والأطول محسوبة":" والأطول L تساوي 1100 mm لم تُحسب بعد")+"، وقراءات ارتفاع محسوبة "+sn.hN+" من 3، وحكم التلامس "+(sn.verdictOk?"مظلمة ✓":"لم يكتمل بعد")+"، وعينات مكتملة "+sn.doneN+" من 3 ويكفي أي واحدة.",
    "Progress of card "+(sn.ix+1)+": recorded rows "+sn.runsN+", of which "+sn.counted+" are counted distances of the 4"+(sn.hasLong?" with the longest counted":" with the longest, L equals 1100 mm, not counted yet")+", counted height readings "+sn.hN+" of 3, the contact verdict "+(sn.verdictOk?"dark ✓":"not complete yet")+", and completed samples are "+sn.doneN+" of 3, any one being enough.")});
  if(sn.runsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runsN+" من قياسات هذه البطاقة في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل قياس بمسافته وموضعي علامتيه وعرض عشرين هدبته وعرض هدبته وحالته، وقراءات الارتفاع ومتوسطها، فسبب أي استبعاد مكتوب بجانبه باسمه، واحذف قياسًا لا تريده بزر الحذف بجانبه.",
      "You have "+sn.runsN+" of the rows of this card in the table: open the Table panel from the tools rail and review every row with its distance, its two marker positions, its width of twenty fringes, its fringe width and its status, and the height readings and their mean, for the cause of any exclusion is written beside it by name, and delete a row you do not want with the delete button beside it.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات البطاقة قيد القياس: كل مسافة بموضعي العلامتين وعرض عشرين هدبتها وعرض هدبتها وحالتها، وقراءات الارتفاع ومتوسطها، وسبب أي استبعاد مكتوب بجانبه باسمه.",
      "The Table panel in the tools rail gathers the rows of the card in use: each distance with its two marker positions, its width of twenty fringes, its fringe width and its status, and the height readings and their mean, the cause of any exclusion written beside it by name.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه البطاقة مفتوح من قياساتك: افتح لوحة «الرسم» واقرأ نقاط عرض الهدبة β ضد المسافة L من مسافاتك المحسوبة، وخطوات الميل ومتوسط ارتفاع المصدر والتعويض حتى الطول الموجي بالنانومتر ونسبة خطئه عن المعلن 532 nm، كلها بأرقامك أنت.",
    "The extraction of this card is open from your rows: open the Graph panel and read the points of the fringe width beta against the distance L from your counted distances, and the slope, mean source height and substitution steps to the wavelength in nanometres and its percentage error against the stated 532 nm, all from your own numbers.")
    :G(
    "استخراج هذه البطاقة مقفول حتى تكتمل أربع مسافات محسوبة منها الأطول L تساوي 1100 mm وثلاث قراءات ارتفاع وحكم التلامس مظلمة بها، وعندما يفتح يُحسب من قياساتك أنت داخل لوحة الرسم والاستخراج: رسم β ضد L وميله λ على 2h، وh بمتوسط قراءاتك الثلاث، والطول الموجي بالميل في 2h.",
    "The extraction of this card is locked until four counted distances including the longest, L equals 1100 mm, three height readings and the dark contact verdict with it are complete, and when it opens it is computed from your own rows inside the graph and extraction panel: the graph of beta against L with slope lambda over 2h, h by the mean of your three readings, and the wavelength as the slope times 2h.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه البطاقة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو البطاقة المركّبة وقت الضغط، فبدّل من قائمة العينات في الدوك لو أردت اعتماد بطاقة مكتملة أخرى.",
    "This card is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the card fitted when you press it, so switch from the dock sample popover if you want another completed card adopted.")
    :G(
    "زر الإنهاء يظهر داخل استخراج البطاقة حين تكتمل مسافاتها الأربع المحسوبة منها الأطول وقراءات ارتفاعها الثلاث وحكم تلامسها، فركّب البطاقة المكتملة التي تريد اعتماد نتيجتها من قائمة العينات في الدوك قبل الضغط.",
    "The finish button appears inside the extraction of a card when its four counted distances including the longest, its three height readings and its contact verdict are complete, so fit the completed card whose result you want adopted from the dock sample popover before pressing.")});
  return steps;
}
function activeId98(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej98)return "reject";
  return "stage";
}
function sig98(sn){
  return [sn.ix,sn.power?1:0,sn.L,sn.gaugeIn?1:0,sn.jaw,sn.runsN,sn.counted,sn.hasLong?1:0,sn.hasH?1:0,sn.verdictOk?1:0,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq98].join("|");
}
function scheduleGuide98(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide98(false);});
}
function renderGuide98(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap98();if(!sn)return;
  var sg=sig98(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps98(sn),act=activeId98(sn),actIx=0;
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
  var rb=document.getElementById("fs98OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide98(dir){
  var sn=snap98();if(!sn)return;
  var steps=steps98(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide98(true);
}
function openGuide98(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide98(true);
}
function closeGuide98(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide98(true);
}
function toggleGuide98(){
  if(!gEls)return;
  if(gOpen)closeGuide98("rail");else openGuide98();
}
function openPanel98(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:990,button:0}));}catch(e){}
  });
}
function buildStrip98(centre,shell){
  var strip=document.createElement("div");strip.className="fs98g-strip";strip.id="fs98Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs98g-img";
  var main=document.createElement("div");main.className="fs98g-main";
  var head=document.createElement("div");head.className="fs98g-head";
  var title=document.createElement("b");title.className="fs98g-title";
  var count=document.createElement("span");count.className="fs98g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs98g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs98g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs98g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs98g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs98g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs98g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs98g-btn fs98g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs98g-scrim";
  scrim.addEventListener("click",function(){closeGuide98("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide98(-1);});
  next.addEventListener("click",function(){navGuide98(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide98(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel98();});
  close.addEventListener("click",function(){closeGuide98("button");});
}
function ensureGuide98(){
  var shell=document.querySelector("#expStage .fs98-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs98OrbiBtn");
  if(rb&&!rb.getAttribute("data-g98")){
    rb.setAttribute("data-g98","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide98();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs98-centre");
  if(centre&&!centre.querySelector("#fs98Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip98(centre,shell);
    renderGuide98(true);
  }
  var stEl=document.getElementById("lloyState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide98();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted card's
   recorded state before and after a press of the bench's own
   record button. A press that added a counted row landed; a press
   that added an excluded row was refused by the gate named on the
   row itself (off a bright fringe, a miscount, the jaw on the mirror surface, crossed markers, or a repeat); a press that
   added nothing was refused before recording (no fringes
   on the screen face, the card table is full). Row counts,
   causes and switch booleans only: no source
   separation or hidden value is read for
   display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#lloyRec"))return;
  var sn0=snap98();if(!sn0)return;
  var preN=sn0.runsN,preOn=sn0.on,preGauge=sn0.gaugeIn,preL=sn0.L;
  setTimeout(function(){
    var sn1=snap98();if(!sn1)return;
    if(sn1.runsN>preN){
      var last=preGauge?sn1.sm.hRuns[sn1.sm.hRuns.length-1]:sn1.sm.runs[sn1.sm.runs.length-1];
      if(last&&last.counted){
        if(lastRej98){lastRej98=null;rejSeq98++;}
      }else if(last&&last.cause){
        lastRej98={gate:last.cause,t:Date.now()};
        rejSeq98++;
      }
    }
    else if(!sn1.finished){
      lastRej98={gate:!preOn?"nopattern":"full",t:Date.now()};
      rejSeq98++;
    }
    else if(lastRej98){lastRej98=null;rejSeq98++;}
    scheduleGuide98();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide98();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide98();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide98("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#lloyRec"))scheduleGuide98();
});
try{ensureGuide98();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG98=applyLang;
    applyLang=function(l){
      var r=prevLangG98.apply(this,arguments);
      try{gSig="";ensureGuide98();renderGuide98(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
