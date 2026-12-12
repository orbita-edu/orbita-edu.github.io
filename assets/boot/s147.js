
"use strict";
/* ---------- Exp 90 bench builder ---------- */
function buildMelBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  const massBtns=LAB_MEL.MASSES.map(m=>`<button type="button" class="btn ghost sm mel-mass" data-m="${m}" style="min-height:44px">${T("كتلة ","Mass ")}<span dir="ltr">${m} g</span></button>`).join("");
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div id="melPwr" style="margin-top:8px"></div>
   <div class="lab-matrow" style="align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px">
     <button type="button" class="btn ghost sm" id="melRedo" style="min-height:44px;display:none">${T("مسح كل القراءات والبدء من جديد","Clear all runs and start afresh")}</button>
   </div>
   <div style="margin-top:8px">
     <p class="fldlbl" style="margin:0 0 6px">${T("طقم الكتل المعلقة: اختر كتلة من بطاقتها","The hanging mass set: choose a mass from its label")}</p>
     <div style="display:flex;gap:8px;flex-wrap:wrap">${massBtns}</div>
   </div>
   <div style="margin-top:8px">
     <p class="fldlbl" style="margin:0 0 6px">${T("موضع البكرة على المنصة","Pulley position on the bench")}</p>
     <div dir="ltr" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
       <button type="button" class="btn ghost sm" id="melLenMinus" style="min-height:44px">${T("خطوة −","Step −")}</button>
       <input type="range" id="melLen" min="600" max="1800" step="5" style="flex:1;min-width:160px" aria-label="${T("موضع البكرة على المنصة","Pulley position on the bench")}">
       <button type="button" class="btn ghost sm" id="melLenPlus" style="min-height:44px">${T("خطوة +","Step +")}</button>
     </div>
   </div>
   <div style="margin-top:8px">
     <p class="fldlbl" style="margin:0 0 6px">${T("ضبط الشد الدقيق","The fine tension adjust")}</p>
     <div dir="ltr" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
       <button type="button" class="btn ghost sm" id="melTrimMinus" style="min-height:44px" aria-label="${T("إنقاص الشد الدقيق","Decrease the fine tension")}">−</button>
       <input type="range" id="melTrim" min="-40" max="40" step="1" style="flex:1;min-width:160px" aria-label="${T("ضبط الشد الدقيق","The fine tension adjust")}">
       <button type="button" class="btn ghost sm" id="melTrimPlus" style="min-height:44px" aria-label="${T("زيادة الشد الدقيق","Increase the fine tension")}">+</button>
     </div>
   </div>
   <div class="lab-scene" id="melScene" dir="ltr" style="margin-top:6px"></div>
   <p class="small" id="melState" style="margin:6px 0 0"></p>
   <div style="margin-top:8px">
     <div style="display:flex;gap:10px;flex-wrap:wrap">
       <div class="lab-field" style="flex:1;min-width:150px"><label class="fldlbl" for="melInN">${T("عدد الحلقات n التي عددتها بعينك","The number of loops n you counted with your eye")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="melInN" type="text" inputmode="numeric" dir="ltr" autocomplete="off"></div></div>
       <div class="lab-field" style="flex:1;min-width:150px"><label class="fldlbl" for="melInL">${T("قراءتك لطول الوتر المهتز L من المسطرة (cm)","Your reading of the vibrating length L from the ruler (cm)")}</label><div style="display:flex;gap:3px;align-items:center"><input class="lab-read-input" id="melInL" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit" style="margin-inline-start:1px">cm</span></div></div>
     </div>
     <button class="btn amber block" id="melRec" style="margin-top:10px;min-height:52px">${T("تسجيل هذه القراءة","Record this run")}</button>
   </div>
   <p class="small lab-hint" id="melHint"></p>
   ${b15TabsHTML("mel")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#melHint");
  const paintScene=()=>{const sc=q("#melScene");if(sc)sc.innerHTML=melSceneSVG(b);};
  const paint=()=>{
    if(!q("#melScene"))return;
    const ex=melExtract(b.runs);
    const pw=q("#melPwr");
    if(pw){pw.innerHTML=b15PwrHTML("melPwrBtn",b.power);const pb=pw.querySelector("#melPwrBtn");if(pb)pb.onclick=()=>{if(session.finished)return;b.power=!b.power;paint();};}
    stage.querySelectorAll(".mel-mass").forEach(bt=>{
      const on=+bt.dataset.m===b.mass;
      bt.style.boxShadow=on?"inset 0 0 0 2px var(--teal)":"";
      bt.style.fontWeight=on?"800":"";
      bt.disabled=session.finished;
    });
    const rd=q("#melRedo");if(rd)rd.style.display=b.runs.length>0&&!session.finished?"":"none";
    const rl=q("#melLen");if(rl){rl.value=Math.round(b.L*10);rl.disabled=session.finished;}
    const rt=q("#melTrim");if(rt){rt.value=Math.round(b.trim/LAB_MEL.TRIMSTEP);rt.disabled=session.finished;}
    ["#melLenMinus","#melLenPlus","#melTrimMinus","#melTrimPlus","#melRec"].forEach(id=>{const bt=q(id);if(bt)bt.disabled=session.finished;});
    const stx=q("#melState");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("الهزاز ","The vibrator is ")+(b.power?T("يعمل","on"):T("مطفأ","off"))+T(". قراءاتك المحسوبة عددها ",". Your counted runs number ")+ex.gates.counted+T(" عند "," at ")+ex.gates.distinct+T(" من الشدود المختلفة، والمطلوب "," of the different tensions, and ")+LAB_MEL.NEED+T(" قراءات محسوبة عند "," counted runs at ")+LAB_MEL.NEED+T(" شدود مختلفة، ومجموع قراءاتك المسجلة "," different tensions are required, and your total recorded runs are ")+b.runs.length+T(" من أصل "," of at most ")+LAB_MEL.MAXRUNS+".";
    paintScene();
    paintMelData(session);
  };
  session._melPaint=paint;
  const snapL=v=>Math.round(v/LAB_MEL.LSTEP)*LAB_MEL.LSTEP;
  const setL=v=>{b.L=Math.max(LAB_MEL.LRANGE[0],Math.min(LAB_MEL.LRANGE[1],snapL(v)));paint();};
  const setTrim=v=>{b.trim=Math.max(-LAB_MEL.TRIM,Math.min(LAB_MEL.TRIM,Math.round(v/LAB_MEL.TRIMSTEP)*LAB_MEL.TRIMSTEP));paint();};
  /* Drag wiring lives on the persistent scene container, not on
     the re-rendered SVG, so the pointer capture survives the
     scene repaints that follow the dragged part. */
  const sceneBox=q("#melScene");
  let drag=null;
  if(sceneBox){
    sceneBox.addEventListener("pointerdown",e=>{
      if(session.finished||drag)return;
      const id=e.target&&e.target.id;
      if(id!=="melPulHit")return;
      const svg=sceneBox.querySelector("svg");if(!svg)return;
      const rect=svg.getBoundingClientRect();if(!rect.width||!rect.height)return;
      drag={x0:e.clientX,L0:b.L};
      try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
    });
    sceneBox.addEventListener("pointermove",e=>{
      if(!drag)return;
      const svg=sceneBox.querySelector("svg");if(!svg)return;
      const rect=svg.getBoundingClientRect();if(!rect.width||!rect.height)return;
      const dxCm=(e.clientX-drag.x0)*360/rect.width/1.42;
      b.L=Math.max(LAB_MEL.LRANGE[0],Math.min(LAB_MEL.LRANGE[1],snapL(drag.L0+dxCm)));
      const rl=q("#melLen");if(rl)rl.value=Math.round(b.L*10);
      paintScene();
    });
    const endDrag=()=>{if(!drag)return;drag=null;paint();};
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",endDrag);
    sceneBox.addEventListener("keydown",e=>{
      if(session.finished||!e.target)return;
      if(e.target.id!=="melPulHit")return;
      const fwd=e.key==="ArrowRight"||e.key==="ArrowUp"?1:e.key==="ArrowLeft"||e.key==="ArrowDown"?-1:0;
      if(!fwd)return;
      e.preventDefault();setL(b.L+fwd*LAB_MEL.LSTEP);
    });
  }
  const record=()=>{
    if(session.finished)return;
    if(!b.power){
      hint.textContent=T("التسجيل مستحيل الآن: الهزاز مطفأ فالوتر ساكن ولا نمط عليه أصلًا. شغّل الهزاز من زر «الطاقة» أولًا، ثم اضبط الشد الدقيق حتى يقفل النمط وسجّل.","Recording is impossible now: the vibrator is off, so the string rests still and there is no pattern on it at all. Switch the vibrator on at the power button first, then trim the fine tension adjust until the pattern locks and record.");
      return;
    }
    if(b.runs.length>=LAB_MEL.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى للقراءات: أكمل من تبويب الرسم والاستخراج، أو احذف قراءة من الجدول، أو امسح الكل وابدأ من جديد.","You reached the maximum number of runs: continue from the graph and extraction tab, or delete a run from the table, or clear all and start afresh.");return;}
    const nv=parseReading(q("#melInN").value);
    const lv=parseReading(q("#melInL").value);
    if(isNaN(nv)||nv<1||Math.abs(nv-Math.round(nv))>1e-9){hint.textContent=T("عدد الحلقات الذي كتبته ليس عددًا صحيحًا موجبًا: أعد عدّ الحلقات على الوتر في المشهد بعينك، فكل حلقة بين عقدتين متتاليتين، واكتب عددها الصحيح.","The loop count you typed is not a positive whole number: count the loops on the string in the scene with your eye again, for each loop lies between two consecutive nodes, and type its whole number.");return;}
    if(isNaN(lv)||Math.abs(lv-b.L)>LAB_MEL.LSTEP/2+0.01){hint.textContent=T("قراءتك للطول لا تطابق موضع وقوف البكرة الآن كما يرسمه شريط المسطرة المكبر في المشهد: أعد قراءة موضع العلامة الخضراء على المسطرة بالسنتيمتر لأقرب نصف سنتيمتر واكتبه كما يقف بالضبط.","Your reading of the length does not match the position the pulley now stands at, as the magnified ruler strip in the scene draws it: read the position of the teal mark on the ruler in centimetres again, to the nearest half centimetre, and type it exactly as it stands.");return;}
    const nStar=melNStar(b),det=melDetune(b);
    let cause=null;
    if(det>LAB_MEL.TOL)cause="unstable";
    else if(Math.round(nv)!==nStar)cause="miscount";
    const run={M:b.mass,L:b.L,n:Math.round(nv),counted:!cause,cause:cause,det:det,nTrue:nStar};
    b.runs.push(run);
    q("#melInN").value="";q("#melInL").value="";
    if(cause==="unstable")hint.textContent=T("سجّلت القراءة "+b.runs.length+"، لكنها مستبعدة من الاستخراج: النمط غير ثابت، فالنمط الآن خارج الرنين وحلقاته صغيرة منساقة لا عدد ثابتًا لها. المطلوب: حرّك منزلق «ضبط الشد الدقيق» ببطء حتى يقفل النمط في حلقات كبيرة ثابتة حادة المعالم، وإن لم يقفل قرّب بسحب البكرة أو بتبديل الكتلة، ثم عدّ وسجّل من جديد.","You recorded run "+b.runs.length+", but it is excluded from the extraction: the pattern is unstable, for the pattern now stands off resonance and its loops are small and drifting, with no fixed count. What is required: move the fine tension adjust slider slowly until the pattern locks into large, steady, sharply defined loops, and if it does not lock, come closer by moving the pulley or changing the mass, then count and record afresh.");
    else if(cause==="miscount")hint.textContent=T("سجّلت القراءة "+b.runs.length+"، لكنها مستبعدة من الاستخراج: خطأ في العدّ، فعدد الحلقات الذي كتبته "+Math.round(nv)+" يختلف عن عدد حلقات النمط الفعلي الآن "+nStar+". المطلوب: أعد عدّ الحلقات على الوتر بعينك، فكل حلقة بين عقدتين متتاليتين والعقد مرسومة نقاطًا ساكنة على الوتر، ثم سجّل من جديد.","You recorded run "+b.runs.length+", but it is excluded from the extraction: a miscount, for the loop count you typed, "+Math.round(nv)+", differs from the actual loop count of the pattern now, "+nStar+". What is required: count the loops on the string with your eye again, for each loop lies between two consecutive nodes and the nodes are drawn as still dots on the string, then record afresh.");
    else hint.textContent=T("سجّلت القراءة "+b.runs.length+": كتلة "+b.mass+" g وطول "+melFmt1(b.L)+" cm وحلقات "+nStar+"، وهي محسوبة في الاستخراج. أكمل قراءاتك عند كتل مختلفة حتى تجمع خمس قراءات محسوبة عند خمسة شدود مختلفة.","You recorded run "+b.runs.length+": a mass of "+b.mass+" g, a length of "+melFmt1(b.L)+" cm and "+nStar+" loops, and it counts in the extraction. Continue your runs at different masses until you have gathered five counted runs at five different tensions.");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    b.runs=[];
    const i1=q("#melInN"),i2=q("#melInL");if(i1)i1.value="";if(i2)i2.value="";
    hint.textContent=T("مسحت كل القراءات وبدأت من جديد: علّق كتلة، وشغّل الهزاز، واسحب البكرة إلى طول من اختيارك، واضبط الشد الدقيق حتى يقفل النمط، وعدّ الحلقات واقرأ الطول وسجّل، وكرر عند خمس كتل مختلفة.","You cleared all the runs and started afresh: hang a mass, switch the vibrator on, drag the pulley to a length of your choice, trim the fine tension adjust until the pattern locks, count the loops, read the length and record, and repeat at five different masses.");
    paint();
  };
  session._melRedo=redo;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#melRedo").onclick=redo;
  stage.querySelectorAll(".mel-mass").forEach(bt=>bt.onclick=()=>{if(session.finished)return;b.mass=+bt.dataset.m;paint();});
  const rl=q("#melLen");
  if(rl)rl.addEventListener("input",()=>setL(+rl.value/10));
  q("#melLenMinus").onclick=()=>setL(b.L-LAB_MEL.LSTEP);
  q("#melLenPlus").onclick=()=>setL(b.L+LAB_MEL.LSTEP);
  const rt=q("#melTrim");
  if(rt)rt.addEventListener("input",()=>setTrim(+rt.value*LAB_MEL.TRIMSTEP));
  q("#melTrimMinus").onclick=()=>setTrim(b.trim-LAB_MEL.TRIMSTEP);
  q("#melTrimPlus").onclick=()=>setTrim(b.trim+LAB_MEL.TRIMSTEP);
  q("#melRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    record();
  };
  paint();
  b15WireTabs(stage,"mel",b);
}
