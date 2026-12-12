
"use strict";
/* ---------- Exp 63 bench builder ---------- */
function snS1Rows(session){return session.rows.filter(r=>!r.check&&r.wi===session.bench.wi);}
function snCheckRows(session){return session.rows.filter(r=>r.check&&r.wi===session.bench.wi);}
function snLoad1(session){const r=snS1Rows(session)[0];return r?r.load:null;}
function snCheckPred(r){return r.baseL*Math.sqrt(r.load/r.baseLoad);}
function snCheckErr(r){const p=snCheckPred(r);return Math.abs(r.L-p)/p*100;}
function buildSonoBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (an HTML slider and step buttons for the
     bridge, tabbed panes, one wire per session) into the
     unified direct-manipulation shape: the saved wire,
     fork, load, bridge position and fork state carry over
     untouched; the rows live in session.rows, are stamped
     with the wire they were measured on and are preserved
     per wire; only the new interaction fields are added. */
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="bridge";
  delete b.tab;
  session.rows.forEach(r=>{if(r.wi===undefined)r.wi=b.wi;});
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox lawbox-e63"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" id="snWires" style="align-items:center"></div>
   <div class="lab-matrow" id="snForks" style="align-items:center;margin-top:6px"></div>
   <div class="lab-matrow" style="align-items:center;margin-top:6px">
     <button type="button" class="btn amber sm" id="snStrike" style="min-height:44px"></button>
     <span class="small" id="snForkState"></span>
   </div>
   <div class="lab-scene" id="snScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل السونوميتر: سلك مشدود بين جسر ثابت وجسر متحرك يُسحب بيدك على المسطرة، ولوحة خطوات أسفل المشهد فيها وسادات خطوة للجسر ونافذة الطول الواقف، وشوكة رنانة تُلمس لتُضرب وراكب ورقي يُلمس لإعادته","The sonometer workspace: a wire stretched between a fixed bridge and a movable bridge you drag by hand along the ruler, a step deck at the foot of the scene with bridge step pads and the standing length window, a tuning fork tapped to strike it and a paper rider tapped to place it back")}"><svg id="snSvg" viewBox="0 0 360 300" role="img" aria-label="${T("منصة السونوميتر: سلك مشدود فوق صندوق رنين خشبي بين جسر ثابت وجسر متحرك يتحرك على مسطرة مدرجة بالسنتيمتر، ويمر السلك فوق بكرة إلى كتلة معلقة قيمتها مطبوعة عليها، وشوكة رنانة فوق الوتر تُضرب فتطنّ ثم تخفت، وراكب ورقي على منتصف الوتر يقفز عند الرنين، ولوحة خطوات أسفل المشهد","The sonometer bench: a wire stretched over a wooden sounding board between a fixed bridge and a movable bridge sliding on a ruler graduated in centimetres, the wire passing over a pulley to a hanging mass with its value stamped on it, a tuning fork above the wire that is struck and sounds then fades, a paper rider on the middle of the wire that jumps at resonance, and a step deck at the foot of the scene")}"></svg></div>
   <div id="snRead" style="margin-top:6px"></div>
   <div class="lab-matrow" id="snLoads" style="align-items:center;margin-top:8px"></div>
   <button class="btn amber block" id="snRec" style="margin-top:10px;min-height:52px">${T("تسجيل الرنين (الشوكة والتردد والطول الحالي)","Record the resonance (the fork, frequency and current length)")}</button>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="snTblBtn" style="min-height:52px"></button>
     <span class="lab-chip" id="snStat"></span>
   </div>
   <p class="small lab-hint" id="snHint"></p>
   <div id="snTblPanel" style="display:none"></div>
   <div id="snDataBelow"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#snHint");
  const svg=q("#snSvg");
  let sceneKey="";
  const paintScene=()=>{
    const snd=sonoSounding(b);
    const key=[b.fork,b.load,b.L,Math.round(b.amp*50),b.riderOff?1:0,snd?1:0,Math.round(b.phase*2),b.sel,b.wi].join("|");
    if(key!==sceneKey){sceneKey=key;if(svg)svg.innerHTML=sonoSceneSVG(b);}
    const rd=q("#snRead");
    if(rd){
      const env=sonoEnv(b),Tn=sonoT(b).toFixed(2);
      if(!b.struckAt)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("الشوكة صامتة: اضربها أولًا، فلا اهتزاز يُقاد ولا رنين يُصطاد إلا وهي تطنّ.","The fork is silent: strike it first, for no vibration is driven and no resonance is hunted except while it sounds.")}</p>`;
      else if(snd)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("الشوكة تطنّ (بقي من صوتها ","The fork is sounding (")}<b dir="ltr">${Math.round(env*100)}%</b>${T(") · سعة اهتزاز الوتر: "," of its sound left) · wire amplitude: ")}<b dir="ltr">${Math.round(b.amp*100)}%</b>${T(" · الطول المهتز: "," · vibrating length: ")}<b dir="ltr">L = ${(b.L/10).toFixed(1)} cm</b>${T(" · الشدّ: "," · tension: ")}<b dir="ltr">T = ${Tn} N</b></p>`;
      else rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("خفت صوت الشوكة حتى الصمت: اضربها من جديد قبل أن تواصل الصيد أو تسجّل.","The fork has faded to silence: strike it again before you continue hunting or record.")}</p>`;
    }
    const fs=q("#snForkState");
    if(fs)fs.textContent=sonoSounding(b)?T("الشوكة تطنّ الآن: اصطد وسجّل قبل أن يخفت صوتها","The fork is sounding now: hunt and record before it fades"):T("الشوكة صامتة الآن","The fork is silent now");
    const sb=q("#snStrike");
    if(sb)sb.textContent=sonoSounding(b)?T("اضرب الشوكة من جديد (تجديد الصوت)","Strike the fork again (renew the sound)"):T("اضرب الشوكة الرنانة","Strike the tuning fork");
  };
  const paint=()=>{
    const wr=q("#snWires");
    if(wr){
      wr.innerHTML=`<span class="small" style="align-self:center">${T("سلك العينة:","Wire sample:")}</span>`+LAB_SONO.WIRES.map((w,i)=>{
        const n=new Set(session.rows.filter(r=>r.wi===i&&!r.check).map(r=>r.fork)).size;
        return `<button type="button" class="lab-chip${b.wi===i?" on":""}${n>=4?" done":""}" data-wire="${i}" dir="ltr">${w.d} mm${n?(" · "+n+"/4"):""}</button>`;
      }).join("");
      wr.querySelectorAll("button[data-wire]").forEach(ch=>ch.onclick=()=>{b.wi=+ch.dataset.wire;sceneKey="";paint();paintSonoData(session);hint.textContent=T("اخترت سلك العينة "+LAB_SONO.WIRES[b.wi].d+" mm: جدوله ورسمه واستخراجه محفوظة كما تركتها، وإكمال سلك واحد يكفي لإنهاء التجربة.","You chose wire sample "+LAB_SONO.WIRES[b.wi].d+" mm: its table, graph and extraction are preserved exactly as you left them, and completing one wire is enough to finish the experiment.");});
    }
    const fk=q("#snForks");
    if(fk){
      fk.innerHTML=`<span class="small" style="align-self:center">${T("الشوكة الرنانة:","Tuning fork:")}</span>`+LAB_SONO.FORKS.map(f=>`<button type="button" class="lab-chip${b.fork===f?" on":""}" data-fork="${f}" dir="ltr">${f} Hz</button>`).join("");
      fk.querySelectorAll("button[data-fork]").forEach(ch=>ch.onclick=()=>{b.fork=+ch.dataset.fork;b.struckAt=0;sceneKey="";paint();hint.textContent=T("اخترت شوكة "+b.fork+" Hz: اضربها لتبدأ صيد رنينها، فالشوكة الجديدة صامتة حتى تُضرب.","You chose the "+b.fork+" Hz fork: strike it to start hunting its resonance, for a fresh fork is silent until struck.");});
    }
    const ld=q("#snLoads");
    if(ld){
      const L1=snLoad1(session);
      ld.innerHTML=`<span class="small" style="align-self:center">${T("الكتلة المعلقة:","Hanging mass:")}</span>`+LAB_SONO.LOADS.map(m=>`<button type="button" class="lab-chip${b.load===m?" on":""}" data-load="${m}" dir="ltr">${m} kg${L1===m?T(" (شدّ المرحلة الأولى)"," (stage 1 tension)"):""}</button>`).join("");
      ld.querySelectorAll("button[data-load]").forEach(ch=>ch.onclick=()=>{b.load=+ch.dataset.load;sceneKey="";paint();});
    }
    paintScene();
  };
  const strike=()=>{b.struckAt=Date.now();sonoBeep(b.fork);sceneKey="";paint();};
  paint();paintSonoData(session);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#snStrike").onclick=strike;
  q("#snTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#snTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#snRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!sonoSounding(b)){
      hint.textContent=b.struckAt
        ?T("خفت صوت الشوكة حتى لم يعد يقود الوتر: اضربها من جديد ثم سجّل وهي تطنّ، فالتسجيل يكون من اهتزاز مقاد فعلًا لا من ذاكرة صيد قديم.","The fork has faded until it no longer drives the wire: strike it again and record while it sounds, for a recording is made from a vibration actually driven, not from the memory of an old hunt.")
        :T("الشوكة صامتة: اضربها أولًا واصطد الرنين وهي تطنّ، فلا تسجيل قبل أن يُقاد الوتر فعلًا.","The fork is silent: strike it first and hunt the resonance while it sounds, for there is no recording before the wire is actually driven.");
      return;
    }
    if(!sonoAtMax(b)){
      const up=sonoResp(b,b.L+1)>sonoResp(b,b.L);
      hint.textContent=up
        ?T("السعة لم تبلغ قمتها عند هذا الطول بعد، وما زالت تكبر كلما زاد الطول: اسحب الجسر أو خطوات 1 مم نحو أطوال أكبر وأعد ضرب الشوكة إن خفتت، حتى تقف السعة عن النمو وتبدأ النقصان، فالقمة هي موضع التسجيل.","The amplitude has not reached its peak at this length yet, and it still grows as the length increases: drag the bridge, or step it in 1 mm steps, toward longer lengths, striking the fork again if it fades, until the amplitude stops growing and starts to fall; the peak is the recording position.")
        :T("تجاوزت قمة الرنين: السعة عند الطول الأقصر بخطوة كانت أكبر. اسحب الجسر أو خطوات 1 مم نحو أطوال أصغر حتى تقف السعة عن النمو وتبدأ النقصان في الاتجاهين، فالقمة هي موضع التسجيل.","You have passed the resonance peak: the amplitude one step shorter was larger. Drag the bridge, or step it in 1 mm steps, toward shorter lengths until the amplitude stops growing and starts to fall in both directions; the peak is the recording position.");
      return;
    }
    const L1=snLoad1(session);
    if(L1==null||b.load===L1){
      const row={fork:b.fork,load:b.load,L:b.L,wi:b.wi};
      const ex=session.rows.find(r=>!r.check&&r.fork===b.fork&&r.wi===b.wi);
      if(ex){Object.assign(ex,row);hint.textContent=T("حُدّث صف شوكة "+b.fork+" Hz في جدول المرحلة الأولى لسلك "+LAB_SONO.WIRES[b.wi].d+" mm بطوله الجديد من المسطرة. واصل إلى شوكة مختلفة لم تسجّلها بعد.","The stage 1 row of the "+b.fork+" Hz fork has been updated in the table of the "+LAB_SONO.WIRES[b.wi].d+" mm wire with its new length from the ruler. Move on to a different fork you have not recorded yet.");}
      else{session.rows.push(row);hint.textContent=T("سُجّل رنين شوكة "+b.fork+" Hz عند طول "+(b.L/10).toFixed(1)+" cm في جدول المرحلة الأولى لسلك "+LAB_SONO.WIRES[b.wi].d+" mm (الكتلة "+b.load+" kg). اختر شوكة مختلفة واصطد رنينها عند الكتلة نفسها.","The resonance of the "+b.fork+" Hz fork is recorded at a length of "+(b.L/10).toFixed(1)+" cm in the stage 1 table of the "+LAB_SONO.WIRES[b.wi].d+" mm wire (mass "+b.load+" kg). Choose a different fork and hunt its resonance at the same mass.");}
    }else{
      const base=snS1Rows(session).find(r=>r.fork===b.fork);
      if(!base){hint.textContent=T("هذه الشوكة غير مسجّلة في المرحلة الأولى لهذا السلك عند كتلة "+L1+" kg، فلا يوجد طول أساسي يقارن به صف الفحص. سجّلها أولًا عند كتلة المرحلة الأولى، أو اختر شوكة مسجّلة لفحص قانون الشدّ.","This fork is not recorded in stage 1 for this wire at the mass of "+L1+" kg, so there is no base length for a check row to compare with. Record it first at the stage 1 mass, or choose a recorded fork for the tension law check.");paint();return;}
      const row={fork:b.fork,load:b.load,L:b.L,wi:b.wi,check:true,baseL:base.L,baseLoad:base.load};
      const ex=session.rows.find(r=>r.check&&r.fork===b.fork&&r.load===b.load&&r.wi===b.wi);
      if(ex)Object.assign(ex,row);else session.rows.push(row);
      const err=snCheckErr(row);
      hint.textContent=T("سُجّل صف فحص قانون الشدّ: شوكة "+b.fork+" Hz عند كتلة "+b.load+" kg بطول "+(b.L/10).toFixed(1)+" cm، مقابل الطول المتنبأ به "+(snCheckPred(row)/10).toFixed(2)+" cm من طولها الأساسي، بنسبة اختلاف "+err.toFixed(2)+"٪. انزل إلى الرسم والاستخراج أسفل مساحة العمل لترى الفحص كاملًا.","The tension law check row is recorded: the "+b.fork+" Hz fork at a mass of "+b.load+" kg with a length of "+(b.L/10).toFixed(1)+" cm, against the predicted length of "+(snCheckPred(row)/10).toFixed(2)+" cm from its base length, a difference of "+err.toFixed(2)+"%. Go down to the graph and extraction below the workspace to see the full check.");
    }
    paint();paintSonoData(session);
  };
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the animation repaints
     (which replace only the inner content) never drop a
     drag or its pointer capture. Taps act at pointerdown
     themselves: each bridge step pad tap steps the standing
     length by exactly its step at pointerdown, tapping the
     drawn fork strikes it, and tapping the fallen rider
     places it back. The movable bridge itself is dragged by
     hand along the ruler; drags carry their pointer id, end
     at pointerup or pointercancel, and are never cancelled
     by a pointermove that reports no button held. Every
     conversion reads the one SONO_GEOM definition the scene
     itself is drawn from. */
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/SONO_GEOM.W,r.height/SONO_GEOM.H);
    const ox=(r.width-SONO_GEOM.W*sc)/2,oy=(r.height-SONO_GEOM.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  const focusScene=()=>{const sb=q("#snScene");if(sb)sb.focus();};
  const stepBridge=(d,sel)=>{
    b.sel=sel;b.L=Math.max(LAB_SONO.LMIN,Math.min(LAB_SONO.LMAX,b.L+d));focusScene();sceneKey="";paintScene();
    hint.textContent=T("خطوة جسر: الطول الواقف في نافذة اللوحة الآن ","Bridge step: the standing length in the deck window is now ")+(b.L/10).toFixed(1)+T(" cm. تابع بسحب الجسر بيدك أو بوسادات خطوته أو بسهمَي لوحة المفاتيح حتى قمة السعة."," cm. Continue by dragging the bridge by hand, with its step pads, or with the keyboard arrows, up to the amplitude peak.");
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e),G=SONO_GEOM;
    if(inRect(p,G.padM10)){stepBridge(-10,"padM10");return;}
    if(inRect(p,G.padM1)){stepBridge(-1,"padM1");return;}
    if(inRect(p,G.padP1)){stepBridge(1,"padP1");return;}
    if(inRect(p,G.padP10)){stepBridge(10,"padP10");return;}
    const bx=sonoBridgeX(b.L),mid=(G.X0+bx)/2;
    if(p.x>=mid-28&&p.x<=mid+38&&p.y>=24&&p.y<=88){strike();focusScene();return;}
    if(b.riderOff&&p.x>=mid+2&&p.x<=mid+34&&p.y>=108&&p.y<=150){
      b.riderOff=false;sceneKey="";paint();
      hint.textContent=T("أعدت الراكب الورقي إلى منتصف الوتر: سيراقب اهتزازه ويقفز عنه عند قمة الرنين.","You placed the paper rider back on the middle of the wire: it will watch its vibration and jump off at the peak of resonance.");
      focusScene();return;
    }
    if(Math.abs(p.x-bx)<=13&&p.y>=84&&p.y<=152){
      /* The bridge keeps its grab offset, so grabbing its band off
         centre never snaps the length (Round 5 drag audit). */
      drag={role:"bridge",pid:e.pointerId,off:p.x-bx};
      b.sel="bridge";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      focusScene();e.preventDefault();
      return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    /* The drag ends at pointerup or pointercancel, never at
       a move: a held move is not trusted to carry the
       buttons bitfield, because some input pipelines
       deliver held moves with buttons unset. A stale drag
       is cleared at the next pointerdown instead. The
       animation loop repaints the scene from the bench L
       every frame, so the dragged bridge follows the hand. */
    const p=svgPt(e);
    applyDrag(p);
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyDrag=p=>{
    if(drag.role==="bridge")b.L=sonoXtoL(p.x-drag.off);
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p)applyDrag(p);}
    drag=null;sceneKey="";paintScene();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  q("#snScene").addEventListener("keydown",e=>{
    if(session.finished)return;
    const L=e.key==="ArrowLeft",R=e.key==="ArrowRight";
    if(!L&&!R)return;
    stepBridge(L?-1:1,"bridge");
    e.preventDefault();
  });
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    const target=sonoResp(b,b.L)*sonoEnv(b);
    b.amp+=(target-b.amp)*0.35;
    if(Math.abs(target-b.amp)<0.01)b.amp=target;
    if(sonoEnv(b)>0||b.amp>0.01)b.phase+=0.45;
    if(b.amp>0.85&&!b.riderOff)b.riderOff=true;
    paintScene();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintSonoData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#snTblPanel"),pG=stage.querySelector("#snDataBelow");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const tb=stage.querySelector("#snTblBtn");
  if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+rows.filter(r=>r.wi===b.wi).length+")";
  const s1=snS1Rows(session),checks=snCheckRows(session),L1=snLoad1(session);
  const distinct=new Set(s1.map(r=>r.fork));
  const st=stage.querySelector("#snStat");
  if(st)st.textContent=T("سلك ","Wire ")+LAB_SONO.WIRES[b.wi].d+T(" mm · شوك المرحلة الأولى: "," mm · stage 1 forks: ")+distinct.size+T(" من 4"," of 4");
  /* ----- readings table pane, behind the table button ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("سلك العينة الحالي: فولاذ قطره ","Current wire sample: steel of diameter ")}<b dir="ltr">${LAB_SONO.WIRES[b.wi].d} mm</b>${T("، ولكل سلك جدوله المحفوظ المستقل."," and each wire keeps its own preserved table.")}</p>`;
  LAB_SONO.WIRES.forEach((w,i)=>{
    if(i===b.wi)return;
    const n=new Set(rows.filter(r=>r.wi===i&&!r.check).map(r=>r.fork)).size;
    if(n)th+=`<p class="small" style="margin:4px 0 0">${T("سلك ","Wire ")}<b dir="ltr">${w.d} mm</b>${T(": سجّلت عليه "," : you recorded ")}<b dir="ltr">${n}</b>${T(" شوك في المرحلة الأولى، محفوظة كما هي."," stage 1 forks on it, preserved as they are.")}</p>`;
  });
  if(!s1.length&&!checks.length){
    th+=`<p class="small" style="margin:8px 0 0">${T("لا صفوف لهذا السلك بعد: اضرب شوكة، واصطد رنينها بسحب الجسر حتى قمة السعة، وسجّل من قراءة المسطرة.","No rows for this wire yet: strike a fork, hunt its resonance by dragging the bridge to the amplitude peak, and record from the ruler reading.")}</p>`;
  }else{
    if(L1!=null)th+=`<p class="small" style="margin:8px 0 0">${T("شدّ المرحلة الأولى: كتلة ","Stage 1 tension: mass ")}<b dir="ltr">${L1} kg</b>${T(" (الشدّ "," (tension ")}<b dir="ltr">T = ${(L1*LAB_SONO.G).toFixed(2)} N</b>)</p>`;
    if(s1.length){
      const body=s1.map(r=>{const i=rows.indexOf(r);return `<tr><td dir="ltr">${r.fork}</td><td dir="ltr">${r.load} kg</td><td dir="ltr">${(r.L/10).toFixed(1)}</td><td dir="ltr">${(1000/r.L).toFixed(3)}</td><td dir="ltr">${(r.fork*r.L/1000).toFixed(1)}</td><td><button type="button" class="btn ghost sm" data-del="${i}">${T("حذف","Delete")}</button></td></tr>`;}).join("");
      th+=`<h4 style="margin:10px 0 6px">${T("المرحلة الأولى: التردد مقابل الطول عند شدّ ثابت","Stage 1: frequency against length at fixed tension")}</h4><table class="tt"><thead><tr><th>${T("الشوكة f (Hz)","Fork f (Hz)")}</th><th>${T("الكتلة","Mass")}</th><th>${T("L (cm)","L (cm)")}</th><th>${T("1/L (m⁻¹)","1/L (m⁻¹)")}</th><th>${T("f × L (Hz·m)","f × L (Hz·m)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
    }
    if(checks.length){
      const body=checks.map(r=>{const i=rows.indexOf(r);return `<tr><td dir="ltr">${r.fork} Hz</td><td dir="ltr">${r.baseLoad} kg · ${(r.baseL/10).toFixed(1)} cm</td><td dir="ltr">${r.load} kg · ${(r.L/10).toFixed(1)} cm</td><td dir="ltr">${(snCheckPred(r)/10).toFixed(2)}</td><td dir="ltr">${snCheckErr(r).toFixed(2)}%</td><td><button type="button" class="btn ghost sm" data-del="${i}">${T("حذف","Delete")}</button></td></tr>`;}).join("");
      th+=`<h4 style="margin:12px 0 6px">${T("المرحلة الثانية: فحص قانون الشدّ","Stage 2: the tension law check")}</h4><table class="tt"><thead><tr><th>${T("الشوكة","Fork")}</th><th>${T("الأساس (الكتلة · الطول)","Base (mass · length)")}</th><th>${T("الفحص (الكتلة · الطول)","Check (mass · length)")}</th><th>${T("الطول المتنبأ (cm)","Predicted length (cm)")}</th><th>${T("الاختلاف","Difference")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
    }
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-del]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.del,1);paintSonoData(session);});
  /* ----- graph and extraction pane, below the workspace ----- */
  let out=`<h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  if(s1.length>=2){
    const pts=s1.map(r=>({x:1000/r.L,y:r.fork})).sort((a,z)=>a.x-z.x);
    out+=labPlot12(pts,{prefix:"snG",aria:T("رسم التردد f مقابل مقلوب الطول 1/L من صفوفك، مع خط الميل المار بالأصل عند اكتمال الاستخراج","Graph of the frequency f against the reciprocal of the length 1/L from your rows, with the slope line through the origin once the extraction is complete"),xTitle:T("مقلوب الطول 1/L (m⁻¹)","Reciprocal of the length 1/L (m⁻¹)"),yTitle:T("التردد f (Hz)","Frequency f (Hz)"),xMin:0,yMin:0,xMax:5,yMax:560,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
  }
  if(distinct.size<4){
    const need=4-distinct.size;
    out+=`<p class="small" style="margin:8px 0 0">${L1==null
      ?T("يفتح استخراج هذا السلك حين تسجّل أطوال رنين أربع شوك مختلفة على الأقل عند كتلة معلقة واحدة ثابتة، لأن ميل خط f مقابل 1/L يحتاج نقاطًا عند ترددات متباعدة. لا صفوف مرحلة أولى لهذا السلك بعد.","The extraction of this wire unlocks when you record the resonant lengths of at least four different forks at one fixed hanging mass, because the slope of the f against 1/L line needs points at spread frequencies. No stage 1 rows for this wire yet.")
      :T("يفتح استخراج هذا السلك حين تسجّل أطوال رنين أربع شوك مختلفة على الأقل عند كتلة المرحلة الأولى ("+L1+" kg)، لأن ميل خط f مقابل 1/L يحتاج نقاطًا عند ترددات متباعدة. سجّلت حتى الآن "+AR(s1.length)+" صف عند "+AR(distinct.size)+" شوكة مختلفة. الناقص: "+AR(need)+(need===1?" شوكة مختلفة جديدة.":" شوك مختلفة جديدة."),"The extraction of this wire unlocks when you record the resonant lengths of at least four different forks at the stage 1 mass ("+L1+" kg), because the slope of the f against 1/L line needs points at spread frequencies. So far you have recorded "+s1.length+" rows at "+distinct.size+" different forks. Still missing: "+need+(need===1?" new different fork.":" new different forks."))}</p>`;
    pG.innerHTML=out;return;
  }
  let sxy=0,sxx=0;
  s1.forEach(r=>{const x=1000/r.L;sxy+=x*r.fork;sxx+=x*x;});
  const slope=sxy/sxx,T1=L1*LAB_SONO.G;
  const muE=T1/(4*slope*slope),muTrue=sonoMu(b),errMu=Math.abs(muE-muTrue)/muTrue*100;
  const wire=LAB_SONO.WIRES[b.wi];
  /* redraw the plot with its fit line now that the extraction is open */
  const pts=s1.map(r=>({x:1000/r.L,y:r.fork})).sort((a,z)=>a.x-z.x);
  out=`<h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`+labPlot12(pts,{prefix:"snG",aria:T("رسم التردد f مقابل مقلوب الطول 1/L من صفوفك، مع خط الميل المار بالأصل","Graph of the frequency f against the reciprocal of the length 1/L from your rows, with the slope line through the origin"),xTitle:T("مقلوب الطول 1/L (m⁻¹)","Reciprocal of the length 1/L (m⁻¹)"),yTitle:T("التردد f (Hz)","Frequency f (Hz)"),xMin:0,yMin:0,xMax:5,yMax:560,fit:{slope:slope,inter:0},xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
  out+=`<p class="lab-eq" dir="ltr">f = ${slope.toFixed(2)} · (1/L)</p><div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة الميل من أرقامك: مجموع (1/L × f) على صفوفك","Slope step from your numbers: the sum of (1/L × f) over your rows")}</span><b dir="ltr">${sxy.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("ومجموع (1/L × 1/L) على صفوفك","And the sum of (1/L × 1/L) over your rows")}</span><b dir="ltr">${sxx.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("الميل = المجموع الأول ÷ المجموع الثاني، وهو (1/2)√(T/μ)","Slope = the first sum divided by the second sum, and it is (1/2)sqrt(T/mu)")}</span><b dir="ltr">${sxy.toFixed(2)} / ${sxx.toFixed(3)} = ${slope.toFixed(2)} Hz·m</b></div>
     <div class="lab-xrow"><span>${T("شدّ المرحلة الأولى من الكتلة المعلقة: T = الكتلة × 9.81","Stage 1 tension from the hanging mass: T = mass × 9.81")}</span><b dir="ltr">${L1} × 9.81 = ${T1.toFixed(2)} N</b></div>
     <div class="lab-xrow"><span>${T("الكثافة الخطية من الميل: μ = T / (4 × الميل²)","Linear density from the slope: mu = T / (4 × slope²)")}</span><b dir="ltr">${T1.toFixed(2)} / ${(4*slope*slope).toFixed(1)} = ${(muE*1000).toFixed(3)} g/m</b></div>
     <div class="lab-xrow"><span>${T("سلك هذه العينة الحقيقي (يُكشف الآن): فولاذ قطره ","The true wire of this sample (revealed now): steel of diameter ")}${wire.d} mm</span><b dir="ltr">μ = ${(muTrue*1000).toFixed(3)} g/m</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في μ","Your percentage error in mu")}</span><b dir="ltr">${errMu.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${errMu<=3.5?T("حكم الاستخراج: كثافتك الخطية المستخرجة تطابق قيمة السلك الحقيقية ضمن حد الدقة المطلوب (3.5٪)، وصفوف شوكك المختلفة متسقة على خط واحد يمر بالأصل.","Extraction verdict: your extracted linear density matches the true value of the wire within the required accuracy bound (3.5%), and your rows for the different forks are consistent on one line through the origin."):T("حكم الاستخراج: كثافتك الخطية المستخرجة أبعد من حد الدقة المطلوب (3.5٪) عن قيمة السلك الحقيقية: راجع صفوفك، فالصف الشاذ عن الخط هو غالبًا رنين سُجّل قبل بلوغ قمة السعة الحقيقية عند خطوة المسطرة.","Extraction verdict: your extracted linear density is farther than the required accuracy bound (3.5%) from the true value of the wire: review your rows, for the row off the line is most likely a resonance recorded before the true amplitude peak was reached at the ruler step.")}</p>`;
  if(!checks.length){
    out+=`<p class="small" style="margin:10px 0 0">${T("بقيت المرحلة الثانية قبل الإنهاء: غيّر الكتلة المعلقة إلى قيمة مختلفة عن "+L1+" kg، واختر شوكة سجّلتها في المرحلة الأولى لهذا السلك، واصطد رنينها من جديد وسجّله، فيُحفظ صف فحص يقارن طولك الجديد بالطول الذي يتنبأ به قانون الشدّ L2 = L1 × √(T2/T1).","Stage 2 remains before finishing: change the hanging mass to a value different from "+L1+" kg, choose a fork you recorded in stage 1 for this wire, hunt its resonance again and record it, and a check row is stored comparing your new length with the length predicted by the tension law L2 = L1 x sqrt(T2/T1).")}</p>`;
    pG.innerHTML=out;return;
  }
  const best=checks.reduce((m,r)=>snCheckErr(r)<snCheckErr(m)?r:m,checks[0]);
  const errBest=snCheckErr(best);
  out+=`<div class="lab-extract" style="margin-top:10px">
     <div class="lab-xrow"><span>${T("فحص قانون الشدّ: شوكة ","Tension law check: fork ")}${best.fork} Hz</span><b dir="ltr">${best.baseLoad} kg → ${best.load} kg</b></div>
     <div class="lab-xrow"><span>${T("الطول المتنبأ به: L1 × √(الكتلة الجديدة/الأساسية)","Predicted length: L1 x sqrt(new mass/base mass)")}</span><b dir="ltr">${(best.baseL/10).toFixed(1)} × ${Math.sqrt(best.load/best.baseLoad).toFixed(3)} = ${(snCheckPred(best)/10).toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("طولك المقاس عند الكتلة الجديدة","Your measured length at the new mass")}</span><b dir="ltr">${(best.L/10).toFixed(1)} cm</b></div>
     <div class="lab-xrow"><span>${T("اختلاف الفحص","Check difference")}</span><b dir="ltr">${errBest.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${errBest<=3.5?T("حكم الفحص: طولك الجديد يطابق تنبؤ قانون الشدّ ضمن حد الدقة (3.5٪)، فالتردد يتناسب فعلًا مع الجذر التربيعي للشدّ عند ثبات الطول والوتر.","Check verdict: your new length matches the prediction of the tension law within the accuracy bound (3.5%), so the frequency is indeed proportional to the square root of the tension at fixed length and wire."):T("حكم الفحص: طولك الجديد أبعد من حد الدقة (3.5٪) عن تنبؤ قانون الشدّ: أعد صيد رنين هذه الشوكة عند الكتلة الجديدة حتى قمة السعة الحقيقية وسجّل من جديد.","Check verdict: your new length is farther than the accuracy bound (3.5%) from the prediction of the tension law: hunt this fork's resonance again at the new mass to the true amplitude peak and record anew.")}</p>`;
  const errScore=Math.max(errMu,errBest);
  const score=Math.max(0,Math.min(100,Math.round(100-10*errScore)));
  out+=`<button class="btn primary block" id="snFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#snFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "اصطدت بيدك أطوال رنين "+AR(distinct.size)+" شوك رنانة مختلفة على سلك "+AR(wire.d)+" mm عند كتلة معلقة ثابتة "+AR(L1)+" kg: ضربت كل شوكة، وسحبت الجسر المتحرك على المسطرة حتى قمة سعة الاهتزاز وقفز الراكب الورقي، وقرأت الطول المهتز بدقة 1 مم عند كل صيد. ومن رسمك f مقابل 1/L جاء ميل خطك المار بالأصل بخطوته الصريحة من أرقامك "+AR(slope.toFixed(2))+" Hz·m، فاستخرجت الكثافة الخطية للوتر μ تساوي "+AR((muE*1000).toFixed(3))+" g/m، مقابل القيمة الحقيقية لسلك الجلسة (فولاذ قطره "+wire.d+" mm) وهي "+AR((muTrue*1000).toFixed(3))+" g/m بنسبة خطأ "+AR(errMu.toFixed(2))+"٪. ثم تحققت من قانون الشدّ بشوكة "+AR(best.fork)+" Hz عند كتلة "+AR(best.load)+" kg: طولك المقاس "+AR((best.L/10).toFixed(1))+" cm مقابل المتنبأ به "+AR((snCheckPred(best)/10).toFixed(2))+" cm بنسبة اختلاف "+AR(errBest.toFixed(2))+"٪. الدرس: تردد الوتر المشدود يصنعه الطول والشدّ والكثافة معًا بعلاقة واحدة، وصيد الرنين باليد عند خطوة المسطرة يحوّل الشوك المعلومة إلى مسطرة لقياس كثافة سلك لا يمكن وزنه مباشرة بسهولة.",
      "You hunted by hand the resonant lengths of "+distinct.size+" different tuning forks on the "+wire.d+" mm wire at a fixed hanging mass of "+L1+" kg: you struck each fork, dragged the movable bridge along the ruler to the peak of the vibration amplitude where the paper rider jumped, and read the vibrating length to 1 mm at each hunt. From your plot of f against 1/L, the slope of your line through the origin came out, by its explicit step from your own numbers, as "+slope.toFixed(2)+" Hz·m, and you extracted the linear density of the wire as mu = "+(muE*1000).toFixed(3)+" g/m, against the true value for the session wire (steel of diameter "+wire.d+" mm) of "+(muTrue*1000).toFixed(3)+" g/m, a percentage error of "+errMu.toFixed(2)+"%. Then you verified the tension law with the "+best.fork+" Hz fork at a mass of "+best.load+" kg: your measured length of "+(best.L/10).toFixed(1)+" cm against the predicted "+(snCheckPred(best)/10).toFixed(2)+" cm, a difference of "+errBest.toFixed(2)+"%. The lesson: the frequency of a stretched wire is made by length, tension and density together in one relation, and hunting resonance by hand at the ruler step turns known forks into a ruler for measuring the density of a wire that cannot easily be weighed directly.");
    completeExp(session.exp,score,explain);
  };
}


/* ---------- Batch 24 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 63: THE SONOMETER. Six tuning forks, four
     stamped hanging masses, three calibrated steel wires
     drawn per session. The fork must be struck and sounds
     with a decaying envelope; resonance is hunted by
     sliding the movable bridge on the 1 mm ruler grid and
     recorded only at a true local maximum of the exact
     resonance response while the fork sounds. Stage 1
     extracts mu from the slope of f against 1/L over at
     least four forks at one fixed load; stage 2 checks the
     tension law at a second load. */
  63:{
    n:63,kind:"bench",
    formula:"f = \\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}}",
    init(session){
      session.bench={wi:ri(0,LAB_SONO.WIRES.length-1),fork:256,load:3,L:450,struckAt:0,riderOff:false,tblOpen:false,sel:"bridge",amp:0,phase:0};
    },
    instructions:{
      ar:{
        aim:"قياس الكثافة الخطية لوتر سونوميتر بصيد رنينه مع شوك رنانة معلومة التردد بيدك: إيجاد الطول الرنان لست تركيبات مختلفة على الأقل عند شدّ ثابت، واستخراج μ من ميل خط f مقابل 1/L، ثم التحقق من قانون الشدّ بتغيير الكتلة المعلقة.",
        idea:"وتر مشدود بين جسرين ترددُه الطبيعي الأساسي f = (1/2L)√(T/μ): ينقص بطول الوتر ويزيد بجذر شدّه ويقل بجذر كثافته الخطية. والشوكة الرنانة المضروبة فوق الوتر قائد ضعيف لكنه عنيد: لا يستطيع إجبار الوتر على سعة كبيرة إلا حين يساوي تردده الترددَ الطبيعي للوتر عند طوله الحالي، وعند هذا التطابق وحده يحدث الرنين، فتبلغ السعة أقصاها ويقفز الراكب الورقي الموضوع على بطن الموجة. فبسحب الجسر المتحرك تتغير L ومعها التردد الطبيعي، حتى تصطاد التطابق. وعلى هذه المنصة تُحسب السعة عند كل موضع للجسر من استجابة الرنين الحقيقية بين الترددين، فالقمة التي تصطادها حقيقية لا مرسومة، وتُقرأ L على المسطرة بدقة 1 مم.",
        steps:[
          "اختر سلك عينة من شرائح الأسلاك: ثلاث عينات فولاذية بأقطار 0.22 و0.24 و0.26 mm، ولكل سلك جدوله ورسمه واستخراجه المحفوظة المستقلة، فبدّل بينها متى شئت من غير أن يضيع أي صف، وإكمال سلك واحد يكفي لإنهاء التجربة. ثم اختر شوكة رنانة من شرائح الشوك، واضربها بزر الضرب أو بلمس الشوكة نفسها في المشهد: تسمع نغمتها وترى اهتزازها وقوسي صوتها، ويخفت صوتها خلال ثوان حتى الصمت. لا يُصطاد رنين ولا يُقبل تسجيل إلا والشوكة تطنّ، فأعد ضربها كلما خفتت.",
          "اختر الكتلة المعلقة من شرائح الكتل: قيمتها مطبوعة عليها في المشهد، والشدّ T يساوي وزنها (الكتلة × 9.81 N). أول صف تسجّله على سلك يثبّت كتلة المرحلة الأولى لكل صفوف هذا السلك، فاختر كتلتك من البداية والتزم بها حتى تكتمل أربع شوك على السلك نفسه.",
          "راقب الراكب الورقي على منتصف الوتر: إن كان ساقطًا على الصندوق بعد قفزة سابقة، أعد وضعه بلمسه في المشهد. قفزته عن الوتر علامة بصرية على بلوغك قمة الرنين.",
          "اصطد القمة بيدك: اسحب الجسر المتحرك بأصبعك على المسطرة مقتربًا، ثم دقّق بوسادات خطوات الجسر المرسومة أسفل المشهد (±1 و±10 مم، وكل لمسة وسادة عند الضغط عليها مباشرة). راقب نسبة سعة الاهتزاز في نافذة القراءة: تكبر كلما اقتربت من الرنين، وتقف، ثم تنقص بعد تجاوزه. القمة هي الموضع الذي تنقص عنده السعة في الاتجاهين معًا عند خطوة 1 مم، واقرأ الطول L من نافذة الطول الواقف في لوحة المشهد ومن موضع الجسر على المسطرة.",
          "عند القمة والشوكة ما تزال تطنّ اضغط زر التسجيل: يحفظ الصف تردد الشوكة وكتلة الشدّ والطول المقاس وسلك العينة. المنصة لا تقبل التسجيل إلا عند قمة حقيقية عند خطوة المسطرة والشوكة تطنّ.",
          "كرر الصيد والتسجيل لأربع شوك مختلفة على الأقل عند الكتلة نفسها حتى يكتمل جدول المرحلة الأولى لهذا السلك، ولاحظ أن حاصل f × L شبه ثابت في صفوفك لأنه نصف سرعة الموجة في الوتر. جدولك خلف زر «جدول القراءات» داخل مساحة العمل.",
          "انزل إلى قسم «الرسم والاستخراج» أسفل مساحة العمل واقرأ ميل خطك بخطواته الصريحة من أرقامك واستخراج μ منه ومقارنته بسلك العينة الحقيقي. ثم نفّذ المرحلة الثانية: غيّر الكتلة المعلقة إلى قيمة مختلفة، واختر شوكة سجّلتها في المرحلة الأولى على السلك نفسه، واصطد رنينها من جديد وسجّله، فيُحفظ صف فحص قانون الشدّ بمقارنته الصغيرة، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من صفوف المرحلة الأولى للسلك الحالي تحسب المنصة لكل صف مقلوب الطول 1/L، وترسم f مقابل 1/L فتظهر نقاطك على خط يمر بالأصل. ويُحسب الميل أمامك بخطوته الصريحة: الميل يساوي مجموع (1/L × f) مقسومًا على مجموع (1/L × 1/L) من صفوفك أنت، وهذا الميل هو (1/2)√(T/μ). وبما أن الشدّ T معروف من كتلتك المعلقة، تخرج الكثافة الخطية μ = T / (4 × الميل²) وتُعرض بأرقامك، ثم يُكشف سلك العينة الحقيقي وقطره وكثافته وتُعرض نسبة خطئك أمامها. وصف فحص المرحلة الثانية يعرض مقارنته الخاصة: الطول المتنبأ به L2 = L1 × √(الكتلة الجديدة / الأساسية) مقابل طولك المقاس ونسبة اختلافهما. ولكل سلك من الأسلاك الثلاثة جدوله ورسمه واستخراجه المستقلة المحفوظة، وإكمال سلك واحد بمرحلتيه يكفي لإنهاء التجربة.",
        watch:"أخطاء شائعة: محاولة التسجيل بعد خفوت الشوكة إلى الصمت، فالوتر حينها غير مقاد والمنصة ترفض التسجيل حتى تضربها من جديد. والتسجيل عند أول موضع تبدو فيه السعة كبيرة من غير تجربة الخطوة المجاورة في الاتجاهين: الرنين هو الموضع الذي تنقص عنده السعة في الاتجاهين معًا عند خطوة 1 مم. وتغيير الكتلة المعلقة في وسط المرحلة الأولى: الصف عند كتلة مختلفة لا يكمل جدول المرحلة الأولى بل يتحول إلى صف فحص إن كانت شوكته مسجّلة، فيضيع عدّ شوك المرحلة. وقراءة الطول من حافة المنصة أو من الجسر الثابت: الطول المهتز هو المسافة بين الجسرين وتُقرأ عند موضع الجسر المتحرك على المسطرة وفي نافذة الطول الواقف. والظن أن قفزة الراكب وحدها تكفي للتسجيل من أي موضع قريب: التسجيل يشترط قمة السعة نفسها عند خطوة المسطرة."
      },
      en:{
        aim:"To measure the linear density of a sonometer wire by hunting its resonance with tuning forks of known frequency by hand: finding the resonant length of at least four different forks at a fixed tension, extracting mu from the slope of the f against 1/L line, and then verifying the tension law by changing the hanging mass.",
        idea:"A wire stretched between two bridges has a fundamental natural frequency f = (1/2L) sqrt(T/mu): it falls with the length of the wire, rises with the square root of its tension, and falls with the square root of its linear density. A struck tuning fork held over the wire is a weak but stubborn driver: it cannot force the wire to a large amplitude unless its frequency equals the natural frequency of the wire at its current length, and at that match alone resonance occurs, the amplitude reaches its maximum, and the paper rider resting on the antinode of the wave is thrown off. By dragging the movable bridge you change L, and with it the natural frequency, until you hunt down the match. On this bench the amplitude at every bridge position is computed from the true resonance response between the two frequencies, so the peak you hunt is real, not drawn, and L is read on the ruler to 1 mm.",
        steps:[
          "Choose a wire sample from the wire chips: three steel samples of diameter 0.22, 0.24 and 0.26 mm, and each wire keeps its own preserved table, graph and extraction, so switch between them whenever you like without losing a row, and completing one wire is enough to finish the experiment. Then choose a tuning fork from the fork chips and strike it with the strike button or by touching the fork itself in the scene: you hear its note and see its vibration and sound arcs, and its sound fades within seconds to silence. No resonance can be hunted and no recording is accepted except while the fork sounds, so strike it again whenever it fades.",
          "Choose the hanging mass from the mass chips: its value is stamped on it in the scene, and the tension T equals its weight (mass × 9.81 N). The first row you record on a wire fixes the stage 1 mass for all that wire's rows, so choose your mass from the start and keep it until four forks are complete on the same wire.",
          "Watch the paper rider on the middle of the wire: if it has fallen onto the board after an earlier jump, place it back by touching it in the scene. Its jump off the wire is a visual sign that you have reached the resonance peak.",
          "Hunt the peak by hand: drag the movable bridge with your finger along the ruler to approach, then fine-tune with the bridge step pads drawn at the foot of the scene (±1 and ±10 mm, and every pad tap acts at pointerdown itself). Watch the amplitude percentage in the readout: it grows as you approach resonance, stops, then falls after you pass it. The peak is the position where the amplitude falls in both directions at the 1 mm step, and read the length L from the standing length window in the scene deck and from the bridge position on the ruler.",
          "At the peak, while the fork still sounds, press the record button: the row stores the fork frequency, the tension mass, the measured length and the wire sample. The bench accepts a recording only at a true peak at the ruler step while the fork sounds.",
          "Repeat the hunt and recording for at least four different forks at the same mass until the stage 1 table of this wire is complete, and note that the product f × L is nearly constant across your rows, because it is half the wave speed on the wire. Your table sits behind the Readings table button inside the workspace.",
          "Go down to the graph and extraction section below the workspace and read the slope of your line with its explicit steps from your numbers, the extraction of mu from it, and its comparison with the true wire of the sample. Then carry out stage 2: change the hanging mass to a different value, choose a fork you recorded in stage 1 on the same wire, hunt its resonance again and record it, and a tension law check row is stored with its own small comparison; then press the finish button."
        ],
        extract:"From the stage 1 rows of the current wire the bench computes the reciprocal of the length 1/L for each row and plots f against 1/L, so your points appear on a line through the origin. The slope is computed in front of you with its explicit step: the slope equals the sum of (1/L × f) divided by the sum of (1/L × 1/L), from your own rows, and this slope is (1/2) sqrt(T/mu). Since the tension T is known from your hanging mass, the linear density comes out as mu = T / (4 × slope²), shown with your numbers; then the true wire of the sample, its diameter and its density are revealed and your percentage error against it is shown. The stage 2 check row shows its own comparison: the predicted length L2 = L1 × sqrt(new mass / base mass) against your measured length and their percentage difference. Each of the three wires keeps its own preserved table, graph and extraction, and completing one wire with both its stages is enough to finish the experiment.",
        watch:"Common mistakes: trying to record after the fork has faded to silence, for the wire is then undriven and the bench refuses the recording until you strike it again. Recording at the first position where the amplitude looks large without trying the neighbouring step in both directions: resonance is the position where the amplitude falls in both directions at the 1 mm step. Changing the hanging mass in the middle of stage 1: a row at a different mass does not complete the stage 1 table but becomes a check row if its fork is recorded, and the stage 1 fork count is lost. Reading the length from the edge of the bench or from the fixed bridge: the vibrating length is the distance between the two bridges, read at the position of the movable bridge on the ruler and in the standing length window. And thinking that the rider's jump alone is enough to record from any nearby position: recording requires the amplitude peak itself at the ruler step."
      }
    }
  }


});

/* Register the batch 24 builder with the existing bench engine. */
LAB_BENCH_BUILDERS[63]=buildSonoBench;
