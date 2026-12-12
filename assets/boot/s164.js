
"use strict";
/* ============================================================
   NUCLEAR ROUND N1 (2026-12-06): Experiments 36 and 41
   REBUILT to the flagship realistic bench paradigm, in the
   pattern of Experiments 37, 38 and 39. ONE unified
   workspace drawn as real equipment; DIRECT MANIPULATION
   ONLY (the detector arm is dragged by hand around the
   protractor in Exp 36, the source carriage is dragged by
   hand along the centimetre rail in Exp 41, the lead
   shutter is tapped on its drawn cover, power is a drawn
   rocker on the counter unit); NO HTML sliders and NO typed
   input fields for physical quantities anywhere. The table
   sits behind the table button inside the workspace; the
   graphs and the extraction sit BELOW the workspace and
   update on their own.

   REGISTRATION PROOF (checked in the built page before this
   rebuild): LAB_DEFS[36] and LAB_DEFS[41] both exist, are
   method-form (init(session){...}, not a return-style init),
   carry full Arabic and English five-part instructions
   (aim, idea, steps, extract, watch), and their builders
   were registered (LAB_BENCH_BUILDERS[36]=buildRuBench,
   LAB_BENCH_BUILDERS[41]=buildGmBench). This block replaces
   both descriptors and both builders with the rebuilt
   ru2/gm2 pair below; no other experiment is touched.

   SINGLE SOURCE OF TRUTH (the Experiment 34 rule): every
   physical constant stays in the ONE shipped definition
   (LAB_RU for Exp 36, LAB_GM for Exp 41: generator sets,
   the 60 s stated interval, the TMIN gate, the time scale,
   the model ratio), and every measurement-geometry value
   of the new workspaces is defined EXACTLY ONCE in RU2_GEO
   / GM2_GEO below, read alike by the scene drawing, the
   pointer conversion, the panel displays and the row
   stamps. Values are kept at full internal precision; the
   only rounding is the shipped one (the watch reading to
   its 0.1 s least count, the count to an integer, the angle
   to the protractor's 1 degree, the distance to the rail's
   1 cm), and the recorded value is always the standing
   displayed value.

   SAMPLES RULE: Exp 36's measured unknown is the source
   constant C of LAB_RU.Cset [2.2, 2.6, 3.0]; the tray holds
   THREE source-and-foil sets, sample 1 carrying exactly the
   C the shipped generator dealt at init and the other two
   the remaining distinct C values, clearly separated.
   Exp 41's measured unknowns are the background B and the
   source constant K of LAB_GM.Bset [24, 30, 36] and
   LAB_GM.Kset [72000, 84000, 96000]; the tray holds THREE
   Co-60 sources, sample 1 carrying exactly the (B, K) pair
   the shipped generator dealt at init and the other two
   the remaining distinct B and K values paired in set
   order, clearly separated. Each sample keeps its own
   preserved table, graphs and extraction (and, in Exp 41,
   its own measured background); completing ONE sample
   satisfies the goal of each experiment.

   DECLARED MODEL CHANGES: none to any generator, gate,
   tolerance or scoring formula. The paradigm changes are
   interaction only: (a) Exp 36's HTML angle slider and its
   animated arm swing become a direct hand drag of the drawn
   detector arm plus in-scene +/-1 degree fine pads (the arm
   now stands where the hand leaves it, so the shipped
   "arm still turning" refusal has no state to refuse; the
   angle-change watch reset, the full-interval gate and the
   angle stamp are exactly the shipped ones); (b) Exp 41's
   HTML distance slider becomes a direct hand drag of the
   drawn source carriage plus in-scene +/-1 cm fine pads;
   the shutter slide animation, its timing LAB_GM.SHUT and
   every gate are exactly the shipped ones.
   ============================================================ */

/* ================= EXP 36: RUTHERFORD (ru2) ================= */
/* The ONE reading geometry of the rebuilt Exp 36 bench:
   the protractor centre and radius in the 720x640 workspace.
   The scene drawing (scale, arm, detector head), the drag
   pointer conversion and the angle window all read these
   same numbers, so the angle the hand draws is the angle
   the window shows and the record stamps. */
