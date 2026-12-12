
"use strict";
/* ============================================================
   NUCLEAR ROUND N2 (2026-12-06): Experiments 42 and 43
   REBUILT to the flagship realistic bench paradigm, in the
   pattern of Experiments 36 and 41 (Round N1). ONE unified
   workspace drawn as real equipment; DIRECT MANIPULATION
   ONLY (the samples are fitted by tapping their drawn tray
   rows, the power is a drawn rocker on the counter or panel
   unit, the lead castle of Exp 42 is tapped on its drawn
   cover to expose the sample, the nuclei of Exp 43 are
   loaded by tapping their drawn vials on the sample rack);
   NO HTML sliders and NO typed input fields for physical
   quantities anywhere (Exp 43's shipped typed mass box is
   gone: the record stamps the mass standing on the
   precision panel, exactly as displayed). The table sits
   behind the table button inside the workspace; the graph
   and the extraction sit BELOW the workspace and update on
   their own.

   REGISTRATION PROOF (checked in the built page before this
   rebuild): LAB_DEFS[42] and LAB_DEFS[43] both exist, are
   method-form (init(session){...}, not a return-style
   init), carry full Arabic and English five-part
   instructions (aim, idea, steps, extract, watch), and
   their builders were registered
   (LAB_BENCH_BUILDERS[42]=buildHlBench,
   LAB_BENCH_BUILDERS[43]=buildBeBench). This block replaces
   both descriptors and both builders with the rebuilt
   hl2/be2 pair below; no other experiment is touched.

   SINGLE SOURCE OF TRUTH (the Experiment 34 rule): every
   physical constant stays in the ONE shipped definition
   (LAB_HL for Exp 42: the half-life, initial activity and
   background generator sets, the 15 s stated interval, the
   60 s background interval and its TMIN gate, the time
   scale; LAB_BE for Exp 43: the stated hydrogen and
   neutron masses, the 931.5 MeV per u conversion and the
   accepted atomic masses), the shipped model helpers
   (hlWinRaw, hlCurRaw, beCalc, beOffer) are reused
   unchanged, and every measurement-geometry value of the
   new workspaces is defined EXACTLY ONCE in HL2_GEO /
   BE2_GEO below, read alike by the scene drawing and the
   pointer conversion. Values are kept at full internal
   precision; the only rounding is the shipped one (the
   count to an integer, the watch time to its 0.1 s least
   count in the stored background, the corrected count to
   the displayed 0.1 and its logarithm to the displayed
   0.001 in Exp 42; the mass to the panel's 0.0001 u least
   count in Exp 43), and the recorded value is always the
   standing displayed value.

   SAMPLES RULE: Exp 42's measured unknown is the half-life
   of LAB_HL.THset [120, 150, 180] experiment seconds; the
   tray holds THREE samples, sample 1 carrying exactly the
   (TH, A0, bg) triple the shipped generator dealt at init
   and the other two the remaining distinct values of the
   same sets paired in set order, clearly separated (every
   tray holds all three half-lives 120, 150 and 180, one
   per sample). Each sample keeps its own preserved
   background measurement, table, graph and extraction.
   Exp 43's measured objects are the nuclei of the session
   list dealt by the shipped beOffer generator; the tray
   holds THREE such lists, list 1 being exactly the offer
   the shipped generator dealt at init and lists 2 and 3
   two further distinct offers from the same generator,
   each list with its own preserved table, graph and
   extraction. Completing ONE sample (or list) satisfies
   the goal of each experiment.

   DECLARED MODEL CHANGES: none to any generator, gate,
   tolerance or scoring formula. The paradigm changes are
   interaction only: (a) Exp 42's separate HTML buttons and
   tabbed panes become the unified workspace (tray samples,
   drawn rocker, tappable lead castle, table button, graph
   and extraction below); the fresh-sample swap of the
   shipped bench is superseded by the three preserved tray
   samples, and fitting another sample resets the watch
   exactly as the shipped swap reset the clock, while the
   fitted sample's own rows, background and run position
   are preserved and resume where they were left; (b)
   Exp 43's typed mass transcription is replaced by
   stamping the standing panel mass at the record press:
   the shipped calibration already scored a perfect
   transcription as exact, so the scored quantities (mass
   defect, binding energies, iron-56 error, peak check and
   the score formula) are numerically unchanged.
   ============================================================ */

/* ================= EXP 42: HALF-LIFE (hl2) ================= */
/* The ONE workspace geometry of the rebuilt Exp 42 bench:
   the 720x640 workspace and the tray row pitch. The scene
   drawing and the pointer hit tests both read these same
   numbers. The counting model itself (interval windows,
   background) lives only in LAB_HL and the shipped helpers
   hlWinRaw / hlCurRaw, which read the bench fields the
   sync below stamps from the sample in use. */
