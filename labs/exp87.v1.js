/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 87 (the polarimeter:
   the optical activity of a sugar solution, whose chiral
   molecules rotate the plane of polarized light by an angle
   alpha equal to the specific rotation times the tube length
   times the concentration, the rotation read from the position
   of the darkest field at the hand-turned analyser, against a
   distilled water zero taken first on the same instrument).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 87; it is cached by
   the browser after that first load.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[87] = buildPl87Bench) and publishes
   window.ORB_LAB_87 = { meta: { id: 87, engine: "1.0" }, mount,
   paintData, extract, state, scene, sol, gen, POL }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   Experiment 83, 62, 40, 86, 84, 85, 31, 32, 45, 88, 46 and 47
   splits: the LAB_DEFS[87] descriptor in the Batch 48
   descriptor block (its init calls this module's polGenZero
   and runs only through startBenchLab, which the loader
   wraps, so this module's functions exist by the time the
   bench is built), the theory, quiz and numeric content for
   experiment 87, and the fs87 workspace shell, the accordion
   prep contract and prediction, free play, sound and the
   Orbi guidance blocks, which read this module's functions at
   run time behind their existing typeof guards, exactly as
   the fs83, fs62, fs40, fs86, fs84, fs85, fs31, fs32, fs45,
   fs88, fs46 and fs47 shells read their modules' functions.
   Shared-helper check: no pol or pl87 helper (LAB_POL,
   polGenZero, polFmt1, polFmt2, polState, polExtract,
   polScaleSVG, pl87Sol, pl87SceneInner, buildPl87Bench,
   paintPl87Data) is called directly by any other
   experiment's bench: the only readers outside this module
   are Experiment 87's own fs87 shell and its Orbi guidance
   blocks in index.html, at run time behind their typeof
   guards, so nothing else had to stay behind for other
   benches. filmScrew and b14Screw, the shared screw glyphs
   other benches call directly, stay in the monolith as
   shared primitives (the Exp 87 bench calls neither).
   Everything else the bench needs from the platform (T, ri,
   feedbackBox, labPlot12, typesetInlineTex,
   renderLabInstructions, completeExp, LAB_REPORT, the
   session object) is likewise read at run time from the
   same globals as before.
   ===================================================================== */
"use strict";
/* ---------- Exp 87 constants and the optical rotation physics ---------- */
const LAB_POL={
  SPEC:66.5,              /* accepted specific rotation of sucrose at 20 C for the sodium D line, in degrees per (dm x g/mL); hidden from the learner until the extraction */
  L:2,                    /* sample tube length, dm, fixed on this bench */
  CONCS:[0.05,0.10,0.15,0.20,0.25,0.30],
  /* prepared sugar flasks, g/mL: the learner fills the tube from one of them */
  TOL:0.3,                /* brightness tolerance, degrees: a recorded angle counts only while the analyser stands within this of the true darkest position, the established tolerance of this bench */
  ARANGE:[0,180],         /* travel of the analyser on its circular scale, degrees, in 0.1 degree steps */
  RUNS:5,                 /* stated counted runs at distinct concentrations the extraction needs */
  MAXRUNS:16              /* most runs the table holds */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every generatable water zero (10.0 to 35.0 degrees
     in 0.1 degree steps, so a perfect learner records the zero
     exactly) with every set of five or more distinct flask
     concentrations and every analyser reading at the 0.1 degree
     instrument granularity that a perfect learner could record
     (the nearest scale step to the true darkest position, both
     steps at an exact tie). The worst extraction error over
     that whole space is 0.123 percent. A learner whose zero
     reading and every analyser reading all sit at one edge of
     the 0.3 degree brightness tolerance, in every combination
     of directions the readings can take, stays within 2.34
     percent, all inside the standing 3.5 percent rule. The
     gates that keep the fit honest are the ones stated on the
     bench: at least five counted runs at five different
     concentrations; a run recorded before the distilled water
     zero was taken is excluded, because an unmeasured zero
     offsets every rotation; a run recorded with an air bubble
     in the light path is excluded, because the field then never
     reaches a true dark minimum; and a run recorded while the
     analyser stood off the darkest position beyond the 0.3
     degree tolerance is excluded with the brightness mismatch
     named. */
};
function polGenZero(){return (100+ri(0,250))/10;}
function polFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function polFmt2(v){return (Math.round(v*100)/100).toFixed(2);}
/* The live state of the bench: the true darkest analyser angle
   D for whatever fills the tube now (the water zero itself for
   distilled water, the zero plus the true rotation for a sugar
   solution), the angular distance of the analyser from it, the
   field brightness fraction by the Malus law (with the floor a
   trapped air bubble imposes, since the field then never
   reaches a true dark minimum), and the brightness percent the
   scene indicator shows. */
function polState(b){
  const D=b.zeroTrue+(b.tubeC>0?LAB_POL.SPEC*LAB_POL.L*b.tubeC:0);
  const dist=Math.abs(b.a-D);
  let malus=Math.pow(Math.sin(dist*Math.PI/180),2);
  if(b.bubble)malus=Math.max(malus,0.25);
  /* The indicator percent IS the field brightness: it is
     derived from the same Malus fraction the eyepiece field
     is painted with, so the bar, the percent text and the
     state line track the analyzer across its whole range
     (0 at the darkest point, 100 at the brightest) and can
     never sit at 100 while the field itself stands dark.
     An earlier build instead mapped the angular distance
     linearly onto 0..100 over a 1.8 degree window, which
     saturated the indicator at 100 percent everywhere
     outside that notch and left the hunt with no approach
     signal; that divergence is removed here. The record
     gates keep reading the angular distance itself through
     inTol, untouched. */
  let ind=Math.round(100*malus);
  if(b.bubble)ind=Math.max(25,ind);
  return {D:D,dist:dist,malus:malus,ind:ind,inTol:dist<=LAB_POL.TOL};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs, separates the counted runs from the excluded
   ones (recorded before the water zero, recorded with an air
   bubble in the light path, or recorded off the darkest
   position beyond the tolerance), averages repeated runs at
   one concentration, and fits the line of theory through the
   origin to the points of the rotation alpha against the
   concentration c: the fitted slope is the sum of alpha times
   c over the sum of c squared, the slope equals the specific
   rotation times the tube length, and the specific rotation
   is the slope divided by l, compared with the accepted
   value of sucrose, +66.5. */
function polExtract(runs){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={c:r.c,A:r.A,zero:r.zero,alpha:r.alpha,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.c]=map[r.c]||[]).push(r);});
  const cs=Object.keys(map).map(Number).sort((x,y)=>x-y);
  const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
  const pts=cs.map(c=>({c:c,alpha:mean(map[c].map(r=>r.alpha))}));
  const gates={counted:counted.length,distinct:cs.length,need:LAB_POL.RUNS,
    nozero:excluded.some(r=>r.cause==="nozero"),bubble:excluded.some(r=>r.cause==="bubble"),bright:excluded.some(r=>r.cause==="bright")};
  if(counted.length<LAB_POL.RUNS||gates.distinct<LAB_POL.RUNS||pts.length<2)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  let sxy=0,sxx=0;
  pts.forEach(p=>{sxy+=p.alpha*p.c;sxx+=p.c*p.c;});
  const slope=sxy/sxx;
  const spec=slope/LAB_POL.L;
  const err=Math.abs(spec-LAB_POL.SPEC)/LAB_POL.SPEC*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,slope:slope,spec:spec,sxy:sxy,sxx:sxx,err:err};
}
/* The magnified circular scale and vernier, drawn exactly at
   the standing analyser position: the main scale is graduated
   in degrees, the vernier carries ten divisions spanning nine
   main divisions, so its least count is 0.1 degree and the
   coinciding vernier division is the one the learner reads by
   eye. The teal index line is the zero of the vernier. */
