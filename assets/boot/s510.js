
"use strict";
/* =====================================================================
   Exp 97 ONLY (Lab System V2, optics expansion): Orbi
   procedure guidance inside the Fresnel biprism workspace,
   mirroring the Exp 92 and 94 guides. It reads the bench
   state (stage, state (counted distances, screen station, lens stage, last rejected
   record and its gate cause) and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   source separation or true value is read for display.
   Only experiment 97 is affected; every other bench keeps
   its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej97=null,rejSeq97=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess97(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===97&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess97();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap97(){
  var s=sess97();if(!s)return null;
  var b=s.bench;
  if(typeof biprExtract!=="function"||typeof bipr2Smp!=="function")return null;
  var sm=bipr2Smp(b),ex=biprExtract(sm.runs,sm.lensRuns,LAB_BIPR.SAMPLES[sm.ix0]);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,on:!!b.power,L:sm.L,lensIn:!!sm.lensIn,lensX:sm.lensX,
    nextL:(typeof biprNextL==="function")?biprNextL(sm):600,
    runsN:sm.runs.length+sm.lensRuns.length,counted:ex.gates.distinct,hasLong:ex.gates.hasLong,
    hasD1:ex.gates.hasD1,hasD2:ex.gates.hasD2,
    doneN:b.samples.filter(function(s2){return biprExtract(s2.runs,s2.lensRuns,LAB_BIPR.SAMPLES[s2.ix0]).ok;}).length};
}
function gateName97(k){
  if(k==="offringe")return G("بوابة الهدبة المضيئة (علامة لم تقف على قلب هدبة مضيئة، فالمسافة بين العلامتين ليست عرض عشر هدب)","the bright-fringe gate (a marker did not stand on the heart of a bright fringe, so the distance between the markers is not the width of ten fringes)");
  if(k==="count")return G("بوابة عدّ الهدب (بين العلامتين تسع هدب أو إحدى عشرة لا عشر، فالقسمة على عشرة تعطي عرض هدبة خاطئًا)","the fringe-count gate (nine or eleven fringes stand between the markers, not ten, so dividing by ten gives a wrong fringe width)");
  if(k==="blur")return G("بوابة حدة العدسة (العدسة ليست عند موضع حاد فصورتا الشق ضبابيتان وتباعدهما ليس التباعد الحقيقي)","the lens-sharpness gate (the lens does not stand at a sharp position, so the two slit images are blurred and their separation is not the true separation)");
  if(k==="offimage")return G("بوابة صورة الشق (علامة لم تقف على قلب صورة شق، فالمسافة بين العلامتين ليست تباعد الصورتين)","the slit-image gate (a marker did not stand on the heart of a slit image, so the distance between the markers is not the image separation)");
  if(k==="repeat")return G("بوابة التكرار (هذه المسافة أو موضع العدسة الحاد محسوب في جدولك من قبل، وتكراره لا يضيف جديدًا)","the repeat gate (this distance or sharp lens position is already counted in your table, and repeating it adds nothing new)");
  if(k==="swap")return G("بوابة تقاطع العلامتين (علامة لم تقف على جانبها من المركز، فلا عرض بين العلامتين)","the crossed-markers gate (a marker did not stand on its own side of the centre, so there is no width between the markers)");
  if(k==="nopattern")return G("بوابة غياب الهدب (المصباح مطفأ، فلا هدب على وجه الشاشة والتسجيل مرفوض)","the no-fringes gate (the lamp is off, so there are no fringes on the screen face and recording is refused)");
  if(k==="screenL")return G("بوابة مسافة مرحلة العدسة (الشاشة ليست عند L تساوي 1000 mm، فموضعا الحدة وتباعدا الصورتين لا يخصان هذه المسافة)","the lens-stage distance gate (the screen does not stand at L equals 1000 mm, so the sharp positions and image separations do not belong to this distance)");
  return G("بوابة امتلاء جدول المنشور (بلغ المنشور حده الأقصى من القياسات)","the biprism table limit gate (the biprism has reached its maximum number of rows)");
}
function gateRemedy97(k){
  if(k==="offringe"||k==="count")return G("العلاج إجرائي: اسحب كل علامة بيدك ببطء حتى تستقر على ألمع قلب في هدبة مضيئة، وعدّ الهدب المضيئة بين العلامتين عدًّا صريحًا حتى تكون عشرًا بالضبط، ثم سجّل.","The remedy is procedural: drag each marker by hand slowly until it rests on the brightest heart of a bright fringe, count the bright fringes between the markers explicitly until they are exactly ten, then record.");
  if(k==="blur"||k==="offimage")return G("العلاج إجرائي: اسحب عربة العدسة بيدك ببطء على السكة حتى تحتد صورتا الشق أقصى حدة، فموضعان حادان فقط على السكة، ثم ضع العلامتين على قلبي الصورتين وسجّل.","The remedy is procedural: drag the lens carriage by hand slowly along the rail until the two slit images are at their sharpest, for only two sharp positions stand on the rail, then stand the markers on the hearts of the images and record.");
  if(k==="screenL")return G("العلاج إجرائي: اسحب عربة الشاشة إلى محطة L تساوي 1000 mm على السكة أو اخترها من القائمة الجانبية، ثم اسحب عربة العدسة حتى تحتد صورتا الشق وسجّل.","The remedy is procedural: drag the screen carriage to the L equals 1000 mm station on the rail or choose it in the side menu, then drag the lens carriage until the two slit images sharpen and record.");
  if(k==="repeat")return G("العلاج إجرائي: اسحب الشاشة إلى مسافة أخرى لم تُحسب بعد وقِس عرض عشر هدب عندها، أو حرّك العدسة إلى موضعها الحاد الآخر وقِس التباعد الثاني، حتى أربع مسافات محسوبة منها الأطول وتباعدا الصورتين.","The remedy is procedural: drag the screen to another distance not counted yet and measure the width of ten fringes there, or move the lens to its other sharp position and measure the second separation, to four counted distances including the longest and both image separations.");
  if(k==="swap")return G("العلاج إجرائي: العلامة اليسرى على يسار المركز على قلب هدبة مضيئة أو صورة شق، واليمنى على يمينه على مثلها، فالعرض هو اليمنى ناقص اليسرى، ثم سجّل من جديد.","The remedy is procedural: the left marker left of the centre on the heart of a bright fringe or a slit image, and the right marker right of it on the like, so the width is the right minus the left, then record afresh.");
  if(k==="nopattern")return G("العلاج إجرائي: شغّل طاقة مصباح الصوديوم من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح حتى تظهر هدب التداخل على وجه الشاشة، ثم ضع العلامتين عبر عشر هدب وسجّل.","The remedy is procedural: switch the sodium lamp power on at the bench switches in the side menu or at the lamp switch until the interference fringes stand on the screen face, then stand the markers across ten fringes and record.");
  return G("العلاج إجرائي: افتح جدول المنشور من شريط الأدوات واحذف قياسًا لا تحتاجه، أو امسح قياسات المنشور وابدأ من جديد، ثم سجّل.","The remedy is procedural: open the biprism table from the tools rail and delete a row you do not need, or clear the rows of the biprism and start afresh, then record.");
}
function steps97(sn){
  var ex=sn.ex,sm=sn.sm;
  var names=(typeof LANG!=="undefined"&&LANG==="en")?["Biprism A","Biprism B","Biprism C"]:["منشور أ","منشور ب","منشور ج"];
  var steps=[];
  steps.push({id:"overview",txt:G(
    "المنشور قيد القياس: "+names[sn.ix]+" بطول موجي معلن على لوحة المصباح 589 nm، المنشور "+(sn.ix+1)+" من 3، ولكل منشور قياساته ومواضع شاشته وعدسته وعلاماته واستخراجه محفوظة كما تركتها، وتباعد مصدريه الافتراضيين مخفي حتى الاستخراج، وإكمال أي منشور واحد يكفي.",
    "The biprism in use: "+names[sn.ix]+" of stated wavelength 589 nm on the lamp plate, biprism "+(sn.ix+1)+" of 3, and every biprism keeps its own preserved rows, screen, lens and marker positions and extraction exactly as you left them, with its virtual source separation hidden until the extraction, and completing any one biprism is enough.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قياسات المنشور "+(sn.ix+1)+" المسجلة "+sn.runsN+"، منها مسافات محسوبة "+sn.counted+". ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the recorded rows of biprism "+(sn.ix+1)+" are "+sn.runsN+", of which "+sn.counted+" are counted distances. To redo it, leave the lab and enter the experiment afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل: طاقة مصباح الصوديوم مطفأة الآن، فلا هدب على وجه الشاشة والتسجيل مرفوض. شغّلها من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد حتى تظهر هدب التداخل، ثم اسحب العلامتين عبر عشر هدب مضيئة وسجّل.",
      "The switching-on step: the sodium lamp power is off now, so there are no fringes on the screen face and recording is refused. Switch it on at the bench switches in the side menu or at the lamp switch in the scene until the interference fringes stand, then drag the markers across ten bright fringes and record.")});
  }else if(ex.ok){
    steps.push({id:"stage",txt:G(
      "بيانات هذا المنشور مكتملة: عندك "+sn.counted+" مسافات محسوبة منها الأطول وتباعدا صورتي الشق محسوبان من قياساتك واستخراجه مفتوح في لوحة الرسم والاستخراج. مسافة محسوبة أخرى تقوّي الميل، أو افتح اللوحة واقرأ خطوات الميل والوسط الهندسي والتعويض حتى الطول الموجي بالنانومتر ثم اضغط زر الإنهاء.",
      "The data of this biprism is complete: you hold "+sn.counted+" counted distances including the longest and both slit image separations counted from your measurements and its extraction is open in the graph and extraction panel. Another counted distance strengthens the slope, or open the panel and read the slope, geometric mean and substitution steps to the wavelength in nanometres, then press the finish button.")});
  }else if(sn.lensIn){
    steps.push({id:"stage",txt:G(
      "خطوة مرحلة العدسة: عدسة الإزاحة مدخلة عند x تساوي "+sn.lensX+" mm من الشق والشاشة عند L تساوي "+sn.L+" mm، وتباعد الصورتين الأول d1 "+(sn.hasD1?"محسوب":"لم يُحسب بعد")+" والثاني d2 "+(sn.hasD2?"محسوب":"لم يُحسب بعد")+". مرحلة العدسة تحتاج الشاشة عند L تساوي 1000 mm، واسحب عربة العدسة بيدك ببطء حتى تحتد صورتا الشق أقصى حدة عند موضعها الحاد، وضع العلامتين على قلبي الصورتين واقرأ المسطرة المكبرة لأقرب 0.01 mm وسجّل، ثم الموضع الحاد الثاني.",
      "The lens-stage step: the displacement lens is inserted at x equals "+sn.lensX+" mm from the slit and the screen stands at L equals "+sn.L+" mm, and the first image separation d1 is "+(sn.hasD1?"counted":"not counted yet")+" and the second d2 is "+(sn.hasD2?"counted":"not counted yet")+". The lens stage needs the screen at L equals 1000 mm, and you drag the lens carriage by hand slowly until the two slit images are at their sharpest at a sharp position, stand the markers on the hearts of the images, read the magnified ruler to the nearest 0.01 mm and record, then the second sharp position.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة القياس: الشاشة عند L تساوي "+sn.L+" mm والمسافة التالية المقترحة L تساوي "+sn.nextL+" mm. اسحب عربة الشاشة إلى محطتها على السكة أو اخترها من القائمة الجانبية، ثم اسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشر هدب بالضبط وعدّها صراحة، واقرأ المسطرة المكبرة لأقرب 0.05 mm وسجّل. وبعد أربع مسافات محسوبة منها الأطول L تساوي 1100 mm أدخل عدسة الإزاحة من القائمة الجانبية لمرحلة العدسة.",
      "The measuring step: the screen stands at L equals "+sn.L+" mm and the next distance suggested is L equals "+sn.nextL+" mm. Drag the screen carriage to its station on the rail or choose it in the side menu, then drag the two measuring markers by hand until each stands on the heart of a bright fringe with exactly ten fringes between them, counting them explicitly, read the magnified ruler to the nearest 0.05 mm, and record. After four counted distances including the longest, L equals 1100 mm, insert the displacement lens from the side menu for the lens stage.")});
  }
  if(lastRej97){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذا المنشور لم تُحسَب في الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName97(lastRej97.gate)+". "+gateRemedy97(lastRej97.gate),
      "The last record press in this biprism did not count in the extraction, and the reason is the gate's own: "+gateName97(lastRej97.gate)+". "+gateRemedy97(lastRej97.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم المنشور "+(sn.ix+1)+": قياسات مسجلة "+sn.runsN+"، منها مسافات محسوبة "+sn.counted+" من 4"+(sn.hasLong?" والأطول محسوبة":" والأطول L تساوي 1100 mm لم تُحسب بعد")+"، وتباعد الصورتين الأول d1 "+(sn.hasD1?"محسوب":"لم يُحسب بعد")+" والثاني d2 "+(sn.hasD2?"محسوب":"لم يُحسب بعد")+"، وعينات مكتملة "+sn.doneN+" من 3 ويكفي أي واحدة.",
    "Progress of biprism "+(sn.ix+1)+": recorded rows "+sn.runsN+", of which "+sn.counted+" are counted distances of the 4"+(sn.hasLong?" with the longest counted":" with the longest, L equals 1100 mm, not counted yet")+", the first image separation d1 is "+(sn.hasD1?"counted":"not counted yet")+" and the second d2 is "+(sn.hasD2?"counted":"not counted yet")+", and completed samples are "+sn.doneN+" of 3, any one being enough.")});
  if(sn.runsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runsN+" من قياسات هذا المنشور في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل قياس بمسافته وموضعي علامتيه وعرض عشر هدبه وعرض هدبته وحالته، وقياسات العدسة بمواضعها وتباعداتها، فسبب أي استبعاد مكتوب بجانبه باسمه، وقياس لا تريده احذفه بزر الحذف بجانبه.",
      "You have "+sn.runsN+" of the rows of this biprism in the table: open the Table panel from the tools rail and review every row with its distance, its two marker positions, its width of ten fringes, its fringe width and its status, and the lens rows with their positions and separations, for the cause of any exclusion is written beside it by name, and delete a row you do not want with the delete button beside it.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات المنشور قيد القياس: كل مسافة بموضعي العلامتين وعرض عشر هدبها وعرض هدبتها وحالتها، وقياسات العدسة بمواضعها وتباعداتها، وسبب أي استبعاد مكتوب بجانبه باسمه.",
      "The Table panel in the tools rail gathers the rows of the biprism in use: each distance with its two marker positions, its width of ten fringes, its fringe width and its status, and the lens rows with their positions and separations, the cause of any exclusion written beside it by name.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذا المنشور مفتوح من قياساتك: افتح لوحة «الرسم» واقرأ نقاط عرض الهدبة β ضد المسافة L من مسافاتك المحسوبة، وخطوات الميل والوسط الهندسي لتباعد المصدرين والتعويض حتى الطول الموجي بالنانومتر ونسبة خطئه عن المعلن 589 nm، كلها بأرقامك أنت.",
    "The extraction of this biprism is open from your rows: open the Graph panel and read the points of the fringe width beta against the distance L from your counted distances, and the slope, geometric-mean source separation and substitution steps to the wavelength in nanometres and its percentage error against the stated 589 nm, all from your own numbers.")
    :G(
    "استخراج هذا المنشور مقفول حتى تكتمل أربع مسافات محسوبة منها الأطول L تساوي 1100 mm وتباعدا صورتي الشق d1 وd2 به، وعندما يفتح يُحسب من قياساتك أنت داخل لوحة الرسم والاستخراج: رسم β ضد L وميله λ على d، وd بالوسط الهندسي، والطول الموجي بالميل في d.",
    "The extraction of this biprism is locked until four counted distances including the longest, L equals 1100 mm, and both slit image separations d1 and d2 with it are complete, and when it opens it is computed from your own rows inside the graph and extraction panel: the graph of beta against L with slope lambda over d, d by the geometric mean, and the wavelength as the slope times d.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذا المنشور مكتمل: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو المنشور المركّب وقت الضغط، فبدّل من قائمة العينات في الدوك لو أردت اعتماد منشور آخر مكتمل.",
    "This biprism is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the biprism fitted when you press it, so switch from the dock sample popover if you want another completed biprism adopted.")
    :G(
    "زر الإنهاء يظهر داخل استخراج المنشور حين تكتمل مسافاته الأربع المحسوبة منها الأطول وتباعدا صورتيه، فركّب المنشور المكتمل الذي تريد اعتماد نتيجته من قائمة العينات في الدوك قبل الضغط.",
    "The finish button appears inside the extraction of a biprism when its four counted distances including the longest and both its image separations are complete, so fit the completed biprism whose result you want adopted from the dock sample popover before pressing.")});
  return steps;
}
function activeId97(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej97)return "reject";
  return "stage";
}
function sig97(sn){
  return [sn.ix,sn.power?1:0,sn.L,sn.lensIn?1:0,sn.lensX,sn.runsN,sn.counted,sn.hasLong?1:0,sn.hasD1?1:0,sn.hasD2?1:0,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq97].join("|");
}
function scheduleGuide97(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide97(false);});
}
function renderGuide97(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap97();if(!sn)return;
  var sg=sig97(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps97(sn),act=activeId97(sn),actIx=0;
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
  var rb=document.getElementById("fs97OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide97(dir){
  var sn=snap97();if(!sn)return;
  var steps=steps97(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide97(true);
}
function openGuide97(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide97(true);
}
function closeGuide97(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide97(true);
}
function toggleGuide97(){
  if(!gEls)return;
  if(gOpen)closeGuide97("rail");else openGuide97();
}
function openPanel97(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:990,button:0}));}catch(e){}
  });
}
function buildStrip97(centre,shell){
  var strip=document.createElement("div");strip.className="fs97g-strip";strip.id="fs97Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs97g-img";
  var main=document.createElement("div");main.className="fs97g-main";
  var head=document.createElement("div");head.className="fs97g-head";
  var title=document.createElement("b");title.className="fs97g-title";
  var count=document.createElement("span");count.className="fs97g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs97g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs97g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs97g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs97g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs97g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs97g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs97g-btn fs97g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs97g-scrim";
  scrim.addEventListener("click",function(){closeGuide97("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide97(-1);});
  next.addEventListener("click",function(){navGuide97(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide97(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel97();});
  close.addEventListener("click",function(){closeGuide97("button");});
}
function ensureGuide97(){
  var shell=document.querySelector("#expStage .fs97-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs97OrbiBtn");
  if(rb&&!rb.getAttribute("data-g97")){
    rb.setAttribute("data-g97","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide97();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs97-centre");
  if(centre&&!centre.querySelector("#fs97Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip97(centre,shell);
    renderGuide97(true);
  }
  var stEl=document.getElementById("biprState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide97();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted biprism's
   recorded state before and after a press of the bench's own
   record button. A press that added a counted row landed; a press
   that added an excluded row was refused by the gate named on the
   row itself (off a bright fringe, a miscount, blurred
   images, crossed markers, or a repeat); a press that
   added nothing was refused before recording (no fringes
   on the screen face, the lens stage screen distance, or
   the biprism table is full). Row counts,
   causes and switch booleans only: no source
   separation or hidden value is read for
   display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#biprRec"))return;
  var sn0=snap97();if(!sn0)return;
  var preN=sn0.runsN,preOn=sn0.on,preLens=sn0.lensIn,preL=sn0.L;
  setTimeout(function(){
    var sn1=snap97();if(!sn1)return;
    if(sn1.runsN>preN){
      var last=preLens?sn1.sm.lensRuns[sn1.sm.lensRuns.length-1]:sn1.sm.runs[sn1.sm.runs.length-1];
      if(last&&last.counted){
        if(lastRej97){lastRej97=null;rejSeq97++;}
      }else if(last&&last.cause){
        lastRej97={gate:last.cause,t:Date.now()};
        rejSeq97++;
      }
    }
    else if(!sn1.finished){
      lastRej97={gate:!preOn?"nopattern":(preLens&&preL!==1000)?"screenL":"full",t:Date.now()};
      rejSeq97++;
    }
    else if(lastRej97){lastRej97=null;rejSeq97++;}
    scheduleGuide97();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide97();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide97();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide97("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#biprRec"))scheduleGuide97();
});
try{ensureGuide97();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG97=applyLang;
    applyLang=function(l){
      var r=prevLangG97.apply(this,arguments);
      try{gSig="";ensureGuide97();renderGuide97(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
