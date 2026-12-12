
"use strict";
/* ---------- Exp 89 bench builder ---------- */
function buildMwiBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div id="mwiPwr" style="margin-top:8px"></div>
   <div class="lab-matrow" style="align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px">
     <button type="button" class="btn ghost sm" id="mwiRedo" style="min-height:44px;display:none">${T("مسح كل المواضع والبدء من جديد","Clear all positions and start afresh")}</button>
   </div>
   <div style="margin-top:8px">
     <p class="fldlbl" style="margin:0 0 6px">${T("موضع المستقبِل على المسار: اسحبه في المشهد أو حرّك المنزلق، واقرأ موضعه بعينك من مسطرة المسار المكبرة في المشهد، فهو لا يظهر رقميًا في أي مكان","Receiver position on the track: drag it in the scene or move the slider, and read its position with your eye from the magnified track ruler in the scene, for it is shown digitally nowhere")}</p>
     <div dir="ltr" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
       <button type="button" class="btn ghost sm" id="mwiPosMinus" style="min-height:44px">${T("خطوة −","Step −")}</button>
       <input type="range" id="mwiPos" min="-700" max="700" step="1" style="flex:1;min-width:160px" aria-label="${T("موضع المستقبِل على المسار","Receiver position on the track")}">
       <button type="button" class="btn ghost sm" id="mwiPosPlus" style="min-height:44px">${T("خطوة +","Step +")}</button>
     </div>
   </div>
   <div class="lab-scene" id="mwiScene" dir="ltr" style="margin-top:6px"></div>
   <p class="small" id="mwiState" style="margin:6px 0 0"></p>
   <div style="margin-top:8px">
     <div style="display:flex;gap:10px;flex-wrap:wrap">
       <div class="lab-field" style="flex:1;min-width:150px"><label class="fldlbl" for="mwiInY">${T("قراءتك لموضع المستقبِل y من مسطرة المسار (cm)","Your reading of the receiver position y from the track ruler (cm)")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="mwiInY" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">cm</span></div></div>
     </div>
     <button class="btn amber block" id="mwiRec" style="margin-top:10px;min-height:52px">${T("تسجيل هذا الموضع","Record this position")}</button>
   </div>
   <p class="small lab-hint" id="mwiHint"></p>
   ${b15TabsHTML("mwi")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#mwiHint");
  const paintScene=()=>{const sc=q("#mwiScene");if(sc)sc.innerHTML=mwiSceneSVG(b);};
  const paint=()=>{
    if(!q("#mwiScene"))return;
    const ex=mwiExtract(b.runs);
    const pw=q("#mwiPwr");
    if(pw){pw.innerHTML=b15PwrHTML("mwiPwrBtn",b.power);const pb=pw.querySelector("#mwiPwrBtn");if(pb)pb.onclick=()=>{if(session.finished)return;b.power=!b.power;paint();};}
    const rd=q("#mwiRedo");if(rd)rd.style.display=b.runs.length>0&&!session.finished?"":"none";
    const rp=q("#mwiPos");if(rp){rp.value=Math.round(b.pos*10);rp.disabled=session.finished;}
    ["#mwiPosMinus","#mwiPosPlus","#mwiRec"].forEach(id=>{const bt=q(id);if(bt)bt.disabled=session.finished;});
    const stx=q("#mwiState");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("المرسل ","The transmitter is ")+(b.power?T("يعمل","on"):T("مطفأ","off"))+T(". نهاياتك العظمى المحسوبة المميزة عددها ",". Your counted distinct maxima number ")+ex.gates.distinct+T(" من "," of ")+LAB_MWI.NEED+T(" مطلوبة بينها المركزية، ومجموع مواضعك المسجلة "," required, the central one among them, and your total recorded positions are ")+b.runs.length+T(" من أصل "," of at most ")+LAB_MWI.MAXRUNS+".";
    paintScene();
    paintMwiData(session);
  };
  session._mwiPaint=paint;
  const snap=v=>Math.round(v*10)/10;
  const setPos=v=>{b.pos=Math.max(LAB_MWI.TRANGE[0],Math.min(LAB_MWI.TRANGE[1],snap(v)));paint();};
  /* Drag wiring lives on the persistent scene container, not on
     the re-rendered SVG, so the pointer capture survives the
     scene repaints that follow the dragged part. */
  const sceneBox=q("#mwiScene");
  let drag=null;
  if(sceneBox){
    sceneBox.addEventListener("pointerdown",e=>{
      if(session.finished||drag)return;
      const id=e.target&&e.target.id;
      if(id!=="mwiRxHit")return;
      const svg=sceneBox.querySelector("svg");if(!svg)return;
      const rect=svg.getBoundingClientRect();if(!rect.width||!rect.height)return;
      drag={y0:e.clientY,pos0:b.pos};
      try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
    });
    sceneBox.addEventListener("pointermove",e=>{
      if(!drag)return;
      const svg=sceneBox.querySelector("svg");if(!svg)return;
      const rect=svg.getBoundingClientRect();if(!rect.width||!rect.height)return;
      const dyPx=(e.clientY-drag.y0)*436/rect.height;
      b.pos=Math.max(LAB_MWI.TRANGE[0],Math.min(LAB_MWI.TRANGE[1],snap(drag.pos0-dyPx/1.4)));
      const rp=q("#mwiPos");if(rp)rp.value=Math.round(b.pos*10);
      paintScene();
    });
    const endDrag=()=>{if(!drag)return;drag=null;paint();};
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",endDrag);
    sceneBox.addEventListener("keydown",e=>{
      if(session.finished||!e.target)return;
      if(e.target.id!=="mwiRxHit")return;
      const fwd=e.key==="ArrowUp"||e.key==="ArrowRight"?1:e.key==="ArrowDown"||e.key==="ArrowLeft"?-1:0;
      if(!fwd)return;
      e.preventDefault();setPos(b.pos+fwd*0.1);
    });
  }
  const record=()=>{
    if(session.finished)return;
    if(!b.power){
      hint.textContent=T("التسجيل مستحيل الآن: المرسل مطفأ فلا إشارة عند المستقبِل أصلًا وإبرة المقياس على الصفر. شغّل المرسل من زر «الطاقة» أولًا، ثم اصطاد نهاية عظمى بإبرة المقياس وسجّل.","Recording is impossible now: the transmitter is off, so there is no signal at the receiver at all and the needle of the meter rests at zero. Switch the transmitter on at the power button first, then hunt a maximum with the meter needle and record.");
      return;
    }
    if(b.runs.length>=LAB_MWI.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى للمواضع: أكمل من تبويب الرسم والاستخراج، أو احذف موضعًا من الجدول، أو امسح الكل وابدأ من جديد.","You reached the maximum number of positions: continue from the graph and extraction tab, or delete a position from the table, or clear all and start afresh.");return;}
    const yv=parseReading(q("#mwiInY").value);
    if(isNaN(yv)||Math.abs(yv-b.pos)>0.051){hint.textContent=T("قراءتك للموضع لا تطابق موضع وقوف المستقبِل الآن كما ترسمه مسطرة المسار المكبرة في المشهد: أعد قراءة موضع العلامة الخضراء على المسطرة بالسنتيمتر واكتبه كما يقف بالضبط، وتذكّر أن المواضع موقعة بالإشارة: ما فوق المحور المركزي موجب وما تحته سالب.","Your reading of the position does not match the position the receiver now stands at, as the magnified track ruler in the scene draws it: read the position of the teal mark on the ruler in centimetres again and type it exactly as it stands, and remember that the positions are signed: above the central axis positive, and below it negative.");return;}
    const DY=mwiDY();
    let dMin=Infinity,dPeak=Infinity;
    for(let k=-4;k<=3;k++)dMin=Math.min(dMin,Math.abs(b.pos-mwiMin(k)));
    for(let m=-4;m<=4;m++)dPeak=Math.min(dPeak,Math.abs(b.pos-mwiPeak(m)));
    let cause=null,off=null;
    if(dMin<=LAB_MWI.MINWIN)cause="minimum";
    else if(dPeak>LAB_MWI.TOL){cause="offset";off=dPeak;}
    const run={y:b.pos,counted:!cause,cause:cause,off:off};
    b.runs.push(run);
    q("#mwiInY").value="";
    if(cause==="minimum")hint.textContent=T("سجّلت الموضع "+b.runs.length+"، لكنه مستبعد من الاستخراج: الإبرة هنا عند نهاية صغرى شدتها قريبة من الصفر، فهذه نهاية صغرى اختلطت بنهاية عظمى. المطلوب: حرّك المستقبِل ببطء حتى تبلغ الإبرة قمتها الحقيقية وتبدأ الهبوط من الجهتين، فموضع القمة وحده هو موضع النهاية العظمى، واقرأ موضعه وسجّل من جديد.","You recorded position "+b.runs.length+", but it is excluded from the extraction: the needle here sits at a minimum whose intensity is near zero, so this is a minimum mistaken for a maximum. What is required: move the receiver slowly until the needle reaches its true peak and begins to fall on both sides, for the position of the peak alone is the position of the maximum, then read its position and record afresh.");
    else if(cause==="offset")hint.textContent=T("سجّلت الموضع "+b.runs.length+"، لكنه مستبعد من الاستخراج: هذا الموضع يبعد "+mwiFmt1(off)+" cm عن أقرب نهاية عظمى حقيقية، أي أكثر من التسامح المعلن 0.3 cm، فهو نقطة على منحدر النمط لا قمة فيه. المطلوب: حرّك المستقبِل ببطء بمنزلقه أو بخطوات 0.1 cm وهو يعمل حتى تستقر الإبرة عند أعلى قمة لها، واقرأ الموضع عند القمة بالضبط وسجّل من جديد.","You recorded position "+b.runs.length+", but it is excluded from the extraction: this position stands "+mwiFmt1(off)+" cm from the nearest true maximum, which is more than the stated tolerance of 0.3 cm, so it is a point on the slope of the pattern, not a peak in it. What is required: move the receiver slowly with its slider or in 0.1 cm steps while it is on, until the needle settles at its highest peak, read the position exactly at the peak, and record afresh.");
    else hint.textContent=T("سجّلت الموضع "+b.runs.length+": نهاية عظمى عند y يساوي "+mwiFmt1(b.pos)+" cm، وهي محسوبة في الاستخراج. أكمل صيد النهايات العظمى: المركزية ونهايتين على الأقل في كل جهة، خمس مميزة على الأقل في المجموع.","You recorded position "+b.runs.length+": a maximum at y equal to "+mwiFmt1(b.pos)+" cm, and it counts in the extraction. Continue hunting the maxima: the central one and at least two on each side, at least five distinct in total.");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    b.runs=[];b.pos=0;
    const i1=q("#mwiInY");if(i1)i1.value="";
    hint.textContent=T("مسحت كل المواضع وبدأت من جديد: شغّل المرسل، وازحلق المستقبِل على المسار واصطاد النهايات العظمى بقمم إبرة المقياس، واقرأ مواضعها وسجّل، بداية بالمركزية ثم نهايتين على الأقل في كل جهة.","You cleared all the positions and started afresh: switch the transmitter on, slide the receiver along the track and hunt the maxima by the peaks of the meter needle, read their positions and record, beginning with the central one, then at least two on each side.");
    paint();
  };
  session._mwiRedo=redo;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#mwiRedo").onclick=redo;
  const rp=q("#mwiPos");
  if(rp)rp.addEventListener("input",()=>setPos(+rp.value/10));
  q("#mwiPosMinus").onclick=()=>setPos(b.pos-0.1);
  q("#mwiPosPlus").onclick=()=>setPos(b.pos+0.1);
  q("#mwiRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    record();
  };
  paint();
  b15WireTabs(stage,"mwi",b);
}