const RU2_GEO={cx:360,cy:352,R:176,W:720,H:640};
function ru2Sample(b){return b.samples[b.ix||0];}
function ru2WatchT(session){return session.sw?Math.round(session.sw.value()*10)/10:0;}
function ru2Count(session){
  const b=session.bench;
  if(!b.power)return 0;
  return ruCountAt(b,ru2WatchT(session));
}
function ru2Extract(smp){
  const rows=smp.rows;
  const distinct=new Set(rows.map(r=>r.th)).size;
  const r20=rows.find(r=>r.th===20),r40=rows.find(r=>r.th===40);
  const miss=[];
  if(distinct<6)miss.push({k:"n",v:distinct});
  if(!r20)miss.push({k:"a20"});
  if(!r40)miss.push({k:"a40"});
  if(miss.length)return {ok:false,miss:miss,distinct:distinct};
  const logRows=rows.map(r=>({x:Math.log10(Math.sin(r.th*Math.PI/360)),y:Math.log10(r.rate)}));
  const fit=labFit(logRows,"x","y");
  if(!fit)return {ok:false,miss:[{k:"fit"}],distinct:distinct};
  const slope=fit.slope;
  const errS=Math.abs(slope+4)/4*100;
  const ratioHat=r20.rate/r40.rate;
  const errR=Math.abs(ratioHat-LAB_RU.RATIO)/LAB_RU.RATIO*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(errS+errR)/2)));
  return {ok:true,distinct:distinct,logRows:logRows,fit:fit,slope:slope,errS:errS,ratioHat:ratioHat,errR:errR,score:score};
}
function ru2SceneInner(b,count){
  const G=RU2_GEO,rad=d=>d*Math.PI/180;
  const smp=ru2Sample(b),th=b.ang;
  const names=["A","B","C"];
  /* ----- samples tray (top left) ----- */
  let tray=`<rect x="14" y="14" width="300" height="118" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="36">${T("مجموعات المصدر والرقاقة (المس مجموعة لتركيبها)","SOURCE AND FOIL SETS (tap a set to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const y=44+i*28,sel=i===(b.ix||0),ex=ru2Extract(ss);
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="var(--amber)" opacity="${sel?0.22:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
    if(b.kbd==="s"+i)tray+=`<rect x="19" y="${y-3}" width="290" height="31" rx="9" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    tray+=`<circle cx="38" cy="${y+12.5}" r="6" fill="#f59e0b" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="50" y="${y+17}">Set ${names[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="298" y="${y+17}" text-anchor="end">${sel?T("قيد القياس الآن","IN USE NOW"):ex.ok?T("مكتملة ✓","COMPLETE ✓"):T("صفوف ","ROWS ")+ss.rows.length}</text>`;
  });
  /* ----- counter unit (top right) with its power rocker ----- */
  const lamp=!b.power?"#475569":"#57e389";
  let unit=`<rect class="b13-body" x="330" y="14" width="376" height="118" rx="10"/>
   <rect class="b13-shade" x="330" y="14" width="376" height="16" rx="10"/>
   ${b14Screw(342,26)}${b14Screw(694,26)}
   <text class="ins-num-sm" x="518" y="27" text-anchor="middle">ALPHA COUNTER</text>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="#0b1a21"/>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text x="455" y="76" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:24px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?count:"–––"}</text>
   <text x="556" y="76" text-anchor="end" style="fill:#9fd8bb;font-size:9px;font-weight:700">cts</text>
   <circle cx="360" cy="108" r="5" fill="${lamp}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="372" y="112">${!b.power?"OFF":"READY"}</text>
   <text class="ins-num" x="470" y="112" text-anchor="middle" dir="ltr">θ = ${th}°</text>
   <rect x="580" y="44" width="112" height="62" rx="8" fill="var(--surface)" stroke="${b.kbd==="pwr"?"#0d9488":"var(--line)"}" stroke-width="${b.kbd==="pwr"?2:1.2}" ${b.kbd==="pwr"?"stroke-dasharray=\"5 4\"":""}/>
   <rect x="592" y="54" width="88" height="26" rx="6" fill="${b.power?"#57e389":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="636" y="71" text-anchor="middle">${b.power?"ON":"OFF"}</text>
   <text class="ins-num-sm" x="636" y="98" text-anchor="middle">${T("مفتاح الطاقة (المسه)","POWER (tap it)")}</text>`;
  /* ----- source, collimator and beam ----- */
  let beam=`<rect class="b13-body" x="18" y="330" width="72" height="44" rx="7"/>
   <rect class="b13-shade" x="18" y="330" width="72" height="12" rx="7"/>
   ${b14Screw(27,352)}${b14Screw(81,352)}
   <circle cx="52" cy="352" r="5" fill="#fbbf24" stroke="var(--ink)" stroke-width="1.2" opacity="${b.power?1:0.3}"/>
   <text class="ins-num-sm" x="54" y="318" text-anchor="middle">${T("مصدر ألفا","alpha source")}</text>
   <rect class="ins-metal" x="90" y="340" width="150" height="24" rx="3"/>
   <rect x="90" y="347" width="150" height="10" fill="var(--surface2)" opacity="0.6"/>
   <rect class="ins-metal" x="128" y="334" width="5" height="13"/><rect class="ins-metal" x="128" y="357" width="5" height="13"/>
   <rect class="ins-metal" x="176" y="334" width="5" height="13"/><rect class="ins-metal" x="176" y="357" width="5" height="13"/>
   <rect class="ins-metal" x="238" y="343" width="12" height="18" rx="2"/>
   <text class="ins-num-sm" x="165" y="328" text-anchor="middle">${T("مواسير التوازي","collimator")}</text>
   <line x1="96" y1="352" x2="${G.cx}" y2="352" stroke="#fbbf24" stroke-width="2.6" opacity="${b.power?0.8:0.15}"/>
   <line x1="${G.cx}" y1="352" x2="700" y2="352" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.7"/>`;
  /* ----- protractor scale ----- */
  let arc="";
  for(let a=0;a<=60;a+=5){
    const c=Math.cos(rad(a)),s=Math.sin(rad(a));
    const r1=a%10===0?G.R-13:G.R-7;
    arc+=`<line x1="${(G.cx+r1*c).toFixed(1)}" y1="${(G.cy-r1*s).toFixed(1)}" x2="${(G.cx+G.R*c).toFixed(1)}" y2="${(G.cy-G.R*s).toFixed(1)}" class="${a%10===0?"ins-tick-l":"ins-tick"}"/>`;
    if(a%10===0)arc+=`<text class="ins-num-sm" x="${(G.cx+(G.R+18)*c).toFixed(1)}" y="${(G.cy-(G.R+18)*s+3).toFixed(1)}" text-anchor="middle">${a}</text>`;
  }
  let scale=`<path d="M ${G.cx+G.R+14} ${G.cy} A ${G.R+14} ${G.R+14} 0 0 0 ${(G.cx+(G.R+14)*Math.cos(rad(64))).toFixed(1)} ${(G.cy-(G.R+14)*Math.sin(rad(64))).toFixed(1)}" fill="none" stroke="var(--surface2)" stroke-width="30"/>
   ${arc}
   <text class="ins-num-sm" x="560" y="215" text-anchor="middle">${T("تدريج زاوية التشتت (درجة)","scattering angle scale (deg)")}</text>`;
  /* ----- foil and detector arm ----- */
  const hx=G.cx+G.R*Math.cos(rad(th)),hy=G.cy-G.R*Math.sin(rad(th));
  let arm=`<line x1="${G.cx}" y1="${G.cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#fbbf24" stroke-width="2.4" opacity="${b.power?0.85:0.2}"/>
   <circle cx="${G.cx}" cy="${G.cy}" r="30" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
   <rect class="ins-metal" x="${G.cx-4}" y="${G.cy+28}" width="8" height="26"/>
   <rect class="b13-body" x="${G.cx-19}" y="${G.cy+52}" width="38" height="9" rx="3"/>
   <rect x="${G.cx-3}" y="${G.cy-26}" width="6" height="52" fill="#f59e0b" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num-sm" x="${G.cx-44}" y="${G.cy+46}" text-anchor="end">${T("رقاقة الذهب","gold foil")}</text>
   <g transform="rotate(${(-th).toFixed(1)} ${G.cx} ${G.cy})">
     <rect class="ins-metal" x="${G.cx+8}" y="${G.cy-5}" width="${G.R-26}" height="10" rx="4"/>
     <line x1="${G.cx+G.R-18}" y1="${G.cy}" x2="${G.cx+G.R+16}" y2="${G.cy}" stroke="var(--amber)" stroke-width="3"/>
     <rect x="${G.cx+G.R-24}" y="${G.cy-8}" width="6" height="16" fill="#fbbf24" stroke="var(--ink)" stroke-width="0.8"/>
     <rect class="b13-body" x="${G.cx+G.R-20}" y="${G.cy-16}" width="38" height="32" rx="6"/>
     <rect class="b13-shade" x="${G.cx+G.R-20}" y="${G.cy-16}" width="38" height="9" rx="6"/>
     ${b14Screw(G.cx+G.R-11,G.cy)}${b14Screw(G.cx+G.R+9,G.cy)}
   </g>
   ${b.kbd==="arm"?`<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="30" fill="none" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="6 4"/>`:""}
   <circle class="ins-hub" cx="${G.cx}" cy="${G.cy}" r="6"/>
   <text class="ins-num-sm" x="${(G.cx+(G.R-52)*Math.cos(rad(th))).toFixed(1)}" y="${(G.cy-(G.R-52)*Math.sin(rad(th))+22).toFixed(1)}" text-anchor="middle">${T("الكاشف: اسحب ذراعه بيدك","detector: drag its arm by hand")}</text>`;
  /* ----- angle window and fine pads ----- */
  let pads=`<rect x="330" y="548" width="200" height="60" rx="8" fill="#0b1a21"/>
   <rect x="330" y="548" width="200" height="60" rx="8" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text x="430" y="572" text-anchor="middle" style="fill:#9fd8bb;font-size:9px;font-weight:700">ANGLE · θ</text>
   <text x="430" y="598" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:19px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?("θ = "+th+"°"):"OFF"}</text>
   <rect x="544" y="548" width="76" height="60" rx="8" fill="var(--surface)" stroke="${b.kbd==="padM"?"#0d9488":"var(--line)"}" stroke-width="${b.kbd==="padM"?2:1.2}" ${b.kbd==="padM"?"stroke-dasharray=\"5 4\"":""}/>
   <text class="ins-num" x="582" y="585" text-anchor="middle" dir="ltr">− 1°</text>
   <rect x="628" y="548" width="76" height="60" rx="8" fill="var(--surface)" stroke="${b.kbd==="padP"?"#0d9488":"var(--line)"}" stroke-width="${b.kbd==="padP"?2:1.2}" ${b.kbd==="padP"?"stroke-dasharray=\"5 4\"":""}/>
   <text class="ins-num" x="666" y="585" text-anchor="middle" dir="ltr">+ 1°</text>
   <text class="ins-num-sm" x="624" y="626" text-anchor="middle">${T("وسادتا الضبط الدقيق: كل ضغطة درجة واحدة، وتعمل عند الضغط نفسه","Fine step pads: one tap is 1°, applied at the press itself")}</text>
   <text class="ins-lc" x="180" y="580" text-anchor="middle">${T("الزاوية الواقفة على التدريج لأقرب درجة واحدة","The standing angle on the scale, to the nearest 1°")}</text>
   <text class="ins-lc" x="180" y="600" text-anchor="middle">${T("وهي الزاوية التي تُختم على كل صف","is the angle stamped on every row")}</text>
   <rect class="b13-bench" x="0" y="634" width="720" height="6"/>`;
  return tray+unit+beam+scale+arm+pads;
}
function buildRu2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  /* Migrate a bench saved by the previous build (one source
     constant, slider control) into the samples shape: the
     saved constant becomes sample 1 with its rows, and the
     other two samples carry the remaining distinct constants
     of the generator set. */
  if(!Array.isArray(b.samples)){
    const C1=b.C!=null?b.C:LAB_RU.Cset[0];
    const rest=LAB_RU.Cset.filter(v=>v!==C1);
    b.samples=[{C:C1,rows:(session.rows||[]).slice()},{C:rest[0],rows:[]},{C:rest[1],rows:[]}];
    b.ix=0;b.tblOpen=false;b.sel="arm";b.kbd="arm";
    if(b.ang===undefined)b.ang=20;
    delete b.armAng;delete b.armFrom;delete b.armTo;delete b.armT0;delete b.armDur;delete b.armTurn;delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.kbd)b.kbd="arm";
  if(b.ang===undefined)b.ang=20;
  const smp0=ru2Sample(b);
  b.C=smp0.C;
  session.rows=smp0.rows;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_RU.SCALE);
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="ru2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="ru2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل رذرفورد: المس مجموعة مصدر ورقاقة على الصينية لتركيبها، والمس مفتاح الطاقة على وحدة العدّاد، واسحب ذراع الكاشف بيدك حول المنقلة حتى تقف على زاويتك على التدريج المطبوع أو اضبطها بوسادتي الخطوة ±1°، واقرأ الزاوية الواقفة في نافذة الزاوية والعدد على شاشة العدّاد، واستخدم الأسهم الأفقية لاختيار العنصر والرأسية لضبطه والإدخال لتشغيله","The Rutherford workspace: tap a source and foil set on the tray to fit it, tap the power rocker on the counter unit, drag the detector arm by hand around the protractor until it stands on your angle on the printed scale or refine it with the ±1° step pads, read the standing angle in the angle window and the count on the counter screen, and use the horizontal arrow keys to choose a control, the vertical arrows to adjust it, and Enter to operate it")}"><svg id="ru2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("جهاز رذرفورد واقعي: صينية عليها ثلاث مجموعات مصدر ورقاقة، ووحدة عدّاد ألفا رقمية بمفتاح طاقة، ومصدر ألفا بمواسير توازٍ، ورقاقة ذهب عند مركز منقلة درجات مطبوعة، وكاشف على ذراع تُسحب باليد، ونافذة زاوية ووسادتا خطوة ±1°","A realistic Rutherford apparatus: a tray with three source and foil sets, a digital alpha counter unit with a power rocker, an alpha source with a collimator, a gold foil at the centre of a printed degree protractor, a detector on a hand dragged arm, an angle window and ±1° step pads")}"></svg></div>
   <div id="ru2Sw" style="margin-top:10px"></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="ru2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="ru2Rec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="ru2Hint"></p>
   <div id="ru2TblPanel" style="display:none"></div>
   <div id="ru2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ru2Hint");
  const svg=q("#ru2Svg");
  if(session.sw)q("#ru2Sw").appendChild(session.sw.el);
  const names=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=ru2SceneInner(b,ru2Count(session));};
  const paintState=()=>{
    const smp=ru2Sample(b),ex=ru2Extract(smp);
    const done=b.samples.filter(ss=>ru2Extract(ss).ok).length;
    const tb=q("#ru2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+smp.rows.length+")";
    const rb=q("#ru2Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل هذا العدّ (الزاوية والزمن والعدد والمعدّل)","Record this count (angle, time, count and rate)");
    const stx=q("#ru2State");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("المجموعة قيد القياس: ","The set in use: ")+names[b.ix||0]+T(" من 3 على الصينية، ثابت مصدرها مخفي حتى استخراجها. الكاشف الآن واقف عند "," of 3 on the tray, its source constant hidden until its extraction. The detector now stands at ")+b.ang+T("° على التدريج، والطاقة ","° on the scale, the power is ")+(b.power?T("مشغّلة","ON"):T("مطفأة","OFF"))+T(". فترة العدّ المعلنة 60 ثانية من زمن التجربة بمقياس مضغوط معلن: كل ثانية حقيقية تساوي 10 ثوانٍ من زمن التجربة، وساعة الإيقاف تعرض زمن التجربة نفسه. زوايا هذه المجموعة المسجلة ", ". The stated counting interval is 60 seconds of experiment time on a declared compressed scale: one real second equals 10 experiment seconds, and the stopwatch displays experiment time itself. Recorded angles of this set are ")+ex.distinct+T(" من 6 على الأقل وبينها 20° و40° حتمًا للاستخراج، والمجموعات المكتملة "," of at least 6, necessarily including 20 and 40 degrees for the extraction, and completed sets are ")+done+T(" من 3، والمجموعة المعتمدة عند الإنهاء هي قيد القياس الآن."," of 3, and the set adopted at the finish is the one in use now.");
  };
  const paintAll=()=>{paintScene();paintState();paintRu2Data(session);};
  session._ru2Paint=paintAll;
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    const sm=ru2Sample(b);
    b.C=sm.C;
    session.rows=sm.rows;
    if(session.sw)session.sw.reset();
    paintAll();
    hint.textContent=T("ركّبت مجموعة ","You fitted set ")+names[ix]+T(": صفوفها المسجلة "," : its recorded rows are ")+sm.rows.length+T(" محفوظة كما تركتها، وثابت مصدرها خاص بها وحدها ومخفي حتى استخراجها. بيانات المجموعات الأخرى محفوظة كما هي ولا تتداخل أبدًا. صُفّرت الساعة لعدّ جديد بهذه المجموعة."," preserved exactly as you left them, and its source constant is its own alone, hidden until its extraction. The data of the other sets are preserved exactly as they are and never mix. The watch was reset for a fresh count with this set.");
  };
  const setAng=(v,quiet)=>{
    const nv=Math.max(10,Math.min(60,Math.round(v)));
    if(nv===b.ang)return;
    b.ang=nv;
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){
      session.sw.reset();
      if(!quiet)hint.textContent=T("غيّرت الزاوية فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا عند الزاوية الواقفة الآن.","You changed the angle, so the counter and the watch were reset: start a fresh count at the angle now standing.");
    }
  };
  const togglePower=()=>{
    b.power=!b.power;
    b.kbd="pwr";
    paintAll();
    hint.textContent=b.power
      ?T("الطاقة مشغّلة: شاشة العدّاد مضيئة وتجمع حين تدور الساعة. اسحب ذراع الكاشف إلى زاويتك الأولى وابدأ العدّ.","The power is on: the counter screen is lit and accumulates while the watch runs. Drag the detector arm to your first angle and start the count.")
      :T("الطاقة مطفأة: العدّاد مظلم ولا تسجيل حتى تشغّلها من مفتاحها على وحدة العدّاد.","The power is off: the counter is dark and recording is disabled until you switch it on at its rocker on the counter unit.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#ru2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#ru2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a drag or its pointer capture. Taps act at
     pointerdown themselves. Drag state carries its pointer
     id, ends at pointerup or pointercancel, is never
     cancelled by a pointermove that reports no button held,
     and a stale drag is dropped at the next pointerdown. */
  let drag=null,rafPend=false,lastCountKey="";
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/RU2_GEO.W,r.height/RU2_GEO.H);
    const ox=(r.width-RU2_GEO.W*sc)/2,oy=(r.height-RU2_GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const angOf=p=>{
    let a=Math.atan2(RU2_GEO.cy-p.y,p.x-RU2_GEO.cx)*180/Math.PI;
    if(a<0)a=0;
    return a;
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e);
    if(p.x>=14&&p.x<=314&&p.y>=44&&p.y<=125){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-44)/28)));
      b.kbd="s"+row;
      if(row!==(b.ix||0))fitSample(row);else paintAll();
      return;
    }
    if(p.x>=580&&p.x<=692&&p.y>=44&&p.y<=106){togglePower();return;}
    if(p.x>=544&&p.x<=620&&p.y>=548&&p.y<=608){b.kbd="padM";setAng(b.ang-1);paintAll();return;}
    if(p.x>=628&&p.x<=704&&p.y>=548&&p.y<=608){b.kbd="padP";setAng(b.ang+1);paintAll();return;}
    const dx=p.x-RU2_GEO.cx,dy=p.y-RU2_GEO.cy,rr=Math.hypot(dx,dy);
    if(rr>=52&&rr<=RU2_GEO.R+44){
      const pa=angOf(p);
      if(Math.abs(pa-b.ang)<=9||rr>=RU2_GEO.R-34){
        /* The arm keeps its grab offset in angle (Round 5 drag
           audit): the outer-rim clause starts a drag at ANY angle,
           and the absolute mapping used to snap the arm to the
           grab point at the press itself. */
        drag={pid:e.pointerId,off:pa-b.ang};
        b.kbd="arm";
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();paintSoon();return;
      }
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    /* The drag ends at pointerup or pointercancel, never at
       a move: a held move is not trusted to carry the
       buttons bitfield, because some input pipelines
       deliver held moves with buttons unset. A stale drag
       is cleared at the next pointerdown instead. */
    const p=svgPt(e);
    applyDrag(p);
    paintSoon();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyDrag=p=>{
    setAng(angOf(p)-drag.off,true);
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#ru2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       horizontal arrows move the selection between the tray
       sets, the power rocker, the detector arm and the two
       fine pads (the selected control carries the dashed
       teal frame), the vertical arrows step the selected
       angle control by one degree, and Enter or Space
       operates the selected set, rocker or pad. */
    const order=["s0","s1","s2","pwr","arm","padM","padP"];
    let ix=order.indexOf(b.kbd||"arm");if(ix<0)ix=4;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      ix=(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length;
      b.kbd=order[ix];
      paintAll();return;
    }
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){
      e.preventDefault();
      const d=e.key==="ArrowUp"?1:-1;
      if(b.kbd==="arm"||b.kbd==="padM"||b.kbd==="padP"){setAng(b.ang+d);paintAll();}
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.kbd==="pwr")togglePower();
      else if(b.kbd==="padM"){setAng(b.ang-1);paintAll();}
      else if(b.kbd==="padP"){setAng(b.ang+1);paintAll();}
      else if(b.kbd&&b.kbd.charAt(0)==="s")fitSample(+b.kbd.charAt(1));
    }
  });
  q("#ru2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها من مفتاحها على وحدة العدّاد أولًا، فمن غير طاقة العدّاد مظلم ولا تسجيل.","The power is off: switch it on at its rocker on the counter unit first; with no power the counter is dark and recording is disabled.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة العدّ، ثم سجّل.","Stop the stopwatch first at the end of the counting interval, then record.");return;}
    const tq=ru2WatchT(session);
    if(!(tq>=LAB_RU.TMIN)){hint.textContent=T("العدّ لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(tq.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. عند الزوايا الكبيرة يجمع العدّاد أعدادًا صغيرة، وتقريب العدد الصحيح وحده يشوّه معدّلها، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The count has not completed the stated counting interval: the stopwatch reads "+tq.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. At large angles the counter collects only small numbers, and integer rounding alone would distort their rate, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.");return;}
    const N=ru2Count(session);
    if(!(N>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
    const smp=ru2Sample(b);
    const row={th:Math.round(b.ang),t:tq,N:N,rate:N/tq*60};
    const ix=smp.rows.findIndex(r=>r.th===row.th);
    if(ix>=0)smp.rows.splice(ix,1,row);else smp.rows.push(row);
    smp.rows.sort((x,y)=>x.th-y.th);
    session.rows=smp.rows;
    session.sw.reset();
    paintAll();
    hint.textContent=T("سُجّل العدّ في جدول هذه المجموعة وصُفّرت الساعة: الزاوية "+row.th+"° والزمن "+row.t.toFixed(1)+" ثانية والعدد "+row.N+" والمعدّل "+row.rate.toFixed(1)+" عدّ/دقيقة، وهي القيم الواقفة نفسها على التدريج والساعة والشاشة. اسحب الكاشف إلى الزاوية التالية وكرر العدّ الكامل.","The count is recorded in the table of this set and the watch reset: angle "+row.th+" degrees, time "+row.t.toFixed(1)+" seconds, count "+row.N+" and rate "+row.rate.toFixed(1)+" counts per minute, being the standing values themselves on the scale, the watch and the screen. Drag the detector to the next angle and repeat the full count.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: it
     keeps the stopwatch display and the accumulating counter
     honest to the same experiment clock, repainting the
     counter unit only when its displayed count changes. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw)session.sw.update();
    const key=(b.power?1:0)+"|"+ru2Count(session)+"|"+b.ang;
    if(key!==lastCountKey){lastCountKey=key;paintScene();}
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintRu2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ru2TblPanel"),pD=stage.querySelector("#ru2Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=ru2Sample(b),ex=ru2Extract(smp),rows=smp.rows;
  const names=["A","B","C"];
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول مجموعة ","Table of set ")}<b>Set ${names[b.ix||0]}</b>${T(". كل صف يُختم بالزاوية الواقفة نفسها على التدريج بدرجات كاملة، وبزمن عدّك على الساعة مقربًا إلى عُشر ثانية، وبالعدد الصحيح نفسه على شاشة العدّاد، وبالمعدّل المحسوب منهما."," . Every row is stamped with the standing angle itself on the scale in whole degrees, with your counting time on the watch rounded to a tenth of a second, with the integer count itself on the counter screen, and with the rate computed from them.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد لهذه المجموعة: اسحب الكاشف إلى زاويتك الأولى، وشغّل ساعة الإيقاف طوال فترة العدّ، وأوقفها، ثم سجّل العدّ.","No rows yet for this set: drag the detector to your first angle, run the stopwatch for the counting interval, stop it, then record the count.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.th}°</td><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.N}</td><td dir="ltr">${r.rate.toFixed(1)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-ru2del="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("الزاوية θ (درجة)","Angle θ (deg)")}</th><th>${T("زمن العدّ t (ث)","Counting time t (s)")}</th><th>${T("العدد N","Count N")}</th><th>${T("المعدّل (عدّ/دقيقة)","Rate (counts/min)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="ru2ClearSet" style="margin-top:8px;min-height:44px">${T("مسح صفوف هذه المجموعة والبدء من جديد","Clear the rows of this set and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-ru2del]").forEach(x=>{x.onclick=()=>{smp.rows.splice(+x.dataset.ru2del,1);session.rows=smp.rows;if(session._ru2Paint)session._ru2Paint();};});
  const clrS=pT.querySelector("#ru2ClearSet");
  if(clrS)clrS.onclick=()=>{smp.rows.length=0;session.rows=smp.rows;if(session._ru2Paint)session._ru2Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسوم والاستخراج","Graphs and extraction")} · Set ${names[b.ix||0]}</h3>`;
  if(rows.length){
    out+=labPlot12(rows.map(r=>({x:r.th,y:r.rate})),{prefix:"ru2G1",aria:T("رسم معدّل العدّ مقابل زاوية التشتت من قراءاتك","Graph of count rate against scattering angle from your readings"),xTitle:T("زاوية التشتت θ (درجة)","Scattering angle θ (deg)"),yTitle:T("المعدّل (عدّ/دقيقة)","Rate (counts/min)"),xMin:0,xMax:65,yMin:0,xFmt:v=>v.toFixed(0),yFmt:v=>v>=1000?(v/1000).toFixed(0)+"k":v.toFixed(0)});
  }
  if(!ex.ok){
    const miss=ex.miss.map(m=>{
      if(m.k==="n")return T("زوايا مختلفة مسجلة: "+AR(m.v)+" من "+AR(6),"distinct recorded angles: "+m.v+" of 6");
      if(m.k==="a20")return T("صف عند الزاوية المعلنة 20°","a row at the stated angle of 20 degrees");
      if(m.k==="a40")return T("صف عند الزاوية المعلنة 40°","a row at the stated angle of 40 degrees");
      return T("خط استخراج صالح من الصفوف الحالية","a usable extraction line from the current rows");
    });
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح استخراج اللوغاريتمات حين تكتمل بيانات هذه المجموعة. الناقص الآن: ","The log-log extraction unlocks when the data of this set is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  out+=labPlot12(ex.logRows,{prefix:"ru2G2",aria:T("رسم لوغاريتم المعدّل مقابل لوغاريتم جيب نصف الزاوية من قراءاتك مع خط أفضل مطابقة","Graph of log rate against log sine of half the angle from your readings with the best fit line"),xTitle:"log sin(θ/2)",yTitle:"log rate",fit:ex.fit,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(1)});
  out+=`<p class="lab-eq" dir="ltr">log rate = ${ex.slope.toFixed(3)} · log sin(θ/2) ${ex.fit.inter<0?"−":"+"} ${Math.abs(ex.fit.inter).toFixed(3)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط اللوغاريتمات الذي قسته","Slope of your log-log line")}</span><b dir="ltr">${ex.slope.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("الميل الذي يتنبأ به نموذج رذرفورد","Slope predicted by the Rutherford model")}</span><b dir="ltr">-4.00</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق في الميل","Percentage difference of the slope")}</span><b dir="ltr">${ex.errS.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("نسبة معدّليك عند 20° إلى 40°","Your rate ratio at 20 degrees over 40 degrees")}</span><b dir="ltr">${ex.ratioHat.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة النموذج عند الزاويتين نفسيهما","Model ratio at the same two angles")}</span><b dir="ltr">${LAB_RU.RATIO.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ النسبة","Percentage error of the ratio")}</span><b dir="ltr">${ex.errR.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="ru2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const e2=ru2Extract(ss);
    return "Set "+names[i2]+": "+(e2.ok?T("مكتملة، ميلها ","complete, its slope is ")+e2.slope.toFixed(2)+T(" بخطأ "," with an error of ")+e2.errS.toFixed(2)+"%":T("زوايا ","angles ")+e2.distinct+"/6");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم المجموعات: ","Sets progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#ru2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "أعدت تجربة رذرفورد بنفسك بمجموعة "+names[b.ix||0]+": سحبت الكاشف بيدك إلى "+AR(ex.distinct)+" زوايا تشتت مختلفة، وعند كل زاوية شغّلت ساعة الإيقاف طوال فترة العدّ المعلنة وسجّلت عدد ألفا الذي جمعه العدّاد وزمن عدّك، فحسبت المنصة معدّل كل زاوية من أرقامك أنت. ورسم لوغاريتم المعدّل مقابل لوغاريتم جيب نصف الزاوية استقام على خط ميله "+AR(ex.slope.toFixed(2))+" مقابل ميل النموذج −4، بنسبة فرق "+AR(ex.errS.toFixed(1))+"٪. ونسبة معدّليك عند 20° و40° جاءت "+AR(ex.ratioHat.toFixed(2))+" مقابل نسبة النموذج "+AR(LAB_RU.RATIO.toFixed(2))+"، بنسبة خطأ "+AR(ex.errR.toFixed(1))+"٪. الدرس: معظم جسيمات ألفا تعبر الذرة مستقيمة لأنها فراغ أغلبها، والمعدّل ينهار مع الزاوية بقانون جيب نصف الزاوية مرفوعًا للأس الرابع، وهو توقيع قوة كولوم من نواة صغيرة مركزة.",
      "You repeated the Rutherford experiment yourself with set "+names[b.ix||0]+": you dragged the detector by hand to "+ex.distinct+" different scattering angles, and at each angle you ran the stopwatch for the full stated counting interval and recorded the alpha count the counter accumulated and your counting time, so the bench computed each rate from your own numbers. Your graph of log rate against log sine of half the angle straightened onto a line of slope "+ex.slope.toFixed(2)+" against the model slope of minus 4, a percentage difference of "+ex.errS.toFixed(1)+"%. And your rate ratio at 20 and 40 degrees came out as "+ex.ratioHat.toFixed(2)+" against the model ratio of "+LAB_RU.RATIO.toFixed(2)+", a percentage error of "+ex.errR.toFixed(1)+"%. The lesson: most alpha particles cross the atom straight through because it is mostly empty space, and the rate collapses with angle as sine of half the angle to the fourth power, the signature of a Coulomb force from a tiny concentrated nucleus.");
    completeExp(session.exp,ex.score,explain);
  };
}
