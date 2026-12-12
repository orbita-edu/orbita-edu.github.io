
"use strict";
/* ---------- Exp 81 bench builder ---------- */
function buildSmaBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!b.samples||b.samples.length!==3){b.samples=smaGenSamples();b.sampleIx=0;}
  if(b.sampleIx===undefined)b.sampleIx=0;
  const syncSample=()=>{b.n=b.samples[b.sampleIx].n;b.runs=b.samples[b.sampleIx].runs;};
  syncSample();
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center;gap:8px;flex-wrap:wrap">
     <button type="button" class="btn ghost sm" id="smaRedo" style="min-height:44px;display:none">${T("مسح كل القياسات والبدء من جديد","Clear all runs and start afresh")}</button>
   </div>
   <p class="small" id="smaState" style="margin:6px 0 0"></p>
   <div class="lab-scene" id="smaScene" dir="ltr" style="margin-top:6px"><svg id="sma2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة رسم مجال ملف لولبي محدود على طاولة المعمل: صينية عليها ثلاث عينات ملفات لولبية تُركَّب إحداها بالضغط عليها، وملف لولبي محدود على محور أفقي تحته مسطرة مدرجة من المركز إلى 35 سنتيمترًا ينزلق عليها مسبار هول يحرّكه المتعلم بيده وله مقبض ميل نحاسي على عربته، ومصدر قدرة ببكرة تيار ذات خمس درجات وشاشة رقمية، وأميتر تناظري بمؤشر على التوالي، وعداد مسبار رقمي، ولوحة حالة فيها مصباح ثبات التيار وموضع المسبار","The finite solenoid field mapping bench on the lab table: a tray of three sample solenoids of which one is fitted by tapping it, a finite solenoid on a horizontal axis with a graduated ruler under it from the centre to 35 centimetres along which a Hall probe slides, moved by the learner by hand, with a brass tilt knob on its carriage, a power supply with a five-detent current knob and a digital display, an analog needle ammeter in series, a digital probe meter, and a state panel with the current settling lamp and the probe position")}"></svg></div>
   <button class="btn amber block" id="smaRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="smaHint"></p>
   ${b15TabsHTML("sma")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#smaHint");
  const svg=q("#sma2Svg");
  const exNow=()=>smaExtract(b.runs,b.n);
  const paintScene=()=>{if(svg)svg.innerHTML=sma2SceneInner(b);};
  const stopTimer=()=>{if(b._tm){clearInterval(b._tm);b._tm=null;}};
  const startSettle=()=>{
    stopTimer();
    b._tm=setInterval(()=>{
      if(!document.getElementById("sma2Svg")){stopTimer();return;}
      paint();
      if(!smaUnsettled(b,performance.now())){stopTimer();paint();}
    },200);
  };
  const paint=()=>{
    if(!q("#smaRec"))return;
    const ex=exNow();
    const uns=smaUnsettled(b,performance.now());
    if(uns&&!b._tm)startSettle();
    const rd=q("#smaRedo");if(rd)rd.style.display=b.samples.some(s=>s.runs.length>0)&&!session.finished?"":"none";
    const stx=q("#smaState");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :uns?T("غيّرت التيار من قليل والتيار لم يثبت بعد: يتبقى نحو "+(Math.ceil((LAB_SMA.SETTLE_MS-(performance.now()-b.changeT))/100)/10)+" ثانية حتى يقف التيار على درجته "+b.Iset.toFixed(1)+" A ويخضرّ مصباح الثبات في لوحة الحالة. قراءة عداد المسبار الآن قراءة عابرة، وأي قياس تسجّله الآن سيُستبعد بالسبب المعلن. العينة المركبة الآن هي الملف "+(b.sampleIx+1)+" من ثلاثة على الصينية.","You changed the current a moment ago and it has not settled yet: about "+(Math.ceil((LAB_SMA.SETTLE_MS-(performance.now()-b.changeT))/100)/10)+" seconds remain until the current stands on its detent of "+b.Iset.toFixed(1)+" A and the settling lamp in the state panel turns green. The probe meter reading now is a transient reading, and any run you record now will be excluded for the stated cause. The sample now fitted is solenoid "+(b.sampleIx+1)+" of three on the tray.")
      :T("العينة المركبة الآن هي الملف "+(b.sampleIx+1)+" من ثلاثة على الصينية، والتيار ثابت عند "+b.Iset.toFixed(1)+" A والمسبار عند الموضع "+b.x+" cm من المركز وميله "+b.tilt+"°. قياسات هذا الملف المسجلة حتى الآن: "+b.runs.length+" من أصل 12 كحد أقصى، والمحسوب منها "+ex.gates.counted+" عند مواضع مختلفة عددها "+ex.gates.distinct+" من 6 مطلوبة"+(ex.gates.centre?"، وبينها المركز":"، وينقصها المركز عند 0 cm")+(ex.gates.end?" والطرف.":"، وينقصها الطرف عند 25 cm."),"The sample now fitted is solenoid "+(b.sampleIx+1)+" of three on the tray, the current is settled at "+b.Iset.toFixed(1)+" A, the probe is at the position "+b.x+" cm from the centre, and its tilt is "+b.tilt+" degrees. The recorded runs of this solenoid so far: "+b.runs.length+" of at most 12, of which the counted are "+ex.gates.counted+" at "+ex.gates.distinct+" distinct positions of 6 required"+(ex.gates.centre?", including the centre":", still missing the centre at 0 cm")+(ex.gates.end?" and the end.":", and still missing the end at 25 cm."));
    const rc=q("#smaRec");
    if(rc)rc.textContent=
      session.finished?T("انتهت التجربة","The experiment is finished")
      :T("تسجيل القياس","Record the run");
    paintScene();
    paintSmaData(session);
  };
  session._smaPaint=paint;
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  /* Pointer conversion mirrors how the browser actually draws
     this SVG (preserveAspectRatio meet, centred), so taps and
     drags land on the drawn elements at every workspace fit,
     height cap, hug and upscale — the Exp 12/79 lesson. */
  const svgPt=e=>{const r=svg.getBoundingClientRect();const s=Math.min(r.width/720,r.height/540),ox=(r.width-720*s)/2,oy=(r.height-540*s)/2;return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};};
  const probePx=()=>330+b.x*7.2;
  const detOf=()=>Math.max(0,Math.min(4,Math.round((b.Iset-1)/0.5)));
  const setDet=ix=>{
    ix=Math.max(0,Math.min(4,ix));const nv=1+ix*0.5;
    if(nv===b.Iset)return;
    b.Iprev=smaIeff(b,performance.now());
    b.Iset=nv;b.changeT=performance.now();
    startSettle();
    paintSoon();
  };
  const mountSample=ix=>{
    if(ix===b.sampleIx||session.finished)return;
    b.sampleIx=ix;syncSample();
    paint();
    hint.textContent=T("رُكّب الملف "+(ix+1)+" في الدائرة مكان المركّب السابق: الأجهزة تقيسه هو الآن، والجدول والرسم المعروضان هما بياناته هو ("+b.runs.length+" قياس محفوظ له). قياسات الملفات الأخرى محفوظة كما هي على الصينية، ويمكنك الرجوع إليها بتركيبها من جديد، وإكمال ملف واحد يكفي لتحقيق الهدف.","Solenoid "+(ix+1)+" is now fitted in the circuit in place of the previous one: the instruments measure it now, and the table and graph shown are its own ("+b.runs.length+" runs saved for it). The runs of the other solenoids are kept exactly as they are on the tray, and you can return to them by fitting them again; completing one solenoid is enough to achieve the aim.");
  };
  /* Direct manipulation only: handlers live on the persistent
     SVG root and hit-test by coordinates, so the scene repaints
     that follow the probe never drop a drag or its capture. Tap
     actions (fitting a sample from the tray, the tilt knob's
     detent step, the current knob's detent step) apply at
     pointerdown itself; drag state is tracked by pointerId and cleaned on
     that pointer's pointerup and pointercancel. */
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e);
    /* sample tray: a tap fits that solenoid */
    if(p.y>=16&&p.y<=60){
      for(let ix=0;ix<3;ix++){
        if(p.x>=456+ix*88&&p.x<=456+ix*88+78){mountSample(ix);return;}
      }
    }
    /* tilt knob on the probe carriage: a tap steps the tilt */
    if(Math.hypot(p.x-probePx(),p.y-198)<=19){
      b.tilt=b.tilt===0?30:(b.tilt===30?45:0);
      paint();
      hint.textContent=b.tilt===0?T("أعدت مقبض الميل إلى 0°: المسبار مستلقٍ على محور المجال تمامًا، فالقياس التالي محسوب إن كان التيار ثابتًا.","You returned the tilt knob to 0 degrees: the probe lies exactly on the axis of the field, so the next run counts if the current is settled.")
        :T("ضبطت ميل المسبار على "+b.tilt+"° بمقبض الميل: المسبار يقيس الآن مركبة المجال على محوره فقط، وأي قياس بهذا الميل سيُستبعد من الاستخراج بسبب معلن. أعد المقبض إلى 0° قبل القياس المحسوب.","You set the tilt of the probe to "+b.tilt+" degrees with the tilt knob: the probe now measures only the component of the field along its axis, and any run at this tilt will be excluded from the extraction for a stated cause. Return the knob to 0 degrees before a counted run.");
      return;
    }
    /* the probe itself: begin the hand drag along the ruler */
    if(p.x>=probePx()-32&&p.x<=probePx()+32&&p.y>=80&&p.y<=184){
      drag={m:"p",pid:e.pointerId,x0:p.x,xs:b.x};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      return;
    }
    /* supply current knob: a tap on either half steps one
       detent at the pointerdown itself; a circular drag walks
       the detents */
    if(Math.hypot(p.x-76,p.y-398)<=47){
      drag={m:"k",pid:e.pointerId,last:Math.atan2(p.y-398,p.x-76)*180/Math.PI,acc:0};
      setDet(detOf()+(p.x<76?-1:1));
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      return;
    }
  });
  /* The drag math, factored out so the
     release point can be run through it at pointerup (Round 5 drag
     audit): both drags are relative already, but the final segment
     was swallowed. */
  const applyDrag=p=>{
    if(drag.m==="p"){
      b.x=Math.max(0,Math.min(LAB_SMA.XMAX,Math.round(drag.xs+(p.x-drag.x0)/7.2)));
      paintSoon();
    }else if(drag.m==="k"){
      const a=Math.atan2(p.y-398,p.x-76)*180/Math.PI;let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      const stepA=67.5;
      while(drag.acc>=stepA){drag.acc-=stepA;setDet(detOf()+1);}
      while(drag.acc<=-stepA){drag.acc+=stepA;setDet(detOf()-1);}
    }
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    if(e&&e.type==="pointerup")applyDrag(svgPt(e));
    drag=null;paint();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  /* Keyboard path for the same hand movement on the probe. */
  const sceneBox=q("#smaScene");
  if(sceneBox){
    sceneBox.addEventListener("keydown",e=>{
      if(!e.target||e.target.id!=="smaProbeHit")return;
      if(session.finished)return;
      if(e.key==="ArrowRight"){e.preventDefault();b.x=Math.min(LAB_SMA.XMAX,b.x+1);paint();}
      else if(e.key==="ArrowLeft"){e.preventDefault();b.x=Math.max(0,b.x-1);paint();}
      else if(e.key==="Home"){e.preventDefault();b.x=0;paint();}
      else if(e.key==="End"){e.preventDefault();b.x=LAB_SMA.XMAX;paint();}
    });
  }
  const recordRun=()=>{
    if(session.finished)return;
    /* Record captures the two displayed values exactly: the
       set current on the display of the supply and the flux
       density on the display of the probe meter at the same
       instant. Displayed equals stored equals scored; nothing
       is typed and there is no HTML slider. A run captured
       while the needle is still climbing pairs the set current
       with a transient field, which is exactly why the shipped
       gate excludes it and names the cause. */
    const now=performance.now();
    const pI=b.Iset,pB=smaBDisplay(b,now);
    const uns=smaUnsettled(b,now);
    let cause=null;
    if(uns)cause="unsettled";
    else if(b.tilt!==0)cause="tilt";
    const run={x:b.x,I:pI,B:pB,counted:!cause,cause:cause};
    b.runs.push(run);
    if(cause==="unsettled")hint.textContent=T("سجّلت القياس "+b.runs.length+" عند الموضع "+run.x+" cm، لكنه مستبعد من الاستخراج: سجّلته قبل ثبات التيار بعد تغييره، فالتيار كان ما زال يصعد نحو درجته والقراءة التي التقطها الزر من عداد المسبار قراءة عابرة أصغر من القيمة الثابتة. المطلوب: انتظر حتى يخضرّ مصباح «التيار ثابت» ويقف مؤشر الأميتر على درجته، ثم أعد القياس عند الموضع نفسه.","You recorded run "+b.runs.length+" at the position "+run.x+" cm, but it is excluded from the extraction: you recorded it before the current had settled after its change, so the current was still ramping toward its detent and the reading the button captured from the probe meter is a transient reading smaller than the settled value. What is required: wait until the current settled lamp turns green and the needle of the ammeter stands on its detent, then repeat the measurement at the same position.");
    else if(cause==="tilt")hint.textContent=T("سجّلت القياس "+b.runs.length+" عند الموضع "+run.x+" cm، لكنه مستبعد من الاستخراج: كان المسبار مائلًا "+b.tilt+"° عن محور المجال، فالمسبار يقيس مركبة المجال على محوره فقط، فهبطت كثافة الفيض الملتقطة بنحو "+(b.tilt===30?"13.4":"29.3")+" بالمئة هبوطًا منهجيًا. المطلوب: أعد مقبض ميل المسبار على عربته إلى 0° حتى يستلقي المسبار على المحور، ثم أعد القياس.","You recorded run "+b.runs.length+" at the position "+run.x+" cm, but it is excluded from the extraction: the probe was tilted "+b.tilt+" degrees off the axis of the field, so the probe measures only the component of the field along its axis, and the captured flux density fell by about "+(b.tilt===30?"13.4":"29.3")+" percent in a systematic drop. What is required: return the tilt knob of the probe, on its carriage, to 0 degrees, until the probe lies on the axis, then repeat the measurement.");
    else hint.textContent=T("سجّلت القياس "+b.runs.length+" عند الموضع "+run.x+" cm: التقط الزر "+pB.toFixed(2)+" mT من عداد المسبار عند التيار المضبوط "+pI.toFixed(1)+" A فيعطي كثافة فيض لكل أمبير مقدارها "+(pB/pI).toFixed(3)+" mT/A، وهو محسوب في الاستخراج. حرّك المسبار بيدك إلى موضع جديد وكرر.","You recorded run "+b.runs.length+" at the position "+run.x+" cm: the button captured "+pB.toFixed(2)+" mT from the probe meter at the set current of "+pI.toFixed(1)+" A, giving a flux density per ampere of "+(pB/pI).toFixed(3)+" mT/A, and it counts in the extraction. Move the probe by your hand to a new position and repeat.");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    stopTimer();
    b.samples=smaGenSamples();b.sampleIx=0;syncSample();
    b.Iset=1.5;b.Iprev=1.5;b.changeT=0;b.x=0;b.tilt=0;
    hint.textContent=T("مسحت كل القياسات وبدأت من جديد بثلاث عينات ملفات جديدة على الصينية: ركّب أول ملف، واضبط أول تيار ببكرة المصدر وانتظر ثباته، ثم قس عند المركز أولًا وحرّك المسبار بيدك موضعًا موضعًا.","You cleared all the runs and started afresh with three new sample solenoids on the tray: fit the first solenoid, set the first current with the supply knob and wait for it to settle, then measure at the centre first and move the probe by your hand from position to position.");
    paint();
  };
  session._smaRedo=redo;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#smaRedo").onclick=redo;
  q("#smaRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.runs.length>=LAB_SMA.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذا الملف: أكمل من تبويب الرسم والاستخراج، أو احذف قياسًا من الجدول، أو ركّب ملفًا آخر من الصينية، أو امسح الكل وابدأ من جديد.","You reached the maximum number of runs of this solenoid: continue from the graph and extraction tab, or delete a run from the table, or fit another solenoid from the tray, or clear all and start afresh.");return;}
    recordRun();
  };
  paint();
  b15WireTabs(stage,"sma",b);
}
