
"use strict";
/* ---------- Exp 91 readings tables, graphs and extraction ---------- */
function paintCndData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#cndPaneT"),pG=stage.querySelector("#cndPaneG");
  if(!pT||!pG)return;
  const b=session.bench;
  const ex=cndExtract(b.runs);
  const causeTxt=r=>r.cause==="early"?T("مستبعد: بداية غير مستقرة، كل قراءاته داخل الثواني العشر الأولى قبل استقرار الارتفاع","Excluded: an unsettled start, all its readings inside the first ten seconds before the rise settled")
    :r.cause==="moved"?T("مستبعد: حُرّك الحامل أثناء التشغيل فتغيرت المسافة إلى ","Excluded: the stand was moved during the run, so the distance changed to ")+cndFmtD(r.dTo)+" cm"
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات الاستخراج: تشغيلات محسوبة ","Extraction gates: counted runs ")+AR(g.counted)+T(" عند "," at ")+AR(g.distinct)+T(" من المسافات المختلفة، والمطلوب "," of the different distances, and ")+AR(g.need)+T(" تشغيلات عند "," runs at ")+AR(g.need)+T(" مسافات مختلفة"," different distances are required")+(ex.ok?" ✓":"")
    +(g.early?T("، ويوجد تشغيل مستبعد لبدايته غير المستقرة"," , and there is a run excluded for its unsettled start"):"")
    +(g.moved?T("، ويوجد تشغيل مستبعد لتحريك حامله أثناءه"," , and there is a run excluded because its stand was moved during it"):"");
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: قرص ماص نحاسي مسوّد كتلته ","The stated bench constants: a blackened copper absorber disc of mass ")}<b dir="ltr">m = 50 g</b>${T(" ومساحة وجهه "," and face area ")}<b dir="ltr">A = 20 cm²</b>${T("، والحرارة النوعية للنحاس "," , the specific heat of copper ")}<b dir="ltr">c = 385 J/(kg K)</b>${T("، فيكون حاصل m في c هو "," , so m times c is ")}<b dir="ltr">19.25 J/K</b>${T("، وحرارة الغرفة "," , a room temperature of ")}<b dir="ltr">24.0 °C</b>${T(" يبدأ منها القرص كل تشغيل، ومسطرة منصة خطوتها "," from which the disc starts every run, a bench ruler of step ")}<b dir="ltr">0.5 cm</b>${T("، وشريط ترمومتر مكبر أصغر تدريج فعّال فيه "," , a magnified thermometer strip of effective least count ")}<b dir="ltr">0.02 °C</b>${T("، وساعة إيقاف تُسجَّل أزمنتها لأقرب ثانية، ونافذة بداية غير مستقرة معلنة "," , a stopwatch whose times are recorded to the nearest second, and a stated unsettled start window of ")}<b dir="ltr">10 s</b>${T(". يمتص القرص كل الإشعاع الساقط عليه تقريبًا كما هو معلن، والقدرة الإشعاعية الكلية للشمعة مخفية حتى الاستخراج. التشغيل المحسوب هو ما اكتملت قراءاته الأربع على الأقل ممتدة عبر ستين ثانية على الأقل وبقيت مسافته ثابتة ولم تقع قراءاته كلها في البداية غير المستقرة، والمطلوب 4 تشغيلات محسوبة عند 4 مسافات مختلفة. كل القيم في الجدول من أرقامك أنت."," . The disc absorbs essentially all the radiation falling on it, as stated, and the total radiant power of the candle is hidden until the extraction. A run counts when its readings are at least four, spanning at least sixty seconds, its distance stayed fixed, and its readings did not all fall in the unsettled start, and 4 counted runs at 4 different distances are required. Every value in the table comes from your own numbers.")}</p>`;
  if(b.readings.length){
    th+=`<p class="small" style="margin:10px 0 0"><b>${T("قراءات التشغيل الحالي عند مسافة ","Readings of the present run at a distance of ")}${cndFmtD(b.runD)} cm:</b></p>`;
    th+=`<table class="tt"><thead><tr><th>${T("القراءة","Reading")}</th><th>${T("الزمن t (s)","Time t (s)")}</th><th>${T("الحرارة T (°C)","Temperature T (°C)")}</th><th></th></tr></thead><tbody>${b.readings.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.t}</td><td dir="ltr">${cndFmtT(r.T)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delcur="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table>`;
  }
  if(b.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("التشغيل","Run")}</th><th>${T("المسافة d (cm)","Distance d (cm)")}</th><th>${T("القراءات","Readings")}</th><th>${T("الميل (K/s)","Slope (K/s)")}</th><th>${T("القدرة الممتصة P_d (W)","Absorbed power P_d (W)")}</th><th>${T("مقلوب مربع المسافة 1/d² (m⁻²)","Reciprocal square 1/d² (m⁻²)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${b.runs.map((r,i)=>{
      const pt=ex.pts.find(p=>p.d===r.d&&p.n===r.readings.length);
      const sl=r.counted?cndRunSlope(r.readings):null;
      const Pd=sl?LAB_CND.MC*sl.slope:null;
      const dm=r.d/100,xv=1/(dm*dm);
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${cndFmtD(r.d)}</td><td dir="ltr">${r.readings.length}</td><td dir="ltr">${r.counted?cndFmtS(sl.slope):"·"}</td><td dir="ltr">${r.counted?cndFmtP(Pd):"·"}</td><td dir="ltr">${r.counted?xv.toFixed(1):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delcnd="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else if(!b.readings.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا تشغيلات بعد: اضبط المسافة بسحب الحامل، وأشعل الشمعة، وابدأ ساعة الإيقاف، والتقط أربع قراءات على الأقل عبر ستين ثانية على الأقل وأنت تقرأ شريط الترمومتر المكبر بعينك، ثم أنهِ التشغيل وكرر عند أربع مسافات مختلفة.","No runs yet: set the distance by dragging the stand, light the candle, start the stopwatch, capture at least four readings spanning at least sixty seconds while reading the magnified thermometer strip with your eye, then finish the run and repeat at four different distances.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delcur]").forEach(bt=>bt.onclick=()=>{b.readings.splice(+bt.dataset.delcur,1);if(session._cndPaint)session._cndPaint();else paintCndData(session);});
  pT.querySelectorAll("button[data-delcnd]").forEach(bt=>bt.onclick=()=>{b.runs.splice(+bt.dataset.delcnd,1);if(session._cndPaint)session._cndPaint();else paintCndData(session);});
  /* ----- graph and extraction pane ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("القدرة الإشعاعية هي ميل خط القدرة الممتصة ضد مقلوب مربع المسافة في 4π على المساحة","The radiant power is the slope of the line of absorbed power against the reciprocal of the square of the distance, times 4 pi over the area")}</h3>`;
  /* temperature time plot: the present run while it gathers
     readings, otherwise the last counted run */
  let plotRun=null,plotLive=false;
  if(b.readings.length>=2){plotRun={d:b.runD,readings:b.readings};plotLive=true;}
  else{
    const cr=ex.counted||[];
    if(cr.length)plotRun=cr[cr.length-1];
  }
  if(plotRun&&plotRun.readings.length>=2){
    const sl=cndRunSlope(plotRun.readings);
    out+=`<p class="small" style="margin:6px 0 0"><b>${plotLive?T("رسم الحرارة والزمن للتشغيل الحالي","Temperature time graph of the present run"):T("رسم الحرارة والزمن لآخر تشغيل محسوب","Temperature time graph of the last counted run")} (${T("مسافة ","distance ")}${cndFmtD(plotRun.d)} cm):</b></p>`;
    out+=labPlot12(plotRun.readings.map(r=>({x:r.t,y:r.T})),{prefix:"cndT",aria:T("رسم الحرارة ضد الزمن من قراءاتك","Graph of temperature against time from your readings"),xTitle:T("الزمن t (s)","Time t (s)"),yTitle:T("الحرارة T (°C)","Temperature T (°C)"),fit:{slope:sl.slope,inter:sl.inter},xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قراءة التقطتها وكتبت حرارتها بنفسك، والخط هو خط أقل المربعات الملائم لنقاطك: ميله هو معدل ارتفاع الحرارة الذي تدخل به القدرة الممتصة لهذا التشغيل. لاحظ أن النقاط الأولى القريبة من البداية قد تنحني قليلًا تحت الخط قبل أن يستقر الارتفاع، ولهذا لا يصلح تشغيل كل قراءاته في الثواني الأولى.","Every point is a reading you captured and whose temperature you typed yourself, and the line is the least squares line fitted to your points: its slope is the temperature rise rate with which the absorbed power of this run is computed. Note that the first points near the start may bend a little below the line before the rise settles, which is why a run whose readings all stand in the first seconds does not serve.")}</p>`;
  }
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.S,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.x,y:p.Pd})),{prefix:"cndG",aria:T("رسم القدرة الممتصة ضد مقلوب مربع المسافة من تشغيلاتك","Graph of the absorbed power against the reciprocal of the square of the distance from your runs"),xTitle:T("مقلوب مربع المسافة 1/d² (m⁻²)","Reciprocal of the square of the distance 1/d² (m⁻²)"),yTitle:T("القدرة الممتصة P_d (W)","Absorbed power P_d (W)"),fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(2)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة تشغيل محسوب من قراءاتك أنت: إحداثيها الأفقي مقلوب مربع مسافته التي قرأتها، وإحداثيها الرأسي قدرته الممتصة من ميل رسم حرارته وزمنه، والخط هو خط القانون المار بالأصل لأن القدرة الممتصة تصفر مع الشدة، وميله هو القدرة الإشعاعية في المساحة على 4π نفسه.","Every point is a counted run from your own readings: its horizontal coordinate is the reciprocal of the square of its distance, which you read, and its vertical coordinate is its absorbed power, from the slope of its temperature time graph, and the line is the line of the law through the origin, because the absorbed power vanishes with the intensity, and its slope is the radiant power times the area over 4 pi itself.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 4 تشغيلات محسوبة عند 4 مسافات مختلفة: تشغيلاتك المحسوبة الآن ","The extraction opens after 4 counted runs at 4 different distances: your counted runs now are ")}${AR(g.counted)}${T(" عند "," at ")}${AR(g.distinct)}${T(" من المسافات. أكمل تشغيلاتك والشمعة مشتعلة والحامل ثابت طوال كل تشغيل وقراءات كل تشغيل ممتدة عبر ستين ثانية على الأقل."," of the distances. Complete your runs with the candle lit, the stand fixed throughout each run, and the readings of each run spanning at least sixty seconds.")}</p>`;
    if(g.moved){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك تشغيل مستبعد، وسبب الاستبعاد محدد ومعلن: حُرّك حامل القرص أثناء التشغيل فتغيرت المسافة إلى "+g.movedTo.map(v=>cndFmtD(v)).join(", ")+" cm. التشغيل الواحد يقيس شدة الإشعاع عند مسافة واحدة ثابتة، فإذا تغيرت المسافة في منتصف ارتفاع الحرارة اختلط ارتفاعان بمعدلين مختلفين في رسم واحد لا ميل صادقًا له، ولا مسافة واحدة تُكتب في جدول الاستخراج. المطلوب بالضبط: اضبط المسافة قبل بدء التشغيل، وأبق الحامل ثابتًا من بدء ساعة الإيقاف حتى إنهاء التشغيل، فإذا أردت مسافة أخرى أنهِ التشغيل الحالي أولًا ثم حرّك الحامل.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: the stand of the disc was moved during the run, so the distance changed to "+g.movedTo.map(v=>cndFmtD(v)).join(", ")+" cm. One run measures the intensity at one fixed distance, so if the distance changes in the middle of the temperature rise, two rises at two different rates mix in one graph with no honest slope, and no single distance can be written in the extraction table. Exactly what is required: set the distance before the run starts, and keep the stand fixed from starting the stopwatch until finishing the run, and if you want another distance, finish the present run first, then move the stand.")}</p>`;
    }
    if(g.early){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك تشغيل مستبعد، وسبب الاستبعاد محدد ومعلن: بداية غير مستقرة، فكل قراءاته وقعت داخل الثواني العشر الأولى من تشغيله. في تلك الثواني ينحني رسم الحرارة والزمن لأن القرص والترمومتر لم يستقرا على المعدل الثابت بعد، فأي ميل يُقاس هناك أصغر من المعدل الحقيقي ويقيس الانحناء لا التسخين الثابت، ويدخل في القدرة الممتصة فيفسد نقطة التشغيل كلها. المطلوب بالضبط: وزّع قراءاتك على نحو دقيقتَي التشغيل، ممتدة عبر ستين ثانية على الأقل، فتقع معظم القراءات في الجزء المستقيم المستقر من الرسم ويقيس الميل المعدل الثابت وحده.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: an unsettled start, for all its readings fell inside the first ten seconds of its run. In those seconds the temperature time graph bends, because the disc and the thermometer have not settled onto the steady rate yet, so any slope measured there is smaller than the true rate and measures the bend, not the steady heating, and it enters the absorbed power and corrupts the whole point of the run. Exactly what is required: spread your readings over the two minutes of the run, spanning at least sixty seconds, so most readings stand in the straight, settled part of the graph and the slope measures the steady rate alone.")}</p>`;
    }
    if(b.runs.length)out+=`<button class="btn amber block" id="cndRedo2" style="margin-top:10px;min-height:52px">${T("مسح كل التشغيلات والبدء من جديد","Clear all runs and start afresh")}</button>`;
    pG.innerHTML=out;
    const rb=pG.querySelector("#cndRedo2");
    if(rb)rb.onclick=()=>{if(session._cndRedo)session._cndRedo();};
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("التشغيل ","Run ")}${AR(pi+1)}${T(" عند مسافة "," at a distance of ")}${cndFmtD(p.d)} cm${T(": ميل رسم الحرارة والزمن من مجموع حواصل الضرب "," : the slope of its temperature time graph, from the sum of products ")}${p.num.toFixed(2)}${T(" على مجموع المربعات "," over the sum of squares ")}${p.den.toFixed(0)}${T("، فالمعدل "," , so the rate is ")}${cndFmtS(p.slope)} K/s${T(" والقدرة الممتصة "," and the absorbed power is ")}${cndFmtP(p.Pd)} W</span><b dir="ltr">slope = ${p.num.toFixed(2)} / ${p.den.toFixed(0)} = ${cndFmtS(p.slope)} K/s, P_d = 19.25 × ${cndFmtS(p.slope)} = ${cndFmtP(p.Pd)} W</b></div>`;
  });
  const errPct=ex.err;
  const score=Math.max(0,Math.min(100,Math.round(100-8*errPct)));
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("مجموعا حواصل ضرب مقلوب مربع المسافة في القدرة ومربعاته عبر نقاطك كلها","The sums of the products of the reciprocal square times the power, and of its squares, across all your points")}</span><b dir="ltr">Σ(x·P_d) = ${ex.sxy.toFixed(2)}, Σ(x²) = ${ex.sxx.toFixed(1)}</b></div>
   <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك، وهو القدرة الإشعاعية في المساحة على 4π لأن القدرة الممتصة هي الشدة في المساحة","The slope of the line through the origin fitted to your points, which is the radiant power times the area over 4 pi, because the absorbed power is the intensity times the area")}</span><b dir="ltr">S = ${ex.sxy.toFixed(2)} / ${ex.sxx.toFixed(1)} = ${ex.S.toExponential(3)} W·m²</b></div>
   <div class="lab-xrow"><span>${T("فحص مستقل: الميل من نقطتي المسافتين الأصغر والأكبر وحدهما، وقدرته الإشعاعية","An independent cross-check: the slope from the smallest and largest distance points alone, and its radiant power")}</span><b dir="ltr">S check = ${ex.cross.toExponential(3)}, P_rad check = ${ex.PradCross.toFixed(2)} W</b></div>
   <div class="lab-xrow"><span>${T("القدرة الإشعاعية الكلية المستخرجة للشمعة: الميل في 4π على مساحة وجه القرص","The extracted total radiant power of the candle: the slope times 4 pi over the face area of the disc")}</span><b dir="ltr">P_rad = S × 4π / 0.0020 = ${ex.Prad.toFixed(2)} W</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة للقدرة الإشعاعية الكلية لهذه الشمعة، ونسبة خطأ قدرتك المستخرجة عنها","The accepted value of the total radiant power of this candle, and the percentage error of your extracted power against it")}</span><b dir="ltr">P_rad accepted = 12.00 W, error = ${ex.err.toFixed(2)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="cndFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#cndFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    if(b._tm){clearInterval(b._tm);b._tm=null;}
    b.clockOn=false;
    try{const rows91=ex.pts.map(p=>[p.d,p.n,+p.slope.toFixed(5),+p.Pd.toFixed(3),+p.x.toFixed(1)]);window.LAB_REPORT={n:91,rows:rows91,cols:{d:["المسافة d (cm)","Distance d (cm)"],n:["القراءات","Readings"],slope:["الميل (K/s)","Slope (K/s)"],P:["القدرة الممتصة P_d (W)","Absorbed power P_d (W)"],x:["مقلوب مربع المسافة (m⁻²)","Reciprocal square (m⁻²)"]},meta:{runs:ex.gates.counted,S:+ex.S.toExponential(3),PradCross:+ex.PradCross.toFixed(2),PradExt:+ex.Prad.toFixed(2),PradAcc:LAB_CND.PRAD},graph:{pts:ex.pts.map(p=>[+p.x.toFixed(1),+p.Pd.toFixed(3)])},result:{sym:"P_rad",value:+ex.Prad.toFixed(2),unit:"W",accepted:LAB_CND.PRAD,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست القدرة الإشعاعية الكلية لشمعة من تسخينها لقرص ماص: حرّكت حامل قرص نحاسي مسوّد كتلته المعلنة 50 g ومساحة وجهه 20 cm² إلى مسافات اخترتها وقرأتها بعينك على مسطرة المنصة، وأشعلت الشمعة وشغّلت ساعة الإيقاف، والتقطت حرارة القرص من شريط الترمومتر المكبر بعينك عبر نحو دقيقتين في كل تشغيل، فبنيت جداول الحرارة والزمن من قراءاتك أنت. استخرجت لكل تشغيل قدرته الممتصة من ميل رسمه في m في c، ثم رسمت القدرة الممتصة ضد مقلوب مربع المسافة فجاءت نقاطك على خط يمر بالأصل ميله "+ex.S.toExponential(3)+"، فخرجت قدرتك الإشعاعية المستخرجة "+ex.Prad.toFixed(2)+" W، ضد القيمة المقبولة 12.00 W بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة، وأكّد فحص النقطتين الأقصيين قدرة قريبة "+ex.PradCross.toFixed(2)+" W. الدرس: شدة إشعاع مصدر متجانس الاتجاهات تهبط بمقلوب مربع المسافة، وجسم مسوّد يحوّل ما يمتصه إلى ارتفاع حرارة يقاس، وبميل خط من عدة مسافات تُقاس قدرة لهب كاملة لا تراها العين بدقة تفوق أي قراءة مفردة بمراحل.",
      "You measured the total radiant power of a candle from its heating of an absorber disc: you moved the stand of a blackened copper disc of stated mass 50 g and face area 20 cm^2 to distances you chose and read with your eye on the bench ruler, lit the candle and started the stopwatch, and captured the temperature of the disc from the magnified thermometer strip with your eye over about two minutes in each run, building your temperature time tables from your own readings. You extracted each run's absorbed power from the slope of its graph times m times c, then plotted the absorbed power against the reciprocal of the square of the distance and your points fell on a line through the origin whose slope is "+ex.S.toExponential(3)+", giving your extracted radiant power of "+ex.Prad.toFixed(2)+" W, against the accepted value of 12.00 W, with an error of "+ex.err.toFixed(2)+" percent, and the cross-check from the two extreme points confirmed a close power of "+ex.PradCross.toFixed(2)+" W. The lesson: the intensity of an isotropic source falls with the reciprocal of the square of the distance, a blackened body turns what it absorbs into a measurable temperature rise, and from the slope of a line through several distances the power of a whole flame the eye cannot see is measured with an accuracy far beyond any single reading.");
    completeExp(session.exp,score,explain);
  };
}
