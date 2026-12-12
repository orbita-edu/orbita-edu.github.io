
"use strict";
/* ---------- Exp 67 bench builder ---------- */
function fxPhase(session){
  const b=session.bench;
  if(session.finished)return "done";
  if(!b.dims)return "dims";
  if(!b.gaugeDown)return "gauge";
  if(b.zero==null)return "zero";
  if(session.rows.length<LAB_FLX.DISCS)return "loads";
  if(!b.check||!b.check.pass)return "check";
  return "ready";
}
function buildFxBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div id="fxDims"></div>
   <div class="lab-scene" id="fxScene" dir="ltr"></div>
   <p class="small" id="fxState" style="margin-top:6px"></p>
   <div id="fxDg" style="margin:4px auto 0;max-width:400px"></div>
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" id="fxRLab" for="fxInR"></label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="fxInR" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
   </div>
   <div class="lab-matrow" style="align-items:center;margin-top:8px">
     <button type="button" class="btn ghost sm" id="fxHang" style="min-height:44px"></button>
     <button type="button" class="btn ghost sm" id="fxRem" style="min-height:44px"></button>
     <button type="button" class="btn ghost sm" id="fxGaugeBtn" style="min-height:44px"></button>
   </div>
   <button class="btn amber block" id="fxRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="fxHint"></p>
   ${b15TabsHTML("fx")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#fxHint");
  let dimsKey="";
  const paintDims=()=>{
    const w=q("#fxDims");if(!w)return;
    const key=b.dims?("rec"+(b.zero!=null?"z":"")):"open";
    if(key===dimsKey)return;
    dimsKey=key;
    if(!b.dims){
      w.innerHTML=`
       <h4 style="margin:10px 0 6px">${T("الخطوة التمهيدية: قياس عرض القضيب وعمقه","Preliminary step: measure the breadth and depth of the rod")}</h4>
       <p class="small" style="margin:0 0 6px">${T("الفرجار الفيرنيري ممسك بعرض القضيب b (أصغر تدريج 0.05 mm) والميكرومتر ممسك بعمقه d (أصغر تدريج 0.01 mm). اقرأ الأداتين بعناية واكتب قراءتيك: هما ما سيدخل في عزم القصور عند الاستخراج، والعمق بالذات يدخل مكعبًا.","The vernier caliper is holding the breadth b of the rod (least count 0.05 mm) and the micrometer is holding its depth d (least count 0.01 mm). Read the two instruments carefully and type your readings: they are what enters the second moment of area at extraction, and the depth in particular enters cubed.")}</p>
       <div style="margin:0 auto;max-width:400px">${LAB_INSTRUMENTS.vernier(b.bT)}</div>
       <div class="lab-field" style="margin-top:4px"><label class="fldlbl" for="fxInB">${T("قراءة الفرجار: العرض b","Caliper reading: breadth b")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="fxInB" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
       <div style="margin:10px auto 0;max-width:400px">${LAB_INSTRUMENTS.micrometer(b.dT)}</div>
       <div class="lab-field" style="margin-top:4px"><label class="fldlbl" for="fxInD">${T("قراءة الميكرومتر: العمق d","Micrometer reading: depth d")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="fxInD" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
       <button type="button" class="btn primary block" id="fxDimBtn" style="margin-top:10px;min-height:50px">${T("تسجيل العرض والعمق","Record the breadth and depth")}</button>`;
      q("#fxDimBtn").onclick=()=>{
        if(session.finished)return;
        const bv=parseReading(q("#fxInB").value),dv=parseReading(q("#fxInD").value);
        if(isNaN(bv)||!(bv>=10&&bv<=60)){hint.textContent=T("اكتب قراءة عرض صحيحة من الفرجار بالملليمتر: الملليمترات الكاملة على التدريج الرئيسي زائد قسم الفيرنير المطابق في 0.05 mm.","Type a valid breadth reading from the caliper in millimetres: the whole millimetres on the main scale plus the coinciding vernier division times 0.05 mm.");return;}
        if(isNaN(dv)||!(dv>=2&&dv<=15)){hint.textContent=T("اكتب قراءة عمق صحيحة من الميكرومتر بالملليمتر: الملليمترات وأنصافها على الكم زائد قسم الطارة في 0.01 mm.","Type a valid depth reading from the micrometer in millimetres: the millimetres and half millimetres on the sleeve plus the thimble division on the datum line times 0.01 mm.");return;}
        b.dims={b:bv,d:dv};dimsKey="";
        hint.textContent=T("سجّلت العرض b = ","You recorded the breadth b = ")+bv.toFixed(2)+T(" mm والعمق d = "," mm and the depth d = ")+dv.toFixed(2)+T(" mm. الآن أنزل المقياس القرصي على القضيب: اسحبه في المشهد إلى أسفل حتى يلامس مكبسه سطح القضيب عند المنتصف، أو اضغط زر الإنزال."," mm. Now lower the dial gauge onto the rod: drag it down in the scene until its plunger touches the surface of the rod at the centre, or press the lower button.");
        paint();
      };
    }else{
      w.innerHTML=`<p class="small" style="margin:8px 0 0">${T("أبعاد القضيب المسجلة من قراءتيك: العرض ","Recorded dimensions of the rod from your readings: breadth ")}<b dir="ltr">b = ${b.dims.b.toFixed(2)} mm</b>${T(" والعمق "," and depth ")}<b dir="ltr">d = ${b.dims.d.toFixed(2)} mm</b>${T("، والبحر المعلن ","; the stated span ")}<b dir="ltr">L = ${b.mat.L.toFixed(2)} m</b>${b.zero==null?` <button type="button" class="btn ghost sm" id="fxRedo">${T("قياس من جديد","Measure again")}</button>`:""}</p>`;
      const rd=q("#fxRedo");
      if(rd)rd.onclick=()=>{if(b.zero!=null)return;b.dims=null;dimsKey="";hint.textContent=T("أعد قراءة الفرجار والميكرومتر واكتب قراءتيك من جديد.","Read the caliper and the micrometer again and type your readings afresh.");paint();};
    }
  };
  const paint=()=>{
    paintDims();
    const sc=q("#fxScene");if(sc)sc.innerHTML=fxSceneSVG(b);
    const dg=q("#fxDg");if(dg)dg.innerHTML=LAB_INSTRUMENTS.dialGauge(fxDisp(b));
    const ph=fxPhase(session);
    const st=q("#fxState");
    if(st)st.textContent=
      ph==="dims"?T("الخطوة التمهيدية أولًا: قِس عرض القضيب بالفرجار وعمقه بالميكرومتر وسجّل قراءتيك.","The preliminary step first: measure the breadth of the rod with the caliper and its depth with the micrometer and record your readings.")
      :ph==="gauge"?T("المقياس القرصي مرفوع ومكبسه في الهواء: أنزله بيدك حتى يلامس القضيب، فقبل التلامس لا يقيس شيئًا ويرفض التسجيل.","The dial gauge is raised and its plunger is in the air: lower it by hand until it touches the rod, for before contact it measures nothing and recording is refused.")
      :ph==="zero"?T("المقياس جالس على القضيب بلا أحمال وإبرته على قراءة الصفر: اقرأها على الوجه المكبّر واكتبها وسجّلها.","The gauge is seated on the rod with no loads and its needle stands at the zero reading: read it on the enlarged face, type it and record it.")
      :ph==="loads"?T("الحمل الحالي على العلّاقة: ","The current load on the hanger: ")+(b.discs*LAB_FLX.DMASS).toFixed(1)+T(" kg. اقرأ المقياس واكتب قراءته وسجّل الصف، ثم علّق الكتلة التالية."," kg. Read the gauge, type its reading and record the row, then hang the next mass.")
      :ph==="check"?T("اكتملت صفوف الأحمال الخمسة: فكّ الكتل كلها واحدة فواحدة، ثم اقرأ المقياس وسجّل فحص التفريغ.","The five load rows are complete: remove all the masses one by one, then read the gauge and record the unloading check.")
      :ph==="ready"?T("اكتملت القياسات ونجح فحص التفريغ: افتح تبويب الرسم والاستخراج لاستخراج معامل يونج وإنهاء التجربة.","The measurements are complete and the unloading check passed: open the graph and extraction tab to extract Young's modulus and finish the experiment.")
      :T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
    const rl=q("#fxRLab");
    if(rl)rl.textContent=ph==="zero"?T("قراءة المقياس القرصي: قراءة الصفر بلا حمل","Dial gauge reading: the zero reading with no load")
      :ph==="check"?T("قراءة المقياس القرصي: بعد فك الأحمال كلها","Dial gauge reading: after removing all the loads")
      :T("قراءة المقياس القرصي عند الحمل الحالي","Dial gauge reading at the current load");
    const rc=q("#fxRec");
    if(rc)rc.textContent=
      ph==="dims"?T("سجّل العرض والعمق من الخطوة التمهيدية أولًا","Record the breadth and depth from the preliminary step first")
      :ph==="gauge"?T("أنزل المقياس القرصي على القضيب أولًا","Lower the dial gauge onto the rod first")
      :ph==="zero"?T("تسجيل قراءة الصفر","Record the zero reading")
      :ph==="loads"?(b.discs===0&&session.rows.length===0?T("تسجيل قراءة الصفر من جديد (تصحيح)","Record the zero reading again (correction)"):session.rows.some(r=>r.k===b.discs)?T("هذا الحمل مسجّل: علّق الكتلة التالية","This load is recorded: hang the next mass"):T("تسجيل صف الحمل الحالي","Record the row for the current load"))
      :ph==="check"?(b.discs>0?T("فكّ الكتل كلها قبل تسجيل فحص التفريغ","Remove all the masses before recording the unloading check"):T("تسجيل فحص التفريغ","Record the unloading check"))
      :ph==="ready"?T("اكتملت القراءات: الاستخراج في تبويب الرسم","The readings are complete: the extraction is in the graph tab")
      :T("انتهت التجربة","The experiment is finished");
    const hb=q("#fxHang");if(hb){hb.textContent=T("تعليق كتلة 0.5 kg","Hang a 0.5 kg mass");hb.disabled=b.discs>=LAB_FLX.DISCS||session.finished;}
    const rb=q("#fxRem");if(rb){rb.textContent=T("إزالة الكتلة العليا","Remove the top mass");rb.disabled=b.discs<=0||session.finished;}
    const gb=q("#fxGaugeBtn");
    if(gb){
      gb.textContent=b.gaugeDown?T("رفع المقياس القرصي","Raise the dial gauge"):T("إنزال المقياس القرصي على القضيب","Lower the dial gauge onto the rod");
      gb.disabled=b.zero!=null||session.finished;
    }
    paintFxData(session);
  };
  const seatGauge=()=>{
    b.gaugeDown=true;b.gaugeDrop=1;
    hint.textContent=T("جلس المقياس على القضيب: مكبسه يلامس سطح القضيب عند منتصفه، وإبرته استقرت على قراءة صفر صغيرة هي انضغاط المكبس الابتدائي. اقرأها على الوجه المكبّر واكتبها وسجّلها قبل تعليق أي كتلة.","The gauge is seated on the rod: its plunger touches the surface of the rod at its centre, and its needle has settled on a small zero reading, the initial compression of the plunger. Read it on the enlarged face, type it and record it before hanging any mass.");
    paint();
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#fxGaugeBtn").onclick=()=>{
    if(session.finished||b.zero!=null)return;
    if(!b.gaugeDown)seatGauge();
    else{b.gaugeDown=false;b.gaugeDrop=0;hint.textContent=T("رُفع المقياس عن القضيب وعاد مكبسه إلى الهواء: أنزله من جديد حتى التلامس قبل أي تسجيل.","The gauge is raised off the rod and its plunger is back in the air: lower it again to contact before any recording.");paint();}
  };
  q("#fxHang").onclick=()=>{
    if(session.finished)return;
    if(!b.dims){hint.textContent=T("الخطوة التمهيدية أولًا: سجّل عرض القضيب وعمقه قبل تعليق أي كتلة.","The preliminary step first: record the breadth and depth of the rod before hanging any mass.");return;}
    if(!b.gaugeDown){hint.textContent=T("أنزل المقياس القرصي على القضيب أولًا حتى يلامس مكبسه سطحه، فمن دونه لا قراءة تُسجّل.","Lower the dial gauge onto the rod first until its plunger touches its surface, for without it no reading can be recorded.");return;}
    if(b.zero==null){hint.textContent=T("سجّل قراءة الصفر أولًا بلا أي حمل، فالهبوط عند كل حمل هو فرق قراءته عن هذا الصفر.","Record the zero reading first with no load, for the depression at each load is the difference of its reading from this zero.");return;}
    if(b.discs>=LAB_FLX.DISCS){hint.textContent=T("العلّاقة تحمل الكتل الخمس كلها: هذا أقصى حمل في التجربة.","The hanger carries all five masses: this is the largest load of the experiment.");return;}
    b.discs++;
    hint.textContent=T("علّقت كتلة 0.5 kg: الحمل الآن ","You hung a 0.5 kg mass: the load is now ")+(b.discs*LAB_FLX.DMASS).toFixed(1)+T(" kg، وانحنى القضيب أكثر وتحركت إبرة المقياس إلى قراءة جديدة. اقرأها واكتبها وسجّل الصف."," kg, and the rod bent further and the gauge needle moved to a new reading. Read it, type it and record the row.");
    paint();
  };
  q("#fxRem").onclick=()=>{
    if(session.finished)return;
    if(b.discs<=0){hint.textContent=T("العلّاقة فارغة: لا كتلة عليها لإزالتها.","The hanger is empty: there is no mass on it to remove.");return;}
    b.discs--;
    hint.textContent=b.discs===0
      ?T("أزلت آخر كتلة: العلّاقة فارغة والقضيب عاد مستقيمًا. إن كنت قد سجّلت الصفوف الخمسة فاقرأ المقياس الآن وسجّل فحص التفريغ.","You removed the last mass: the hanger is empty and the rod is straight again. If you have recorded the five rows, read the gauge now and record the unloading check.")
      :T("أزلت الكتلة العليا: الحمل الآن ","You removed the top mass: the load is now ")+(b.discs*LAB_FLX.DMASS).toFixed(1)+T(" kg."," kg.");
    paint();
  };
  q("#fxRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.dims){hint.textContent=T("لا تسجيل قبل الخطوة التمهيدية: قِس العرض بالفرجار والعمق بالميكرومتر وسجّلهما أولًا.","No recording before the preliminary step: measure the breadth with the caliper and the depth with the micrometer and record them first.");return;}
    if(!b.gaugeDown){hint.textContent=T("التسجيل مرفوض والمقياس مرفوع: مكبسه في الهواء لا يلامس القضيب فلا يقيس شيئًا. أنزله بيدك حتى التلامس أولًا.","Recording is refused while the gauge is raised: its plunger is in the air, not touching the rod, so it measures nothing. Lower it by hand to contact first.");return;}
    const R=parseReading(q("#fxInR").value);
    if(isNaN(R)){hint.textContent=T("اكتب قراءة المقياس القرصي من وجهه المكبّر بالملليمتر أولًا: الملليمترات الكاملة على العدّاد الصغير زائد أقسام الإبرة الكبيرة في 0.01 mm.","Type the dial gauge reading from its enlarged face in millimetres first: the whole millimetres on the small counter plus the divisions of the large needle times 0.01 mm.");return;}
    if(b.discs===0&&session.rows.length===0){
      if(!(R>0&&R<=2)){hint.textContent=T("قراءة الصفر على هذه المنصة صغيرة دائمًا لأنها انضغاط المكبس الابتدائي فقط (أقل من 2 mm): راجع قراءتك، وتذكّر الملليمترات الكاملة على العدّاد الصغير.","The zero reading on this bench is always small because it is only the initial compression of the plunger (less than 2 mm): check your reading, and remember the whole millimetres on the small counter.");return;}
      b.zero=R;q("#fxInR").value="";
      hint.textContent=T("سجّلت قراءة الصفر ","You recorded the zero reading ")+R.toFixed(2)+T(" mm. الآن علّق الكتلة الأولى من الصينية أو بزر التعليق، واقرأ المقياس عند كل حمل وسجّل صفوفه."," mm. Now hang the first mass from the tray or with the hang button, and read the gauge at each load and record its rows.");
      paint();return;
    }
    if(b.discs===0&&session.rows.length<LAB_FLX.DISCS){
      hint.textContent=T("سجّلت ","You have recorded ")+AR(session.rows.length)+T(" من خمسة صفوف أحمال، والعلّاقة فارغة الآن: علّق الكتل من جديد حتى الحمل الذي لم تسجّله وكرر القراءة والتسجيل."," of the five load rows, and the hanger is now empty: hang the masses again up to the load you have not recorded and repeat the reading and recording.");return;
    }
    if(b.discs===0){
      if(!(R>=0&&R<=10)){hint.textContent=T("اكتب قراءة صحيحة للمقياس بعد التفريغ بالملليمتر.","Type a valid gauge reading after unloading, in millimetres.");return;}
      const diff=Math.abs(R-b.zero);
      b.check={R:R,diff:diff,pass:diff<=LAB_FLX.LC+1e-9};
      q("#fxInR").value="";
      hint.textContent=b.check.pass
        ?T("نجح فحص التفريغ: القراءة بعد فك الأحمال ","The unloading check passed: the reading after unloading is ")+R.toFixed(2)+T(" mm، والفرق عن قراءة الصفر "," mm, and the difference from the zero reading is ")+diff.toFixed(2)+T(" mm، أي ضمن أصغر تدريج واحد، فالانحناء كان مرنًا تمامًا. افتح تبويب الرسم والاستخراج."," mm, within one least count, so the bending was perfectly elastic. Open the graph and extraction tab.")
        :T("لم ينجح فحص التفريغ: القراءة بعد فك الأحمال ","The unloading check did not pass: the reading after unloading is ")+R.toFixed(2)+T(" mm، والفرق عن قراءة الصفر "," mm, and the difference from the zero reading is ")+diff.toFixed(2)+T(" mm، أكبر من أصغر تدريج (0.01 mm). تأكد أن العلّاقة فارغة تمامًا وأن المقياس ما زال جالسًا، واقرأ من جديد وسجّل الفحص مرة أخرى."," mm, more than one least count (0.01 mm). Make sure the hanger is completely empty and the gauge is still seated, read again and record the check once more.");
      paint();return;
    }
    if(session.rows.length>=LAB_FLX.DISCS){hint.textContent=T("سجّلت صفوف الأحمال الخمسة كلها: فكّ الكتل كلها وسجّل فحص التفريغ.","You have recorded all five load rows: remove all the masses and record the unloading check.");return;}
    if(b.zero==null){hint.textContent=T("سجّل قراءة الصفر أولًا بعد فك الأحمال كلها.","Record the zero reading first after removing all the loads.");return;}
    if(session.rows.some(r=>r.k===b.discs)){hint.textContent=T("حمل ","The load of ")+(b.discs*LAB_FLX.DMASS).toFixed(1)+T(" kg مسجّل من قبل: علّق الكتلة التالية، أو احذف صفّه من الجدول إن أردت إعادة قياسه."," kg is already recorded: hang the next mass, or delete its row from the table if you want to remeasure it.");return;}
    if(!(R>b.zero&&R<=10)){hint.textContent=T("قراءة الحمل يجب أن تكون أكبر من قراءة الصفر وألا تتجاوز مدى المقياس (10 mm): راجع قراءتك، وتذكّر أن الملليمترات الكاملة على العدّاد الصغير.","The load reading must be greater than the zero reading and within the range of the gauge (10 mm): check your reading, and remember that the whole millimetres are on the small counter.");return;}
    const row={k:b.discs,m:b.discs*LAB_FLX.DMASS,W:b.discs*LAB_FLX.DMASS*LAB_FLX.G,R:R};
    session.rows.push(row);session.rows.sort((a,z)=>a.k-z.k);
    q("#fxInR").value="";
    hint.textContent=T("سجّلت صف الحمل ","You recorded the row of the load ")+row.m.toFixed(1)+T(" kg: قراءة المقياس "," kg: a gauge reading of ")+R.toFixed(2)+T(" mm، فالهبوط δ = القراءة ناقص قراءة الصفر = "," mm, so the depression delta = reading minus zero reading = ")+(R-b.zero).toFixed(2)+T(" mm."," mm.")+(session.rows.length>=LAB_FLX.DISCS?T(" اكتملت الصفوف الخمسة: فكّ الكتل كلها واحدة فواحدة ثم سجّل فحص التفريغ."," The five rows are complete: remove all the masses one by one, then record the unloading check."):T(" علّق الكتلة التالية وكرر."," Hang the next mass and repeat."));
    paint();
  };
  const sceneBox=q("#fxScene");
  if(sceneBox){
    sceneBox.addEventListener("click",e=>{
      let t=e.target;
      while(t&&t!==sceneBox){
        if(t.id==="fxTrayG"){q("#fxHang").click();return;}
        if(t.id==="fxHangG"){q("#fxRem").click();return;}
        t=t.parentNode;
      }
    });
    let drag=null;
    sceneBox.addEventListener("pointerdown",e=>{
      if(b.zero!=null||session.finished)return;
      let t=e.target;
      while(t&&t!==sceneBox){
        if(t.id==="fxGaugeG"){drag={y:e.clientY,drop:b.gaugeDrop,down:b.gaugeDown};try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}return;}
        t=t.parentNode;
      }
    });
    sceneBox.addEventListener("pointermove",e=>{
      if(!drag)return;
      const d0=drag.down?1:drag.drop;
      let nd=Math.max(0,Math.min(1,d0+(e.clientY-drag.y)/70));
      if(drag.down&&nd<0.6){b.gaugeDown=false;b.gaugeDrop=0;drag=null;hint.textContent=T("رُفع المقياس عن القضيب: أنزله من جديد حتى التلامس قبل أي تسجيل.","The gauge is raised off the rod: lower it again to contact before any recording.");paint();return;}
      b.gaugeDrop=nd;
      if(!drag.down&&nd>=0.8){drag=null;seatGauge();return;}
      paint();
    });
    const endDrag=()=>{if(!drag)return;const wasDown=drag.down;drag=null;if(!wasDown&&!b.gaugeDown){b.gaugeDrop=0;paint();}};
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",endDrag);
  }
  paint();
}
