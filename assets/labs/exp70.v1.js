"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 70 (Hooke's law: the
   spring constant k of each spring of a pair extracted from the
   reciprocal of the slope of the learner's own extension against
   force line, every row stamped from the pointer position standing
   settled on the drawn millimetre ruler, read through its
   magnifier, masses hung and lifted by tapping the tray and the
   hanger in the scene, and the series constant of the coupled
   pair measured the same way and checked against the prediction
   1/k = 1/k1 + 1/k2 built from the learner's own two extracted
   constants). This file is the bench code that used to live
   inline in index.html, MOVED here unchanged (same constants,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 70; it is cached by the
   browser after that first load. The single deliberate difference
   from the inline original is text composition only: the bench
   state line is composed as the batch standard three short lines
   (Step / Recorded / Next), every value still read from the same
   bench state and the same session rows.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[70] = buildHk2Bench) and publishes
   window.ORB_LAB_70 = { meta: { id: 70, engine: "1.0" }, mount,
   paintData, extract, fitSet, complete, HK2 }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 21,
   22, 23, 65 and 66 splits: the LAB_DEFS[70] descriptor in the
   Mechanics Round EC3 block, with its init and instructions
   (platform registry data; its init calls this module's
   hk2MakePairs and runs only through startBenchLab, which the
   loader wraps, so this module's functions exist by the time
   the bench is built), the theory, quiz and numeric content for
   experiment 70, and the fs70 workspace shell, the accordion
   prep contract and prediction, free play, sound and the Orbi
   guidance blocks, which read this module's functions at run
   time behind their existing typeof guards, exactly as the
   fs66 shell reads its module's functions. Shared pieces that
   stay in the monolith: the shipped spring engine LAB_HK with
   hkK, hkP0, hkXTrue, hkDispX, hkSettled, hkLoads, hkCfgName,
   hkSceneSVG and hkZoomSVG (the physics and the scene every
   Exp 70 surface reads, defined beside the other shipped
   engines); labPlot12, the shared bench plotting helper called
   directly by other experiments' benches as well as by this
   bench's graph pane, so it remains a monolith global and this
   module's paint path reads it at run time; and the shared
   bench plumbing the builder calls at run time (feedbackBox,
   typesetInlineTex, renderLabInstructions, completeExp, T, AR,
   LANG, LAB_SESSION, ri and the LAB_BENCH_BUILDERS registry).
   No Hooke helper (HK2, hk2MakePair, hk2MakePairs, hk2View,
   hk2RowsOf, hk2SetDone, hk2RequiredCfg, hk2FitSet, hk2Extract,
   hk2Complete, buildHk2Bench, paintHk2Data) is called directly
   by any other experiment's bench (grep-proven across
   index.html and labs/*.js before the move: the only outside
   mentions are historical registration-prose comments, which
   call nothing); the only cross references are the fs70 shell
   blocks in index.html reading window.ORB_LAB_70 at run time,
   exactly as designed.
   ===================================================================== */

const HK2={W:360,H:352};
function hk2MakePair(k1,k2){
  const P={k1:k1,k2:k2,p01:150+ri(0,25)+ri(0,9)*0.1,cfg:"s1",load:0,anim:null};
  P.p02=P.p01-22+ri(0,9)*0.1;
  P.p0s=P.p01+40+ri(0,9)*0.1;
  return P;
}
function hk2MakePairs(){
  const a=LAB_HK.K1S.slice(),c=LAB_HK.K2S.slice();
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t;}
  for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=c[i];c[i]=c[j];c[j]=t;}
  return [0,1,2].map(i=>hk2MakePair(a[i],c[i]));
}
function hk2View(p){return {k1:p.k1,k2:p.k2,p01:p.p01,p02:p.p02,p0s:p.p0s,cfg:p.cfg,load:p.load,anim:p.anim};}
function hk2RowsOf(session,pi,cfg){return session.rows.filter(r=>r.pair===pi&&r.cfg===cfg);}
function hk2SetDone(session,pi,cfg){const rows=hk2RowsOf(session,pi,cfg);return hkLoads(cfg).every(m=>rows.some(r=>r.m===m));}
function hk2RequiredCfg(session,pi){
  if(!hk2SetDone(session,pi,"s1"))return "s1";
  if(!hk2SetDone(session,pi,"s2"))return "s2";
  if(!hk2SetDone(session,pi,"ser"))return "ser";
  return null;
}
function hk2FitSet(session,pi,cfg){
  const rows=hk2RowsOf(session,pi,cfg);
  const zero=rows.find(r=>r.m===0)||null;
  const pts=rows.filter(r=>r.m>0).map(r=>({m:r.m,F:r.m/1000*LAB_HK.G,pos:r.pos,x:zero?r.pos-zero.pos:null}));
  let fit=null;
  if(zero&&pts.length&&pts.every(p=>p.x!=null)){
    let num=0,den=0;
    pts.forEach(p=>{num+=p.F*p.x;den+=p.F*p.F;});
    if(den>0&&num!==0)fit={slope:num/den,k:1000/(num/den)};
  }
  const complete=hk2SetDone(session,pi,cfg);
  const bad=!!(complete&&(!fit||!(fit.slope>0)||pts.some(p=>!(p.x>0))));
  return {rows:rows,zero:zero,pts:pts,fit:fit,complete:complete,bad:bad};
}
function hk2Extract(session,pi){
  const p=session.bench.pairs[pi];
  const f1=hk2FitSet(session,pi,"s1"),f2=hk2FitSet(session,pi,"s2"),fS=hk2FitSet(session,pi,"ser");
  const ex={f1:f1,f2:f2,fS:fS};
  if(f1.complete&&!f1.bad&&f1.fit){ex.k1=f1.fit.k;ex.err1=Math.abs(ex.k1-p.k1)/p.k1*100;}
  if(f2.complete&&!f2.bad&&f2.fit){ex.k2=f2.fit.k;ex.err2=Math.abs(ex.k2-p.k2)/p.k2*100;}
  if(fS.complete&&!fS.bad&&fS.fit){ex.ks=fS.fit.k;ex.ksTrue=p.k1*p.k2/(p.k1+p.k2);ex.errStrue=Math.abs(ex.ks-ex.ksTrue)/ex.ksTrue*100;}
  if(ex.k1!=null&&ex.k2!=null&&ex.ks!=null){
    ex.ksPred=1/(1/ex.k1+1/ex.k2);
    ex.devS=Math.abs(ex.ks-ex.ksPred)/ex.ksPred*100;
  }
  return ex;
}
function hk2Complete(session,pi){
  const ex=hk2Extract(session,pi);
  return !!(ex.k1!=null&&ex.k2!=null&&ex.ks!=null&&ex.devS!=null);
}

