
"use strict";
/* ---------- Exp 89 readings table, graph and extraction ---------- */
function paintMwiData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#mwiPaneT"),pG=stage.querySelector("#mwiPaneG");
  if(!pT||!pG)return;
  const b=session.bench;
  const ex=mwiExtract(b.runs);
  const causeTxt=c=>c==="minimum"?T("مستبعد: سُجّل عند نهاية صغرى شدتها قريبة من الصفر، نهاية صغرى اختلطت بنهاية عظمى","Excluded: recorded at a minimum whose intensity is near zero, a minimum mistaken for a maximum")
    :c==="offset"?T("مستبعد: بعيد عن أقرب نهاية عظمى حقيقية بأكثر من التسامح 0.3 cm","Excluded: away from the nearest true maximum by more than the 0.3 cm tolerance")
    :T("محسوب","Counted");
  const orderOf=y=>{
    if(!ex.pts||!ex.pts.length)return null;
    let best=null,bd=Infinity;
    ex.pts.forEach(p=>{const d=Math.abs(p.y-y);if(d<bd){bd=d;best=p;}});
    return bd<=LAB_MWI.TOL+0.06?best.m:null;
  };
  const g=ex.gates;
  const gateLine=T("بوابات الاستخراج: مواضع محسوبة ","Extraction gates: counted positions ")+AR(g.counted)+T(" لنهايات عظمى مميزة عددها "," for distinct maxima numbering ")+AR(g.distinct)+T(" من "," of ")+AR(g.need)+T(" مطلوبة"," required")+(g.centre?T("، والنهاية المركزية بينها"," , and the central maximum is among them"):T("، والنهاية المركزية ليست بينها بعد"," , and the central maximum is not among them yet"))+(ex.ok?" ✓":"")
    +(g.minimum?T("، ويوجد موضع مستبعد لأنه سُجّل عند نهاية صغرى"," , and there is a position excluded because it was recorded at a minimum"):"")
    +(g.offset?T("، ويوجد موضع مستبعد لانحرافه عن قمته الحقيقية"," , and there is a position excluded for its offset from its true peak"):"");
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: مرسل تردده ","The stated bench constants: a transmitter of frequency ")}<b dir="ltr">10.5 GHz</b>${T(" مكتوب على بطاقته، وحاجز معدني فاصل شقيه "," on its label, a metal barrier whose slit separation is ")}<b dir="ltr">d = 8.0 cm</b>${T("، ومسار مستقبِل على بعد "," , and a receiver track at a distance of ")}<b dir="ltr">D = 60 cm</b>${T(" من الحاجز، ومسطرة مسار خطوتها "," from the barrier, a track ruler of step ")}<b dir="ltr">0.1 cm</b>${T("، وتسامح وقوف على قمة النهاية العظمى "," , and a placement tolerance on the peak of a maximum of ")}<b dir="ltr">0.3 cm</b>${T(". الطول الموجي للمرسل مخفي حتى الاستخراج. الموضع المحسوب هو ما سُجّل والمرسل يعمل والإبرة عند نهاية عظمى في حدود التسامح، والمطلوب 5 نهايات عظمى محسوبة مميزة بينها المركزية. كل القيم في الجدول من أرقامك أنت."," . The wavelength of the transmitter is hidden until the extraction. A position counts when it was recorded with the transmitter on and the needle at a maximum within the tolerance, and 5 counted distinct maxima with the central one among them are required. Every value in the table comes from your own numbers.")}</p>`;
  if(b.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("الموضع","Position")}</th><th>${T("الموضع y (cm)","Position y (cm)")}</th><th>${T("الرتبة m","Order m")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${b.runs.map((r,i)=>{
      const m=r.counted?orderOf(r.y):null;
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${mwiFmt1(r.y)}</td><td dir="ltr">${m==null?"·":m}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)+(r.cause==="offset"&&r.off!=null?T(" (الانحراف "," (offset ")+mwiFmt1(r.off)+T(" cm)"," cm)"):"")}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delmwi="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا مواضع بعد: شغّل المرسل، وازحلق المستقبِل على المسار، واصطاد نهاية عظمى ببلوغ إبرة المقياس قمتها، واقرأ موضعها بعينك من مسطرة المسار المكبرة وسجّل، بداية بالنهاية المركزية ثم نهايتين على الأقل في كل جهة.","No positions yet: switch the transmitter on, slide the receiver along the track, hunt a maximum by the peak of the meter needle, read its position with your eye from the magnified track ruler and record, beginning with the central maximum, then at least two on each side.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delmwi]").forEach(bt=>bt.onclick=()=>{b.runs.splice(+bt.dataset.delmwi,1);if(session._mwiPaint)session._mwiPaint();else paintMwiData(session);});
  /* ----- graph and extraction pane ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("الطول الموجي هو ميل خط المواضع ضد الرتب في فاصل الشقين على بعد المسار","The wavelength is the slope of the line of positions against orders, times the slit separation, over the track distance")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.m,y:p.y})),{prefix:"mwiG",aria:T("رسم المواضع ضد الرتب من قراءاتك","Graph of the positions against the orders from your readings"),xTitle:T("الرتبة m","Order m"),yTitle:T("الموضع y (cm)","Position y (cm)"),fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة نهاية عظمى محسوبة من قراءاتك أنت: إحداثيها الأفقي رتبتها بعدّها من النهاية المركزية إلى الخارج، وإحداثيها الرأسي موضعها الذي قرأته على مسطرة المسار، والخط هو خط القانون المار بالأصل لأن النهاية المركزية عند الموضع صفر، وميله هو تباعد الهدب نفسه.","Every point is a counted maximum from your own readings: its horizontal coordinate is its order, counted outward from the central maximum, and its vertical coordinate is its position, which you read on the track ruler, and the line is the line of the law through the origin, because the central maximum stands at position zero, and its slope is the fringe spacing itself.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 5 نهايات عظمى محسوبة مميزة بينها المركزية: نهاياتك المميزة الآن ","The extraction opens after 5 counted distinct maxima with the central one among them: your distinct maxima now are ")}${AR(g.distinct)}${!g.centre?T("، والنهاية المركزية ليست بينها بعد: سجّل النهاية العظمى الواقفة على المحور المركزي عند y يساوي صفرًا تقريبًا، فمنها تبدأ الرتب"," , and the central maximum is not among them yet: record the maximum standing on the central axis at y near zero, for the orders start from it"):""}${T(". أكمل صيدك والمرسل يعمل، وقفًا عند قمم الإبرة في حدود 0.3 cm.",". Complete your hunt with the transmitter on, standing at the peaks of the needle within 0.3 cm.")}</p>`;
    if(g.minimum){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك موضع مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل عند نهاية صغرى اختلطت بنهاية عظمى. عند النهاية الصغرى يكون فرق المسار نصف طول موجي فرديًا فتلغي الموجتان إحداهما الأخرى وتسكن الإبرة عند الصفر؛ فهذا الموضع نقطة إلغاء تام لا نقطة تعزيز، وإدخاله في الخط بوصفه نهاية عظمى يزيح نقطة كاملة عن مواضع النهايات المنتظمة فيفسد الميل. المطلوب بالضبط: لا تسجّل حيث تسكن الإبرة عند الصفر، بل حرّك المستقبِل حتى تبلغ الإبرة قمة حقيقية ترتفع إليها وتهبط منها في الجهتين، واقرأ الموضع هناك وسجّل.","The honesty gate: your table holds an excluded position, and the cause of the exclusion is specific and stated: it was recorded at a minimum mistaken for a maximum. At a minimum the path difference is an odd number of half wavelengths, so the two waves cancel each other and the needle rests at zero; this position is a point of complete cancellation, not a point of reinforcement, and entering it in the line as a maximum displaces a whole point from the regular positions of the maxima and corrupts the slope. Exactly what is required: do not record where the needle rests at zero; move the receiver until the needle reaches a true peak, rising to it and falling from it on the two sides, read the position there, and record.")}</p>`;
    }
    if(g.offset){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك موضع مستبعد، وسبب الاستبعاد محدد ومعلن: موضع يقف بعيدًا عن قمته الحقيقية بأكثر من التسامح المعلن 0.3 cm، وانحرافه مسمّى في الجدول. موضع النهاية العظمى معرَّف بأنه موضع قمة الشدة بالضبط، فأي وقوف على منحدر النمط يقيس موضعًا آخر غيره، ويدخل في ميل الخط خطأً بقدر انحرافه كله. المطلوب بالضبط: حرّك المستقبِل ببطء بمنزلقه أو بخطوات 0.1 cm حتى تستقر الإبرة عند أعلى قمة لها حيث تنعكس حركتها، ثم اقرأ الموضع وسجّل.","The honesty gate: your table holds an excluded position, and the cause of the exclusion is specific and stated: a position standing away from its true peak by more than the stated tolerance of 0.3 cm, its offset named in the table. The position of a maximum is defined as exactly the position of the peak of the intensity, so any stop on the slope of the pattern measures a different position, entering the slope of the line with an error of the whole of its offset. Exactly what is required: move the receiver slowly with its slider or in 0.1 cm steps until the needle settles at its highest peak, where its motion reverses, then read the position and record.")}</p>`;
    }
    if(b.runs.length)out+=`<button class="btn amber block" id="mwiRedo2" style="margin-top:10px;min-height:52px">${T("مسح كل المواضع والبدء من جديد","Clear all positions and start afresh")}</button>`;
    pG.innerHTML=out;
    const rb=pG.querySelector("#mwiRedo2");
    if(rb)rb.onclick=()=>{if(session._mwiRedo)session._mwiRedo();};
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": الرتبة "," : order ")}${p.m}${T("، فالموضع من قراءاتك "," , so the position from your readings is ")}${mwiFmt1(p.y)} cm</span><b dir="ltr">m·y = ${(p.m*p.y).toFixed(2)}, m² = ${p.m*p.m}</b></div>`;
  });
  const errPct=ex.err;
  const score=Math.max(0,Math.min(100,Math.round(100-8*errPct)));
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات الرتب عبر نقاطك كلها","The sums of the products and of the squares of the orders across all your points")}</span><b dir="ltr">Σ(m·y) = ${ex.smy.toFixed(2)}, Σ(m²) = ${ex.smm}</b></div>
   <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك، وهو تباعد الهدب Δy نفسه لأن القانون y يساوي Δy في m","The slope of the line through the origin fitted to your points, which is the fringe spacing Delta y itself, because the law is y equals Delta y times m")}</span><b dir="ltr">slope = ${ex.smy.toFixed(2)} / ${ex.smm} = ${ex.slope.toFixed(4)} cm</b></div>
   <div class="lab-xrow"><span>${T("فحص مستقل: متوسط التباعد من أول وآخر نهاية عظمى سجّلتَهما، فرق موضعيهما على فرق رتبتيهما","An independent cross-check: the mean spacing from the first and last maxima you recorded, the difference of their positions over the difference of their orders")}</span><b dir="ltr">Δy check = ${ex.cross.toFixed(2)} cm</b></div>
   <div class="lab-xrow"><span>${T("الطول الموجي المستخرج: الميل في فاصل الشقين d على بعد المسار D","The extracted wavelength: the slope times the slit separation d over the track distance D")}</span><b dir="ltr">λ = ${ex.slope.toFixed(4)} × 8.0 / 60 = ${ex.lam.toFixed(4)} cm</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة من تردد المرسل المعلن 10.5 GHz إذ الطول الموجي يساوي سرعة الضوء على التردد، ونسبة خطأ طولك الموجي المستخرج عنها","The accepted value from the stated transmitter frequency of 10.5 GHz, the wavelength being the speed of light over the frequency, and the percentage error of your extracted wavelength against it")}</span><b dir="ltr">λ accepted = 2.857 cm, error = ${ex.err.toFixed(2)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="mwiFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#mwiFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows89=ex.pts.map(p=>[p.m,p.y]);window.LAB_REPORT={n:89,rows:rows89,cols:{m:["الرتبة m","Order m"],y:["الموضع y (cm)","Position y (cm)"]},meta:{runs:ex.gates.counted,slope:+ex.slope.toFixed(4),cross:+ex.cross.toFixed(2),lamExt:+ex.lam.toFixed(4),lamAcc:LAB_MWI.LAM},graph:{pts:rows89},result:{sym:"λ",value:+ex.lam.toFixed(4),unit:"cm",accepted:LAB_MWI.LAM,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست الطول الموجي لموجات دقيقة من تداخل شقين: شغّلت مرسلًا تردده المعلن 10.5 GHz يشع عبر حاجز فاصل شقيه 8.0 cm، وازحلقت المستقبِل على مساره الذي على بعد 60 cm واصطدت النهايات العظمى بقمم إبرة مقياس الإشارة، وقرأت مواضعها بعينك من مسطرة المسار فبنيت جدول الموضع y ضد الرتبة m من قراءاتك أنت. رسمت y ضد m فجاءت نقاطك على خط يمر بالأصل ميله "+ex.slope.toFixed(4)+" cm وهو تباعد الهدب، وضربته في فاصل الشقين وقسمته على بعد المسار فخرج طولك الموجي المستخرج "+ex.lam.toFixed(4)+" cm، ضد القيمة المقبولة 2.857 cm بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة، وأكّد الفحص من أول وآخر نهاية التباعد نفسه "+ex.cross.toFixed(2)+" cm. الدرس: تباعد نهايات تداخل الشقين يتناسب مع الطول الموجي نفسه، وبموجات سنتيمترية يصير النمط بحجم منصة كاملة تقيسه مسطرة عادية، وبميل خط من عدة نهايات يُقاس الطول الموجي بدقة تفوق قراءة الموضع الواحد بمراحل.",
      "You measured the wavelength of microwaves from two-slit interference: you switched on a transmitter of stated frequency 10.5 GHz radiating through a barrier whose slit separation is 8.0 cm, slid the receiver along its track at a distance of 60 cm, hunted the maxima by the peaks of the signal meter needle, and read their positions with your eye from the track ruler, building your table of the position y against the order m from your own readings. You plotted y against m and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+" cm, the fringe spacing, and multiplying it by the slit separation and dividing by the track distance gave your extracted wavelength of "+ex.lam.toFixed(4)+" cm, against the accepted value of 2.857 cm, with an error of "+ex.err.toFixed(2)+" percent, and the cross-check from the first and last maxima confirmed the same spacing, "+ex.cross.toFixed(2)+" cm. The lesson: the spacing of the maxima in two-slit interference is proportional to the wavelength itself, and with centimetre waves the pattern becomes the size of a whole bench that an ordinary ruler measures, and from the slope of a line through several maxima the wavelength is measured with an accuracy far beyond that of a single position reading.");
    completeExp(session.exp,score,explain);
  };
}
