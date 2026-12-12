
"use strict";
/* ---------- Exp 64 bench builder ---------- */
function kuDistinctF(session){return new Set(session.rows.map(r=>r.f));}
function kuSlope(session){
  let sxy=0,sxx=0;
  session.rows.forEach(r=>{const x=1/r.f,lam=2*(r.span/r.N)/1000;sxy+=x*lam;sxx+=x*x;});
  return {sxy:sxy,sxx:sxx,slope:sxx>0?sxy/sxx:0};
}
function buildKundtBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" id="kuModes" style="align-items:center"></div>
   <div class="lab-matrow" style="align-items:center;margin-top:6px">
     <span id="kuPwr"></span>
     <button type="button" class="btn ghost sm" id="kuDustBtn" style="min-height:44px"></button>
     <button type="button" class="btn amber sm" id="kuStrokeBtn" style="min-height:44px;display:none">${T("افرك القضيب طوليًا","Stroke the rod longitudinally")}</button>
     <span class="small" id="kuState"></span>
   </div>
   <div class="lab-scene" id="kuScene" dir="ltr"></div>
   <div id="kuRead" style="margin-top:6px"></div>
   <div id="kuFreqRow">
     <label class="fldlbl" for="kuFCtl" style="margin-top:10px">${T("تردد مولّد الإشارات من القرص (اقرأ قيمته من عرض المولّد في المشهد)","Signal generator frequency from the dial (read its value from the generator display in the scene)")}</label>
     <input type="range" id="kuFCtl" min="${LAB_KUNDT.FMIN}" max="${LAB_KUNDT.FMAX}" step="${LAB_KUNDT.FSTEP}" value="${b.freq}">
     <div class="lab-matrow" id="kuFFine" style="align-items:center"></div>
   </div>
   <label class="fldlbl" for="kuLCtl" style="margin-top:10px">${T("موضع المكبس العاكس على المسطرة (طول عمود الهواء L، والخطوة 1 مم)","Position of the reflector piston on the ruler (the air column length L, in 1 mm steps)")}</label>
   <input type="range" id="kuLCtl" min="${LAB_KUNDT.LMIN}" max="${LAB_KUNDT.LMAX}" step="1" value="${b.L}">
   <div class="lab-matrow" id="kuLFine" style="align-items:center"></div>
   <label class="fldlbl" for="kuACtl" style="margin-top:10px">${T("المؤشر A على المسطرة (ضعه على كومة غبار، والخطوة 1 مم)","Cursor A on the ruler (place it on a dust heap, in 1 mm steps)")}</label>
   <input type="range" id="kuACtl" min="0" max="1000" step="1" value="${b.curA}">
   <div class="lab-matrow" id="kuAFine" style="align-items:center"></div>
   <label class="fldlbl" for="kuBCtl" style="margin-top:6px">${T("المؤشر B على المسطرة (ضعه على كومة أخرى بينها وبين A عدة فترات ومدى لا يقل عن 250 مم)","Cursor B on the ruler (place it on another heap, several intervals from A and a span of at least 250 mm)")}</label>
   <input type="range" id="kuBCtl" min="0" max="1000" step="1" value="${b.curB}">
   <div class="lab-matrow" id="kuBFine" style="align-items:center"></div>
   <button class="btn amber block" id="kuRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="kuHint"></p>
   ${b15TabsHTML("ku")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#kuHint");
  let sceneKey="";
  const paintScene=()=>{
    const exc=kuEnv(b),snd=kuSounding(b);
    const key=[b.mode,b.power?1:0,b.dust?1:0,b.freq,b.L,b.curA,b.curB,b.tempC,b.mi,Math.round(b.amp*50),snd?1:0,Math.round(b.phase*2),Math.round(exc*20)].join("|");
    if(key!==sceneKey){sceneKey=key;const sc=q("#kuScene");if(sc)sc.innerHTML=kuSceneSVG(b);}
    const rd=q("#kuRead");
    if(rd){
      const span=Math.abs(b.curB-b.curA),sharp=Math.round(kuResp(b,b.L)*100);
      const hA=kuHeapAt(b,b.curA),hB=kuHeapAt(b,b.curB);
      const onTxt=(hh,lt)=>hh.d<=LAB_KUNDT.CURTOL?T("على كومة","on a heap"):T("بين الكومات (يبعد ","between heaps (")+hh.d.toFixed(1)+T(" مم عن أقرب كومة)"," mm from the nearest heap)");
      if(b.mode==="air"&&!b.power)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("المولّد مطفأ: لا مجال صوتي في الأنبوبة ولا نمط غبار. شغّله بمفتاح الطاقة.","The generator is off: there is no sound field in the tube and no dust pattern. Switch it on with the power switch.")}</p>`;
      else if(b.mode==="rod"&&!snd)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("القضيب ساكن: افركه طوليًا فيرنّ ويقود عمود الهواء ما دام صوته باقيًا.","The rod is silent: stroke it longitudinally and it rings and drives the air column while its ring lasts.")}</p>`;
      else rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("حدة الرنين عند هذا الطول: ","Resonance sharpness at this length: ")}<b dir="ltr">${sharp}%</b>${T(" · طول العمود: "," · column length: ")}<b dir="ltr">L = ${b.L} mm</b>${T(" · المؤشر A: "," · cursor A: ")}<b dir="ltr">${b.curA} mm</b> (${onTxt(hA)})${T(" · المؤشر B: "," · cursor B: ")}<b dir="ltr">${b.curB} mm</b> (${onTxt(hB)})${T(" · المدى بين المؤشرين: "," · span between the cursors: ")}<b dir="ltr">${span} mm</b>${T(" · حرارة المنصة: "," · bench temperature: ")}<b dir="ltr">${b.tempC} °C</b></p>`;
    }
    const st=q("#kuState");
    if(st)st.textContent=b.mode==="air"
      ?(b.power?T("المولّد يعمل عند ","The generator is running at ")+b.freq+" Hz"+(b.dust?T("، والغبار مرشوش"," and the dust is sprinkled"):T("، والغبار لم يُرشّ بعد"," and the dust is not sprinkled yet")):T("المولّد مطفأ","The generator is off"))
      :(snd?T("القضيب يرنّ الآن: اصطد وقِس وسجّل قبل أن يخفت رنينه","The rod is ringing now: hunt, measure and record before its ring fades"):T("القضيب ساكن الآن","The rod is silent now"));
    const rb=q("#kuRec");
    if(rb)rb.textContent=b.mode==="air"?T("تسجيل الصف (التردد والمدى وعدد الفترات من المؤشرين)","Record the row (frequency, span and interval count from the cursors)"):T("تسجيل صف القضيب (المدى وعدد الفترات من المؤشرين)","Record the rod row (span and interval count from the cursors)");
  };
  const paint=()=>{
    const md=q("#kuModes");
    if(md){
      md.innerHTML=`<span class="small" style="align-self:center">${T("وضع المنصة:","Bench mode:")}</span>`
        +`<button type="button" class="lab-chip${b.mode==="air"?" on":""}" data-mode="air">${T("المرحلة الأولى: الهواء والمولّد","Stage 1: air and the generator")}</button>`
        +`<button type="button" class="lab-chip${b.mode==="rod"?" on":""}" data-mode="rod">${T("المرحلة الثانية: القضيب المعدني","Stage 2: the metal rod")}</button>`;
      md.querySelectorAll("button[data-mode]").forEach(ch=>ch.onclick=()=>{b.mode=ch.dataset.mode;b.struckAt=0;sceneKey="";paint();hint.textContent=b.mode==="rod"?T("انتقلت إلى وضع القضيب: القضيب ساكن حتى تفركه، والمكبس والمؤشران والمسطرة نفسها تقيس أكوام الهواء عند تردد القضيب.","You switched to rod mode: the rod is silent until you stroke it, and the same piston, cursors and ruler measure the air heaps at the rod frequency."):T("عدت إلى وضع الهواء والمولّد: اضبط التردد واصطد الرنين بالمكبس.","You are back in air and generator mode: set the frequency and hunt the resonance with the piston.");});
    }
    const pw=q("#kuPwr");
    if(pw){
      if(b.mode==="air"){pw.innerHTML=b15PwrHTML("kuPwrBtn",b.power);const pb=pw.querySelector("#kuPwrBtn");if(pb)pb.onclick=()=>{b.power=!b.power;if(b.power)kuBeep(b.freq,0.35,0.08);sceneKey="";paint();};}
      else pw.innerHTML=`<span class="small">${T("المولّد غير موصّل في وضع القضيب","The generator is disconnected in rod mode")}</span>`;
    }
    const db=q("#kuDustBtn");
    if(db){db.textContent=b.dust?T("الغبار مرشوش داخل الأنبوبة ✓","Dust sprinkled inside the tube ✓"):T("رشّ غبار الليكوبوديوم","Sprinkle the lycopodium dust");db.onclick=()=>{if(!b.dust){b.dust=true;sceneKey="";paint();hint.textContent=T("انتشر الغبار على قاع الأنبوبة: الآن اصطد الرنين بالمكبس حتى تتجمع الأكوام عند العقد.","The dust is spread over the bottom of the tube: now hunt the resonance with the piston until the heaps gather at the nodes.");}};}
    const sb=q("#kuStrokeBtn");
    if(sb){sb.style.display=b.mode==="rod"?"":"none";sb.onclick=()=>{b.struckAt=Date.now();kuBeep(kuRodF(b),5,0.10);sceneKey="";paint();hint.textContent=T("رنّ القضيب بتردده الطولي ويقود عمود الهواء: اصطد الرنين بالمكبس وقِس بالمؤشرين وسجّل وهو يرنّ.","The rod is ringing at its longitudinal frequency and driving the air column: hunt the resonance with the piston, measure with the cursors and record while it rings.");};}
    const fr=q("#kuFreqRow");if(fr)fr.style.display=b.mode==="air"?"":"none";
    const fine=(id,fn)=>{const el=q(id);if(el){el.innerHTML=`<span class="small" style="align-self:center">${T("خطوات دقيقة:","Fine steps:")}</span>`+[-10,-1,1,10].map(stp=>`<button type="button" class="btn ghost sm" data-step="${stp}" dir="ltr">${stp>0?"+":"−"}${Math.abs(stp)} mm</button>`).join("");el.querySelectorAll("button[data-step]").forEach(bt=>bt.onclick=()=>fn(+bt.dataset.step));}};
    fine("#kuLFine",d=>{b.L=Math.max(LAB_KUNDT.LMIN,Math.min(LAB_KUNDT.LMAX,b.L+d));const c=q("#kuLCtl");if(c)c.value=b.L;paintScene();});
    fine("#kuAFine",d=>{b.curA=Math.max(0,Math.min(1000,b.curA+d));const c=q("#kuACtl");if(c)c.value=b.curA;paintScene();});
    fine("#kuBFine",d=>{b.curB=Math.max(0,Math.min(1000,b.curB+d));const c=q("#kuBCtl");if(c)c.value=b.curB;paintScene();});
    const ff=q("#kuFFine");
    if(ff){ff.innerHTML=`<span class="small" style="align-self:center">${T("خطوات دقيقة للتردد:","Fine frequency steps:")}</span>`+[-25,-5,5,25].map(stp=>`<button type="button" class="btn ghost sm" data-step="${stp}" dir="ltr">${stp>0?"+":"−"}${Math.abs(stp)} Hz</button>`).join("");ff.querySelectorAll("button[data-step]").forEach(bt=>bt.onclick=()=>{b.freq=Math.max(LAB_KUNDT.FMIN,Math.min(LAB_KUNDT.FMAX,b.freq+(+bt.dataset.step)));const c=q("#kuFCtl");if(c)c.value=b.freq;paintScene();});}
    paintScene();
  };
  paint();paintKundtData(session);b15WireTabs(stage,"ku",b);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  const sceneBox=q("#kuScene");
  let dragCur=null;
  const sceneMM=e=>{
    const svg=sceneBox.querySelector("svg");if(!svg)return null;
    const r=svg.getBoundingClientRect();
    const vx=(e.clientX-r.left)/r.width*360;
    return Math.max(0,Math.min(1000,Math.round((vx-54)/0.28)));
  };
  if(sceneBox){
    sceneBox.addEventListener("pointerdown",e=>{
      let t=e.target;
      while(t&&t!==sceneBox){
        if(t.id==="kuCurA"||t.id==="kuCurB"){
          dragCur=t.id==="kuCurA"?"curA":"curB";
          try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
          const mm=sceneMM(e);if(mm!=null){b[dragCur]=mm;paintScene();}
          e.preventDefault();return;
        }
        t=t.parentNode;
      }
    });
    sceneBox.addEventListener("pointermove",e=>{
      if(!dragCur)return;
      const mm=sceneMM(e);if(mm!=null){b[dragCur]=mm;const c=q(dragCur==="curA"?"#kuACtl":"#kuBCtl");if(c)c.value=mm;paintScene();}
    });
    const endDrag=()=>{dragCur=null;};
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",endDrag);
    sceneBox.addEventListener("click",e=>{
      let t=e.target;
      while(t&&t!==sceneBox){
        if(t.id==="kuTray"&&!b.dust){b.dust=true;sceneKey="";paint();hint.textContent=T("رششت الغبار من صينيته فانتشر على قاع الأنبوبة: اصطد الرنين بالمكبس حتى تتجمع الأكوام عند العقد.","You sprinkled the dust from its tray and it spread over the bottom of the tube: hunt the resonance with the piston until the heaps gather at the nodes.");return;}
        if(t.id==="kuRod"&&b.mode==="rod"){b.struckAt=Date.now();kuBeep(kuRodF(b),5,0.10);sceneKey="";paint();hint.textContent=T("فركت القضيب فرنّ بتردده الطولي: اصطد الرنين بالمكبس وقِس وسجّل وهو يرنّ.","You stroked the rod and it rang at its longitudinal frequency: hunt the resonance with the piston, measure and record while it rings.");return;}
        t=t.parentNode;
      }
    });
  }
  const fc=q("#kuFCtl");if(fc)fc.addEventListener("input",()=>{b.freq=+fc.value;paintScene();});
  const lc=q("#kuLCtl");if(lc)lc.addEventListener("input",()=>{b.L=+lc.value;paintScene();});
  const ac=q("#kuACtl");if(ac)ac.addEventListener("input",()=>{b.curA=+ac.value;paintScene();});
  const bc=q("#kuBCtl");if(bc)bc.addEventListener("input",()=>{b.curB=+bc.value;paintScene();});
  q("#kuRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.dust){hint.textContent=T("لا غبار داخل الأنبوبة بعد: رشّ غبار الليكوبوديوم أولًا من صينيته في المشهد أو من زر الرشّ، فمن غير غبار لا أكوام تُقاس ولا تسجيل.","There is no dust inside the tube yet: sprinkle the lycopodium dust first from its tray in the scene or from the sprinkle button, for without dust there are no heaps to measure and no recording.");return;}
    if(b.mode==="air"&&!b.power){hint.textContent=T("المولّد مطفأ فلا مجال صوتي ولا موجة واقفة: شغّله بمفتاح الطاقة، فالتسجيل يكون من مجال صوتي قائم فعلًا.","The generator is off, so there is no sound field and no standing wave: switch it on with the power switch, for a recording is made from a sound field actually present.");return;}
    if(b.mode==="rod"&&!kuSounding(b)){hint.textContent=T("القضيب ساكن أو خفت رنينه حتى لم يعد يقود الهواء: افركه من جديد وسجّل وهو يرنّ، فالتسجيل يكون من قيادة فعلية لا من ذاكرة رنين قديم.","The rod is silent or its ring has faded until it no longer drives the air: stroke it again and record while it rings, for a recording is made from an actual drive, not from the memory of an old ring.");return;}
    if(b.mode==="rod"&&kuDistinctF(session).size<3){hint.textContent=T("المرحلة الثانية تحتاج سرعتك المستخرجة من المرحلة الأولى أولًا: أكمل ثلاثة صفوف على الأقل عند ثلاثة ترددات مختلفة في وضع الهواء حتى يفتح الاستخراج، ثم عد وسجّل صف القضيب.","Stage 2 needs your extracted speed from stage 1 first: complete at least three rows at three different frequencies in air mode until the extraction opens, then come back and record the rod row.");return;}
    if(!kuAtPeak(b)){
      const up=kuResp(b,Math.min(LAB_KUNDT.LMAX,b.L+1))>kuResp(b,Math.max(LAB_KUNDT.LMIN,b.L-1));
      hint.textContent=up
        ?T("الأكوام لم تبلغ أقصى حدّتها عند هذا الطول بعد، وما زالت تحتدّ كلما زاد طول العمود: حرّك المكبس خطوات 1 مم نحو أطوال أكبر حتى تقف الحدة عن النمو وتبدأ النقصان، فالقمة هي موضع التسجيل.","The heaps have not reached their greatest sharpness at this length yet, and they still sharpen as the column lengthens: move the piston in 1 mm steps toward longer lengths until the sharpness stops growing and starts to fall; the peak is the recording position.")
        :T("تجاوزت قمة الرنين: الحدة عند الطول الأقصر بخطوة كانت أكبر. حرّك المكبس خطوات 1 مم نحو أطوال أقصر حتى تقف الحدة عن النمو وتبدأ النقصان في الاتجاهين، فالقمة هي موضع التسجيل.","You have passed the resonance peak: the sharpness one step shorter was greater. Move the piston in 1 mm steps toward shorter lengths until the sharpness stops growing and starts to fall in both directions; the peak is the recording position.");
      return;
    }
    const hA=kuHeapAt(b,b.curA),hB=kuHeapAt(b,b.curB);
    if(hA.d>LAB_KUNDT.CURTOL||hB.d>LAB_KUNDT.CURTOL){
      const bad=hA.d>LAB_KUNDT.CURTOL?"A":"B";
      hint.textContent=T("المؤشر "+bad+" ليس على كومة: حرّكه بخطوات 1 مم حتى يجلس على أقرب كومة غبار (يُقرأ وضعه في نافذة القراءة)، فالمدى المقاس لا بد أن يبدأ من كومة وينتهي عند كومة.","Cursor "+bad+" is not on a heap: move it in 1 mm steps until it sits on the nearest dust heap (its state is read in the readout), for the measured span must start at a heap and end at a heap.");
      return;
    }
    const N=Math.abs(hB.i-hA.i),span=Math.abs(b.curB-b.curA);
    if(N<1){hint.textContent=T("المؤشران على الكومة نفسها: حرّك أحدهما إلى كومة أخرى بينها وبين الأولى عدة فترات.","Both cursors are on the same heap: move one of them to another heap several intervals away from the first.");return;}
    if(span<LAB_KUNDT.MINSPAN){hint.textContent=T("المدى بين المؤشرين "+span+" مم، وهو أقصر من الحد الأدنى 250 مم: خطأ الملليمتر الواحد في قراءة المسطرة يقع كله في مدى قصير فيكبر أثره النسبي. وسّع المدى إلى كومة أبعد حتى يتجاوز 250 مم.","The span between the cursors is "+span+" mm, shorter than the 250 mm minimum: the one millimetre ruler reading error falls entirely within a short span and its relative effect grows. Widen the span to a farther heap until it exceeds 250 mm.");return;}
    if(b.mode==="air"){
      const row={f:b.freq,span:span,N:N};
      const ex=session.rows.find(r=>r.f===b.freq);
      if(ex){Object.assign(ex,row);hint.textContent=T("حُدّث صف التردد "+b.freq+" Hz في جدول المرحلة الأولى بقياسك الجديد. واصل إلى تردد مختلف لم تسجّله بعد.","The row of frequency "+b.freq+" Hz in the stage 1 table has been updated with your new measurement. Move on to a different frequency you have not recorded yet.");}
      else{session.rows.push(row);hint.textContent=T("سُجّل صف التردد "+b.freq+" Hz: مدى "+span+" مم على "+N+" فترات، فنصف الطول الموجي "+(span/N).toFixed(1)+" مم. اختر ترددًا مختلفًا وكرر الصيد والقياس.","The row of frequency "+b.freq+" Hz is recorded: a span of "+span+" mm over "+N+" intervals, so the half wavelength is "+(span/N).toFixed(1)+" mm. Choose a different frequency and repeat the hunt and measurement.");}
    }else{
      session.rod={span:span,N:N};
      const lamA=2*(span/N)/10;
      hint.textContent=T("سُجّل صف القضيب: مدى "+span+" مم على "+N+" فترات، فالطول الموجي في الهواء عند تردد القضيب "+lamA.toFixed(2)+" cm. افتح تبويب الرسم والاستخراج لترى تردد القضيب وسرعة الصوت في معدنه.","The rod row is recorded: a span of "+span+" mm over "+N+" intervals, so the wavelength in air at the rod frequency is "+lamA.toFixed(2)+" cm. Open the graph and extraction tab to see the rod frequency and the speed of sound in its metal.");
    }
    paint();paintKundtData(session);
  };
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    const target=kuResp(b,b.L)*kuEnv(b);
    b.amp+=(target-b.amp)*0.35;
    if(Math.abs(target-b.amp)<0.01)b.amp=target;
    if(kuEnv(b)>0||b.amp>0.01)b.phase+=0.45;
    paintScene();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintKundtData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#kuPaneT"),pG=stage.querySelector("#kuPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows,rod=session.rod;
  const distinct=kuDistinctF(session);
  const vAcc=kuVair(b.tempC);
  const sl=distinct.size>=3?kuSlope(session):null;
  const errV=sl?Math.abs(sl.slope-vAcc)/vAcc*100:null;
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("حرارة المنصة على الترمومتر: ","Bench temperature on the thermometer: ")}<b dir="ltr">${b.tempC} °C</b>${T(" · سرعة الصوت المقبولة عندها تُحسب عند الاستخراج من "," · the accepted speed of sound at it is computed at extraction from ")}<b dir="ltr">v = 331.3 + 0.606 × ${b.tempC}</b></p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:8px 0 0">${T("لا صفوف بعد: رشّ الغبار، وشغّل المولّد، واضبط ترددًا، واصطد الرنين بالمكبس، وقِس مدى عدة فترات بالمؤشرين، وسجّل.","No rows yet: sprinkle the dust, switch the generator on, set a frequency, hunt the resonance with the piston, measure the span of several intervals with the cursors, and record.")}</p>`;
  }else{
    const body=rows.map(r=>{const i=rows.indexOf(r);const lam2=r.span/r.N;return `<tr><td dir="ltr">${r.f}</td><td dir="ltr">${r.span}</td><td dir="ltr">${r.N}</td><td dir="ltr">${(lam2/10).toFixed(2)}</td><td dir="ltr">${(2*lam2/10).toFixed(2)}</td><td dir="ltr">${(r.f*2*lam2/1000).toFixed(1)}</td><td><button type="button" class="btn ghost sm" data-del="${i}">${T("حذف","Delete")}</button></td></tr>`;}).join("");
    th+=`<h4 style="margin:10px 0 6px">${T("المرحلة الأولى: الطول الموجي عند ترددات المولّد","Stage 1: wavelength at the generator frequencies")}</h4><table class="tt"><thead><tr><th>${T("f (Hz)","f (Hz)")}</th><th>${T("المدى (mm)","Span (mm)")}</th><th>${T("الفترات N","Intervals N")}</th><th>${T("λ/2 (cm)","λ/2 (cm)")}</th><th>${T("λ (cm)","λ (cm)")}</th><th>${T("v = fλ (m/s)","v = fλ (m/s)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(rod){
    const lamA=2*(rod.span/rod.N)/10;
    th+=`<h4 style="margin:12px 0 6px">${T("المرحلة الثانية: موجة الهواء عند تردد القضيب","Stage 2: the air wave at the rod frequency")}</h4><table class="tt"><thead><tr><th>${T("القضيب","Rod")}</th><th>${T("طوله (m)","Its length (m)")}</th><th>${T("المدى (mm)","Span (mm)")}</th><th>${T("الفترات N","Intervals N")}</th><th>${T("λ في الهواء (cm)","λ in air (cm)")}</th><th></th></tr></thead><tbody><tr><td>${LANG==="en"?kuMetal(b).en:kuMetal(b).ar}</td><td dir="ltr">${(kuMetal(b).Lrod/1000).toFixed(2)}</td><td dir="ltr">${rod.span}</td><td dir="ltr">${rod.N}</td><td dir="ltr">${lamA.toFixed(2)}</td><td><button type="button" class="btn ghost sm" id="kuRodDel">${T("حذف","Delete")}</button></td></tr></tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-del]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.del,1);paintKundtData(session);});
  const rdBtn=pT.querySelector("#kuRodDel");
  if(rdBtn)rdBtn.onclick=()=>{session.rod=null;paintKundtData(session);};
  /* ----- graph and extraction pane ----- */
  let out="";
  if(rows.length>=2){
    const pts=rows.map(r=>({x:1/r.f,y:2*(r.span/r.N)/1000})).sort((a,z)=>a.x-z.x);
    out+=labPlot12(pts,{prefix:"kuG",aria:T("رسم الطول الموجي λ مقابل مقلوب التردد 1/f من صفوفك، مع خط الميل المار بالأصل عند اكتمال الاستخراج","Graph of the wavelength lambda against the reciprocal of the frequency 1/f from your rows, with the slope line through the origin once the extraction is complete"),xTitle:T("مقلوب التردد 1/f (10⁻³ s)","Reciprocal of the frequency 1/f (10⁻³ s)"),yTitle:T("الطول الموجي λ (m)","Wavelength λ (m)"),xMin:0,yMin:0,xMax:0.0021,yMax:0.72,fit:sl?{slope:sl.slope,inter:0}:null,xFmt:v=>(v*1000).toFixed(1),yFmt:v=>v.toFixed(2)});
  }
  if(!sl){
    const need=3-distinct.size;
    out+=`<p class="small" style="margin:8px 0 0">${rows.length===0
      ?T("يفتح الاستخراج حين تسجّل صفوفًا عند ثلاثة ترددات مختلفة على الأقل للمولّد، لأن ميل خط λ مقابل 1/f يحتاج نقاطًا عند ترددات متباعدة. لا صفوف مرحلة أولى بعد.","The extraction unlocks when you record rows at at least three different generator frequencies, because the slope of the λ against 1/f line needs points at spread frequencies. No stage 1 rows yet.")
      :T("يفتح الاستخراج حين تسجّل صفوفًا عند ثلاثة ترددات مختلفة على الأقل للمولّد، لأن ميل خط λ مقابل 1/f يحتاج نقاطًا عند ترددات متباعدة. سجّلت حتى الآن صفوفًا عند "+AR(distinct.size)+(distinct.size===1?" تردد واحد.":" ترددات مختلفة.")+" الناقص: "+AR(need)+(need===1?" تردد مختلف جديد.":" ترددات مختلفة جديدة."),"The extraction unlocks when you record rows at at least three different generator frequencies, because the slope of the λ against 1/f line needs points at spread frequencies. So far you have recorded rows at "+distinct.size+(distinct.size===1?" frequency.":" different frequencies.")+" Still missing: "+need+(need===1?" new different frequency.":" new different frequencies."))}</p>`;
    pG.innerHTML=out;return;
  }
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة الميل من أرقامك: مجموع ((1/f) × λ) على صفوفك","Slope step from your numbers: the sum of ((1/f) × λ) over your rows")}</span><b dir="ltr">${(sl.sxy*1e6).toFixed(3)} ×10⁻⁶</b></div>
     <div class="lab-xrow"><span>${T("ومجموع ((1/f) × (1/f)) على صفوفك","And the sum of ((1/f) × (1/f)) over your rows")}</span><b dir="ltr">${(sl.sxx*1e6).toFixed(4)} ×10⁻⁶</b></div>
     <div class="lab-xrow"><span>${T("الميل = المجموع الأول ÷ المجموع الثاني، وهو سرعة الصوت v نفسها","Slope = the first sum divided by the second sum, and it is the speed of sound v itself")}</span><b dir="ltr">${sl.slope.toFixed(2)} m/s</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة عند حرارة منضتك ","The accepted value at your bench temperature of ")}${b.tempC} °C: v = 331.3 + 0.606 × ${b.tempC}</span><b dir="ltr">${vAcc.toFixed(2)} m/s</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في سرعة الهواء","Your percentage error in the air speed")}</span><b dir="ltr">${errV.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${errV<=3.5?T("حكم الاستخراج: سرعتك المستخرجة تطابق القيمة المقبولة عند حرارة منضتك ضمن حد الدقة المطلوب (3.5٪)، وصفوف تردداتك المختلفة متسقة على خط واحد يمر بالأصل.","Extraction verdict: your extracted speed matches the accepted value at your bench temperature within the required accuracy bound (3.5%), and your rows at the different frequencies are consistent on one line through the origin."):T("حكم الاستخراج: سرعتك المستخرجة أبعد من حد الدقة المطلوب (3.5٪) عن القيمة المقبولة عند حرارة منضتك: راجع صفوفك، فالصف الشاذ عن الخط هو غالبًا قياس سُجّل بمؤشر لم يجلس على كومة أو بمدى قصير.","Extraction verdict: your extracted speed is farther than the required accuracy bound (3.5%) from the accepted value at your bench temperature: review your rows, for the row off the line is most likely a measurement recorded with a cursor not sitting on a heap or with a short span.")}</p>`;
  if(!rod){
    out+=`<p class="small" style="margin:10px 0 0">${T("بقيت المرحلة الثانية قبل الإنهاء: بدّل إلى وضع القضيب المعدني، وافرك القضيب حتى يرنّ، واصطد رنين عمود الهواء بالمكبس عند تردده، وقِس مدى عدة فترات بالمؤشرين وسجّل صف القضيب، فيُستخرج تردد القضيب وسرعة الصوت في معدنه من طوله وسرعتك المستخرجة.","Stage 2 remains before finishing: switch to the metal rod mode, stroke the rod until it rings, hunt the air column resonance with the piston at its frequency, measure the span of several intervals with the cursors and record the rod row, and the rod frequency and the speed of sound in its metal are extracted from its length and your extracted speed.")}</p>`;
    pG.innerHTML=out;return;
  }
  const lamAm=2*(rod.span/rod.N)/1000;
  const fRod=sl.slope/lamAm;
  const m=kuMetal(b);
  const vMet=2*(m.Lrod/1000)*fRod;
  const errM=Math.abs(vMet-m.v)/m.v*100;
  out+=`<div class="lab-extract" style="margin-top:10px">
     <div class="lab-xrow"><span>${T("الطول الموجي في الهواء عند تردد القضيب من قياسك","The wavelength in air at the rod frequency, from your measurement")}</span><b dir="ltr">λ = ${(lamAm*100).toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("تردد القضيب من سرعتك المستخرجة: f = v ÷ λ","The rod frequency from your extracted speed: f = v / λ")}</span><b dir="ltr">${sl.slope.toFixed(2)} / ${lamAm.toFixed(4)} = ${fRod.toFixed(1)} Hz</b></div>
     <div class="lab-xrow"><span>${T("سرعة الصوت في المعدن: vm = 2 × طول القضيب × تردده (طول القضيب نصف طول موجته)","Speed of sound in the metal: vm = 2 × rod length × its frequency (the rod length is half its wavelength)")}</span><b dir="ltr">2 × ${(m.Lrod/1000).toFixed(2)} × ${fRod.toFixed(1)} = ${vMet.toFixed(0)} m/s</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة لقضيب ","The accepted value for the ")}${LANG==="en"?m.en:m.ar}${T(" (تُكشف الآن)"," rod (revealed now)")}</span><b dir="ltr">${m.v} m/s</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في سرعة المعدن","Your percentage error in the metal speed")}</span><b dir="ltr">${errM.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${errM<=3.5?T("حكم المرحلة الثانية: سرعة المعدن التي استخرجتها تطابق قيمة قضيبك المقبولة ضمن حد الدقة (3.5٪)، فطريقة كوندت نقلت قياسك من أكوام غبار على مسطرة إلى سرعة صوت في معدن لا تراه يهتز.","Stage 2 verdict: the metal speed you extracted matches the accepted value of your rod within the accuracy bound (3.5%), so Kundt's method carried your measurement from dust heaps on a ruler to a speed of sound in a metal whose vibration you cannot see."):T("حكم المرحلة الثانية: سرعة المعدن التي استخرجتها أبعد من حد الدقة (3.5٪) عن قيمة قضيبك المقبولة: أعد قياس تباعد الأكوام في وضع القضيب بمدى واسع والمؤشران على كومتين، وهو يرنّ والمكبس عند قمة الرنين.","Stage 2 verdict: the metal speed you extracted is farther than the accuracy bound (3.5%) from the accepted value of your rod: remeasure the heap spacing in rod mode with a wide span, both cursors on heaps, while it rings and the piston is at the resonance peak.")}</p>`;
  const errScore=Math.max(errV,errM);
  const score=Math.max(0,Math.min(100,Math.round(100-10*errScore)));
  out+=`<button class="btn primary block" id="kuFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#kuFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست سرعة الصوت في الهواء بأنبوبة كوندت بيدك عند "+AR(distinct.size)+" ترددات مختلفة للمولّد: رششت الغبار، وشغّلت المولّد، واصطدت رنين عمود الهواء بتحريك المكبس العاكس على المسطرة حتى أقصى حدة للأكوام، وقست مدى عدة فترات بين كومتين بالمؤشرين بدقة 1 مم عند كل صف. ومن رسمك λ مقابل 1/f جاء ميل خطك المار بالأصل بخطوته الصريحة من أرقامك "+AR(sl.slope.toFixed(2))+" m/s، مقابل القيمة المقبولة عند حرارة منضتك "+AR(b.tempC)+" °C وهي "+AR(vAcc.toFixed(2))+" m/s بنسبة خطأ "+AR(errV.toFixed(2))+"٪. ثم فركت قضيب "+kuMetal(b).ar+" طوله "+AR((kuMetal(b).Lrod/1000).toFixed(2))+" m حتى رنّ وقاد الهواء، وقست طول موجة الهواء عنده "+AR((lamAm*100).toFixed(2))+" cm، فخرج تردده "+AR(fRod.toFixed(1))+" Hz وسرعة الصوت في معدنه "+AR(vMet.toFixed(0))+" m/s مقابل المقبولة "+AR(kuMetal(b).v)+" m/s بنسبة خطأ "+AR(errM.toFixed(2))+"٪. الدرس: أكوام غبار ساكنة على مسطرة تحمل طول موجة موجة واقفة بدقة الملليمتر، ومنها ومن تردد معلوم تخرج سرعة الصوت في وسطين مختلفين تمامًا، في الهواء وفي معدن صلب.",
      "You measured the speed of sound in air with a Kundt's tube by hand at "+distinct.size+" different generator frequencies: you sprinkled the dust, switched the generator on, hunted the resonance of the air column by sliding the reflector piston along the ruler to the greatest sharpness of the heaps, and measured the span of several intervals between two heaps with the cursors to 1 mm at every row. From your plot of lambda against 1/f, the slope of your line through the origin came out, by its explicit step from your own numbers, as "+sl.slope.toFixed(2)+" m/s, against the accepted value at your bench temperature of "+b.tempC+" °C, which is "+vAcc.toFixed(2)+" m/s, a percentage error of "+errV.toFixed(2)+"%. Then you stroked a "+kuMetal(b).en+" rod of length "+(kuMetal(b).Lrod/1000).toFixed(2)+" m until it rang and drove the air, measured the air wavelength at it as "+(lamAm*100).toFixed(2)+" cm, giving its frequency as "+fRod.toFixed(1)+" Hz and the speed of sound in its metal as "+vMet.toFixed(0)+" m/s against the accepted "+kuMetal(b).v+" m/s, a percentage error of "+errM.toFixed(2)+"%. The lesson: still dust heaps on a ruler carry the wavelength of a standing wave to millimetre accuracy, and from them and a known frequency the speed of sound comes out in two entirely different media, in air and in a solid metal.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Batch 25 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 64: KUNDT'S TUBE. A signal generator with a
     working power switch drives a loudspeaker on a glass
     tube; lycopodium dust is sprinkled by a tap; the
     reflector piston is slid by hand to a true resonance
     peak of the air column; two ruler cursors measure the
     span of several dust heaps at the displacement nodes at
     1 mm granularity. Stage 1 extracts the speed of sound
     in air from the slope of lambda against 1/f over at
     least three frequencies, compared at the bench
     temperature read from the thermometer. Stage 2 strokes
     a clamped metal rod (one of four per session) whose
     longitudinal resonance drives the column, and extracts
     the speed of sound in the metal from the rod length and
     the air wavelength. */
  64:{
    n:64,kind:"bench",
    formula:"v = f\\lambda \\qquad v(T) = 331.3 + 0.606\\,T \\qquad v_m = 2 L_r f_r",
    init(session){
      session.rod=null;
      session.bench={mode:"air",power:false,dust:false,freq:1000,L:500,curA:150,curB:550,tempC:LAB_KUNDT.TEMPS[ri(0,LAB_KUNDT.TEMPS.length-1)],mi:ri(0,LAB_KUNDT.METALS.length-1),struckAt:0,tab:"t",amp:0,phase:0};
    },
    instructions:{
      ar:{
        aim:"قياس سرعة الصوت في الهواء بأنبوبة كوندت بيدك: ضبط مولّد الإشارات على ثلاثة ترددات مختلفة على الأقل، واصطياد رنين عمود الهواء بتحريك المكبس العاكس، وقياس تباعد أكوام الغبار بمسطرة المنصة، واستخراج السرعة من ميل خط λ مقابل 1/f عند حرارة منضتك، ثم استخراج سرعة الصوت في قضيب معدني من رنينه الطولي وطول موجة الهواء عنده.",
        idea:"موجة صوتية تسير في الأنبوبة وتنعكس عن المكبس الصلب فتتراكب مع نفسها موجة واقفة: عقد إزاحة يسكن عندها الهواء وبطون تهتز بينها، وتباعد العقد المتجاورة نصف الطول الموجي بالضبط. وغبار الليكوبوديوم الخفيف شاهد العقد: تقذفه البطون المهتزة ويستقر حيث يسكن الهواء، فيرسم أكوامًا حادة متباعدة بمقدار λ/2. وحدة الأكوام لا تبلغ أقصاها إلا حين يناسب طول عمود الهواء عددًا صحيحًا من أنصاف الطول الموجي، أي عند رنين العمود، ولهذا تحرّك المكبس حتى تصطاد الرنين ثم تقيس. وعلى هذه المنصة يُحسب موضع كل كومة وحدة النمط لحظيًا من v = fλ بسرعة الهواء الحقيقية عند حرارة جلستك، فالقياس الذي تسجّله من المسطرة قياسك أنت.",
        steps:[
          "اقرأ حرارة المنصة على الترمومتر في المشهد أولًا: سرعة الصوت التي ستستخرجها تُقارن بالقيمة المقبولة عند هذه الحرارة بالذات بعلاقة v = 331.3 + 0.606 T، فالحرارة جزء من نتيجتك.",
          "رشّ الغبار: اضغط صينية الغبار في المشهد أو زر الرشّ، فينتشر مسحوق الليكوبوديوم على قاع الأنبوبة. من غير غبار لا أكوام ولا قياس، والمنصة ترفض التسجيل قبله.",
          "شغّل مولّد الإشارات بمفتاح الطاقة، واضبط التردد من منزلق المولّد واقرأ قيمته من عرض القرص في المشهد: هذا هو تردد صفّك. والمولّد مطفأ لا يوجد مجال صوتي ولا نمط ولا تسجيل.",
          "اصطد الرنين بالمكبس: حرّك المكبس العاكس بالمنزلق مقتربًا ثم دقّق بأزرار الخطوات (±1 و±10 مم) وأنت تراقب حدة أكوام الغبار ونسبة الرنين في نافذة القراءة: تبلغ الأكوام أقصى حدّتها عند أطوال الرنين L = nλ/2، وتنقص الحدة في الاتجاهين عند خطوة 1 مم من القمة. التسجيل يكون عند القمة وحدها.",
          "قِس التباعد بالمسطرة: حرّك المؤشرين A وB بمنزلقيهما أو بأزرار الخطوات أو بسحبهما في المشهد حتى يجلس كل منهما على كومة، واجعل بينهما عدة فترات لا فترة واحدة، واقرأ موضعيهما ومداهما بالملليمتر من نافذة القراءة. المنصة تعدّ الفترات بين الكومتين من موضعيهما وتحسب λ/2 = المدى ÷ عدد الفترات، وترفض مدى أقصر من 250 مم لأن خطأ الملليمتر فيه كبير نسبيًا.",
          "اضغط زر التسجيل فيحفظ الصف: التردد والمدى وعدد الفترات ونصف الطول الموجي وسرعة الصف v = fλ. المنصة لا تقبل التسجيل إلا والمولّد يعمل والغبار مرشوش والمكبس عند قمة رنين والمؤشران على كومتين بمدى كافٍ.",
          "كرر الصيد والقياس والتسجيل عند ثلاثة ترددات مختلفة على الأقل حتى يكتمل جدول المرحلة الأولى، ولاحظ أن حاصل f × λ شبه ثابت في صفوفك لأنه سرعة الصوت نفسها.",
          "افتح تبويب «الرسم والاستخراج» واقرأ ميل خطك بخطواته الصريحة من أرقامك ومقارنة سرعتك بالقيمة المقبولة عند حرارتك. ثم نفّذ المرحلة الثانية: بدّل إلى وضع القضيب المعدني، و«افرك القضيب طوليًا» بزر الفرك أو بلمسه في المشهد فيرنّ ويقود الهواء ما دام يرنّ، واصطد رنين العمود بالمكبس من جديد وقِس تباعد الأكوام وسجّل صف القضيب، فيُستخرج تردد القضيب وسرعة الصوت في معدنه وتُقارن بقيمته المقبولة، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من صفوف المرحلة الأولى تحسب المنصة لكل صف الطول الموجي λ = ضعف (المدى ÷ عدد الفترات)، وترسم λ مقابل مقلوب التردد 1/f فتظهر نقاطك على خط يمر بالأصل. ويُحسب الميل أمامك بخطوته الصريحة: الميل يساوي مجموع ((1/f) × λ) مقسومًا على مجموع ((1/f) × (1/f)) من صفوفك أنت، وهذا الميل هو سرعة الصوت في الهواء نفسها. ثم تُعرض القيمة المقبولة عند حرارة منضتك المقاسة من v = 331.3 + 0.606 T بأرقامك ونسبة خطئك أمامها. وفي المرحلة الثانية يخرج تردد القضيب من سرعتك المستخرجة وطول موجة الهواء الذي قسته (f = v/λ)، ثم سرعة المعدن vm = 2 × طول القضيب × تردده، لأن طول القضيب نصف طول موجته الطولية، وتُقارن بقيمة المعدن المقبولة التي تُكشف عند الاستخراج.",
        watch:"أخطاء شائعة: التسجيل والمولّد مطفأ أو قبل رشّ الغبار، فلا مجال صوتي ولا أكوام أصلًا والمنصة ترفض. وقياس فترة واحدة بين كومتين متجاورتين: خطأ الملليمتر الواحد يقع كله في فترة واحدة، بينما مدى عدة فترات يوزّعه؛ ولهذا ترفض المنصة مدى أقصر من 250 مم. والتسجيل عند أول طول تبدو فيه الأكوام واضحة من غير تجربة خطوة الملليمتر في الاتجاهين: الرنين هو الموضع الذي تنقص عنده الحدة في الاتجاهين معًا. ووضع مؤشر في مسافة بين كومتين لا على كومة نفسها، فالمدى حينها لا يساوي عددًا صحيحًا من الفترات. ومقارنة سرعتك بقيمة كتابية عند حرارة مختلفة عن حرارة منضتك: السرعة تكبر بنحو 0.6 m/s مع كل درجة."
      },
      en:{
        aim:"To measure the speed of sound in air with a Kundt's tube by hand: setting the signal generator to at least three different frequencies, hunting the resonance of the air column by moving the reflector piston, measuring the spacing of the dust heaps with the bench ruler, extracting the speed from the slope of the lambda against 1/f line at your bench temperature, and then extracting the speed of sound in a metal rod from its longitudinal resonance and the air wavelength at it.",
        idea:"A sound wave travels down the tube, reflects from the rigid piston, and superposes with itself into a standing wave: displacement nodes where the air is still and antinodes vibrating between them, with neighbouring nodes spaced exactly half a wavelength apart. The light lycopodium dust is the witness of the nodes: the vibrating antinodes throw it away and it settles where the air is still, drawing sharp heaps spaced lambda/2 apart. The sharpness of the heaps reaches its maximum only when the length of the air column fits a whole number of half wavelengths, that is at the resonance of the column, which is why you move the piston until you hunt the resonance down and then measure. On this bench the position of every heap and the sharpness of the pattern are computed live from v = f lambda at the true speed of air at your session temperature, so the measurement you record from the ruler is your own.",
        steps:[
          "Read the bench temperature on the thermometer in the scene first: the speed of sound you extract is compared with the accepted value at this very temperature by v = 331.3 + 0.606 T, so the temperature is part of your result.",
          "Sprinkle the dust: press the dust tray in the scene or the sprinkle button, and the lycopodium powder spreads over the bottom of the tube. Without dust there are no heaps and no measurement, and the bench refuses recording before it.",
          "Switch the signal generator on with the power switch, set the frequency with the generator slider and read its value from the dial display in the scene: this is the frequency of your row. With the generator off there is no sound field, no pattern and no recording.",
          "Hunt the resonance with the piston: slide the reflector piston with the slider to approach, then fine-tune with the step buttons (±1 and ±10 mm) while watching the sharpness of the dust heaps and the resonance percentage in the readout: the heaps are sharpest at the resonance lengths L = n lambda/2, and the sharpness falls in both directions at the 1 mm step from the peak. Recording happens at the peak alone.",
          "Measure the spacing with the ruler: move the cursors A and B with their sliders or step buttons, or by dragging them in the scene, until each sits on a heap, and put several intervals between them, not a single one, and read their positions and span in millimetres from the readout. The bench counts the intervals between the two heaps from their positions and computes lambda/2 = span divided by the number of intervals, and refuses a span shorter than 250 mm because the millimetre error in it is relatively large.",
          "Press the record button and the row is stored: the frequency, the span, the number of intervals, the half wavelength and the row speed v = f lambda. The bench accepts a recording only with the generator running, the dust sprinkled, the piston at a resonance peak and both cursors on heaps with a sufficient span.",
          "Repeat the hunt, measurement and recording at at least three different frequencies until the stage 1 table is complete, and note that the product f × lambda is nearly constant across your rows, because it is the speed of sound itself.",
          "Open the graph and extraction tab and read the slope of your line with its explicit steps from your numbers and the comparison of your speed with the accepted value at your temperature. Then carry out stage 2: switch to the metal rod mode, stroke the rod longitudinally with the stroke button or by touching it in the scene so it rings and drives the air while it rings, hunt the resonance of the column with the piston again, measure the heap spacing and record the rod row, and the rod frequency and the speed of sound in its metal are extracted and compared with its accepted value; then press the finish button."
        ],
        extract:"From your stage 1 rows the bench computes the wavelength of each row, lambda = twice (span divided by the number of intervals), and plots lambda against the reciprocal of the frequency 1/f, so your points appear on a line through the origin. The slope is computed in front of you with its explicit step: the slope equals the sum of ((1/f) × lambda) divided by the sum of ((1/f) × (1/f)), from your own rows, and this slope is the speed of sound in air itself. Then the accepted value at your measured bench temperature is shown from v = 331.3 + 0.606 T with your numbers and your percentage error against it. In stage 2 the rod frequency comes out of your extracted speed and the air wavelength you measured (f = v/lambda), then the metal speed vm = 2 × rod length × its frequency, because the rod length is half its longitudinal wavelength, and it is compared with the accepted value of the metal, revealed at extraction.",
        watch:"Common mistakes: recording with the generator off or before sprinkling the dust, for then there is no sound field and no heaps at all and the bench refuses. Measuring a single interval between two neighbouring heaps: the one millimetre error falls entirely within one interval, while a span of several intervals spreads it; that is why the bench refuses a span shorter than 250 mm. Recording at the first length where the heaps look clear without trying the millimetre step in both directions: resonance is the position where the sharpness falls in both directions together. Placing a cursor in a gap between heaps instead of on a heap itself, for then the span does not equal a whole number of intervals. And comparing your speed with a book value at a temperature different from your bench temperature: the speed grows by about 0.6 m/s with every degree."
      }
    }
  }
});

/* Register the batch 25 builder with the existing bench engine. */
LAB_BENCH_BUILDERS[64]=buildKundtBench;