function polScaleSVG(a){
  const cx=180,px=9;
  let ticks="";
  const base=Math.round(a);
  for(let k=-19;k<=19;k++){
    const v=base+k,x=cx+(v-a)*px;
    if(x<16||x>344)continue;
    const is10=v%10===0,is5=!is10&&v%5===0;
    const h=is10?16:is5?11:7;
    ticks+=`<line x1="${x.toFixed(1)}" y1="284" x2="${x.toFixed(1)}" y2="${284-h}" stroke="var(--ink)" stroke-width="${is10?1.4:0.8}"/>`;
    if(is10)ticks+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="262" text-anchor="middle" style="font-size:9px" dir="ltr">${v}</text>`;
  }
  let vern="";
  for(let j=0;j<=10;j++){
    const x=cx+j*8.1,h=j%5===0?13:8;
    vern+=`<line x1="${x.toFixed(1)}" y1="288" x2="${x.toFixed(1)}" y2="${288+h}" stroke="var(--ink)" stroke-width="${j%5===0?1.3:0.8}"/>`;
    if(j%5===0)vern+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="318" text-anchor="middle" style="font-size:9px" dir="ltr">${j}</text>`;
  }
  return `<text class="ins-num-sm" x="16" y="248">${T("المقياس الدائري والورنية مكبرين:","The circular scale and vernier, magnified:")}</text>
   <line x1="16" y1="284" x2="344" y2="284" stroke="var(--ink)" stroke-width="1.6"/>
   ${ticks}
   <rect x="${cx-4}" y="286" width="85" height="19" fill="var(--surface2)" stroke="var(--ink)" stroke-width="0.9"/>
   ${vern}
   <line x1="${cx}" y1="266" x2="${cx}" y2="306" stroke="var(--teal)" stroke-width="1.6"/>
   <text class="ins-num-sm" x="16" y="334">${T("أقسام المقياس درجة واحدة · الورنية 10 أقسام في 9 درجات","Main scale 1° · vernier 10 divisions in 9°")}</text>
   <text class="ins-num-sm" x="344" y="334" text-anchor="end" dir="ltr">LC = 0.1°</text>`;
}
/* ============================================================
   EXP 87 REBUILT to the flagship realistic bench paradigm
   (Optics Round O7): one unified workspace whose only
   contents are the apparatus scene and a slim toolbar (the
   readings table behind its button, with the run count on
   the button, and one record button whose meaning follows
   the state of the bench). The graph and the extraction sit
   below the workspace and update on their own. The shipped
   method, generator, gates, tolerances and scoring are
   kept exactly: the distilled water zero is hunted first
   and its recording is refused while the field stands off
   its darkest point beyond the 0.3 degree tolerance, each
   sugar run is counted only when it was recorded after the
   zero, with no air bubble in the tube and at the darkest
   point within the tolerance, at least five counted runs
   at five different concentrations unlock the extraction,
   and the specific rotation is the slope of the line of
   alpha against c through the origin divided by the tube
   length l of 2 dm, scored as the shipped 100 minus eight
   times the percentage error. Direct manipulation only:
   the analyzer is rotated by dragging its disc by hand
   around its centre, the flasks are tapped in the scene to
   fill the tube, the bubble is cleared by tapping its pad
   in the scene, and there are no sliders and no typed
   readings anywhere. PARADIGM CHANGE, declared: the
   shipped bench made the learner type the angle read on
   the circular scale and vernier and validated the typed
   value against the standing position; the flagship
   paradigm forbids typed readings, so the record button
   now captures the standing analyzer position itself, the
   very position the magnified scale and vernier strip in
   the scene draws, exactly as the rebuilt benches of
   Experiments 46, 62 and 86 capture their standing
   readings. The learner still reads the scale and vernier
   by eye to know where the analyzer stands, and the angle
   is still shown digitally nowhere. SAMPLES RULE: the tray
   holds three prepared sugar solutions, each with its own
   water zero drawn from the generator's own range (10.0 to
   35.0 degrees in 0.1 degree steps), its own preserved
   table, graph and extraction against the same accepted
   sucrose value, and completing any one solution satisfies
   the goal. Helper names carry the pl87 prefix and stay
   separate from Experiment 40's pl40 helpers; the shipped
   LAB_POL constants and the polState, polExtract and
   polScaleSVG helpers above are reused unchanged, so the
   physics, the extraction and the reading geometry are the
   shipped ones.
   ============================================================ */
