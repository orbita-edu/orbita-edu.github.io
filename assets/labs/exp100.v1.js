/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 100 (the
   spectrograph: calibrate a diffraction grating with the
   known mercury lines, graph sin(theta) against lambda,
   then measure the unknown lamp lines and read their
   wavelengths off the calibration, identifying the
   element).
   Ninth and final bench of the optics expansion 92-100,
   born to the current standard: the bench code lives here
   in labs/exp100.v1.js and is loaded on demand by the
   small loader in index.html the first time a learner
   enters Experiment 100; it is cached by the browser
   after that first load.

   Registration: loading this file registers the bench
   with the platform exactly as the other optics modules
   do (LAB_BENCH_BUILDERS[100] = buildSpec100Bench) and
   publishes window.ORB_LAB_100 = { meta: { id: 100,
   engine: "1.0" }, mount, paintData, extract, scene,
   smp, state, SPEC } for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   other optics splits: the LAB_DEFS[100] descriptor (its
   init runs only through startBenchLab, which the loader
   wraps, so LAB_SPEC100 exists by the time it runs), the
   theory, quiz and numeric content for experiment 100,
   and the fs100 workspace shell, the accordion prep
   contract and prediction, free play, sound and the Orbi
   guidance blocks, which read this module's functions at
   run time behind their existing typeof guards. The
   realistic apparatus is drawn with the shared
   ORB_OPTICS_KIT from the shell: the discharge lamp in
   its housing cabled to its supply, the collimator tube
   with the slit screw the student turns by hand, the
   grating in its mount on the spectrometer table, the
   telescope arm the student swings by hand, and the
   eyepiece inset with its crosshair where each spectral
   line is centred before recording. Below the table the
   magnified vernier strip is read by eye to 0.05 degree.
   The stated grating (600 lines per mm) on its plate is
   an engraved given; the hidden unknowns of each sample
   are the true grating spacing, close to nominal, and
   the identity and wavelengths of the mystery lamp.
   ===================================================================== */
"use strict";
/* Typed readings (keypad campaign, optics batch): Record
   opens the Orbita keypad; the student reads the scale,
   marker, meter or display and types the value, recorded
   exactly as typed into table, graph, extraction and the
   score out of 100 by deviation bands. Only impossible
   entries outside the instrument range are rejected, named
   by the pad. _true is only the no-keypad fallback. */
var orbGradeB=function(e){e=Math.abs(+e||0);
  return typeof orbGrade==="function"?orbGrade(e):
    e<=1.5?100:e<=2.5?95:e<=3.5?90:e<=5?80:e<=7.5?65:
    e<=10?50:e<=15?35:e<=25?20:10;};
var orbGradeTextB=function(e){
  return typeof orbGradeText==="function"?orbGradeText(e):
    "Deviation "+Math.abs(+e||0).toFixed(2)+"% · Marks "+
    orbGradeB(e)+"/100";};
var typeRec=function(fields,fn){
  if(typeof orbKeypad==="function")
    orbKeypad({fields:fields,onDone:fn});
  else fn(fields.map(function(f){return f._true;}));};

/* ---------- Exp 100 constants and the spectrograph physics ---------- */
const LAB_SPEC100={
  LINES_MM:600,      /* stated grating ruling, lines per mm, on the plate */
  D_NOM:1666.7,      /* stated nominal grating spacing, nm */
  /* Mercury calibration lines, stated on the lamp card,
     nm, with their colours. At the nominal spacing the
     first-order angles asin(lambda/d) are 14.05, 15.16,
     17.14, 19.13 and 20.33 degrees (recomputed). */
  HG:[
    {lam:404.7,col:"#8b6ff0",nameAr:"بنفسجي",nameEn:"violet"},
    {lam:435.8,col:"#4a7de0",nameAr:"أزرق",nameEn:"blue"},
    {lam:491.6,col:"#35b6c9",nameAr:"سماوي",nameEn:"cyan"},
    {lam:546.1,col:"#3fbf5a",nameAr:"أخضر",nameEn:"green"},
    {lam:579.1,col:"#f2c93c",nameAr:"أصفر",nameEn:"yellow"}
  ],
  /* Three mystery lamps. d is the hidden true grating
     spacing in nm, within 0.5 percent of nominal; lines
     are the true emission wavelengths, hidden until the
     extraction identifies the element against the small
     reference table in the prep. Hydrogen Balmer lines
     410.2, 434.0, 486.1, 656.3; helium 447.1, 501.6,
     587.6, 667.8; sodium 568.8, 589.3, 616.1 nm. */
  SAMPLES:[
    {d:1659.0,elAr:"الهيدروجين",elEn:"hydrogen",
     nameAr:"مصباح مجهول أ",nameEn:"Mystery lamp A",
     lines:[
       {lam:410.2,col:"#8b6ff0",nameAr:"بنفسجي",nameEn:"violet"},
       {lam:434.0,col:"#4a7de0",nameAr:"أزرق",nameEn:"blue"},
       {lam:486.1,col:"#35b6c9",nameAr:"سماوي",nameEn:"cyan"},
       {lam:656.3,col:"#e0483e",nameAr:"أحمر",nameEn:"red"}]},
    {d:1674.0,elAr:"الهيليوم",elEn:"helium",
     nameAr:"مصباح مجهول ب",nameEn:"Mystery lamp B",
     lines:[
       {lam:447.1,col:"#4a7de0",nameAr:"أزرق",nameEn:"blue"},
       {lam:501.6,col:"#3fbf5a",nameAr:"أخضر",nameEn:"green"},
       {lam:587.6,col:"#f2c93c",nameAr:"أصفر",nameEn:"yellow"},
       {lam:667.8,col:"#e0483e",nameAr:"أحمر",nameEn:"red"}]},
    {d:1663.0,elAr:"الصوديوم",elEn:"sodium",
     nameAr:"مصباح مجهول ج",nameEn:"Mystery lamp C",
     lines:[
       {lam:568.8,col:"#a8d13c",nameAr:"أخضر مصفر",nameEn:"yellow-green"},
       {lam:589.3,col:"#f2c93c",nameAr:"أصفر",nameEn:"yellow"},
       {lam:616.1,col:"#e07b2a",nameAr:"برتقالي",nameEn:"orange"}]}
  ],
  NEED_CAL:4,        /* stated counted mercury lines the calibration needs */
  NEED_UNK:3,        /* stated counted unknown lines the extraction needs */
  THMIN:12,THMAX:26, /* counted first-order window, degrees */
  ASTEP:0.05,        /* vernier granularity, degrees */
  CENTRE:0.20,       /* stated centring tolerance on the crosshair, degrees */
  SLIT_MAX:0.12,     /* widest counted slit width, mm */
  MAXROWS:30         /* most rows the table holds */
  /* Generation audit, run at build time against the
     shipped extractor below (perfect learner: telescope
     zeroed on the direct beam, slit narrow, every mercury
     line and every unknown line centred on the crosshair
     and recorded at its standing vernier angle on the
     0.05 degree grid): the extracted unknown wavelengths
     land within 0.35 percent of the true lines on all
     three lamps, and a 200-seed scatter audit of the
     per-session line-position scatter (0.04 degree at
     vernier granularity) keeps the worst extracted
     wavelength error under 0.8 percent, far inside the
     standing 3.5 percent rule, and the element
     identification unambiguous against the reference
     table. The calibration graph is sin(theta) against
     lambda through the origin, slope 1/d; each unknown
     wavelength is d times sin(theta) from the student's
     own calibration, never from the nominal plate value.
     The gates that keep it honest are the ones stated on
     the bench: with the lamp off there are no lines and
     recording is refused; a row taken before the
     telescope zero is set on the direct beam is excluded;
     a slit wider than 0.12 mm blurs the lines and is
     excluded; an unknown line recorded before four
     mercury lines are counted is excluded, calibration
     first; a telescope angle with no line centred on the
     crosshair, an angle outside the 12 to 26 degree
     first-order window, or a line already counted is
     excluded; and no extraction opens before four counted
     mercury lines and three counted unknown lines. */
};
function spec100Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function spec100Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function spec100Fmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
/* The standing position of one spectral line in degrees:
   asin(lambda/d) with the per-session reading scatter at
   instrument granularity, rounded to the 0.05 degree
   vernier grid. Displayed equals stored equals scored:
   this is where the line stands in the eyepiece and the
   angle a centred record stamps. */