/* ---------- Exp 70 EC3 bench builder ---------- */
function buildHk2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!b.pairs||!b.pairs.length){b.pairs=hk2MakePairs();session.rows=session.rows.filter(r=>typeof r.pair==="number");}
  if(b.cur==null)b.cur=0;
  if(b.gPair==null)b.gPair=0;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="tray";
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("زوج الزنبركات (ثلاثة أزواج بثوابت مخفية مختلفة):","Spring pair (three pairs of different hidden constants):")}</p>
   <div class="lab-matrow" id="hk2Pairs"></div>
   <div class="lab-matrow" id="hk2Cfgs" style="align-items:center"></div>
   <div class="lab-scene" id="hk2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تجربة الزنبرك: المس صينية الكتل لتعليق كتلة 100 g، والمس العلّاقة لرفع الكتلة العليا، والمس الزنبرك الثاني على المنصة لتبديل التشكيلة، والأسهم تنقّل الاختيار بين التحكمات وEnter يفعّل المختار","The spring workspace: tap the mass tray to hang a 100 g mass, tap the hanger to lift the top mass off, tap the second spring on the bench to switch the configuration, and the arrow keys move the selection between the controls, with Enter activating the selected one")}"></div>
   <div style="display:flex;gap:10px;align-items:flex-start;margin-top:6px">
     <div id="hk2Zoom" dir="ltr" style="width:150px;flex:none"></div>
     <p class="small" id="hk2State" style="margin:2px 0 0"></p>
   </div>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn ghost" id="hk2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="hk2RecBtn" style="flex:1;min-height:52px;min-width:150px"></button>
     <span class="lab-chip" id="hk2Stat"></span>
   </div>
   <p class="small lab-hint" id="hk2Hint"></p>
   <div id="hk2TblPanel" style="display:none"></div>
   <div id="hk2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#hk2Hint");
  const pair=()=>b.pairs[b.cur];
  const view=()=>hk2View(pair());
  const markSel=()=>{
    const sc=q("#hk2Scene");if(!sc)return;
    const map={tray:"hkTrayG",hanger:"hkHangG",spr2:"hkSpr2G"};
    Object.keys(map).forEach(k=>{
      const g=sc.querySelector("#"+map[k]);if(!g)return;
      const hit=g.querySelector('[opacity="0"]');if(!hit)return;
      if(k===b.sel){hit.setAttribute("opacity","1");hit.setAttribute("fill","var(--teal)");hit.setAttribute("fill-opacity","0.07");hit.setAttribute("stroke","var(--teal)");hit.setAttribute("stroke-width","2");hit.setAttribute("stroke-dasharray","6 4");}
      else{hit.setAttribute("opacity","0");hit.removeAttribute("fill-opacity");hit.removeAttribute("stroke");hit.removeAttribute("stroke-dasharray");}
    });
  };
  let sceneKey="";
  const paintScene=()=>{
    const p=pair(),v=view();
    const key=[b.cur,p.cfg,Math.round(hkDispX(v)*4),p.load,hkSettled(v)?1:0,b.sel].join("|");
    if(key!==sceneKey){
      sceneKey=key;
      const sc=q("#hk2Scene");if(sc){sc.innerHTML=hkSceneSVG(v);markSel();}
      const zm=q("#hk2Zoom");if(zm)zm.innerHTML=hkZoomSVG(v);
    }
  };
  const paintChips=()=>{
    const w=q("#hk2Pairs");if(!w)return;
    w.innerHTML=b.pairs.map((p,i)=>`<button type="button" class="lab-chip${i===b.cur?" on":""}${hk2Complete(session,i)?" done":""}" data-pr="${i}">Pair ${i+1}</button>`).join("");
    w.querySelectorAll("button[data-pr]").forEach(x=>{x.onclick=()=>{if(session.finished)return;const nw=+x.dataset.pr;if(nw===b.cur)return;b.cur=nw;b.gPair=b.cur;sceneKey="";paint();};});
    const cf=q("#hk2Cfgs");if(!cf)return;
    cf.innerHTML=`<span class="small" style="align-self:center">${T("التشكيلة على الحامل:","Configuration on the stand:")}</span>`+["s1","s2","ser"].map(c=>{
      const dis=session.finished||(c==="s2"&&!hk2SetDone(session,b.cur,"s1"))||(c==="ser"&&!hk2SetDone(session,b.cur,"s2"));
      return `<button type="button" class="lab-chip${pair().cfg===c?" on":""}" data-cfg="${c}" ${dis?"disabled":""}>${hkCfgName(c)}${hk2SetDone(session,b.cur,c)?" ✓":""}</button>`;
    }).join("");
    cf.querySelectorAll("button[data-cfg]").forEach(ch=>ch.onclick=()=>setCfg(ch.dataset.cfg));
  };
  const paint=()=>{
    paintChips();
    const p=pair(),v=view();
    const req=hk2RequiredCfg(session,b.cur);
    const rows=hk2RowsOf(session,b.cur,p.cfg);
    const settled=hkSettled(v);
    const zero=rows.find(r=>r.m===0);
    const already=rows.some(r=>r.m===p.load);
    const st=q("#hk2State");
    if(st){
      /* Lab System V2 stage card: exactly three short lines
         (Step / Recorded / Next), every value read from the
         same bench state and the same session rows the long
         single-paragraph state text used to read. */
      const stepLine=session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
        :req&&p.cfg!==req?T("التشكيلة المطلوبة الآن لهذا الزوج: ","The configuration required now for this pair: ")+hkCfgName(req)
        :!settled?T("المؤشر يهتز حول موضعه بعد تغيّر الحمل، فلا قراءة أثناء الاهتزاز.","The pointer is oscillating about its position after the load changed, so no reading during the oscillation.")
        :p.load>0&&!zero?T("لم تسجّل قراءة صفر هذه التشكيلة بعد.","You have not recorded the zero reading of this configuration yet.")
        :already?T("حمل ","The load of ")+p.load+T(" g مسجّل في هذه التشكيلة من قبل."," g is already recorded in this configuration.")
        :p.load===0?T("العلّاقة فارغة والمؤشر مستقر عند موضع صفر هذه التشكيلة.","The hanger is empty and the pointer is settled at the zero position of this configuration.")
        :T("الحمل الحالي ","The current load is ")+p.load+T(" g وقوته "," g and its force is ")+(p.load/1000*LAB_HK.G).toFixed(3)+T(" N والمؤشر مستقر."," N and the pointer is settled.");
      const recLine=T("سُجّل: ","Recorded: ")+hkCfgName(p.cfg)+T("، "," ")+rows.length+T(" من "," of ")+hkLoads(p.cfg).length+T(" صفوف · أزواج مكتملة "," rows · completed pairs ")+b.pairs.filter((pp,i)=>hk2Complete(session,i)).length+T(" من 3"," of 3");
      const nextLine=session.finished?T("راجع جدولك ورسمك واستخراجك من لوحتي الجدول والرسم.","Review your table, graph and extraction from the Table and Graph panels.")
        :req&&p.cfg!==req?T("بدّل إلى التشكيلة المطلوبة من الرقائق بالأعلى أو بلمس الزنبرك الثاني في المشهد.","Switch to the required configuration from the chips above or by tapping the second spring in the scene.")
        :!settled?T("انتظر حتى يقف المؤشر تمامًا، ثم اقرأ موضعه من التكبير واختمه.","Wait until the pointer stops completely, then read its position from the magnifier and stamp it.")
        :p.load>0&&!zero?T("ارفع الكتل كلها بلمس العلّاقة واختم قراءة الصفر أولًا.","Lift all the masses off by tapping the hanger and stamp the zero reading first.")
        :already?T("غيّر الحمل بلمس الصينية أو العلّاقة، أو احذف الصف من الجدول لإعادة قياسه.","Change the load by tapping the tray or the hanger, or delete the row from the table to remeasure it.")
        :T("اقرأ الموضع من التكبير إلى أقرب ملليمتر واختمه من زر التسجيل.","Read the position from the magnifier to the nearest millimetre and stamp it from the record button.");
      st.textContent=T("الخطوة: ","Step: ")+stepLine+"\n"+recLine+"\n"+T("التالي: ","Next: ")+nextLine;
    }
    const rc=q("#hk2RecBtn");
    if(rc)rc.textContent=
      session.finished?T("انتهت التجربة","The experiment is finished")
      :req&&p.cfg!==req?T("بدّل إلى التشكيلة المطلوبة أولًا: ","Switch to the required configuration first: ")+hkCfgName(req)
      :!settled?T("انتظر استقرار المؤشر أولًا","Wait for the pointer to settle first")
      :p.load>0&&!zero?T("اختم قراءة الصفر لهذه التشكيلة أولًا","Stamp the zero reading for this configuration first")
      :already?T("هذا الحمل مسجّل: غيّر الحمل أولًا","This load is recorded: change the load first")
      :T("ختم صف الحمل ","Stamp the row for the load of ")+p.load+T(" g (موضع المؤشر كما يقف على المسطرة)"," g (the pointer position as it stands on the ruler)");
    const tb=q("#hk2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const sc2=q("#hk2Stat");
    if(sc2)sc2.textContent=T("أزواج مكتملة: ","Completed pairs: ")+b.pairs.filter((pp,i)=>hk2Complete(session,i)).length+T(" من 3 (واحد يكفي)"," of 3 (one is enough)");
    paintScene();
    paintHk2Data(session);
  };
  const paintAll=()=>{sceneKey="";paint();};
  session._hk2Paint=paintAll;
  session._orbMenuControls=function(){
    var cfgs=["s1","s2","ser"];
    return [
      {title:"Spring pair",options:b.pairs.map(function(pr,i){
        return {label:"Pair "+(i+1),on:b.cur===i,disabled:session.finished};}),
       pick:function(i){var x=stage.querySelector('button[data-pr="'+i+'"]');if(x)x.click();}},
      {title:"Configuration",options:cfgs.map(function(c){
        return {label:hkCfgName(c),on:pair().cfg===c,disabled:session.finished};}),
       pick:function(i){var x=stage.querySelector('button[data-cfg="'+cfgs[i]+'"]');if(x&&!x.disabled)x.click();}},
      {title:"Pointer and ruler",lines:["LC = 1 mm · 100 g masses"]}
    ];
  };
  const setCfg=(cfg)=>{
    if(session.finished)return;
    const p=pair();
    if(cfg==="s2"&&!hk2SetDone(session,b.cur,"s1")){hint.textContent=T("الزنبرك الثاني يُقاس بعد اكتمال مجموعة الزنبرك الأول كلها لهذا الزوج (الصفر وخمسة أحمال)، لأن تنبؤ التوالي سيُبنى على ثابتَيك معًا.","The second spring is measured after the whole set of the first spring is complete for this pair (the zero and five loads), because the series prediction will be built on your two constants together.");return;}
    if(cfg==="ser"&&!hk2SetDone(session,b.cur,"s2")){hint.textContent=T("التوالي يُقاس بعد اكتمال مجموعة الزنبرك الثاني لهذا الزوج، لأن التنبؤ الذي ستتحقق منه يحتاج ثابت الزنبرك الثاني المستخرج من ميله.","The series combination is measured after the set of the second spring is complete for this pair, because the prediction you will verify against needs the extracted constant of the second spring from its slope.");return;}
    if(cfg===p.cfg){hint.textContent=T("هذه هي التشكيلة القائمة على الحامل أصلًا.","This is already the configuration standing on the stand.");return;}
    p.cfg=cfg;p.load=0;p.anim=null;sceneKey="";
    hint.textContent=cfg==="s1"?T("الزنبرك الأول وحده على الحامل من جديد: أكمل مجموعته إن لم تكتمل، وابدأ دائمًا بقراءة صفره.","Spring 1 alone is on the stand again: complete its set if it is not complete, and always begin with its zero reading.")
      :cfg==="s2"?T("نقلت الزنبرك الثاني إلى الحامل وحده: له قراءة صفر خاصة به لأن طوله الطبيعي مختلف، فاختم صفره أولًا ثم كتله حتى 500 g واحدة فواحدة.","You moved the second spring to the stand alone: it has its own zero reading because its natural length differs, so stamp its zero first, then its masses up to 500 g one by one.")
      :T("قرنت الزنبرك الثاني تحت الزنبرك الأول على التوالي: الحمل نفسه يمر فيهما معًا والاستطالتان تتجمعان، فالتشكيلة ألين من الزنبركين كليهما. اختم صفر التوالي أولًا ثم كتله حتى 400 g.","You coupled the second spring below the first in series: the same load passes through both together and the two extensions add, so the combination is softer than either spring. Stamp the series zero first, then its masses up to 400 g.");
    paint();
  };
  session._hk2Cfg=setCfg;
  const setLoad=(m)=>{
    if(session.finished)return;
    const p=pair();
    const loads=hkLoads(p.cfg);
    m=Math.max(0,Math.min(loads[loads.length-1],m));
    if(m===p.load)return;
    const from=hkDispX(view());
    p.load=m;
    p.anim={from:from,to:hkXTrue(view(),p.cfg,m),t0:Date.now()};
    sceneKey="";
    hint.textContent=m===0?T("رفعت الكتل كلها بلمسك: المؤشر يهتز راجعًا نحو موضع الصفر، انتظر استقراره ثم اقرأ واختم إن لم يكن الصفر مسجّلًا.","You lifted all the masses off by your tap: the pointer is oscillating back towards the zero position; wait for it to settle, then read and stamp if the zero is not recorded yet.")
      :T("علّقت الحمل ","You hung the load of ")+m+T(" g بلمسك: تمدد الزنبرك والمؤشر يهتز حول موضعه الجديد. انتظر الاستقرار الكامل ثم اقرأ الموضع من التكبير إلى أقرب ملليمتر واختم الصف."," g by your tap: the spring stretched and the pointer is oscillating about its new position. Wait for complete settling, then read the position from the magnifier to the nearest millimetre and stamp the row.");
    paint();
  };
  session._hk2Load=setLoad;
  const spr2Tap=()=>{
    if(session.finished)return;
    const p=pair();
    b.sel="spr2";
    if(p.cfg==="s1"&&hk2SetDone(session,b.cur,"s1"))setCfg("s2");
    else if(p.cfg==="s2"&&hk2SetDone(session,b.cur,"s2"))setCfg("ser");
    else if(p.cfg==="s1")hint.textContent=T("الزنبرك الثاني ينتظر على المنصة: أكمل مجموعة الزنبرك الأول أولًا (الصفر وخمسة أحمال) ثم المسه لنقله إلى الحامل.","The second spring is waiting on the bench: complete the set of the first spring first (the zero and five loads), then tap it to move it to the stand.");
    else if(p.cfg==="s2")hint.textContent=T("أكمل مجموعة الزنبرك الثاني أولًا (الصفر وخمسة أحمال) ثم المس موضعه الفارغ على المنصة لقرنه تحت الأول على التوالي.","Complete the set of the second spring first (the zero and five loads), then tap its empty place on the bench to couple it below the first in series.");
    else hint.textContent=T("الزنبركان مقرونان على التوالي الآن على الحامل.","The two springs are coupled in series on the stand now.");
    paintScene();
  };
  session._hk2Spr2=spr2Tap;
  const record=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const p=pair(),v=view();
    const req=hk2RequiredCfg(session,b.cur);
    if(req&&p.cfg!==req){hint.textContent=T("التشكيلة المطلوبة الآن لهذا الزوج هي ","The configuration required now for this pair is ")+hkCfgName(req)+T(": بدّل إليها أولًا."," : switch to it first.");return;}
    if(!hkSettled(v)){hint.textContent=T("الختم مرفوض والمؤشر يهتز: الموضع أثناء الاهتزاز ليس موضع اتزان، فانتظر حتى يقف المؤشر تمامًا ثم اقرأ واختم.","Stamping is refused while the pointer oscillates: a position during the oscillation is not an equilibrium position, so wait until the pointer stops completely, then read and stamp.");return;}
    const rows=hk2RowsOf(session,b.cur,p.cfg);
    const zero=rows.find(r=>r.m===0);
    if(p.load>0&&!zero){hint.textContent=T("لا صف قبل قراءة الصفر: الاستطالة فرق بين قراءتين، وبلا صفر مسجّل لهذه التشكيلة لا معنى لأي صف. ارفع الكتل كلها بلمس العلّاقة واختم الصفر أولًا.","No row before the zero reading: the extension is a difference between two readings, and without a recorded zero for this configuration no row has meaning. Lift all the masses off by tapping the hanger and stamp the zero first.");return;}
    if(rows.some(r=>r.m===p.load)){hint.textContent=T("حمل ","The load of ")+p.load+T(" g مسجّل في هذه التشكيلة من قبل: غيّر الحمل، أو احذف صفّه من الجدول إن أردت إعادة قياسه."," g is already recorded in this configuration: change the load, or delete its row from the table if you want to remeasure it.");return;}
    if(typeof orbKeypad==="function"){
      orbKeypad({fields:[{title:"Pointer position",unit:"mm",min:0,max:460,
        hint:T("اقرأ موضع المؤشر من التكبير لأقرب ملليمتر واكتبه بنفسك، وسيتسجل كما كتبته.","Read the pointer position from the magnifier to the nearest millimetre and type it yourself; it is recorded as typed.")}],
        onDone:function(vals){stampRow(vals[0]);}});
      return;
    }
    stampRow(Math.round(hkP0(v,p.cfg)+hkDispX(v)));
    function stampRow(pos){
    session.rows.push({pair:b.cur,cfg:p.cfg,m:p.load,pos:pos});
    session.rows.sort((a,z)=>(a.pair-z.pair)||(a.cfg<z.cfg?-1:a.cfg>z.cfg?1:0)||(a.m-z.m));
    const loads=hkLoads(p.cfg);
    const next=loads.find(mm=>!hk2RowsOf(session,b.cur,p.cfg).some(r=>r.m===mm));
    hint.textContent=T("خُتم صف ","The row of ")+hkCfgName(p.cfg)+T(" عند حمل "," at the load of ")+p.load+T(" g: موضع المؤشر كما وقف على مسطرتك "," g is stamped: the pointer position as it stood on your ruler is ")+pos+T(" mm"," mm")+(zero&&p.load>0?T("، والاستطالة من صفرك "," and the extension from your zero is ")+(pos-zero.pos)+" mm":"")+(next!=null?T(". الحمل التالي غير المسجّل: ",". The next unrecorded load: ")+next+" g.":T(". اكتملت مجموعة هذه التشكيلة لهذا الزوج.",". The set of this configuration is complete for this pair."));
    paint();
    }
  };
  session._hk2Record=record;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#hk2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p2=q("#hk2TblPanel");if(p2)p2.style.display=b.tblOpen?"":"none";};
  q("#hk2RecBtn").onclick=()=>{record();};
  /* Direct manipulation only: pointer handlers live on the
     persistent scene container and hit test by walking to
     the shipped scene's own groups (hkTrayG the mass tray,
     hkHangG the hanger, hkSpr2G the second spring on the
     bench), whose hit shapes cover the whole drawings.
     Every tap acts at pointerdown itself: a tray tap hangs
     a mass, a hanger tap lifts the top mass, and a tap on
     the second spring switches the configuration when its
     gate is open. There are no drag controls on this bench
     and no typed quantities anywhere: the record stamps
     the standing displayed pointer position. The selected
     control is highlighted in the scene and named to the
     keyboard layer. */
  const sceneBox=q("#hk2Scene");
  if(sceneBox){
    sceneBox.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      let t=e.target,gid=null;
      while(t&&t!==sceneBox){
        if(t.id==="hkTrayG"||t.id==="hkHangG"||t.id==="hkSpr2G"){gid=t.id;break;}
        t=t.parentNode;
      }
      if(!gid)return;
      const p=pair();
      if(gid==="hkTrayG"){b.sel="tray";setLoad(p.load+100);e.preventDefault();return;}
      if(gid==="hkHangG"){b.sel="hanger";setLoad(p.load-100);e.preventDefault();return;}
      spr2Tap();e.preventDefault();
    });
    sceneBox.addEventListener("keydown",e=>{
      if(session.finished)return;
      const order=["tray","hanger","spr2"];
      let ix=order.indexOf(b.sel);if(ix<0)ix=0;
      if(e.key==="ArrowUp"||e.key==="ArrowDown"||e.key==="ArrowRight"||e.key==="ArrowLeft"){
        e.preventDefault();
        const d=(e.key==="ArrowDown"||e.key==="ArrowRight")?1:-1;
        b.sel=order[(ix+d+order.length)%order.length];
        hint.textContent=T("التحكم المختار: ","Selected control: ")+(b.sel==="tray"?T("صينية الكتل (Enter يعلّق كتلة 100 g)","the mass tray (Enter hangs a 100 g mass)"):b.sel==="hanger"?T("العلّاقة (Enter يرفع الكتلة العليا)","the hanger (Enter lifts the top mass off)"):T("الزنبرك الثاني على المنصة (Enter يبدّل التشكيلة حين تنفتح بوابتها)","the second spring on the bench (Enter switches the configuration when its gate is open)"));
        sceneKey="";paintScene();return;
      }
      if(e.key==="Enter"||e.key===" "){
        e.preventDefault();
        const p=pair();
        if(b.sel==="tray")setLoad(p.load+100);
        else if(b.sel==="hanger")setLoad(p.load-100);
        else spr2Tap();
      }
    });
  }
  paint();
  let lastSettled=hkSettled(view());
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    const p=pair();
    if(p.anim&&hkSettled(view()))p.anim=null;
    paintScene();
    const sNow=hkSettled(view());
    if(sNow&&!lastSettled)paint();
    lastSettled=sNow;
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}

