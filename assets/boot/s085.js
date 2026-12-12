
"use strict";
/* ---------- Exp 68 readings table, graph and extraction ---------- */
function paintCtData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ctPaneT"),pG=stage.querySelector("#ctPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const zero1=b.zero1;
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("عارضة مثبتة من طرف، أطوالها الحرة على المنصة ","A beam clamped at one end, its free lengths on the bench are ")}<b dir="ltr">${b.mat.Ls.map(v=>v.toFixed(2)).join(" / ")} m</b>${b.dims?T("، وسجّلت من قراءتيك العرض ","; you recorded from your readings the breadth ")+`<b dir="ltr">b = ${b.dims.b.toFixed(2)} mm</b>`+T(" والعمق "," and the depth ")+`<b dir="ltr">d = ${b.dims.d.toFixed(2)} mm</b>`+T(". ولكل صف الهبوط δ هو قراءة المقياس عند الحمل ناقص قراءة الصفر عند الطول نفسه.",". For each row the depression delta is the gauge reading at the load minus the zero reading at the same length."):T(". لم تسجّل العرض والعمق بعد من الخطوة التمهيدية.",". You have not recorded the breadth and depth yet from the preliminary step.")}</p>`;
  if(b.s1L!=null){
    th+=`<p class="small" style="margin:8px 0 0">${T("طول المرحلة الأولى: ","Length of the first stage: ")}<b dir="ltr">L = ${b.s1L.toFixed(2)} m</b>${zero1!=null?T("، وقراءة صفرها المسجلة (بلا حمل): "," and its recorded zero reading (no load): ")+`<b dir="ltr">${zero1.toFixed(2)} mm</b>`:""}</p>`;
  }
  if(!rows.length){
    th+=`<p class="small" style="margin:8px 0 0">${T("لا صفوف أحمال بعد: اضبط العارضة على الطول الأوسط، واربط المسمار، وأنزل المقياس، وسجّل قراءة الصفر، وعلّق الكتل واحدة فواحدة واقرأ المقياس وسجّل عند كل حمل.","No load rows yet: set the beam to the middle length, tighten the screw, lower the gauge, record the zero reading, hang the masses one by one and read the gauge and record at each load.")}</p>`;
  }else{
    const body=rows.map(r=>{const i=rows.indexOf(r);return `<tr><td dir="ltr">${r.m.toFixed(1)}</td><td dir="ltr">${r.W.toFixed(3)}</td><td dir="ltr">${r.R.toFixed(2)}</td><td dir="ltr">${r.dep.toFixed(2)}</td><td><button type="button" class="btn ghost sm" data-del="${i}">${T("حذف","Delete")}</button></td></tr>`;}).join("");
    th+=`<h4 style="margin:10px 0 6px">${T("صفوف المرحلة الأولى: الهبوط مقابل الحمل على طول ثابت","Rows of the first stage: depression against load at a fixed length")}</h4><table class="tt"><thead><tr><th>${T("الكتلة m (kg)","Mass m (kg)")}</th><th>${T("الحمل W (N)","Load W (N)")}</th><th>${T("قراءة المقياس R (mm)","Gauge reading R (mm)")}</th><th>${T("الهبوط δ (mm)","Depression δ (mm)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(b.rows2.length){
    const ref=rows.find(r=>r.k===LAB_CT.K2);
    const body2=b.rows2.map(r=>{
      const pred=b.s1L!=null?Math.pow(r.L/b.s1L,3):0;
      const meas=ref?r.dep/ref.dep:0;
      const dev=pred>0?Math.abs(meas-pred)/pred*100:0;
      return `<tr><td dir="ltr">${r.L.toFixed(2)}</td><td dir="ltr">${r.zero.toFixed(2)}</td><td dir="ltr">${r.R.toFixed(2)}</td><td dir="ltr">${r.dep.toFixed(2)}</td><td dir="ltr">${meas.toFixed(3)}</td><td dir="ltr">${pred.toFixed(3)}</td><td dir="ltr">${dev.toFixed(2)}%</td></tr>`;
    }).join("");
    th+=`<h4 style="margin:10px 0 6px">${T("صفوف المرحلة الثانية: قانون الطول عند الحمل الثابت 1.0 kg","Rows of the second stage: the length law at the fixed load of 1.0 kg")}</h4><table class="tt"><thead><tr><th>${T("الطول L (m)","Length L (m)")}</th><th>${T("قراءة الصفر (mm)","Zero reading (mm)")}</th><th>${T("قراءة المقياس R (mm)","Gauge reading R (mm)")}</th><th>${T("الهبوط δ (mm)","Depression δ (mm)")}</th><th>${T("نسبة الهبوطين المقاسة","Measured depression ratio")}</th><th>${T("نسبة مكعبي الطولين","Ratio of the cubes of the lengths")}</th><th>${T("الانحراف","Deviation")}</th></tr></thead><tbody>${body2}</tbody></table>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${T("حالة بوابات الاستخراج: سجّلت ","Extraction gate status: you have recorded ")}${AR(rows.length)}${T(" من خمسة صفوف أحمال في المرحلة الأولى (0.5 إلى 2.5 kg)، و"," of the five load rows of the first stage (0.5 to 2.5 kg), and ")}${AR(b.rows2.length)}${T(" من صفي الطولين الآخرين في المرحلة الثانية عند الحمل الثابت 1.0 kg."," of the two rows of the other lengths in the second stage at the fixed load of 1.0 kg.")}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-del]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.del,1);paintCtData(session);});
  /* ----- graph and extraction pane ----- */
  let out="";
  if(rows.length>=2){
    const pts=rows.map(r=>({x:r.W,y:r.dep})).sort((a,z)=>a.x-z.x);
    const maxDep=Math.max.apply(null,rows.map(r=>r.dep));
    const fit5=rows.length>=LAB_CT.DISCS?ctFit(rows):null;
    out+=labPlot12(pts,{prefix:"ctG",aria:T("رسم الهبوط مقابل الحمل من صفوفك على الطول الثابت، مع خط الميل مارًّا بالأصل عند اكتمال الصفوف الخمسة","Graph of the depression against the load from your rows at the fixed length, with the slope line through the origin once the five rows are complete"),xTitle:T("الحمل W (N)","Load W (N)"),yTitle:T("الهبوط δ (mm)","Depression δ (mm)"),xMin:0,yMin:0,xMax:25,yMax:Math.max(6,Math.ceil(maxDep+1)),fit:fit5?{slope:fit5.slope,inter:0}:null,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  }
  if(rows.length<LAB_CT.DISCS){
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تسجّل صفوف الأحمال الخمسة كلها في المرحلة الأولى على الطول الأوسط (0.5 و1.0 و1.5 و2.0 و2.5 kg)، لأن ميل خط الهبوط مقابل الحمل لا يثبت إلا بالنقاط الخمس موزعة على المدى كله، وصف واحد أو صفان قد يجعلان الميل رهين خطأ قراءة واحدة. ولاحظ أن استخراج E يحتاج أيضًا عرضك وعمقك المسجلين من الخطوة التمهيدية، فبدونهما لا يُحسب عزم القصور. وبعد الاستخراج تبقى المرحلة الثانية: صفا الطولين الآخرين عند الحمل الثابت للتحقق من قانون مكعب الطول.","The extraction unlocks when you record all five load rows of the first stage at the middle length (0.5, 1.0, 1.5, 2.0 and 2.5 kg), because the slope of the depression against load line is fixed only by the five points spread over the whole range, while one or two rows would leave the slope hostage to a single reading error. Note that extracting E also needs your recorded breadth and depth from the preliminary step, for without them the second moment of area cannot be computed. After the extraction the second stage remains: the rows of the two other lengths at the fixed load, verifying the cube law of the length.")}</p>`;
    pG.innerHTML=out;return;
  }
  const fit=ctFit(rows);
  if(!(fit.slope>0)||!b.dims){
    out+=`<p class="small" style="margin:8px 0 0">${T("صفوفك الحالية لا تعطي ميلًا موجبًا صالحًا: راجع الجدول، فالصف الشاذ هو غالبًا قراءة مقلوبة أو قراءة صفر غير صحيحة، واحذفه أو أعد قياسه.","Your current rows do not give a valid positive slope: review the table, for the row off the line is most likely an inverted reading or a wrong zero reading; delete it or remeasure it.")}</p>`;
    pG.innerHTML=out;return;
  }
  const I=(b.dims.b/1000)*Math.pow(b.dims.d/1000,3)/12;
  const Eext=Math.pow(b.s1L,3)/(3*I*(fit.slope/1000));
  const Egpa=Eext/1e9;
  const errE=Math.abs(Eext-b.mat.E)/b.mat.E*100;
  const matName=LANG==="en"?b.mat.en:b.mat.ar;
  const ref=rows.find(r=>r.k===LAB_CT.K2);
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة الميل من أرقامك: مجموع (W في δ) لصفوفك الخمسة","Slope step from your numbers: the sum of (W times delta) over your five rows")}</span><b dir="ltr">${fit.swd.toFixed(3)} N·mm</b></div>
     <div class="lab-xrow"><span>${T("ومجموع (W تربيع) للأحمال الخمسة","And the sum of (W squared) over the five loads")}</span><b dir="ltr">${fit.sww.toFixed(2)} N²</b></div>
     <div class="lab-xrow"><span>${T("الميل = مجموع (W في δ) ÷ مجموع (W تربيع)، وهو ميل خط مارًّا بالأصل","Slope = sum of (W times delta) / sum of (W squared), the slope of a line through the origin")}</span><b dir="ltr">${fit.slope.toFixed(4)} mm/N</b></div>
     <div class="lab-xrow"><span>${T("عزم القصور من قراءتيك: I = b d³/12 بالتحويل إلى المتر","The second moment of area from your two readings: I = b d cubed / 12, converted to metres")}</span><b dir="ltr">${(I*1e10).toFixed(2)} ×10⁻¹⁰ m⁴</b></div>
     <div class="lab-xrow"><span>${T("معامل يونج من الميل: E = L³ ÷ (3 × I × الميل) على طول المرحلة الأولى","Young's modulus from the slope: E = L cubed / (3 x I x slope) at the length of the first stage")}</span><b dir="ltr">${Egpa>=100?Egpa.toFixed(1):Egpa.toFixed(2)} GPa</b></div>
     <div class="lab-xrow"><span>${T("مادة عارضتك تُكشف الآن: ","Your beam's material is revealed now: ")}${matName}${T("، وقيمتها المقبولة لمعامل يونج"," and its accepted value of Young's modulus")}</span><b dir="ltr">${b.mat.gpa} GPa</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في E","Your percentage error in E")}</span><b dir="ltr">${errE.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${errE<=3.5?T("حكم الاستخراج: معامل يونج المستخرج من ميل خطك يطابق القيمة المقبولة لمادة عارضتك ضمن حد الدقة المطلوب (3.5٪)، وصفوفك الخمسة متسقة على خط واحد مارًّا بالأصل.","Extraction verdict: Young's modulus extracted from the slope of your line matches the accepted value for your beam's material within the required accuracy bound (3.5%), and your five rows are consistent on one line through the origin."):T("حكم الاستخراج: معامل يونج المستخرج أبعد من حد الدقة المطلوب (3.5٪) عن القيمة المقبولة: راجع صفوفك وقراءتي العرض والعمق، فالصف الشاذ عن الخط هو غالبًا قراءة مقلوبة، وخطأ العمق بالذات يتضاعف أثره ثلاث مرات.","Extraction verdict: the extracted Young's modulus is farther than the required accuracy bound (3.5%) from the accepted value: review your rows and your breadth and depth readings, for the row off the line is most likely an inverted reading, and an error in the depth in particular has its effect tripled.")}</p>`;
  if(ref&&b.rows2.length){
    const lines2=b.rows2.map(r=>{
      const pred=Math.pow(r.L/b.s1L,3),meas=r.dep/ref.dep,dev=Math.abs(meas-pred)/pred*100;
      return `<div class="lab-xrow"><span>${T("قانون الطول على L = ","Length law at L = ")}${r.L.toFixed(2)}${T(" m: نسبة الهبوطين المقاسة "," m: the measured depression ratio is ")}${meas.toFixed(3)}${T(" مقابل نسبة مكعبي الطولين "," against the ratio of the cubes of the lengths ")}${pred.toFixed(3)}${T("، والانحراف "," and the deviation is ")}${dev.toFixed(2)}%</span></div>`;
    }).join("");
    out+=`<div class="lab-extract" style="margin-top:10px">${lines2}</div>
   <p class="small" style="margin:10px 0 0">${T("فحص قانون الطول: عند الحمل الثابت نفسه (1.0 kg) قارنت المنصة نسبة هبوط كل طول آخر إلى هبوط طول المرحلة الأولى بنسبة مكعبي الطولين، فاتفاقهما ضمن بضعة أعشار في المئة يثبت أن الهبوط يتناسب مع مكعب الطول الحر، وهو ما يجعل إطالة عارضة كابولي أخطر بكثير مما يوحي به ظاهرها.","Length law check: at the same fixed load (1.0 kg) the bench compared the ratio of the depression at each other length to the depression at the length of the first stage with the ratio of the cubes of the lengths, and their agreement within a few tenths of a percent proves that the depression is proportional to the cube of the free length, which is what makes lengthening a cantilever beam far more serious than it looks.")}</p>`;
  }
  if(b.rows2.length<2){
    out+=`<p class="small" style="margin:10px 0 0">${T("يبقى فحص قانون الطول قبل الإنهاء: على المنصة، فكّ الكتل كلها، وفكّ مسمار التثبيت، وازحلق العارضة إلى كل طول من الطولين الآخرين، واربط المسمار، وأنزل المقياس وسجّل صفر الطول، ثم علّق كتلتين (الحمل الثابت 1.0 kg) وسجّل صف الطول. سجّلت حتى الآن ","The length law check remains before finishing: at the bench, remove all the masses, loosen the clamp screw, slide the beam to each of the two other lengths, tighten the screw, lower the gauge and record the zero of the length, then hang two masses (the fixed load of 1.0 kg) and record the row for the length. So far you have recorded ")}${AR(b.rows2.length)}${T(" من صفي الطولين."," of the two length rows.")}</p>`;
  }
  const score=Math.max(0,Math.min(100,Math.round(100-10*errE)));
  out+=`<button class="btn primary block" id="ctFinish" style="margin-top:12px;min-height:52px" ${session.finished||b.rows2.length<2?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#ctFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished||b.rows2.length<2)return;
    session.finished=true;fb.disabled=true;
    const devTxt=b.rows2.map(r=>{const pred=Math.pow(r.L/b.s1L,3),meas=r.dep/ref.dep;return Math.abs(meas-pred)/pred*100;});
    const devMax=Math.max.apply(null,devTxt);
    const explain=T(
      "قست معامل يونج لعارضة كابولي بيدك: قست عرضها بالفرجار فكان "+AR(b.dims.b.toFixed(2))+" mm وعمقها بالميكرومتر فكان "+AR(b.dims.d.toFixed(2))+" mm، وزحلقت العارضة بنفسك داخل المثبت حتى الطول الحر "+AR(b.s1L.toFixed(2))+" m وربطت مسمار التثبيت، وأنزلت المقياس القرصي حتى لامس مكبسه نقطة التحميل، وسجّلت قراءة الصفر "+AR(zero1.toFixed(2))+" mm، وعلّقت الكتل الخمس واحدة فواحدة وقرأت المقياس عند كل حمل. ومن رسمك الهبوط مقابل الحمل جاء ميل خطك بخطوته الصريحة من أرقامك "+AR(fit.slope.toFixed(4))+" mm/N، وعزم القصور من قراءتيك "+AR((I*1e10).toFixed(2))+"×10⁻¹⁰ m⁴، فخرج E = "+AR(Egpa>=100?Egpa.toFixed(1):Egpa.toFixed(2))+" GPa بنسبة خطأ "+AR(errE.toFixed(2))+"٪ عن القيمة المقبولة لمادة عارضتك ("+matName+") وهي "+AR(b.mat.gpa)+" GPa وكُشفت عند الاستخراج. ثم أعدت ضبط العارضة على الطولين الآخرين عند الحمل الثابت 1.0 kg، فجاء أكبر انحراف بين نسب هبوطك ونسب مكعبات الأطوال "+AR(devMax.toFixed(2))+"٪، فثبت قانون الطول المكعب بقياسك أنت. الدرس: في الكابولي يحمل خط مستقيم واحد معامل يونج كاملًا في ميله، ويحمل الطول الحر أثره مكعبًا، وأدق خطوة في التجربة كلها كانت قراءة العمق الصغير الذي يدخل أثره مكعبًا هو الآخر.",
      "You measured Young's modulus of a cantilever beam by hand: you measured its breadth with the caliper as "+b.dims.b.toFixed(2)+" mm and its depth with the micrometer as "+b.dims.d.toFixed(2)+" mm, slid the beam yourself through the clamp to the free length "+b.s1L.toFixed(2)+" m and tightened the clamp screw, lowered the dial gauge until its plunger touched the load point, recorded the zero reading "+zero1.toFixed(2)+" mm, and hung the five masses one by one, reading the gauge at every load. From your plot of the depression against the load, the slope of your line came out, by its explicit step from your own numbers, as "+fit.slope.toFixed(4)+" mm/N, and the second moment of area from your two readings as "+(I*1e10).toFixed(2)+" x 10 to the minus 10 m to the fourth, giving E = "+(Egpa>=100?Egpa.toFixed(1):Egpa.toFixed(2))+" GPa with a percentage error of "+errE.toFixed(2)+"% against the accepted value for your beam's material ("+matName+"), "+b.mat.gpa+" GPa, revealed at extraction. Then you reset the beam at the two other lengths at the fixed load of 1.0 kg, and the largest deviation between your depression ratios and the ratios of the cubes of the lengths came out "+devMax.toFixed(2)+"%, proving the cube law of the length by your own measurement. The lesson: in a cantilever, one straight line carries the whole of Young's modulus in its slope, the free length carries its effect cubed, and the most delicate step of the whole experiment was the reading of the small depth whose effect also enters cubed.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Batch 29 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 68: YOUNG'S MODULUS BY THE CANTILEVER. A rectangular
     beam is clamped at one end in a heavy block; the learner first
     measures its breadth with the kit vernier caliper and its depth
     with the kit micrometer, then slides the beam by hand through
     the clamp to set the free length on the bench scale and
     tightens the clamp screw (recording is refused while the screw
     is loose), lowers the dial gauge by hand until its plunger
     touches the load point, records the zero reading, and hangs
     five slotted masses one by one at the free end, reading the
     depression at each load. The slope of depression against load
     through the origin at that fixed length, with I = b d^3/12 from
     the learner's own dimensions, gives E from
     E = L^3/(3 I slope), compared with the session material
     revealed at extraction. In stage 2 the learner resets the beam
     at the two other lengths, records a fresh zero at each, and
     records the depression at one fixed load, verifying that the
     depression scales with the cube of the free length. Distinct
     from experiment 67: one clamp and an end load here, two knife
     edges and a central load there; denominator 3 here, 48 there. */
  68:{
    n:68,kind:"bench",
    formula:"\\delta = \\frac{W L^3}{3 E I},\\quad I = \\frac{b d^3}{12}",
    init(session){
      const M=LAB_CT.MATS[ri(0,LAB_CT.MATS.length-1)];
      session.bench={
        mat:M,
        bT:M.bNom+(ri(0,20)-10)*0.05,
        dT:M.dNom+(ri(0,120)-60)*0.005,
        z0:ri(5,55)/100,
        dims:null,Lidx:1,locked:false,gaugeDown:false,gaugeDrop:0,discs:0,zero:null,zeroL:null,zero1:null,s1L:null,rows2:[],tab:"t"
      };
    },
    instructions:{
      ar:{
        aim:"قياس معامل يونج لمادة عارضة مستطيلة المقطع بطريقة الكابولي: قياس عرض العارضة بالفرجار الفيرنيري وعمقها بالميكرومتر بيدك، وزحلقة العارضة داخل المثبت لضبط طولها الحر وربط مسمار التثبيت، وإنزال المقياس القرصي حتى يلامس نقطة التحميل عند الطرف الحر، وتعليق كتل مشقوقة واحدة فواحدة عند الطرف الحر وقراءة الهبوط عند خمسة أحمال على طول ثابت، ثم رسم الهبوط مقابل الحمل واستخراج معامل يونج من ميل الخط ومقارنته بالقيمة المقبولة للمادة التي تُكشف عند الاستخراج، ثم إعادة ضبط العارضة على الطولين الحرين الآخرين والتحقق من أن الهبوط عند حمل ثابت يتناسب مع مكعب الطول الحر.",
        idea:"حين تُثبّت عارضة منتظمة تثبيتًا تامًا من أحد طرفيها ويُحمّل طرفها الحر بحمل W، تنحني العارضة فيهبط طرفها الحر بمقدار δ = W L³/(3 E I)، حيث L الطول الحر من وجه المثبت إلى نقطة التحميل، وE معامل يونج لمادتها، وI عزم قصور مقطعها حول محور الانحناء، وللمقطع المستطيل I = b d³/12 بضرب العرض b في مكعب العمق d. فالهبوط يتناسب طرديًا مع الحمل عند طول ثابت: رسم δ مقابل W خط مستقيم مارًّا بالأصل، وميله L³/(3EI) يحمل E مقلوبة فيه، فمن الميل والعرض والعمق والطول يخرج معامل يونج كاملًا. ويتناسب الهبوط أيضًا مع مكعب الطول الحر عند حمل ثابت، وهو قانون ثانٍ تتحقق منه بقياسك في المرحلة الثانية. وعلى هذه المنصة يُحسب هبوط العارضة لحظيًا من العلاقة الدقيقة نفسها عند كل حمل وطول ومن أبعاد عارضة جلستك الحقيقية، فقراءة المقياس التي تسجلها قياس جهازك أنت لا رقم جاهز.",
        steps:[
          "ابدأ بالخطوة التمهيدية: الفرجار الفيرنيري ممسك بعرض العارضة b والميكرومتر ممسك بعمقها d. اقرأ العرض: الملليمترات الكاملة على التدريج الرئيسي زائد قسم الفيرنير المطابق في 0.05 mm، واقرأ العمق: الملليمترات وأنصافها على الكم زائد قسم الطارة الواقف على خط الإسناد في 0.01 mm، واكتب القراءتين في خانتيهما واضغط زر «تسجيل العرض والعمق». هذان الرقمان سيدخلان في حساب عزم القصور عند الاستخراج، والعمق بالذات يدخل مكعبًا فاقرأه بعناية مضاعفة.",
          "اضبط الطول الحر للمرحلة الأولى بيدك: العارضة تبدأ على الطول الأوسط من أطوال المنصة الثلاثة ومسمار التثبيت مفكوك. إن أردت تحريكها فاسحب جسم العارضة في المشهد يمينًا ويسارًا أو استعمل زري الزحلقة، وستراها تنزلق داخل كتلة التثبيت ويتغير الرقم L على مسطرة المنصة. والمرحلة الأولى تُعمل على الطول الأوسط تحديدًا، فأبقها عليه.",
          "اربط مسمار التثبيت: المس دائرة المسمار على كتلة التثبيت في المشهد أو اضغط زر ربط المسمار، فيدور المسمار ويتحول لونه ويصبح التثبيت تامًا: لا هبوط ولا دوران عند الطرف المربوط. قبل هذا الربط ترفض المنصة أي تسجيل، لأن علاقة الكابولي مبنية على هذا التثبيت التام، وأي انزلاق أثناء التحميل يفسد القياس.",
          "أنزل المقياس القرصي بيدك: اسحب جسم المقياس في المشهد إلى أسفل حتى يلامس طرف مكبسه سطح العارضة عند نقطة التحميل عند الطرف الحر، أو اضغط زر إنزال المقياس. قبل هذا التلامس يكون المكبس في الهواء والمقياس عند الصفر ويرفض أي تسجيل، وبعده تستقر إبرته على قراءة صفر صغيرة هي انضغاط المكبس الابتدائي.",
          "سجّل قراءة الصفر عند هذا الطول: بلا أي كتلة على العلّاقة، اقرأ المقياس القرصي على وجهه المكبّر أسفل المشهد (الملليمترات الكاملة على العدّاد الصغير الداخلي زائد أقسام الإبرة الكبيرة في 0.01 mm) واكتب القراءة في خانة القراءة ثم اضغط زر تسجيل قراءة الصفر. الهبوط عند أي حمل وعند هذا الطول هو قراءته ناقص قراءة الصفر هذه.",
          "علّق الكتلة الأولى بيدك: المس قرصًا من صينية الكتل في المشهد أو اضغط زر تعليق كتلة، فينتقل قرص 0.5 kg إلى العلّاقة عند الطرف الحر، وتنحني العارضة قليلًا (الانحناء مكبّر في المشهد أربع مرات لتراه) وتتحرك إبرة المقياس إلى قراءة جديدة محسوبة لحظيًا من علاقة الكابولي الدقيقة. انتظر استقرار الإبرة قبل القراءة، ثم اقرأ القراءة واكتبها واضغط زر تسجيل صف الحمل، وكرر حتى تسجّل صفوف الأحمال الخمسة: كتل 0.5 و1.0 و1.5 و2.0 و2.5 kg، أي أحمال W من 4.905 إلى 24.525 N. لا يقبل التسجيل حملًا سجّلته من قبل، والمس الأقراص على العلّاقة في المشهد أو زر الإزالة إن أردت فك كتلة.",
          "ابدأ المرحلة الثانية، قانون الطول: فكّ الكتل كلها واحدة فواحدة حتى تفرغ العلّاقة، وفكّ مسمار التثبيت، وازحلق العارضة بيدك إلى أحد الطولين الآخرين، واربط المسمار، وأنزل المقياس على نقطة التحميل الجديدة وسجّل قراءة صفر هذا الطول بلا حمل، ثم علّق كتلتين بالضبط (الحمل الثابت 1.0 kg) واقرأ المقياس وسجّل صف الطول. كرر ذلك كله على الطول الثالث المتبقي، فتحصل على هبوط الحمل الثابت نفسه على الأطوال الثلاثة.",
          "افتح تبويب «الرسم والاستخراج» ولاحظ نقاط الهبوط مقابل الحمل من جدولك وهي تصطف على خط مستقيم مارًّا بالأصل، واقرأ خطوات الميل الصريحة من مجاميع صفوفك، ثم حساب عزم القصور I = b d³/12 من عرضك وعمقك المسجلين، ثم E = L³/(3 I slope)، وقارن بمعامل يونج المقبول لمادة عارضتك التي تُكشف عند الاستخراج ونسبة خطئك. واقرأ فحص قانون الطول: نسبة هبوط كل طول آخر إلى هبوط طول المرحلة الأولى عند الحمل الثابت مقابل نسبة مكعبي الطولين وانحرافهما. ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من كل صف في المرحلة الأولى تحسب المنصة الهبوط δ بطرح قراءة الصفر من قراءة الحمل عند طول المرحلة الأولى، وترسم δ مقابل الحمل W فتقع نقاطك على خط مستقيم مارًّا بالأصل ميله L³/(3EI). ويُحسب الميل أمامك بخطوته الصريحة من مجاميع صفوفك: الميل يساوي مجموع (W في δ) مقسومًا على مجموع (W تربيع). ثم يُحسب عزم القصور من قراءتيك المسجلتين في الخطوة التمهيدية: I = b d³/12 بعد التحويل إلى المتر، ومنه E = L³/(3 I slope) بالباسكال ويُعرض بالجيجا باسكال، ويُقارن بالقيمة المقبولة لمادة عارضتك التي تُكشف عند الاستخراج وتُعرض نسبة خطئك. وفحص قانون الطول مقارنة مستقلة صغيرة لكل طول آخر: نسبة هبوطه المقاسة عند الحمل الثابت إلى هبوط طول المرحلة الأولى عند الحمل نفسه، مقابل نسبة مكعبي الطولين المحسوبة، ويُعرض انحرافهما النسبي.",
        watch:"أخطاء شائعة: محاولة التسجيل ومسمار التثبيت مفكوك: المنصة ترفضها لأن العارضة غير المربوطة قد تنزلق أو تدور عند المثبت فتضيف هبوطًا ليس من الانحناء. وقراءة المقياس القرصي من القرص الكبير وحده ونسيان الملليمترات الكاملة على العدّاد الصغير الداخلي، فتضيع ملليمترات كاملة من القراءة. وخلط العرض بالعمق عند كتابة قراءتي الخطوة التمهيدية: العمق هو البعد الرأسي الصغير الذي يقيسه الميكرومتر، وهو الذي يدخل مكعبًا في عزم القصور، فخطأ 0.01 mm فيه وحده يكلّف نحو ثلاثة أمثاله نسبة مئوية في E. وتغيير الطول الحر في المرحلة الثانية دون تسجيل قراءة صفر جديدة عند الطول الجديد: نقطة التحميل انتقلت والمقياس أُعيد إنزاله، فصفر الطول القديم لا يصلح. وتعليق حمل غير الكتلتين في صفوف المرحلة الثانية: قانون الطول لا يظهر إلا عند حمل واحد ثابت تقارن به الأطوال كلها. وقراءة المقياس والإبرة ما زالت تتحرك بعد تعليق كتلة مباشرة: انتظر استقرارها."
      },
      en:{
        aim:"To measure Young's modulus of the material of a beam of rectangular section by the cantilever method: measuring the breadth of the beam with the vernier caliper and its depth with the micrometer by hand, sliding the beam through the clamp to set its free length and tightening the clamp screw, lowering the dial gauge until it touches the load point at the free end, hanging slotted masses one by one at the free end and reading the depression at five loads at a fixed length, then plotting the depression against the load, extracting Young's modulus from the slope of the line and comparing it with the accepted value for the material, revealed at extraction, then resetting the beam at the two other free lengths and verifying that the depression at a fixed load is proportional to the cube of the free length.",
        idea:"When a uniform beam is clamped completely at one of its ends and its free end is loaded with a load W, the beam bends and its free end is depressed by delta = W L cubed / (3 E I), where L is the free length from the face of the clamp to the load point, E is Young's modulus of its material, and I is the second moment of area of its section about the bending axis, and for a rectangular section I = b d cubed / 12, the breadth b times the cube of the depth d. The depression is therefore directly proportional to the load at a fixed length: plotting delta against W gives a straight line through the origin whose slope, L cubed / (3 E I), carries E inverted in it, so Young's modulus comes out whole from the slope, the breadth, the depth and the length. The depression is also proportional to the cube of the free length at a fixed load, and this second law is what you verify with your own measurements in the second stage. On this bench the depression of the beam is computed live from this same exact relation at every load and length and from the true dimensions of your session's beam, so the gauge reading you record is your own instrument's measurement, not a ready-made number.",
        steps:[
          "Begin with the preliminary step: the vernier caliper is holding the breadth b of the beam and the micrometer is holding its depth d. Read the breadth: the whole millimetres on the main scale plus the coinciding vernier division times 0.05 mm. Read the depth: the millimetres and half millimetres on the sleeve plus the thimble division standing on the datum line times 0.01 mm. Type the two readings into their boxes and press the record breadth and depth button. These two numbers will enter the second moment of area at extraction, and the depth in particular enters cubed, so read it with double care.",
          "Set the free length of the first stage by hand: the beam starts at the middle of the three bench lengths with the clamp screw loose. If you want to move it, drag the body of the beam in the scene to the right or left, or use the two slide buttons, and you will see it slip through the clamp block while the number L changes on the bench scale. The first stage is worked at the middle length exactly, so keep it there.",
          "Tighten the clamp screw: touch the screw circle on the clamp block in the scene or press the tighten screw button, and the screw turns, changes colour and the clamping becomes complete: no sinking and no rotation at the fixed end. Before this tightening the bench refuses any recording, because the cantilever relation is built on this complete clamping, and any slipping during loading corrupts the measurement.",
          "Lower the dial gauge by hand: drag the body of the gauge in the scene downward until the tip of its plunger touches the surface of the beam at the load point at the free end, or press the lower the gauge button. Before this contact the plunger is in the air, the gauge stands at zero and any recording is refused; after it, its needle settles on a small zero reading, the initial compression of the plunger.",
          "Record the zero reading at this length: with no mass on the hanger, read the dial gauge on its enlarged face below the scene (the whole millimetres on the small inner counter plus the divisions of the large needle times 0.01 mm), type the reading into the reading box and press the record zero reading button. The depression at any load and at this length is its reading minus this zero reading.",
          "Hang the first mass by hand: touch a disc on the mass tray in the scene or press the hang a mass button, and a 0.5 kg disc moves onto the hanger at the free end, the beam bends slightly (the bending is magnified four times in the scene so you can see it) and the needle of the gauge moves to a new reading computed live from the exact cantilever relation. Wait for the needle to settle before reading, then read the reading, type it and press the record row button, and repeat until you have recorded the rows of the five loads: masses of 0.5, 1.0, 1.5, 2.0 and 2.5 kg, that is loads W from 4.905 to 24.525 N. A load you have already recorded is not accepted again, and you can touch the discs on the hanger in the scene or use the remove button to take a mass off.",
          "Begin the second stage, the length law: remove all the masses one by one until the hanger is empty, loosen the clamp screw, slide the beam by hand to one of the two other lengths, tighten the screw, lower the gauge onto the new load point and record the zero reading of this length with no load, then hang exactly two masses (the fixed load of 1.0 kg), read the gauge and record the row for the length. Repeat all of that at the remaining third length, and you will hold the depression of the same fixed load at all three lengths.",
          "Open the graph and extraction tab and watch the points of depression against load from your table line up on a straight line through the origin, and read the explicit slope steps from the sums of your rows, then the computation of the second moment of area I = b d cubed / 12 from your recorded breadth and depth, then E = L cubed / (3 I slope), and compare with the accepted Young's modulus of your beam's material, revealed at extraction, and your percentage error. Then read the length law check: the ratio of the depression at each other length to the depression at the length of the first stage at the fixed load, against the ratio of the cubes of the lengths and their deviation. Then press the finish button to end the experiment and save your result."
        ],
        extract:"From each row of the first stage the bench computes the depression delta by subtracting the zero reading from the load reading at the length of the first stage, and plots delta against the load W so your points fall on a straight line through the origin whose slope is L cubed / (3 E I). The slope is computed in front of you with its explicit step from the sums of your rows: the slope equals the sum of (W times delta) divided by the sum of (W squared). Then the second moment of area is computed from your two readings recorded in the preliminary step: I = b d cubed / 12 after conversion to metres, and from it E = L cubed / (3 I slope) in pascals, displayed in gigapascals, compared with the accepted value for your beam's material, revealed at extraction, and your percentage error is shown. The length law check is a separate small comparison for each other length: the ratio of its measured depression at the fixed load to the depression at the length of the first stage at the same load, against the computed ratio of the cubes of the lengths, with their relative deviation displayed.",
        watch:"Common mistakes: trying to record with the clamp screw loose: the bench refuses it because an untightened beam may slip or rotate at the clamp and add a depression that is not bending. Reading the dial gauge from the large dial alone and forgetting the whole millimetres on the small inner counter, losing whole millimetres from the reading. Swapping the breadth and the depth when typing the two readings of the preliminary step: the depth is the small vertical dimension that the micrometer measures, and it is the one that enters cubed in the second moment of area, so an error of 0.01 mm in it alone costs about three times its percentage in E. Changing the free length in the second stage without recording a fresh zero reading at the new length: the load point has moved and the gauge has been lowered again, so the zero of the old length will not do. Hanging anything other than the two masses in the rows of the second stage: the length law only appears at one fixed load against which all the lengths are compared. And reading the gauge while the needle is still moving just after hanging a mass: wait for it to settle."
      }
    }
  }
});

/* Register the batch 29 builder with the existing bench engine. */
LAB_BENCH_BUILDERS[68]=buildCtBench;
