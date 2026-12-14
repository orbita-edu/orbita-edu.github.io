
"use strict";
/* ---------- Exp 82 bench builder ---------- */
function buildCaxBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!b.samples||b.samples.length!==3){b.samples=caxGenSamples();b.sampleIx=0;}
  if(b.sampleIx===undefined)b.sampleIx=0;
  if(b.offS===undefined)b.offS=b.off||0;
  const syncSample=()=>{const s=b.samples[b.sampleIx];b.N=s.N;b.Rcm=s.Rcm;b.R=s.R;b.runs=s.runs;};
  syncSample();
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center;gap:8px;flex-wrap:wrap">
     <button type="button" class="btn ghost sm" id="caxRedo" style="min-height:44px;display:none">${T("مسح كل القياسات والبدء من جديد","Clear all runs and start afresh")}</button>
   </div>
   <p class="small" id="caxState" style="margin:6px 0 0"></p>
   <div class="lab-scene" id="caxScene" dir="ltr" style="margin-top:6px"><svg id="cax2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة مجال الملف الدائري على طاولة المعمل: صينية عليها ثلاث عينات ملفات دائرية بأقطار مختلفة تُركَّب إحداها بالضغط عليها، وملف دائري قائم بجانبه مسطرة قطر، وعلى محوره مسطرة مدرجة من المركز 18 سنتيمترًا في كل اتجاه ينزلق عليها مسبار هول يحرّكه المتعلم بيده أفقيًا ورأسيًا وله مقبض ميل نحاسي على ساق عربته، ومصدر قدرة ببكرة تيار ذات ست درجات وشاشة رقمية، وأميتر رقمي على التوالي، وعداد مسبار رقمي، ولوحة حالة تعرض موضع المسبار وميله وإزاحته","The circular coil field bench on the lab table: a tray of three sample circular coils of different diameters of which one is fitted by tapping it, a standing circular coil with a diameter ruler beside it, and on its axis a graduated ruler 18 centimetres each way from the centre along which a Hall probe slides, moved by the learner by hand horizontally and vertically, with a brass tilt knob on the stem of its carriage, a power supply with a six-detent current knob and a digital display, a digital ammeter in series, a digital probe meter, and a state panel showing the position, tilt and shift of the probe")}"></svg></div>
   <button class="btn amber block" id="caxRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="caxHint"></p>
   ${b15TabsHTML("cax")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#caxHint");
  const svg=q("#cax2Svg");
  const exNow=()=>caxExtract(b.runs,b.N,b.R);
  const paintScene=()=>{if(svg)svg.innerHTML=cax2SceneInner(b);};
  const paint=()=>{
    if(!q("#caxRec"))return;
    const ex=exNow();
    const rd=q("#caxRedo");if(rd)rd.style.display=b.samples.some(s=>s.runs.length>0)&&!session.finished?"":"none";
    const stx=q("#caxState");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("العينة المركبة الآن هي الملف "+(b.sampleIx+1)+" من ثلاثة على الصينية (عدد لفاته "+b.N+" ونصف قطره المقاس بالمسطرة "+b.Rcm+" cm)، والتيار عند "+b.Iset.toFixed(1)+" A والمسبار عند الموضع "+caxXStr(b.x)+" cm من المركز وميله "+b.tilt+"° وإزاحته الشعاعية "+Math.abs(b.offS)+" cm. قياسات هذا الملف المسجلة حتى الآن: "+b.runs.length+" من أصل 16 كحد أقصى، والمحسوب منها "+ex.gates.counted+" عند مواضع مختلفة عددها "+ex.gates.distinct+" من 9 مطلوبة، منها "+ex.gates.posSide+" يمين المركز و"+ex.gates.negSide+" يساره"+(ex.gates.centre?"، وبينها المركز":"، وينقصها المركز عند 0 cm")+(ex.gates.bracketR?"، وقد هبطت القراءة تحت النصف يمينًا":ex.gates.gapR?"، وهبطت القراءة تحت النصف يمينًا لكن بقفزة أوسع من سنتيمترين حول موضع النصف":"، ولم تهبط القراءة بعد تحت نصف قيمة المركز يمينًا")+(ex.gates.bracketL?"، وهبطت تحت النصف يسارًا.":ex.gates.gapL?"، وهبطت تحت النصف يسارًا لكن بقفزة أوسع من سنتيمترين حول موضع النصف.":"، ولم تهبط بعد تحت نصف قيمة المركز يسارًا."),"The sample now fitted is coil "+(b.sampleIx+1)+" of three on the tray (its turns are "+b.N+" and its radius measured by the ruler is "+b.Rcm+" cm), the current is at "+b.Iset.toFixed(1)+" A, the probe is at the position "+caxXStr(b.x)+" cm from the centre, its tilt is "+b.tilt+" degrees and its radial shift is "+Math.abs(b.offS)+" cm. The recorded runs of this coil so far: "+b.runs.length+" of at most 16, of which the counted are "+ex.gates.counted+" at "+ex.gates.distinct+" distinct positions of 9 required, "+ex.gates.posSide+" of them to the right of the centre and "+ex.gates.negSide+" to its left"+(ex.gates.centre?", including the centre":", still missing the centre at 0 cm")+(ex.gates.bracketR?", and the reading has fallen below the half on the right":ex.gates.gapR?", and the reading fell below the half on the right but with a jump wider than two centimetres around the half value position":", and the reading has not yet fallen below half of the centre value on the right")+(ex.gates.bracketL?", and it has fallen below the half on the left.":ex.gates.gapL?", and it fell below the half on the left but with a jump wider than two centimetres around the half value position.":", and it has not yet fallen below the half on the left."));
    const rc=q("#caxRec");
    if(rc)rc.textContent=
      session.finished?T("انتهت التجربة","The experiment is finished")
      :T("تسجيل القياس","Record the run");
    paintScene();
    paintCaxData(session);
  };
  session._caxPaint=paint;
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  /* Pointer conversion mirrors how the browser actually draws
     this SVG (preserveAspectRatio meet, centred), so taps and
     drags land on the drawn elements at every workspace fit,
     height cap, hug and upscale — the Exp 12/79 lesson. */
  const svgPt=e=>{const r=svg.getBoundingClientRect();const s=Math.min(r.width/720,r.height/540),ox=(r.width-720*s)/2,oy=(r.height-540*s)/2;return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};};
  const probePx=()=>330+b.x*9.5,probePy=()=>132+b.offS*9.5;
  const detOf=()=>Math.max(0,Math.min(5,Math.round((b.Iset-0.5)/0.5)));
  const setDet=ix=>{ix=Math.max(0,Math.min(5,ix));const nv=0.5+ix*0.5;if(nv!==b.Iset){b.Iset=nv;paintSoon();}};
  const mountSample=ix=>{
    if(ix===b.sampleIx||session.finished)return;
    b.sampleIx=ix;syncSample();
    paint();
    hint.textContent=T("رُكّب الملف "+(ix+1)+" مكان المركّب السابق: عدد لفاته "+b.N+" ونصف قطره المقاس بمسطرة القطر "+b.Rcm+" cm، والأجهزة تقيسه هو الآن، والجدول والرسم المعروضان هما بياناته هو ("+b.runs.length+" قياس محفوظ له). قياسات الملفات الأخرى محفوظة كما هي على الصينية، ويمكنك الرجوع إليها بتركيبها من جديد، وإكمال ملف واحد يكفي لتحقيق الهدف.","Coil "+(ix+1)+" is now fitted in place of the previous one: its turns are "+b.N+" and its radius measured by the diameter ruler is "+b.Rcm+" cm, the instruments measure it now, and the table and graph shown are its own ("+b.runs.length+" runs saved for it). The runs of the other coils are kept exactly as they are on the tray, and you can return to them by fitting them again; completing one coil is enough to achieve the aim.");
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
    /* sample tray: a tap fits that coil */
    if(p.y>=16&&p.y<=60){
      for(let ix=0;ix<3;ix++){
        if(p.x>=456+ix*88&&p.x<=456+ix*88+78){mountSample(ix);return;}
      }
    }
    /* tilt knob on the probe carriage stem: a tap steps it */
    if(Math.hypot(p.x-probePx(),p.y-282)<=19){
      b.tilt=b.tilt===0?30:(b.tilt===30?45:0);
      paint();
      hint.textContent=b.tilt===0?T("أعدت مقبض الميل إلى 0°: محور المسبار واقع على محور المجال تمامًا، فالقياس التالي محسوب إن كان المسبار على خط المحور.","You returned the tilt knob to 0 degrees: the axis of the probe lies exactly on the axis of the field, so the next run counts if the probe is on the axis line.")
        :T("ضبطت ميل المسبار على "+b.tilt+"° بمقبض الميل: المسبار يقيس الآن مركبة المجال على محوره فقط، وأي قياس بهذا الميل سيُستبعد من الاستخراج بسبب معلن. أعد المقبض إلى 0° قبل القياس المحسوب.","You set the tilt of the probe to "+b.tilt+" degrees with the tilt knob: the probe now measures only the component of the field along its axis, and any run at this tilt will be excluded from the extraction for a stated cause. Return the knob to 0 degrees before a counted run.");
      return;
    }
    /* the probe itself: begin the two-dimensional hand drag —
       horizontal along the ruler, vertical for the radial
       shift off the axis line */
    if(p.x>=probePx()-32&&p.x<=probePx()+32&&p.y>=probePy()-44&&p.y<=240){
      drag={m:"p",pid:e.pointerId,x0:p.x,y0:p.y,xs:b.x,os:b.offS};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      return;
    }
    /* supply current knob: a tap on either half steps one
       detent at the pointerdown itself; a circular drag walks
       the detents */
    if(Math.hypot(p.x-76,p.y-458)<=47){
      drag={m:"k",pid:e.pointerId,last:Math.atan2(p.y-458,p.x-76)*180/Math.PI,acc:0};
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
      b.x=Math.max(-LAB_CAX.XMAX,Math.min(LAB_CAX.XMAX,Math.round(drag.xs+(p.x-drag.x0)/9.5)));
      b.offS=Math.max(-2,Math.min(2,Math.round(drag.os+(p.y-drag.y0)/9.5)));
      b.off=Math.abs(b.offS);
      paintSoon();
    }else if(drag.m==="k"){
      const a=Math.atan2(p.y-458,p.x-76)*180/Math.PI;let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      const stepA=54;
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
  const sceneBox=q("#caxScene");
  if(sceneBox){
    sceneBox.addEventListener("keydown",e=>{
      if(!e.target||e.target.id!=="caxProbeHit")return;
      if(session.finished)return;
      if(e.key==="ArrowRight"){e.preventDefault();b.x=Math.min(LAB_CAX.XMAX,b.x+1);paint();}
      else if(e.key==="ArrowLeft"){e.preventDefault();b.x=Math.max(-LAB_CAX.XMAX,b.x-1);paint();}
      else if(e.key==="ArrowDown"){e.preventDefault();b.offS=Math.min(2,b.offS+1);b.off=Math.abs(b.offS);paint();}
      else if(e.key==="ArrowUp"){e.preventDefault();b.offS=Math.max(-2,b.offS-1);b.off=Math.abs(b.offS);paint();}
      else if(e.key==="Home"){e.preventDefault();b.x=0;b.offS=0;b.off=0;paint();}
    });
  }
  const recordRun=()=>{
    if(session.finished)return;
    /* Record captures the two displayed values exactly: the
       current on the display of the ammeter and the flux
       density on the display of the probe meter at the same
       instant. Displayed equals stored equals scored; nothing
       is typed and there is no HTML slider. */
    const pI=b.Iset,pB=caxBDisplay(b);
    let cause=null;
    if(b.tilt!==0)cause="tilt";
    else if(b.off!==0)cause="offaxis";
    const run={x:b.x,I:pI,B:pB,counted:!cause,cause:cause};
    b.runs.push(run);
    if(cause==="tilt")hint.textContent=T("سجّلت القياس "+b.runs.length+" عند الموضع "+caxXStr(run.x)+" cm، لكنه مستبعد من الاستخراج: كان المسبار مائلًا "+b.tilt+"° عن محور المجال، فالمسبار يقيس مركبة المجال على محوره فقط، فهبطت كثافة الفيض الملتقطة بنحو "+(b.tilt===30?"13.4":"29.3")+" بالمئة هبوطًا منهجيًا. المطلوب: أعد مقبض ميل المسبار على ساق عربته إلى 0° حتى يستلقي المسبار على المحور، ثم أعد القياس.","You recorded run "+b.runs.length+" at the position "+caxXStr(run.x)+" cm, but it is excluded from the extraction: the probe was tilted "+b.tilt+" degrees off the axis of the field, so the probe measures only the component of the field along its axis, and the captured flux density fell by about "+(b.tilt===30?"13.4":"29.3")+" percent in a systematic drop. What is required: return the tilt knob of the probe, on the stem of its carriage, to 0 degrees, until the probe lies on the axis, then repeat the measurement.");
    else if(cause==="offaxis"){
      const axV=caxCentrePerA(b.N,b.R)*b.Iset*caxFactor(run.x/100,b.R);
      const offV=b.N*b.Iset*caxLoopBz(b.off/100,run.x/100,b.R)*1000;
      const dpct=(offV-axV)/axV*100;
      hint.textContent=T("سجّلت القياس "+b.runs.length+" عند الموضع "+caxXStr(run.x)+" cm، لكنه مستبعد من الاستخراج: كان المسبار مزاحًا عن خط المحور شعاعيًا بمقدار "+b.off+" cm، فالقراءة التي التقطها الزر هي قيمة المجال خارج المحور عند هذه الإزاحة، وتختلف عن قيمة المحور عند الموضع نفسه بنحو "+Math.abs(dpct).toFixed(1)+" بالمئة "+(dpct>0?"(أعلى منها)":"(أدنى منها)")+"، فإدخالها يكذب منحنى المحور. المطلوب: اسحب المسبار رأسيًا حتى يعود إلى خط المحور نفسه وتصفر إزاحته في لوحة حالته، ثم أعد القياس.","You recorded run "+b.runs.length+" at the position "+caxXStr(run.x)+" cm, but it is excluded from the extraction: the probe was shifted radially off the axis line by "+b.off+" cm, so the reading the button captured is the off axis value of the field at this shift, differing from the axial value at the same position by about "+Math.abs(dpct).toFixed(1)+" percent "+(dpct>0?"(higher than it)":"(lower than it)")+", and including it would falsify the axial curve. What is required: drag the probe vertically until it is back on the axis line itself and its shift in its state panel is zero, then repeat the measurement.");
    }
    else hint.textContent=T("سجّلت القياس "+b.runs.length+" عند الموضع "+caxXStr(run.x)+" cm: التقط الزر "+pB.toFixed(3)+" mT من عداد المسبار عند تيارك "+pI.toFixed(1)+" A فيعطي كثافة فيض لكل أمبير مقدارها "+(pB/pI).toFixed(3)+" mT/A، وهو محسوب في الاستخراج. حرّك المسبار بيدك إلى موضع جديد وكرر.","You recorded run "+b.runs.length+" at the position "+caxXStr(run.x)+" cm: the button captured "+pB.toFixed(3)+" mT from the probe meter at your current of "+pI.toFixed(1)+" A, giving a flux density per ampere of "+(pB/pI).toFixed(3)+" mT/A, and it counts in the extraction. Move the probe by your hand to a new position and repeat.");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    b.samples=caxGenSamples();b.sampleIx=0;syncSample();
    b.Iset=1.5;b.x=0;b.tilt=0;b.off=0;b.offS=0;
    hint.textContent=T("مسحت كل القياسات وبدأت من جديد بثلاث عينات ملفات جديدة على الصينية: ركّب أول ملف، واضبط أول تيار ببكرة المصدر، وقس عند المركز أولًا، ثم حرّك المسبار بيدك موضعًا موضعًا في الاتجاهين.","You cleared all the runs and started afresh with three new sample coils on the tray: fit the first coil, set the first current with the supply knob, measure at the centre first, then move the probe by your hand from position to position in both directions.");
    paint();
  };
  session._caxRedo=redo;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#caxRedo").onclick=redo;
  q("#caxRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.runs.length>=LAB_CAX.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذا الملف: أكمل من تبويب الرسم والاستخراج، أو احذف قياسًا من الجدول، أو ركّب ملفًا آخر من الصينية، أو امسح الكل وابدأ من جديد.","You reached the maximum number of runs of this coil: continue from the graph and extraction tab, or delete a run from the table, or fit another coil from the tray, or clear all and start afresh.");return;}
    recordRun();
  };
  paint();
  b15WireTabs(stage,"cax",b);
}