const HL2_GEO={W:720,H:640,trayX:14,trayY:14,trayW:300,rowY:44,rowH:28};
function hl2Sample(b){return b.samples[b.ix||0];}
function hl2Sync(session){
  const b=session.bench,smp=hl2Sample(b);
  b.TH=smp.TH;b.A0=smp.A0;b.bg=smp.bg;b.lam=smp.lam;
  b.phase=smp.phase;
  b.bgRate=smp.bgMeas?smp.bgMeas.rate:null;
  b.bgN=smp.bgMeas?smp.bgMeas.N:0;
  b.bgT=smp.bgMeas?smp.bgMeas.t:0;
  b.nextWin=smp.nextWin;
  session.rows=smp.rows;
}
function hl2Count(session){
  const b=session.bench;
  if(!b.power)return 0;
  const t=session.sw?session.sw.value():0;
  if(b.phase==="bg")return Math.round(b.bg*t);
  return hlCurRaw(b,t);
}
function hl2Win(session){
  const t=session.sw?session.sw.value():0;
  return Math.min(LAB_HL.MAXW-1,Math.floor(t/LAB_HL.DT));
}
function hl2Extract(smp){
  const rows=smp.rows;
  if(rows.length<7)return {ok:false,n:rows.length};
  const fit=labFit(rows,"t","ln");
  if(!fit||!(fit.slope<0))return {ok:false,n:rows.length,fitFail:true};
  const lamHat=Math.abs(fit.slope);
  const thHat=Math.LN2/lamHat;
  const lamAcc=Math.LN2/smp.TH;
  const err=Math.abs(thHat-smp.TH)/smp.TH*100;
  const score=Math.max(0,Math.min(100,Math.round(100-err)));
  return {ok:true,n:rows.length,fit:fit,lamHat:lamHat,thHat:thHat,lamAcc:lamAcc,err:err,score:score};
}
/* The counter screen text and the interval text are module
   level slots the builder refreshes before each scene
   paint, so the scene drawing and the record path read the
   one hl2Count value. */
