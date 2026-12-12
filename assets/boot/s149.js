
"use strict";
/* ---------- Exp 90 readings table, graph and extraction ---------- */
function paintMelData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#melPaneT"),pG=stage.querySelector("#melPaneG");
  if(!pT||!pG)return;
  const b=session.bench;
  const ex=melExtract(b.runs);
  const causeTxt=c=>c==="unstable"?T("مستبعد: سُجّلت والنمط خارج الرنين، نمط غير ثابت حلقاته صغيرة منساقة","Excluded: recorded with the pattern off resonance, an unstable pattern whose loops are small and drifting")
    :c==="miscount"?T("مستبعد: عدد الحلقات المدوّن يختلف عن عدد حلقات النمط الفعلي، خطأ في العدّ","Excluded: the recorded loop count differs from the actual loop count of the pattern, a miscount")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات الاستخراج: قراءات محسوبة ","Extraction gates: counted runs ")+AR(g.counted)+T(" عند "," at ")+AR(g.distinct)+T(" من الشدود المختلفة، والمطلوب "," of the different tensions, and ")+AR(g.need)+T(" قراءات عند "," runs at ")+AR(g.need)+T(" شدود مختلفة"," different tensions are required")+(ex.ok?" ✓":"")
    +(g.unstable?T("، ويوجد قراءة مستبعدة لأن نمطها غير ثابت"," , and there is a run excluded because its pattern is unstable"):"")
    +(g.miscount?T("، ويوجد قراءة مستبعدة لخطأ في عدّ حلقاتها"," , and there is a run excluded for a miscount of its loops"):"");
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: هزاز تردده ","The stated bench constants: a vibrator of frequency ")}<b dir="ltr">f = 50 Hz</b>${T(" مكتوب على بطاقته، وعجلة جاذبية "," on its label, a gravitational acceleration of ")}<b dir="ltr">g = 9.81 m/s²</b>${T("، ومسطرة منصة خطوتها "," , a bench ruler of step ")}<b dir="ltr">0.5 cm</b>${T("، وضبط شد دقيق مداه "," , a fine tension adjust of range ")}<b dir="ltr">±0.8%</b>${T(" من الشد، وتسامح ثبات معلن "," of the tension, and a stated steadiness tolerance of ")}<b dir="ltr">0.015</b>${T(" حلقة. كثافة الوتر الطولية مخفية حتى الاستخراج. القراءة المحسوبة هي ما سُجّل والهزاز يعمل والنمط مقفل في حدود التسامح وعدد الحلقات مطابق للنمط الفعلي، والمطلوب 5 قراءات محسوبة عند 5 شدود مختلفة. كل القيم في الجدول من أرقامك أنت."," of a loop. The linear density of the string is hidden until the extraction. A run counts when it was recorded with the vibrator on, the pattern locked within the tolerance and the loop count matching the actual pattern, and 5 counted runs at 5 different tensions are required. Every value in the table comes from your own numbers.")}</p>`;
  if(b.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القراءة","Run")}</th><th>${T("الكتلة M (g)","Mass M (g)")}</th><th>${T("الشد T (N)","Tension T (N)")}</th><th>${T("الحلقات n","Loops n")}</th><th>${T("الطول L (cm)","Length L (cm)")}</th><th>${T("السرعة v (m/s)","Speed v (m/s)")}</th><th>${T("مربع السرعة v²","Speed squared v²")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${b.runs.map((r,i)=>{
      const Tv=r.M/1000*LAB_MEL.G, vv=LAB_MEL.F*2*(r.L/100)/r.n;
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.M}</td><td dir="ltr">${Tv.toFixed(3)}</td><td dir="ltr">${r.n}</td><td dir="ltr">${melFmt1(r.L)}</td><td dir="ltr">${r.counted?melFmt2(vv):"·"}</td><td dir="ltr">${r.counted?melFmt2(vv*vv):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delmel="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قراءات بعد: علّق كتلة من الطقم، وشغّل الهزاز، واسحب البكرة إلى طول من اختيارك، واضبط الشد الدقيق حتى يقفل النمط في حلقات كبيرة ثابتة، وعدّ الحلقات بعينك واقرأ الطول بعينك من المسطرة المكبرة وسجّل، وكرر عند خمس كتل مختلفة.","No runs yet: hang a mass from the set, switch the vibrator on, drag the pulley to a length of your choice, trim the fine tension adjust until the pattern locks into large, steady loops, count the loops with your eye, read the length with your eye from the magnified ruler and record, and repeat at five different masses.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delmel]").forEach(bt=>bt.onclick=()=>{b.runs.splice(+bt.dataset.delmel,1);if(session._melPaint)session._melPaint();else paintMelData(session);});
  /* ----- graph and extraction pane ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("الكثافة الطولية هي مقلوب ميل خط مربع السرعة ضد الشد","The linear density is the reciprocal of the slope of the line of speed squared against tension")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.T,y:p.v2})),{prefix:"melG",aria:T("رسم مربع السرعة ضد الشد من قراءاتك","Graph of the speed squared against the tension from your readings"),xTitle:T("الشد T (N)","Tension T (N)"),yTitle:T("مربع السرعة v² (m²/s²)","Speed squared v² (m²/s²)"),fit:fit,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قراءة محسوبة من قراءاتك أنت: إحداثيها الأفقي شدّها من كتلتها التي اخترتها، وإحداثيها الرأسي مربع سرعتها من تردد الهزاز وطولك وعدد حلقاتك، والخط هو خط القانون المار بالأصل لأن السرعة تصفر مع الشد، وميله هو مقلوب الكثافة الطولية نفسه.","Every point is a counted run from your own readings: its horizontal coordinate is its tension, from the mass you chose, and its vertical coordinate is the square of its speed, from the frequency of the vibrator, your length and your loop count, and the line is the line of the law through the origin, because the speed vanishes with the tension, and its slope is the reciprocal of the linear density itself.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 5 قراءات محسوبة عند 5 شدود مختلفة: قراءاتك المحسوبة الآن ","The extraction opens after 5 counted runs at 5 different tensions: your counted runs now are ")}${AR(g.counted)}${T(" عند "," at ")}${AR(g.distinct)}${T(" من الشدود. أكمل صيد الرنين والهزاز يعمل، قفلًا للنمط بضبط الشد الدقيق وعدًّا صحيحًا للحلقات."," of the tensions. Complete your resonance hunt with the vibrator on, locking the pattern with the fine tension adjust and counting the loops correctly.")}</p>`;
    if(g.unstable){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قراءة مستبعدة، وسبب الاستبعاد محدد ومعلن: سُجّلت والنمط خارج الرنين فهو نمط غير ثابت. خارج الرنين لا يسع الطول المهتز عددًا صحيحًا من أنصاف الأطوال الموجية، فلا تقف حلقات ثابتة أصلًا: الاهتزاز صغير مضطرب وعدّ حلقاته أي عدد كان لا يعطي طولًا موجيًا معرّفًا، وإدخاله في الخط يزيح نقطة كاملة عن قانون v تربيع تساوي T على μ فيفسد الميل. المطلوب بالضبط: لا تسجّل إلا والنمط مقفل في حلقات كبيرة ثابتة حادة المعالم داخل تسامح الثبات المعلن، بضبط الشد الدقيق ببطء حتى يقف النمط، ثم عدّ واقرأ وسجّل.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: it was recorded with the pattern off resonance, so it is an unstable pattern. Off resonance the vibrating length does not hold a whole number of half wavelengths, so no steady loops stand at all: the vibration is small and messy, and counting its loops as any number gives no defined wavelength, and entering it in the line displaces a whole point from the law v squared equals T over mu and corrupts the slope. Exactly what is required: record only with the pattern locked into large, steady, sharply defined loops within the stated steadiness tolerance, trimming the fine tension adjust slowly until the pattern stands, then count, read and record.")}</p>`;
    }
    if(g.miscount){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قراءة مستبعدة، وسبب الاستبعاد محدد ومعلن: خطأ في العدّ، فعدد الحلقات المدوّن يختلف عن عدد حلقات النمط الفعلي عند التسجيل. الطول الموجي يُبنى على العدد نفسه، λ تساوي 2L على n، فعدّ حلقة زائدة أو ناقصة يدخل خطؤه في السرعة كلها ثم في مربعها، فيزيح نقطة القراءة عن خط القانون بمقدار خطأ العدّ مضاعفًا. المطلوب بالضبط: عدّ الحلقات على الوتر المقفل بعينك حلقة حلقة بين العقد الساكنة المرسومة نقاطًا على الوتر، من طرف الهزاز إلى البكرة، ثم اكتب العدد كما عددته بالضبط وسجّل.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: a miscount, for the recorded loop count differs from the actual loop count of the pattern at the recording. The wavelength is built on the count itself, lambda equals 2L over n, so counting one loop too many or too few enters its error into the whole speed and then into its square, displacing the point of the run from the line of the law by the counting error doubled. Exactly what is required: count the loops on the locked string with your eye, loop by loop between the still nodes drawn as dots on the string, from the tip of the vibrator to the pulley, then type the count exactly as you counted it and record.")}</p>`;
    }
    if(b.runs.length)out+=`<button class="btn amber block" id="melRedo2" style="margin-top:10px;min-height:52px">${T("مسح كل القراءات والبدء من جديد","Clear all runs and start afresh")}</button>`;
    pG.innerHTML=out;
    const rb=pG.querySelector("#melRedo2");
    if(rb)rb.onclick=()=>{if(session._melRedo)session._melRedo();};
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": كتلة "," : a mass of ")}${p.M} g${T(" وطول "," and a length of ")}${melFmt1(p.L)} cm${T(" وحلقات "," and ")}${p.n}${T("، فالسرعة "," loops, so the speed is ")}${melFmt2(p.v)} m/s${T(" ومربعها "," and its square is ")}${melFmt2(p.v2)}</span><b dir="ltr">T·v² = ${melFmt2(p.T*p.v2)}, T² = ${(p.T*p.T).toFixed(4)}</b></div>`;
  });
  const errPct=ex.err;
  const score=Math.max(0,Math.min(100,Math.round(100-8*errPct)));
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات الشد عبر نقاطك كلها","The sums of the products and of the squares of the tensions across all your points")}</span><b dir="ltr">Σ(T·v²) = ${melFmt2(ex.sTv)}, Σ(T²) = ${ex.sTT.toFixed(4)}</b></div>
   <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك، وهو مقلوب الكثافة الطولية لأن القانون v تربيع يساوي T على μ","The slope of the line through the origin fitted to your points, which is the reciprocal of the linear density, because the law is v squared equals T over mu")}</span><b dir="ltr">slope = ${melFmt2(ex.sTv)} / ${ex.sTT.toFixed(4)} = ${melFmt2(ex.slope)}</b></div>
   <div class="lab-xrow"><span>${T("فحص مستقل: الميل من نقطتي الشد الأصغر والأكبر وحدهما، وكثافته","An independent cross-check: the slope from the lowest and highest tension points alone, and its density")}</span><b dir="ltr">slope check = ${melFmt2(ex.cross)}, μ check = ${ex.muCross.toFixed(4)} g/m</b></div>
   <div class="lab-xrow"><span>${T("الكثافة الطولية المستخرجة: مقلوب الميل","The extracted linear density: the reciprocal of the slope")}</span><b dir="ltr">μ = 1 / ${melFmt2(ex.slope)} = ${ex.mu.toFixed(4)} g/m</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لكثافة هذا الوتر، ونسبة خطأ كثافتك المستخرجة عنها","The accepted value of the density of this string, and the percentage error of your extracted density against it")}</span><b dir="ltr">μ accepted = 0.60 g/m, error = ${ex.err.toFixed(2)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="melFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#melFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows90=ex.pts.map(p=>[p.M,+p.T.toFixed(3),p.n,p.L,+p.v.toFixed(2),+p.v2.toFixed(2)]);window.LAB_REPORT={n:90,rows:rows90,cols:{M:["الكتلة M (g)","Mass M (g)"],T:["الشد T (N)","Tension T (N)"],n:["الحلقات n","Loops n"],L:["الطول L (cm)","Length L (cm)"],v:["السرعة v (m/s)","Speed v (m/s)"],v2:["مربع السرعة v²","Speed squared v²"]},meta:{runs:ex.gates.counted,slope:+ex.slope.toFixed(2),muCross:+ex.muCross.toFixed(4),muExt:+ex.mu.toFixed(4),muAcc:LAB_MEL.MU_G},graph:{pts:ex.pts.map(p=>[p.T,+p.v2.toFixed(2)])},result:{sym:"μ",value:+ex.mu.toFixed(4),unit:"g/m",accepted:LAB_MEL.MU_G,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست الكثافة الطولية لوتر من موجاته الموقوفة بطريقة ميلدي: علّقت كتلًا من طقم معلّم فاختلف الشد من قراءة إلى قراءة، وشغّلت هزازًا تردده المعلن 50 Hz، وسحبت البكرة إلى أطوال اخترتها وقرأتها بعينك على مسطرة المنصة، وضبطت الشد الدقيق حتى قفل النمط في حلقات كبيرة ثابتة عددتها بعينك، فبنيت جدول الشد T والسرعة v من قراءاتك أنت. رسمت مربع السرعة ضد الشد فجاءت نقاطك على خط يمر بالأصل ميله "+melFmt2(ex.slope)+" وهو مقلوب الكثافة، فخرجت كثافتك المستخرجة "+ex.mu.toFixed(4)+" g/m، ضد القيمة المقبولة 0.60 g/m بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة، وأكّد فحص النقطتين الأقصيين كثافة قريبة "+ex.muCross.toFixed(4)+" g/m. الدرس: سرعة الموجة على وتر مشدود يحكمها الشد والكثافة وحدهما، والحلقة الواحدة نصف طول موجي، وبميل خط من عدة شدود رنانة تُقاس كثافة وتر لا تراها العين بدقة تفوق أي قراءة مفردة بمراحل.",
      "You measured the linear density of a string from its standing waves by Melde's method: you hung masses from a labelled set so the tension differed from run to run, switched on a vibrator of stated frequency 50 Hz, dragged the pulley to lengths you chose and read with your eye on the bench ruler, trimmed the fine tension adjust until the pattern locked into large, steady loops that you counted with your eye, building your table of the tension T and the speed v from your own readings. You plotted the speed squared against the tension and your points fell on a line through the origin whose slope is "+melFmt2(ex.slope)+", the reciprocal of the density, giving your extracted density of "+ex.mu.toFixed(4)+" g/m, against the accepted value of 0.60 g/m, with an error of "+ex.err.toFixed(2)+" percent, and the cross-check from the two extreme points confirmed a close density of "+ex.muCross.toFixed(4)+" g/m. The lesson: the speed of a wave on a stretched string is governed by the tension and the density alone, one loop is half a wavelength, and from the slope of a line through several resonant tensions the density of a string the eye cannot see is measured with an accuracy far beyond any single reading.");
    completeExp(session.exp,score,explain);
  };
}
