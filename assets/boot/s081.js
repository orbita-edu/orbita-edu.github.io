
"use strict";
/* ---------- Exp 67 readings table, graph and extraction ---------- */
function paintFxData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#fxPaneT"),pG=stage.querySelector("#fxPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const zero=b.zero;
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("قضيب بحره المعلن ","A rod of stated span ")}<b dir="ltr">L = ${b.mat.L.toFixed(2)} m</b>${b.dims?T("، وسجّلت من قراءتيك العرض ","; you recorded from your readings the breadth ")+`<b dir="ltr">b = ${b.dims.b.toFixed(2)} mm</b>`+T(" والعمق "," and the depth ")+`<b dir="ltr">d = ${b.dims.d.toFixed(2)} mm</b>`+T(". ولكل صف الهبوط δ هو قراءة المقياس عند الحمل ناقص قراءة الصفر.",". For each row the depression delta is the gauge reading at the load minus the zero reading."):T(". لم تسجّل العرض والعمق بعد من الخطوة التمهيدية.",". You have not recorded the breadth and depth yet from the preliminary step.")}</p>`;
  if(zero!=null){
    th+=`<p class="small" style="margin:8px 0 0">${T("قراءة الصفر المسجلة (بلا حمل): ","Recorded zero reading (no load): ")}<b dir="ltr">${zero.toFixed(2)} mm</b></p>`;
  }
  if(!rows.length){
    th+=`<p class="small" style="margin:8px 0 0">${T("لا صفوف أحمال بعد: أنزل المقياس، وسجّل قراءة الصفر، وعلّق الكتل واحدة فواحدة واقرأ المقياس وسجّل عند كل حمل.","No load rows yet: lower the gauge, record the zero reading, hang the masses one by one and read the gauge and record at each load.")}</p>`;
  }else{
    const body=rows.map(r=>{const i=rows.indexOf(r);return `<tr><td dir="ltr">${r.m.toFixed(1)}</td><td dir="ltr">${r.W.toFixed(3)}</td><td dir="ltr">${r.R.toFixed(2)}</td><td dir="ltr">${zero!=null?(r.R-zero).toFixed(2):""}</td><td><button type="button" class="btn ghost sm" data-del="${i}">${T("حذف","Delete")}</button></td></tr>`;}).join("");
    th+=`<h4 style="margin:10px 0 6px">${T("صفوفك المقاسة","Your measured rows")}</h4><table class="tt"><thead><tr><th>${T("الكتلة m (kg)","Mass m (kg)")}</th><th>${T("الحمل W (N)","Load W (N)")}</th><th>${T("قراءة المقياس R (mm)","Gauge reading R (mm)")}</th><th>${T("الهبوط δ (mm)","Depression δ (mm)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(b.check){
    th+=`<p class="small" style="margin:8px 0 0">${T("فحص التفريغ: القراءة بعد فك الأحمال ","Unloading check: the reading after unloading is ")}<b dir="ltr">${b.check.R.toFixed(2)} mm</b>${T("، والفرق عن قراءة الصفر "," and the difference from the zero reading is ")}<b dir="ltr">${b.check.diff.toFixed(2)} mm</b>${b.check.pass?T("، أي ضمن أصغر تدريج واحد (0.01 mm): ناجح، فالانحناء كان مرنًا تمامًا.",", within one least count (0.01 mm): passed, so the bending was perfectly elastic."):T("، أي أكبر من أصغر تدريج واحد (0.01 mm): أعد الفحص بعد التأكد أن العلّاقة فارغة والمقياس جالس.",", more than one least count (0.01 mm): repeat the check after making sure the hanger is empty and the gauge is seated.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${T("حالة بوابات الاستخراج: سجّلت ","Extraction gate status: you have recorded ")}${AR(rows.length)}${T(" من خمسة صفوف أحمال مطلوبة (0.5 إلى 2.5 kg)، وفحص التفريغ "," of the five required load rows (0.5 to 2.5 kg), and the unloading check is ")}${b.check?(b.check.pass?T("ناجح","passed"):T("مسجّل ولم ينجح بعد","recorded but not yet passed")):T("غير مسجّل بعد","not recorded yet")}.</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-del]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.del,1);paintFxData(session);});
  /* ----- graph and extraction pane ----- */
  let out="";
  if(zero!=null&&rows.length>=2){
    const pts=rows.map(r=>({x:r.W,y:r.R-zero})).sort((a,z)=>a.x-z.x);
    const fit5=rows.length>=LAB_FLX.DISCS?fxFit(rows,zero):null;
    out+=labPlot12(pts,{prefix:"fxG",aria:T("رسم الهبوط مقابل الحمل من صفوفك، مع خط الميل مارًّا بالأصل عند اكتمال الصفوف الخمسة","Graph of the depression against the load from your rows, with the slope line through the origin once the five rows are complete"),xTitle:T("الحمل W (N)","Load W (N)"),yTitle:T("الهبوط δ (mm)","Depression δ (mm)"),xMin:0,yMin:0,xMax:25,yMax:6,fit:fit5?{slope:fit5.slope,inter:0}:null,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  }
  if(zero==null||rows.length<LAB_FLX.DISCS){
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تسجّل قراءة الصفر وصفوف الأحمال الخمسة كلها (0.5 و1.0 و1.5 و2.0 و2.5 kg)، لأن ميل خط الهبوط مقابل الحمل لا يثبت إلا بالنقاط الخمس موزعة على المدى كله، وصف واحد أو صفان قد يجعلان الميل رهين خطأ قراءة واحدة. ولاحظ أن استخراج E يحتاج أيضًا عرضك وعمقك المسجلين من الخطوة التمهيدية، فبدونهما لا يُحسب عزم القصور.","The extraction unlocks when you record the zero reading and all five load rows (0.5, 1.0, 1.5, 2.0 and 2.5 kg), because the slope of the depression against load line is fixed only by the five points spread over the whole range, while one or two rows would leave the slope hostage to a single reading error. Note that extracting E also needs your recorded breadth and depth from the preliminary step, for without them the second moment of area cannot be computed.")}</p>`;
    pG.innerHTML=out;return;
  }
  const fit=fxFit(rows,zero);
  if(!(fit.slope>0)||!b.dims){
    out+=`<p class="small" style="margin:8px 0 0">${T("صفوفك الحالية لا تعطي ميلًا موجبًا صالحًا: راجع الجدول، فالصف الشاذ هو غالبًا قراءة مقلوبة أو قراءة صفر غير صحيحة، واحذفه أو أعد قياسه.","Your current rows do not give a valid positive slope: review the table, for the row off the line is most likely an inverted reading or a wrong zero reading; delete it or remeasure it.")}</p>`;
    pG.innerHTML=out;return;
  }
  const I=(b.dims.b/1000)*Math.pow(b.dims.d/1000,3)/12;
  const Eext=Math.pow(b.mat.L,3)/(48*I*(fit.slope/1000));
  const Egpa=Eext/1e9;
  const errE=Math.abs(Eext-b.mat.E)/b.mat.E*100;
  const matName=LANG==="en"?b.mat.en:b.mat.ar;
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة الميل من أرقامك: مجموع (W في δ) لصفوفك الخمسة","Slope step from your numbers: the sum of (W times delta) over your five rows")}</span><b dir="ltr">${fit.swd.toFixed(3)} N·mm</b></div>
     <div class="lab-xrow"><span>${T("ومجموع (W تربيع) للأحمال الخمسة","And the sum of (W squared) over the five loads")}</span><b dir="ltr">${fit.sww.toFixed(2)} N²</b></div>
     <div class="lab-xrow"><span>${T("الميل = مجموع (W في δ) ÷ مجموع (W تربيع)، وهو ميل خط مارًّا بالأصل","Slope = sum of (W times delta) / sum of (W squared), the slope of a line through the origin")}</span><b dir="ltr">${fit.slope.toFixed(4)} mm/N</b></div>
     <div class="lab-xrow"><span>${T("عزم القصور من قراءتيك: I = b d³/12 بالتحويل إلى المتر","The second moment of area from your two readings: I = b d cubed / 12, converted to metres")}</span><b dir="ltr">${(I*1e10).toFixed(2)} ×10⁻¹⁰ m⁴</b></div>
     <div class="lab-xrow"><span>${T("معامل يونج من الميل: E = L³ ÷ (48 × I × الميل)","Young's modulus from the slope: E = L cubed / (48 x I x slope)")}</span><b dir="ltr">${Egpa>=100?Egpa.toFixed(1):Egpa.toFixed(2)} GPa</b></div>
     <div class="lab-xrow"><span>${T("مادة قضيبك تُكشف الآن: ","Your rod's material is revealed now: ")}${matName}${T("، وقيمتها المقبولة لمعامل يونج"," and its accepted value of Young's modulus")}</span><b dir="ltr">${b.mat.gpa} GPa</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في E","Your percentage error in E")}</span><b dir="ltr">${errE.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${errE<=3.5?T("حكم الاستخراج: معامل يونج المستخرج من ميل خطك يطابق القيمة المقبولة لمادة قضيبك ضمن حد الدقة المطلوب (3.5٪)، وصفوفك الخمسة متسقة على خط واحد مارًّا بالأصل.","Extraction verdict: Young's modulus extracted from the slope of your line matches the accepted value for your rod's material within the required accuracy bound (3.5%), and your five rows are consistent on one line through the origin."):T("حكم الاستخراج: معامل يونج المستخرج أبعد من حد الدقة المطلوب (3.5٪) عن القيمة المقبولة: راجع صفوفك وقراءتي العرض والعمق، فالصف الشاذ عن الخط هو غالبًا قراءة مقلوبة، وخطأ العمق بالذات يتضاعف أثره ثلاث مرات.","Extraction verdict: the extracted Young's modulus is farther than the required accuracy bound (3.5%) from the accepted value: review your rows and your breadth and depth readings, for the row off the line is most likely an inverted reading, and an error in the depth in particular has its effect tripled.")}</p>`;
  if(!b.check||!b.check.pass){
    out+=`<p class="small" style="margin:10px 0 0">${T("يبقى فحص التفريغ قبل الإنهاء: فكّ الكتل كلها من على المنصة، واقرأ المقياس، وسجّل فحص التفريغ من زر التسجيل، فيثبت أن قضيبك انحنى مرنًا وعاد كما كان.","The unloading check remains before finishing: remove all the masses at the bench, read the gauge, and record the unloading check with the record button, proving that your rod bent elastically and returned as it was.")}</p>`;
  }
  const score=Math.max(0,Math.min(100,Math.round(100-10*errE)));
  out+=`<button class="btn primary block" id="fxFinish" style="margin-top:12px;min-height:52px" ${session.finished||!b.check||!b.check.pass?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#fxFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished||!b.check||!b.check.pass)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست معامل يونج لقضيب بالانحناء بيدك: قست عرضه بالفرجار فكان "+AR(b.dims.b.toFixed(2))+" mm وعمقه بالميكرومتر فكان "+AR(b.dims.d.toFixed(2))+" mm، وأنزلت المقياس القرصي بنفسك حتى لامس مكبسه منتصف القضيب، وسجّلت قراءة الصفر "+AR(zero.toFixed(2))+" mm، وعلّقت الكتل الخمس واحدة فواحدة وقرأت المقياس عند كل حمل. ومن رسمك الهبوط مقابل الحمل جاء ميل خطك بخطوته الصريحة من أرقامك "+AR(fit.slope.toFixed(4))+" mm/N، وعزم القصور من قراءتيك "+AR((I*1e10).toFixed(2))+"×10⁻¹⁰ m⁴، فخرج E = "+AR(Egpa>=100?Egpa.toFixed(1):Egpa.toFixed(2))+" GPa بنسبة خطأ "+AR(errE.toFixed(2))+"٪ عن القيمة المقبولة لمادة قضيبك ("+matName+") وهي "+AR(b.mat.gpa)+" GPa وكُشفت عند الاستخراج. وأثبت فحص التفريغ أن الإبرة عادت إلى الصفر ضمن أصغر تدريج واحد، فكان الانحناء مرنًا تمامًا. الدرس: خط مستقيم واحد مارًّا بالأصل حمل معامل يونج كاملًا في ميله، وأدق خطوة فيه كانت قراءة العمق الصغير التي يدخل أثرها مكعبًا.",
      "You measured Young's modulus of a rod by flexure by hand: you measured its breadth with the caliper as "+b.dims.b.toFixed(2)+" mm and its depth with the micrometer as "+b.dims.d.toFixed(2)+" mm, lowered the dial gauge yourself until its plunger touched the centre of the rod, recorded the zero reading "+zero.toFixed(2)+" mm, and hung the five masses one by one, reading the gauge at every load. From your plot of the depression against the load, the slope of your line came out, by its explicit step from your own numbers, as "+fit.slope.toFixed(4)+" mm/N, and the second moment of area from your two readings as "+(I*1e10).toFixed(2)+" x 10 to the minus 10 m to the fourth, giving E = "+(Egpa>=100?Egpa.toFixed(1):Egpa.toFixed(2))+" GPa with a percentage error of "+errE.toFixed(2)+"% against the accepted value for your rod's material ("+matName+"), "+b.mat.gpa+" GPa, revealed at extraction. The unloading check proved the needle returned to zero within one least count, so the bending was perfectly elastic. The lesson: one straight line through the origin carried the whole of Young's modulus in its slope, and its most delicate step was the reading of the small depth whose effect enters cubed.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Batch 28 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 67: YOUNG'S MODULUS BY FLEXURE. A rectangular rod
     rests on two knife edges; the learner first measures its
     breadth with the kit vernier caliper and its depth with the
     kit micrometer, then lowers the dial gauge by hand until its
     plunger touches the rod's centre (recording is refused before
     contact), records the zero reading, hangs five slotted masses
     one by one and reads the depression at each load. The slope
     of depression against load through the origin, with
     I = b d^3/12 from the learner's own dimensions, gives E,
     compared with the session material revealed at extraction,
     and an unloading check closes the loop. */
  67:{
    n:67,kind:"bench",
    formula:"\\delta = \\frac{W L^3}{48 E I},\\quad I = \\frac{b d^3}{12}",
    init(session){
      const M=LAB_FLX.MATS[ri(0,LAB_FLX.MATS.length-1)];
      session.bench={
        mat:M,
        bT:M.bNom+(ri(0,20)-10)*0.05,
        dT:M.dNom+(ri(0,120)-60)*0.005,
        z0:ri(5,55)/100,
        dims:null,gaugeDown:false,gaugeDrop:0,discs:0,zero:null,check:null,tab:"t"
      };
    },
    instructions:{
      ar:{
        aim:"قياس معامل يونج لمادة قضيب مستطيل المقطع بطريقة الانحناء: قياس عرض القضيب بالفرجار الفيرنيري وعمقه بالميكرومتر بيدك، وإنزال المقياس القرصي حتى يلامس منتصف القضيب، وتعليق كتل مشقوقة واحدة فواحدة في المنتصف وقراءة هبوط المنتصف عند خمسة أحمال، ثم رسم الهبوط مقابل الحمل واستخراج معامل يونج من ميل الخط ومقارنته بالقيمة المقبولة للمادة التي تُكشف عند الاستخراج، مع التحقق من مرونة الانحناء بفحص عودة الإبرة إلى قراءة الصفر بعد فك الأحمال.",
        idea:"حين يستند قضيب منتظم إلى حافتي سكين على بعد L ويُحمّل في منتصفه بحمل W، ينحني القضيب فيهبط منتصفه بمقدار δ = W L³/(48 E I)، حيث E معامل يونج لمادته وI عزم قصور مقطعه حول محور الانحناء، وللمقطع المستطيل I = b d³/12 بضرب العرض b في مكعب العمق d. فالهبوط يتناسب طرديًا مع الحمل: رسم δ مقابل W خط مستقيم مارًّا بالأصل، وميله L³/(48EI) يحمل E مقلوبة فيه، فمن الميل والعرض والعمق والبحر يخرج معامل يونج كاملًا. وعلى هذه المنصة يُحسب هبوط القضيب لحظيًا من العلاقة الدقيقة نفسها عند كل حمل ومن أبعاد قضيب جلستك الحقيقية، فقراءة المقياس التي تسجلها قياس جهازك أنت لا رقم جاهز.",
        steps:[
          "ابدأ بالخطوة التمهيدية: الفرجار الفيرنيري ممسك بعرض القضيب b والميكرومتر ممسك بعمقه d. اقرأ العرض: الملليمترات الكاملة على التدريج الرئيسي زائد قسم الفيرنير المطابق في 0.05 mm، واقرأ العمق: الملليمترات وأنصافها على الكم زائد قسم الطارة الواقف على خط الإسناد في 0.01 mm، واكتب القراءتين في خانتيهما واضغط زر «تسجيل العرض والعمق». هذان الرقمان سيدخلان في حساب عزم القصور عند الاستخراج، والعمق بالذات يدخل مكعبًا فاقرأه بعناية مضاعفة.",
          "أنزل المقياس القرصي بيدك: اسحب جسم المقياس في المشهد إلى أسفل حتى يلامس طرف مكبسه سطح القضيب عند منتصفه تمامًا، أو اضغط زر إنزال المقياس. قبل هذا التلامس يكون المكبس في الهواء والمقياس عند الصفر ويرفض أي تسجيل، وبعده تستقر إبرته على قراءة صفر صغيرة هي انضغاط المكبس الابتدائي.",
          "سجّل قراءة الصفر: بلا أي كتلة على العلّاقة، اقرأ المقياس القرصي على وجهه المكبّر أسفل المشهد (الملليمترات الكاملة على العدّاد الصغير الداخلي زائد أقسام الإبرة الكبيرة في 0.01 mm) واكتب القراءة في خانة القراءة ثم اضغط زر تسجيل قراءة الصفر. الهبوط عند أي حمل هو قراءته ناقص قراءة الصفر هذه.",
          "علّق الكتلة الأولى بيدك: المس قرصًا من صينية الكتل في المشهد أو اضغط زر تعليق كتلة، فينتقل قرص 0.5 kg إلى العلّاقة في منتصف القضيب، وينحني القضيب قليلًا (الانحناء مكبّر في المشهد أربع مرات لتراه) وتتحرك إبرة المقياس إلى قراءة جديدة محسوبة لحظيًا من علاقة الانحناء الدقيقة. انتظر استقرار الإبرة قبل القراءة.",
          "اقرأ قراءة المقياس عند هذا الحمل واكتبها واضغط زر تسجيل صف الحمل، ثم علّق الكتلة التالية وكرر حتى تسجّل صفوف الأحمال الخمسة: كتل 0.5 و1.0 و1.5 و2.0 و2.5 kg، أي أحمال W من 4.905 إلى 24.525 N. لا يقبل التسجيل حملًا سجّلته من قبل، والمس الأقراص على العلّاقة في المشهد أو زر الإزالة إن أردت فك كتلة.",
          "بعد الصفوف الخمسة أجرِ فحص التفريغ: أزل الكتل كلها واحدة فواحدة حتى تفرغ العلّاقة تمامًا، واقرأ الم«قياس من جديد» واكتب قراءته واضغط زر تسجيل فحص التفريغ. يقارن الفحص هذه القراءة بقراءة الصفر: عودة الإبرة إلى الصفر ضمن أصغر تدريج واحد (0.01 mm) تعني أن الانحناء كان مرنًا تمامًا ولم يبق في القضيب أي تشوه دائم.",
          "افتح تبويب «الرسم والاستخراج» ولاحظ نقاط الهبوط مقابل الحمل من جدولك وهي تصطف على خط مستقيم مارًّا بالأصل، واقرأ خطوات الميل الصريحة من مجاميع صفوفك، ثم حساب عزم القصور I = b d³/12 من عرضك وعمقك المسجلين، ثم E = L³/(48 I slope)، وقارن بمعامل يونج المقبول لمادة قضيبك التي تُكشف عند الاستخراج ونسبة خطئك.",
          "اضغط زر «إنهاء التجربة وحفظ النتيجة» بعد اكتمال الاستخراج ونجاح فحص التفريغ."
        ],
        extract:"من كل صف تحسب المنصة الهبوط δ بطرح قراءة الصفر من قراءة الحمل، وترسم δ مقابل الحمل W فتقع نقاطك على خط مستقيم مارًّا بالأصل ميله L³/(48EI). ويُحسب الميل أمامك بخطوته الصريحة من مجاميع صفوفك: الميل يساوي مجموع (W في δ) مقسومًا على مجموع (W تربيع). ثم يُحسب عزم القصور من قراءتيك المسجلتين في الخطوة التمهيدية: I = b d³/12 بعد التحويل إلى المتر، ومنه E = L³/(48 I slope) بالباسكال ويُعرض بالجيجا باسكال، ويُقارن بالقيمة المقبولة لمادة قضيبك التي تُكشف عند الاستخراج وتُعرض نسبة خطئك. وفحص التفريغ مقارنة مستقلة صغيرة: الفرق المطلق بين قراءة ما بعد فك الأحمال وقراءة الصفر، وهو ناجح إن لم يتجاوز 0.01 mm.",
        watch:"أخطاء شائعة: قراءة المقياس القرصي من القرص الكبير وحده ونسيان الملليمترات الكاملة على العدّاد الصغير الداخلي، فتضيع ملليمترات كاملة من القراءة. ومحاولة التسجيل قبل إنزال المقياس حتى التلامس: المنصة ترفضها لأن المكبس في الهواء لا يقيس شيئًا. وخلط العرض بالعمق عند كتابة قراءتي الخطوة التمهيدية: العمق هو البعد الرأسي الصغير الذي يقيسه الميكرومتر، وهو الذي يدخل مكعبًا في عزم القصور، فخطأ 0.01 mm فيه وحده يكلّف نحو ثلاثة أمثاله نسبة مئوية في E. وقراءة المقياس والإبرة ما زالت تتحرك بعد تعليق كتلة مباشرة: انتظر استقرارها. والظن أن خط الهبوط يجب ألا يمر بالأصل لأن المقياس لم يبدأ من صفر: هذا هو دور قراءة الصفر المسجلة، فالهبوط بعد طرحها يبدأ من الصفر حقًّا."
      },
      en:{
        aim:"To measure Young's modulus of the material of a rod of rectangular section by the flexure method: measuring the breadth of the rod with the vernier caliper and its depth with the micrometer by hand, lowering the dial gauge until it touches the centre of the rod, hanging slotted masses one by one at the centre and reading the depression of the centre at five loads, then plotting the depression against the load, extracting Young's modulus from the slope of the line and comparing it with the accepted value for the material, revealed at extraction, and checking the elasticity of the bending by verifying that the needle returns to the zero reading after the loads are removed.",
        idea:"When a uniform rod rests on two knife edges a distance L apart and is loaded at its centre with a load W, the rod bends and its centre is depressed by delta = W L cubed / (48 E I), where E is Young's modulus of its material and I is the second moment of area of its section about the bending axis, and for a rectangular section I = b d cubed / 12, the breadth b times the cube of the depth d. The depression is therefore directly proportional to the load: plotting delta against W gives a straight line through the origin whose slope, L cubed / (48 E I), carries E inverted in it, so Young's modulus comes out whole from the slope, the breadth, the depth and the span. On this bench the depression of the rod is computed live from this same exact relation at every load and from the true dimensions of your session's rod, so the gauge reading you record is your own instrument's measurement, not a ready-made number.",
        steps:[
          "Begin with the preliminary step: the vernier caliper is holding the breadth b of the rod and the micrometer is holding its depth d. Read the breadth: the whole millimetres on the main scale plus the coinciding vernier division times 0.05 mm. Read the depth: the millimetres and half millimetres on the sleeve plus the thimble division standing on the datum line times 0.01 mm. Type the two readings into their boxes and press the record breadth and depth button. These two numbers will enter the second moment of area at extraction, and the depth in particular enters cubed, so read it with double care.",
          "Lower the dial gauge by hand: drag the body of the gauge in the scene downward until the tip of its plunger touches the surface of the rod exactly at its centre, or press the lower the gauge button. Before this contact the plunger is in the air, the gauge stands at zero and any recording is refused; after it, its needle settles on a small zero reading, the initial compression of the plunger.",
          "Record the zero reading: with no mass on the hanger, read the dial gauge on its enlarged face below the scene (the whole millimetres on the small inner counter plus the divisions of the large needle times 0.01 mm), type the reading into the reading box and press the record zero reading button. The depression at any load is its reading minus this zero reading.",
          "Hang the first mass by hand: touch a disc on the mass tray in the scene or press the hang a mass button, and a 0.5 kg disc moves onto the hanger at the centre of the rod, the rod bends slightly (the bending is magnified four times in the scene so you can see it) and the needle of the gauge moves to a new reading computed live from the exact flexure relation. Wait for the needle to settle before reading.",
          "Read the gauge reading at this load, type it and press the record row button, then hang the next mass and repeat until you have recorded the rows of the five loads: masses of 0.5, 1.0, 1.5, 2.0 and 2.5 kg, that is loads W from 4.905 to 24.525 N. A load you have already recorded is not accepted again, and you can touch the discs on the hanger in the scene or use the remove button to take a mass off.",
          "After the five rows, make the unloading check: remove all the masses one by one until the hanger is completely empty, read the gauge afresh, type its reading and press the record unloading check button. The check compares this reading with the zero reading: a return of the needle to zero within one least count (0.01 mm) means the bending was perfectly elastic and no permanent set remains in the rod.",
          "Open the graph and extraction tab and watch the points of depression against load from your table line up on a straight line through the origin, and read the explicit slope steps from the sums of your rows, then the computation of the second moment of area I = b d cubed / 12 from your recorded breadth and depth, then E = L cubed / (48 I slope), and compare with the accepted Young's modulus of your rod's material, revealed at extraction, and your percentage error.",
          "Press the finish button to end the experiment and save your result once the extraction is complete and the unloading check has passed."
        ],
        extract:"From each row the bench computes the depression delta by subtracting the zero reading from the load reading, and plots delta against the load W so your points fall on a straight line through the origin whose slope is L cubed / (48 E I). The slope is computed in front of you with its explicit step from the sums of your rows: the slope equals the sum of (W times delta) divided by the sum of (W squared). Then the second moment of area is computed from your two readings recorded in the preliminary step: I = b d cubed / 12 after conversion to metres, and from it E = L cubed / (48 I slope) in pascals, displayed in gigapascals, compared with the accepted value for your rod's material, revealed at extraction, and your percentage error is shown. The unloading check is a separate small comparison: the absolute difference between the reading after unloading and the zero reading, passing if it does not exceed 0.01 mm.",
        watch:"Common mistakes: reading the dial gauge from the large dial alone and forgetting the whole millimetres on the small inner counter, losing whole millimetres from the reading. Trying to record before lowering the gauge to contact: the bench refuses it because a plunger in the air measures nothing. Swapping the breadth and the depth when typing the two readings of the preliminary step: the depth is the small vertical dimension that the micrometer measures, and it is the one that enters cubed in the second moment of area, so an error of 0.01 mm in it alone costs about three times its percentage in E. Reading the gauge while the needle is still moving just after hanging a mass: wait for it to settle. And thinking the depression line should not pass through the origin because the gauge did not start from zero: that is exactly the role of the recorded zero reading, for the depression after subtracting it truly starts from zero."
      }
    }
  }
});

/* Register the batch 28 builder with the existing bench engine. */
LAB_BENCH_BUILDERS[67]=buildFxBench;