let HL2_COUNT_TXT="0",HL2_WIN_TXT="";
function hl2SceneInner(b){
  const G=HL2_GEO;
  const names=["A","B","C"];
  const smp=hl2Sample(b);
  const shield=smp.phase==="bg";
  /* ----- samples tray (top left) ----- */
  let tray=`<rect x="14" y="14" width="300" height="118" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="36">${T("عينات الاضمحلال (المس عينة لتركيبها)","DECAY SAMPLES (tap a sample to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const y=G.rowY+i*G.rowH,sel=i===(b.ix||0),ex=hl2Extract(ss);
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="var(--amber)" opacity="${sel?0.22:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
    if(b.kbd==="s"+i)tray+=`<rect x="19" y="${y-3}" width="290" height="31" rx="9" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    tray+=`<path d="M32 ${y+6} L32 ${y+19} Q32 ${y+22} 35 ${y+22} L41 ${y+22} Q44 ${y+22} 44 ${y+19} L44 ${y+6} Z" fill="#f59e0b" opacity="0.85" stroke="var(--ink)" stroke-width="0.7"/>`;
    tray+=`<text class="ins-num" x="52" y="${y+17}">Sample ${names[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="298" y="${y+17}" text-anchor="end">${sel?T("قيد القياس الآن","IN USE NOW"):ex.ok?T("مكتملة ✓","COMPLETE ✓"):ss.bgMeas?T("فترات ","INTERVALS ")+ss.rows.length:T("لا خلفية بعد","NO BACKGROUND YET")}</text>`;
  });
  /* ----- counter unit (top right) with its power rocker ----- */
  const lamp=!b.power?"#475569":"#57e389";
  let unit=`<rect class="b13-body" x="330" y="14" width="376" height="118" rx="10"/>
   <rect class="b13-shade" x="330" y="14" width="376" height="16" rx="10"/>
   ${b14Screw(342,26)}${b14Screw(694,26)}
   <text class="ins-num-sm" x="518" y="27" text-anchor="middle">GEIGER COUNTER</text>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="#0b1a21"/>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text x="455" y="76" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:24px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?HL2_COUNT_TXT:"–––"}</text>
   <text x="556" y="76" text-anchor="end" style="fill:#9fd8bb;font-size:9px;font-weight:700">cts</text>
   <circle cx="360" cy="108" r="5" fill="${lamp}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="372" y="112">${!b.power?"OFF":HL2_WIN_TXT}</text>
   <rect x="580" y="44" width="112" height="62" rx="8" fill="var(--surface)" stroke="${b.kbd==="pwr"?"#0d9488":"var(--line)"}" stroke-width="${b.kbd==="pwr"?2:1.2}" ${b.kbd==="pwr"?"stroke-dasharray=\"5 4\"":""}/>
   <rect x="592" y="54" width="88" height="26" rx="6" fill="${b.power?"#57e389":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="636" y="71" text-anchor="middle">${b.power?"ON":"OFF"}</text>
   <text class="ins-num-sm" x="636" y="98" text-anchor="middle">${T("مفتاح الطاقة (المسه)","POWER (tap it)")}</text>`;
  /* ----- GM tube (left), gantry, vial and lead castle ----- */
  let rays="";
  if(!shield&&b.power){
    for(let i=0;i<4;i++){
      const y1=352+i*16,y2=316+i*13;
      rays+=`<line x1="352" y1="${y1}" x2="140" y2="${y2}" stroke="#fbbf24" stroke-width="1.7" opacity="0.55" stroke-dasharray="3 4"/>`;
    }
  }
  const castleY=shield?296:170;
  let scene=`<rect class="ins-metal" x="52" y="452" width="110" height="8" rx="2"/>
   ${b14Screw(62,456)}${b14Screw(152,456)}
   <rect class="b13-body" x="66" y="216" width="52" height="200" rx="10"/>
   <rect class="b13-shade" x="66" y="216" width="52" height="16" rx="8"/>
   ${b14Screw(76,228)}${b14Screw(108,228)}${b14Screw(76,404)}${b14Screw(108,404)}
   <rect class="ins-metal" x="80" y="252" width="24" height="128" rx="9"/>
   <rect x="83" y="258" width="18" height="116" rx="8" fill="#fbbf24" opacity="${b.power?0.5:0.14}"/>
   <line x1="92" y1="264" x2="92" y2="368" stroke="var(--ink)" stroke-width="1" opacity="0.5"/>
   <rect class="ins-metal" x="116" y="292" width="7" height="48" rx="2"/>
   <rect x="122" y="296" width="5" height="40" rx="2" fill="#fbbf24" opacity="${b.power?0.6:0.12}"/>
   <line x1="92" y1="416" x2="92" y2="452" stroke="var(--ink)" stroke-width="2.4"/>
   <path d="M100 380 C 150 430, 240 452, 330 458 C 380 461, 430 462, 470 462" fill="none" stroke="var(--ink)" stroke-width="1.8" opacity="0.45"/>
   <text class="ins-num-sm" x="92" y="200" text-anchor="middle">${T("أنبوبة جايجر مولر","GM tube")}</text>
   <text class="ins-num-sm" x="146" y="282">${T("النافذة","window")}</text>
   <rect class="ins-metal" x="330" y="150" width="6" height="312"/>
   <rect class="ins-metal" x="484" y="150" width="6" height="312"/>
   <rect class="ins-metal" x="322" y="142" width="176" height="9" rx="3"/>
   <text class="ins-num-sm" x="560" y="150">${T("رافعة قلعة الرصاص","lead castle hoist")}</text>
   ${rays}
   <rect class="ins-metal" x="300" y="452" width="220" height="7" rx="3"/>
   <rect class="ins-metal" x="368" y="438" width="84" height="14" rx="3"/>
   <circle cx="384" cy="462" r="4" class="ins-hub"/><circle cx="436" cy="462" r="4" class="ins-hub"/>
   <rect class="ins-metal" x="402" y="424" width="16" height="14"/>
   <path d="M388 438 L388 372 Q388 358 402 358 L418 358 Q432 358 432 372 L432 438 Z" class="ins-glass"/>
   <path d="M391 438 L391 398 Q410 388 429 398 L429 438 Z" fill="#f59e0b" opacity="${shield?0.3:0.85}"/>
   <rect class="ins-metal" x="396" y="346" width="28" height="13" rx="2"/>
   ${b14Screw(410,352)}
   <circle cx="410" cy="382" r="8" fill="#fbbf24" stroke="var(--ink)" stroke-width="0.9" opacity="0.92"/>
   <path d="M410 376.5 L410 382 L406 385.4 M410 382 L414.4 380 M410 382 L406.8 386.4" stroke="#111827" stroke-width="1.4" stroke-linecap="round"/>
   <text class="ins-num-sm" x="410" y="336" text-anchor="middle">${T("قارورة العينة ","sample vial ")}${names[b.ix||0]}</text>
   <g>
     <rect x="352" y="${castleY}" width="116" height="${shield?148:64}" rx="6" fill="#6b7280" fill-opacity="${shield?0.94:0.55}" stroke="${b.kbd==="castle"?"#0d9488":"var(--ink)"}" stroke-width="${b.kbd==="castle"?2.4:1.5}" ${b.kbd==="castle"?"stroke-dasharray=\"6 4\"":""}/>
     <rect x="352" y="${castleY}" width="116" height="13" rx="6" fill="#4b5563" opacity="0.65"/>
     <line x1="410" y1="151" x2="410" y2="${castleY}" stroke="var(--ink)" stroke-width="1.6" opacity="0.6"/>
     <text x="410" y="${castleY+(shield?84:42)}" text-anchor="middle" font-size="15" font-weight="700" fill="#f3f4f6">Pb</text>
   </g>
   <text class="ins-num-sm" x="410" y="492" text-anchor="middle">${shield?T("قلعة الرصاص فوق العينة: محجوبة. المس القلعة لكشف العينة بعد قياس الخلفية","The lead castle is over the sample: shielded. Tap the castle to expose the sample after the background"):T("العينة مكشوفة وتضمحل على الساعة: المس القلعة لقراءة حالتها","The sample is exposed and decaying on the clock: tap the castle for its state")}</text>`;
  /* ----- interval timeline (the run clock made visible) ----- */
  const tNow=b._tNow||0;
  let tl=`<text class="ins-num-sm" x="60" y="528">${T("شريط الفترات: كل خلية فترة 15 ثانية من زمن التجربة، والمؤشر زمن التشغيل الجاري","Interval strip: each cell is one 15 s interval of experiment time, the marker is the running time")}</text>`;
  for(let k=0;k<LAB_HL.MAXW;k++){
    const x=60+k*30,done=k<smp.rows.length,cur=(!shield&&k===Math.min(LAB_HL.MAXW-1,Math.floor(tNow/LAB_HL.DT)));
    tl+=`<rect x="${x}" y="536" width="28" height="20" rx="3" fill="${done?"var(--amber)":cur?"#57e389":"var(--surface)"}" opacity="${done?0.75:cur?0.8:0.5}" stroke="var(--line)"/>`;
  }
  const mx=60+Math.min(600,Math.max(0,tNow/(LAB_HL.MAXW*LAB_HL.DT)*600));
  tl+=`<line x1="${mx.toFixed(1)}" y1="530" x2="${mx.toFixed(1)}" y2="562" stroke="var(--amber)" stroke-width="2.2"/>
   <text class="ins-num-sm" x="60" y="578">0 s</text>
   <text class="ins-num-sm" x="660" y="578" text-anchor="end">300 s</text>
   <text class="ins-lc" x="360" y="606" text-anchor="middle">${T("العدد الواقف على شاشة العدّاد هو عدد الفترة الجارية، وكل فترة مكتملة تُختم بعددها النهائي نفسه","The count standing on the counter screen is the count of the running interval, and each completed interval is stamped with that same final count")}</text>
   <rect class="b13-bench" x="0" y="634" width="720" height="6"/>`;
  return tray+unit+scene+tl;
}
function buildHl2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  /* Migrate a bench saved by the previous build (one sample,
     swap based) into the samples shape: the saved sample
     becomes sample 1 with its rows, its measured background
     and its run position, and the other two samples carry
     the remaining distinct values of the generator sets
     paired in set order. */
  if(!Array.isArray(b.samples)){
    const TH1=b.TH!=null?b.TH:LAB_HL.THset[0];
    const A01=b.A0!=null?b.A0:LAB_HL.A0set[0];
    const BG1=b.bg!=null?b.bg:LAB_HL.BGset[0];
    const mk=(TH,A0,bg)=>({TH:TH,A0:A0,bg:bg,lam:Math.LN2/TH,phase:"bg",bgMeas:null,nextWin:0,rows:[]});
    const s1=mk(TH1,A01,BG1);
    s1.phase=b.phase==="main"?"main":"bg";
    s1.bgMeas=(b.bgRate!=null)?{N:b.bgN||0,t:b.bgT||0,rate:b.bgRate}:null;
    s1.nextWin=b.nextWin||0;
    s1.rows=(session.rows||[]).slice();
    const rTH=LAB_HL.THset.filter(v=>v!==TH1),rA0=LAB_HL.A0set.filter(v=>v!==A01),rBG=LAB_HL.BGset.filter(v=>v!==BG1);
    b.samples=[s1,mk(rTH[0],rA0[0],rBG[0]),mk(rTH[1],rA0[1],rBG[1])];
    b.ix=0;b.tblOpen=false;b.kbd="castle";
    delete b.tab;delete b.sampleNo;delete b.swapping;delete b.swapT0;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.kbd)b.kbd="castle";
  hl2Sync(session);
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_HL.SCALE);
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="hl2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="hl2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل الاضمحلال الإشعاعي: المس عينة على الصينية لتركيبها، والمس مفتاح الطاقة على وحدة العدّاد، والمس قلعة الرصاص لكشف العينة بعد قياس خلفيتها، واقرأ عدد الفترة الجارية على شاشة العدّاد وشريط الفترات أسفل المشهد، واستخدم الأسهم الأفقية لاختيار العنصر والإدخال لتشغيله","The radioactive decay workspace: tap a sample on the tray to fit it, tap the power rocker on the counter unit, tap the lead castle to expose the sample after measuring its background, read the running interval count on the counter screen and the interval strip at the foot of the scene, and use the horizontal arrow keys to choose a control and Enter to operate it")}"><svg id="hl2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة اضمحلال واقعية: صينية عليها ثلاث عينات، ووحدة عدّاد جايجر رقمية بمفتاح طاقة، وأنبوبة جايجر مولر عمودية، وقارورة عينة على صينية أمامها وقلعة رصاص على رافعة تحجبها أو تكشفها باللمس، وشريط فترات من عشرين فترة","A realistic decay bench: a tray with three samples, a digital Geiger counter unit with a power rocker, a vertical Geiger-Muller tube, a sample vial on a tray in front of it and a lead castle on a hoist that shields or exposes it at a tap, and a strip of twenty intervals")}"></svg></div>
   <div id="hl2Sw" style="margin-top:10px"></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="hl2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="hl2Rec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="hl2Hint"></p>
   <div id="hl2TblPanel" style="display:none"></div>
   <div id="hl2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#hl2Hint");
  const svg=q("#hl2Svg");
  if(session.sw)q("#hl2Sw").appendChild(session.sw.el);
  const names=["A","B","C"];
  const paintScene=()=>{
    HL2_COUNT_TXT=""+hl2Count(session);
    const smp=hl2Sample(b);
    HL2_WIN_TXT=b.phase==="bg"?"BACKGROUND":("INTERVAL "+(hl2Win(session)+1)+" / "+LAB_HL.MAXW);
    b._tNow=session.sw?session.sw.value():0;
    if(svg)svg.innerHTML=hl2SceneInner(b);
  };
  const paintState=()=>{
    const smp=hl2Sample(b),ex=hl2Extract(smp);
    const done=b.samples.filter(ss=>hl2Extract(ss).ok).length;
    const tb=q("#hl2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+smp.rows.length+")";
    const rb=q("#hl2Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :(b.phase==="bg"?T("تسجيل عدّ الخلفية (العدد والزمن)","Record the background count (count and time)")
        :T("تسجيل الفترة المكتملة التالية","Record the next completed interval"));
    const stx=q("#hl2State");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("العينة قيد القياس: ","The sample in use: ")+names[b.ix||0]+T(" من 3 على الصينية، عمر نصفها مخفي حتى استخراجها. "," of 3 on the tray, its half-life hidden until its extraction. ")
      +(b.phase==="bg"
        ?(smp.bgMeas?T("خلفية هذه العينة مقاسة: "+AR((smp.bgMeas.rate*LAB_HL.DT).toFixed(1))+" عدّ في الفترة، مطروحة من كل فترة. المس قلعة الرصاص في المشهد لكشف العينة وبدء تشغيلها.","Background of this sample measured: "+(smp.bgMeas.rate*LAB_HL.DT).toFixed(1)+" counts per interval, subtracted from every interval. Tap the lead castle in the scene to expose the sample and start its run.")
          :T("الخطوة التمهيدية: العينة محجوبة بقلعة الرصاص، فالعدّاد يعدّ الخلفية وحدها. فترة الخلفية المعلنة 60 ثانية من زمن التجربة بمقياس مضغوط معلن: كل ثانية حقيقية تساوي 6 ثوانٍ من زمن التجربة، وساعة الإيقاف تعرض زمن التجربة نفسه.","Preliminary step: the sample is shielded by the lead castle, so the counter counts the background alone. The stated background interval is 60 seconds of experiment time on a declared compressed scale: one real second equals 6 experiment seconds, and the stopwatch displays experiment time itself."))
        :T("التشغيل جارٍ: فترات مسجلة "+AR(smp.rows.length)+" من "+AR(7)+" على الأقل للاستخراج وحتى "+AR(LAB_HL.MAXW)+" فترة، والفترة التالية تكتمل عند زمن "+AR((smp.nextWin+1)*LAB_HL.DT)+" ثانية من زمن تشغيل هذه العينة. ","The run is going: recorded intervals "+smp.rows.length+" of at least 7 for the extraction and up to "+LAB_HL.MAXW+", and the next interval completes at "+((smp.nextWin+1)*LAB_HL.DT)+" seconds of this sample's run time. "))
      +T("الطاقة ","The power is ")+(b.power?T("مشغّلة","ON"):T("مطفأة، وإطفاؤها يجمد زمن التجربة","OFF, and switching it off freezes experiment time"))+T("، والعينات المكتملة "," , and completed samples are ")+done+T(" من 3، والعينة المعتمدة عند الإنهاء هي قيد القياس الآن."," of 3, and the sample adopted at the finish is the one in use now.");
  };
  const paintAll=()=>{paintScene();paintState();paintHl2Data(session);};
  session._hl2Paint=paintAll;
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    hl2Sync(session);
    if(session.sw)session.sw.reset();
    paintAll();
    const smp=hl2Sample(b);
    hint.textContent=T("ركّبت العينة ","You fitted sample ")+names[ix]+T(": خلفيتها "," : its background is ")+(smp.bgMeas?T("مقاسة ومحفوظة معها","measured and preserved with it"):T("غير مقاسة بعد، فابدأ بالخطوة التمهيدية","not measured yet, so begin with the preliminary step"))+T("، وفتراتها المسجلة "," , and its recorded intervals are ")+smp.rows.length+T(" محفوظة كما تركتها، وعمر نصفها خاص بها وحدها ومخفي حتى استخراجها. بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا. صُفّرت الساعة، فشغّلها من جديد: زمن تشغيل هذه العينة يبدأ من الصفر في كل زيارة، وفترتها التالية تُسجَّل حين تتجاوز الساعة نهاية تلك الفترة."," preserved exactly as you left them, and its half-life is its own alone, hidden until its extraction. The data of the other samples are preserved exactly as they are and never mix. The watch was reset, so start it again: the run time of this sample starts from zero at each visit, and its next interval is recorded once the watch passes the end of that interval.");
  };
  const togglePower=()=>{
    b.power=!b.power;
    b.kbd="pwr";
    paintAll();
    hint.textContent=b.power
      ?T("الطاقة مشغّلة: شاشة العدّاد مضيئة وتجمع حين تدور الساعة.","The power is on: the counter screen is lit and accumulates while the watch runs.")
      :T("الطاقة مطفأة: العدّاد مظلم ولا تسجيل، وزمن التجربة مجمد حتى لا تضيع فترة من غير عدّ، حتى تشغّلها من مفتاحها على وحدة العدّاد.","The power is off: the counter is dark, recording is disabled, and experiment time is frozen so no interval passes uncounted, until you switch it on at its rocker on the counter unit.");
  };
  const expose=()=>{
    b.kbd="castle";
    const smp=hl2Sample(b);
    if(b.phase!=="bg"){paintAll();hint.textContent=T("العينة مكشوفة أصلًا وتضمحل على ساعة تشغيلها: اترك الساعة تعمل وسجّل كل فترة حين تكتمل.","The sample is already exposed and decaying on its run clock: leave the watch running and record each interval as it completes.");return;}
    if(!smp.bgMeas){paintAll();hint.textContent=T("القلعة تبقى على العينة حتى تقيس خلفيتها: الخلفية تُقاس أولًا دائمًا وهي محجوبة، لأن كل عدد لاحق يشملها ويجب طرحها منه. شغّل الساعة 60 ثانية من زمن التجربة وأوقفها ثم سجّل عدّ الخلفية.","The castle stays over the sample until you measure its background: the background is always measured first while it is shielded, because every later count includes it and it must be subtracted. Run the watch for 60 seconds of experiment time, stop it, then record the background count.");return;}
    smp.phase="main";smp.nextWin=0;
    hl2Sync(session);
    if(session.sw)session.sw.reset();
    paintAll();
    hint.textContent=T("كشفت القلعة عن العينة وبدأ التشغيل: شغّل ساعة الإيقاف الآن واتركها تعمل طوال التشغيل، فهي ساعة اضمحلال هذه العينة. كل 15 ثانية من زمن التجربة تكتمل فترة على شريط الفترات، وسجّل كل فترة مكتملة بالترتيب من زر التسجيل.","The castle is lifted off the sample and the run has started: start the stopwatch now and leave it running for the whole run, because it is the decay clock of this sample. Every 15 seconds of experiment time completes one interval on the interval strip, and record each completed interval in order with the record button.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#hl2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#hl2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a tap. Taps act at pointerdown themselves, and hit
     areas cover the whole drawing of each control: the tray
     rows, the power rocker and the lead castle in both of
     its positions (down over the vial, or lifted on its
     hoist), the vial itself counting as part of the castle
     control. */
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/HL2_GEO.W,r.height/HL2_GEO.H);
    const ox=(r.width-HL2_GEO.W*sc)/2,oy=(r.height-HL2_GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e);
    if(p.x>=14&&p.x<=314&&p.y>=44&&p.y<=125){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-44)/28)));
      b.kbd="s"+row;
      if(row!==(b.ix||0))fitSample(row);else paintAll();
      return;
    }
    if(p.x>=580&&p.x<=692&&p.y>=44&&p.y<=106){togglePower();return;}
    const smp=hl2Sample(b),shield=smp.phase==="bg";
    const cy0=shield?296:170,cy1=shield?444:234;
    if(p.x>=352&&p.x<=468&&p.y>=cy0&&p.y<=cy1){expose();return;}
    if(p.x>=380&&p.x<=440&&p.y>=336&&p.y<=452){expose();return;}
  });
  const sceneBox=q("#hl2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       horizontal arrows move the selection between the tray
       samples, the power rocker and the lead castle (the
       selected control carries the dashed teal frame), and
       Enter or Space operates the selected control. */
    const order=["s0","s1","s2","pwr","castle"];
    let ix=order.indexOf(b.kbd||"castle");if(ix<0)ix=4;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      ix=(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length;
      b.kbd=order[ix];
      paintAll();return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.kbd==="pwr")togglePower();
      else if(b.kbd==="castle")expose();
      else if(b.kbd&&b.kbd.charAt(0)==="s")fitSample(+b.kbd.charAt(1));
    }
  });
  q("#hl2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها من مفتاحها على وحدة العدّاد أولًا، فمن غير طاقة العدّاد مظلم ولا تسجيل، وزمن التجربة مجمد حتى لا تضيع فترة من غير عدّ.","The power is off: switch it on at its rocker on the counter unit first; with no power the counter is dark, recording is disabled, and experiment time is frozen so no interval passes uncounted.");return;}
    if(!session.sw)return;
    const smp=hl2Sample(b);
    if(b.phase==="bg"){
      if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة الخلفية، ثم سجّل.","Stop the stopwatch first at the end of the background interval, then record.");return;}
      const t=session.sw.value();
      if(!(t>=LAB_HL.TMIN)){hint.textContent=T("عدّ الخلفية لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(t.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. الخلفية تُطرح من كل فترة لاحقة، ومعدّلها من عدّ قصير يتأرجح بتقريب العدد الصحيح وحده فيشوّه كل عدد مصحح، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The background count has not completed the stated counting interval: the stopwatch reads "+t.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. The background is subtracted from every later interval, and its rate from a short count swings on integer rounding alone and would distort every corrected count, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.");return;}
      /* Single source: the recorded count is the very number
         the counter screen displays, and the rate is computed
         from the stored time at the watch least count of
         0.1 s, the same time the bench displays. */
      const N=hl2Count(session);
      if(!(N>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
      const tq=+t.toFixed(1);
      smp.bgMeas={N:N,t:tq,rate:N/tq};
      hl2Sync(session);
      session.sw.reset();
      paintAll();
      hint.textContent=T("سُجّلت خلفية هذه العينة من عدّك وزمنك: "+AR((smp.bgMeas.rate*LAB_HL.DT).toFixed(1))+" عدّ في الفترة الواحدة، وستُطرح من كل فترة. الآن المس قلعة الرصاص في المشهد لكشف العينة وبدء تشغيلها.","Background of this sample recorded from your count and your time: "+(smp.bgMeas.rate*LAB_HL.DT).toFixed(1)+" counts per interval, and it will be subtracted from every interval. Now tap the lead castle in the scene to expose the sample and start its run.");
      return;
    }
    const k=smp.nextWin;
    if(k>=LAB_HL.MAXW){hint.textContent=T("اكتملت الفترات العشرون كلها لهذه العينة: انزل إلى الرسم والاستخراج أسفل مساحة العمل.","All twenty intervals of this sample are complete: go down to the graph and extraction below the workspace.");return;}
    if(Math.floor(session.sw.value()/LAB_HL.DT)<=k){hint.textContent=T("الفترة رقم "+AR(k+1)+" لم تكتمل بعد: اكتمالها عند زمن "+AR((k+1)*LAB_HL.DT)+" ثانية من زمن التجربة على شريط الفترات، فانتظر اكتمالها على ساعة الإيقاف ثم سجّل.","Interval number "+(k+1)+" has not completed yet: it completes at "+((k+1)*LAB_HL.DT)+" seconds of experiment time on the interval strip, so wait for it to complete on the stopwatch, then record.");return;}
    const raw=hlWinRaw(b,k);
    /* Stored at exactly the displayed precision (corrected
       count to 0.1, its logarithm to 0.001), so the fit in
       the extraction runs on the very numbers in the table. */
    const corr=+(raw-smp.bgMeas.rate*LAB_HL.DT).toFixed(1);
    smp.rows.push({k:k,t:+(LAB_HL.DT*k+LAB_HL.DT/2).toFixed(1),raw:raw,corr:corr,ln:+Math.log(corr).toFixed(3)});
    smp.nextWin++;
    hl2Sync(session);
    paintAll();
    hint.textContent=T("سُجّلت الفترة "+AR(k+1)+" في جدول هذه العينة بعددها الخام "+AR(raw)+" وعددها المصحح "+AR(corr.toFixed(1))+" ولوغاريتمه، وهي القيم الواقفة نفسها على الشاشة والساعة. اترك الساعة تعمل وسجّل الفترة التالية حين تكتمل على شريط الفترات.","Interval "+(k+1)+" is recorded in the table of this sample with its raw count "+raw+", its corrected count "+corr.toFixed(1)+" and its logarithm, being the standing values themselves on the screen and the watch. Leave the watch running and record the next interval when it completes on the interval strip.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: it
     keeps the stopwatch display and the accumulating counter
     honest to the same experiment clock, and it freezes
     experiment time while the power is off, exactly as the
     shipped bench did, so no interval passes uncounted. */
  let lastKey="";
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw){
      if(!b.power&&session.sw.isRunning()&&typeof session.sw.stop==="function")session.sw.stop();
      session.sw.update();
    }
    const key=(b.power?1:0)+"|"+b.phase+"|"+hl2Count(session)+"|"+Math.floor((session.sw?session.sw.value():0));
    if(key!==lastKey){lastKey=key;paintScene();paintState();}
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintHl2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#hl2TblPanel"),pD=stage.querySelector("#hl2Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=hl2Sample(b),ex=hl2Extract(smp),rows=smp.rows;
  const names=["A","B","C"];
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول العينة ","Table of sample ")}<b>Sample ${names[b.ix||0]}</b>${T(". كل صف يُختم بزمن منتصف فترته، وبعددها الخام كما جمعه العدّاد، وبعددها المصحح بخلفية هذه العينة المقاسة، وبلوغاريتم العدد المصحح، وكلها عند دقة العرض نفسها على الشاشة."," . Every row is stamped with its interval midpoint time, with its raw count as the counter accumulated it, with its count corrected by the measured background of this sample, and with the logarithm of the corrected count, all at the same displayed precision as on the screen.")}</p>`;
  if(smp.bgMeas)th+=`<p class="small" style="margin:8px 0 0">${T("الخلفية التي قستها لهذه العينة في الخطوة التمهيدية: ","Your background for this sample from the preliminary step: ")}<b dir="ltr">${smp.bgMeas.N} cts / ${smp.bgMeas.t.toFixed(1)} s</b>${T("، أي "," , that is ")}<b dir="ltr">${(smp.bgMeas.rate*LAB_HL.DT).toFixed(1)} counts</b>${T(" في الفترة الواحدة، مطروحة من كل صف بالأسفل."," per interval, subtracted from every row below.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا فترات بعد لهذه العينة: أكمل الخطوة التمهيدية، والمس القلعة لكشف العينة، وشغّل ساعة الإيقاف، وسجّل كل فترة مكتملة.","No intervals yet for this sample: complete the preliminary step, tap the castle to expose the sample, run the stopwatch, and record each completed interval.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.raw}</td><td dir="ltr">${r.corr.toFixed(1)}</td><td dir="ltr">${r.ln.toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-hl2del="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("زمن منتصف الفترة t (ث)","Interval midpoint time t (s)")}</th><th>${T("العدد الخام","Raw count")}</th><th>${T("العدد المصحح","Corrected count")}</th><th>${T("لوغاريتم العدد المصحح ln N","ln of corrected count, ln N")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="hl2ClearSample" style="margin-top:8px;min-height:44px">${T("مسح فترات هذه العينة والبدء من جديد","Clear the intervals of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-hl2del]").forEach(x=>{x.onclick=()=>{
    smp.rows.splice(+x.dataset.hl2del,1);
    smp.rows.forEach((r,j)=>{r.k=j;});
    smp.nextWin=smp.rows.length;
    hl2Sync(session);
    if(session._hl2Paint)session._hl2Paint();
  };});
  const clr=pT.querySelector("#hl2ClearSample");
  if(clr)clr.onclick=()=>{smp.rows.length=0;smp.nextWin=0;hl2Sync(session);if(session._hl2Paint)session._hl2Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Sample ${names[b.ix||0]}</h3>`;
  if(!ex.ok){
    out+=ex.fitFail
      ?`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خط استخراج صالحًا. راجع الجدول واحذف أي صف غير منطقي ثم سجّل من جديد.","The current readings do not give a usable extraction line. Review the table, delete any row that looks wrong, and record again.")}</p>`
      :`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل بيانات هذه العينة. الناقص الآن: ","The graph and extraction unlock when the data of this sample is complete. Still missing: ")}${T("فترات مسجلة من البداية: "+AR(ex.n)+" من "+AR(7),"recorded intervals from the start: "+ex.n+" of 7")}.</p>`;
    pD.innerHTML=out;return;
  }
  out+=labPlot12(rows.map(r=>({x:r.t,y:r.ln})),{prefix:"hl2G",aria:T("رسم لوغاريتم العدد المصحح مقابل زمن التجربة من قراءاتك مع خط أفضل مطابقة","Graph of ln corrected count against experiment time from your readings with the best fit line"),xTitle:T("زمن التجربة t (ث)","Experiment time t (s)"),yTitle:"ln N",zeroX:true,fit:ex.fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  out+=`<p class="lab-eq" dir="ltr">ln N = ${ex.fit.slope.toFixed(4)} · t ${ex.fit.inter<0?"-":"+"} ${Math.abs(ex.fit.inter).toFixed(3)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط اللوغاريتم الذي قسته","Slope of your logarithm line")}</span><b dir="ltr">${ex.fit.slope.toFixed(4)} /s</b></div>
     <div class="lab-xrow"><span>${T("ثابت الاضمحلال الذي قسته λ يساوي مقدار الميل","Your decay constant λ, the magnitude of the slope")}</span><b dir="ltr">${ex.lamHat.toFixed(4)} /s</b></div>
     <div class="lab-xrow"><span>${T("ثابت الاضمحلال المقبول لهذه العينة","Accepted decay constant of this sample")}</span><b dir="ltr">${ex.lamAcc.toFixed(4)} /s</b></div>
     <div class="lab-xrow"><span>${T("عمر النصف الذي قسته: ln2 على λ","Your half-life: ln 2 over λ")}</span><b dir="ltr">${ex.thHat.toFixed(1)} s</b></div>
     <div class="lab-xrow"><span>${T("عمر النصف المقبول لهذه العينة","Accepted half-life of this sample")}</span><b dir="ltr">${smp.TH} s</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ عمر النصف","Percentage error of the half-life")}</span><b dir="ltr">${ex.err.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="hl2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const e2=hl2Extract(ss);
    return "Sample "+names[i2]+": "+(e2.ok?T("مكتملة، عمر نصفها ","complete, its half-life is ")+e2.thHat.toFixed(1)+T(" ث بخطأ "," s with an error of ")+e2.err.toFixed(2)+"%":T("فترات ","intervals ")+e2.n+"/7");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#hl2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "تابعت اضمحلال عينة مشعة بنفسك بالعينة "+names[b.ix||0]+": قست خلفيتها أولًا في خطوة تمهيدية والعينة محجوبة بقلعة الرصاص فوجدتها "+AR((smp.bgMeas.rate*LAB_HL.DT).toFixed(1))+" عدّ في الفترة، ثم لمست القلعة فكشفت العينة وسجّلت عدد "+AR(rows.length)+" فترات متساوية من 15 ثانية على ساعة التجربة، كل فترة بعددها الخام والمصحح بخلفيتها. ورسم لوغاريتم العدد المصحح مقابل الزمن استقام على خط ميله "+AR(ex.fit.slope.toFixed(4))+" في الثانية، فجاء ثابت اضمحلالك "+AR(ex.lamHat.toFixed(4))+" وعمر نصفك "+AR(ex.thHat.toFixed(1))+" ثانية مقابل المقبول "+AR(smp.TH)+" ثانية، بنسبة خطأ "+AR(ex.err.toFixed(1))+"٪. الدرس: الاضمحلال الأسي ينصّف الباقي كل عمر نصف مهما كان الباقي، واللوغاريتم هو ما يحوّل هذا التنصيف المتكرر إلى خط مستقيم ميله ثابت الاضمحلال نفسه.",
      "You followed the decay of a radioactive sample yourself, with sample "+names[b.ix||0]+": you measured its background first in a preliminary step with the sample shielded by the lead castle and found "+(smp.bgMeas.rate*LAB_HL.DT).toFixed(1)+" counts per interval, then you tapped the castle to expose the sample and recorded the counts of "+rows.length+" equal intervals of 15 seconds on the experiment clock, each with its raw count and its count corrected by its background. Your graph of ln corrected count against time straightened onto a line of slope "+ex.fit.slope.toFixed(4)+" per second, giving your decay constant as "+ex.lamHat.toFixed(4)+" and your half-life as "+ex.thHat.toFixed(1)+" seconds against the accepted "+smp.TH+" seconds, a percentage error of "+ex.err.toFixed(1)+"%. The lesson: exponential decay halves whatever remains every half-life, however much remains, and the logarithm is what turns that repeated halving into a straight line whose slope is the decay constant itself.");
    completeExp(session.exp,ex.score,explain);
  };
}