function pl87Sol(b){return b.sols[b.ix||0];}
function pl87SceneInner(b){
  const sol=pl87Sol(b),st=polState(sol);
  const solNames=["A","B","C"];
  const tubeName=sol.tubeC>0
    ?T("محلول سكر تركيزه ","Sugar solution of concentration ")+polFmt2(sol.tubeC)+" g/mL"
    :T("ماء مقطر","Distilled water");
  /* ----- solutions tray and flasks panel ----- */
  let tray=`<rect x="14" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("محاليل السكر المعدّة (اضغط محلولًا لتركيبه)","Prepared sugar solutions (tap one to fit it)")}</text>`;
  b.sols.forEach((ss,i)=>{
    const ex=polExtract(ss.runs),y=40+i*26,sel=i===(b.ix||0);
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/>`;
    tray+=`<circle cx="38" cy="${y+12}" r="6" fill="${ss.zeroRec!=null?"#4ade80":"#64748b"}" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="52" y="${y+16}">${T("محلول","Solution")} ${solNames[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+16}" text-anchor="end">${ss.zeroRec==null?T("الصفر لم يُؤخذ","zero not taken"):T("الصفر ","")+polFmt1(ss.zeroRec)+"°"} · ${ex.gates.counted}/5${T(" محسوبة"," counted")}${ex.ok?T(" · اكتمل"," · done"):""}</text>`;
  });
  let fl=`<rect x="314" y="14" width="392" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  fl+=`<text class="ins-num-sm" x="326" y="33">${T("القوارير المعدّة (اضغط قارورة لملء الأنبوبة منها)","Prepared flasks (tap a flask to fill the tube from it)")}</text>`;
  const flaskC=[0].concat(LAB_POL.CONCS);
  flaskC.forEach((c,i)=>{
    const cx=348+i*54.6,on=Math.abs(sol.tubeC-c)<1e-9;
    const liq=c===0?"#8ecae6":"#f2b33d";
    fl+=`<rect x="${(cx-24).toFixed(1)}" y="40" width="48" height="68" rx="7" fill="var(--amber)" opacity="${on?0.25:0}"/><rect x="${(cx-24).toFixed(1)}" y="40" width="48" height="68" rx="7" fill="none" stroke="${on?"var(--amber)":"var(--line)"}" stroke-width="${on?1.8:1}"/>`;
    fl+=`<rect x="${(cx-6).toFixed(1)}" y="46" width="12" height="10" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1"/>`;
    fl+=`<rect x="${(cx-15).toFixed(1)}" y="56" width="30" height="38" rx="5" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.2"/>`;
    fl+=`<rect x="${(cx-13).toFixed(1)}" y="68" width="26" height="24" rx="4" fill="${liq}" opacity="0.65"/>`;
    fl+=`<text class="ins-num-sm" x="${cx.toFixed(1)}" y="106" text-anchor="middle" ${c>0?"dir=\"ltr\"":""}>${c===0?T("ماء","Water"):polFmt2(c)}</text>`;
  });
  /* ----- the polarimeter bench ----- */
  const th=sol.a*Math.PI/180,dx=(40*Math.sin(th)).toFixed(1),dy=(40*Math.cos(th)).toFixed(1);
  const liqFill=sol.tubeC>0?"#f2b33d":"#8ecae6";
  let knurl="";
  for(let a=0;a<360;a+=20){
    const rad=(a+sol.a)*Math.PI/180;
    knurl+=`<line x1="${(548+45*Math.sin(rad)).toFixed(1)}" y1="${(248-45*Math.cos(rad)).toFixed(1)}" x2="${(548+50*Math.sin(rad)).toFixed(1)}" y2="${(248-50*Math.cos(rad)).toFixed(1)}" stroke="var(--muted)" stroke-width="1.8"/>`;
  }
  let s1=`<text class="ins-num" x="26" y="140">${T("البولاريمتر: طارد أظلم نقطة للمجال بتدوير المحلّل بيدك","The polarimeter: hunt the darkest point of the field by rotating the analyzer by hand")}</text>`;
  s1+=`<text class="ins-num-sm" x="26" y="163">${T("اسحب قرص المحلّل حول مركزه، واقرأ زاويته على المقياس والورنية المكبرين أسفل المشهد، وللاقتراب الأخير اضغط سهمَي حافة القرص خطوة 0.1 درجة في كل ضغطة (الأيمن يزيد الزاوية والأيسر ينقصها)، أو اضغط القرص لتحديده ثم اضبطه بأسهم لوحة المفاتيح 0.1 درجة في كل ضغطة","Drag the analyzer disc around its centre, and read its angle on the magnified scale and vernier below the scene; for the final approach, tap the step arrows on the rim of the disc, 0.1 degree per tap (the right arrow increases the angle and the left arrow decreases it), or tap the disc to select it, then nudge it with the keyboard arrow keys, 0.1 degree per press")}</text>`;
  s1+=`<polygon points="86,240 104,238 104,258 86,256" fill="#fde68a" opacity="0.30"/>
   <polygon points="128,241 148,241 148,255 128,255" fill="#fde68a" opacity="0.22"/>
   <polygon points="440,241 500,241 500,255 440,255" fill="#ffd968" opacity="${(0.05+0.25*(1-st.malus)).toFixed(2)}"/>
   <rect x="34" y="216" width="46" height="54" rx="4" fill="#f6c453" stroke="var(--ink)" stroke-width="1.4"/>
   <g stroke="#c98f3d" stroke-width="1.6"><line x1="82" y1="226" x2="92" y2="226"/><line x1="82" y1="238" x2="92" y2="238"/><line x1="82" y1="250" x2="92" y2="250"/></g>
   <rect class="ins-metal" x="52" y="270" width="10" height="62"/>
   <rect class="ins-metal" x="38" y="330" width="38" height="6" rx="2"/>
   <text class="ins-num-sm" x="57" y="204" text-anchor="middle">${T("مصدر الضوء","Source")}</text>
   <rect x="106" y="212" width="18" height="72" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.4"/>
   <line x1="115" y1="220" x2="115" y2="276" stroke="var(--ink)" stroke-width="1.8"/>
   <rect class="ins-metal" x="111" y="284" width="8" height="48"/>
   <rect class="ins-metal" x="99" y="330" width="32" height="6" rx="2"/>
   <text class="ins-num-sm" x="115" y="204" text-anchor="middle">${T("المستقطِب","Polarizer")}</text>
   <rect x="148" y="230" width="292" height="36" rx="14" fill="${liqFill}" opacity="0.45" stroke="var(--ink)" stroke-width="1.6"/>
   <rect x="142" y="226" width="10" height="44" rx="3" class="ins-metal"/>
   <rect x="436" y="226" width="10" height="44" rx="3" class="ins-metal"/>
   <rect class="ins-metal" x="200" y="266" width="8" height="66"/>
   <rect class="ins-metal" x="380" y="266" width="8" height="66"/>
   <rect class="ins-metal" x="180" y="330" width="228" height="6" rx="2"/>
   ${sol.bubble?`<ellipse cx="255" cy="248" rx="17" ry="6.5" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.1"/><text class="ins-num-sm" x="255" y="218" text-anchor="middle">${T("فقاعة هواء","Air bubble")}</text>`:""}
   <text class="ins-num-sm" x="294" y="292" text-anchor="middle">${T("أنبوبة العينة l = 2 dm: ","Sample tube l = 2 dm: ")}${tubeName}</text>
   <rect x="150" y="302" width="288" height="10" rx="5" fill="var(--surface2)" stroke="var(--ink)" stroke-width="0.8"/>
   <rect x="150" y="302" width="${(288*st.ind/100).toFixed(1)}" height="10" rx="5" fill="${st.inTol&&!sol.bubble?"var(--teal)":"#d64545"}"/>
   <text class="ins-num-sm" x="446" y="311" dir="ltr">${st.ind} %</text>
   <text class="ins-num-sm" x="150" y="330">${T("سطوع مجال الرؤية الآن (يبلغ أدناه عند أظلم نقطة)","Brightness of the field of view now (lowest at the darkest point)")}</text>
   <circle cx="548" cy="248" r="52" class="b13-body"/>
   <circle cx="548" cy="248" r="46" fill="var(--surface2)" stroke="var(--line)" stroke-width="1"/>
   ${knurl}
   <line x1="${(548-(+dx)).toFixed(1)}" y1="${(248+(+dy)).toFixed(1)}" x2="${(548+(+dx)).toFixed(1)}" y2="${(248-(+dy)).toFixed(1)}" stroke="var(--teal)" stroke-width="2.6"/>
   <circle cx="548" cy="248" r="4.4" class="ins-hub"/>
   ${b.sel==="ana"?`<circle cx="548" cy="248" r="57" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
   <rect x="499" y="233" width="26" height="30" rx="8" fill="var(--teal)" opacity="0.16"/>
   <rect x="499" y="233" width="26" height="30" rx="8" fill="none" stroke="var(--teal)" stroke-width="1.3"/>
   <polyline points="517,240 508,248 517,256" fill="none" stroke="var(--teal)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
   <rect x="571" y="233" width="26" height="30" rx="8" fill="var(--teal)" opacity="0.16"/>
   <rect x="571" y="233" width="26" height="30" rx="8" fill="none" stroke="var(--teal)" stroke-width="1.3"/>
   <polyline points="579,240 588,248 579,256" fill="none" stroke="var(--teal)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
   <rect class="ins-metal" x="542" y="300" width="12" height="32"/>
   <rect class="ins-metal" x="528" y="330" width="40" height="6" rx="2"/>
   <text class="ins-num-sm" x="548" y="322" text-anchor="middle">${T("المحلّل: اسحب قرصه واضغط سهمَي الحافة","Analyser: drag its dial, tap the rim arrows")}</text>
   <circle cx="662" cy="248" r="34" fill="#232830" stroke="var(--ink)" stroke-width="1.6"/>
   <circle cx="662" cy="248" r="34" fill="#ffd968" opacity="${st.malus.toFixed(3)}"/>
   <rect class="ins-metal" x="658" y="282" width="8" height="50"/>
   <rect class="ins-metal" x="646" y="330" width="32" height="6" rx="2"/>
   <text class="ins-num-sm" x="676" y="322" text-anchor="middle">${T("مجال الرؤية","Field of view")}</text>
   ${sol.bubble?`<rect x="470" y="366" width="236" height="36" rx="9" fill="var(--amber)" opacity="0.18"/><rect x="470" y="366" width="236" height="36" rx="9" fill="none" stroke="var(--amber)" stroke-width="1.6"/><text class="ins-num" x="588" y="389" text-anchor="middle">${T("إزالة فقاعة الهواء من الأنبوبة","Clear the air bubble from the tube")}</text>`:""}
   <rect class="b13-bench" x="0" y="340" width="720" height="8"/>
   <rect class="b13-benchfront" x="0" y="348" width="720" height="12"/>
   <text class="ins-num-sm" x="360" y="416" text-anchor="middle">${T("اقرأ الزاوية بعينك: قيمة المقياس الرئيسي قبل صفر الورنية (الخط الأخضر)، ثم أضف رقم قسم الورنية المنطبق مضروبًا في 0.1 درجة","Read with your eye: main scale value before the vernier zero (teal line), plus the coinciding vernier division × 0.1°")}</text>
   <g transform="translate(135,128) scale(1.25)">${polScaleSVG(sol.a)}</g>`;
  return tray+fl+s1;
}
function buildPl87Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one solution whose zero and runs were
     shared) into the solutions shape: the first solution
     keeps the saved zero, tube, analyzer position, bubble
     and runs, and the other two solutions start fresh, each
     with its own zero drawn from the generator's range. */
  if(!Array.isArray(b.sols)){
    const first={zeroTrue:b.zeroTrue!=null?b.zeroTrue:polGenZero(),zeroRec:b.zeroRec!=null?b.zeroRec:null,tubeC:b.tubeC||0,a:b.a!=null?b.a:65.0,bubble:!!b.bubble,fillN:b.fillN||0,runs:b.runs||[]};
    b.sols=[first,{zeroTrue:polGenZero(),zeroRec:null,tubeC:0,a:65.0,bubble:false,fillN:0,runs:[]},{zeroTrue:polGenZero(),zeroRec:null,tubeC:0,a:65.0,bubble:false,fillN:0,runs:[]}];
    b.ix=0;b.tblOpen=false;b.sel="ana";
    delete b.zeroTrue;delete b.zeroRec;delete b.tubeC;delete b.a;delete b.bubble;delete b.fillN;delete b.runs;delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="ana";
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="plState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="plScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل البولاريمتر: اضغط محلولًا على الصينية لتركيبه، واضغط قارورة لملء الأنبوبة منها، واسحب قرص المحلّل بيدك حول مركزه لتدويره حتى يبلغ المجال أظلم نقطة، واضغط سهم الحافة اليمنى أو اليسرى على قرص المحلّل لخطوة 0.1 درجة، واضغط وسادة إزالة الفقاعة حين تظهر، واستخدم الأسهم لضبط المحلّل 0.1 درجة في كل ضغطة","The polarimeter workspace: tap a solution on the tray to fit it, tap a flask to fill the tube from it, drag the analyzer disc by hand around its centre to rotate it until the field reaches its darkest point, tap the right or left rim arrow on the analyzer disc for a step of 0.1 degree, tap the bubble clearing pad when it appears, and use the arrow keys to adjust the analyzer by 0.1 degree per press")}"><svg id="pl2Svg" viewBox="0 0 720 560" role="img" aria-label="${T("بولاريمتر واقعي: صينية عليها ثلاثة محاليل سكر، وصف قوارير معدنية من الماء المقطر إلى 0.30 g/mL، ومصدر ضوء ومستقطب وأنبوبة عينة طولها 2 dm ومحلل دوار ومجال رؤية سطوعه يتبع قانون مالوس ومقياس دائري مكبر بورنية عند موضع المحلل الواقف","A realistic polarimeter: a tray with three sugar solutions, a row of prepared flasks from distilled water to 0.30 g/mL, a light source, a polarizer, a sample tube of length 2 dm, a rotating analyzer, a field of view whose brightness follows the Malus law, and a magnified circular scale with a vernier at the standing analyzer position")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="plTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="plRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="plHint"></p>
   <div id="plTblPanel" style="display:none"></div>
   <div id="plData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#plHint");
  const svg=q("#pl2Svg");
  const solNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=pl87SceneInner(b);};
  const paintState=()=>{
    const sol=pl87Sol(b),st=polState(sol),ex=polExtract(sol.runs);
    const done=b.sols.filter(s2=>polExtract(s2.runs).ok).length;
    const tb=q("#plTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sol.runs.length+")";
    const rb=q("#plRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :sol.tubeC===0&&sol.zeroRec==null?T("تسجيل زاوية الصفر بالماء المقطر","Record the water zero angle")
      :sol.tubeC>0?T("تسجيل قراءة المحلّل لهذا التركيز","Record the analyser reading for this concentration")
      :T("اختر قارورة سكر لتكمل القياسات","Choose a sugar flask to continue");
    const stx=q("#plState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        /* Stage card, three short lines (Step / Recorded / Next),
           the batch standard of the optics perfection pass: text
           composition only, every value still read from the same
           bench state and the same polExtract as before. The true
           zero of the solution and the accepted specific rotation
           stay unnamed, exactly as the bench keeps them. */
        const id87=T("محلول السكر ","sugar solution ")+solNames[b.ix||0]+"/3";
        const rec87=T("اتسجل: ","Recorded: ")
          +(sol.zeroRec!=null?T("زاوية الصفر عند ","zero angle at ")+polFmt1(sol.zeroRec)+"° · ":T("زاوية الصفر غير مسجلة · ","zero angle not recorded · "))
          +T("قياسات محسوبة ","counted runs ")+ex.gates.counted+"/5"+T(" عند "," at ")+ex.gates.distinct+"/5"+T(" تركيزات · محاليل مكتملة "," concentrations · completed solutions ")+done+"/3.";
        let step87,nxt87;
        if(ex.ok){
          step87=T("الخطوة: ","Step: ")+id87+T(": قياساته المحسوبة مكتملة والاستخراج مفتوح.",": its counted runs are complete and the extraction is open.");
          nxt87=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(sol.zeroRec==null&&sol.tubeC===0){
          step87=T("الخطوة: ","Step: ")+id87+T(" · الأنبوبة فيها ماء مقطر، والمحلّل عند "," · the tube holds distilled water, and the analyser stands at ")+polFmt1(sol.a)+"°"+T(" وسطوع المجال "," with field brightness ")+st.ind+"%.";
          nxt87=T("دوّر المحلّل بسحب قرصه حتى يستقر المجال عند أظلم نقطة، ثم سجّل زاوية الصفر.","Rotate the analyser by dragging its disc until the field settles at its darkest point, then record the zero angle.");
        }else if(sol.zeroRec==null){
          step87=T("الخطوة: ","Step: ")+id87+T(" · الأنبوبة فيها محلول سكر "," · the tube holds a sugar solution of ")+polFmt2(sol.tubeC)+" g/mL"+T(" وزاوية الصفر غير مسجلة بعد."," and the zero angle is not recorded yet.");
          nxt87=T("املأ الأنبوبة بالماء المقطر وسجّل زاوية الصفر أولًا: أي قياس قبلها يُستبعد.","Fill the tube with distilled water and record the zero angle first: any run before it is excluded.");
        }else if(sol.bubble){
          step87=T("الخطوة: ","Step: ")+id87+T(" · في الأنبوبة فقاعة هواء عند تركيز "," · an air bubble stands in the tube at concentration ")+polFmt2(sol.tubeC)+" g/mL"+T(" وسطوع المجال "," with field brightness ")+st.ind+"%.";
          nxt87=T("أزل الفقاعة بوسادتها في المشهد، ثم طارد أظلم نقطة وسجّل.","Clear the bubble with its pad in the scene, then hunt the darkest point and record.");
        }else if(sol.tubeC===0){
          step87=T("الخطوة: ","Step: ")+id87+T(" · زاوية الصفر ثابتة والأنبوبة فيها ماء مقطر."," · the zero angle is fixed and the tube holds distilled water.");
          nxt87=T("اختر قارورة سكر لملء الأنبوبة بتركيز جديد، وطارد أظلم نقطة ثم سجّل.","Choose a sugar flask to fill the tube with a new concentration, hunt the darkest point, then record.");
        }else{
          step87=T("الخطوة: ","Step: ")+id87+T(" · الأنبوبة فيها محلول سكر "," · the tube holds a sugar solution of ")+polFmt2(sol.tubeC)+" g/mL"+T("، والمحلّل عند "," , and the analyser stands at ")+polFmt1(sol.a)+"°"+T(" وسطوع المجال "," with field brightness ")+st.ind+"%.";
          nxt87=T("اسحب قرص المحلّل حتى يستقر المجال عند أظلم نقطة، ثم سجّل قراءة المحلّل.","Drag the disc of the analyser until the field settles at its darkest point, then record the analyser reading.");
        }
        stx.textContent=step87+"\n"+rec87+"\n"+T("اللي جاي: ","Next: ")+nxt87;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintPl87Data(session);};
  session._pl87Paint=paintAll;
  const snapA=v=>Math.round(v*10)/10;
  const fitSol=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    paintAll();
    const sol=pl87Sol(b),ex=polExtract(sol.runs);
    hint.textContent=T("ركّبت المحلول ","You fitted solution ")+solNames[ix]+T(": صفره وقياساته محفوظة كما تركتها ("," : its zero and its runs are preserved exactly as you left them (")+(sol.zeroRec==null?T("لم تُسجَّل زاوية صفره بعد","its zero angle is not recorded yet"):T("زاوية صفره عند ","its zero angle is at ")+polFmt1(sol.zeroRec)+T(" درجة وقياساته المحسوبة "," degrees and its counted runs are ")+ex.gates.counted+T(" من 5"," of 5"))+T("). بيانات المحاليل الأخرى محفوظة كما هي ولا تتداخل أبدًا.", "). The data of the other solutions are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#plTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#plTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  const fill=c=>{
    if(session.finished)return;
    const sol=pl87Sol(b);
    sol.tubeC=c;
    if(c>0){
      sol.fillN++;
      sol.bubble=Math.random()<0.4;
      if(sol.bubble)hint.textContent=T("ملأت الأنبوبة بمحلول سكر تركيزه "+polFmt2(c)+" g/mL، لكن فقاعة هواء انحبست في مسار الضوء وتراها داخل الأنبوبة في المشهد: المجال معها لا يبلغ ظلمة حقيقية أبدًا، فاضغط وسادة «إزالة فقاعة الهواء من الأنبوبة» في المشهد قبل أن تطارد أظلم نقطة وتسجّل.","You filled the tube with a sugar solution of concentration "+polFmt2(c)+" g/mL, but an air bubble is trapped in the path of the light and you see it inside the tube in the scene: with it the field never reaches a true dark minimum, so tap the clear the air bubble from the tube pad in the scene before you hunt the darkest point and record.");
      else hint.textContent=T("ملأت الأنبوبة بمحلول سكر تركيزه "+polFmt2(c)+" g/mL ولا فقاعة فيها: دوّر المحلّل بسحب قرصه بيدك مطاردًا أظلم نقطة جديدة عند هذا التركيز، واقرأ الزاوية على المقياس والورنية، وسجّل.","You filled the tube with a sugar solution of concentration "+polFmt2(c)+" g/mL and there is no bubble in it: rotate the analyzer by dragging its disc by hand, hunting the new darkest point at this concentration, read the angle on the scale and vernier, and record.");
    }else{
      sol.bubble=false;
      hint.textContent=sol.zeroRec==null
        ?T("الأنبوبة فيها ماء مقطر الآن: طارد أظلم نقطة للمجال بتدوير المحلّل بيدك، واقرأ الزاوية على المقياس والورنية، وسجّل زاوية الصفر.","The tube holds distilled water now: hunt the darkest point of the field by rotating the analyzer by hand, read the angle on the scale and vernier, and record the zero angle.")
        :T("الأنبوبة فيها ماء مقطر الآن وزاوية الصفر ثابتة من قبل: اختر قارورة سكر لتكمل قياساتك.","The tube holds distilled water now and the zero angle is already fixed: choose a sugar flask to continue your runs.");
    }
    paintAll();
  };
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a drag or its pointer capture. Taps act at
     pointerdown themselves. The analyzer drag is a relative
     angular drag with its pointer id tracked: it ends at
     pointerup or pointercancel, is never cancelled by a
     pointermove that reports no button held, and a stale
     drag is dropped at the next pointerdown. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/560);
    const ox=(r.width-720*s)/2,oy=(r.height-560*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const phiOf=p=>Math.atan2(-(p.y-248),p.x-548)*180/Math.PI;
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e),sol=pl87Sol(b);
    if(p.x>=14&&p.x<=300&&p.y>=40&&p.y<=116){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-40)/26)));
      if(row!==(b.ix||0))fitSol(row);
      return;
    }
    if(p.x>=314&&p.x<=706&&p.y>=36&&p.y<=116){
      const slot=Math.max(0,Math.min(6,Math.floor((p.x-314)/56)));
      fill([0].concat(LAB_POL.CONCS)[slot]);
      return;
    }
    if(sol.bubble&&p.x>=470&&p.x<=706&&p.y>=366&&p.y<=402){
      sol.bubble=false;
      hint.textContent=T("أزلت فقاعة الهواء من الأنبوبة: المجال يستطيع الآن بلوغ ظلمة حقيقية. طارد أظلم نقطة بتدوير المحلّل حتى يستقر مؤشر السطوع عند أدناه، ثم سجّل.","You cleared the air bubble from the tube: the field can now reach a true dark minimum. Hunt the darkest point by rotating the analyzer until the brightness indicator settles at its lowest, then record.");
      paintAll();
      return;
    }
    /* Touch fine control: the two step arrows drawn on the
       rim of the analyzer disc. A tap on the left rim zone
       steps the analyzer down by exactly 0.1 degree and a
       tap on the right rim zone steps it up by exactly 0.1
       degree, applied here at pointerdown, so a touch-only
       learner can make the final approach to the darkest
       point that the coarse drag cannot land inside the 0.3
       degree tolerance. The hit rects cover the whole drawn
       pads and chevrons, and a rim tap never starts a drag.
       The repaint redraws the disc, the magnified scale and
       vernier strip and the brightness indicator together,
       exactly as an arrow key press does. */
    const rimL=p.x>=496&&p.x<=526&&p.y>=230&&p.y<=266;
    const rimR=p.x>=568&&p.x<=600&&p.y>=230&&p.y<=266;
    if(rimL||rimR){
      sol.a=Math.max(LAB_POL.ARANGE[0],Math.min(LAB_POL.ARANGE[1],snapA(sol.a+(rimR?0.1:-0.1))));
      b.sel="ana";
      const sb2=q("#plScene");
      if(sb2&&sb2.focus){try{sb2.focus({preventScroll:true});}catch(err){try{sb2.focus();}catch(e2){}}}
      paintAll();
      e.preventDefault();
      return;
    }
    if(Math.hypot(p.x-548,p.y-248)<=64){
      drag={pid:e.pointerId,startA:sol.a,lastPhi:phiOf(p),acc:0};
      b.sel="ana";
      /* Selecting the analyzer also gives the workspace
         keyboard focus, so the fine control the instructions
         name (the arrow keys, 0.1 degree per press) is live
         the moment the disc is pressed, without depending on
         the browser's own mousedown focusing, which some
         browsers do not perform on a scene press and which a
         toolbar button click silently takes away. */
      const sb=q("#plScene");
      if(sb&&sb.focus){try{sb.focus({preventScroll:true});}catch(err){try{sb.focus();}catch(e2){}}}
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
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
       is cleared at the next pointerdown instead. */
    const p=svgPt(e);
    applyDrag(p);
    paintSoon();
  });
  /* The disc drag is incremental already; the release point is run
     through the same math at pointerup so the final segment is
     never swallowed (Round 5 drag audit). */
  const applyDrag=p=>{
    const sol=pl87Sol(b);
    const phi=phiOf(p);
    let d=phi-drag.lastPhi;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.acc+=d;drag.lastPhi=phi;
    sol.a=Math.max(LAB_POL.ARANGE[0],Math.min(LAB_POL.ARANGE[1],snapA(drag.startA-drag.acc)));
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#plScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const sol=pl87Sol(b);
    sol.a=Math.max(LAB_POL.ARANGE[0],Math.min(LAB_POL.ARANGE[1],snapA(sol.a+(up?0.1:-0.1))));
    paintAll();
  });
  q("#plRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sol=pl87Sol(b),st=polState(sol);
    if(sol.tubeC===0&&sol.zeroRec==null){
      if(!st.inTol){hint.textContent=T("رُفض تسجيل زاوية الصفر: المجال ليس عند أظلم نقطة له، فالمحلّل واقف بعيدًا عن موضع أظلم نقطة بما يتجاوز التسامح المعلن 0.3 درجة، وتثبيت الصفر من مجال غير مظلم تمامًا يزيح كل دوران تالٍ بمقدار الخطأ نفسه. المطلوب: دوّر المحلّل بسحب قرصه بيدك ببطء ذهابًا وإيابًا حتى يبلغ مؤشر السطوع أدناه ويستقر المجال عند أظلم نقطة، ثم سجّل: يُثبَّت الصفر بموضع وقوف المحلّل نفسه كما يرسمه المقياس والورنية المكبران. وللضبط الدقيق الأخير: اضغط سهمَي حافة قرص المحلّل خطوة 0.1 درجة في كل ضغطة (الأيمن يزيد الزاوية والأيسر ينقصها)، أو حدّد المحلّل بالضغط على قرصه ثم اضبطه بأسهم لوحة المفاتيح، 0.1 درجة في كل ضغطة.","Recording the zero angle was refused: the field is not at its darkest point, for the analyzer stands away from the position of the darkest point beyond the stated tolerance of 0.3 degree, and fixing the zero from a field that is not fully dark offsets every following rotation by the same error. What is required: rotate the analyzer by dragging its disc by hand slowly back and forth until the brightness indicator is at its lowest and the field settles at its darkest point, then record: the zero is fixed by the standing position of the analyzer itself, as the magnified scale and vernier draw it. For the fine final adjustment: tap the step arrows on the rim of the analyzer disc, 0.1 degree per tap (the right arrow increases the angle and the left arrow decreases it), or select the analyzer by pressing its disc, then adjust it with the keyboard arrow keys, 0.1 degree per press.");return;}
      sol.zeroRec=snapA(sol.a);
      hint.textContent=T("سجّلت زاوية الصفر بالماء المقطر لهذا المحلول: ثبت الصفر عند "+polFmt1(sol.zeroRec)+" درجة بموضع وقوف المحلّل نفسه كما قرأته على المقياس والورنية، وسيبقى ثابتًا لهذا المحلول وكل دوران سيُحسب منه. اختر الآن قارورة سكر من صف القوارير لتبدأ قياساتك.","You recorded the distilled water zero angle of this solution: the zero is fixed at "+polFmt1(sol.zeroRec)+" degrees by the standing position of the analyzer itself, as you read it on the scale and vernier, and it will stay fixed for this solution, with every rotation computed from it. Now choose a sugar flask from the row of flasks to begin your runs.");
      paintAll();
      return;
    }
    if(sol.tubeC===0){hint.textContent=T("الأنبوبة فيها ماء مقطر وزاوية الصفر ثابتة: اختر قارورة سكر من صف القوارير أعلى المشهد لملء الأنبوبة وقياس تركيز.","The tube holds distilled water and the zero angle is fixed: choose a sugar flask from the row of flasks at the top of the scene to fill the tube and measure a concentration.");return;}
    if(sol.runs.filter(r=>r.counted).length>=LAB_POL.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى للقياسات المحسوبة لهذا المحلول (16 قياسًا محسوبًا): القياسات المستبعدة لا تُحسب من هذا الحد، فلا حاجة لحذفها. أكمل من قسم الرسم والاستخراج بالأسفل، أو احذف قياسًا محسوبًا من جدوله، أو امسح قياساته وابدأ من جديد.","You reached the maximum number of counted runs of this solution (16 counted runs): excluded runs do not consume this cap, so there is no need to delete them. Continue from the graph and extraction section below, or delete a counted run from its table, or clear its runs and start afresh.");return;}
    const A=snapA(sol.a);
    const cause=sol.zeroRec==null?"nozero":sol.bubble?"bubble":!st.inTol?"bright":null;
    const alpha=sol.zeroRec!=null?Math.round((A-sol.zeroRec)*10)/10:null;
    const run={c:sol.tubeC,A:A,zero:sol.zeroRec,alpha:alpha,counted:!cause,cause:cause};
    sol.runs.push(run);
    if(cause==="nozero")hint.textContent=T("سجّلت القياس "+sol.runs.length+"، لكنه مستبعد من الاستخراج: سُجّل قبل أخذ زاوية الصفر بالماء المقطر، فلا دوران يمكن حسابه له لأن الصفر الذي يُطرح منه غير مقاس، وأي دوران مبني على صفر مفترض مزاح بمقدار افتراضه كله. المطلوب: املأ الأنبوبة بالماء المقطر من قارورة الماء، وطارد أظلم نقطة، وسجّل زاوية الصفر أولًا، ثم قِس التركيزات.","You recorded run "+sol.runs.length+", but it is excluded from the extraction: it was recorded before the distilled water zero angle was taken, so no rotation can be computed for it, because the zero it would be subtracted from is unmeasured, and any rotation built on an assumed zero is offset by the whole of that assumption. What is required: fill the tube with distilled water from the water flask, hunt the darkest point, and record the zero angle first, then measure the concentrations.");
    else if(cause==="bubble")hint.textContent=T("سجّلت القياس "+sol.runs.length+"، لكنه مستبعد من الاستخراج: في الأنبوبة فقاعة هواء في مسار الضوء، والمجال معها لا يبلغ ظلمة حقيقية أبدًا، فالزاوية التي سجلتها ليست موضع عبور المستوى المدوَّر بل أظلم نقطة وهمية تصنعها الفقاعة. المطلوب: اضغط وسادة إزالة فقاعة الهواء في المشهد، ثم طارد أظلم نقطة الحقيقية وسجّل من جديد.","You recorded run "+sol.runs.length+", but it is excluded from the extraction: there is an air bubble in the tube in the path of the light, and with it the field never reaches a true dark minimum, so the angle you recorded is not the crossing position of the rotated plane but a false darkest point the bubble makes. What is required: tap the bubble clearing pad in the scene, then hunt the true darkest point and record afresh.");
    else if(cause==="bright")hint.textContent=T("سجّلت القياس "+sol.runs.length+"، لكنه مستبعد من الاستخراج: سُجّل والمجال بعيد عن أظلم نقطة له بما يتجاوز التسامح المعلن 0.3 درجة، فزاويته لا تطابق موضع عبور المستوى المدوَّر وعدم تطابق السطوع هو سبب الاستبعاد المعلن. المطلوب: دوّر المحلّل بسحب قرصه بيدك ببطء ذهابًا وإيابًا وأنت تراقب مجال الرؤية ومؤشر السطوع حتى يستقر المجال عند أظلم نقطة، ثم سجّل. وللضبط الدقيق الأخير: اضغط سهمَي حافة قرص المحلّل خطوة 0.1 درجة في كل ضغطة (الأيمن يزيد الزاوية والأيسر ينقصها)، أو حدّد المحلّل بالضغط على قرصه ثم اضبطه بأسهم لوحة المفاتيح، 0.1 درجة في كل ضغطة.","You recorded run "+sol.runs.length+", but it is excluded from the extraction: it was recorded while the field stood off its darkest point beyond the stated tolerance of 0.3 degree, so its angle does not match the crossing position of the rotated plane, and the brightness mismatch is the stated cause of the exclusion. What is required: rotate the analyzer by dragging its disc by hand slowly back and forth while watching the field of view and the brightness indicator until the field settles at its darkest point, then record. For the fine final adjustment: tap the step arrows on the rim of the analyzer disc, 0.1 degree per tap (the right arrow increases the angle and the left arrow decreases it), or select the analyzer by pressing its disc, then adjust it with the keyboard arrow keys, 0.1 degree per press.");
    else hint.textContent=T("سجّلت القياس "+sol.runs.length+": الدوران من قراءتيك α يساوي "+polFmt1(alpha)+" درجة عند تركيز "+polFmt2(sol.tubeC)+" g/mL، فيعطي هذا القياس وحده دورانًا نوعيًا "+(alpha/(LAB_POL.L*sol.tubeC)).toFixed(2)+" درجة لكل (dm × g/mL)، وهو محسوب في الاستخراج. اختر تركيزًا جديدًا مختلفًا، واملأ وطارد أظلم نقطة وسجّل من جديد.","You recorded run "+sol.runs.length+": the rotation from your two readings, alpha, is "+polFmt1(alpha)+" degrees at a concentration of "+polFmt2(sol.tubeC)+" g/mL, so this run alone gives a specific rotation of "+(alpha/(LAB_POL.L*sol.tubeC)).toFixed(2)+" degrees per (dm x g/mL), and it counts in the extraction. Choose a new, different concentration, fill, hunt the darkest point, and record afresh.");
    paintAll();
  };
  paintAll();
}
function paintPl87Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#plTblPanel"),pD=stage.querySelector("#plData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.sols))return;
  const sol=pl87Sol(b);
  const ex=polExtract(sol.runs);
  const solNames=["A","B","C"];
  const causeTxt=c=>c==="nozero"?T("مستبعد: سُجّل قبل أخذ زاوية الصفر بالماء المقطر فلا صفر يُطرح منه","Excluded: recorded before the distilled water zero angle was taken, so there is no zero to subtract from it")
    :c==="bubble"?T("مستبعد: فقاعة هواء في الأنبوبة في مسار الضوء فلا ظلمة حقيقية","Excluded: an air bubble in the tube in the path of the light, so no true dark minimum")
    :c==="bright"?T("مستبعد: سُجّل والمجال بعيد عن أظلم نقطة بما يتجاوز التسامح 0.3 درجة","Excluded: recorded while the field stood off its darkest point beyond the 0.3 degree tolerance")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات الاستخراج: قياسات محسوبة ","Extraction gates: counted runs ")+g.counted+T(" عند تركيزات مختلفة عددها "," at distinct concentrations numbering ")+g.distinct+T(" من "," of ")+g.need+T(" مطلوبة"," required")+(ex.ok?" ✓":"")
    +(g.nozero?T("، ويوجد قياس مستبعد لأنه سُجّل قبل زاوية الصفر"," , and there is a run excluded because it was recorded before the zero angle"):"")
    +(g.bubble?T("، ويوجد قياس مستبعد لوجود فقاعة هواء في الأنبوبة"," , and there is a run excluded for an air bubble in the tube"):"")
    +(g.bright?T("، ويوجد قياس مستبعد لعدم تطابق السطوع عند تسجيله"," , and there is a run excluded for the brightness mismatch at its recording"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول المحلول ","Table of solution ")}<b>Solution ${solNames[b.ix||0]}</b>${T(". ثوابت المنصة المعلنة: أنبوبة عينة طولها "," . The stated bench constants: a sample tube of length ")}<b dir="ltr">l = 2 dm</b>${T("، ومقياس دائري بورنية أقل قراءة لها "," , a circular scale with a vernier of least count ")}<b dir="ltr">0.1°</b>${T("، وتسامح سطوع "," , a brightness tolerance of ")}<b dir="ltr">0.3°</b>${T(" حول أظلم نقطة، وقوارير سكر معدنية من "," around the darkest point, and prepared sugar flasks from ")}<b dir="ltr">0.05</b>${T(" إلى "," to ")}<b dir="ltr">0.30 g/mL</b>${T(". زاوية الصفر بالماء المقطر لهذا المحلول "," . The distilled water zero angle of this solution ")}${sol.zeroRec!=null?`<b dir="ltr">${polFmt1(sol.zeroRec)}°</b>${T(" كما ثبتت بموضع وقوف المحلّل نفسه في المرحلة الأولى"," as it was fixed by the standing position of the analyzer itself in phase one")}`:T("لم تُسجَّل بعد، فسجّلها أولًا والأنبوبة فيها ماء مقطر","is not recorded yet, so record it first with distilled water in the tube")}${T(". كل قراءة محلّل في الجدول هي موضع وقوف المحلّل نفسه لحظة التسجيل كما رسمه المقياس والورنية، والدوران α لكل قياس هو قراءة المحلّل ناقص زاوية الصفر، والقياس المحسوب هو ما سُجّل بعد الصفر وبلا فقاعة في الأنبوبة وعند أظلم نقطة في حدود التسامح، والمطلوب 5 قياسات محسوبة عند خمسة تركيزات مختلفة."," . Every analyser reading in the table is the standing position of the analyzer itself at the moment of recording, as the scale and vernier drew it, the rotation alpha of every run is the analyser reading minus the zero angle, a run counts when it was recorded after the zero, with no bubble in the tube, and at the darkest point within the tolerance, and 5 counted runs at five different concentrations are required.")}</p>`;
  if(sol.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("التركيز c (g/mL)","Concentration c (g/mL)")}</th><th>${T("قراءة المحلّل A (درجة)","Analyser reading A (deg)")}</th><th>${T("زاوية الصفر (درجة)","Zero angle (deg)")}</th><th>${T("الدوران α (درجة)","Rotation α (deg)")}</th><th>${T("[α] للقياس: α/(l·c)","[α] of the run: α/(l·c)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${sol.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${polFmt2(r.c)}</td><td dir="ltr">${polFmt1(r.A)}</td><td dir="ltr">${r.zero!=null?polFmt1(r.zero):"·"}</td><td dir="ltr">${r.alpha!=null?polFmt1(r.alpha):"·"}</td><td dir="ltr">${r.counted?(r.alpha/(LAB_POL.L*r.c)).toFixed(2):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delpl87="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذا المحلول: أكمل المرحلة الأولى أولًا بتسجيل زاوية الصفر والأنبوبة فيها ماء مقطر والمجال عند أظلم نقطة، ثم اختر قارورة سكر واملأ الأنبوبة وطارد أظلم نقطة الجديدة وسجّل قراءة المحلّل.","No runs yet for this solution: complete phase one first by recording the zero angle with distilled water in the tube and the field at its darkest point, then choose a sugar flask, fill the tube, hunt the new darkest point, and record the analyser reading.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if((sol.runs.length||sol.zeroRec!=null)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="pl87Redo" style="margin-top:8px;min-height:44px">${T("مسح قياسات هذا المحلول والبدء من جديد بصفر جديد","Clear the runs of this solution and start afresh with a new zero")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delpl87]").forEach(bt=>bt.onclick=()=>{sol.runs.splice(+bt.dataset.delpl87,1);if(session._pl87Paint)session._pl87Paint();else paintPl87Data(session);});
  const rd=pT.querySelector("#pl87Redo");
  if(rd)rd.onclick=()=>{
    sol.zeroTrue=polGenZero();sol.zeroRec=null;sol.tubeC=0;sol.a=65.0;sol.bubble=false;sol.fillN=0;sol.runs=[];
    if(session._pl87Paint)session._pl87Paint();
  };
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Solution ${solNames[b.ix||0]}${T(" : الدوران ضد التركيز، والدوران النوعي هو ميل الخط المار بالأصل مقسومًا على طول الأنبوبة"," : rotation against concentration, and the specific rotation is the slope of the line through the origin divided by the tube length")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.c,y:p.alpha})),{prefix:"pl87G",aria:T("رسم الدوران ضد التركيز من قراءاتك","Graph of the rotation against the concentration from your readings"),xTitle:T("التركيز c (g/mL)","Concentration c (g/mL)"),yTitle:T("الدوران α (درجة)","Rotation α (deg)"),xMin:0,yMin:0,fit:fit,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(1)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قياس محسوب من قراءاتك أنت: إحداثيها الأفقي التركيز الذي اخترته من قواريره، وإحداثيها الرأسي الدوران الذي حسبته من قراءتيك، والخط هو خط القانون المار بالأصل لأن دورانًا صفريًا عند تركيز صفري، وميله هو الدوران النوعي في طول الأنبوبة.","Every point is a counted run from your own readings: its horizontal coordinate is the concentration you chose from its flasks and its vertical coordinate is the rotation you computed from your two readings, and the line is the line of the law through the origin, because the rotation is zero at zero concentration, and its slope is the specific rotation times the tube length.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 5 قياسات محسوبة عند خمسة تركيزات مختلفة: قياسات هذا المحلول المحسوبة الآن ","The extraction opens after 5 counted runs at five different concentrations: the counted runs of this solution now are ")}${g.counted}${T(" عند تركيزات مختلفة عددها "," at distinct concentrations numbering ")}${g.distinct}${T(". أكمل قياساتك بعد زاوية الصفر، وبلا فقاعة في الأنبوبة، وعند أظلم نقطة في حدود 0.3 درجة.",". Complete your runs after the zero angle, with no bubble in the tube, and at the darkest point within 0.3 degree.")}</p>`;
    if(g.nozero){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل قبل أخذ زاوية الصفر بالماء المقطر. الدوران فرق بين قراءتين، فإذا لم تُقَس القراءة الأولى أصلًا صار كل فرق مبنيًا عليها مزاحًا بمقدار صفر مفترض مجهول، ولا توجد قراءة محلّل مهما دقّت تصلح هذا لأن الخطأ ليس فيها بل في مرجعها الغائب. المطلوب بالضبط: املأ الأنبوبة بالماء المقطر، وطارد أظلم نقطة حتى يستقر مؤشر السطوع عند أدناه، وسجّل الصفر بموضع وقوف المحلّل، ثم أعد قياس التركيزات بعده.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: it was recorded before the distilled water zero angle was taken. A rotation is a difference between two readings, so if the first reading was never measured at all, every difference built on it is offset by an unknown assumed zero, and no analyser reading, however accurate, can repair this, because the error is not in it but in its missing reference. Exactly what is required: fill the tube with distilled water, hunt the darkest point until the brightness indicator settles at its lowest, record the zero at the standing position of the analyzer, then measure the concentrations again after it.")}</p>`;
    }
    if(g.bubble){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل وفي الأنبوبة فقاعة هواء في مسار الضوء. الفقاعة تشتت الضوء وتعترض مساره فلا ينطفئ المجال عند عبور المحلّل للمستوى المدوَّر انطفاءً حقيقيًا، ويبقى سطوعه عند ربع أقصاه على الأقل، فأظلم نقطة التي وقف عندها المسجّل وهمية تصنعها الفقاعة ولا تطابق موضع العبور. المطلوب بالضبط: اضغط وسادة إزالة فقاعة الهواء في المشهد بعد الملء وقبل المطاردة، وتأكد أن مؤشر السطوع يستطيع بلوغ الصفر عند أظلم نقطة، ثم سجّل.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: it was recorded with an air bubble in the tube in the path of the light. The bubble scatters the light and blocks its path, so the field does not truly extinguish when the analyser crosses the rotated plane, and its brightness stays at a quarter of its maximum at least, so the darkest point the recorder stopped at is a false one made by the bubble and does not match the crossing position. Exactly what is required: tap the bubble clearing pad in the scene after filling and before hunting, make sure the brightness indicator can reach zero at the darkest point, then record.")}</p>`;
    }
    if(g.bright){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل والمجال بعيد عن أظلم نقطة بما يتجاوز تسامح السطوع المعلن 0.3 درجة، فزاويته لا تطابق موضع عبور المستوى المدوَّر وعدم تطابق السطوع هو السبب المسمى. عند أظلم نقطة وحدها ينطفئ المجال بقانون مالوس انطفاءً تامًا، وأي وقوف قبلها أو بعدها يدخل زاوية مزاحة عن الدوران الحقيقي بمقدار وقوفه كله، فيزيح نقطة القياس عن خط القانون ويكذب الميل. المطلوب بالضبط: دوّر المحلّل بسحب قرصه بيدك ببطء ذهابًا وإيابًا حول أظلم نقطة وأنت تراقب مجال الرؤية ومؤشر السطوع حتى يستقر المؤشر عند أدناه تمامًا، ثم سجّل.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: it was recorded while the field stood off its darkest point beyond the stated brightness tolerance of 0.3 degree, so its angle does not match the crossing position of the rotated plane, and the brightness mismatch is the named cause. At the darkest point alone the field extinguishes completely by the Malus law, and any stop before it or after it enters an angle shifted from the true rotation by the whole of its offset, shifting the point of the run off the line of the law and falsifying the slope. Exactly what is required: rotate the analyser by dragging its disc by hand slowly back and forth around the darkest point while watching the field of view and the brightness indicator until the indicator settles at its very lowest, then record.")}</p>`;
    }
    pD.innerHTML=out;return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${pi+1}${T(": التركيز "," : concentration ")}${polFmt2(p.c)} g/mL${T("، فالدوران من قراءاتك "," , so the rotation from your readings is ")}${polFmt1(p.alpha)}°</span><b dir="ltr">α·c = ${(p.alpha*p.c).toFixed(3)}, c² = ${(p.c*p.c).toFixed(4)}</b></div>`;
  });
  const errPct=ex.err;
  const score=Math.max(0,Math.min(100,Math.round(100-8*errPct)));
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات التركيز عبر نقاطك كلها","The sums of the products and of the squares of the concentration across all your points")}</span><b dir="ltr">Σ(α·c) = ${ex.sxy.toFixed(3)}, Σ(c²) = ${ex.sxx.toFixed(4)}</b></div>
   <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك، وهو الدوران النوعي في طول الأنبوبة لأن القانون α يساوي [α] في l في c","The slope of the line through the origin fitted to your points, which is the specific rotation times the tube length, because the law is alpha equals [alpha] times l times c")}</span><b dir="ltr">slope = ${ex.sxy.toFixed(3)} / ${ex.sxx.toFixed(4)} = ${ex.slope.toFixed(4)}</b></div>
   <div class="lab-xrow"><span>${T("الدوران النوعي المستخرج: الميل مقسومًا على طول الأنبوبة l","The extracted specific rotation: the slope divided by the tube length l")}</span><b dir="ltr">[α] = ${ex.slope.toFixed(4)} / ${LAB_POL.L} = ${ex.spec.toFixed(4)} °/(dm·g/mL)</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة للسكروز عند 20 درجة مئوية لخط الصوديوم D ونسبة خطأ دورانك النوعي المستخرج عنها","The accepted value of sucrose at 20 degrees Celsius for the sodium D line, and the percentage error of your extracted specific rotation against it")}</span><b dir="ltr">[α] accepted = +66.5 °/(dm·g/mL), error = ${ex.err.toFixed(2)}%</b></div>
  </div>
  <button class="btn primary block" id="pl87Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.sols.map((ss,i2)=>{
    const e2=polExtract(ss.runs);
    return "Solution "+solNames[i2]+": "+(e2.ok?T("مكتمل، دورانه النوعي ","complete, its specific rotation ")+e2.spec.toFixed(2)+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("قياسات محسوبة ","counted runs ")+e2.gates.counted+"/5");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم المحاليل: ","Solutions progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#pl87Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows87=sol.runs.filter(r=>r.counted).map(r=>[r.c,r.alpha]);window.LAB_REPORT={n:87,rows:rows87,cols:{c:["التركيز c (g/mL)","Concentration c (g/mL)"],alpha:["الدوران α (درجة)","Rotation α (deg)"]},meta:{runs:rows87.length,zero:sol.zeroRec,tubeLength:LAB_POL.L,specExt:+ex.spec.toFixed(4),specAcc:LAB_POL.SPEC},graph:{pts:rows87},result:{sym:"[α]",value:+ex.spec.toFixed(4),unit:"",accepted:LAB_POL.SPEC,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست الدوران النوعي لمحلول السكر بالبولاريمتر على المحلول "+solNames[b.ix||0]+": طاردت أظلم نقطة لمجال الرؤية والأنبوبة فيها ماء مقطر بتدوير المحلّل بسحب قرصه بيدك، وثبتت زاوية الصفر بموضع وقوف المحلّل نفسه عند "+polFmt1(sol.zeroRec)+" درجة كما قرأتها على المقياس الدائري والورنية، ثم في كل قياس ملأت الأنبوبة من قارورة سكر اخترتها بضغطها في المشهد، وطاردت أظلم نقطة الجديدة وسجلت موضع المحلّل، فبنيت جدول الدوران α ضد التركيز c من قراءاتك أنت. رسمت α ضد c فجاءت نقاطك على خط يمر بالأصل ميله "+ex.slope.toFixed(4)+"، وقسمته على طول الأنبوبة 2 dm فخرج دورانك النوعي المستخرج "+ex.spec.toFixed(4)+" درجة لكل (dm × g/mL)، ضد القيمة المقبولة للسكروز +66.5 بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: كيرالية جزيئات السكر تدوّر مستوى الاستقطاب بمقدار يتناسب مع التركيز وطول المسار، والبولاريمتر يقرأ هذا الدوران من موضع أظلم نقطة وحدها، وصفر الماء المقطر هو المرجع الذي بدونه ينزاح كل دوران.",
      "You measured the specific rotation of a sugar solution with the polarimeter, on solution "+solNames[b.ix||0]+": you hunted the darkest point of the field of view with distilled water in the tube, rotating the analyser by dragging its disc by hand, and the zero angle was fixed by the standing position of the analyzer itself at "+polFmt1(sol.zeroRec)+" degrees, as you read it on the circular scale and vernier; then in every run you filled the tube from a sugar flask of your choice by tapping it in the scene, hunted the new darkest point, and recorded the position of the analyzer, building your table of the rotation alpha against the concentration c from your own readings. You plotted alpha against c and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+", and dividing it by the tube length of 2 dm gave your extracted specific rotation of "+ex.spec.toFixed(4)+" degrees per (dm x g/mL), against the accepted value of sucrose, +66.5, with an error of "+ex.err.toFixed(2)+" percent. The lesson: the chirality of the sugar molecules rotates the plane of polarization by an amount proportional to the concentration and the path length, the polarimeter reads this rotation from the position of the darkest point alone, and the distilled water zero is the reference without which every rotation is offset.");
    completeExp(session.exp,score,explain);
    if(session._pl87Paint)session._pl87Paint();
  };
}

/* ---------- Exp 87 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[87]=buildPl87Bench;
window.ORB_LAB_87={meta:{id:87,engine:"1.0"},
  mount:function(session){return buildPl87Bench(session);},
  paintData:function(session){return paintPl87Data(session);},
  extract:polExtract,state:polState,scene:pl87SceneInner,sol:pl87Sol,gen:polGenZero,POL:LAB_POL};