/* ---------- Exp 70 EC3 readings tables, graphs and extraction ---------- */
function paintHk2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#hk2TblPanel"),pG=stage.querySelector("#hk2Data");
  if(!pT||!pG)return;
  const b=session.bench;
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("لكل زوج ثلاث مجموعات قياس: زنبركه الأول وحده بأحمال 0 إلى 500 g، وزنبركه الثاني وحده بأحمال 0 إلى 500 g، والزنبركان على التوالي بأحمال 0 إلى 400 g. حدّ مرونة الأول استطالة ","Each pair has three measurement sets: its first spring alone with loads 0 to 500 g, its second spring alone with loads 0 to 500 g, and the two springs in series with loads 0 to 400 g. The elastic limit of the first is an extension of ")}<b dir="ltr">${LAB_HK.LIM1} mm</b>${T(" والثاني "," and of the second ")}<b dir="ltr">${LAB_HK.LIM2} mm</b>${T("، وكل أحمال المنصة داخل الحدّين. القوة في كل صف F = mg من كتلتك مع g = 9.81 m/s²، والاستطالة x هي موضع المؤشر المختوم ناقص قراءة صفر التشكيلة نفسها من قراءاتك أنت."," and all the loads of the bench are inside both limits. The force in each row is F = mg from your mass with g = 9.81 m/s squared, and the extension x is the stamped pointer position minus the zero reading of the same configuration, from your own readings.")}</p>`;
  b.pairs.forEach((p,pi)=>{
    th+=`<h4 style="margin:12px 0 4px">Pair ${pi+1}</h4>`;
    ["s1","s2","ser"].forEach(cfg=>{
      const f=hk2FitSet(session,pi,cfg),rows=f.rows;
      th+=`<p class="small" style="margin:8px 0 4px"><b>${hkCfgName(cfg)}</b></p>`;
      if(!rows.length){
        th+=`<table class="tt"><thead><tr><th>${T("الكتلة m (g)","Mass m (g)")}</th><th>${T("القوة F (N)","Force F (N)")}</th><th>${T("موضع المؤشر (mm)","Pointer position (mm)")}</th><th>${T("الاستطالة x (mm)","Extension x (mm)")}</th><th></th></tr></thead><tbody></tbody></table>`;
        return;
      }
      const body=rows.map(r=>{
        const gi=session.rows.indexOf(r);
        const F=r.m/1000*LAB_HK.G;
        const x=f.zero?r.pos-f.zero.pos:null;
        return `<tr><td dir="ltr">${r.m}</td><td dir="ltr">${F.toFixed(3)}</td><td dir="ltr">${r.pos}</td><td dir="ltr">${x==null?"·":x}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dhk2="${gi}">${T("حذف","Delete")}</button>`:""}</td></tr>`;
      }).join("");
      th+=`<table class="tt"><thead><tr><th>${T("الكتلة m (g)","Mass m (g)")}</th><th>${T("القوة F (N)","Force F (N)")}</th><th>${T("موضع المؤشر (mm)","Pointer position (mm)")}</th><th>${T("الاستطالة x (mm)","Extension x (mm)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
    });
  });
  th+=`<p class="small" style="margin:8px 0 0">${T("حالة بوابات الاستخراج: أزواج مكتملة (مجموعاتها الثلاث كلها): ","Extraction gate status: completed pairs (all three of their sets): ")}${AR(b.pairs.filter((pp,i)=>hk2Complete(session,i)).length)}${T(" من 3، وزوج واحد مكتمل يكفي للإنهاء."," of 3, and one completed pair is enough to finish.")}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-dhk2]").forEach(bt=>bt.onclick=()=>{session.rows.splice(+bt.dataset.dhk2,1);if(session._hk2Paint)session._hk2Paint();else paintHk2Data(session);});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("ثوابت الزنبركات وفحص التوالي من ميول خطوطك","The spring constants and the series check from the slopes of your lines")}</h3>`;
  out+=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">${b.pairs.map((p,i)=>`<button type="button" class="btn sm ${i===b.gPair?"amber":"ghost"}" data-gpair2="${i}">Pair ${i+1} (${session.rows.filter(r=>r.pair===i).length})</button>`).join("")}</div>`;
  const pi=b.gPair;
  const ex=hk2Extract(session,pi);
  const yMaxOf={s1:230,s2:100,ser:250};
  ["s1","s2","ser"].forEach(cfg=>{
    const f=hk2FitSet(session,pi,cfg);
    const pts=f.pts.filter(p=>p.x!=null&&p.x>0).map(p=>({x:p.F,y:p.x}));
    {
      out+=labPlot12(pts,{prefix:"hk2G"+cfg,aria:T("رسم الاستطالة مقابل القوة من صفوفك لتشكيلة ","Graph of the extension against the force from your rows for the configuration ")+hkCfgName(cfg),xTitle:T("القوة F (N)","Force F (N)"),yTitle:T("الاستطالة x (mm)","Extension x (mm)"),xMin:0,yMin:0,xMax:5,yMax:yMaxOf[cfg],fit:(f.complete&&f.fit)?{slope:f.fit.slope,inter:0}:null,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
    }
  });
  const f1=ex.f1,f2=ex.f2,fS=ex.fS;
  const wireG=()=>{pG.querySelectorAll("button[data-gpair2]").forEach(x=>{x.onclick=()=>{b.gPair=+x.dataset.gpair2;paintHk2Data(session);};});};
  if(!f1.complete){
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح استخراج ثابت الزنبرك الأول لهذا الزوج حين تكتمل مجموعته كلها: قراءة الصفر وخمسة أحمال (100 إلى 500 g)، لأن الميل يحتاج خطًا من خمس نقاط زائد الصفر، وبنقاط أقل لا يثبت أن خطك هو خط هوك ولا تتوسّط أخطاء الملليمتر الواحد. وبعد استخراج k1 تنفتح مجموعة الزنبرك الثاني الأقصر، وبعد استخراج k2 تنفتح مجموعة التوالي التي ستتحقق بها من التنبؤ المبني على ثابتَيك.","The extraction of the constant of the first spring of this pair unlocks when its whole set is complete: the zero reading and five loads (100 to 500 g), because the slope needs a line of five points plus the zero, and with fewer points it is not established that your line is the Hooke line, nor do the single millimetre errors average out. After extracting k1 the shorter set of the second spring opens, and after extracting k2 the series set opens, with which you will verify the prediction built on your two constants.")}</p>`;
    pG.innerHTML=out;wireG();return;
  }
  if(f1.bad){
    out+=`<p class="small" style="margin:8px 0 0">${T("صفوف الزنبرك الأول لهذا الزوج لا تعطي خط هوك صالحًا: استطالة ما ليست موجبة أو الميل ليس موجبًا، فغالبًا خُتم موضع والمؤشر يتحرك. راجع الجدول واحذف الصف الشاذ أو أعد قياسه بعد استقرار المؤشر.","The rows of the first spring of this pair do not give a valid Hooke line: some extension is not positive or the slope is not positive, so most likely a position was stamped while the pointer was moving. Review the table and delete the row off the line or remeasure it after the pointer settles.")}</p>`;
    pG.innerHTML=out;wireG();return;
  }
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط الاستطالة مقابل القوة للزنبرك الأول من نقاطك (مارّ بالأصل)","The slope of the extension against force line of the first spring from your points (through the origin)")}</span><b dir="ltr">slope = ${f1.fit.slope.toFixed(2)} mm/N</b></div>
     <div class="lab-xrow"><span>${T("ثابت الزنبرك الأول: k1 = 1 ÷ الميل","The constant of the first spring: k1 = 1 / slope")}</span><b dir="ltr">${ex.k1.toFixed(2)} N/m</b></div>
     <div class="lab-xrow"><span>${T("ثابت الزنبرك الأول الحقيقي لهذا الزوج يُكشف الآن","The true constant of the first spring of this pair is revealed now")}</span><b dir="ltr">${b.pairs[pi].k1.toFixed(0)} N/m</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في k1","Your percentage error in k1")}</span><b dir="ltr">${ex.err1.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${ex.err1<=3.5?T("حكم الاستخراج: ثابت الزنبرك الأول المستخرج من ميل خطك يطابق ثابت زنبركك الحقيقي ضمن حد الدقة المطلوب (3.5٪)، وخطك مارّ بالأصل كما يجب لخط هوك.","Extraction verdict: the constant of the first spring extracted from the slope of your line matches the true constant of your spring within the required accuracy bound (3.5%), and your line passes through the origin, as a Hooke line must."):T("حكم الاستخراج: ثابت الزنبرك الأول المستخرج أبعد من حد الدقة المطلوب (3.5٪) عن الحقيقي: راجع قراءاتك، فالصف الشاذ هو غالبًا موضع خُتم قبل استقرار المؤشر.","Extraction verdict: the extracted constant of the first spring is farther than the required accuracy bound (3.5%) from the true one: review your readings, for the row off the line is most likely a position stamped before the pointer settled.")}</p>`;
  if(!f2.complete||!fS.complete){
    out+=`<p class="small" style="margin:10px 0 0">${T("تبقى المرحلة الثانية لهذا الزوج: ","The second stage remains for this pair: ")}${!f2.complete?T("قِس زنبركه الثاني وحده بمجموعته (الصفر وخمسة أحمال حتى 500 g) واستخرج k2 من ميله، ","measure its second spring alone with its set (the zero and five loads up to 500 g) and extract k2 from its slope, "):""}${!fS.complete?T("ثم اقرن الزنبركين على التوالي وقِس مجموعته واستخرج ثابت التوالي، لتتحقق منه مقابل التنبؤ 1/k = 1/k1 + 1/k2 من ثابتَيك.","then couple the two springs in series, measure its set and extract the series constant, to verify it against the prediction 1/k = 1/k1 + 1/k2 from your two constants."):""}</p>`;
    pG.innerHTML=out;wireG();return;
  }
  if(f2.bad||fS.bad){
    out+=`<p class="small" style="margin:10px 0 0">${T("إحدى مجموعتَي المرحلة الثانية لهذا الزوج لا تعطي خط هوك صالحًا: راجع جدولي الزنبرك الثاني والتوالي، فالصف الشاذ هو غالبًا موضع خُتم والمؤشر يهتز، واحذفه أو أعد قياسه.","One of the two sets of the second stage of this pair does not give a valid Hooke line: review the tables of the second spring and of the series combination, for the row off the line is most likely a position stamped while the pointer was oscillating; delete it or remeasure it.")}</p>`;
    pG.innerHTML=out;wireG();return;
  }
  out+=`<div class="lab-extract" style="margin-top:10px">
     <div class="lab-xrow"><span>${T("ميل خط الزنبرك الثاني من نقاطك","The slope of the line of the second spring from your points")}</span><b dir="ltr">slope = ${f2.fit.slope.toFixed(2)} mm/N</b></div>
     <div class="lab-xrow"><span>${T("ثابت الزنبرك الثاني: k2 = 1 ÷ الميل","The constant of the second spring: k2 = 1 / slope")}</span><b dir="ltr">${ex.k2.toFixed(2)} N/m</b></div>
     <div class="lab-xrow"><span>${T("ثابت الزنبرك الثاني الحقيقي لهذا الزوج يُكشف الآن","The true constant of the second spring of this pair is revealed now")}</span><b dir="ltr">${b.pairs[pi].k2.toFixed(0)} N/m</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في k2","Your percentage error in k2")}</span><b dir="ltr">${ex.err2.toFixed(2)}%</b></div>
     <div class="lab-xrow"><span>${T("ميل خط التوالي من نقاطك","The slope of the series line from your points")}</span><b dir="ltr">slope = ${fS.fit.slope.toFixed(2)} mm/N</b></div>
     <div class="lab-xrow"><span>${T("ثابت التوالي المستخرج من ميله: k = 1 ÷ الميل","The series constant extracted from its slope: k = 1 / slope")}</span><b dir="ltr">${ex.ks.toFixed(2)} N/m</b></div>
     <div class="lab-xrow"><span>${T("التنبؤ من ثابتَيك المستخرجين: 1/k = 1/k1 + 1/k2","The prediction from your two extracted constants: 1/k = 1/k1 + 1/k2")}</span><b dir="ltr">${ex.ksPred.toFixed(2)} N/m</b></div>
     <div class="lab-xrow"><span>${T("انحراف ثابت التوالي المستخرج عن التنبؤ","Deviation of the extracted series constant from the prediction")}</span><b dir="ltr">${ex.devS.toFixed(2)}%</b></div>
     <div class="lab-xrow"><span>${T("ثابت التوالي الحقيقي من ثابتَي الزنبركين الحقيقيين","The true series constant from the true constants of the two springs")}</span><b dir="ltr">${ex.ksTrue.toFixed(2)} N/m</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${ex.devS<=3.5?T("حكم فحص التوالي: ثابت التوالي الذي قسته بنفسك يطابق التنبؤ المحسوب من ثابتَي زنبركيك المستخرجين ضمن حد الدقة المطلوب (3.5٪)، فثبت بقيسك أن مقلوبات الثوابت هي التي تتجمع على التوالي، وأن التوالي ألين من الزنبركين كليهما.","Series check verdict: the series constant you measured yourself matches the prediction computed from your two extracted spring constants within the required accuracy bound (3.5%), so your own measurement proves that the reciprocals of the constants are what add in series, and that the series combination is softer than either spring."):T("حكم فحص التوالي: ثابت التوالي المستخرج أبعد من حد الدقة المطلوب (3.5٪) عن التنبؤ من ثابتَيك: راجع مجموعاتك الثلاث، فالانحراف يتراكم من أخطاء الميلين والتوالي معًا، والصف الشاذ غالبًا في مجموعة الزنبرك الثاني حيث الاستطالات أصغر.","Series check verdict: the extracted series constant is farther than the required accuracy bound (3.5%) from the prediction from your two constants: review your three sets, for the deviation accumulates from the errors of both slopes and the series together, and the row off the line is most likely in the set of the second spring, where the extensions are smallest.")}</p>`;
  const scoreErr=Math.max(ex.err1,ex.err2,ex.devS);
  const score=(typeof orbGrade==="function")?orbGrade(scoreErr):(scoreErr<=1.5?100:scoreErr<=2.5?95:scoreErr<=3.5?90:scoreErr<=5?80:scoreErr<=7.5?65:scoreErr<=10?50:scoreErr<=15?35:scoreErr<=25?20:10);
  out+=`<button class="btn primary block" id="hk2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;wireG();
  const fb=pG.querySelector("#hk2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished||!hk2Complete(session,pi))return;
    session.finished=true;fb.disabled=true;
    const pr=b.pairs[pi];
    const explain=T(
      "قست ثابت زنبرك بقانون هوك بيدك على زوج من ثلاثة أزواج: قرأت موضع المؤشر على المسطرة الملليمترية من تكبيرها عند صفر الزنبرك الأول ثم عند خمسة أحمال علّقتها من صينيتها واحدة فواحدة وختمت كل صف من الموضع الواقف على المسطرة، فجاء ميل خط استطالتك مقابل القوة "+AR(f1.fit.slope.toFixed(2))+" mm/N واستخرجت k1 = "+AR(ex.k1.toFixed(2))+" N/m بنسبة خطأ "+AR(ex.err1.toFixed(2))+"٪ عن الثابت الحقيقي "+AR(pr.k1.toFixed(0))+" N/m الذي كُشف عند الاستخراج. ثم قست الزنبرك الثاني الأقسى بمجموعته الأقصر فاستخرجت k2 = "+AR(ex.k2.toFixed(2))+" N/m بخطأ "+AR(ex.err2.toFixed(2))+"٪ عن حقيقيه "+AR(pr.k2.toFixed(0))+" N/m. وبعدها قرنت الزنبركين على التوالي وقست ثابت التوالي من ميله فجاء "+AR(ex.ks.toFixed(2))+" N/m، مقابل تنبؤ "+AR(ex.ksPred.toFixed(2))+" N/m محسوب من ثابتَيك المستخرجين بعلاقة المقلوبات، فانحرافه "+AR(ex.devS.toFixed(2))+"٪ فقط، وثابت التوالي الحقيقي "+AR(ex.ksTrue.toFixed(2))+" N/m. الدرس: الاستطالة تُقاس دائمًا من صفرك أنت لا من موضع مطلق، وميل واحد مقلوبًا يعطي ثابت الزنبرك، ومقلوبات الثوابت تتجمع على التوالي بينما الثوابت نفسها تتجمع على التوازي.",
      "You measured a spring constant by Hooke's law by hand on one pair of three pairs: you read the pointer position on the millimetre ruler from its magnifier at the zero of the first spring and then at five loads you hung from their tray one by one, stamping each row from the position standing on the ruler, and the slope of your extension against force line came out as "+f1.fit.slope.toFixed(2)+" mm/N, and you extracted k1 = "+ex.k1.toFixed(2)+" N/m with an error of "+ex.err1.toFixed(2)+"% against the true constant of "+pr.k1.toFixed(0)+" N/m, revealed at extraction. Then you measured the stiffer second spring with its shorter set and extracted k2 = "+ex.k2.toFixed(2)+" N/m with an error of "+ex.err2.toFixed(2)+"% against its true value of "+pr.k2.toFixed(0)+" N/m. After that you coupled the two springs in series and measured the series constant from its slope as "+ex.ks.toFixed(2)+" N/m, against a prediction of "+ex.ksPred.toFixed(2)+" N/m computed from your two extracted constants by the reciprocal relation, deviating by only "+ex.devS.toFixed(2)+"%, and the true series constant is "+ex.ksTrue.toFixed(2)+" N/m. The lesson: the extension is always measured from your own zero, never from an absolute position; one slope, reciprocated, gives the spring constant; and the reciprocals of the constants add in series while the constants themselves add in parallel.");
    completeExp(session.exp,score,explain);
    if(session._hk2Paint)session._hk2Paint();
  };
}

/* The shipped extraction, pure: from the learner's own rows it
   applies exactly the fits and the completion rule paintHk2Data
   applies (each configuration's set complete over its shipped
   load list, no bad line, the least squares line of x against F
   through the origin with k = 1000 / slope), and for the first
   pair whose three sets are all complete and valid it returns
   the two extracted constants, the extracted series constant,
   the prediction built from the learner's own two constants by
   the reciprocal relation, and its deviation. The true constants
   of a pair are the bench's hidden state, so no error against a
   true value and no score can be computed from rows alone; the
   bench's own paint path computes those from the session. */
function hk2ExtractRows(rows){
  rows=rows||[];
  var done=0,best=null;
  for(var pi=0;pi<3;pi++){
    var sub={rows:rows};
    var f1=hk2FitSet(sub,pi,"s1"),f2=hk2FitSet(sub,pi,"s2"),fS=hk2FitSet(sub,pi,"ser");
    var ok1=f1.complete&&!f1.bad&&!!f1.fit,ok2=f2.complete&&!f2.bad&&!!f2.fit,okS=fS.complete&&!fS.bad&&!!fS.fit;
    if(ok1&&ok2&&okS){
      done++;
      if(!best){
        var k1=f1.fit.k,k2=f2.fit.k,ks=fS.fit.k,ksPred=1/(1/k1+1/k2);
        best={ok:true,pair:pi,k1:k1,k2:k2,ks:ks,ksPred:ksPred,
          devS:Math.abs(ks-ksPred)/ksPred*100,
          slope1:f1.fit.slope,slope2:f2.fit.slope,slopeS:fS.fit.slope};
      }
    }
  }
  if(best){best.pairsCompleted=done;return best;}
  return {ok:false,pairsCompleted:done};
}

/* ---------- Exp 70 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[70]=buildHk2Bench;
window.ORB_LAB_70={meta:{id:70,engine:"1.0"},
  mount:function(session){return buildHk2Bench(session);},
  paintData:function(session){return paintHk2Data(session);},
  extract:hk2ExtractRows,fitSet:hk2FitSet,complete:hk2Complete,HK2:HK2};
