
"use strict";
/* =====================================================================
   Exp 18 ONLY (Lab System V2, twenty-fifth conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which field configuration is fitted, where the
   probe stands and whether it is in contact, which target is
   being traced and how many points each trace holds, how many
   traces are complete on the fitted configuration, whether the
   field extraction has been computed, and the gate name of the
   last record or compute press the bench refused (predicted
   from the bench state at the press itself, by the module's
   own gate mirror for the record press and by the cursor
   separation for the compute press, and confirmed by the
   recorded points and the extraction not changing). Nothing
   here writes to the bench: opening, navigating and closing
   the strip only read state, so the bench snapshot is
   untouched by the strip (the only writes are the guidance
   usage events appended to session.guideLog, beside the bench
   state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its geometries and supply voltages openly, so the strip may
   repeat those, the voltmeter display's standing reading and
   the learner's own recorded points and computed extraction;
   it never computes the accepted field of a configuration,
   never states the true potential of a point the learner has
   not read on the display, and never says how close a
   computed extraction is to any target. The free-ask button
   opens the existing Orbi panel (the same shared conversation,
   whose bench-context answers read this same bench through
   the platform's live harvest), and guidance usage is logged
   on the session like other lab events. Only experiment 18 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej18=null,rejSeq18=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess18(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===18&&s.bench&&s.bench.cfgs)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess18();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf18(b){
  try{
    if(window.ORB_LAB_18&&typeof window.ORB_LAB_18.extract==="function")return window.ORB_LAB_18.extract(b);
  }catch(e){}
  return {ok:false,cfgs:[],fitted:null};
}
function calcOf18(b){
  try{
    if(window.ORB_LAB_18&&typeof window.ORB_LAB_18.calc==="function")return window.ORB_LAB_18.calc(b);
  }catch(e){}
  return null;
}
function gateOf18(s){
  try{
    if(window.ORB_LAB_18&&typeof window.ORB_LAB_18.gateKey==="function")return window.ORB_LAB_18.gateKey(s);
  }catch(e){}
  return null;
}
function ptsSig18(s){
  var ex=exOf18(s.bench);
  return ex.cfgs.map(function(p){return p.points+":"+(p.eRes?1:0);}).join(",");
}
function snap18(){
  var s=sess18();if(!s)return null;
  var c=calcOf18(s.bench);if(!c)return null;
  var ex=exOf18(s.bench);
  var fit=ex.fitted||{done:0,points:0,eRes:null};
  var tgt=c.targets.find(function(o){return o.t===c.target;})||null;
  return {s:s,c:c,ex:ex,fit:fit,tgt:tgt,finished:!!s.finished,
    doneCfgs:ex.cfgs.filter(function(p){return p.eRes;}).length};
}
function gateName18(k){
  if(k==="lifted")return G("بوابة التلامس (التسجيل مرفوض لأن المجس مرفوع عن الورقة: لا قراءة على شاشة الفولتميتر والمجس مرفوع، فلا نقطة تُسجَّل من غير تلامس فعلي بين طرف المجس والورقة)","the contact gate (recording is refused because the probe is lifted off the sheet: there is no reading on the voltmeter display while the probe is lifted, so no point is recorded without real contact between the probe tip and the sheet)");
  if(k==="notarget")return G("بوابة اختيار الهدف (التسجيل مرفوض لأنك لم تختر جهدًا مستهدفًا من الشرائح: النقطة تدخل أثر الهدف المختار وحده، فلا تسجيل بلا هدف)","the target choice gate (recording is refused because you have not chosen a target potential from the chips: a point enters the trace of the chosen target alone, so there is no recording without a target)");
  if(k==="mismatch")return G("بوابة مطابقة الهدف (التسجيل مرفوض لأن الجهد المعروض على شاشة الفولتميتر عند هذه النقطة لا يساوي الجهد المستهدف الذي تتعقبه: النقطة لا تدخل إلا أثر جهدها هي، وإلا اختلطت خطوط تساوي الجهد ببعضها)","the target match gate (recording is refused because the potential shown on the voltmeter display at this point does not equal the target potential you are tracing: a point enters only the trace of its own potential, otherwise the equipotential lines would mix into one another)");
  if(k==="duplicate")return G("بوابة عدم التكرار (التسجيل مرفوض لأن هذه النقطة مسجلة في هذا الأثر من قبل: النقطة الواحدة لا تُحسب مرتين في الأثر نفسه)","the no-duplicate gate (recording is refused because this point is already recorded in this trace: one point is not counted twice in the same trace)");
  if(k==="cursors")return G("بوابة موضع المؤشرين (الحساب مرفوض لأن المؤشرين واقفان عند الموضع نفسه فالمسافة بينهما صفر: شدة المجال فرق جهد على مسافة حقيقية بين أثرين، ولا مسافة بلا موضعين مختلفين)","the cursor position gate (the computation is refused because the two cursors stand at the same position, so their separation is zero: the field strength is a potential difference over a real distance between two traces, and there is no distance without two different positions)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy18(k){
  if(k==="lifted")return G("العلاج إجرائي: اضغط مقبض المجس في المشهد لينزل طرفه على الورقة عند النقطة المختارة، واقرأ الشاشة، ثم حاول التسجيل من جديد.","The remedy is procedural: tap the probe handle in the scene so its tip presses onto the sheet at the selected point, read the display, then try recording again.");
  if(k==="notarget")return G("العلاج إجرائي: اختر جهدًا مستهدفًا من الشرائح أسفل المشهد أولًا، ثم جسّ النقاط وسجّل من جديد.","The remedy is procedural: choose a target potential from the chips below the scene first, then probe the points and record again.");
  if(k==="mismatch")return G("العلاج إجرائي: المنصة أخبرتك في تلميحها بجهد هذه النقطة الحقيقي كما عرضته الشاشة؛ ارفع المجس وحرّكه إلى نقطة أخرى وواصل الجسّ حتى يعرض الفولتميتر هدفك تمامًا، ثم سجّل.","The remedy is procedural: the bench has told you in its hint the true potential of this point as the display showed it; lift the probe, move it to another point and keep probing until the voltmeter displays your target exactly, then record.");
  if(k==="duplicate")return G("العلاج إجرائي: اختر نقطة أخرى على الخط نفسه لم تسجلها بعد: الأثر يكتمل بثلاث نقاط مختلفة.","The remedy is procedural: choose another point on the same line that you have not recorded yet: a trace is completed by three different points.");
  if(k==="cursors")return G("العلاج إجرائي: اسحب المؤشر الأخضر المزرقّ حتى يقف عند موضع نقطة الأثر الأول على المحور المركزي كما تعلّمه العلامة فوق المقياس، والكهرماني عند موضع نقطة الأثر الثاني، ثم اضغط حساب شدة المجال من جديد.","The remedy is procedural: drag the teal cursor until it stands at the position of the first trace's central axis point, as its marker above the scale shows it, and the amber cursor at the second trace's, then press Compute the field strength again.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
var GEOMG={points:["قطبين نقطيين","point electrodes"],plates:["لوحين متوازيين","parallel plates"]};
function steps18(sn){
  var steps=[];
  var c=sn.c,fit=sn.fit;
  steps.push({id:"overview",txt:G(
    "هذه منصة خطوط تساوي الجهد: ورقة موصلة عليها شبكة سنتيمترية تحمل إعداد مجال من ثلاثة على الصينية أعلى المشهد: قطبين نقطيين أو لوحين متوازيين بجهد مصدر معلن. المجس له حالة تلامس: يتحرك وهو مرفوع فقط، وينزل طرفه على الورقة بضغطة على مقبضه فيعرض الفولتميتر الرقمي جهد النقطة بدقة 0.1 فولت. تتعقب كل جهد مستهدف نقطة بعد نقطة: لا تدخل النقطة أثره إلا إذا طابق المعروض الهدف تمامًا، ويكتمل الأثر بثلاث نقاط. وبأثرين مكتملين على إعداد واحد تقف بمؤشرين على مقياس السنتيمتر عند نقطتي الأثرين على المحور المركزي وتحسب المنصة شدة المجال من فرق جهدك ومسافتك.",
    "This is the equipotential lines bench: a conductive sheet with a centimetre grid carrying one of three field configurations from the tray at the top of the scene: point electrodes or parallel plates with a stated supply voltage. The probe has a contact state: it moves only while lifted, and tapping its handle presses its tip onto the sheet so the digital voltmeter displays the point's potential at 0.1 V resolution. You trace each target potential point by point: a point enters its trace only when the displayed value equals the target exactly, and a trace is complete with three points. With two completed traces on one configuration you stand two cursors on the centimetre scale at the traces' central axis points, and the bench computes the field strength from your potential difference and your separation.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: أكملت الاستخراج على "+sn.doneCfgs+" من الإعدادات كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: you completed the extraction on "+sn.doneCfgs+" configurations, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(fit.eRes){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء على هذا الإعداد: شدة مجالك محسوبة من فرق جهدك ومسافة مؤشريك، ولوحة الاستخراج تعرضها مع المجال المركزي المقبول لإعدادك ونسبة خطئك. افتح لوحة «استخراج المجال» واقرأ نتيجتك ثم اضغط زر الإنهاء. وإن أردت مزيدًا من التدريب ركّب إعدادًا آخر من الصينية وكرر العمل عليه.",
      "The finishing step on this configuration: your field strength is computed from your potential difference and your cursor separation, and the extraction panel shows it with the accepted central field of your configuration and your percentage error. Open the Field extraction panel, read your result, then press the finish button. For more practice, fit another configuration from the tray and repeat the work on it.")});
  }else if(fit.done>=2){
    steps.push({id:"stage",txt:G(
      "خطوة استخراج المجال: عندك "+fit.done+" آثار مكتملة على الإعداد المركب "+(c.ix+1)+". افتح قسم الاستخراج أسفل بياناتك (أو لوحة «استخراج المجال»)، واختر أثرين متجاورين مكتملين، واسحب المؤشر الأخضر المزرقّ حتى يقف عند موضع نقطة الأثر الأول على المحور المركزي والمؤشر الكهرماني عند موضع نقطة الأثر الثاني كما تعلّمهما العلامتان فوق المقياس، ثم اضغط «حساب شدة المجال».",
      "The field extraction step: you have "+fit.done+" completed traces on the fitted configuration "+(c.ix+1)+". Open the extraction section below your data (or the Field extraction panel), choose two neighbouring completed traces, and drag the teal cursor until it stands at the position of the first trace's central axis point and the amber cursor at the second trace's, as the markers above the scale show them, then press «Compute the field strength».")});
  }else if(c.target==null){
    steps.push({id:"stage",txt:G(
      "خطوة اختيار الهدف: لم تختر جهدًا مستهدفًا بعد على الإعداد المركب "+(c.ix+1)+" ("+G(GEOMG[c.geom][0],GEOMG[c.geom][1])+"، مصدره المعلن "+(c.geom==="plates"?c.Vs:10)+" فولت). اختر أول جهد مستهدف من الشرائح أسفل المشهد لبدء تعقّب أثره.",
      "The target choice step: you have not chosen a target potential yet on the fitted configuration "+(c.ix+1)+" ("+G(GEOMG[c.geom][0],GEOMG[c.geom][1])+", its stated supply "+(c.geom==="plates"?c.Vs:10)+" V). Choose the first target potential from the chips below the scene to start tracing it.")});
  }else if(sn.tgt&&sn.tgt.done){
    steps.push({id:"stage",txt:G(
      "خطوة الهدف التالي: أثر هدفك الحالي "+c.target.toFixed(1)+" فولت مكتمل بـ"+sn.tgt.count+" نقاط على الإعداد المركب، وآثارك المكتملة "+fit.done+" من اثنين يحتاجهما الاستخراج. اختر جهدًا مستهدفًا آخر من الشرائح وتعقّبه نقطة بعد نقطة حتى يكتمل أثره هو أيضًا.",
      "The next target step: the trace of your current target "+c.target.toFixed(1)+" V is complete with "+sn.tgt.count+" points on the fitted configuration, and your completed traces are "+fit.done+" of the two the extraction needs. Choose another target potential from the chips and trace it point by point until its trace is complete too.")});
  }else if(!c.contact){
    steps.push({id:"stage",txt:G(
      "خطوة الجسّ: هدفك الحالي "+c.target.toFixed(1)+" فولت وأثره يحمل "+(sn.tgt?sn.tgt.count:0)+" من 3 نقاط على الأقل. المجس مرفوع الآن عند النقطة ("+c.sel.x+"، "+c.sel.y+"): اضغط نقطة شبكة لتحريكه إليها وهو مرفوع، ثم اضغط مقبضه في المشهد لينزل طرفه على الورقة، واقرأ جهد النقطة على شاشة الفولتميتر.",
      "The probing step: your current target is "+c.target.toFixed(1)+" V and its trace holds "+(sn.tgt?sn.tgt.count:0)+" of at least 3 points. The probe is now lifted at point ("+c.sel.x+", "+c.sel.y+"): tap a grid point to move it there while lifted, then tap its handle in the scene to press its tip onto the sheet, and read the point's potential on the voltmeter display.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة القراءة والتسجيل: المجس ملامس للورقة عند النقطة ("+c.sel.x+"، "+c.sel.y+") وشاشة الفولتميتر تعرض جهدها الآن. إن طابق المعروض هدفك "+c.target.toFixed(1)+" فولت اضغط «تسجيل النقطة» فيدخل أثره، وإلا ارفع المجس بضغطة على مقبضه وواصل الجسّ نقطة بعد نقطة: خط تساوي الجهد يمر بالنقاط التي يعرض فيها الفولتميتر هدفك تمامًا وحده.",
      "The reading and recording step: the probe is in contact with the sheet at point ("+c.sel.x+", "+c.sel.y+") and the voltmeter display now shows its potential. If the displayed value matches your target "+c.target.toFixed(1)+" V, press «Record point» and it enters its trace; otherwise lift the probe with a tap on its handle and keep probing point by point: the equipotential line runs through exactly the points at which the voltmeter displays your target.")});
  }
  if(lastRej18){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName18(lastRej18.gate)+". "+gateRemedy18(lastRej18.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName18(lastRej18.gate)+". "+gateRemedy18(lastRej18.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: على الإعداد المركب "+(c.ix+1)+" سجلت "+fit.points+" نقطة وآثارك المكتملة "+fit.done+" (المطلوب أثران مكتملان على إعداد واحد)، والاستخراج على هذا الإعداد "+(fit.eRes?"محسوب من فرق جهدك ومسافة مؤشريك":"غير محسوب بعد")+"، وإعدادات أكملت استخراجها "+sn.doneCfgs+" من 3، وإكمال أي إعداد واحد يحقق هدف التجربة.",
    "Your progress: on the fitted configuration "+(c.ix+1)+" you have recorded "+fit.points+" points and your completed traces are "+fit.done+" (two completed traces on one configuration are needed), the extraction on this configuration is "+(fit.eRes?"computed from your potential difference and your cursor separation":"not computed yet")+", and the configurations whose extraction you have completed are "+sn.doneCfgs+" of 3, and completing any one configuration achieves the goal of the experiment.")});
  if(fit.points){
    steps.push({id:"table",txt:G(
      "عندك "+fit.points+" نقطة مسجلة على الإعداد المركب: افتح لوحة «الجدول» من شريط الأدوات وراجع كل أثر بنقاطه وحالته (مكتمل أو يحتاج 3 نقاط). تذكّر أن البيانات المعروضة تخص الإعداد المركب الآن وحده: بدّل الإعداد من الصينية أعلى المشهد لعرض بيانات إعداد آخر، فلكل إعداد آثاره المحفوظة.",
      "You have "+fit.points+" recorded points on the fitted configuration: open the Table panel from the tools rail and review every trace with its points and its status (complete, or needs 3 points). Remember that the data shown belongs to the fitted configuration alone: fit another configuration from the tray at the top of the scene to see its data, for each configuration keeps its own traces.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع آثار الإعداد المركب: كل صف فيه جهد هدفه ونقاطه التي سجلتها بنفسك على الشاشة وحالته. لا يوجد ما تكتبه بيدك: قراءة الشاشة عند التلامس هي القياس نفسه.",
      "The Table panel in the tools rail gathers the traces of the fitted configuration: every row carries its target potential, the points you recorded yourself on the display, and its status. There is nothing to type: reading the display at contact is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:fit.eRes?G(
    "استخراجك محسوب على هذا الإعداد: افتح لوحة «استخراج المجال» واقرأه بأرقامك: فرق الجهد بين أثريك، والمسافة بين موضعي مؤشريك كما وقفت عندهما، وشدة مجالك E من قسمتهما، والمجال المركزي المقبول لإعدادك، ونسبة خطئك.",
    "Your extraction is computed on this configuration: open the Field extraction panel and read it with your numbers: the potential difference between your two traces, the separation between the positions of your two cursors as you stood them, your field strength E from their quotient, the accepted central field of your configuration, and your percentage error.")
    :G(
    "لوحة استخراج المجال مقفلة على هذا الإعداد حتى يكتمل أثران (3 نقاط لكل أثر) ثم تختار أثرين متجاورين وتقف بالمؤشرين عند نقطتيهما على المحور المركزي وتضغط حساب شدة المجال: قسمة فرق جهد بلا مسافة حقيقية بين موضعين مختلفين لا تعطي مجالًا، ولهذا يرفض الحساب وقوف المؤشرين عند موضع واحد.",
    "The field extraction panel is locked on this configuration until two traces are complete (3 points each); then you choose two neighbouring traces, stand the cursors at their axis points and press Compute the field strength: dividing a potential difference by no real distance between two different positions gives no field, which is why the computation refuses the two cursors standing at one position.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :fit.eRes?G(
    "بياناتك مكتملة على هذا الإعداد: افتح لوحة «استخراج المجال» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فخريطتك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete on this configuration: open the Field extraction panel and press the Finish the experiment and save my result button in it, for your map, your extraction and your score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الاستخراج حين تحسب شدة المجال على إعداد واحد على الأقل، فأكمل ما تبقى واضغطه من لوحة الاستخراج.",
    "The finish button appears inside the extraction panel when the field strength is computed on at least one configuration, so complete what remains and press it from the extraction panel.")});
  return steps;
}
function activeId18(sn){
  if(sn.finished)return "finish";
  if(sn.fit.eRes)return "finish";
  if(lastRej18)return "reject";
  return "stage";
}
function sig18(sn){
  return [sn.c.ix,sn.c.contact?1:0,sn.c.sel.x,sn.c.sel.y,sn.c.target,
    sn.c.targets.map(function(o){return o.count;}).join(","),
    sn.fit.done,sn.fit.points,sn.fit.eRes?1:0,sn.doneCfgs,
    sn.finished?1:0,rejSeq18,sn.c.eA,sn.c.eB,sn.c.dx].join("|");
}
function scheduleGuide18(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide18(false);});
}
function renderGuide18(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap18();if(!sn)return;
  var sg=sig18(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps18(sn),act=activeId18(sn),actIx=0;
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
  var rb=document.getElementById("fs18OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide18(dir){
  var sn=snap18();if(!sn)return;
  var steps=steps18(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide18(true);
}
function openGuide18(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide18(true);
}
function closeGuide18(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide18(true);
}
function toggleGuide18(){
  if(!gEls)return;
  if(gOpen)closeGuide18("rail");else openGuide18();
}
function openPanel18(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:926,button:0}));}catch(e){}
  });
}
function buildStrip18(centre,shell){
  var strip=document.createElement("div");strip.className="fs18g-strip";strip.id="fs18Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs18g-img";
  var main=document.createElement("div");main.className="fs18g-main";
  var head=document.createElement("div");head.className="fs18g-head";
  var title=document.createElement("b");title.className="fs18g-title";
  var count=document.createElement("span");count.className="fs18g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs18g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs18g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs18g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs18g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs18g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs18g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs18g-btn fs18g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs18g-scrim";
  scrim.addEventListener("click",function(){closeGuide18("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide18(-1);});
  next.addEventListener("click",function(){navGuide18(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide18(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel18();});
  close.addEventListener("click",function(){closeGuide18("button");});
}
function ensureGuide18(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[18])return;
  var shell=document.querySelector("#expStage .fs18-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs18OrbiBtn");
  if(rb&&!rb.getAttribute("data-g18")){
    rb.setAttribute("data-g18","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide18();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs18-centre");
  if(centre&&!centre.querySelector("#fs18Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip18(centre,shell);
    renderGuide18(true);
  }
  var stEl=document.getElementById("eq2State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide18();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var isRec=!!t.closest("#eq2Record"),isCalc=!!t.closest("#eqCalc");
  if(!isRec&&!isCalc)return;
  var sn0=snap18();if(!sn0)return;
  var preSig=ptsSig18(sn0.s);
  var predicted=null;
  if(isRec)predicted=sn0.finished?null:gateOf18(sn0.s);
  else predicted=(!sn0.finished&&sn0.fit.done>=2&&sn0.c.dx===0)?"cursors":null;
  setTimeout(function(){
    var sn1=snap18();if(!sn1)return;
    if(ptsSig18(sn1.s)!==preSig){
      if(lastRej18){lastRej18=null;rejSeq18++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej18={gate:predicted,t:Date.now()};rejSeq18++;
    }
    else if(lastRej18){lastRej18=null;rejSeq18++;}
    scheduleGuide18();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide18();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide18();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide18("escape");
});
try{ensureGuide18();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG18=applyLang;
    applyLang=function(l){
      var r=prevLangG18.apply(this,arguments);
      try{gSig="";ensureGuide18();renderGuide18(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
