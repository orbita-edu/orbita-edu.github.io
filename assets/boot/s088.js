
"use strict";
/* ---------- Exp 69 bench builder ---------- */
function twPhase(session){
  const b=session.bench;
  if(session.finished)return "done";
  if(!b.dims)return "dims";
  if(!b.locked)return "lock";
  const s1=session.rows.length>=3;
  if(!s1&&b.Lidx!==1)return "wrongL";
  if(s1&&b.rows2.length===0&&b.Lidx===1)return "moveL";
  if(s1&&b.rows2.length===0&&b.rings!==2)return "rings2";
  if(b.phase==="swinging")return "swinging";
  if(b.phase==="stopped")return "stopped";
  if(b.phase==="twisted")return "twisted";
  return "ready";
}
function twTick(session){
  const b=session.bench;
  if(b.phase==="swinging"||b.phase==="stopped"){
    const el=(Date.now()-b.swingT0)/1000;
    b.twist=b.th0*Math.exp(-el/LAB_TW.TAU)*Math.cos(2*Math.PI*el/b.Tcur);
    if(b.phase==="swinging")b.count=Math.floor(el/b.Tcur);
  }else if(b.phase!=="twisted"){
    b.twist=0;
  }
}
function buildTwBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div id="twDims"></div>
   <div class="lab-matrow" id="twLens" style="align-items:center"></div>
   <div class="lab-scene" id="twScene" dir="ltr"></div>
   <p class="small" id="twState" style="margin-top:6px"></p>
   <div class="lab-matrow" style="align-items:center;margin-top:8px">
     <div id="twWatch" dir="ltr" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:24px;font-weight:700;background:#0f1b24;color:#7dd3fc;border-radius:8px;padding:5px 16px;min-width:118px;text-align:center">0.00</div>
     <button type="button" class="btn ghost sm" id="twStopW" style="min-height:44px">${T("إيقاف الساعة","Stop the watch")}</button>
     <span class="small" id="twWatchInfo"></span>
   </div>
   <div class="lab-matrow" style="align-items:center;margin-top:8px">
     <button type="button" class="btn ghost sm" id="twLock" style="min-height:44px"></button>
     <button type="button" class="btn ghost sm" id="twRingAdd" style="min-height:44px"></button>
     <button type="button" class="btn ghost sm" id="twRingRem" style="min-height:44px"></button>
   </div>
   <div class="lab-matrow" style="align-items:center;margin-top:8px">
     <button type="button" class="btn amber sm" id="twTwist" style="min-height:48px">${T("لفّ القرص إلى 30 درجة وأفلته","Twist the disc to 30 degrees and release")}</button>
     <button type="button" class="btn ghost sm" id="twReset" style="min-height:48px">${T("تصفير التشغيل","Reset the run")}</button>
   </div>
   <button class="btn amber block" id="twRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="twHint"></p>
   ${b15TabsHTML("tw")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#twHint");
  let dimsKey="";
  const paintDims=()=>{
    const w=q("#twDims");if(!w)return;
    const key=b.dims?"rec":"open";
    if(key===dimsKey)return;
    dimsKey=key;
    if(!b.dims){
      w.innerHTML=`
       <h4 style="margin:10px 0 6px">${T("الخطوة التمهيدية: قياس قطر السلك بالميكرومتر","Preliminary step: measure the diameter of the wire with the micrometer")}</h4>
       <p class="small" style="margin:0 0 6px">${T("الميكرومتر ممسك بقطر السلك D (أصغر تدريج 0.01 mm). اقرأه بعناية واكتب قراءتك: نصفها هو نصف القطر r الذي سيدخل في الاستخراج أس أربعة، فهي أدق قراءة في التجربة كلها.","The micrometer is holding the diameter D of the wire (least count 0.01 mm). Read it carefully and type your reading: half of it is the radius r that will enter the extraction to the fourth power, so it is the most delicate reading of the whole experiment.")}</p>
       <div style="margin:0 auto;max-width:400px">${LAB_INSTRUMENTS.micrometer(b.DT)}</div>
       <div class="lab-field" style="margin-top:4px"><label class="fldlbl" for="twInD">${T("قراءة الميكرومتر: قطر السلك D","Micrometer reading: diameter of the wire D")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="twInD" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
       <button type="button" class="btn primary block" id="twDimBtn" style="margin-top:10px;min-height:50px">${T("تسجيل قطر السلك","Record the diameter of the wire")}</button>`;
      q("#twDimBtn").onclick=()=>{
        if(session.finished)return;
        const dv=parseReading(q("#twInD").value);
        if(isNaN(dv)||!(dv>=1&&dv<=3.5)){hint.textContent=T("اكتب قراءة قطر صحيحة من الميكرومتر بالملليمتر: الملليمترات وأنصافها على الكم زائد قسم الطارة الواقف على خط الإسناد في 0.01 mm.","Type a valid diameter reading from the micrometer in millimetres: the millimetres and half millimetres on the sleeve plus the thimble division standing on the datum line times 0.01 mm.");return;}
        b.dims={D:dv};dimsKey="";
        hint.textContent=T("سجّلت قطر السلك D = ","You recorded the diameter of the wire D = ")+dv.toFixed(2)+T(" mm، فنصف القطر r = "," mm, so the radius r = ")+(dv/2).toFixed(3)+T(" mm. الآن اضبط الطول: السلك على الطول الأوسط المطلوب للمرحلة الأولى، فاسحب الظرف في المشهد إن احتجت، ثم اربط الظرف من لمسه في المشهد أو من زره."," mm. Now set the length: the wire stands at the middle length required for the first stage, so drag the chuck in the scene if you need to, then lock the chuck by touching it in the scene or from its button.");
        paint();
      };
    }else{
      w.innerHTML=`<p class="small" style="margin:8px 0 0">${T("قطر السلك المسجل من قراءتك: ","Recorded diameter of the wire from your reading: ")}<b dir="ltr">D = ${b.dims.D.toFixed(2)} mm</b>${T("، فنصف القطر "," so the radius is ")}<b dir="ltr">r = ${(b.dims.D/2).toFixed(3)} mm</b>${session.rows.length===0?` <button type="button" class="btn ghost sm" id="twRedo">${T("قياس من جديد","Measure again")}</button>`:""}</p>`;
      const rd=q("#twRedo");
      if(rd)rd.onclick=()=>{if(session.rows.length)return;b.dims=null;dimsKey="";hint.textContent=T("أعد قراءة الميكرومتر واكتب قراءتك من جديد.","Read the micrometer again and type your reading afresh.");paint();};
    }
  };
  let sceneKey="",watchKey="";
  const paintScene=()=>{
    const key=[b.phase,Math.round(b.twist*2),b.Lidx,b.rings,b.count,b.stopCount,b.locked,b.dims?1:0].join("|");
    if(key!==sceneKey){sceneKey=key;const sc=q("#twScene");if(sc)sc.innerHTML=twSceneSVG(b);}
    const wv=twWatchDisp(b);
    const wkey=wv.toFixed(2)+"|"+b.watch.state;
    if(wkey!==watchKey){
      watchKey=wkey;
      const wd=q("#twWatch");if(wd)wd.textContent=wv.toFixed(2);
      const wi=q("#twWatchInfo");
      if(wi){
        if(b.watch.state==="idle")wi.textContent=T("ساعة الإيقاف مصفّرة: تبدأ من نفسها لحظة إفلاتك القرص.","The stopwatch is zeroed: it starts by itself the instant you release the disc.");
        else if(b.watch.state==="run")wi.textContent=T("الساعة تعمل: راقب عدّاد الذبذبات وأوقفها لحظة إتمامه عشر ذبذبات كاملة.","The watch is running: watch the oscillation counter and stop it at the instant it completes ten full oscillations.");
        else wi.textContent=T("زمن عشر ذبذبات: ","Time of ten oscillations: ")+b.watch.total.toFixed(2)+T(" s عند إيقافك، وعدد الذبذبات عند الإيقاف "," s at your stop, and the oscillation count at the stop was ")+(b.stopCount!=null?b.stopCount:0)+".";
      }
      const sb=q("#twStopW");if(sb)sb.disabled=b.watch.state!=="run";
    }
  };
  const paint=()=>{
    paintDims();
    const lr=q("#twLens");
    if(lr){
      const lockedSwing=b.phase==="swinging"||b.phase==="twisted";
      lr.innerHTML=`<span class="small" style="align-self:center">${T("طول السلك الحر L (يُضبط والظرف مفكوك):","Free length of the wire L (set while the chuck is loose):")}</span>`+LAB_TW.LS.map((L,i)=>`<button type="button" class="lab-chip${b.Lidx===i?" on":""}" data-lidx="${i}" ${(b.locked||lockedSwing||session.finished)?"disabled":""} dir="ltr">${L.toFixed(2)} m</button>`).join("");
      lr.querySelectorAll("button[data-lidx]").forEach(ch=>ch.onclick=()=>{slideTo(+ch.dataset.lidx);});
    }
    const ph=twPhase(session);
    const L=twCurL(b);
    const st=q("#twState");
    if(st)st.textContent=
      ph==="dims"?T("الخطوة التمهيدية أولًا: قِس قطر السلك بالميكرومتر وسجّل قراءتك.","The preliminary step first: measure the diameter of the wire with the micrometer and record your reading.")
      :ph==="lock"?T("الطول الحر الحالي على مسطرة المنصة L = ","The current free length on the bench scale is L = ")+L.toFixed(2)+T(" m، والظرف السفلي مفكوك: اسحب الظرف في المشهد أو استعمل رقائق الأطوال لضبط الطول، ثم اربط الظرف، فلا تسجيل والظرف مفكوك."," m, and the lower chuck is loose: drag the chuck in the scene or use the length chips to set the length, then lock the chuck, for there is no recording while the chuck is loose.")
      :ph==="wrongL"?T("المرحلة الأولى تُعمل على الطول الأوسط L = ","The first stage is worked at the middle length L = ")+LAB_TW.LS[1].toFixed(2)+T(" m: فكّ الظرف، وازحلق السلك إليه، واربط الظرف من جديد."," m: unlock the chuck, slide the wire to it, and lock the chuck again.")
      :ph==="moveL"?T("اكتملت تشكيلات المرحلة الأولى الثلاث على الطول الأوسط: فكّ الظرف وازحلق السلك إلى أحد الطولين الآخرين للمرحلة الثانية، واربط الظرف.","The three configurations of the first stage are complete at the middle length: unlock the chuck and slide the wire to one of the two other lengths for the second stage, and lock the chuck.")
      :ph==="rings2"?T("المرحلة الثانية على الطول L = ","Second stage at the length L = ")+L.toFixed(2)+T(" m تُعمل بتشكيلة الحلقتين: ضع الحلقتين على القرص بيدك، ثم لفّ القرص وأفلته ووقّت عشر ذبذبات."," m is worked with the two-ring configuration: place the two rings on the disc by hand, then twist the disc, release it and time ten oscillations.")
      :ph==="swinging"?T("القرص يذبذب التوائيًا حول محور السلك وسعته تخمد تدريجيًا: أتمّ العدّاد ","The disc is oscillating torsionally about the wire axis and its amplitude is decaying gradually: the counter has completed ")+b.count+T(" من عشر ذبذبات. أوقف الساعة لحظة بلوغه العاشرة."," of ten oscillations. Stop the watch at the instant it reaches the tenth.")
      :ph==="stopped"?T("أوقفت الساعة عند ","You stopped the watch at ")+(b.stopCount!=null?b.stopCount:0)+T(" ذبذبات وزمن "," oscillations and a time of ")+(b.watch.total!=null?b.watch.total.toFixed(2):"0.00")+T(" s: سجّل الصف إن كان العدّ عشرًا تامًا، وإلا صفّر التشغيل وكرر."," s: record the row if the count was exactly ten, otherwise reset the run and repeat.")
      :ph==="twisted"?T("أنت تمسك القرص ملفوفًا عند زاوية ","You are holding the disc twisted at an angle of ")+Math.abs(b.twist).toFixed(0)+T(" درجة: أفلت المؤشر ليبدأ الالتواء والتوقيت معًا."," degrees: release the pointer to start the twist and the timing together.")
      :ph==="ready"?(session.rows.length>=3?T("المرحلة الثانية على الطول L = ","Second stage at the length L = ")+L.toFixed(2)+T(" m وبتشكيلة الحلقتين على القرص: اسحب القرص في المشهد إلى زاوية (10 درجات على الأقل) وأفلته، أو استخدم زر اللف والإفلات."," m with the two-ring configuration on the disc: drag the disc in the scene to an angle (at least 10 degrees) and release it, or use the twist and release button.")
        :T("التشكيلة الحالية: ","Current configuration: ")+(b.rings===0?T("القرص وحده","the bare disc"):b.rings===1?T("القرص بحلقة واحدة","the disc with one ring"):T("القرص بحلقتين","the disc with two rings"))+T(" على الطول L = "," at the length L = ")+L.toFixed(2)+T(" m. اسحب القرص في المشهد إلى زاوية (10 درجات على الأقل) وأفلته، أو استخدم زر اللف والإفلات."," m. Drag the disc in the scene to an angle (at least 10 degrees) and release it, or use the twist and release button."))
      :T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
    const rc=q("#twRec");
    if(rc)rc.textContent=
      ph==="dims"?T("سجّل قطر السلك من الخطوة التمهيدية أولًا","Record the diameter of the wire from the preliminary step first")
      :ph==="lock"?T("اربط الظرف السفلي أولًا","Lock the lower chuck first")
      :ph==="wrongL"?T("اضبط السلك على طول المرحلة الأولى واربط الظرف","Set the wire to the first stage length and lock the chuck")
      :ph==="moveL"?T("انقل السلك إلى طول آخر أولًا","Move the wire to another length first")
      :ph==="rings2"?T("ضع الحلقتين على القرص أولًا","Place the two rings on the disc first")
      :ph==="swinging"?T("أوقف الساعة عند عشر ذبذبات كاملة أولًا","Stop the watch at ten complete oscillations first")
      :ph==="twisted"?T("أفلت القرص ليبدأ التوقيت أولًا","Release the disc to start the timing first")
      :ph==="stopped"?(b.stopCount===LAB_TW.N?T("تسجيل صف هذه التشكيلة (زمن عشر ذبذبات من ساعتك)","Record the row for this configuration (time of ten oscillations from your watch)"):T("هذا التشغيل لا يصلح صفًا: صفّر التشغيل وكرر التوقيت","This run cannot be a row: reset the run and repeat the timing"))
      :ph==="ready"?T("لفّ القرص وأفلته ووقّت عشر ذبذبات أولًا","Twist the disc, release it and time ten oscillations first")
      :T("انتهت التجربة","The experiment is finished");
    const lk=q("#twLock");if(lk){lk.textContent=b.locked?T("فكّ الظرف السفلي","Unlock the lower chuck"):T("ربط الظرف السفلي","Lock the lower chuck");lk.disabled=session.finished||b.phase==="swinging"||b.phase==="twisted";}
    const ra=q("#twRingAdd");if(ra){ra.textContent=T("وضع حلقة على القرص","Place a ring on the disc");ra.disabled=b.rings>=2||session.finished||b.phase==="swinging"||b.phase==="twisted";}
    const rr=q("#twRingRem");if(rr){rr.textContent=T("رفع الحلقة العليا","Remove the top ring");rr.disabled=b.rings<=0||session.finished||b.phase==="swinging"||b.phase==="twisted";}
    const tb=q("#twTwist");if(tb)tb.disabled=b.phase!=="ready"||session.finished;
    const rs=q("#twReset");if(rs)rs.disabled=b.phase==="ready"||session.finished;
    paintScene();
    paintTwData(session);
  };
  const resetRunSilent=()=>{
    b.phase="ready";b.twist=0;b.th0=0;b.Tcur=0;b.count=0;b.stopCount=null;
    b.watch={state:"idle",t0:0,total:null};sceneKey="";watchKey="";
  };
  const slideTo=(idx)=>{
    if(session.finished)return;
    if(b.locked){hint.textContent=T("الظرف مربوط والطول مثبت: فكّ الظرف السفلي أولًا قبل أي زحلقة.","The chuck is locked and the length is fixed: unlock the lower chuck first before any sliding.");return;}
    if(b.phase==="swinging"||b.phase==="twisted"){hint.textContent=T("لا زحلقة في وسط تشغيل: أوقف الساعة أو صفّر التشغيل أولًا.","No sliding in the middle of a run: stop the watch or reset the run first.");return;}
    idx=Math.max(0,Math.min(LAB_TW.LS.length-1,idx));
    if(idx===b.Lidx){hint.textContent=T("السلك على هذا الطول أصلًا: L = ","The wire is already at this length: L = ")+twCurL(b).toFixed(2)+T(" m."," m.");return;}
    b.Lidx=idx;resetRunSilent();
    hint.textContent=T("زحلقت الظرف السفلي بيدك على مسطرة المنصة: طول السلك الحر الآن L = ","You slid the lower chuck by hand along the bench scale: the free length of the wire is now L = ")+twCurL(b).toFixed(2)+T(" m. اربط الظرف لتثبيت الطول قبل أي تسجيل، فطول غير مثبت قد ينزلق أثناء الذبذبة."," m. Lock the chuck to fix the length before any recording, for an unfixed length may slip during the oscillation.");
    paint();
  };
  const toggleLock=()=>{
    if(session.finished)return;
    if(!b.dims){hint.textContent=T("الخطوة التمهيدية أولًا: سجّل قطر السلك قبل ضبط الطول وربط الظرف.","The preliminary step first: record the diameter of the wire before setting the length and locking the chuck.");return;}
    if(b.phase==="swinging"||b.phase==="twisted"){hint.textContent=T("لا ربط ولا فك في وسط تشغيل: أوقف الساعة أو صفّر التشغيل أولًا.","No locking or unlocking in the middle of a run: stop the watch or reset the run first.");return;}
    b.locked=!b.locked;
    hint.textContent=b.locked
      ?T("ربطت الظرف السفلي: طول السلك مثبت تمامًا عند L = ","You locked the lower chuck: the length of the wire is completely fixed at L = ")+twCurL(b).toFixed(2)+T(" m، وهذا هو شرط ثبات ثابت الالتواء طوال التوقيت. "," m, which is the condition for the torsion constant to stay constant throughout the timing. ")+(session.rows.length>=3?T("ضع الحلقتين على القرص ولفّه وأفلته ووقّت صف الطول.","Place the two rings on the disc, twist it, release it and time the row for this length."):(b.Lidx!==1?T("لكن المرحلة الأولى تُعمل على الطول الأوسط: فكّ الظرف وازحلق إليه ثم اربط من جديد.","But the first stage is worked at the middle length: unlock the chuck, slide to it and lock again.") :T("الآن ضع الحلقات بحسب التشكيلة، أو ابدأ بالقرص وحده، واسحب القرص إلى زاوية وأفلته.","Now place the rings according to the configuration, or start with the bare disc, and drag the disc to an angle and release it.")))
      :T("فككت الظرف السفلي: السلك حر الآن داخل الظرف، اسحب الظرف في المشهد أو استعمل رقائق الأطوال لضبط الطول الحر، ثم اربط الظرف من جديد.","You unlocked the lower chuck: the wire is now free inside the chuck; drag the chuck in the scene or use the length chips to set the free length, then lock the chuck again.");
    paint();
  };
  const setRings=(n)=>{
    if(session.finished)return;
    if(!b.dims){hint.textContent=T("الخطوة التمهيدية أولًا: سجّل قطر السلك قبل وضع أي حلقة.","The preliminary step first: record the diameter of the wire before placing any ring.");return;}
    if(!b.locked){hint.textContent=T("اربط الظرف السفلي أولًا: لا وضع حلقات ولا توقيت والطول غير مثبت.","Lock the lower chuck first: no placing rings and no timing while the length is not fixed.");return;}
    if(b.phase==="swinging"||b.phase==="twisted"){hint.textContent=T("لا تبديل حلقات في وسط تشغيل: أوقف الساعة أو صفّر التشغيل أولًا.","No changing rings in the middle of a run: stop the watch or reset the run first.");return;}
    n=Math.max(0,Math.min(2,n));
    if(n===b.rings){hint.textContent=n>=2?T("الحلقتان على القرص أصلًا: هذه أكبر تشكيلة في التجربة.","Both rings are on the disc already: this is the largest configuration of the experiment."):T("القرص بلا حلقات أصلًا.","The disc is already bare.");return;}
    b.rings=n;resetRunSilent();
    hint.textContent=n===0?T("رفعت الحلقات كلها: القرص وحده الآن على السلك. لفّه وأفلته ووقّت عشر ذبذبات.","You removed all the rings: the disc is now bare on the wire. Twist it, release it and time ten oscillations.")
      :n===1?T("وضعت حلقة واحدة على وجه القرص حول محوره: عزم قصور التشكيلة زاد بمقدار عزم الحلقة المعلوم تمامًا. لفّ القرص وأفلته ووقّت عشر ذبذبات.","You placed one ring on the face of the disc around its axis: the moment of inertia of the configuration rose by exactly the known moment of inertia of the ring. Twist the disc, release it and time ten oscillations.")
      :T("وضعت الحلقة الثانية: عزم قصور التشكيلة الآن عزم القرص زائد عزما الحلقتين المعلومان. لفّ القرص وأفلته ووقّت عشر ذبذبات.","You placed the second ring: the moment of inertia of the configuration is now the inertia of the disc plus the two known ring inertias. Twist the disc, release it and time ten oscillations.");
    paint();
  };
  const startSwing=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.phase!=="twisted"&&b.phase!=="ready")return;
    const ang=b.phase==="twisted"?b.twist:30;
    if(Math.abs(ang)<10){b.twist=0;b.phase="ready";paint();hint.textContent=T("زاوية اللف أصغر من 10 درجات: اسحب القرص أبعد من ذلك حتى تكون الذبذبة واضحة وقابلة للعدّ.","The twist angle is smaller than 10 degrees: drag the disc farther than that so the oscillation is clear and countable.");return;}
    b.th0=ang;b.Tcur=twT(b,b.rings,twCurL(b));b.swingT0=Date.now();b.count=0;b.stopCount=null;
    b.watch={state:"run",t0:b.swingT0,total:null};
    b.phase="swinging";sceneKey="";watchKey="";
    hint.textContent=T("أُفلت القرص وبدأت الساعة معه: راقب عدّاد الذبذبات وأوقف الساعة بيدك لحظة إتمامه عشر ذبذبات كاملة.","The disc is released and the watch started with it: watch the oscillation counter and stop the watch by hand at the instant it completes ten full oscillations.");
    paint();
  };
  const resetRun=()=>{
    if(b.phase==="ready")return;
    resetRunSilent();
    hint.textContent=T("صُفّر التشغيل والساعة والعدّاد: القرص ساكن على التشكيلة نفسها والطول نفسه، لفّه وأفلته من جديد.","The run, the watch and the counter are zeroed: the disc rests at the same configuration and the same length; twist it and release it again.");
    paint();
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#twLock").onclick=toggleLock;
  q("#twRingAdd").onclick=()=>setRings(b.rings+1);
  q("#twRingRem").onclick=()=>setRings(b.rings-1);
  q("#twTwist").onclick=()=>{if(b.phase==="ready"){b.twist=30;startSwing();}};
  q("#twReset").onclick=resetRun;
  q("#twStopW").onclick=()=>{
    if(b.watch.state!=="run")return;
    b.watch.total=twWatchDisp(b);b.watch.state="done";
    b.stopCount=Math.floor((Date.now()-b.swingT0)/1000/b.Tcur);
    b.phase="stopped";watchKey="";sceneKey="";
    hint.textContent=b.stopCount===LAB_TW.N
      ?T("أوقفت الساعة عند عشر ذبذبات كاملة تمامًا: زمنها ","You stopped the watch at exactly ten complete oscillations: their time is ")+b.watch.total.toFixed(2)+T(" s، فالزمن الدوري T = الزمن ÷ 10. سجّل الصف."," s, so the period T = time / 10. Record the row.")
      :b.stopCount<LAB_TW.N
        ?T("أوقفت الساعة مبكرًا عند ","You stopped the watch early, at ")+b.stopCount+T(" ذبذبات فقط: الصف يحتاج عشر ذبذبات كاملة. صفّر التشغيل وكرر، وأوقف لحظة بلوغ العدّاد العاشرة."," oscillations only: the row needs ten complete oscillations. Reset the run and repeat, stopping at the instant the counter reaches the tenth.")
        :T("أوقفت الساعة متأخرًا عند ","You stopped the watch late, at ")+b.stopCount+T(" ذبذبات: الصف يحتاج عشر ذبذبات كاملة بالضبط. صفّر التشغيل وكرر، وأوقف لحظة بلوغ العدّاد العاشرة."," oscillations: the row needs exactly ten complete oscillations. Reset the run and repeat, stopping at the instant the counter reaches the tenth.");
    paint();
  };
  q("#twRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.dims){hint.textContent=T("لا تسجيل قبل الخطوة التمهيدية: قِس قطر السلك بالميكرومتر وسجّله أولًا.","No recording before the preliminary step: measure the diameter of the wire with the micrometer and record it first.");return;}
    if(!b.locked){hint.textContent=T("التسجيل مرفوض والظرف مفكوك: الطول غير مثبت وقد ينزلق أثناء الذبذبة فيتغير ثابت الالتواء في وسط التوقيت. اربط الظرف أولًا.","Recording is refused while the chuck is loose: the length is not fixed and may slip during the oscillation, changing the torsion constant in the middle of the timing. Lock the chuck first.");return;}
    const s1=session.rows.length<3;
    const L=twCurL(b);
    if(s1&&b.Lidx!==1){hint.textContent=T("المرحلة الأولى تُعمل على الطول الأوسط L = ","The first stage is worked at the middle length L = ")+LAB_TW.LS[1].toFixed(2)+T(" m فقط: فكّ الظرف وازحلق السلك إليه واربطه، ثم سجّل."," m only: unlock the chuck, slide the wire to it and lock it, then record.");return;}
    if(!s1&&b.rows2.length>=1){hint.textContent=T("سجّلت صف المرحلة الثانية من قبل: افتح تبويب الرسم والاستخراج لإنهاء التجربة.","You have already recorded the row of the second stage: open the graph and extraction tab to finish the experiment.");return;}
    if(!s1&&L===b.s1L){hint.textContent=T("هذا هو طول المرحلة الأولى نفسه: المرحلة الثانية تحتاج أحد الطولين الآخرين. فكّ الظرف وازحلق إلى طول آخر.","This is the length of the first stage itself: the second stage needs one of the two other lengths. Unlock the chuck and slide to another length.");return;}
    if(b.phase==="swinging"||b.phase==="twisted"){hint.textContent=T("التوقيت لم يكتمل: أوقف ساعة الإيقاف لحظة إتمام عشر ذبذبات كاملة أولًا، ثم سجّل الصف.","The timing is not complete: stop the stopwatch at the instant ten complete oscillations finish first, then record the row.");return;}
    if(b.phase!=="stopped"){hint.textContent=T("لا تشغيل لتسجيله بعد: لفّ القرص وأفلته، ووقّت عشر ذبذبات كاملة بساعة الإيقاف، ثم سجّل.","There is no run to record yet: twist the disc and release it, time ten complete oscillations with the stopwatch, then record.");return;}
    if(b.stopCount!==LAB_TW.N){hint.textContent=T("هذا التشغيل لا يصلح صفًا: أُوقفت الساعة عند ","This run cannot be a row: the watch was stopped at ")+(b.stopCount!=null?b.stopCount:0)+T(" ذبذبات لا عشرًا كاملة. صفّر التشغيل وكرر التوقيت."," oscillations, not ten complete ones. Reset the run and repeat the timing.");return;}
    const t=b.watch.total,Tp=t/LAB_TW.N;
    if(s1){
      if(session.rows.some(r=>r.rings===b.rings)){hint.textContent=T("هذه التشكيلة مسجّلة من قبل على طول المرحلة الأولى: غيّر عدد الحلقات إلى تشكيلة لم تسجّلها، أو احذف صفّها من الجدول إن أردت إعادة قياسها.","This configuration is already recorded at the length of the first stage: change the number of rings to a configuration you have not recorded, or delete its row from the table if you want to remeasure it.");return;}
      const row={rings:b.rings,t:t,T:Tp,L:L};
      session.rows.push(row);session.rows.sort((a,z)=>a.rings-z.rings);
      if(b.s1L==null)b.s1L=L;
      resetRunSilent();
      hint.textContent=T("سجّلت صف ","You recorded the row of ")+(b.rings===0?T("القرص وحده","the bare disc"):b.rings===1?T("القرص بحلقة واحدة","the disc with one ring"):T("القرص بحلقتين","the disc with two rings"))+T(": زمن عشر ذبذبات "," : a time of ten oscillations of ")+t.toFixed(2)+T(" s، فالزمن الدوري T = "," s, so the period T = ")+Tp.toFixed(3)+T(" s. "," s. ")+(session.rows.length>=3?T("اكتملت تشكيلات المرحلة الأولى الثلاث على الطول الأوسط. الآن المرحلة الثانية: فكّ الظرف، وازحلق السلك إلى أحد الطولين الآخرين، واربط الظرف، وضع الحلقتين، ولفّ القرص ووقّت صف الطول.","The three configurations of the first stage are complete at the middle length. Now the second stage: unlock the chuck, slide the wire to one of the two other lengths, lock the chuck, place the two rings, twist the disc and time the row for this length.") :T("غيّر عدد الحلقات إلى التشكيلة التالية وكرر اللف والتوقيت.","Change the number of rings to the next configuration and repeat the twist and the timing."));
      paint();return;
    }
    /* stage 2 row: the two-ring configuration at another length */
    if(b.rings!==2){hint.textContent=T("تشكيلة المرحلة الثانية ثابتة وهي الحلقتان معًا، وعلى قرصك الآن ","The configuration of the second stage is fixed at the two rings together, and your disc now carries ")+AR(b.rings)+T(" : ضع الحلقتين بالضبط قبل التسجيل.",": place exactly the two rings before recording.");return;}
    const row2={L:L,t:t,T:Tp};
    b.rows2.push(row2);
    const ref=session.rows.find(r=>r.rings===2);
    const pred=Math.sqrt(L/b.s1L),meas=ref?Tp/ref.T:0;
    resetRunSilent();
    hint.textContent=T("سجّلت صف الطول L = ","You recorded the row for the length L = ")+L.toFixed(2)+T(" m بتشكيلة الحلقتين: الزمن الدوري "," m with the two-ring configuration: the period is ")+Tp.toFixed(3)+T(" s، ونسبته إلى زمن طول المرحلة الأولى بالتشكيلة نفسها "," s, and its ratio to the period at the length of the first stage with the same configuration is ")+meas.toFixed(3)+T("، بينما جذر نسبة الطولين "," while the square root of the ratio of the lengths is ")+pred.toFixed(3)+T(". اكتملت القياسات: افتح تبويب الرسم والاستخراج لترى استخراج معامل الجساءة وفحص قانون الطول كاملًا.",". The measurements are complete: open the graph and extraction tab to see the extraction of the rigidity modulus and the full length law check.");
    paint();
  };
  const sceneBox=q("#twScene");
  if(sceneBox){
    let dragD=null,dragC=null;
    sceneBox.addEventListener("click",e=>{
      let t=e.target;
      while(t&&t!==sceneBox){
        if(t.id==="twTrayG"){setRings(b.rings+1);return;}
        t=t.parentNode;
      }
    });
    sceneBox.addEventListener("pointerdown",e=>{
      let t=e.target;
      while(t&&t!==sceneBox){
        if(t.id==="twDiscG"){
          if(session.finished||b.phase==="swinging"||b.phase==="twisted")return;
          if(!b.dims){hint.textContent=T("الخطوة التمهيدية أولًا: سجّل قطر السلك قبل لفّ القرص.","The preliminary step first: record the diameter of the wire before twisting the disc.");return;}
          if(!b.locked){hint.textContent=T("اربط الظرف السفلي أولًا: لا لفّ ولا توقيت والطول غير مثبت.","Lock the lower chuck first: no twisting and no timing while the length is not fixed.");return;}
          if(b.phase==="stopped")resetRunSilent();
          dragD={x:e.clientX,moved:0};
          b.phase="twisted";b.twist=0;
          try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
          paint();return;
        }
        if(t.id==="twChuckG"){
          if(session.finished||b.phase==="swinging"||b.phase==="twisted")return;
          dragC={y:e.clientY,idx:b.Lidx,moved:0};
          try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
          return;
        }
        t=t.parentNode;
      }
    });
    sceneBox.addEventListener("pointermove",e=>{
      if(dragD&&b.phase==="twisted"){
        const dx=e.clientX-dragD.x;
        dragD.moved=Math.max(dragD.moved,Math.abs(dx));
        b.twist=Math.max(-40,Math.min(40,dx*0.3));
        paintScene();return;
      }
      if(dragC){
        const dy=e.clientY-dragC.y;
        dragC.moved=Math.max(dragC.moved,Math.abs(dy));
        if(!b.locked){
          const di=Math.round(dy/34);
          const ni=Math.max(0,Math.min(LAB_TW.LS.length-1,dragC.idx+di));
          if(ni!==b.Lidx){b.Lidx=ni;resetRunSilent();paint();}
        }
      }
    });
    const endDrag=e=>{
      if(dragD){
        const wasClick=dragD.moved<4;
        dragD=null;
        if(b.phase==="twisted"){
          if(wasClick){
            b.phase="ready";b.twist=0;
            if(b.rings>0){setRings(b.rings-1);return;}
            hint.textContent=T("اسحب القرص جانبًا بمسافة أكبر للفّه إلى زاوية بداية، ثم أفلت.","Drag the disc sideways by a larger distance to twist it to a starting angle, then release.");
            paint();return;
          }
          startSwing();return;
        }
      }
      if(dragC){
        const wasClick=dragC.moved<4;
        dragC=null;
        if(wasClick)toggleLock();
      }
    };
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",()=>{dragD=null;dragC=null;if(b.phase==="twisted"){b.phase="ready";b.twist=0;paint();}});
  }
  paint();
  b15WireTabs(stage,"tw",b);
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    twTick(session);
    paintScene();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
