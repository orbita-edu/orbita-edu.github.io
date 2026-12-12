
"use strict";
/* ---------- Exp 68 bench builder ---------- */
function ctPhase(session){
  const b=session.bench;
  if(session.finished)return "done";
  if(!b.dims)return "dims";
  const s1=session.rows.length>=LAB_CT.DISCS;
  if(!b.locked)return "lock";
  const L=ctCurL(b);
  if(!s1&&b.Lidx!==1)return "wrongL";
  if(s1&&b.s1L!=null&&L===b.s1L)return "moveL";
  if(s1&&b.rows2.some(r=>r.L===L))return "moveL";
  if(!b.gaugeDown)return "gauge";
  if(b.zero==null)return "zero";
  if(!s1)return "loads";
  if(b.rows2.length>=2)return "ready";
  if(b.discs===0)return "hang2";
  if(b.discs!==LAB_CT.K2)return "adj2";
  return "rec2";
}
function buildCtBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div id="ctDims"></div>
   <div class="lab-scene" id="ctScene" dir="ltr"></div>
   <p class="small" id="ctState" style="margin-top:6px"></p>
   <div id="ctDg" style="margin:4px auto 0;max-width:400px"></div>
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" id="ctRLab" for="ctInR"></label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="ctInR" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
   </div>
   <div class="lab-matrow" style="align-items:center;margin-top:8px">
     <button type="button" class="btn ghost sm" id="ctSlideM" style="min-height:44px"></button>
     <button type="button" class="btn ghost sm" id="ctSlideP" style="min-height:44px"></button>
     <button type="button" class="btn ghost sm" id="ctScrew" style="min-height:44px"></button>
   </div>
   <div class="lab-matrow" style="align-items:center;margin-top:8px">
     <button type="button" class="btn ghost sm" id="ctHang" style="min-height:44px"></button>
     <button type="button" class="btn ghost sm" id="ctRem" style="min-height:44px"></button>
     <button type="button" class="btn ghost sm" id="ctGaugeBtn" style="min-height:44px"></button>
   </div>
   <button class="btn amber block" id="ctRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="ctHint"></p>
   ${b15TabsHTML("ct")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ctHint");
  let dimsKey="";
  const paintDims=()=>{
    const w=q("#ctDims");if(!w)return;
    const key=b.dims?"rec":"open";
    if(key===dimsKey)return;
    dimsKey=key;
    if(!b.dims){
      w.innerHTML=`
       <h4 style="margin:10px 0 6px">${T("الخطوة التمهيدية: قياس عرض العارضة وعمقها","Preliminary step: measure the breadth and depth of the beam")}</h4>
       <p class="small" style="margin:0 0 6px">${T("الفرجار الفيرنيري ممسك بعرض العارضة b (أصغر تدريج 0.05 mm) والميكرومتر ممسك بعمقها d (أصغر تدريج 0.01 mm). اقرأ الأداتين بعناية واكتب قراءتيك: هما ما سيدخل في عزم القصور عند الاستخراج، والعمق بالذات يدخل مكعبًا.","The vernier caliper is holding the breadth b of the beam (least count 0.05 mm) and the micrometer is holding its depth d (least count 0.01 mm). Read the two instruments carefully and type your readings: they are what enters the second moment of area at extraction, and the depth in particular enters cubed.")}</p>
       <div style="margin:0 auto;max-width:400px">${LAB_INSTRUMENTS.vernier(b.bT)}</div>
       <div class="lab-field" style="margin-top:4px"><label class="fldlbl" for="ctInB">${T("قراءة الفرجار: العرض b","Caliper reading: breadth b")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="ctInB" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
       <div style="margin:10px auto 0;max-width:400px">${LAB_INSTRUMENTS.micrometer(b.dT)}</div>
       <div class="lab-field" style="margin-top:4px"><label class="fldlbl" for="ctInD">${T("قراءة الميكرومتر: العمق d","Micrometer reading: depth d")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="ctInD" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
       <button type="button" class="btn primary block" id="ctDimBtn" style="margin-top:10px;min-height:50px">${T("تسجيل العرض والعمق","Record the breadth and depth")}</button>`;
      q("#ctDimBtn").onclick=()=>{
        if(session.finished)return;
        const bv=parseReading(q("#ctInB").value),dv=parseReading(q("#ctInD").value);
        if(isNaN(bv)||!(bv>=10&&bv<=60)){hint.textContent=T("اكتب قراءة عرض صحيحة من الفرجار بالملليمتر: الملليمترات الكاملة على التدريج الرئيسي زائد قسم الفيرنير المطابق في 0.05 mm.","Type a valid breadth reading from the caliper in millimetres: the whole millimetres on the main scale plus the coinciding vernier division times 0.05 mm.");return;}
        if(isNaN(dv)||!(dv>=2&&dv<=15)){hint.textContent=T("اكتب قراءة عمق صحيحة من الميكرومتر بالملليمتر: الملليمترات وأنصافها على الكم زائد قسم الطارة في 0.01 mm.","Type a valid depth reading from the micrometer in millimetres: the millimetres and half millimetres on the sleeve plus the thimble division on the datum line times 0.01 mm.");return;}
        b.dims={b:bv,d:dv};dimsKey="";
        hint.textContent=T("سجّلت العرض b = ","You recorded the breadth b = ")+bv.toFixed(2)+T(" mm والعمق d = "," mm and the depth d = ")+dv.toFixed(2)+T(" mm. الآن اضبط الطول الحر: العارضة على الطول الأوسط المطلوب للمرحلة الأولى، فاسحبها في المشهد إن احتجت، ثم اربط مسمار التثبيت من دائرته في المشهد أو من زره."," mm. Now set the free length: the beam stands at the middle length required for the first stage, so drag it in the scene if you need to, then tighten the clamp screw from its circle in the scene or from its button.");
        paint();
      };
    }else{
      w.innerHTML=`<p class="small" style="margin:8px 0 0">${T("أبعاد العارضة المسجلة من قراءتيك: العرض ","Recorded dimensions of the beam from your readings: breadth ")}<b dir="ltr">b = ${b.dims.b.toFixed(2)} mm</b>${T(" والعمق "," and depth ")}<b dir="ltr">d = ${b.dims.d.toFixed(2)} mm</b>${session.rows.length===0&&b.zero==null?` <button type="button" class="btn ghost sm" id="ctRedo">${T("قياس من جديد","Measure again")}</button>`:""}</p>`;
      const rd=q("#ctRedo");
      if(rd)rd.onclick=()=>{if(session.rows.length||b.zero!=null)return;b.dims=null;dimsKey="";hint.textContent=T("أعد قراءة الفرجار والميكرومتر واكتب قراءتيك من جديد.","Read the caliper and the micrometer again and type your readings afresh.");paint();};
    }
  };
  const paint=()=>{
    paintDims();
    const sc=q("#ctScene");if(sc)sc.innerHTML=ctSceneSVG(b);
    const dg=q("#ctDg");if(dg)dg.innerHTML=LAB_INSTRUMENTS.dialGauge(ctDisp(b));
    const ph=ctPhase(session);
    const L=ctCurL(b);
    const st=q("#ctState");
    if(st)st.textContent=
      ph==="dims"?T("الخطوة التمهيدية أولًا: قِس عرض العارضة بالفرجار وعمقها بالميكرومتر وسجّل قراءتيك.","The preliminary step first: measure the breadth of the beam with the caliper and its depth with the micrometer and record your readings.")
      :ph==="lock"?T("الطول الحر الحالي على مسطرة المنصة L = ","The current free length on the bench scale is L = ")+L.toFixed(2)+T(" m، ومسمار التثبيت مفكوك: اسحب العارضة في المشهد أو استعمل زري الزحلقة لضبط الطول، ثم اربط المسمار، فلا تسجيل والمسمار مفكوك."," m, and the clamp screw is loose: drag the beam in the scene or use the two slide buttons to set the length, then tighten the screw, for there is no recording while the screw is loose.")
      :ph==="wrongL"?T("المرحلة الأولى تُعمل على الطول الأوسط L = ","The first stage is worked at the middle length L = ")+b.mat.Ls[1].toFixed(2)+T(" m: فكّ المسمار، وازحلق العارضة إليه، واربط المسمار من جديد."," m: loosen the screw, slide the beam to it, and tighten the screw again.")
      :ph==="moveL"?T("هذا الطول مسجّل أو هو طول المرحلة الأولى: فكّ الكتل كلها، وفكّ المسمار، وازحلق العارضة إلى طول آخر من أطوال المنصة، واربط المسمار.","This length is already recorded, or it is the length of the first stage: remove all the masses, loosen the screw, slide the beam to another of the bench lengths, and tighten the screw.")
      :ph==="gauge"?T("المقياس القرصي مرفوع ومكبسه في الهواء: أنزله بيدك حتى يلامس العارضة عند نقطة التحميل، فقبل التلامس لا يقيس شيئًا ويرفض التسجيل.","The dial gauge is raised and its plunger is in the air: lower it by hand until it touches the beam at the load point, for before contact it measures nothing and recording is refused.")
      :ph==="zero"?T("المقياس جالس على العارضة بلا أحمال عند الطول L = ","The gauge is seated on the beam with no loads at the length L = ")+L.toFixed(2)+T(" m وإبرته على قراءة الصفر لهذا الطول: اقرأها على الوجه المكبّر واكتبها وسجّلها."," m and its needle stands at the zero reading for this length: read it on the enlarged face, type it and record it.")
      :ph==="loads"?T("المرحلة الأولى على الطول L = ","First stage at the length L = ")+L.toFixed(2)+T(" m. الحمل الحالي على العلّاقة: "," m. The current load on the hanger: ")+(b.discs*LAB_CT.DMASS).toFixed(1)+T(" kg. اقرأ المقياس واكتب قراءته وسجّل الصف، ثم علّق الكتلة التالية."," kg. Read the gauge, type its reading and record the row, then hang the next mass.")
      :ph==="hang2"?T("المرحلة الثانية على الطول L = ","Second stage at the length L = ")+L.toFixed(2)+T(" m: علّق كتلتين (الحمل الثابت 1.0 kg) ثم اقرأ المقياس وسجّل صف الطول."," m: hang two masses (the fixed load of 1.0 kg), then read the gauge and record the row for this length.")
      :ph==="adj2"?T("حمل المرحلة الثانية ثابت وهو كتلتان (1.0 kg) فقط: اضبط عدد الكتل على العلّاقة إلى كتلتين بالضبط، ثم اقرأ المقياس وسجّل صف الطول.","The load of the second stage is fixed at exactly two masses (1.0 kg): set the number of masses on the hanger to exactly two, then read the gauge and record the row for this length.")
      :ph==="rec2"?T("الحمل الثابت 1.0 kg على العلّاقة عند الطول L = ","The fixed load of 1.0 kg is on the hanger at the length L = ")+L.toFixed(2)+T(" m: اقرأ المقياس واكتب قراءته وسجّل صف الطول."," m: read the gauge, type its reading and record the row for this length.")
      :ph==="ready"?T("اكتملت القياسات: صفوف المرحلة الأولى الخمسة وصفا الطولين الآخرين. افتح تبويب الرسم والاستخراج لاستخراج معامل يونج وفحص قانون الطول وإنهاء التجربة.","The measurements are complete: the five rows of the first stage and the rows of the two other lengths. Open the graph and extraction tab to extract Young's modulus, check the length law and finish the experiment.")
      :T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
    const rl=q("#ctRLab");
    if(rl)rl.textContent=ph==="zero"?T("قراءة المقياس القرصي: قراءة الصفر بلا حمل عند هذا الطول","Dial gauge reading: the zero reading with no load at this length")
      :T("قراءة المقياس القرصي عند الحمل الحالي","Dial gauge reading at the current load");
    const rc=q("#ctRec");
    if(rc)rc.textContent=
      ph==="dims"?T("سجّل العرض والعمق من الخطوة التمهيدية أولًا","Record the breadth and depth from the preliminary step first")
      :ph==="lock"?T("اربط مسمار التثبيت أولًا","Tighten the clamp screw first")
      :ph==="wrongL"?T("اضبط العارضة على طول المرحلة الأولى واربط المسمار","Set the beam to the first stage length and tighten the screw")
      :ph==="moveL"?T("انقل العارضة إلى طول آخر أولًا","Move the beam to another length first")
      :ph==="gauge"?T("أنزل المقياس القرصي على العارضة أولًا","Lower the dial gauge onto the beam first")
      :ph==="zero"?T("تسجيل قراءة الصفر لهذا الطول","Record the zero reading for this length")
      :ph==="loads"?(session.rows.some(r=>r.k===b.discs)?T("هذا الحمل مسجّل: علّق الكتلة التالية","This load is recorded: hang the next mass"):T("تسجيل صف الحمل الحالي","Record the row for the current load"))
      :ph==="hang2"?T("علّق كتلتين أولًا (الحمل الثابت 1.0 kg)","Hang two masses first (the fixed load of 1.0 kg)")
      :ph==="adj2"?T("اضبط الحمل إلى كتلتين بالضبط أولًا","Set the load to exactly two masses first")
      :ph==="rec2"?T("تسجيل صف هذا الطول عند الحمل الثابت","Record the row for this length at the fixed load")
      :ph==="ready"?T("اكتملت القراءات: الاستخراج في تبويب الرسم","The readings are complete: the extraction is in the graph tab")
      :T("انتهت التجربة","The experiment is finished");
    const sm=q("#ctSlideM");if(sm){sm.textContent=T("زحلقة إلى طول أقصر","Slide to a shorter length");sm.disabled=b.locked||b.discs>0||b.Lidx<=0||session.finished;}
    const sp=q("#ctSlideP");if(sp){sp.textContent=T("زحلقة إلى طول أطول","Slide to a longer length");sp.disabled=b.locked||b.discs>0||b.Lidx>=b.mat.Ls.length-1||session.finished;}
    const sb=q("#ctScrew");if(sb){sb.textContent=b.locked?T("فكّ مسمار التثبيت","Loosen the clamp screw"):T("ربط مسمار التثبيت","Tighten the clamp screw");sb.disabled=session.finished||(b.locked&&b.discs>0);}
    const hb=q("#ctHang");if(hb){hb.textContent=T("تعليق كتلة 0.5 kg","Hang a 0.5 kg mass");hb.disabled=b.discs>=LAB_CT.DISCS||session.finished;}
    const rb=q("#ctRem");if(rb){rb.textContent=T("إزالة الكتلة العليا","Remove the top mass");rb.disabled=b.discs<=0||session.finished;}
    const gb=q("#ctGaugeBtn");
    if(gb){
      gb.textContent=b.gaugeDown?T("رفع المقياس القرصي","Raise the dial gauge"):T("إنزال المقياس القرصي على العارضة","Lower the dial gauge onto the beam");
      gb.disabled=b.zero!=null||session.finished;
    }
    paintCtData(session);
  };
  const seatGauge=()=>{
    b.gaugeDown=true;b.gaugeDrop=1;
    hint.textContent=T("جلس المقياس على العارضة: مكبسه يلامس سطحها عند نقطة التحميل، وإبرته استقرت على قراءة صفر صغيرة هي انضغاط المكبس الابتدائي. اقرأها على الوجه المكبّر واكتبها وسجّلها قبل تعليق أي كتلة عند هذا الطول.","The gauge is seated on the beam: its plunger touches its surface at the load point, and its needle has settled on a small zero reading, the initial compression of the plunger. Read it on the enlarged face, type it and record it before hanging any mass at this length.");
    paint();
  };
  const slideTo=(idx)=>{
    if(session.finished)return;
    if(b.locked){hint.textContent=T("المسمار مربوط والعارضة مثبتة: فكّ مسمار التثبيت أولًا قبل أي زحلقة.","The screw is tight and the beam is clamped: loosen the clamp screw first before any sliding.");return;}
    if(b.discs>0){hint.textContent=T("فكّ الكتل كلها عن العلّاقة أولًا: لا زحلقة والعارضة محمّلة.","Remove all the masses from the hanger first: no sliding while the beam is loaded.");return;}
    idx=Math.max(0,Math.min(b.mat.Ls.length-1,idx));
    if(idx===b.Lidx){hint.textContent=T("العارضة على هذا الطول أصلًا: L = ","The beam is already at this length: L = ")+ctCurL(b).toFixed(2)+T(" m."," m.");return;}
    b.Lidx=idx;b.zero=null;b.zeroL=null;b.gaugeDown=false;b.gaugeDrop=0;
    hint.textContent=T("زحلقت العارضة بيدك داخل المثبت: الطول الحر الآن L = ","You slid the beam by hand through the clamp: the free length is now L = ")+ctCurL(b).toFixed(2)+T(" m على مسطرة المنصة. اربط مسمار التثبيت لتثبيتها قبل أي تسجيل، فالمقياس ارتفع عن نقطة التحميل الجديدة ويحتاج إنزالًا وصفرًا جديدين عند هذا الطول."," m on the bench scale. Tighten the clamp screw to fix it before any recording, for the gauge has risen from the new load point and needs a fresh lowering and a fresh zero at this length.");
    paint();
  };
  const toggleScrew=()=>{
    if(session.finished)return;
    if(!b.dims){hint.textContent=T("الخطوة التمهيدية أولًا: سجّل عرض العارضة وعمقها قبل ضبط الطول وربط المسمار.","The preliminary step first: record the breadth and depth of the beam before setting the length and tightening the screw.");return;}
    if(b.locked){
      if(b.discs>0){hint.textContent=T("فكّ الكتل كلها عن العلّاقة أولًا قبل فكّ مسمار التثبيت.","Remove all the masses from the hanger first before loosening the clamp screw.");return;}
      b.locked=false;
      hint.textContent=T("فككت مسمار التثبيت: العارضة حرة الآن داخل المثبت، اسحبها في المشهد أو استعمل زري الزحلقة لضبط الطول الحر، ثم اربط المسمار من جديد.","You loosened the clamp screw: the beam is now free inside the clamp, drag it in the scene or use the two slide buttons to set the free length, then tighten the screw again.");
    }else{
      b.locked=true;
      hint.textContent=T("ربطت مسمار التثبيت: العارضة مثبتة تثبيتًا تامًا عند الطول L = ","You tightened the clamp screw: the beam is completely clamped at the length L = ")+ctCurL(b).toFixed(2)+T(" m، لا تهبط ولا تدور عند المثبت، وهذا هو شرط علاقة الكابولي. "," m, neither sinking nor rotating at the clamp, which is the condition of the cantilever relation. ")+(session.rows.length>=LAB_CT.DISCS?T("أنزل المقياس على نقطة التحميل عند هذا الطول وسجّل صفره.","Lower the gauge onto the load point at this length and record its zero."):(b.Lidx!==1?T("لكن المرحلة الأولى تُعمل على الطول الأوسط: فكّ المسمار وازحلق إليه ثم اربط من جديد.","But the first stage is worked at the middle length: loosen the screw, slide to it and tighten again.") :T("الآن أنزل المقياس القرصي على العارضة عند نقطة التحميل.","Now lower the dial gauge onto the beam at the load point.")));
    }
    paint();
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#ctScrew").onclick=toggleScrew;
  q("#ctSlideM").onclick=()=>slideTo(b.Lidx-1);
  q("#ctSlideP").onclick=()=>slideTo(b.Lidx+1);
  q("#ctGaugeBtn").onclick=()=>{
    if(session.finished||b.zero!=null)return;
    if(!b.gaugeDown)seatGauge();
    else{b.gaugeDown=false;b.gaugeDrop=0;hint.textContent=T("رُفع المقياس عن العارضة وعاد مكبسه إلى الهواء: أنزله من جديد حتى التلامس قبل أي تسجيل.","The gauge is raised off the beam and its plunger is back in the air: lower it again to contact before any recording.");paint();}
  };
  q("#ctHang").onclick=()=>{
    if(session.finished)return;
    if(!b.dims){hint.textContent=T("الخطوة التمهيدية أولًا: سجّل عرض العارضة وعمقها قبل تعليق أي كتلة.","The preliminary step first: record the breadth and depth of the beam before hanging any mass.");return;}
    if(!b.locked){hint.textContent=T("اربط مسمار التثبيت أولًا: لا تعليق ولا تسجيل والعارضة غير مثبتة.","Tighten the clamp screw first: no hanging and no recording while the beam is not clamped.");return;}
    if(!b.gaugeDown){hint.textContent=T("أنزل المقياس القرصي على العارضة أولًا حتى يلامس مكبسه سطحها عند نقطة التحميل، فمن دونه لا قراءة تُسجّل.","Lower the dial gauge onto the beam first until its plunger touches its surface at the load point, for without it no reading can be recorded.");return;}
    if(b.zero==null){hint.textContent=T("سجّل قراءة الصفر أولًا عند هذا الطول بلا أي حمل، فالهبوط عند كل حمل هو فرق قراءته عن هذا الصفر.","Record the zero reading first at this length with no load, for the depression at each load is the difference of its reading from this zero.");return;}
    if(b.discs>=LAB_CT.DISCS){hint.textContent=T("العلّاقة تحمل الكتل الخمس كلها: هذا أقصى حمل في التجربة.","The hanger carries all five masses: this is the largest load of the experiment.");return;}
    b.discs++;
    hint.textContent=T("علّقت كتلة 0.5 kg: الحمل الآن ","You hung a 0.5 kg mass: the load is now ")+(b.discs*LAB_CT.DMASS).toFixed(1)+T(" kg، وانحنت العارضة أكثر وتحركت إبرة المقياس إلى قراءة جديدة. اقرأها واكتبها وسجّل الصف."," kg, and the beam bent further and the gauge needle moved to a new reading. Read it, type it and record the row.");
    paint();
  };
  q("#ctRem").onclick=()=>{
    if(session.finished)return;
    if(b.discs<=0){hint.textContent=T("العلّاقة فارغة: لا كتلة عليها لإزالتها.","The hanger is empty: there is no mass on it to remove.");return;}
    b.discs--;
    hint.textContent=b.discs===0
      ?T("أزلت آخر كتلة: العلّاقة فارغة والعارضة عادت مستقيمة.","You removed the last mass: the hanger is empty and the beam is straight again.")
      :T("أزلت الكتلة العليا: الحمل الآن ","You removed the top mass: the load is now ")+(b.discs*LAB_CT.DMASS).toFixed(1)+T(" kg."," kg.");
    paint();
  };
  q("#ctRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.dims){hint.textContent=T("لا تسجيل قبل الخطوة التمهيدية: قِس العرض بالفرجار والعمق بالميكرومتر وسجّلهما أولًا.","No recording before the preliminary step: measure the breadth with the caliper and the depth with the micrometer and record them first.");return;}
    if(!b.locked){hint.textContent=T("التسجيل مرفوض ومسمار التثبيت مفكوك: العارضة غير مثبتة تثبيتًا تامًا فقد تنزلق أو تدور عند المثبت. اربط المسمار أولًا.","Recording is refused while the clamp screw is loose: the beam is not completely clamped and may slip or rotate at the clamp. Tighten the screw first.");return;}
    const s1=session.rows.length<LAB_CT.DISCS;
    const L=ctCurL(b);
    if(s1&&b.Lidx!==1){hint.textContent=T("المرحلة الأولى تُعمل على الطول الأوسط L = ","The first stage is worked at the middle length L = ")+b.mat.Ls[1].toFixed(2)+T(" m فقط: فكّ المسمار وازحلق العارضة إليه واربطه، ثم سجّل."," m only: loosen the screw, slide the beam to it and tighten it, then record.");return;}
    if(!s1&&b.s1L!=null&&L===b.s1L){hint.textContent=T("هذا هو طول المرحلة الأولى نفسه: المرحلة الثانية تحتاج الطولين الآخرين. فكّ الكتل، وفكّ المسمار، وازحلق إلى طول آخر.","This is the length of the first stage itself: the second stage needs the two other lengths. Remove the masses, loosen the screw and slide to another length.");return;}
    if(!s1&&b.rows2.some(r=>r.L===L)){hint.textContent=T("هذا الطول مسجّل في المرحلة الثانية من قبل: انقل العارضة إلى الطول المتبقي.","This length is already recorded in the second stage: move the beam to the remaining length.");return;}
    if(!b.gaugeDown){hint.textContent=T("التسجيل مرفوض والمقياس مرفوع: مكبسه في الهواء لا يلامس العارضة فلا يقيس شيئًا. أنزله بيدك حتى التلامس أولًا.","Recording is refused while the gauge is raised: its plunger is in the air, not touching the beam, so it measures nothing. Lower it by hand to contact first.");return;}
    const R=parseReading(q("#ctInR").value);
    if(isNaN(R)){hint.textContent=T("اكتب قراءة المقياس القرصي من وجهه المكبّر بالملليمتر أولًا: الملليمترات الكاملة على العدّاد الصغير زائد أقسام الإبرة الكبيرة في 0.01 mm.","Type the dial gauge reading from its enlarged face in millimetres first: the whole millimetres on the small counter plus the divisions of the large needle times 0.01 mm.");return;}
    if(b.discs===0&&(b.zero==null||(s1&&session.rows.length===0))){
      if(!(R>0&&R<=2)){hint.textContent=T("قراءة الصفر على هذه المنصة صغيرة دائمًا لأنها انضغاط المكبس الابتدائي فقط (أقل من 2 mm): راجع قراءتك، وتذكّر الملليمترات الكاملة على العدّاد الصغير.","The zero reading on this bench is always small because it is only the initial compression of the plunger (less than 2 mm): check your reading, and remember the whole millimetres on the small counter.");return;}
      b.zero=R;b.zeroL=L;
      if(s1)b.zero1=R;
      if(s1&&b.s1L==null)b.s1L=L;
      q("#ctInR").value="";
      hint.textContent=T("سجّلت قراءة الصفر ","You recorded the zero reading ")+R.toFixed(2)+T(" mm عند الطول L = "," mm at the length L = ")+L.toFixed(2)+T(" m. "," m. ")+(s1?T("الآن علّق الكتلة الأولى من الصينية أو بزر التعليق، واقرأ المقياس عند كل حمل وسجّل صفوفه.","Now hang the first mass from the tray or with the hang button, and read the gauge at each load and record its rows.") :T("الآن علّق كتلتين بالضبط (الحمل الثابت 1.0 kg) واقرأ المقياس وسجّل صف هذا الطول.","Now hang exactly two masses (the fixed load of 1.0 kg), read the gauge and record the row for this length."));
      paint();return;
    }
    if(b.zero==null){hint.textContent=T("سجّل قراءة الصفر أولًا عند هذا الطول بعد فك الأحمال كلها.","Record the zero reading first at this length after removing all the loads.");return;}
    if(s1){
      if(b.discs===0){hint.textContent=T("سجّلت ","You have recorded ")+AR(session.rows.length)+T(" من خمسة صفوف أحمال، والعلّاقة فارغة الآن: علّق الكتل من جديد حتى الحمل الذي لم تسجّله وكرر القراءة والتسجيل."," of the five load rows, and the hanger is now empty: hang the masses again up to the load you have not recorded and repeat the reading and recording.");return;}
      if(session.rows.some(r=>r.k===b.discs)){hint.textContent=T("حمل ","The load of ")+(b.discs*LAB_CT.DMASS).toFixed(1)+T(" kg مسجّل من قبل: علّق الكتلة التالية، أو احذف صفّه من الجدول إن أردت إعادة قياسه."," kg is already recorded: hang the next mass, or delete its row from the table if you want to remeasure it.");return;}
      if(!(R>b.zero&&R<=10)){hint.textContent=T("قراءة الحمل يجب أن تكون أكبر من قراءة الصفر وألا تتجاوز مدى المقياس (10 mm): راجع قراءتك، وتذكّر أن الملليمترات الكاملة على العدّاد الصغير.","The load reading must be greater than the zero reading and within the range of the gauge (10 mm): check your reading, and remember that the whole millimetres are on the small counter.");return;}
      const row={k:b.discs,m:b.discs*LAB_CT.DMASS,W:b.discs*LAB_CT.DMASS*LAB_CT.G,R:R,dep:R-b.zero};
      session.rows.push(row);session.rows.sort((a,z)=>a.k-z.k);
      q("#ctInR").value="";
      hint.textContent=T("سجّلت صف الحمل ","You recorded the row of the load ")+row.m.toFixed(1)+T(" kg: قراءة المقياس "," kg: a gauge reading of ")+R.toFixed(2)+T(" mm، فالهبوط δ = القراءة ناقص قراءة الصفر = "," mm, so the depression delta = reading minus zero reading = ")+row.dep.toFixed(2)+T(" mm."," mm.")+(session.rows.length>=LAB_CT.DISCS?T(" اكتملت صفوف المرحلة الأولى الخمسة على الطول L = "," The five rows of the first stage are complete at the length L = ")+L.toFixed(2)+T(" m. الآن المرحلة الثانية: فكّ الكتل كلها، وفكّ مسمار التثبيت، وازحلق العارضة إلى طول آخر، واربط المسمار، وأنزل المقياس وسجّل صفر الطول الجديد، ثم علّق كتلتين وسجّل صف الطول، وكرر على الطول الثالث."," m. Now the second stage: remove all the masses, loosen the clamp screw, slide the beam to another length, tighten the screw, lower the gauge and record the zero of the new length, then hang two masses and record the row for the length, and repeat at the third length.") :T(" علّق الكتلة التالية وكرر."," Hang the next mass and repeat."));
      paint();return;
    }
    /* stage 2 row at the fixed load */
    if(b.discs===0){hint.textContent=T("سجّلت صفر هذا الطول: علّق كتلتين بالضبط (الحمل الثابت 1.0 kg) ثم اقرأ المقياس وسجّل صف الطول.","You recorded the zero of this length: hang exactly two masses (the fixed load of 1.0 kg), then read the gauge and record the row for this length.");return;}
    if(b.discs!==LAB_CT.K2){hint.textContent=T("حمل المرحلة الثانية ثابت وهو كتلتان (1.0 kg) فقط، وعلى علّاقتك الآن ","The load of the second stage is fixed at exactly two masses (1.0 kg), and your hanger now carries ")+AR(b.discs)+T(" : اضبط العدد إلى كتلتين بالضبط قبل التسجيل.",": set the number to exactly two before recording.");return;}
    if(!(R>b.zero&&R<=10)){hint.textContent=T("قراءة الحمل يجب أن تكون أكبر من قراءة الصفر وألا تتجاوز مدى المقياس (10 mm): راجع قراءتك.","The load reading must be greater than the zero reading and within the range of the gauge (10 mm): check your reading.");return;}
    const row2={L:L,zero:b.zero,R:R,dep:R-b.zero};
    b.rows2.push(row2);b.rows2.sort((a,z)=>a.L-z.L);
    q("#ctInR").value="";
    const ref=session.rows.find(r=>r.k===LAB_CT.K2);
    const pred=Math.pow(L/b.s1L,3),meas=ref?row2.dep/ref.dep:0;
    hint.textContent=T("سجّلت صف الطول L = ","You recorded the row for the length L = ")+L.toFixed(2)+T(" m عند الحمل الثابت: الهبوط "," m at the fixed load: the depression is ")+row2.dep.toFixed(2)+T(" mm، ونسبته إلى هبوط الطول الأول عند الحمل نفسه "," mm, and its ratio to the depression of the first length at the same load is ")+meas.toFixed(3)+T("، بينما نسبة مكعبي الطولين "," while the ratio of the cubes of the two lengths is ")+pred.toFixed(3)+T(". ", ". ")+(b.rows2.length>=2?T("اكتملت المرحلة الثانية: افتح تبويب الرسم والاستخراج لترى استخراج معامل يونج وفحص قانون الطول كاملًا.","The second stage is complete: open the graph and extraction tab to see the extraction of Young's modulus and the full length law check.") :T("بقي طول واحد: فكّ الكتلتين، وفكّ المسمار، وازحلق إلى الطول المتبقي وكرر.","One length remains: remove the two masses, loosen the screw, slide to the remaining length and repeat."));
    paint();
  };
  const sceneBox=q("#ctScene");
  if(sceneBox){
    sceneBox.addEventListener("click",e=>{
      let t=e.target;
      while(t&&t!==sceneBox){
        if(t.id==="ctTrayG"){q("#ctHang").click();return;}
        if(t.id==="ctHangG"){q("#ctRem").click();return;}
        if(t.id==="ctScrewG"){toggleScrew();return;}
        t=t.parentNode;
      }
    });
    let dragG=null,dragB=null;
    sceneBox.addEventListener("pointerdown",e=>{
      let t=e.target;
      while(t&&t!==sceneBox){
        if(t.id==="ctGaugeG"){
          if(b.zero!=null||session.finished)return;
          dragG={y:e.clientY,drop:b.gaugeDrop,down:b.gaugeDown};try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}return;
        }
        if(t.id==="ctBeamG"){
          if(session.finished)return;
          if(b.locked){hint.textContent=T("المسمار مربوط: فكّ مسمار التثبيت أولًا قبل زحلقة العارضة.","The screw is tight: loosen the clamp screw first before sliding the beam.");return;}
          if(b.discs>0){hint.textContent=T("فكّ الكتل كلها عن العلّاقة أولًا قبل زحلقة العارضة.","Remove all the masses from the hanger first before sliding the beam.");return;}
          dragB={x:e.clientX,idx:b.Lidx};try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}return;
        }
        t=t.parentNode;
      }
    });
    sceneBox.addEventListener("pointermove",e=>{
      if(dragG){
        const d0=dragG.down?1:dragG.drop;
        let nd=Math.max(0,Math.min(1,d0+(e.clientY-dragG.y)/70));
        if(dragG.down&&nd<0.6){b.gaugeDown=false;b.gaugeDrop=0;dragG=null;hint.textContent=T("رُفع المقياس عن العارضة: أنزله من جديد حتى التلامس قبل أي تسجيل.","The gauge is raised off the beam: lower it again to contact before any recording.");paint();return;}
        b.gaugeDrop=nd;
        if(!dragG.down&&nd>=0.8){dragG=null;seatGauge();return;}
        paint();return;
      }
      if(dragB){
        const di=Math.round((e.clientX-dragB.x)/55);
        const ni=Math.max(0,Math.min(b.mat.Ls.length-1,dragB.idx+di));
        if(ni!==b.Lidx){b.Lidx=ni;b.zero=null;b.zeroL=null;b.gaugeDown=false;b.gaugeDrop=0;paint();}
      }
    });
    const endDrag=()=>{if(dragG&&!dragG.down&&!b.gaugeDown){b.gaugeDrop=0;paint();}dragG=null;dragB=null;};
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",endDrag);
  }
  paint();
  b15WireTabs(stage,"ct",b);
}
