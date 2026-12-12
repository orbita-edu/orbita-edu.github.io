
"use strict";
/* ---------- Exp 69 readings table, graph and extraction ---------- */
function twExtract(session){
  const b=session.bench,rows=session.rows;
  if(rows.length<3||!b.dims)return null;
  const g=n=>rows.find(x=>x.rings===n);
  const r0=g(0),r1=g(1),r2=g(2);
  if(!r0||!r1||!r2)return null;
  const T0=r0.T,T1=r1.T,T2=r2.T;
  const d1=T1*T1-T0*T0,d2=T2*T2-T1*T1,dmean=(d1+d2)/2;
  if(!(dmean>0))return {bad:true,T0:T0,T1:T1,T2:T2,d1:d1,d2:d2};
  const c=4*Math.PI*Math.PI*LAB_TW.IRING/dmean;
  const r=b.dims.D/2000;
  const eta=2*b.s1L*c/(Math.PI*Math.pow(r,4));
  return {T0:T0,T1:T1,T2:T2,d1:d1,d2:d2,dmean:dmean,c:c,r:r,eta:eta,errEta:Math.abs(eta-b.mat.eta)/b.mat.eta*100};
}
function paintTwData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#twPaneT"),pG=stage.querySelector("#twPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const cfgName=n=>n===0?T("القرص وحده","Bare disc"):n===1?T("بحلقة واحدة","One ring"):T("بحلقتين","Two rings");
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("سلك أطواله الحرة على المنصة ","A wire whose free lengths on the bench are ")}<b dir="ltr">${LAB_TW.LS.map(v=>v.toFixed(2)).join(" / ")} m</b>${T("، وحلقتان كل واحدة كتلتها "," and two rings each of mass ")}<b dir="ltr">${LAB_TW.RINGM.toFixed(3)} kg</b>${T(" ونصف قطرها الداخلي "," and inner radius ")}<b dir="ltr">${(LAB_TW.RINGA*1000).toFixed(0)} mm</b>${T(" والخارجي "," and outer radius ")}<b dir="ltr">${(LAB_TW.RINGB*1000).toFixed(0)} mm</b>${T("، فعزم قصور الحلقة الواحدة حول محور السلك "," so the moment of inertia of one ring about the wire axis is ")}<b dir="ltr">I = ${LAB_TW.IRING.toFixed(6)} kg·m²</b>${b.dims?T("، وسجّلت من قراءتك قطر السلك ","; you recorded from your reading the diameter of the wire ")+`<b dir="ltr">D = ${b.dims.D.toFixed(2)} mm</b>`+T(" فنصف قطره "," so its radius is ")+`<b dir="ltr">r = ${(b.dims.D/2).toFixed(3)} mm</b>`+T(". ولكل صف الزمن الدوري T هو زمن عشر ذبذبات مقسومًا على عشرة.",". For each row the period T is the time of ten oscillations divided by ten."):T(". لم تسجّل قطر السلك بعد من الخطوة التمهيدية.",". You have not recorded the diameter of the wire yet from the preliminary step.")}</p>`;
  if(b.s1L!=null){
    th+=`<p class="small" style="margin:8px 0 0">${T("طول المرحلة الأولى: ","Length of the first stage: ")}<b dir="ltr">L = ${b.s1L.toFixed(2)} m</b></p>`;
  }
  if(!rows.length){
    th+=`<p class="small" style="margin:8px 0 0">${T("لا صفوف بعد: سجّل قطر السلك، واربط الظرف على الطول الأوسط، ولفّ القرص وأفلته، وأوقف الساعة عند عشر ذبذبات كاملة، وسجّل صف كل تشكيلة: القرص وحده ثم بحلقة ثم بحلقتين.","No rows yet: record the diameter of the wire, lock the chuck at the middle length, twist the disc and release it, stop the watch at ten complete oscillations, and record the row of each configuration: the bare disc, then with one ring, then with two rings.")}</p>`;
  }else{
    const body=rows.map(r=>{const i=rows.indexOf(r);return `<tr><td>${cfgName(r.rings)}</td><td dir="ltr">${(r.rings*LAB_TW.IRING).toFixed(6)}</td><td dir="ltr">${r.t.toFixed(2)}</td><td dir="ltr">${r.T.toFixed(3)}</td><td dir="ltr">${(r.T*r.T).toFixed(4)}</td><td><button type="button" class="btn ghost sm" data-del="${i}">${T("حذف","Delete")}</button></td></tr>`;}).join("");
    th+=`<h4 style="margin:10px 0 6px">${T("صفوف المرحلة الأولى: الأزمنة الدورية للتشكيلات الثلاث على طول ثابت","Rows of the first stage: the periods of the three configurations at a fixed length")}</h4><table class="tt"><thead><tr><th>${T("التشكيلة","Configuration")}</th><th>${T("عزم القصور المضاف ΔI (kg·m²)","Added inertia ΔI (kg·m²)")}</th><th>${T("زمن 10 ذبذبات (s)","Time of 10 osc. (s)")}</th><th>${T("T (s)","T (s)")}</th><th>${T("T² (s²)","T² (s²)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(b.rows2.length){
    const ref=rows.find(r=>r.rings===2);
    const body2=b.rows2.map(r=>{
      const pred=b.s1L!=null?Math.sqrt(r.L/b.s1L):0;
      const meas=ref?r.T/ref.T:0;
      const dev=pred>0?Math.abs(meas-pred)/pred*100:0;
      return `<tr><td dir="ltr">${r.L.toFixed(2)}</td><td dir="ltr">${r.t.toFixed(2)}</td><td dir="ltr">${r.T.toFixed(3)}</td><td dir="ltr">${meas.toFixed(3)}</td><td dir="ltr">${pred.toFixed(3)}</td><td dir="ltr">${dev.toFixed(2)}%</td></tr>`;
    }).join("");
    th+=`<h4 style="margin:10px 0 6px">${T("صف المرحلة الثانية: قانون الطول بتشكيلة الحلقتين","Row of the second stage: the length law with the two-ring configuration")}</h4><table class="tt"><thead><tr><th>${T("الطول L (m)","Length L (m)")}</th><th>${T("زمن 10 ذبذبات (s)","Time of 10 osc. (s)")}</th><th>${T("T (s)","T (s)")}</th><th>${T("نسبة الزمنين المقاسة","Measured period ratio")}</th><th>${T("جذر نسبة الطولين","Square root of the length ratio")}</th><th>${T("الانحراف","Deviation")}</th></tr></thead><tbody>${body2}</tbody></table>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${T("حالة بوابات الاستخراج: سجّلت ","Extraction gate status: you have recorded ")}${AR(rows.length)}${T(" من ثلاث تشكيلات في المرحلة الأولى (القرص وحده وبحلقة وبحلقتين)، و"," of the three configurations of the first stage (bare disc, one ring and two rings), and ")}${AR(b.rows2.length)}${T(" من صف الطول الآخر في المرحلة الثانية بتشكيلة الحلقتين."," of the one row of the other length in the second stage with the two-ring configuration.")}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-del]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.del,1);paintTwData(session);});
  /* ----- graph and extraction pane ----- */
  let out="";
  if(rows.length>=2){
    const pts=rows.map(r=>({x:r.rings*LAB_TW.IRING,y:r.T*r.T})).sort((a,z)=>a.x-z.x);
    const maxY=Math.max.apply(null,rows.map(r=>r.T*r.T));
    const ex0=twExtract(session);
    out+=labPlot12(pts,{prefix:"twG",aria:T("رسم مربع الزمن الدوري مقابل عزم القصور المضاف من صفوفك، مع خط الارتفاع الثابت عند اكتمال التشكيلات الثلاث","Graph of the squared period against the added moment of inertia from your rows, with the line of constant rise once the three configurations are complete"),xTitle:T("عزم القصور المضاف ΔI (×10⁻³ kg·m²)","Added moment of inertia ΔI (x10-3 kg m2)"),yTitle:T("مربع الزمن الدوري T² (s²)","Squared period T2 (s2)"),xMin:0,yMin:0,xMax:0.018,yMax:Math.max(4,Math.ceil(maxY+1)),fit:(ex0&&!ex0.bad)?{slope:ex0.dmean/LAB_TW.IRING,inter:ex0.T0*ex0.T0}:null,xFmt:v=>(v*1000).toFixed(1),yFmt:v=>v.toFixed(1)});
  }
  if(rows.length<3){
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تسجّل التشكيلات الثلاث كلها في المرحلة الأولى على الطول الأوسط (القرص وحده، وبحلقة واحدة، وبحلقتين)، لأن ثابت الالتواء يخرج من ارتفاع مربع الزمن عند كل حلقة معلومة، وبارتفاع واحد وحده لا يثبت أن الارتفاعين متساويان ولا يُحذف عزم القرص بثقة. ولاحظ أن استخراج η يحتاج أيضًا قطر سلكك المسجل من الخطوة التمهيدية، فبدونه لا يُعرف نصف القطر الذي يدخل أس أربعة. وبعد الاستخراج تبقى المرحلة الثانية: صف تشكيلة الحلقتين على أحد الطولين الآخرين للتحقق من قانون جذر الطول.","The extraction unlocks when you record all three configurations of the first stage at the middle length (the bare disc, with one ring, and with two rings), because the torsion constant comes out of the rise of the squared period at each known ring, and with a single rise alone it is not established that the two rises are equal, nor is the disc inertia eliminated with confidence. Note that extracting eta also needs your recorded diameter of the wire from the preliminary step, for without it the radius that enters to the fourth power is not known. After the extraction the second stage remains: the row of the two-ring configuration at one of the two other lengths, verifying the square root length law.")}</p>`;
    pG.innerHTML=out;return;
  }
  const ex=twExtract(session);
  if(!ex||ex.bad){
    out+=`<p class="small" style="margin:8px 0 0">${T("صفوفك الحالية لا تعطي ارتفاعًا موجبًا لمربع الزمن عند إضافة الحلقات: راجع الجدول، فالصف الشاذ هو غالبًا توقيت أُوقف قبل العاشرة أو بعدها، واحذفه أو أعد قياسه بتوقيت أدق عند إتمام الذبذبة العاشرة.","Your current rows do not give a positive rise of the squared period on adding the rings: review the table, for the row off the line is most likely a timing stopped before or after the tenth oscillation; delete it or remeasure it with a more accurate stop at the completion of the tenth oscillation.")}</p>`;
    pG.innerHTML=out;return;
  }
  const etaGpa=ex.eta/1e9;
  const matName=LANG==="en"?b.mat.en:b.mat.ar;
  const ref=rows.find(r=>r.rings===2);
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("عزم قصور الحلقة الواحدة من بياناتها المعلنة: I = ½ m (a² + b²)","The moment of inertia of one ring from its stated data: I = 1/2 m (a squared + b squared)")}</span><b dir="ltr">${LAB_TW.IRING.toFixed(6)} kg·m²</b></div>
     <div class="lab-xrow"><span>${T("مربع الزمن الدوري للقرص وحده من صفك","The squared period of the bare disc from your row")}</span><b dir="ltr">${(ex.T0*ex.T0).toFixed(4)} s²</b></div>
     <div class="lab-xrow"><span>${T("ومربعه بحلقة واحدة ثم بحلقتين من صفيك","And its square with one ring then with two rings from your rows")}</span><b dir="ltr">${(ex.T1*ex.T1).toFixed(4)} / ${(ex.T2*ex.T2).toFixed(4)} s²</b></div>
     <div class="lab-xrow"><span>${T("زيادتا المربع: Δ1 = T² بحلقة ناقص T² للقرص وحده، وΔ2 = T² بحلقتين ناقص T² بحلقة","The two rises of the square: delta 1 = T squared with a ring minus T squared of the bare disc, and delta 2 = T squared with two rings minus T squared with one ring")}</span><b dir="ltr">${ex.d1.toFixed(4)} / ${ex.d2.toFixed(4)} s²</b></div>
     <div class="lab-xrow"><span>${T("متوسط الزيادتين لكل حلقة Δ (ولاحظ أن عزم قصور القرص اختفى من الفروق تمامًا)","The mean of the two rises per ring, delta (and note that the moment of inertia of the disc has vanished from the differences entirely)")}</span><b dir="ltr">${ex.dmean.toFixed(4)} s²</b></div>
     <div class="lab-xrow"><span>${T("ثابت الالتواء: c = 4π² × عزم الحلقة ÷ Δ","The torsion constant: c = 4 pi squared x ring moment of inertia / delta")}</span><b dir="ltr">${ex.c.toFixed(4)} N·m/rad</b></div>
     <div class="lab-xrow"><span>${T("نصف قطر السلك من قراءتك: r = D ÷ 2","The radius of the wire from your reading: r = D / 2")}</span><b dir="ltr">${(ex.r*1000).toFixed(3)} mm</b></div>
     <div class="lab-xrow"><span>${T("معامل الجساءة: η = 2Lc ÷ (π r⁴) على طول المرحلة الأولى","The rigidity modulus: eta = 2 L c / (pi r to the fourth) at the length of the first stage")}</span><b dir="ltr">${etaGpa.toFixed(2)} GPa</b></div>
     <div class="lab-xrow"><span>${T("مادة سلكك تُكشف الآن: ","Your wire's material is revealed now: ")}${matName}${T("، وقيمتها المقبولة لمعامل الجساءة"," and its accepted value of the rigidity modulus")}</span><b dir="ltr">${b.mat.gpa} GPa</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في η","Your percentage error in eta")}</span><b dir="ltr">${ex.errEta.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${ex.errEta<=3.5?T("حكم الاستخراج: معامل الجساءة المستخرج من فروق مربعات أزمنتك يطابق القيمة المقبولة لمادة سلكك ضمن حد الدقة المطلوب (3.5٪)، وزيادتا المربع عند الحلقتين متساويتان تقريبًا كما يجب أن تكونا.","Extraction verdict: the rigidity modulus extracted from the differences of your squared periods matches the accepted value for your wire's material within the required accuracy bound (3.5%), and the two rises of the square at the two rings are nearly equal, as they must be."):T("حكم الاستخراج: معامل الجساءة المستخرج أبعد من حد الدقة المطلوب (3.5٪) عن القيمة المقبولة: راجع صفوفك وقراءة الميكرومتر، فالصف الشاذ هو غالبًا توقيت أُوقف عند غير العاشرة، وخطأ قسم واحد في قطر السلك وحده يكلّف نحو 2٪ لأن نصف القطر يدخل أس أربعة.","Extraction verdict: the extracted rigidity modulus is farther than the required accuracy bound (3.5%) from the accepted value: review your rows and your micrometer reading, for the row off the line is most likely a timing stopped at other than the tenth oscillation, and an error of a single division in the diameter of the wire alone costs about 2% because the radius enters to the fourth power.")}</p>`;
  if(ref&&b.rows2.length){
    const lines2=b.rows2.map(r=>{
      const pred=Math.sqrt(r.L/b.s1L),meas=r.T/ref.T,dev=Math.abs(meas-pred)/pred*100;
      return `<div class="lab-xrow"><span>${T("قانون الطول على L = ","Length law at L = ")}${r.L.toFixed(2)}${T(" m: نسبة الزمنين المقاسة "," m: the measured period ratio is ")}${meas.toFixed(3)}${T(" مقابل جذر نسبة الطولين "," against the square root of the ratio of the lengths ")}${pred.toFixed(3)}${T("، والانحراف "," and the deviation is ")}${dev.toFixed(2)}%</span></div>`;
    }).join("");
    out+=`<div class="lab-extract" style="margin-top:10px">${lines2}</div>
   <p class="small" style="margin:10px 0 0">${T("فحص قانون الطول: عند التشكيلة نفسها (الحلقتان) قارنت المنصة نسبة زمن الطول الجديد إلى زمن طول المرحلة الأولى بجذر نسبة الطولين، فاتفاقهما ضمن بضعة أعشار في المئة يثبت أن الزمن الدوري يتناسب مع الجذر التربيعي لطول السلك، لأن ثابت الالتواء نفسه يتناسب عكسيًا مع الطول.","Length law check: at the same configuration (the two rings) the bench compared the ratio of the period at the new length to the period at the length of the first stage with the square root of the ratio of the lengths, and their agreement within a few tenths of a percent proves that the period is proportional to the square root of the length of the wire, because the torsion constant itself is inversely proportional to the length.")}</p>`;
  }
  if(b.rows2.length<1){
    out+=`<p class="small" style="margin:10px 0 0">${T("يبقى فحص قانون الطول قبل الإنهاء: على المنصة، فكّ الظرف، وازحلق السلك إلى أحد الطولين الآخرين، واربط الظرف، وضع الحلقتين على القرص، ولفّه وأفلته ووقّت عشر ذبذبات وسجّل صف الطول.","The length law check remains before finishing: at the bench, unlock the chuck, slide the wire to one of the two other lengths, lock the chuck, place the two rings on the disc, twist it, release it, time ten oscillations and record the row for this length.")}</p>`;
  }
  const score=Math.max(0,Math.min(100,Math.round(100-10*ex.errEta)));
  out+=`<button class="btn primary block" id="twFinish" style="margin-top:12px;min-height:52px" ${session.finished||b.rows2.length<1?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#twFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished||b.rows2.length<1)return;
    session.finished=true;fb.disabled=true;
    const r2=b.rows2[0];
    const pred=Math.sqrt(r2.L/b.s1L),meas=r2.T/ref.T,dev=Math.abs(meas-pred)/pred*100;
    const explain=T(
      "قست معامل جساءة سلك بالالتواء بيدك: قست قطره بالميكرومتر فكان "+AR(b.dims.D.toFixed(2))+" mm فنصف قطره "+AR((b.dims.D/2).toFixed(3))+" mm، وزحلقت الظرف السفلي بنفسك حتى طول المرحلة الأولى "+AR(b.s1L.toFixed(2))+" m وربطته، ولففت القرص بسحبه إلى زاوية وأفلته، ووقّتّ عشر ذبذبات كاملة بساعة الإيقاف عند التشكيلات الثلاث: القرص وحده ثم بحلقة ثم بحلقتين. ومن فروق مربعات أزمنتك جاءت زيادتا المربع "+AR(ex.d1.toFixed(4))+" و"+AR(ex.d2.toFixed(4))+" s² ومتوسطهما "+AR(ex.dmean.toFixed(4))+" s²، فخرج ثابت الالتواء c = "+AR(ex.c.toFixed(4))+" N·m/rad وقد اختفى عزم قصور القرص المجهول من الحساب كله، ثم خرج η = "+AR(etaGpa.toFixed(2))+" GPa بنسبة خطأ "+AR(ex.errEta.toFixed(2))+"٪ عن القيمة المقبولة لمادة سلكك ("+matName+") وهي "+AR(b.mat.gpa)+" GPa وكُشفت عند الاستخراج. ثم أعدت التوقيت بتشكيلة الحلقتين على الطول "+AR(r2.L.toFixed(2))+" m فجاء انحراف نسبة زمنيك عن جذر نسبة الطولين "+AR(dev.toFixed(2))+"٪، فثبت قانون الجذر التربيعي للطول بقياسك أنت. الدرس: فرقان بين مربعات أزمنة يحذفان مجهولًا كاملًا من التجربة، وأدق خطوة فيها كانت قراءة قطر سلك لا يتجاوز 2.40 mm لأن نصفه يدخل أس أربعة.",
      "You measured the rigidity modulus of a wire by torsion by hand: you measured its diameter with the micrometer as "+b.dims.D.toFixed(2)+" mm, so its radius is "+(b.dims.D/2).toFixed(3)+" mm, slid the lower chuck yourself to the first stage length of "+b.s1L.toFixed(2)+" m and locked it, twisted the disc by dragging it to an angle and releasing it, and timed ten complete oscillations with the stopwatch at the three configurations: the bare disc, then with one ring, then with two rings. From the differences of your squared periods, the two rises came out as "+ex.d1.toFixed(4)+" and "+ex.d2.toFixed(4)+" s squared with a mean of "+ex.dmean.toFixed(4)+" s squared, giving the torsion constant c = "+ex.c.toFixed(4)+" N m per radian, with the unknown moment of inertia of the disc vanished from the whole calculation, and then eta = "+etaGpa.toFixed(2)+" GPa with a percentage error of "+ex.errEta.toFixed(2)+"% against the accepted value for your wire's material ("+matName+"), "+b.mat.gpa+" GPa, revealed at extraction. Then you retimed the two-ring configuration at the length "+r2.L.toFixed(2)+" m, and the deviation of your period ratio from the square root of the length ratio came out "+dev.toFixed(2)+"%, proving the square root length law by your own measurement. The lesson: two differences between squared periods eliminate a whole unknown from the experiment, and its most delicate step was reading the diameter of a wire no thicker than 2.40 mm, because its half enters to the fourth power.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Batch 30 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 69: THE RIGIDITY MODULUS BY TORSION. A uniform
     wire is clamped at the top and carries a heavy disc at its
     lower end; the learner first measures the wire diameter
     with the kit micrometer, then slides the lower chuck by
     hand to set the free length on the bench scale and locks
     it (recording is refused while the chuck is loose), places
     two known rings on the disc by hand one by one, and for
     each configuration (bare disc, one ring, two rings) drags
     the disc to a starting angle and releases it, timing ten
     complete torsional oscillations with the hand stopwatch
     while the amplitude visibly decays. The differences of the
     squared periods eliminate the unknown disc inertia and
     give the torsion constant c = 4 pi^2 I_ring / mean rise,
     and eta = 2 L c / (pi r^4) with the learner's own radius,
     compared with the session material revealed at
     extraction. In stage 2 the learner resets the wire at one
     other length and retimes the two-ring configuration,
     verifying that the period scales with the square root of
     the length. Distinct from experiments 67 and 68: there a
     static bending slope carried Young's modulus; here a
     dynamic period difference carries the rigidity modulus,
     and the delicate reading is a wire radius entering to the
     fourth power rather than a beam depth entering cubed. */
  69:{
    n:69,kind:"bench",
    formula:"T = 2\\pi\\sqrt{\\frac{I}{c}},\\quad c = \\frac{\\pi\\eta r^4}{2L}",
    init(session){
      const M=LAB_TW.MATS[ri(0,LAB_TW.MATS.length-1)];
      session.bench={
        mat:M,
        DT:2.20+ri(0,20)*0.01,
        I0:0.0096+ri(0,8)*0.0001,
        dims:null,Lidx:1,locked:false,rings:0,phase:"ready",twist:0,th0:0,Tcur:0,swingT0:0,count:0,stopCount:null,watch:{state:"idle",t0:0,total:null},s1L:null,rows2:[],tab:"t"
      };
    },
    instructions:{
      ar:{
        aim:"قياس معامل الجساءة (معامل القص) η لمادة سلك معدني منتظم بطريقة الالتواء: قياس قطر السلك بالميكرومتر بيدك وتسجيله، وضبط طول السلك الحر بزحلقة الظرف السفلي على مسطرة المنصة وربطه، ووضع حلقات معلومة الكتلة ونصفَي القطر على قرص معلّق في طرف السلك واحدة فواحدة، ولفّ القرص بسحبه إلى زاوية بداية وإفلاته، وتوقيت عشر ذبذبات التوائية كاملة بساعة الإيقاف عند ثلاث تشكيلات: القرص وحده ثم بحلقة ثم بحلقتين، ثم حذف عزم قصور القرص المجهول من فروق مربعات الأزمنة الدورية واستخراج ثابت الالتواء ومعامل الجساءة ومقارنته بالقيمة المقبولة لمادة السلك التي تُكشف عند الاستخراج، ثم إعادة التوقيت على طول آخر للسلك والتحقق من أن الزمن الدوري يتناسب مع الجذر التربيعي للطول.",
        idea:"حين يُلفّ قرص معلّق بسلك زاوية صغيرة ويُفلت، يذبذب التوائيًا بزمن دوري T = 2π√(I/c)، وفيه I عزم قصور القرص وما عليه حول محور السلك، وc ثابت الالتواء للسلك نفسه: c = π η r⁴/(2L) لطول L ونصف قطر r ومعامل جساءة η. والمشكلة أن عزم قصور القرص مجهول، فلا يخرج c من زمن واحد. لكن بتربيع العلاقة: T² = 4π²I/c، فكل زيادة معلومة في عزم القصور ΔI ترفع مربع الزمن بالمقدار الثابت نفسه 4π²ΔI/c مهما كان عزم القرص الأصلي. فبإضافة حلقة معلومة عزم قصورها تمامًا من كتلتها ونصفَي قطرها ثم حلقة ثانية مثلها، تحصل على زيادتين متساويتين في T²، ومتوسطهما يعطي c مباشرة وقد اختفى عزم القرص من الحساب، ومن c يخرج η = 2Lc/(π r⁴). ولاحظ أن نصف القطر يدخل أس أربعة: هو أدق قياس في التجربة كلها. وعلى هذه المنصة تُحسب الذبذبة لحظيًا من العلاقة الدقيقة نفسها عند كل تشكيلة وطول، وسعتها تخمد تدريجيًا بينما يبقى زمنها ثابتًا، فزمنك المقاس لعشر ذبذبات قياسك أنت لا رقم جاهز.",
        steps:[
          "ابدأ بالخطوة التمهيدية: الميكرومتر ممسك بقطر السلك D. اقرأه بعناية: الملليمترات وأنصافها على الكم زائد قسم الطارة الواقف على خط الإسناد في 0.01 mm، واكتب قراءتك في خانة القطر واضغط زر تسجيل القطر. نصف القطر الذي سيدخل في الاستخراج هو نصف قراءتك هذه، وسيدخل أس أربعة، فغلطة قسم واحد في الطارة تكلّف نحو 2٪ كاملة في النتيجة عند الأسلاك الرفيعة.",
          "اضبط طول السلك للمرحلة الأولى بيدك: السلك يبدأ على الطول الأوسط 0.50 m من أطوال المنصة الثلاثة (0.40 و0.50 و0.60 m) والظرف السفلي مفكوك. إن أردت تحريكه فاسحب الظرف في المشهد لأعلى أو لأسفل أو استعمل رقائق الأطوال، وسترى السلك يطول أو يقصر ويتغير الرقم L على مسطرته. المرحلة الأولى تُعمل على الطول الأوسط تحديدًا، فأبقِ السلك عليه.",
          "اربط الظرف السفلي: المس الظرف في المشهد أو اضغط زر ربط الظرف، فيتحول لونه ويُثبَّت طول السلك تمامًا. قبل هذا الربط ترفض المنصة أي تسجيل، لأن طولًا غير مثبت قد ينزلق أثناء الذبذبة فيتغير ثابت الالتواء في وسط التوقيت ويفسد الصف.",
          "اعرف حلقتيك من البيانات المعلنة على المنصة: كل حلقة كتلتها 1.000 kg ونصف قطرها الداخلي 85 mm والخارجي 100 mm، وعزم قصور الواحدة حول محور السلك I = ½ m (a² + b²) سيُحسب أمامك عند الاستخراج. تشكيلات المرحلة الأولى ثلاث: القرص وحده، ثم بحلقة واحدة، ثم بحلقتين.",
          "ضع الحلقات بيدك عند الحاجة: المس حلقة في صينية الحلقات في المشهد أو اضغط زر وضع حلقة، فتستقر الحلقة على وجه القرص حول محوره، ولمس القرص دون سحب أو زر الإزالة يرفع الحلقة العليا. تغيير الحلقات يصفّر أي تشغيل جارٍ، فبدّلها والقرص ساكن فقط.",
          "لفّ القرص وأفلته بنفسك: اضغط على القرص في المشهد واسحبه جانبًا حتى زاوية بداية بين 10 و40 درجة، وسترى علامة القرص الحمراء تدور مع سحبك وهو ملفوف. أفلت المؤشر فيبدأ الالتواء وتبدأ معه ساعة الإيقاف تلقائيًا، ويعدّ عدّاد الذبذبات الذبذبات الكاملة، والسعة تخمد تدريجيًا من ذبذبة إلى التالية بينما يبقى الإيقاع ثابتًا. ويمكنك بدلًا من ذلك زر اللف والإفلات الذي يلفّ القرص إلى 30 درجة.",
          "وقّت بيدك: لحظة إتمام العدّاد عشر ذبذبات كاملة اضغط زر إيقاف الساعة، فتتجمد قراءة زمن العشر ذبذبات بدقة 0.01 ثانية. إن أوقفت قبل العاشرة أو بعدها سترفض المنصة الصف وتخبرك بعدد الذبذبات عند إيقافك، فصفّر التشغيل وكرر. سجّل الصف بزر التسجيل، وكرر اللف والتوقيت والتسجيل للتشكيلات الثلاث كلها على الطول الأوسط: القرص وحده، ثم بحلقة، ثم بحلقتين.",
          "اعمل المرحلة الثانية، قانون الطول: فكّ الظرف وازحلق السلك إلى أحد الطولين الآخرين (0.40 أو 0.60 m) واربط الظرف، وضع الحلقتين على القرص، ولفّه وأفلته ووقّت عشر ذبذبات وسجّل صف الطول. ثم افتح تبويب «الرسم والاستخراج» واقرأ خطوات الاستخراج الصريحة من أرقامك: عزم قصور الحلقة، ومربعات أزمنتك، وزيادتا المربع ومتوسطهما، وثابت الالتواء c، ثم η من نصف قطرك وطولك، وقارن بمادة سلكك التي تُكشف عند الاستخراج ونسبة خطئك، واقرأ فحص قانون الطول: نسبة زمن الطول الجديد إلى زمن طول المرحلة الأولى مقابل جذر نسبة الطولين وانحرافهما. ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من كل صف تحسب المنصة الزمن الدوري T بقسمة زمن عشر ذبذبات على عشرة ومربعه T². وعزم قصور الحلقة الواحدة يُحسب من بياناتها المعلنة: I = ½ m (a² + b²). ثم زيادتا المربع: Δ1 تساوي T² بحلقة ناقص T² للقرص وحده، وΔ2 تساوي T² بحلقتين ناقص T² بحلقة، ومتوسطهما Δ، فثابت الالتواء c = 4π² في عزم الحلقة مقسومًا على Δ، ولاحظ أن عزم قصور القرص لم يدخل أي خطوة. ثم معامل الجساءة η = 2Lc/(π r⁴) بنصف القطر r وهو نصف قطرك المقاس بالميكرومتر وطول المرحلة الأولى L، ويُقارن بالقيمة المقبولة لمادة سلكك التي تُكشف عند الاستخراج وتُعرض نسبة خطئك. وفحص قانون الطول مقارنة مستقلة صغيرة: نسبة زمن تشكيلة الحلقتين على الطول الجديد إلى زمنها على طول المرحلة الأولى، مقابل جذر نسبة الطولين المحسوب، ويُعرض انحرافهما النسبي.",
        watch:"أخطاء شائعة: الخلط بين القطر ونصف القطر في r⁴: إدخال القطر كاملًا مكان نصف القطر يضرب النتيجة في ستة عشر ضعفًا خطأً، فالنصف أولًا ثم الأس الرابع. وإيقاف الساعة قبل إتمام الذبذبة العاشرة أو بعد بدء الحادية عشرة: المنصة ترفض الصف وتذكرك بالعدد عند الإيقاف. وتوقيت ذبذبة واحدة بدل عشر: خطأ ضغطة اليد وحده حينها يقارب عُشر الزمن الدوري نفسه. وتغيير الحلقات أو طول السلك في وسط توقيت جارٍ: التغيير يصفّر التشغيل، فبدّل والقرص ساكن. ومحاولة التسجيل والظرف مفكوك: الطول غير المثبت قد ينزلق تحت الالتواء فيتغير ثابت الالتواء في وسط القياس. وقراءة الميكرومتر من الطارة وحدها ونسيان الملليمترات وأنصافها على الكم، فتضيع ملليمترات كاملة من قطر لا يتجاوز 2.40 mm."
      },
      en:{
        aim:"To measure the rigidity modulus (modulus of shear) eta of the material of a uniform metal wire by the torsion method: measuring the diameter of the wire with the micrometer by hand and recording it, setting the free length of the wire by sliding the lower chuck along the bench scale and locking it, placing rings of known mass and radii onto a disc hanging from the end of the wire one by one, twisting the disc by dragging it to a starting angle and releasing it, timing ten complete torsional oscillations with the stopwatch at three configurations: the bare disc, then with one ring, then with two rings, then eliminating the unknown moment of inertia of the disc from the differences of the squared periods, extracting the torsion constant and the rigidity modulus and comparing it with the accepted value for the material of the wire, revealed at extraction, then retiming at another length of the wire and verifying that the period is proportional to the square root of the length.",
        idea:"When a disc hanging from a wire is twisted through a small angle and released, it oscillates torsionally with a period T = 2 pi sqrt(I/c), where I is the moment of inertia of the disc and what is on it about the wire axis, and c is the torsion constant of the wire itself: c = pi eta r to the fourth / (2 L) for a length L, a radius r and a rigidity modulus eta. The difficulty is that the moment of inertia of the disc is unknown, so c does not come out of a single period. But squaring the relation: T squared = 4 pi squared I / c, so every known increase of the moment of inertia delta I raises the squared period by the same fixed amount 4 pi squared delta I / c, whatever the original moment of inertia of the disc was. By adding one ring whose moment of inertia is known exactly from its mass and its two radii, then a second identical ring, you obtain two equal rises in T squared, and their mean gives c directly with the disc vanished from the calculation, and from c comes eta = 2 L c / (pi r to the fourth). Note that the radius enters to the fourth power: it is the most delicate measurement of the whole experiment. On this bench the oscillation is computed live from this same exact relation at every configuration and length, and its amplitude decays gradually while its period stays constant, so the time you measure for ten oscillations is your own measurement, not a ready-made number.",
        steps:[
          "Begin with the preliminary step: the micrometer is holding the diameter D of the wire. Read it carefully: the millimetres and half millimetres on the sleeve plus the thimble division standing on the datum line times 0.01 mm, and type your reading into the diameter box and press the record diameter button. The radius that will enter the extraction is half of this reading of yours, and it will enter to the fourth power, so a slip of one thimble division costs a full 2% or so in the result at the thinner wires.",
          "Set the length of the wire for the first stage by hand: the wire starts at the middle length of 0.50 m of the three bench lengths (0.40, 0.50 and 0.60 m) with the lower chuck loose. If you want to move it, drag the chuck in the scene upward or downward, or use the length chips, and you will see the wire lengthen or shorten and the number L change on its scale. The first stage is worked at the middle length exactly, so keep the wire there.",
          "Lock the lower chuck: touch the chuck in the scene or press the lock chuck button, and it changes colour and the length of the wire becomes completely fixed. Before this locking the bench refuses any recording, because an unfixed length may slip during the oscillation and change the torsion constant in the middle of the timing, corrupting the row.",
          "Know your two rings from the data stated on the bench: each ring has a mass of 1.000 kg, an inner radius of 85 mm and an outer radius of 100 mm, and the moment of inertia of one ring about the wire axis, I = 1/2 m (a squared + b squared), will be computed in front of you at extraction. The configurations of the first stage are three: the bare disc, then with one ring, then with two rings.",
          "Place the rings by hand when needed: touch a ring on the ring tray in the scene or press the place a ring button, and the ring settles on the face of the disc around its axis; touching the disc without dragging, or the remove button, lifts the top ring off. Changing the rings zeroes any run in progress, so change them only while the disc is at rest.",
          "Twist the disc and release it yourself: press on the disc in the scene and drag it sideways to a starting angle between 10 and 40 degrees, and you will see the red marker of the disc turn with your drag while it is held twisted. Release the pointer and the oscillation begins and the stopwatch starts with it automatically, and the oscillation counter counts the complete oscillations, and the amplitude decays gradually from one oscillation to the next while the rhythm stays constant. Alternatively, use the twist and release button, which twists the disc to 30 degrees.",
          "Time by hand: at the instant the counter completes ten full oscillations, press the stop the watch button, and the reading of the time of the ten oscillations freezes to 0.01 s. If you stop before the tenth or after it, the bench refuses the row and tells you the count at your stop, so reset the run and repeat. Record the row with the record button, and repeat the twist, the timing and the recording for all three configurations at the middle length: the bare disc, then with one ring, then with two rings.",
          "Work the second stage, the length law: unlock the chuck and slide the wire to one of the two other lengths (0.40 or 0.60 m) and lock the chuck, place the two rings on the disc, twist it, release it, time ten oscillations and record the row for this length. Then open the graph and extraction tab and read the explicit extraction steps from your numbers: the moment of inertia of the ring, the squares of your periods, the two rises of the square and their mean, the torsion constant c, then eta from your radius and your length, and compare with the material of your wire, revealed at extraction, and your percentage error, and read the length law check: the ratio of the period at the new length to the period at the length of the first stage against the square root of the ratio of the lengths and their deviation. Then press the finish button to end the experiment and save your result."
        ],
        extract:"From each row the bench computes the period T by dividing the time of ten oscillations by ten, and its square T squared. The moment of inertia of one ring is computed from its stated data: I = 1/2 m (a squared + b squared). Then the two rises of the square: delta 1 equals T squared with one ring minus T squared of the bare disc, and delta 2 equals T squared with two rings minus T squared with one ring, and their mean is delta, so the torsion constant c = 4 pi squared times the ring moment of inertia divided by delta, and note that the moment of inertia of the disc entered no step. Then the rigidity modulus eta = 2 L c / (pi r to the fourth), with the radius r being half of your diameter measured with the micrometer and L the length of the first stage, compared with the accepted value for the material of your wire, revealed at extraction, and your percentage error is shown. The length law check is a separate small comparison: the ratio of the period of the two-ring configuration at the new length to its period at the length of the first stage, against the computed square root of the ratio of the lengths, with their relative deviation displayed.",
        watch:"Common mistakes: confusing the diameter with the radius in r to the fourth: putting the full diameter in place of the radius multiplies the result wrongly by sixteen, so halve first, then take the fourth power. Stopping the watch before the tenth oscillation completes or after the eleventh has begun: the bench refuses the row and reminds you of the count at your stop. Timing one oscillation instead of ten: the error of the hand press alone is then about a tenth of the period itself. Changing the rings or the length of the wire in the middle of a running timing: the change zeroes the run, so change things while the disc is at rest. Trying to record with the chuck loose: an unfixed length may slip under the torsion and change the torsion constant in the middle of the measurement. And reading the micrometer from the thimble alone and forgetting the millimetres and half millimetres on the sleeve, losing whole millimetres from a diameter no greater than 2.40 mm."
      }
    }
  }
});

/* Register the batch 30 builder with the existing bench engine. */
LAB_BENCH_BUILDERS[69]=buildTwBench;
