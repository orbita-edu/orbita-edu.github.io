
"use strict";
/* ---------- Exp 80 bench builder ---------- */
function buildScoBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center;gap:8px;flex-wrap:wrap">
     <button type="button" class="btn ghost sm" id="scoRedo" style="min-height:44px;display:none">${T("مسح كل القياسات والبدء من جديد","Clear all runs and start afresh")}</button>
   </div>
   <p class="small" id="scoState" style="margin:6px 0 0"></p>
   <div class="lab-scene" id="scoScene" dir="ltr" style="margin-top:6px"><svg id="sco2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة ملف البحث على طاولة المعمل: مصدر تيار مستمر ببكرة تيار ذات خمس درجات وشاشة رقمية، وأميتر رقمي على التوالي، وملف لولبي طويل على محور أفقي فيه ملف بحث صغير على قضيب منزلق يجرّه المتعلم بيده لقلبه أو سحبه، ومقبض ميل نحاسي أسفل الملف، ولوحة ذراع اختيار الحركة، وجلفانومتر باليستي تناظري بتدريج من صفر إلى خمسين تدريجًا","The search coil bench on the lab table: a DC supply with a five-detent current knob and a digital display, a digital ammeter in series, a long solenoid on a horizontal axis holding a small search coil on a sliding rod that the learner drags by hand to flip or withdraw it, a brass tilt knob under the coil, a movement selector lever plate, and an analog ballistic galvanometer scaled from zero to fifty divisions")}"></svg></div>
   <button class="btn amber block" id="scoRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="scoHint"></p>
   ${b15TabsHTML("sco")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#scoHint");
  const svg=q("#sco2Svg");
  const exNow=()=>scoExtract(b.runs,b.n);
  const paintScene=()=>{if(svg)svg.innerHTML=sco2SceneInner(b);};
  const paint=()=>{
    const ex=exNow();
    const rd=q("#scoRedo");if(rd)rd.style.display=b.runs.length>0&&!session.finished?"":"none";
    const stx=q("#scoState");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :b.thrown?(b.thrown.slow?T("حركتك اكتملت لكنها استغرقت "+b.thrown.dur.toFixed(2)+" ثانية، أبطأ من حد الحركة الحاسمة 0.8 ثانية: القفزة التي تراها على الجلفانومتر أصغر من الحقيقية لأن الشحنة تسربت أثناء الحركة. اقرأ القفزة كما تقف على التدريج وقراءة الأميتر على شاشته، ثم سجّل القياس فيلتقط الزر القيمتين كما هما معروضتان وترى استبعاده، ثم أعد الحركة بسرعة حاسمة.","Your movement completed but took "+b.thrown.dur.toFixed(2)+" seconds, slower than the decisive movement limit of 0.8 seconds: the throw you see on the galvanometer is smaller than the true one because the charge leaked during the motion. Read the throw exactly as it stands on the scale and the ammeter on its display, then record the run and the button captures the two values exactly as displayed and you will see its exclusion, then repeat the movement with quick decisiveness.")
        :T("حركتك الحاسمة اكتملت في "+b.thrown.dur.toFixed(2)+" ثانية: مؤشر الجلفانومتر الباليستي يقف عند قفزته القصوى. اقرأ القفزة على التدريج بيدك واقرأ الأميتر على شاشته، ثم سجّل القياس فيلتقط الزر القيمتين كما هما معروضتان.","Your decisive movement completed in "+b.thrown.dur.toFixed(2)+" seconds: the needle of the ballistic galvanometer stands at its maximum throw. Read the throw on the scale by hand and read the ammeter on its display, then record the run and the button captures the two values exactly as displayed."))
      :T("التيار المضبوط ببكرة المصدر "+b.Iset.toFixed(1)+" A كما يعرضه الأميتر، والحركة المختارة على لوحة الذراع هي "+(b.mode==="flip"?T("قلب الملف 180°","flipping the coil 180 degrees"):T("سحب الملف إلى الخارج","withdrawing the coil out of the field"))+" وميل ملف البحث "+b.tilt+"°. قياساتك المسجلة حتى الآن: "+b.runs.length+" من أصل 10 كحد أقصى، والمحسوب منها "+ex.gates.counted+" عند تيارات مختلفة عددها "+ex.gates.distinct+" من 4 مطلوبة. نفّذ الحركة بسحب ملف البحث نفسه داخل المشهد "+(b.mode==="flip"?"إلى اليمين حتى ينقلب 180°":"إلى اليسار حتى يخرج من الملف اللولبي تمامًا")+".","The current set with the supply knob is "+b.Iset.toFixed(1)+" A as the ammeter displays it, the movement chosen on the lever plate is "+(b.mode==="flip"?"flipping the coil 180 degrees":"withdrawing the coil out of the field")+", and the tilt of the search coil is "+b.tilt+" degrees. Your recorded runs so far: "+b.runs.length+" of at most 10, of which the counted are "+ex.gates.counted+" at "+ex.gates.distinct+" distinct currents of 4 required. Perform the movement by dragging the search coil itself in the scene "+(b.mode==="flip"?"to the right until it flips through 180 degrees":"to the left until it leaves the solenoid completely")+".");
    const rc=q("#scoRec");
    if(rc)rc.textContent=
      session.finished?T("انتهت التجربة","The experiment is finished")
      :b.thrown?T("تسجيل القياس وحساب كثافة الفيض","Record the run and compute the flux density")
      :T("نفّذ حركة الملف بيدك أولًا","Perform the coil movement by your hand first");
    paintScene();
    paintScoData(session);
  };
  session._scoPaint=paint;
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  /* Pointer conversion mirrors how the browser actually draws
     this SVG (preserveAspectRatio meet, centred), so taps and
     drags land on the drawn elements at every workspace fit,
     height cap, hug and upscale — the Exp 12/79 lesson. */
  const svgPt=e=>{const r=svg.getBoundingClientRect();const s=Math.min(r.width/720,r.height/540),ox=(r.width-720*s)/2,oy=(r.height-540*s)/2;return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};};
  const coilX=()=>260-(b.mode==="pull"?b.dragP*200:0);
  const detOf=()=>Math.max(0,Math.min(4,Math.round((b.Iset-1)/0.5)));
  const setDet=ix=>{ix=Math.max(0,Math.min(4,ix));const nv=1+ix*0.5;if(nv!==b.Iset){b.Iset=nv;paintSoon();}};
  const completeThrow=dur=>{
    const slow=dur>LAB_SCO.SLOW_T;
    const leak=slow?Math.exp(-(dur-LAB_SCO.SLOW_T)/LAB_SCO.LEAK_TAU):1;
    const thD=scoThetaDisp(scoThetaTrue(b.n,b.Iset,b.mode,b.tilt,leak));
    b.galv=thD;
    b.thrown={Iset:b.Iset,mode:b.mode,tilt:b.tilt,dur:dur,slow:slow,thetaDisp:thD};
    hint.textContent=slow?T("أكملت الحركة لكن في "+dur.toFixed(2)+" ثانية: حركة بطيئة. الشحنة المستحثة تسربت أثناء حركتك فقفزة الجلفانومتر التي تراها أصغر من قيمتها الحقيقية، وسيُستبعد هذا القياس من الاستخراج بسبب معلن مهما سجّلت. اقرأ القفزة وسجّل إن شئت لترى الاستبعاد بنفسك، والمطلوب في القياس التالي حركة واحدة سريعة حاسمة.","You completed the movement but in "+dur.toFixed(2)+" seconds: a slow movement. The induced charge leaked during your movement, so the throw of the galvanometer that you see is smaller than its true value, and this run will be excluded from the extraction for a stated cause whatever you record. Read the throw and record if you wish to see the exclusion yourself, and what is required in the next run is one quick decisive movement.")
      :T("حركة حاسمة في "+dur.toFixed(2)+" ثانية: قفز مؤشر الجلفانومتر الباليستي إلى قفزته القصوى وثبت عليها. اقرأ القفزة على التدريج كما تقف واقرأ التيار على شاشة الأميتر، ثم اضغط زر «تسجيل القياس وحساب كثافة الفيض» فيلتقط القيمتين كما هما معروضتان.","A decisive movement in "+dur.toFixed(2)+" seconds: the needle of the ballistic galvanometer threw to its maximum throw and settled on it. Read the throw on the scale exactly as it stands and the current on the ammeter display, then press the record the run and compute the flux density button and it captures the two values exactly as displayed.");
    paint();
  };
  const endDrag=()=>{
    if(!drag||drag.m!=="c")return;
    const d=drag;drag=null;
    if(b.dragP>=1){completeThrow((performance.now()-d.t0)/1000);}
    else{
      b.dragP=0;
      hint.textContent=T("لم تكتمل الحركة: رجع ملف البحث إلى موضعه ولم يتغير الفيض تغيرًا كاملًا فلا قياس. امسك الملف واسحبه حتى نهاية القلب أو الخروج في حركة واحدة ثم اتركه.","The movement did not complete: the search coil returned to its position and the flux did not change fully, so there is no measurement. Take hold of the coil and drag it to the very end of the flip or the exit in one movement, then release it.");
      paint();
    }
  };
  /* Direct manipulation only: handlers live on the persistent
     SVG root and hit-test by coordinates, so the scene repaints
     that follow the coil never drop a drag or its capture. Tap
     actions (the current knob's detent step, the movement lever,
     the tilt knob) apply at pointerdown itself; drag state is
     tracked by pointerId and cleaned on that pointer's
     pointerup or pointercancel. */
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e);
    /* supply current knob first: like the knobs of the sibling
       benches it answers taps and circular drags at any time,
       even while a throw still awaits recording; the thrown run
       keeps its current latched inside b.thrown, so turning the
       knob now only sets up the next run and never rewrites the
       throw standing on the galvanometer */
    if(Math.hypot(p.x-76,p.y-398)<=47){
      drag={m:"k",pid:e.pointerId,last:Math.atan2(p.y-398,p.x-76)*180/Math.PI,acc:0};
      setDet(detOf()+(p.x<76?-1:1));
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      return;
    }
    if(b.thrown)return;
    /* tilt knob under the coil: a tap steps the tilt detent */
    if(Math.hypot(p.x-coilX(),p.y-148)<=19){
      b.tilt=b.tilt===0?30:(b.tilt===30?45:0);
      paint();
      hint.textContent=b.tilt===0?T("أعدت مقبض الميل إلى 0°: محور ملف البحث واقع على محور المجال تمامًا، فالقياس التالي محسوب إن كانت حركته حاسمة.","You returned the tilt knob to 0 degrees: the axis of the search coil lies exactly on the axis of the field, so the next run counts if its movement is decisive.")
        :T("ضبطت ميل ملف البحث على "+b.tilt+"° بمقبض الميل: الفيض الفعال عبر الملف الآن B في جيب تمام الزاوية فقط، وأي قياس بهذا الميل سيُستبعد من الاستخراج بسبب معلن. أعد المقبض إلى 0° قبل القياس المحسوب.","You set the tilt of the search coil to "+b.tilt+" degrees with the tilt knob: the effective flux through the coil is now only B times the cosine of the angle, and any run at this tilt will be excluded from the extraction for a stated cause. Return the knob to 0 degrees before a counted run.");
      return;
    }
    /* the search coil itself: begin the hand movement */
    if(p.x>=coilX()-34&&p.x<=coilX()+34&&p.y>=60&&p.y<=142){
      drag={m:"c",pid:e.pointerId,x0:p.x,t0:performance.now()};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      return;
    }
    /* movement lever plate: a tap switches the movement */
    if(p.x>=388&&p.x<=496&&p.y>=292&&p.y<=452){
      b.mode=b.mode==="flip"?"pull":"flip";b.dragP=0;
      paint();
      hint.textContent=b.mode==="flip"?T("الحركة المختارة الآن: قلب الملف 180°. امسك ملف البحث واسحبه إلى اليمين بسرعة حتى ينقلب تمامًا في حركة واحدة حاسمة.","The chosen movement is now: flip the coil 180 degrees. Take hold of the search coil and drag it quickly to the right until it flips completely, in one decisive movement.")
        :T("الحركة المختارة الآن: سحب الملف إلى الخارج. امسك ملف البحث واسحبه إلى اليسار بسرعة حتى يخرج من الملف اللولبي تمامًا في حركة واحدة حاسمة.","The chosen movement is now: withdraw the coil out of the field. Take hold of the search coil and drag it quickly to the left until it leaves the solenoid completely, in one decisive movement.");
      return;
    }
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit): a decisive flick
     whose final travel arrives with the pointerup itself must
     complete the throw, not be judged incomplete, and the knob's
     final rotation segment earns its detents the same way.
     SWEEP FIX ROUND 8: the move handler's old buttons guard ended
     a coil drag mid-travel (judging the throw on the spot) whenever
     a held move arrived with the button bit unset; the drag is now
     tracked by pointerId, moves from other pointers are ignored,
     and only the press's own pointerup or pointercancel ends it. */
  const applyDrag=p=>{
    if(drag.m==="c"){
      const dx=p.x-drag.x0;
      const need=b.mode==="pull"?200:170;
      b.dragP=Math.max(0,Math.min(1,(b.mode==="pull"?-dx:dx)/need));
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
  svg.addEventListener("pointerup",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    if(drag.m==="c"){applyDrag(svgPt(e));endDrag();}
    else if(drag.m==="k"){applyDrag(svgPt(e));drag=null;}
    else drag=null;
  });
  svg.addEventListener("pointercancel",()=>{if(drag&&drag.m==="c")endDrag();else drag=null;});
  /* Keyboard path for the same hand movement: Enter performs
     one decisive movement at once, and repeated ArrowRight or
     ArrowLeft presses drag the coil in timed steps, so a
     hesitant keyboard movement falls under the same slow gate. */
  let keyDrag=null;
  const sceneBox=q("#scoScene");
  if(sceneBox){
    sceneBox.addEventListener("keydown",e=>{
      if(!e.target||e.target.id!=="scoCoilHit")return;
      if(session.finished||b.thrown)return;
      if(e.key==="Enter"||e.key===" "){
        e.preventDefault();keyDrag=null;b.dragP=1;completeThrow(0.3);
      }else if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
        e.preventDefault();
        if(!keyDrag)keyDrag={t0:performance.now()};
        b.dragP=Math.min(1,b.dragP+0.34);
        if(b.dragP>=1){const d=(performance.now()-keyDrag.t0)/1000;keyDrag=null;completeThrow(d);}
        else paintScene();
      }
    });
  }
  const recordRun=()=>{
    if(session.finished||!b.thrown)return;
    const th=b.thrown;
    /* Record captures the two displayed values exactly: the
       current on the ammeter display at the throw and the
       throw at which the galvanometer needle stands, at its
       half division display resolution. Displayed equals
       stored equals scored; nothing is typed anywhere. */
    const pI=th.Iset,pTh=th.thetaDisp;
    const Bm=scoBFromTheta(pTh,th.mode);
    let cause=null;
    if(th.slow)cause="slow";
    else if(th.tilt!==0)cause="tilt";
    const run={I:pI,Iset:th.Iset,mode:th.mode,theta:pTh,B:Bm,counted:!cause,cause:cause};
    b.runs.push(run);
    b.thrown=null;b.galv=0;b.dragP=0;
    if(cause==="slow")hint.textContent=T("سجّلت القياس "+b.runs.length+" عند تيار مضبوط "+th.Iset.toFixed(1)+" A، لكنه مستبعد من الاستخراج: حركتك استغرقت "+th.dur.toFixed(2)+" ثانية فتسرب التيار المستحث أثناء الحركة وقلّت القفزة المقاسة عن قيمتها الحقيقية بمقدار لا يمكن تصحيحه. المطلوب: نفّذ الحركة نفسها في حركة واحدة سريعة حاسمة بيدك (أسرع من 0.8 ثانية) ثم سجّل من جديد.","You recorded run "+b.runs.length+" at a set current of "+th.Iset.toFixed(1)+" A, but it is excluded from the extraction: your movement took "+th.dur.toFixed(2)+" seconds, so the induced current leaked during the motion and the measured throw fell short of its true value by an amount that cannot be corrected. What is required: perform the same movement in one quick decisive movement of your hand (faster than 0.8 seconds), then record anew.");
    else if(cause==="tilt")hint.textContent=T("سجّلت القياس "+b.runs.length+" عند تيار مضبوط "+th.Iset.toFixed(1)+" A، لكنه مستبعد من الاستخراج: كان ملف البحث مائلًا "+th.tilt+"° عن محور المجال، فالفيض الفعال الذي اخترقه هو B في مساحته في جيب تمام الزاوية فقط، فهبطت كثافة الفيض المحسوبة بنحو "+(th.tilt===30?"13.4":"29.3")+" بالمئة هبوطًا منهجيًا. المطلوب: أعد مقبض ميل ملف البحث أسفل الملف إلى 0° حتى يقع محور الملف على محور المجال، ثم أعد القياس.","You recorded run "+b.runs.length+" at a set current of "+th.Iset.toFixed(1)+" A, but it is excluded from the extraction: the search coil was tilted "+th.tilt+" degrees off the axis of the field, so the effective flux that threaded it was only B times its area times the cosine of the angle, and the computed flux density fell by about "+(th.tilt===30?"13.4":"29.3")+" percent in a systematic drop. What is required: return the tilt knob of the search coil, under the coil, to 0 degrees, until the axis of the coil lies on the axis of the field, then repeat the run.");
    else hint.textContent=T("سجّلت القياس "+b.runs.length+" عند تيار مضبوط "+th.Iset.toFixed(1)+" A: قفزتك "+pTh+" تدريج تعطي كثافة فيض مقاسة "+(Bm*1000).toFixed(2)+" mT، وهو محسوب في الاستخراج. غيّر التيار ببكرة المصدر للقياس التالي حتى تتعدد تياراتك المحسوبة.","You recorded run "+b.runs.length+" at a set current of "+th.Iset.toFixed(1)+" A: your throw of "+pTh+" divisions gives a measured flux density of "+(Bm*1000).toFixed(2)+" mT, and it counts in the extraction. Change the current with the supply knob for the next run so your counted currents multiply.");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    b.n=scoGenN();b.Iset=1.5;b.mode="flip";b.tilt=0;b.dragP=0;b.galv=0;b.thrown=null;b.runs=[];
    hint.textContent=T("مسحت كل القياسات وبدأت من جديد بملف لولبي جديد: اضبط أول تيار ببكرة المصدر ونفّذ أول حركة بيدك.","You cleared all the runs and started afresh with a new solenoid: set the first current with the supply knob and perform the first movement by your hand.");
    paint();
  };
  session._scoRedo=redo;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#scoRedo").onclick=redo;
  q("#scoRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.thrown){hint.textContent=T("نفّذ حركة ملف البحث بيدك أولًا: امسكه داخل المشهد واسحبه حتى يكمل القلب أو الخروج في حركة واحدة سريعة حاسمة، فعندها تقفز إبرة الجلفانومتر وتقرؤها على تدريجه وتسجّلها.","Perform the movement of the search coil by your hand first: take hold of it in the scene and drag it until the flip or the exit completes in one quick decisive movement, at which point the needle of the galvanometer throws and you read it on its scale and record it.");return;}
    if(b.runs.length>=LAB_SCO.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى للقياسات: أكمل من تبويب الرسم والاستخراج، أو احذف قياسًا من الجدول، أو امسح الكل وابدأ من جديد.","You reached the maximum number of runs: continue from the graph and extraction tab, or delete a run from the table, or clear all and start afresh.");return;}
    recordRun();
  };
  paint();
  b15WireTabs(stage,"sco",b);
}