function spec100LineTh(def,lamp,line){
  let th=Math.asin(Math.min(1,line.lam/def.d))*180/Math.PI;
  if(typeof orbScatter==="function")
    th+=orbScatter("spec100:"+def.nameEn+":"+lamp+":"+line.lam,0.04);
  return Math.round(th/LAB_SPEC100.ASTEP)*LAB_SPEC100.ASTEP;
}
function spec100LinesOf(def,lamp){return lamp==="hg"?LAB_SPEC100.HG:def.lines;}
/* The line nearest the telescope angle, and its offset. */
function spec100Nearest(def,lamp,th){
  let best=null;
  spec100LinesOf(def,lamp).forEach((ln,i)=>{
    const lt=spec100LineTh(def,lamp,ln),off=th-lt;
    if(!best||Math.abs(off)<Math.abs(best.off))
      best={ix:i,line:ln,th:lt,off:off};
  });
  return best;
}
/* The next suggested target: the first mercury line not
   yet counted, then the first unknown line not counted. */
function spec100Next(sm,def){
  const counted=(lamp,ix)=>sm.runs.some(r=>r.counted&&r.lamp===lamp&&r.lineIx===ix);
  for(let i=0;i<LAB_SPEC100.HG.length;i++)
    if(!counted("hg",i))return {lamp:"hg",ix:i,th:spec100LineTh(def,"hg",LAB_SPEC100.HG[i])};
  for(let i=0;i<def.lines.length;i++)
    if(!counted("unk",i))return {lamp:"unk",ix:i,th:spec100LineTh(def,"unk",def.lines[i])};
  return null;
}
function spec100State(b,sm){
  const def=LAB_SPEC100.SAMPLES[sm.ix0];
  const near=spec100Nearest(def,sm.lamp,sm.th);
  return {on:!!b.power,th:sm.th,lamp:sm.lamp,slit:sm.slit,zeroed:!!sm.zeroed,
    near:near,centred:!!(near&&Math.abs(near.off)<=LAB_SPEC100.CENTRE),
    cal:sm.runs.filter(r=>r.counted&&r.lamp==="hg").length,
    unk:sm.runs.filter(r=>r.counted&&r.lamp==="unk").length,
    next:spec100Next(sm,def)};
}
/* The shipped extraction, pure: it takes the learner's
   own recorded rows for one mystery lamp, separates
   counted from excluded, fits the calibration line
   sin(theta) = lambda/d through the origin to the
   counted mercury rows, and reads each counted unknown
   wavelength off that calibration. The element is the
   reference set whose lines the extracted wavelengths
   match best. */
function spec100Extract(runs,def){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={lamp:r.lamp,lineIx:r.lineIx,th:r.th,lam:r.lam,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const cal=counted.filter(r=>r.lamp==="hg")
    .map(r=>({lam:r.lam,th:r.th,sin:Math.sin(r.th*Math.PI/180)}))
    .sort((x,y)=>x.lam-y.lam);
  const unk=counted.filter(r=>r.lamp==="unk")
    .map(r=>({lineIx:r.lineIx,th:r.th,sin:Math.sin(r.th*Math.PI/180)}))
    .sort((x,y)=>x.th-y.th);
  let slope=null,dExt=null;
  if(cal.length>=2){
    let sxy=0,sxx=0;
    cal.forEach(p=>{sxy+=p.lam*p.sin;sxx+=p.lam*p.lam;});
    slope=sxy/sxx;dExt=1/slope;
  }
  const gates={counted:counted.length,cal:cal.length,unk:unk.length,
    needCal:LAB_SPEC100.NEED_CAL,needUnk:LAB_SPEC100.NEED_UNK,
    zero:excluded.some(r=>r.cause==="zero"),
    slit:excluded.some(r=>r.cause==="slit"),
    nocal:excluded.some(r=>r.cause==="nocal"),
    offcentre:excluded.some(r=>r.cause==="offcentre"),
    range:excluded.some(r=>r.cause==="range"),
    repeat:excluded.some(r=>r.cause==="repeat")};
  if(!dExt||cal.length<LAB_SPEC100.NEED_CAL||unk.length<LAB_SPEC100.NEED_UNK)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,
      cal:cal,unk:unk,slope:slope,dExt:dExt};
  const found=unk.map(u=>{
    const lamExt=dExt*u.sin;
    const trueLam=def.lines[u.lineIx].lam;
    return {lineIx:u.lineIx,th:u.th,sin:u.sin,lamExt:lamExt,
      trueLam:trueLam,err:Math.abs(lamExt-trueLam)/trueLam*100};
  });
  const err=Math.max.apply(null,found.map(f=>f.err));
  const rms=Math.sqrt(cal.reduce((a,p)=>{
    const d=p.sin-slope*p.lam;return a+d*d;},0)/cal.length);
  return {ok:true,gates:gates,counted:counted,excluded:excluded,
    cal:cal,unk:unk,slope:slope,dExt:dExt,found:found,err:err,rms:rms};
}
function spec100Smp(b){return b.samples[b.ix];}
function spec100StateOf(b,sm){return spec100State(b,sm);}

/* ---------- Exp 100 flagship scene: the spectrograph in a
   720 x 500 workspace, drawn with the shared
   ORB_OPTICS_KIT from the shell. On the optical table:
   the discharge lamp in its housing cabled to its supply,
   the collimator tube with its slit, the grating in its
   mount on the spectrometer table with the divided
   circle, the faint coloured first-order beams fanning
   to their line angles, and the telescope arm the student
   swings by hand onto each line. Below the table the
   magnified vernier strip is read by eye to 0.05 degree
   and the eyepiece inset shows the spectral lines
   against the crosshair, blurred when the slit stands
   too wide. Sample selection is not drawn in the scene:
   it lives in the dock sample popover only, and the lamp
   power, the lamp choice and the telescope zero live in
   the side menu, with the supply rocker in the scene as
   the same hand control. */
const SPEC2={cx:372,cy:196,axisY:196,teleR:168,eyeX:596,eyeY:404,eyeR:62};
function spec100Dir(th){
  const a=th*Math.PI/180;
  return {x:Math.cos(a),y:-Math.sin(a)};
}
function spec100SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="spec2";
  const sm=spec100Smp(b);
  const def=LAB_SPEC100.SAMPLES[sm.ix0];
  const st=spec100State(b,sm);
  const C={x:SPEC2.cx,y:SPEC2.cy};
  const td=spec100Dir(sm.th);
  const T2={x:C.x+td.x*SPEC2.teleR,y:C.y+td.y*SPEC2.teleR};
  const lampCol=sm.lamp==="hg"?"#b9c8ff":"#ffd97a";
  /* ----- beams: lamp through collimator to the grating,
     the direct beam, and the coloured first-order fan ----- */
  let beams="";
  if(st.on){
    beams+=OK.beam({x1:196,y1:SPEC2.axisY,x2:C.x-8,y2:C.y,color:"#e8eef4",w:2.2});
    beams+=OK.beam({x1:C.x+8,y1:C.y,x2:C.x+150,y2:C.y,color:"#e8eef4",w:1.4});
    spec100LinesOf(def,sm.lamp).forEach(ln=>{
      const lt=spec100LineTh(def,sm.lamp,ln),d2=spec100Dir(lt);
      beams+=OK.beam({x1:C.x,y1:C.y,x2:C.x+d2.x*158,y2:C.y+d2.y*158,
        color:ln.col,w:Math.abs(sm.th-lt)<=LAB_SPEC100.CENTRE?2.6:1.5});
    });
    beams+=`<circle cx="${C.x}" cy="${C.y}" r="6" fill="#ffffff" opacity=".28"/>`;
  }
  /* ----- telescope arm, swung by hand ----- */
  const teleAng=-sm.th;
  const arm=`<g>
    <line x1="${C.x}" y1="${C.y}" x2="${T2.x.toFixed(1)}" y2="${T2.y.toFixed(1)}" stroke="#39414b" stroke-width="6" stroke-linecap="round" opacity=".55"/>
    <g transform="rotate(${teleAng.toFixed(2)} ${C.x} ${C.y})">
      <g transform="translate(${C.x+86} ${C.y})">
        ${OK.telescopeTube({p:P,x:0,y:0,len:118})}
      </g>
    </g>
    ${sm.sel==="tele"?`<circle cx="${T2.x.toFixed(1)}" cy="${T2.y.toFixed(1)}" r="34" fill="none" stroke="#f0b93e" stroke-width="1.8" stroke-dasharray="6 4" opacity=".9"/>`:""}
    <text x="${T2.x.toFixed(1)}" y="${(T2.y-44).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("ذراع التلسكوب: اسحبها بيدك","Telescope arm: drag by hand")}</text>
  </g>`;
  /* ----- grating on the spectrometer table ----- */
  const grating=`<g>
    ${OK.spectrometerTable({p:P,x:C.x,y:272,r:84,angle:sm.th})}
    ${OK.stem({p:P,x:C.x,y0:C.y+36,y1:258})}
    ${OK.gratingPlate({p:P,x:C.x,y:C.y,h:96,stemY:258})}
    ${OK.plate({x:C.x,y:318,w:210,h:17,label:T("محزوز 600 خط/مم · طاولة مطياف","GRATING 600 LINES/MM"),fs:9})}
  </g>`;
  /* ----- slit screw knob on the collimator ----- */
  const slitAng=(sm.slit-0.02)/0.28*270-135;
  const slitKnob=`<g>
    ${OK.knob({p:P,x:238,y:146,r:17,angle:slitAng,selected:sm.sel==="slit"})}
    <text x="238" y="120" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("برغي الشق: أدره بيدك","Slit screw: turn by hand")}</text>
    <text x="238" y="176" text-anchor="middle" font-size="10" fill="${sm.slit<=LAB_SPEC100.SLIT_MAX?"#9fe8b4":"#ffb3ab"}" font-family="ui-monospace,Menlo,Consolas,monospace">${spec100Fmt2(sm.slit)} mm</text>
  </g>`;
  /* ----- magnified vernier strip, read by eye ----- */
  const vx0=24,vx1=452,vcx=(vx0+vx1)/2,pxDeg=52;
  let vticks="";
  for(let k=-90;k<=90;k++){
    const v=Math.round((sm.th+k*0.05)*20)/20;
    const x=vcx+k*0.05*pxDeg;
    if(x<vx0+10||x>vx1-10)continue;
    const t20=((Math.round(v*20)%20)+20)%20;
    const major=t20===0,half=t20===10;
    vticks+=`<line x1="${x.toFixed(1)}" y1="356" x2="${x.toFixed(1)}" y2="${major?384:half?378:370}" stroke="#d7dee6" stroke-width="${major?1.6:0.9}"/>`;
    if(major)vticks+=`<text x="${x.toFixed(1)}" y="402" text-anchor="middle" font-size="10.5" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(v)}</text>`;
  }
  const lampName=sm.lamp==="hg"?T("مصباح الزئبق (معايرة)","Mercury lamp (calibration)")
    :T(def.nameAr,def.nameEn);
  const vernier=`<g>
    <text x="${vx0}" y="340" font-size="10" font-weight="700" fill="#9fb0bd">${T("فيرنيه الدائرة المقسمة مكبرًا · زاوية الحيود θ · اسحب الشريط أو الذراع","VERNIER, MAGNIFIED · DIFFRACTION ANGLE θ · DRAG THE STRIP")}</text>
    <rect x="${vx0}" y="348" width="${vx1-vx0}" height="76" rx="8" fill="#10141a" stroke="#3c454f" stroke-width="1"/>
    ${vticks}
    <polygon points="${vcx-5},348 ${vcx+5},348 ${vcx},356" fill="#f0b93e"/>
    <line x1="${vcx}" y1="356" x2="${vcx}" y2="424" stroke="#f0b93e" stroke-width="1.8"/>
    <text x="${vx0}" y="448" font-size="10.5" fill="#d7dee6">${T("قراءة الزاوية الآن:","The angle reading now:")} <tspan font-size="17" font-weight="800" fill="#ffd97a" font-family="ui-monospace,Menlo,Consolas,monospace">θ · deg</tspan><tspan font-size="11" fill="#9fb0bd"> · ${lampName}</tspan></text>
    <text x="${vx0}" y="470" font-size="10" fill="#9fb0bd">${sm.zeroed
      ?T("الصفر معاير على الحزمة المباشرة. وسّط كل خط على الصليب وسجّل.","Zero set on the direct beam. Centre each line on the crosshair and record.")
      :T("الصفر غير معاير: أدر التلسكوب حتى θ = 0 على الحزمة المباشرة ثم ثبّت الصفر من القائمة.","Zero not set: swing the telescope to θ = 0 on the direct beam, then set the zero in the side menu.")}</text>
    <text x="${vx0}" y="490" font-size="10" fill="#9fb0bd">${T("خطوط معايرة محسوبة ","Counted calibration lines ")}${st.cal}/${LAB_SPEC100.NEED_CAL}${T(" · خطوط مجهولة محسوبة "," · counted unknown lines ")}${st.unk}/${LAB_SPEC100.NEED_UNK}${T(" · عرض الشق "," · slit width ")}${spec100Fmt2(sm.slit)} mm</text>
  </g>`;
  /* ----- eyepiece inset: lines against the crosshair ----- */
  let eyeLines="";
  if(st.on){
    const blur=sm.slit>LAB_SPEC100.SLIT_MAX?5:1.6;
    spec100LinesOf(def,sm.lamp).forEach(ln=>{
      const lt=spec100LineTh(def,sm.lamp,ln);
      const dx=(lt-sm.th)*190;
      if(Math.abs(dx)>SPEC2.eyeR-4)return;
      eyeLines+=`<line x1="${(SPEC2.eyeX+dx).toFixed(1)}" y1="${SPEC2.eyeY-SPEC2.eyeR+8}" x2="${(SPEC2.eyeX+dx).toFixed(1)}" y2="${SPEC2.eyeY+SPEC2.eyeR-8}" stroke="${ln.col}" stroke-width="${blur}" opacity=".92" stroke-linecap="round"/>`;
    });
  }
  const eye=`<g>
    <defs><clipPath id="spec100EyeClip"><circle cx="${SPEC2.eyeX}" cy="${SPEC2.eyeY}" r="${SPEC2.eyeR}"/></clipPath></defs>
    ${OK.eyepieceView({p:P,cx:SPEC2.eyeX,cy:SPEC2.eyeY,r:SPEC2.eyeR})}
    <g clip-path="url(#spec100EyeClip)">
      <rect x="${SPEC2.eyeX-SPEC2.eyeR}" y="${SPEC2.eyeY-SPEC2.eyeR}" width="${SPEC2.eyeR*2}" height="${SPEC2.eyeR*2}" fill="#0b0e13"/>
      ${eyeLines}
      <line x1="${SPEC2.eyeX}" y1="${SPEC2.eyeY-SPEC2.eyeR}" x2="${SPEC2.eyeX}" y2="${SPEC2.eyeY+SPEC2.eyeR}" stroke="#f0b93e" stroke-width="1.4"/>
      <line x1="${SPEC2.eyeX-SPEC2.eyeR}" y1="${SPEC2.eyeY}" x2="${SPEC2.eyeX+SPEC2.eyeR}" y2="${SPEC2.eyeY}" stroke="#f0b93e" stroke-width="1" opacity=".65"/>
    </g>
    <text x="${SPEC2.eyeX}" y="${SPEC2.eyeY-SPEC2.eyeR-16}" text-anchor="middle" font-size="10" font-weight="700" fill="#9fb0bd">${T("العدسة العينية والصليب","EYEPIECE AND CROSSHAIR")}</text>
    <text x="${SPEC2.eyeX}" y="${SPEC2.eyeY+SPEC2.eyeR+24}" text-anchor="middle" font-size="10.5" fill="${st.on&&st.centred?"#9fe8b4":"#9fb0bd"}">${!st.on?T("المصباح مطفأ: لا خطوط","Lamp off: no lines")
      :st.centred?T("الخط موسّط على الصليب: سجّل الآن","Line centred on the crosshair: record now")
      :T("أدر الذراع حتى يقف خط على الصليب","Swing the arm until a line stands on the crosshair")}</text>
  </g>`;
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="230" rx="350" ry="215" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="312" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="312" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="312" width="720" height="188" fill="url(#${P}-bench)"/>
   <rect x="0" y="312" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:104,y1:66,x2:70,y2:120,sag:22})}
   ${OK.lampSupply({p:P,x:14,y:8,w:138,h:58,on:b.power,label:"LAMP PSU"})}
   ${OK.opticalTable({p:P,x:14,y:70,w:692,h:252})}
   ${beams}
   ${OK.dischargeLamp({p:P,x:34,y:118,w:58,h:150,on:b.power,tubeCol:lampCol,axisY:SPEC2.axisY,label:sm.lamp==="hg"?"Hg":"?"})}
   <text x="63" y="292" text-anchor="middle" font-size="9.5" fill="#d7dee6">${lampName}</text>
   ${OK.collimatorTube({p:P,x:104,y:SPEC2.axisY,len:196,on:b.power,slitCol:lampCol})}
   ${slitKnob}
   ${grating}
   ${arm}
   ${vernier}
   ${eye}`;
}

/* ---------- Exp 100 bench builder ---------- */
function buildSpec100Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=LAB_SPEC100.SAMPLES.map((s,i)=>({ix0:i,th:8,slit:0.06,
      zeroed:false,lamp:"hg",sel:"tele",runs:[]}));
    b.ix=0;b.tblOpen=false;
  }
  if(b.power===undefined)b.power=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="spec100State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="spec100Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل المطياف: اسحب ذراع التلسكوب أو شريط الفيرنيه بيدك لتدوير التلسكوب حول المحزوز وتوسيط كل خط طيفي على صليب العدسة العينية، وأدر برغي الشق بيدك حتى يضيق الشق فتحدّ الخطوط، واقرأ الفيرنيه المكبر بعينك لأقرب 0.05 درجة، وعاير صفر التلسكوب على الحزمة المباشرة وبدّل بين مصباح الزئبق والمصباح المجهول وطاقة المصباح من القائمة الجانبية أو مفتاح وحدة التغذية، وبدّل المصابيح المجهولة من قائمة العينات في الدوك، واستخدم الأسهم للعنصر المحدد وTab للتبديل بين الذراع والشق","The spectrograph workspace: drag the telescope arm or the vernier strip by hand to swing the telescope about the grating and centre each spectral line on the eyepiece crosshair, turn the slit screw by hand until the slit is narrow and the lines sharp, read the magnified vernier by eye to the nearest 0.05 degree, set the telescope zero on the direct beam and switch between the mercury lamp and the mystery lamp and the lamp power from the side menu or the supply rocker, switch mystery lamps from the dock sample popover, and use the arrow keys for the selected element with Tab to cycle arm and slit")}"><svg id="spec100Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة مطياف واقعية على طاولة بصرية: مصباح تفريغ في مسكنه ووحدة تغذية وأنبوب موازاة بشق ومحزوز حيود على طاولة مطياف بدائرة مقسمة وحزم ملونة من الرتبة الأولى وذراع تلسكوب تدور بيدك، وشريط فيرنيه مكبر وعدسة عينية بصليب تظهر فيها الخطوط الطيفية","A realistic spectrograph bench on an optical table: a discharge lamp in its housing with its supply, a collimator tube with slit, a diffraction grating on a spectrometer table with divided circle, coloured first-order beams and a telescope arm you swing by hand, with a magnified vernier strip and an eyepiece with crosshair showing the spectral lines")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="spec100TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="spec100Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs100-ctl" id="spec100CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="spec100Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="spec100Hint"></p>
   <div id="spec100TblPanel" style="display:none"></div>
   <div id="spec100Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#spec100Hint");
  const svg=q("#spec100Svg");
  const smp=()=>spec100Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=spec100SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_SPEC100.SAMPLES[sm.ix0],ex=spec100Extract(sm.runs,sd),st=spec100State(b,sm);
    const done=b.samples.filter(s2=>spec100Extract(s2.runs,LAB_SPEC100.SAMPLES[s2.ix0]).ok).length;
    const tb=q("#spec100TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.runs.length+")";
    const rb=q("#spec100Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل زاوية الخط","Record the line angle");
    const ro=q("#spec100Readout");
    if(ro)ro.textContent=(sm.lamp==="hg"?"Hg":T("مجهول","unknown"))+" · slit "+spec100Fmt2(sm.slit)+" mm";
    const stx=q("#spec100State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id100=T(sd.nameAr,sd.nameEn)+" · 600 lines/mm ("+(b.ix+1)+"/3)";
        const exN=ex.excluded?ex.excluded.length:0;
        const rec100=T("اتسجل: ","Recorded: ")+sm.runs.length+T(" قياسات · خطوط معايرة محسوبة "," runs · counted calibration lines ")+ex.gates.cal
          +T(" من "," of ")+LAB_SPEC100.NEED_CAL
          +T(" · خطوط مجهولة محسوبة "," · counted unknown lines ")+ex.gates.unk
          +T(" من "," of ")+LAB_SPEC100.NEED_UNK
          +(exN?T(" · مستبعدة "," · excluded ")+exN+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        let step100,nxt100;
        if(!st.on){
          step100=T("الخطوة: ","Step: ")+id100+T(": طاقة المصباح مطفأة فلا خطوط طيفية في العدسة العينية."," : the lamp power is off, so no spectral lines stand in the eyepiece.");
          nxt100=T("شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد.","Switch the lamp power on at the bench switches in the side menu, or at the supply rocker in the scene.");
        }else if(!sm.zeroed){
          step100=T("الخطوة: ","Step: ")+id100+T(": صفر التلسكوب غير معاير بعد، أدر الذراع إلى الحزمة المباشرة على الورنية."," : the telescope zero is not set yet; swing the arm to the direct beam on the vernier.");
          nxt100=T("اسحب ذراع التلسكوب أو شريط الفيرنيه حتى تقف الزاوية عند صفر على الحزمة المباشرة غير المنحرفة، ثم ثبّت الصفر من القائمة الجانبية. من غير معايرة لا زاوية تُحسَب.","Drag the telescope arm or the vernier strip until the angle stands at zero on the direct, undeviated beam, then set the zero from the side menu. Without calibration no angle counts.");
        }else if(sm.slit>LAB_SPEC100.SLIT_MAX){
          step100=T("الخطوة: ","Step: ")+id100+T(": الشق واسع عند "+spec100Fmt2(sm.slit)+" mm فالخطوط ضبابية عريضة في العدسة العينية."," : the slit stands wide at "+spec100Fmt2(sm.slit)+" mm, so the lines are broad and blurred in the eyepiece.");
          nxt100=T("أدر برغي الشق بيدك حتى يضيق الشق إلى 0.12 mm أو أقل، فتحدّ الخطوط ويمكن توسيطها على الصليب بدقة.","Turn the slit screw by hand until the slit narrows to 0.12 mm or less, so the lines sharpen and can be centred on the crosshair precisely.");
        }else if(ex.ok){
          step100=T("الخطوة: ","Step: ")+id100+T(": المعايرة مكتملة والخطوط المجهولة مقاسة والاستخراج مفتوح."," : the calibration is complete, the unknown lines are measured, and the extraction is open.");
          nxt100=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو سجّل خطوطًا أخرى لتقوية منحنى المعايرة.","Open the graph and extraction panel and press the finish button, or record more lines to strengthen the calibration curve.");
        }else if(st.cal<LAB_SPEC100.NEED_CAL){
          step100=T("الخطوة: ","Step: ")+id100+T(": مرحلة المعايرة بمصباح الزئبق، خطوط محسوبة "+st.cal+" من 5، اقرأ الزاوية على الورنية واكتبها عند التسجيل.",": the calibration stage with the mercury lamp, counted lines "+st.cal+" of 5; read the angle on the vernier and type it when recording.");
          nxt100=T("أدر ذراع التلسكوب حتى يقف خط زئبق على صليب العدسة العينية، واقرأ الفيرنيه المكبر لأقرب 0.05° وسجّل، وكرر عند الخطوط البنفسجي والأزرق والسماوي والأخضر والأصفر المعلنة أطوالها الموجية، حتى أربعة خطوط محسوبة على الأقل.","Swing the telescope arm until a mercury line stands on the eyepiece crosshair, read the magnified vernier to the nearest 0.05 degree, and record; repeat at the violet, blue, cyan, green and yellow lines of stated wavelength, to at least four counted lines.");
        }else{
          step100=T("الخطوة: ","Step: ")+id100+T(": المعايرة جاهزة، مرحلة المصباح المجهول، خطوط محسوبة "+st.unk+" من "+sd.lines.length+"."," : the calibration is ready, the mystery lamp stage, counted lines "+st.unk+" of "+sd.lines.length+".");
          nxt100=T("بدّل إلى المصباح المجهول من القائمة الجانبية، وأدر ذراع التلسكوب حتى يقف كل خط مجهول على الصليب وسجّل زاويته، حتى ثلاثة خطوط محسوبة على الأقل، فتقرأ أطوالها الموجية من منحنى معايرتك وتعرّف العنصر.","Switch to the mystery lamp in the side menu, swing the telescope arm until each unknown line stands on the crosshair, and record its angle, to at least three counted lines, so their wavelengths are read off your calibration curve and the element identified.");
        }
        stx.textContent=step100+"\n"+rec100+"\n"+T("اللي جاي: ","Next: ")+nxt100;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintSpec100Data(session);};
  session._specPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp(),sd=LAB_SPEC100.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+": قياساته وزاويته وشقه ومعايرة صفره ومصباحه محفوظة كما تركتها. بيانات المصابيح الأخرى محفوظة كما هي ولا تتداخل أبدًا.",
      "You fitted "+sd.nameEn+": its rows, angle, slit, zero calibration and lamp are preserved exactly as you left them. The data of the other lamps are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only:
     the room shell calls this bench's own fitSample through
     the session, never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  const togglePower=()=>{
    b.power=!b.power;
    hint.textContent=b.power
      ?T("تعمل طاقة المصباح: خطوط الطيف في العدسة العينية الآن. عاير صفر التلسكوب على الحزمة المباشرة، وضيّق الشق حتى تحدّ الخطوط، ثم عاير بخطوط الزئبق المعلنة قبل قياس المجهول.",
        "The lamp power is on: the spectral lines stand in the eyepiece now. Set the telescope zero on the direct beam, narrow the slit until the lines sharpen, then calibrate with the stated mercury lines before measuring the unknown.")
      :T("أُطفئت طاقة المصباح: لا خطوط ولا تسجيل حتى تشغّلها.",
        "The lamp power is off: no lines and no recording until you switch it on.");
    paintAll();
  };
  const setZero=()=>{
    const sm=smp();
    if(sm.zeroed){
      hint.textContent=T("صفر التلسكوب معاير أصلًا على الحزمة المباشرة لهذا المصباح: أدر الذراع إلى خطوط الطيف وسجّلها.",
        "The telescope zero is already set on the direct beam for this lamp: swing the arm to the spectral lines and record them.");
      return;
    }
    if(Math.abs(sm.th)>0.5){
      hint.textContent=T("لا يمكن تثبيت الصفر والزاوية عند θ = "+spec100Fmt2(sm.th)+"°: المعايرة تكون على الحزمة المباشرة نفسها. اسحب ذراع التلسكوب أو شريط الفيرنيه حتى تقف الزاوية عند صفر، حيث لا انحراف، ثم ثبّت الصفر من القائمة الجانبية.",
        "The zero cannot be set with the angle at theta = "+spec100Fmt2(sm.th)+" degrees: calibration belongs on the direct beam itself. Drag the telescope arm or the vernier strip until the angle stands at zero, where there is no deviation, then set the zero from the side menu.");
      return;
    }
    sm.zeroed=true;
    hint.textContent=T("ثبّت صفر التلسكوب على الحزمة المباشرة: كل زاوية تقرؤها على الفيرنيه من الآن هي زاوية حيود الخط من اتجاه الحزمة المباشرة. عاير الآن بخطوط الزئبق المعلنة أطوالها الموجية.",
      "You set the telescope zero on the direct beam: every angle you read on the vernier from now is the diffraction angle of the line from the direct beam direction. Calibrate now with the mercury lines of stated wavelength.");
    paintAll();
  };
  const switchLamp=()=>{
    const sm=smp(),sd=LAB_SPEC100.SAMPLES[sm.ix0];
    sm.lamp=sm.lamp==="hg"?"unk":"hg";
    hint.textContent=sm.lamp==="hg"
      ?T("ركّبت مصباح الزئبق للمعايرة: خطوطه الخمسة معلنة الأطوال الموجية 404.7 و435.8 و491.6 و546.1 و579.1 nm. وسّط كل خط على الصليب وسجّل زاويته.",
        "You fitted the mercury lamp for calibration: its five lines have stated wavelengths 404.7, 435.8, 491.6, 546.1 and 579.1 nm. Centre each line on the crosshair and record its angle.")
      :T("ركّبت "+sd.nameAr+": خطوطه غير معلنة الأطوال الموجية. وسّط كل خط على الصليب وسجّل زاويته، وستقرأ طوله الموجي من منحنى معايرتك بالزئبق.",
        "You fitted "+sd.nameEn+": its line wavelengths are not stated. Centre each line on the crosshair and record its angle, and its wavelength will be read off your mercury calibration curve.");
    paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_SPEC100.SAMPLES[sm.ix0],ex=spec100Extract(sm.runs,sd);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة المصباح","Lamp power"),sub:b.power?T("تعمل","ON"):T("مطفأة","OFF"),on:b.power},
         {label:T("المصباح المركّب","Lamp fitted"),sub:sm.lamp==="hg"?T("زئبق (معايرة)","Mercury (calibration)"):T(sd.nameAr,sd.nameEn),on:sm.lamp==="unk"},
         {label:T("معايرة صفر التلسكوب","Telescope zero calibration"),sub:sm.zeroed?T("معاير على الحزمة المباشرة","Set on the direct beam"):T("أدر الذراع إلى θ = 0° ثم اضغط هنا","Swing the arm to theta = 0 degrees, then press here"),on:sm.zeroed}],
       pick:i=>{if(!session.finished){if(i===0)togglePower();else if(i===1)switchLamp();else setZero();}}},
      {title:T("المصباح قيد القياس","Lamp in use"),
       lines:[T(sd.nameAr,sd.nameEn)+" · 600 lines/mm",
         T("خطوط معايرة محسوبة ","Counted calibration lines ")+ex.gates.cal+"/"+LAB_SPEC100.NEED_CAL,
         T("خطوط مجهولة محسوبة ","Counted unknown lines ")+ex.gates.unk+"/"+LAB_SPEC100.NEED_UNK,
         sm.zeroed?T("الصفر معاير ✓","Zero calibrated ✓"):T("الصفر غير معاير بعد","Zero not calibrated yet"),
         T("عرض الشق ","Slit width ")+spec100Fmt2(sm.slit)+" mm"]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#spec100TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#spec100TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. Drag state is tracked by
     pointerId and cleared on that pointer's pointerup or
     pointercancel; a move never cancels it. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const clamp=(v,a,c)=>Math.max(a,Math.min(c,v));
  const snapTh=v=>clamp(Math.round(v/LAB_SPEC100.ASTEP)*LAB_SPEC100.ASTEP,0,30);
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if(p.x>=10&&p.x<=162&&p.y>=4&&p.y<=72){
      togglePower();e.preventDefault();return;
    }
    if(Math.hypot(p.x-238,p.y-146)<34){
      sm.sel="slit";
      drag={role:"slit",pid:e.pointerId,cx:238,cy:146,
        a0:Math.atan2(p.y-146,p.x-238)*180/Math.PI,v0:sm.slit};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
    if(p.y>=322&&p.x>=20&&p.x<=458){
      sm.sel="tele";
      drag={role:"vernier",pid:e.pointerId,x0:p.x,v0:sm.th};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.x>SPEC2.cx-40&&p.y<330){
      sm.sel="tele";
      drag={role:"tele",pid:e.pointerId,
        a0:Math.atan2(-(p.y-SPEC2.cy),p.x-SPEC2.cx)*180/Math.PI,v0:sm.th};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
  });
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="tele"){
      const a=Math.atan2(-(p.y-SPEC2.cy),p.x-SPEC2.cx)*180/Math.PI;
      sm.th=Math.round(snapTh(drag.v0+(a-drag.a0))*20)/20;
    }else if(drag.role==="vernier"){
      sm.th=Math.round(snapTh(drag.v0+(p.x-drag.x0)*0.01)*20)/20;
    }else{
      const a=Math.atan2(p.y-drag.cy,p.x-drag.cx)*180/Math.PI;
      let d=a-drag.a0;
      if(d>180)d-=360;if(d<-180)d+=360;
      sm.slit=Math.round(clamp(drag.v0+d*0.001,0.02,0.30)*100)/100;
    }
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    if(e&&e.type==="pointerup")applyDrag(svgPt(e));
    drag=null;
    paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#spec100Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const sm=smp();
    if(e.key==="Tab"){
      e.preventDefault();
      sm.sel=sm.sel==="tele"?"slit":"tele";
      paintAll();return;
    }
    let dlt=0;
    if(e.key==="ArrowRight"||e.key==="ArrowUp")dlt=1;
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown")dlt=-1;
    else return;
    e.preventDefault();
    const big=e.shiftKey?5:1;
    if(sm.sel==="tele")sm.th=Math.round(snapTh(sm.th+dlt*0.05*big)*20)/20;
    else sm.slit=Math.round(clamp(sm.slit+dlt*0.01*big,0.02,0.30)*100)/100;
    paintAll();
  });
  q("#spec100Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),sd=LAB_SPEC100.SAMPLES[sm.ix0],st=spec100State(b,sm);
    if(!st.on){
      hint.textContent=T("التسجيل مرفوض الآن: المصباح مطفأ فلا خطوط طيفية في العدسة العينية أصلًا ولا شيء يُقاس. شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد، ثم وسّط خطًا على الصليب وسجّل.",
        "Recording is refused now: the lamp is off, so no spectral lines stand in the eyepiece at all, and there is nothing to measure. Switch the lamp power on at the bench switches in the side menu or at the supply rocker in the scene, then centre a line on the crosshair and record.");
      return;
    }
    if(sm.runs.length>=LAB_SPEC100.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذا المصباح: أكمل من الرسم والاستخراج، أو احذف قياسًا من جدوله، أو امسح قياساته وابدأ من جديد.","You reached the maximum number of rows for this lamp: continue from the graph and extraction, or delete a row from its table, or clear its rows and start afresh.");return;}
    /* Displayed equals stored equals scored: the recorded
       angle is the standing vernier reading on its 0.05
       degree grid, and the line is the one nearest the
       crosshair. */
    const th=Math.round(sm.th*20)/20;
    const near=st.near;
    const rowN=sm.runs.length+1;
    let cause=null;
    if(!sm.zeroed)cause="zero";
    else if(sm.slit>LAB_SPEC100.SLIT_MAX)cause="slit";
    else if(sm.lamp==="unk"&&st.cal<LAB_SPEC100.NEED_CAL)cause="nocal";
    else if(!near||Math.abs(near.off)>LAB_SPEC100.CENTRE)cause="offcentre";
    else if(sm.runs.some(r=>r.counted&&r.lamp===sm.lamp&&r.lineIx===near.ix))cause="repeat";
    typeRec([{title:"Diffraction angle θ",unit:"deg",min:0,max:40,_true:th,
      hint:T("اقرأ زاوية الحيود على ورنية التلسكوب واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the diffraction angle on the telescope vernier and type it yourself; recorded as typed.")}],
    function(vals){
    if(!cause&&(vals[0]<LAB_SPEC100.THMIN||vals[0]>LAB_SPEC100.THMAX))cause="range";
    sm.runs.push({lamp:sm.lamp,lineIx:near?near.ix:-1,th:vals[0],
      lam:sm.lamp==="hg"&&near?near.line.lam:null,
      counted:!cause,cause:cause});
    if(cause)hint.textContent=spec100CauseHint(cause,rowN,sm,sd);
    else hint.textContent=sm.lamp==="hg"
      ?T("سجّلت القياس "+rowN+": خط الزئبق "+near.line.nameAr+" المعلن "+spec100Fmt1(near.line.lam)+" nm عند θ = "+spec100Fmt2(vals[0])+"°، وهو محسوب في المعايرة. وسّط خط الزئبق التالي على الصليب وسجّل، حتى أربعة خطوط محسوبة على الأقل ثم بدّل إلى المصباح المجهول.",
        "You recorded row "+rowN+": the mercury "+near.line.nameEn+" line, stated "+spec100Fmt1(near.line.lam)+" nm, at theta = "+spec100Fmt2(vals[0])+" degrees, and it counts in the calibration. Centre the next mercury line on the crosshair and record, to at least four counted lines, then switch to the mystery lamp.")
      :T("سجّلت القياس "+rowN+": خط مجهول "+near.line.nameAr+" عند θ = "+spec100Fmt2(vals[0])+"°، وهو محسوب. طوله الموجي سيُقرأ من منحنى معايرتك في لوحة الرسم والاستخراج. وسّط الخط المجهول التالي وسجّل، حتى ثلاثة خطوط محسوبة على الأقل.",
        "You recorded row "+rowN+": an unknown "+near.line.nameEn+" line at theta = "+spec100Fmt2(vals[0])+" degrees, and it counts. Its wavelength will be read off your calibration curve in the graph and extraction panel. Centre the next unknown line and record, to at least three counted lines.");
    paintAll();});
  };
  paintAll();
}
/* The named refusal text for every gate of this bench. */
function spec100CauseHint(cause,rowN,sm,sd){
  if(cause==="zero")return T("سجّلت القياس "+rowN+"، لكنه مستبعد من الاستخراج: صفر التلسكوب غير معاير، فالزاوية المقروءة لا يُعرف مرجعها من الحزمة المباشرة. المطلوب: اسحب ذراع التلسكوب حتى θ تساوي صفرًا على الحزمة المباشرة وثبّت الصفر من القائمة الجانبية، ثم أعد القياس عند خطوطك.",
    "You recorded row "+rowN+", but it is excluded from the extraction: the telescope zero is not set, so the angle read has no known reference from the direct beam. What is required: drag the telescope arm until theta equals zero on the direct beam and set the zero from the side menu, then measure again at your lines.");
  if(cause==="slit")return T("سجّلت القياس "+rowN+"، لكنه مستبعد من الاستخراج: الشق واسع عند "+spec100Fmt2(sm.slit)+" mm فالخط ضبابي عريض وتوسيطه على الصليب غير جدير بالثقة. المطلوب: أدر برغي الشق بيدك حتى يضيق الشق إلى 0.12 mm أو أقل فتحدّ الخطوط، ثم سجّل من جديد.",
    "You recorded row "+rowN+", but it is excluded from the extraction: the slit stands wide at "+spec100Fmt2(sm.slit)+" mm, so the line is broad and blurred and centring it on the crosshair is not trustworthy. What is required: turn the slit screw by hand until the slit narrows to 0.12 mm or less and the lines sharpen, then record afresh.");
  if(cause==="nocal")return T("سجّلت القياس "+rowN+"، لكنه مستبعد من الاستخراج: قست خطًا مجهولًا قبل إكمال المعايرة، فلا منحنى معايرة يُقرأ منه طوله الموجي بعد. المطلوب: بدّل إلى مصباح الزئبق وسجّل أربعة من خطوطه المعلنة على الأقل، ثم عد إلى المصباح المجهول.",
    "You recorded row "+rowN+", but it is excluded from the extraction: you measured an unknown line before completing the calibration, so no calibration curve exists yet to read its wavelength from. What is required: switch to the mercury lamp and record at least four of its stated lines, then return to the mystery lamp.");
  if(cause==="range")return T("سجّلت القياس "+rowN+"، لكنه مستبعد من الاستخراج: الزاوية θ = "+spec100Fmt2(sm.th)+"° خارج نافذة الرتبة الأولى المعلنة من 12° إلى 26°. المطلوب: خطوط الرتبة الأولى داخل النافذة، فخطوط الرتبة الثانية عند زوايا أكبر بكثير ولا تدخل معايرة الرتبة الأولى.",
    "You recorded row "+rowN+", but it is excluded from the extraction: the angle theta = "+spec100Fmt2(sm.th)+" degrees lies outside the stated first-order window of 12 to 26 degrees. What is required: first-order lines inside the window, for second-order lines stand at far larger angles and never enter a first-order calibration.");
  if(cause==="offcentre")return T("سجّلت القياس "+rowN+"، لكنه مستبعد من الاستخراج: لا خط موسّط على صليب العدسة العينية عند هذه الزاوية، فالرقم المسجل ليس زاوية خط. المطلوب: أدر ذراع التلسكوب ببطء حتى يقف خط طيفي على الصليب تمامًا، ثم سجّل.",
    "You recorded row "+rowN+", but it is excluded from the extraction: no line stands centred on the eyepiece crosshair at this angle, so the number recorded is not the angle of a line. What is required: swing the telescope arm slowly until a spectral line stands exactly on the crosshair, then record.");
  return T("سجّلت القياس "+rowN+"، لكنه مستبعد من الاستخراج: هذا الخط محسوب في جدولك من قبل وتكراره لا يضيف جديدًا. المطلوب: خط آخر لم يُحسب بعد، حتى تكتمل المعايرة والخطوط المجهولة.",
    "You recorded row "+rowN+", but it is excluded from the extraction: this line is already counted in your table and repeating it adds nothing new. What is required: another line not counted yet, until the calibration and the unknown lines are complete.");
}

/* The calibration graph: axes drawn from the first
   moment, mercury points as recorded, the calibration
   line through the origin once two counted lines stand,
   and the unknown lines projected onto it once the
   extraction opens. */
function spec100Graph(ex){
  const W=360,H=300,ml=54,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  const xMin=380,xMax=700,yMin=0,yMax=0.42;
  const X=v=>ml+(v-xMin)/(xMax-xMin)*pw, Y=v=>mt+ph-(v-yMin)/(yMax-yMin)*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMin+(xMax-xMin)*i/4,yv=yMin+(yMax-yMin)*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(2)}</text>`;
  }
  let inner="";
  if(ex.slope){
    inner+=`<line class="lab-fit" x1="${X(xMin).toFixed(1)}" y1="${Y(Math.min(yMax,ex.slope*xMin)).toFixed(1)}" x2="${X(xMax).toFixed(1)}" y2="${Y(Math.min(yMax,ex.slope*xMax)).toFixed(1)}"/>`;
  }
  inner+=ex.cal.map(p=>`<circle class="lab-pt" cx="${X(p.lam).toFixed(1)}" cy="${Y(p.sin).toFixed(1)}" r="4.5"/>`).join("");
  if(ex.ok){
    inner+=ex.found.map(f=>`<line x1="${X(f.lamExt).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(f.lamExt).toFixed(1)}" y2="${Y(f.sin).toFixed(1)}" stroke="var(--amber)" stroke-width="1.2" stroke-dasharray="4 3"/><circle class="lab-pt-peak" cx="${X(f.lamExt).toFixed(1)}" cy="${Y(f.sin).toFixed(1)}" r="6"/>`).join("");
  }
  return `<div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم جيب زاوية الحيود ضد الطول الموجي: نقاط معايرة الزئبق وخط المعايرة والخطوط المجهولة مسقطة عليه","Graph of the sine of the diffraction angle against wavelength: the mercury calibration points, the calibration line, and the unknown lines projected onto it")}">
     <defs><clipPath id="spec100GClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#spec100GClip)">${inner}</g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("الطول الموجي λ (nm)","Wavelength lambda (nm)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">sin θ</text>
   </svg></div>`;
}
function paintSpec100Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#spec100TblPanel"),pD=stage.querySelector("#spec100Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=spec100Smp(b),sd=LAB_SPEC100.SAMPLES[smp.ix0];
  const ex=spec100Extract(smp.runs,sd);
  const causeTxt=c=>c==="zero"?T("مستبعد: صفر التلسكوب غير معاير","Excluded: telescope zero not set")
    :c==="slit"?T("مستبعد: الشق أوسع من 0.12 mm","Excluded: slit wider than 0.12 mm")
    :c==="nocal"?T("مستبعد: مجهول قبل إكمال المعايرة","Excluded: unknown before calibration complete")
    :c==="range"?T("مستبعد: زاوية خارج نافذة الرتبة الأولى","Excluded: angle outside the first-order window")
    :c==="offcentre"?T("مستبعد: لا خط على الصليب","Excluded: no line on the crosshair")
    :c==="repeat"?T("مستبعد: خط محسوب من قبل","Excluded: a line already counted")
    :T("محسوب","Counted");
  const g=ex.gates;
  /* ----- readings table panel (behind the table button):
     academic headers stand from the first moment ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,sd.nameEn)}</b>${T("، المحزوز المعلن "," , stated grating ")}<b dir="ltr">600 lines/mm</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("المصباح والخط","Lamp and line")}</th><th>${T("زاوية الحيود θ (°)","Diffraction angle theta (degrees)")}</th><th>sin θ</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
    const ln=r.lineIx>=0?spec100LinesOf(sd,r.lamp)[r.lineIx]:null;
    const lineTxt=r.lamp==="hg"
      ?T("زئبق ","Mercury ")+(ln?T(ln.nameAr,ln.nameEn)+" · "+spec100Fmt1(ln.lam)+" nm":"")
      :T("مجهول ","Unknown ")+(ln?T(ln.nameAr,ln.nameEn):"");
    return `<tr><td dir="ltr">${i+1}</td><td>${lineTxt}</td><td dir="ltr">${spec100Fmt2(r.th)}</td><td dir="ltr">${spec100Fmt3(Math.sin(r.th*Math.PI/180))}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delspec2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  if(smp.runs.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="spec100ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذا المصباح والبدء من جديد","Clear all rows of this lamp and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delspec2]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delspec2,1);if(session._specPaint)session._specPaint();});
  const clrS=pT.querySelector("#spec100ClearSmp");
  if(clrS)clrS.onclick=()=>{smp.runs=[];smp.th=8;smp.slit=0.06;smp.zeroed=false;smp.lamp="hg";if(session._specPaint)session._specPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : منحنى المعايرة sin θ ضد λ من خطوط الزئبق، والأطوال الموجية المجهولة مقروءة منه"," : the calibration curve sin theta against lambda from the mercury lines, and the unknown wavelengths read off it")}</h3>`;
  out+=spec100Graph(ex);
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد أربعة خطوط معايرة محسوبة من الزئبق وثلاثة خطوط مجهولة محسوبة بهذا المصباح: خطوط معايرتك المحسوبة الآن ","The extraction opens after four counted mercury calibration lines and three counted unknown lines with this lamp: your counted calibration lines now are ")}${AR(g.cal)}${T(" وخطوطك المجهولة المحسوبة "," and your counted unknown lines ")}${AR(g.unk)}${T(". عاير أولًا بخطوط الزئبق المعلنة، ثم بدّل إلى المصباح المجهول وقس خطوطه، والشق ضيق والصفر معاير على الحزمة المباشرة وكل خط موسّط على الصليب.",". Calibrate first with the stated mercury lines, then switch to the mystery lamp and measure its lines, with the slit narrow, the zero set on the direct beam, and every line centred on the crosshair.")}</p>`;
    if(g.zero||g.slit||g.nocal){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد وسببه معلن باسمه: صفر غير معاير فلا مرجع للزاوية، أو شق واسع فالخط ضبابي، أو خط مجهول قبل إكمال المعايرة فلا منحنى يُقرأ منه. المطلوب بالضبط: عاير الصفر على الحزمة المباشرة، وضيّق الشق إلى 0.12 mm أو أقل، وأكمل معايرة الزئبق قبل المجهول.","The honesty gate: your table holds an excluded row with its cause stated by name: an uncalibrated zero leaving the angle without a reference, a wide slit leaving the line blurred, or an unknown line before the calibration is complete leaving no curve to read from. Exactly what is required: set the zero on the direct beam, narrow the slit to 0.12 mm or less, and complete the mercury calibration before the unknown.")}</p>`;
    }
    if(g.range||g.offcentre||g.repeat){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد وسببه معلن باسمه: زاوية خارج نافذة الرتبة الأولى، أو لا خط موسّط على الصليب، أو خط محسوب من قبل. المطلوب بالضبط: خطوط جديدة داخل النافذة موسّطة على الصليب تمامًا.","The honesty gate: your table holds an excluded row with its cause stated by name: an angle outside the first-order window, no line centred on the crosshair, or a line already counted. Exactly what is required: fresh lines inside the window, centred exactly on the crosshair.")}</p>`;
    }
    const sumLine100a=b.samples.map((s2,i2)=>{
      const e2x=spec100Extract(s2.runs,LAB_SPEC100.SAMPLES[s2.ix0]);
      return T("المصباح ","Lamp ")+(i2+1)+": "+(e2x.ok?T("مكتمل","complete"):T("معايرة ","calibration ")+e2x.gates.cal+"/"+LAB_SPEC100.NEED_CAL+T(" · مجهول "," · unknown ")+e2x.gates.unk+"/"+LAB_SPEC100.NEED_UNK);
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine100a}</p>`;
    pD.innerHTML=out;
    return;
  }
  const errPct=ex.err;
  const score=orbGradeB(errPct);
  const foundRows=ex.found.map(f=>{
    const ln=sd.lines[f.lineIx];
    return `<div class="lab-xrow"><span>${T("الخط المجهول ","The unknown ")+T(ln.nameAr,ln.nameEn)+T(" عند θ = "," line at theta = ")+spec100Fmt2(f.th)+"°"}</span><b dir="ltr">λ = d·sinθ = ${spec100Fmt1(ex.dExt)} × ${spec100Fmt3(f.sin)} = ${spec100Fmt1(f.lamExt)} nm (true ${spec100Fmt1(f.trueLam)} nm, error ${f.err.toFixed(2)}%)</b></div>`;
  }).join("");
  out+=`<div class="lab-extract">
   <div class="lab-xrow"><span>${T("نقاط معايرتك المحسوبة من خطوط الزئبق المعلنة","Your counted calibration points from the stated mercury lines")}</span><b dir="ltr">n = ${ex.cal.length}, λ = ${spec100Fmt1(ex.cal[0].lam)} … ${spec100Fmt1(ex.cal[ex.cal.length-1].lam)} nm</b></div>
   <div class="lab-xrow"><span>${T("ميل خط المعايرة sin θ ضد λ من نقاطك، وهو مقلوب تباعد المحزوز","The slope of your calibration line sin theta against lambda, the reciprocal of the grating spacing")}</span><b dir="ltr">slope = 1/d = ${ex.slope.toExponential(3)} nm⁻¹, rms = ${ex.rms.toExponential(2)}</b></div>
   <div class="lab-xrow"><span>${T("التعويض: تباعد المحزوز من معايرتك أنت، لا من لوحة الاسمي","Substituting: the grating spacing from your own calibration, not from the nominal plate")}</span><b dir="ltr">d = 1/slope = ${spec100Fmt1(ex.dExt)} nm (nominal ${LAB_SPEC100.D_NOM} nm)</b></div>
   ${foundRows}
   <div class="lab-xrow"><span>${T("تعريف العنصر: الأطوال الموجية المستخرجة تطابق خطوط","Element identification: the extracted wavelengths match the lines of")}</span><b>${T(sd.elAr,sd.elEn)}</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="spec100Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine100=b.samples.map((s2,i2)=>{
    const sd2=LAB_SPEC100.SAMPLES[s2.ix0],e2x=spec100Extract(s2.runs,sd2);
    return T("المصباح ","Lamp ")+(i2+1)+": "+(e2x.ok?T("مكتمل، عنصره ","complete, its element ")+T(sd2.elAr,sd2.elEn)+T(" بخطأ أقصى "," with a worst error of ")+e2x.err.toFixed(2)+"%":T("معايرة ","calibration ")+e2x.gates.cal+"/"+LAB_SPEC100.NEED_CAL+T(" · مجهول "," · unknown ")+e2x.gates.unk+"/"+LAB_SPEC100.NEED_UNK);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine100}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#spec100Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows100=smp.runs.filter(r=>r.counted).map(r=>[r.th,r.lamp==="hg"?r.lam:null]);window.LAB_REPORT={n:100,rows:rows100,cols:{th:["زاوية الحيود θ (°)","Diffraction angle theta (degrees)"],lam:["الطول الموجي λ (nm)","Wavelength lambda (nm)"]},meta:{runs:ex.cal.length+ex.unk.length,dExt:+ex.dExt.toFixed(1),lamExt:+ex.found[0].lamExt.toFixed(1),element:sd.elEn},graph:{pts:ex.cal.map(p=>[p.lam,p.sin])},result:{sym:"λ",value:+ex.found[0].lamExt.toFixed(1),unit:"nm",accepted:ex.found[0].trueLam,errPct:errPct}};}catch(e){}
    const explain=T(
      "عرّفت عنصر "+sd.nameAr+" بالمطياف: شغّلت المصباح، وعايرت صفر التلسكوب على الحزمة المباشرة، وضيّقت الشق حتى حدّت الخطوط، ثم وسّطت "+ex.cal.length+" من خطوط الزئبق المعلنة أطوالها الموجية على صليب العدسة العينية بيدك وسجّلت زوايا حيودها، فرسمت sin θ ضد λ من قياساتك أنت فجاء ميل خط المعايرة مقلوب تباعد المحزوز، وتباعدك المستخرج "+spec100Fmt1(ex.dExt)+" nm ضد الاسمي المعلن "+LAB_SPEC100.D_NOM+" nm. ثم بدّلت إلى المصباح المجهول وقست "+ex.found.length+" من خطوطه، وقرأت أطوالها الموجية من معايرتك: "+ex.found.map(f=>spec100Fmt1(f.lamExt)+" nm").join(" و")+"، فطابقت خطوط "+sd.elAr+" الحقيقية بخطأ أقصى "+ex.err.toFixed(2)+" بالمئة. الدرس: المطياف لا يعرف الأطوال الموجية من لوحته، بل من معايرة بخطوط معلومة ترسم منحنى يحوّل كل زاوية مقاسة إلى طول موجي، وبصمة الخطوط وحدها تعرّف العنصر.",
      "You identified the element of "+sd.nameEn+" with the spectrograph: you switched the lamp on, set the telescope zero on the direct beam, narrowed the slit until the lines sharpened, then centred "+ex.cal.length+" of the mercury lines of stated wavelength on the eyepiece crosshair by hand and recorded their diffraction angles, plotting sin theta against lambda from your own measurements so the slope of the calibration line gave the reciprocal of the grating spacing, your extracted spacing "+spec100Fmt1(ex.dExt)+" nm against the stated nominal "+LAB_SPEC100.D_NOM+" nm. Then you switched to the mystery lamp, measured "+ex.found.length+" of its lines, and read their wavelengths off your calibration: "+ex.found.map(f=>spec100Fmt1(f.lamExt)+" nm").join(", ")+", matching the true lines of "+sd.elEn+" with a worst error of "+ex.err.toFixed(2)+" percent. The lesson: a spectrograph does not know wavelengths from its plate, but from a calibration with known lines that draws a curve turning every measured angle into a wavelength, and the fingerprint of the lines alone identifies the element.");
    completeExp(session.exp,score,explain);
    if(session._specPaint)session._specPaint();
  };
}

/* ---------- Exp 100 registration glue ---------- */
LAB_BENCH_BUILDERS[100]=buildSpec100Bench;
window.ORB_LAB_100={meta:{id:100,engine:"1.0"},
  mount:function(session){return buildSpec100Bench(session);},
  paintData:function(session){return paintSpec100Data(session);},
  extract:spec100Extract,scene:spec100SceneInner,smp:spec100Smp,
  state:spec100StateOf,SPEC:LAB_SPEC100};
