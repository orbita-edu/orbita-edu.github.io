/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 99 (Brewster
   angle: the refractive index of a glass block from the
   polarisation minimum of the reflected beam, recorded
   at many incidence angles either side of the minimum,
   graphed as meter intensity against angle, the minimum
   located from the fitted Fresnel curve, and
   n = tan(theta_B)).
   Eighth bench of the optics expansion 92-100, born to
   the current standard: the bench code lives here in
   labs/exp99.v1.js and is loaded on demand by the small
   loader in index.html the first time a learner enters
   Experiment 99; it is cached by the browser after that
   first load.

   Registration: loading this file registers the bench
   with the platform exactly as the other optics modules
   do (LAB_BENCH_BUILDERS[99] = buildBrewBench) and
   publishes window.ORB_LAB_99 = { meta: { id: 99,
   engine: "1.0" }, mount, paintData, extract, scene,
   smp, state, BREW } for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   other optics splits: the LAB_DEFS[99] descriptor (its
   init runs only through startBenchLab, which the loader
   wraps, so LAB_BREW exists by the time it runs), the
   theory, quiz and numeric content for experiment 99,
   and the fs99 workspace shell, the accordion prep
   contract and prediction, free play, sound and the Orbi
   guidance blocks, which read this module's functions at
   run time behind their existing typeof guards. The
   realistic apparatus is drawn with the shared
   ORB_OPTICS_KIT from the shell: a red laser and its
   supply, the polariser disc the student rotates by hand
   to 45 degrees so the incident beam carries equal s and
   p parts, the glass block on its graduated rotation
   stage with vernier, turned by hand, the analyser disc
   on the reflected arm the student rotates by hand to
   cross the s part, and the photodetector with its
   analog panel meter read by eye in divisions. Below the
   table the magnified vernier strip is read by eye to
   0.1 degree and the meter stands beside it. The stated
   laser wavelength (650 nm) on the laser plate is an
   engraved given; the hidden unknown of each sample is
   the refractive index of its glass block, and the
   extracted value is that index from tan(theta_B).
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

/* ---------- Exp 99 constants and the Brewster physics ---------- */
const LAB_BREW={
  LAM:650,           /* stated laser wavelength, nm, on the laser plate */
  ANGLES:[44,46,48,50,52,54,56,58,60,62,64,66,68,70], /* suggested stations, degrees */
  /* Three glass blocks. n is the hidden true refractive
     index near the design values 1.46, 1.52 and 1.62,
     giving Brewster angles atan(n) of 55.63, 56.63 and
     58.38 degrees (recomputed). The polariser stands at
     45 degrees to the plane of incidence, so the incident
     beam carries equal s and p parts; the analyser is
     crossed to the s part and passes the p part only, so
     the meter reads I = K * Rp(theta) in divisions, with
     Rp the Fresnel p reflectance, zero exactly at the
     Brewster angle. K is about 1200 divisions at the
     standing gain: at n = 1.518 the readings run from
     about 15.5 divisions at 42 degrees down through
     0.05 at 56 degrees and up to about 50 at 70 degrees,
     a deep, honest minimum bracketed on both sides. */
  SAMPLES:[
    {n:1.462,nameAr:"كتلة زجاج أ",nameEn:"Glass block A"},
    {n:1.518,nameAr:"كتلة زجاج ب",nameEn:"Glass block B"},
    {n:1.624,nameAr:"كتلة زجاج ج",nameEn:"Glass block C"}
  ],
  NEED:9,            /* stated counted angles the extraction needs */
  SPAN:18,           /* stated minimum angular span of counted rows, degrees */
  SIDE:3,            /* stated counted angles needed on each side of the minimum */
  THMIN:40,THMAX:72, /* counted incidence window, degrees from the normal */
  ASTEP:0.1,         /* vernier granularity, degrees */
  MSTEP:0.5,         /* meter granularity, divisions */
  TOL:4,             /* stated polariser / analyser setting tolerance, degrees */
  K:1200,            /* nominal meter gain, divisions per unit Rp */
  MAXROWS:28         /* most rows the table holds */
  /* Generation audit, run at build time against the shipped
     extractor below (perfect learner: the stage zeroed at
     normal incidence, polariser at 45 degrees, analyser
     crossed to the s part, readings recorded at the
     fourteen suggested angles 44 to 70 degrees in steps
     of 2, each meter reading rounded to the 0.5 division
     grid): the extracted index lands within 0.07 percent
     of the hidden n on all three blocks, and a 200-seed
     scatter audit of the per-session reading scatter
     (relative 2.5 percent plus 0.25 division, at meter
     granularity) keeps the worst error at 0.41 percent,
     far inside the standing 3.5 percent rule. The
     extraction fits the exact Fresnel curve
     I = K * Rp(theta; n) + c to the student's counted
     rows, because a parabola through the minimum or the
     midpoint of equal readings is biased by about half a
     degree by the asymmetry of Rp either side of the
     minimum (recomputed at design time); the fitted
     curve's minimum is theta_B and n = tan(theta_B).
     The gates that keep the fit honest are the ones
     stated on the bench: with the laser off there is no
     reflected beam and recording is refused; a row taken
     before the stage zero is calibrated at normal
     incidence is excluded; a polariser off 45 degrees
     unbalances the s and p parts and is excluded; an
     analyser not crossed to the s part lets the bright s
     reflection leak through and is excluded; an angle
     outside 40 to 72 degrees or already counted is
     excluded; and no extraction opens before nine counted
     angles spanning at least 18 degrees with at least
     three on each side of the minimum. */
};
function brewFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function brewFmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function brewFmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
/* Fresnel reflectances at incidence theta degrees from air
   onto glass of index n: Rp vanishes at atan(n). */
function brewRp(th,n){
  const ti=th*Math.PI/180,st=Math.sin(ti)/n,ct=Math.sqrt(Math.max(0,1-st*st));
  const rp=(n*Math.cos(ti)-ct)/(n*Math.cos(ti)+ct);
  return rp*rp;
}
function brewRs(th,n){
  const ti=th*Math.PI/180,st=Math.sin(ti)/n,ct=Math.sqrt(Math.max(0,1-st*st));
  const rs=(Math.cos(ti)-n*ct)/(Math.cos(ti)+n*ct);
  return rs*rs;
}
/* The standing meter reading in divisions for a block at
   incidence th with polariser at pol degrees to the plane
   of incidence and analyser at ana degrees from the s
   direction, with the per-session reading scatter at
   instrument granularity, rounded to the 0.5 division
   grid the student reads by eye. Displayed equals stored
   equals scored: this is the number the meter shows and
   the number a record stamps. */
function brewReading(def,th,pol,ana){
  const cp=Math.cos(pol*Math.PI/180),sp=Math.sin(pol*Math.PI/180);
  const ca=Math.cos(ana*Math.PI/180),sa=Math.sin(ana*Math.PI/180);
  let I=2*LAB_BREW.K*(brewRp(th,def.n)*cp*cp*sa*sa
    +brewRs(th,def.n)*sp*sp*ca*ca);
  if(typeof orbScatter==="function"){
    const key="brew99:"+def.nameEn+":"+brewFmt1(th);
    I=I*(1+orbScatter(key,0.025))+orbScatter(key+"b",0.25);
  }
  I=Math.max(0,I);
  return Math.round(I/LAB_BREW.MSTEP)*LAB_BREW.MSTEP;
}
/* The next suggested angle not yet counted. */
function brewNextTh(sm){
  const counted=sm.runs.filter(r=>r.counted).map(r=>r.th);
  for(const a of LAB_BREW.ANGLES)
    if(!counted.some(t=>Math.abs(t-a)<0.3))return a;
  return 56;
}
/* The live state of the bench for one glass block. */
function brewState(b,sm){
  const def=LAB_BREW.SAMPLES[sm.ix0];
  return {on:!!b.power,th:sm.th,pol:sm.pol,ana:sm.ana,zeroed:!!sm.zeroed,
    I:b.power?brewReading(def,sm.th,sm.pol,sm.ana):0,
    counted:sm.runs.filter(r=>r.counted).length,nextTh:brewNextTh(sm)};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded rows for one glass block, separates counted
   from excluded, and fits the exact Fresnel curve
   I = K * Rp(theta; n) + c to the counted points by least
   squares over n (K and c linear at each n). The fitted
   curve's minimum is the Brewster angle theta_B =
   atan(n), and the extracted index is tan(theta_B). The
   extraction opens only with at least nine counted
   angles spanning at least 18 degrees, at least three on
   each side of the fitted minimum, and one within
   5 degrees of it, so the minimum is bracketed by the
   student's own readings and never extrapolated. */
function brewFit(pts){
  let best=null;
  for(let n=1.30;n<=1.8001;n+=0.0005){
    const xs=pts.map(p=>brewRp(p.th,n)),ys=pts.map(p=>p.I),m=pts.length;
    let sx=0,sy=0,sxx=0,sxy=0;
    for(let i=0;i<m;i++){sx+=xs[i];sy+=ys[i];sxx+=xs[i]*xs[i];sxy+=xs[i]*ys[i];}
    const den=m*sxx-sx*sx;
    if(den<=0)continue;
    const K=(m*sxy-sx*sy)/den,c=(sy-K*sx)/m;
    if(K<=0)continue;
    let sse=0;
    for(let i=0;i<m;i++){const d=ys[i]-(K*xs[i]+c);sse+=d*d;}
    if(!best||sse<best.sse)best={sse:sse,n:n,K:K,c:c};
  }
  return best;
}
function brewExtract(runs,def){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={th:r.th,I:r.I,pol:r.pol,ana:r.ana,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const pts=counted.map(r=>({th:r.th,I:r.I})).sort((x,y)=>x.th-y.th);
  const span=pts.length?pts[pts.length-1].th-pts[0].th:0;
  const fit=pts.length>=5?brewFit(pts):null;
  const tb=fit?Math.atan(fit.n)*180/Math.PI:null;
  const below=tb==null?0:pts.filter(p=>p.th<tb-0.05).length;
  const above=tb==null?0:pts.filter(p=>p.th>tb+0.05).length;
  const near=tb==null?false:pts.some(p=>Math.abs(p.th-tb)<=5);
  const gates={counted:counted.length,distinct:pts.length,need:LAB_BREW.NEED,
    span:span,spanNeed:LAB_BREW.SPAN,below:below,above:above,
    sideNeed:LAB_BREW.SIDE,near:near,
    zero:excluded.some(r=>r.cause==="zero"),
    polarizer:excluded.some(r=>r.cause==="polarizer"),
    analyser:excluded.some(r=>r.cause==="analyser"),
    range:excluded.some(r=>r.cause==="range"),
    repeat:excluded.some(r=>r.cause==="repeat")};
  if(!fit||pts.length<LAB_BREW.NEED||span<LAB_BREW.SPAN
     ||below<LAB_BREW.SIDE||above<LAB_BREW.SIDE||!near)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,
      pts:pts,fit:fit,tb:tb};
  const nExt=Math.tan(tb*Math.PI/180);
  const err=Math.abs(nExt-def.n)/def.n*100;
  const rms=Math.sqrt(fit.sse/pts.length);
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    fit:fit,tb:tb,nExt:nExt,err:err,rms:rms};
}
function brew2Smp(b){return b.samples[b.ix];}
function brew2StateOf(b,sm){return brewState(b,sm);}

/* ---------- Exp 99 flagship scene: the Brewster bench in a
   720 x 500 workspace, drawn with the shared
   ORB_OPTICS_KIT from the shell. On the optical table:
   the red laser cabled to its supply, the polariser disc
   the student rotates by hand, the glass block clamped
   on its graduated rotation stage with vernier, turned
   by hand, the dashed normal and the incidence arc, the
   reflected arm carrying the analyser disc the student
   rotates by hand and the photodetector, and the faint
   transmitted beam bending inside the block. Below the
   table the magnified vernier strip is read by eye to
   0.1 degree and the analog panel meter beside it reads
   the reflected intensity in divisions; at the Brewster
   angle with the analyser crossed the reflected beam
   and the needle fall to nothing together. Sample
   selection is not drawn in the scene: it lives in the
   dock sample popover only, and the laser power and the
   stage zero live in the side menu, with the supply
   rocker in the scene as the same hand control. */
const BREW2={cx:392,cy:185,polX:205,axisY:185,anaR:78,detR:140};
function brew2ReflDir(th){
  const a=2*th*Math.PI/180;
  return {x:-Math.cos(a),y:-Math.sin(a)};
}
function brew2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="brew2";
  const sm=brew2Smp(b);
  const def=LAB_BREW.SAMPLES[sm.ix0];
  const st=brewState(b,sm);
  const col="#e0483e";
  const C={x:BREW2.cx,y:BREW2.cy};
  const rd=brew2ReflDir(sm.th);
  const A={x:C.x+rd.x*BREW2.anaR,y:C.y+rd.y*BREW2.anaR};
  const D={x:C.x+rd.x*BREW2.detR,y:C.y+rd.y*BREW2.detR};
  const thR=sm.th*Math.PI/180;
  const nrm={x:-Math.cos(thR),y:-Math.sin(thR)};
  const tan2={x:Math.sin(thR),y:-Math.cos(thR)};
  /* ----- beams: laser through the polariser to the block
     face, the reflected beam through the analyser to the
     detector, its brightness following the meter, and the
     faint transmitted beam bending toward the normal
     inside the glass and leaving parallel, displaced ----- */
  let beams="";
  if(st.on){
    beams+=OK.beam({x1:146,y1:BREW2.axisY,x2:C.x-6,y2:C.y,color:col,w:1.9});
    const bw=0.5+2.1*Math.min(1,Math.sqrt(st.I/60));
    if(st.I>0.25)
      beams+=OK.beam({x1:C.x,y1:C.y,x2:D.x-rd.x*16,y2:D.y-rd.y*16,color:col,w:bw});
    const tht=Math.asin(Math.sin(thR)/def.n);
    const dtA=thR-tht;
    const ex={x:C.x+Math.cos(dtA)*34,y:C.y+Math.sin(dtA)*34};
    beams+=`<line x1="${C.x}" y1="${C.y}" x2="${ex.x.toFixed(1)}" y2="${ex.y.toFixed(1)}" stroke="${col}" stroke-width="2.4" opacity=".34" stroke-linecap="round"/>`;
    beams+=`<line x1="${ex.x.toFixed(1)}" y1="${ex.y.toFixed(1)}" x2="${(ex.x+74).toFixed(1)}" y2="${ex.y.toFixed(1)}" stroke="${col}" stroke-width="2.2" opacity=".30" stroke-linecap="round"/>`;
    beams+=`<circle cx="${C.x}" cy="${C.y}" r="6" fill="${col}" opacity=".30"/>`;
  }
  /* ----- normal, incidence arc and angle label ----- */
  let arc="";
  {
    const r0=62;let d="";
    for(let a=0;a<=sm.th;a+=2){
      const t=a*Math.PI/180;
      const x=C.x-Math.cos(t)*r0,y=C.y-Math.sin(t)*r0;
      d+=(a===0?"M":"L")+x.toFixed(1)+" "+y.toFixed(1)+" ";
    }
    arc=`<path d="${d}" fill="none" stroke="#ffd97a" stroke-width="1.6" opacity=".9"/>
     <text x="${(C.x-Math.cos(thR/2)*82).toFixed(1)}" y="${(C.y-Math.sin(thR/2)*82+4).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="800" fill="#ffd97a" font-family="ui-monospace,Menlo,Consolas,monospace">θ</text>`;
  }
  const normal=`<line x1="${(C.x+nrm.x*104).toFixed(1)}" y1="${(C.y+nrm.y*104).toFixed(1)}" x2="${(C.x-nrm.x*52).toFixed(1)}" y2="${(C.y-nrm.y*52).toFixed(1)}" stroke="#d7dee6" stroke-width="1.3" stroke-dasharray="6 5" opacity=".75"/>
   <text x="${(C.x+nrm.x*118).toFixed(1)}" y="${(C.y+nrm.y*118+4).toFixed(1)}" text-anchor="middle" font-size="10" fill="#d7dee6">${T("العمودي","normal")}</text>`;
  /* ----- glass block clamped on the rotation stage ----- */
  const block=`<g>
    ${OK.rotationStage({p:P,x:C.x,y:272,r:82,angle:sm.th})}
    ${OK.stem({p:P,x:C.x,y0:C.y+34,y1:258})}
    <g transform="rotate(${brewFmt1(sm.th)} ${C.x} ${C.y})">
      <rect x="${C.x-15}" y="${C.y-64}" width="30" height="128" rx="3" fill="url(#${P}-glass)" stroke="#cfe3ee" stroke-width="1.4"/>
      <line x1="${C.x-11}" y1="${C.y-58}" x2="${C.x-11}" y2="${C.y+58}" stroke="#ffffff" stroke-opacity=".65" stroke-width="1.6"/>
      <line x1="${C.x+9}" y1="${C.y-52}" x2="${C.x+9}" y2="${C.y+52}" stroke="#ffffff" stroke-opacity=".28" stroke-width="1.1"/>
      <rect x="${C.x-20}" y="${C.y-72}" width="40" height="10" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
      <rect x="${C.x-20}" y="${C.y+62}" width="40" height="10" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
    </g>
    ${sm.sel==="stage"?`<ellipse cx="${C.x}" cy="272" rx="92" ry="34" fill="none" stroke="#f0b93e" stroke-width="1.8" stroke-dasharray="6 4" opacity=".9"/>`:""}
    ${OK.plate({x:C.x,y:306,w:196,h:17,label:T("كتلة زجاج · طاولة دوران بفيرنيه","GLASS BLOCK · ROTATION STAGE"),fs:9})}
  </g>`;
  /* ----- reflected arm: analyser disc and photodetector ----- */
  const detAng=Math.atan2(rd.y,rd.x)*180/Math.PI+180;
  const arm=`<g>
    <line x1="${C.x}" y1="${C.y}" x2="${D.x.toFixed(1)}" y2="${D.y.toFixed(1)}" stroke="#39414b" stroke-width="5" stroke-linecap="round" opacity=".55"/>
    <defs><clipPath id="brewAnaClip"><circle cx="${A.x.toFixed(1)}" cy="${A.y.toFixed(1)}" r="26"/></clipPath></defs>
    ${OK.polarizerDisc({p:P,x:A.x,y:A.y,r:30,angle:sm.ana,clipId:"brewAnaClip",pointerR:40,selected:sm.sel==="ana"})}
    <g transform="rotate(${detAng.toFixed(1)} ${D.x.toFixed(1)} ${D.y.toFixed(1)})">
      ${OK.photodetector({p:P,x:D.x,y:D.y,on:st.on,color:col,label:"Si PD"})}
    </g>
    <text x="${A.x.toFixed(1)}" y="${(A.y-48).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("المحلّل: أدره بيدك","Analyser: rotate by hand")}</text>
  </g>`;
  /* ----- magnified vernier strip, read by eye ----- */
  const vx0=24,vx1=432,vcx=(vx0+vx1)/2,pxDeg=26;
  let vticks="";
  for(let k=-80;k<=80;k++){
    const v=Math.round((sm.th+k*0.1)*10)/10;
    const x=vcx+k*0.1*pxDeg;
    if(x<vx0+10||x>vx1-10)continue;
    const tenth=((Math.round(v*10)%10)+10)%10;
    const major=tenth===0,half=tenth===5;
    vticks+=`<line x1="${x.toFixed(1)}" y1="356" x2="${x.toFixed(1)}" y2="${major?384:half?378:370}" stroke="#d7dee6" stroke-width="${major?1.6:0.9}"/>`;
    if(major)vticks+=`<text x="${x.toFixed(1)}" y="402" text-anchor="middle" font-size="10.5" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(v)}</text>`;
  }
  const vernier=`<g>
    <text x="${vx0}" y="340" font-size="10" font-weight="700" fill="#9fb0bd">${T("فيرنيه طاولة الدوران مكبرًا · زاوية السقوط θ من العمودي · اسحب الشريط أو الطاولة","VERNIER, MAGNIFIED · θ FROM THE NORMAL · DRAG THE STRIP")}</text>
    <rect x="${vx0}" y="348" width="${vx1-vx0}" height="76" rx="8" fill="#10141a" stroke="#3c454f" stroke-width="1"/>
    ${vticks}
    <polygon points="${vcx-5},348 ${vcx+5},348 ${vcx},356" fill="#f0b93e"/>
    <line x1="${vcx}" y1="356" x2="${vcx}" y2="424" stroke="#f0b93e" stroke-width="1.8"/>
    <text x="${vx0}" y="448" font-size="10.5" fill="#d7dee6">${T("قراءة الزاوية الآن:","The angle reading now:")} <tspan font-size="17" font-weight="800" fill="#ffd97a" font-family="ui-monospace,Menlo,Consolas,monospace">θ · deg</tspan></text>
    <text x="${vx0}" y="470" font-size="10" fill="#9fb0bd">${sm.zeroed
      ?T("الصفر معاير. سجّل قراءة العداد على جانبي الحد الأدنى.","Zero calibrated. Record the meter either side of the minimum.")
      :T("الصفر غير معاير: أدر حتى θ = 0 ثم ثبّت الصفر من القائمة الجانبية.","Zero not calibrated: turn to θ = 0, then set the zero in the side menu.")}</text>
    <text x="${vx0}" y="490" font-size="10" fill="#9fb0bd">${T("المستقطب عند ","Polariser at ")}${brewFmt1(sm.pol)}°${T(" (المطلوب 45°) · المحلّل عند "," (45° required) · analyser at ")}${brewFmt1(sm.ana)}°${T(" (المطلوب 90° لقطع مركبة s)"," (90° required to cross the s part)")}</text>
  </g>`;
  const meter=OK.meter({p:P,x:452,y:322,w:244,h:150,value:Math.min(100,st.I),max:100,
    label:T("شدة الضوء المنعكس","REFLECTED INTENSITY"),
    digital:"0-100 div",
    foot:"div",
    zones:[[0,2,"#2fbf71"],[85,100,"#c93a32"]]});
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="230" rx="350" ry="215" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="312" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="312" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="312" width="720" height="188" fill="url(#${P}-bench)"/>
   <rect x="0" y="312" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:104,y1:66,x2:56,y2:150,sag:24})}
   ${OK.psu({p:P,x:18,y:10,w:130,h:56,on:b.power,label:"LASER PSU"})}
   ${OK.opticalTable({p:P,x:14,y:70,w:692,h:232})}
   ${beams}
   ${OK.laser({p:P,x:28,y:BREW2.axisY,len:118,h:42,on:b.power,color:col,band:col,label:LAB_BREW.LAM+" nm",baseY:278})}
   <defs><clipPath id="brewPolClip"><circle cx="${BREW2.polX}" cy="${BREW2.axisY}" r="29"/></clipPath></defs>
   ${OK.polarizerDisc({p:P,x:BREW2.polX,y:BREW2.axisY,r:33,angle:sm.pol,clipId:"brewPolClip",stemY:278,pointerR:43,selected:sm.sel==="pol"})}
   <text x="${BREW2.polX}" y="${BREW2.axisY-52}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("المستقطب 45°","Polariser 45°")}</text>
   ${normal}
   ${block}
   ${arc}
   ${arm}
   ${vernier}
   ${meter}`;
}

/* ---------- Exp 99 bench builder ---------- */
function buildBrewBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=LAB_BREW.SAMPLES.map((s,i)=>({ix0:i,th:48,pol:45,ana:0,
      zeroed:false,sel:"stage",runs:[]}));
    b.ix=1;b.tblOpen=false;
  }
  if(b.power===undefined)b.power=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="brewState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="brewScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل زاوية بروستر: اسحب طاولة الدوران أو شريط الفيرنيه بيدك لتدوير الكتلة الزجاجية وتغيير زاوية السقوط، واسحب قرص المحلّل بيدك حتى يقطع مركبة s عند 90 درجة وقرص المستقطب حتى 45 درجة، واقرأ عداد الشدة التناظري بعينك بالأقسام، وعاير صفر المنصة عند السقوط العمودي من القائمة الجانبية، وبدّل طاقة الليزر من القائمة الجانبية أو مفتاح وحدة التغذية، وبدّل الكتل من قائمة العينات في الدوك، واستخدم الأسهم للعنصر المحدد وTab للتبديل بين الطاولة والمستقطب والمحلّل","The Brewster angle workspace: drag the rotation stage or the vernier strip by hand to turn the glass block and change the incidence angle, drag the analyser disc by hand until it crosses the s part at 90 degrees and the polariser disc to 45 degrees, read the analog intensity meter by eye in divisions, calibrate the stage zero at normal incidence from the side menu, switch the laser power from the side menu or the supply rocker, switch blocks from the dock sample popover, and use the arrow keys for the selected element with Tab to cycle stage, polariser and analyser")}"><svg id="brew2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة زاوية بروستر واقعية على طاولة بصرية: ليزر أحمر ووحدة تغذية وقرص مستقطب وكتلة زجاجية على طاولة دوران مدرجة بفيرنيه وعمودي متقطع وقوس زاوية وذراع منعكسة تحمل قرص محلّل وكاشفًا ضوئيًا، وشريط فيرنيه مكبر وعداد شدة تناظري بالأقسام","A realistic Brewster angle bench on an optical table: a red laser and supply, a polariser disc, a glass block on a graduated rotation stage with vernier, a dashed normal and angle arc, a reflected arm carrying an analyser disc and a photodetector, with a magnified vernier strip and an analog intensity meter in divisions")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="brewTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="brewRec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs99-ctl" id="brewCtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="brewReadout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="brewHint"></p>
   <div id="brewTblPanel" style="display:none"></div>
   <div id="brewData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#brewHint");
  const svg=q("#brew2Svg");
  const smp=()=>brew2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=brew2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_BREW.SAMPLES[sm.ix0],ex=brewExtract(sm.runs,sd),st=brewState(b,sm);
    const done=b.samples.filter(s2=>brewExtract(s2.runs,LAB_BREW.SAMPLES[s2.ix0]).ok).length;
    const tb=q("#brewTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.runs.length+")";
    const rb=q("#brewRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل الزاوية والشدة","Record the angle and intensity");
    const ro=q("#brewReadout");
    if(ro)ro.textContent=T("اقرأ الورنية وإبرة العداد واكتبهما عند التسجيل","Read the vernier and meter needle and type both when recording");
    const stx=q("#brewState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id99=T(sd.nameAr,sd.nameEn)+" · λ = "+LAB_BREW.LAM+" nm ("+(b.ix+1)+"/3)";
        const exN=ex.excluded?ex.excluded.length:0;
        const rec99=T("اتسجل: ","Recorded: ")+sm.runs.length+T(" قياسات · زوايا محسوبة "," runs · counted angles ")+ex.gates.distinct
          +T(" من "," of ")+LAB_BREW.NEED
          +T(" بمدى "," spanning ")+brewFmt1(ex.gates.span)+"°"+T(" من "," of ")+LAB_BREW.SPAN+"°"
          +T(" · قبل الحد الأدنى "," · below the minimum ")+ex.gates.below
          +T(" وبعده "," and above it ")+ex.gates.above
          +(exN?T(" · مستبعدة "," · excluded ")+exN+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        let step99,nxt99;
        if(!st.on){
          step99=T("الخطوة: ","Step: ")+id99+T(": طاقة الليزر مطفأة فلا حزمة منعكسة على الكاشف."," : the laser power is off, so no reflected beam reaches the detector.");
          nxt99=T("شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد.","Switch the laser power on at the bench switches in the side menu, or at the supply rocker in the scene.");
        }else if(!sm.zeroed){
          step99=T("الخطوة: ","Step: ")+id99+T(": صفر طاولة الدوران غير معاير بعد، أدر الطاولة إلى السقوط العمودي على الورنية."," : the rotation stage zero is not calibrated yet; turn the stage to normal incidence on the vernier.");
          nxt99=T("اسحب الطاولة أو شريط الفيرنيه حتى تقف الزاوية عند صفر، أي سقوط عمودي تنعكس فيه الحزمة على نفسها، ثم ثبّت الصفر من القائمة الجانبية. من غير معايرة لا زاوية تُحسَب.","Drag the stage or the vernier strip until the angle stands at zero, normal incidence where the beam reflects back on itself, then set the zero from the side menu. Without calibration no angle counts.");
        }else if(Math.abs(sm.pol-45)>LAB_BREW.TOL){
          step99=T("الخطوة: ","Step: ")+id99+T(": المستقطب عند "+brewFmt1(sm.pol)+"° لا 45°، فمركبتا s وp في الحزمة الساقطة غير متساويتين."," : the polariser stands at "+brewFmt1(sm.pol)+" degrees, not 45, so the s and p parts of the incident beam are unequal.");
          nxt99=T("اسحب قرص المستقطب بيدك حتى يقف مؤشره عند 45°، فيحمل الضوء الساقط مركبتين متساويتين وتصير قراءة العداد هي مركبة p وحدها بعد المحلّل.","Drag the polariser disc by hand until its pointer stands at 45 degrees, so the incident light carries two equal parts and the meter reads the p part alone after the analyser.");
        }else if(Math.abs(sm.ana-90)>LAB_BREW.TOL){
          step99=T("الخطوة: ","Step: ")+id99+T(": المحلّل عند "+brewFmt1(sm.ana)+"° لا 90°، فانعكاس s الساطع يتسرب إلى الكاشف ويخفي الحد الأدنى."," : the analyser stands at "+brewFmt1(sm.ana)+" degrees, not 90, so the bright s reflection leaks to the detector and hides the minimum.");
          nxt99=T("اسحب قرص المحلّل بيدك حتى يقف عند 90° قاطعًا مركبة s: عندها يمرر مركبة p وحدها، وهي التي تتلاشى عند زاوية بروستر.","Drag the analyser disc by hand until it stands at 90 degrees, crossing the s part: then it passes the p part alone, the one that vanishes at the Brewster angle.");
        }else if(ex.ok){
          step99=T("الخطوة: ","Step: ")+id99+T(": تسع زوايا محسوبة على جانبي الحد الأدنى بمدى واسع والاستخراج مفتوح."," : nine counted angles either side of the minimum over a wide span, and the extraction is open.");
          nxt99=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو سجّل زوايا أخرى لتقوية منحنى التوفيق.","Open the graph and extraction panel and press the finish button, or record more angles to strengthen the fitted curve.");
        }else{
          step99=T("الخطوة: ","Step: ")+id99+T(": المنصة مهيأة والزاوية الآن θ = "+brewFmt1(sm.th)+"° والعداد "+brewFmt1(st.I)+" قسمًا، والزاوية التالية المقترحة "+st.nextTh+"°."," : the bench is set up, the angle now is theta = "+brewFmt1(sm.th)+" degrees with the meter at "+brewFmt1(st.I)+" divisions, and the next angle suggested is "+st.nextTh+" degrees.");
          nxt99=T("اسحب طاولة الدوران أو شريط الفيرنيه إلى θ تساوي "+st.nextTh+"° واقرأ الفيرنيه المكبر لأقرب 0.1° والعداد التناظري لأقرب نصف قسم وسجّل، وكرر عند زوايا على جانبي الحد الأدنى حتى تسع زوايا محسوبة بمدى 18° على الأقل وثلاث على كل جانب. راقب الحزمة المنعكسة والعداد يهبطان معًا كلما اقتربت من زاوية بروستر.","Drag the rotation stage or the vernier strip to theta equals "+st.nextTh+" degrees, read the magnified vernier to the nearest 0.1 degree and the analog meter to the nearest half division, and record; repeat at angles either side of the minimum to nine counted angles spanning at least 18 degrees with three on each side. Watch the reflected beam and the meter fall together as you approach the Brewster angle.");
        }
        stx.textContent=step99+"\n"+rec99+"\n"+T("اللي جاي: ","Next: ")+nxt99;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintBrew2Data(session);};
  session._brewPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp(),sd=LAB_BREW.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+": قياساتها وزاويتها ومستقطبها ومحلّلها ومعايرة صفرها محفوظة كما تركتها. بيانات الكتل الأخرى محفوظة كما هي ولا تتداخل أبدًا.",
      "You fitted "+sd.nameEn+": its rows, angle, polariser, analyser and zero calibration are preserved exactly as you left them. The data of the other blocks are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only:
     the room shell calls this bench's own fitSample through
     the session, never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  const togglePower=()=>{
    b.power=!b.power;
    hint.textContent=b.power
      ?T("تعمل طاقة الليزر: الحزمة المنعكسة على ذراع الكاشف الآن. عاير صفر الطاولة عند السقوط العمودي، واجعل المستقطب 45° والمحلّل 90° قاطعًا مركبة s، ثم أدر الطاولة وسجّل الشدة عند زوايا على جانبي الحد الأدنى.",
        "The laser power is on: the reflected beam stands on the detector arm now. Calibrate the stage zero at normal incidence, stand the polariser at 45 degrees and the analyser at 90 crossing the s part, then turn the stage and record the intensity at angles either side of the minimum.")
      :T("أُطفئت طاقة الليزر: لا حزمة منعكسة ولا تسجيل حتى تشغّلها.",
        "The laser power is off: no reflected beam and no recording until you switch it on.");
    paintAll();
  };
  const setZero=()=>{
    const sm=smp();
    if(sm.zeroed){
      hint.textContent=T("صفر المنصة معاير أصلًا عند السقوط العمودي لهذه الكتلة: أدر الطاولة إلى زوايا القياس وسجّل الشدة على جانبي الحد الأدنى.",
        "The stage zero is already calibrated at normal incidence for this block: turn the stage to the measuring angles and record the intensity either side of the minimum.");
      return;
    }
    if(Math.abs(sm.th)>0.5){
      hint.textContent=T("لا يمكن تثبيت الصفر والزاوية عند θ = "+brewFmt1(sm.th)+"°: المعايرة تكون عند السقوط العمودي نفسه. اسحب الطاولة أو شريط الفيرنيه حتى تقف الزاوية عند صفر، حيث تنعكس الحزمة على نفسها، ثم ثبّت الصفر من القائمة الجانبية.",
        "The zero cannot be set with the angle at theta = "+brewFmt1(sm.th)+" degrees: calibration belongs at normal incidence itself. Drag the stage or the vernier strip until the angle stands at zero, where the beam reflects back on itself, then set the zero from the side menu.");
      return;
    }
    sm.zeroed=true;
    hint.textContent=T("ثبّت صفر طاولة الدوران عند السقوط العمودي: كل زاوية تقرؤها على الفيرنيه من الآن مقاسة من العمودي على وجه الكتلة. اجعل المستقطب 45° والمحلّل 90°، ثم أدر الطاولة وسجّل الشدة عند زوايا على جانبي الحد الأدنى.",
      "You set the rotation stage zero at normal incidence: every angle you read on the vernier from now is measured from the normal to the block face. Stand the polariser at 45 degrees and the analyser at 90, then turn the stage and record the intensity at angles either side of the minimum.");
    paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_BREW.SAMPLES[sm.ix0],ex=brewExtract(sm.runs,sd);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة الليزر الأحمر","Red laser power"),sub:b.power?T("تعمل","ON"):T("مطفأة","OFF"),on:b.power},
         {label:T("معايرة صفر المنصة","Stage zero calibration"),sub:sm.zeroed?T("معاير عند السقوط العمودي","Calibrated at normal incidence"):T("أدر الطاولة إلى θ = 0° ثم اضغط هنا","Turn the stage to theta = 0 degrees, then press here"),on:sm.zeroed}],
       pick:i=>{if(!session.finished){if(i===0)togglePower();else setZero();}}},
      {title:T("الكتلة قيد القياس","Block in use"),
       lines:[T(sd.nameAr,sd.nameEn)+" · λ = "+LAB_BREW.LAM+" nm",
         T("زوايا محسوبة ","Counted angles ")+ex.gates.distinct+"/"+LAB_BREW.NEED,
         T("مدى الزوايا ","Angular span ")+brewFmt1(ex.gates.span)+"° / "+LAB_BREW.SPAN+"°",
         T("قبل الحد الأدنى ","Below the minimum ")+ex.gates.below+T(" وبعده "," and above it ")+ex.gates.above+" / "+LAB_BREW.SIDE,
         sm.zeroed?T("الصفر معاير ✓","Zero calibrated ✓"):T("الصفر غير معاير بعد","Zero not calibrated yet"),
         T("المستقطب ","Polariser ")+brewFmt1(sm.pol)+"° · "+T("المحلّل ","analyser ")+brewFmt1(sm.ana)+"°"]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#brewTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#brewTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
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
  const snapTh=v=>clamp(Math.round(v/LAB_BREW.ASTEP)*LAB_BREW.ASTEP,0,75);
  const wrap180=v=>((v%180)+180)%180;
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if((p.x>=14&&p.x<=158&&p.y>=6&&p.y<=72)||(p.x>=24&&p.x<=152&&p.y>=158&&p.y<=214)){
      togglePower();e.preventDefault();return;
    }
    const rd=brew2ReflDir(sm.th);
    const ax=BREW2.cx+rd.x*BREW2.anaR,ay=BREW2.cy+rd.y*BREW2.anaR;
    if(Math.hypot(p.x-ax,p.y-ay)<48){
      sm.sel="ana";
      drag={role:"ana",pid:e.pointerId,cx:ax,cy:ay,
        a0:Math.atan2(p.y-ay,p.x-ax)*180/Math.PI,v0:sm.ana};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
    if(Math.hypot(p.x-BREW2.polX,p.y-BREW2.axisY)<50){
      sm.sel="pol";
      drag={role:"pol",pid:e.pointerId,cx:BREW2.polX,cy:BREW2.axisY,
        a0:Math.atan2(p.y-BREW2.axisY,p.x-BREW2.polX)*180/Math.PI,v0:sm.pol};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
    if(p.y>=322&&p.x>=20&&p.x<=438){
      sm.sel="stage";
      drag={role:"vernier",pid:e.pointerId,x0:p.x,v0:sm.th};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(Math.hypot(p.x-BREW2.cx,p.y-BREW2.cy)<96||(p.y>225&&p.y<318&&p.x>295&&p.x<490)){
      sm.sel="stage";
      drag={role:"stage",pid:e.pointerId,x0:p.x,v0:sm.th};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
  });
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="stage")sm.th=Math.round(snapTh(drag.v0+(p.x-drag.x0)*0.07)*10)/10;
    else if(drag.role==="vernier")sm.th=Math.round(snapTh(drag.v0+(p.x-drag.x0)*0.02)*10)/10;
    else{
      const a=Math.atan2(p.y-drag.cy,p.x-drag.cx)*180/Math.PI;
      let d=a-drag.a0;
      if(d>180)d-=360;if(d<-180)d+=360;
      const v=Math.round(wrap180(drag.v0+d)*2)/2;
      if(drag.role==="pol")sm.pol=v;else sm.ana=v;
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
  const sceneBox=q("#brewScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const sm=smp();
    if(e.key==="Tab"){
      e.preventDefault();
      sm.sel=sm.sel==="stage"?"pol":sm.sel==="pol"?"ana":"stage";
      paintAll();return;
    }
    let dlt=0;
    if(e.key==="ArrowRight"||e.key==="ArrowUp")dlt=1;
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown")dlt=-1;
    else return;
    e.preventDefault();
    const big=e.shiftKey?5:1;
    if(sm.sel==="stage")sm.th=Math.round(snapTh(sm.th+dlt*0.1*big)*10)/10;
    else if(sm.sel==="pol")sm.pol=Math.round(wrap180(sm.pol+dlt*big)*2)/2;
    else sm.ana=Math.round(wrap180(sm.ana+dlt*big)*2)/2;
    paintAll();
  });
  q("#brewRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),sd=LAB_BREW.SAMPLES[sm.ix0],st=brewState(b,sm);
    if(!st.on){
      hint.textContent=T("التسجيل مرفوض الآن: الليزر مطفأ فلا حزمة منعكسة على الكاشف أصلًا ولا شيء يُقاس. شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد، ثم أدر الطاولة وسجّل الشدة عند زوايا على جانبي الحد الأدنى.",
        "Recording is refused now: the laser is off, so no reflected beam reaches the detector at all, and there is nothing to measure. Switch the laser power on at the bench switches in the side menu or at the supply rocker in the scene, then turn the stage and record the intensity at angles either side of the minimum.");
      return;
    }
    if(sm.runs.length>=LAB_BREW.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذه الكتلة: أكمل من الرسم والاستخراج، أو احذف قياسًا من جدولها، أو امسح قياساتها وابدأ من جديد.","You reached the maximum number of rows for this block: continue from the graph and extraction, or delete a row from its table, or clear its rows and start afresh.");return;}
    /* Displayed equals stored equals scored: the recorded
       angle is the standing vernier reading and the recorded
       intensity is the standing meter reading itself, on
       their 0.1 degree and 0.5 division grids. */
    const th=Math.round(sm.th*10)/10,I=st.I;
    const rowN=sm.runs.length+1;
    let cause=null;
    if(!sm.zeroed)cause="zero";
    else if(Math.abs(sm.pol-45)>LAB_BREW.TOL)cause="polarizer";
    else if(Math.abs(sm.ana-90)>LAB_BREW.TOL)cause="analyser";
    else if(th<LAB_BREW.THMIN||th>LAB_BREW.THMAX)cause="range";
    else if(sm.runs.some(r=>r.counted&&Math.abs(r.th-th)<0.3))cause="repeat";
    typeRec([
      {title:"Incidence angle θ",unit:"deg",min:0,max:90,_true:th,
       hint:T("اقرأ زاوية السقوط على ورنية الطاولة واكتبها بنفسك.","Read the incidence angle on the stage vernier and type it yourself.")},
      {title:"Meter reading I",unit:"div",min:0,max:100,_true:I,
       hint:T("اقرأ إبرة العداد واكتب الشدة بنفسك؛ تتسجل كما كتبتها.","Read the meter needle and type the intensity yourself; recorded as typed.")}],
    function(vals){
    if(!cause&&(vals[0]<LAB_BREW.THMIN||vals[0]>LAB_BREW.THMAX))cause="range";
    sm.runs.push({th:vals[0],I:vals[1],pol:sm.pol,ana:sm.ana,counted:!cause,cause:cause});
    if(cause)hint.textContent=brewCauseHint(cause,rowN,sm);
    else hint.textContent=T("سجّلت القياس "+rowN+" لهذه الكتلة: عند θ = "+brewFmt1(th)+"° من العمودي قرأ العداد I = "+brewFmt1(I)+" قسمًا، وهو محسوب في الاستخراج. الزاوية التالية المقترحة "+brewNextTh(sm)+"°: اسحب الطاولة أو شريط الفيرنيه إليها وسجّل، حتى تسع زوايا محسوبة على جانبي الحد الأدنى بمدى 18° على الأقل.",
      "You recorded row "+rowN+" for this block: at theta = "+brewFmt1(th)+" degrees from the normal the meter read I = "+brewFmt1(I)+" divisions, and it counts in the extraction. The next angle suggested is "+brewNextTh(sm)+" degrees: drag the stage or the vernier strip to it and record, to nine counted angles either side of the minimum spanning at least 18 degrees.");
    paintAll();});
  };
  paintAll();
}
/* The named refusal text for every gate of this bench. */
function brewCauseHint(cause,rowN,sm){
  if(cause==="zero")return T("سجّلت القياس "+rowN+" لهذه الكتلة، لكنه مستبعد من الاستخراج: صفر طاولة الدوران غير معاير، فالزاوية المقروءة لا يُعرف مرجعها من العمودي. المطلوب: اسحب الطاولة حتى θ تساوي صفرًا عند السقوط العمودي وثبّت الصفر من القائمة الجانبية، ثم أعد القياس عند زواياك.",
    "You recorded row "+rowN+" for this block, but it is excluded from the extraction: the rotation stage zero is not calibrated, so the angle read has no known reference from the normal. What is required: drag the stage until theta equals zero at normal incidence and set the zero from the side menu, then measure again at your angles.");
  if(cause==="polarizer")return T("سجّلت القياس "+rowN+" لهذه الكتلة، لكنه مستبعد من الاستخراج: المستقطب عند "+brewFmt1(sm.pol)+"° لا 45°، فمركبتا s وp في الحزمة الساقطة غير متساويتين وقراءة العداد ليست مركبة p بمقياسها الصحيح. المطلوب: اسحب قرص المستقطب بيدك حتى 45° بالضبط ثم سجّل من جديد.",
    "You recorded row "+rowN+" for this block, but it is excluded from the extraction: the polariser stands at "+brewFmt1(sm.pol)+" degrees, not 45, so the s and p parts of the incident beam are unequal and the meter reading is not the p part at its true scale. What is required: drag the polariser disc by hand to exactly 45 degrees, then record afresh.");
  if(cause==="analyser")return T("سجّلت القياس "+rowN+" لهذه الكتلة، لكنه مستبعد من الاستخراج: المحلّل عند "+brewFmt1(sm.ana)+"° لا 90°، فانعكاس s الساطع يتسرب إلى الكاشف والقراءة ليست مركبة p وحدها، فيختفي حد بروستر الأدنى تحتها. المطلوب: اسحب قرص المحلّل بيدك حتى 90° قاطعًا مركبة s ثم سجّل من جديد.",
    "You recorded row "+rowN+" for this block, but it is excluded from the extraction: the analyser stands at "+brewFmt1(sm.ana)+" degrees, not 90, so the bright s reflection leaks to the detector and the reading is not the p part alone, burying the Brewster minimum under it. What is required: drag the analyser disc by hand to 90 degrees, crossing the s part, then record afresh.");
  if(cause==="range")return T("سجّلت القياس "+rowN+" لهذه الكتلة، لكنه مستبعد من الاستخراج: الزاوية θ = "+brewFmt1(sm.th)+"° خارج نافذة القياس المعلنة من 40° إلى 72° حول الحد الأدنى. المطلوب: زوايا على جانبي الحد الأدنى داخل النافذة، من 44° إلى 70° مثلًا، حتى تسع محسوبة بمدى 18° على الأقل.",
    "You recorded row "+rowN+" for this block, but it is excluded from the extraction: the angle theta = "+brewFmt1(sm.th)+" degrees lies outside the stated measuring window of 40 to 72 degrees around the minimum. What is required: angles either side of the minimum inside the window, from 44 to 70 degrees for example, to nine counted spanning at least 18 degrees.");
  return T("سجّلت القياس "+rowN+" لهذه الكتلة، لكنه مستبعد من الاستخراج: هذه الزاوية محسوبة في جدولك من قبل وتكرارها لا يضيف جديدًا. المطلوب: زاوية أخرى لم تُحسب بعد على أحد جانبي الحد الأدنى، حتى تسع زوايا محسوبة بمدى 18° على الأقل وثلاث على كل جانب.",
    "You recorded row "+rowN+" for this block, but it is excluded from the extraction: this angle is already counted in your table and repeating it adds nothing new. What is required: another angle not counted yet on either side of the minimum, to nine counted angles spanning at least 18 degrees with three on each side.");
}

/* The intensity graph: axes drawn from the first moment,
   points as recorded, the fitted Fresnel curve once five
   counted angles stand, and the minimum marked once the
   extraction opens. */
function brewGraph(pts,fit,tb,markMin){
  const W=360,H=300,ml=54,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  const xMin=40,xMax=75,yMin=0,yMax=80;
  const X=v=>ml+(v-xMin)/(xMax-xMin)*pw, Y=v=>mt+ph-(v-yMin)/(yMax-yMin)*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMin+(xMax-xMin)*i/4,yv=yMin+(yMax-yMin)*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(0)}</text>`;
  }
  let inner="";
  if(fit){
    let d="";
    for(let th=xMin;th<=xMax;th+=0.5){
      const I=Math.max(0,fit.K*brewRp(th,fit.n)+fit.c);
      d+=(th===xMin?"M":"L")+X(th).toFixed(1)+" "+Y(Math.min(yMax,I)).toFixed(1)+" ";
    }
    inner+=`<path class="lab-fit" d="${d}" fill="none"/>`;
  }
  inner+=pts.map(p=>`<circle class="lab-pt" cx="${X(p.th).toFixed(1)}" cy="${Y(Math.min(yMax,p.I)).toFixed(1)}" r="4.5"/>`).join("");
  if(markMin&&tb!=null&&fit){
    const Imin=Math.max(0,fit.K*brewRp(tb,fit.n)+fit.c);
    inner+=`<line x1="${X(tb).toFixed(1)}" y1="${mt}" x2="${X(tb).toFixed(1)}" y2="${mt+ph}" stroke="var(--amber)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
    inner+=`<circle class="lab-pt-peak" cx="${X(tb).toFixed(1)}" cy="${Y(Imin).toFixed(1)}" r="7"/>`;
    inner+=`<text x="${X(tb).toFixed(1)}" y="${mt+12}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--amber)" font-family="ui-monospace,Menlo,Consolas,monospace">θB = ${brewFmt1(tb)}°</text>`;
  }
  return `<div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم شدة الضوء المنعكس ضد زاوية السقوط من قياساتك","Graph of the reflected intensity against the incidence angle from your rows")}">
     <defs><clipPath id="brewGClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#brewGClip)">${inner}</g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("زاوية السقوط θ (°)","Incidence angle theta (degrees)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">I (div)</text>
   </svg></div>`;
}
function paintBrew2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#brewTblPanel"),pD=stage.querySelector("#brewData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=brew2Smp(b),sd=LAB_BREW.SAMPLES[smp.ix0];
  const ex=brewExtract(smp.runs,sd);
  const causeTxt=c=>c==="zero"?T("مستبعد: صفر المنصة غير معاير","Excluded: stage zero not calibrated")
    :c==="polarizer"?T("مستبعد: المستقطب ليس عند 45°","Excluded: polariser not at 45 degrees")
    :c==="analyser"?T("مستبعد: المحلّل لا يقطع مركبة s","Excluded: analyser not crossing the s part")
    :c==="range"?T("مستبعد: زاوية خارج نافذة 40° إلى 72°","Excluded: angle outside the 40 to 72 degree window")
    :c==="repeat"?T("مستبعد: زاوية محسوبة من قبل","Excluded: an angle already counted")
    :T("محسوب","Counted");
  const g=ex.gates;
  /* ----- readings table panel (behind the table button):
     academic headers stand from the first moment ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,sd.nameEn)}</b>${T("، الليزر المعلن "," , stated laser ")}<b dir="ltr">λ = ${LAB_BREW.LAM} nm</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("زاوية السقوط θ (°)","Incidence angle theta (degrees)")}</th><th>${T("قراءة العداد I (div)","Meter reading I (div)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
    return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${brewFmt1(r.th)}</td><td dir="ltr">${brewFmt1(r.I)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delbrew2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  if(smp.runs.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="brewClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذه الكتلة والبدء من جديد","Clear all rows of this block and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delbrew2]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delbrew2,1);if(session._brewPaint)session._brewPaint();});
  const clrS=pT.querySelector("#brewClearSmp");
  if(clrS)clrS.onclick=()=>{smp.runs=[];smp.th=48;smp.pol=45;smp.ana=0;smp.zeroed=false;if(session._brewPaint)session._brewPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : شدة الضوء المنعكس I ضد زاوية السقوط θ، ومعامل الانكسار من حد المنحنى الأدنى"," : the reflected intensity I against the incidence angle theta, and the refractive index from the minimum of the curve")}</h3>`;
  out+=brewGraph(ex.pts,ex.fit,ex.tb,ex.ok);
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد تسع زوايا محسوبة بمدى 18° على الأقل وثلاث على كل جانب من الحد الأدنى بهذه الكتلة: زواياك المحسوبة الآن ","The extraction opens after nine counted angles spanning at least 18 degrees with three on each side of the minimum with this block: your counted angles now are ")}${AR(g.distinct)}${T(" بمدى "," spanning ")}${brewFmt1(g.span)}°${T("، قبل الحد الأدنى "," , below the minimum ")}${AR(g.below)}${T(" وبعده "," and above it ")}${AR(g.above)}${T(". أكمل القياس عند زوايا على جانبي الحد الأدنى من 44° إلى 70°، والمستقطب عند 45° والمحلّل قاطع مركبة s عند 90° والصفر معاير عند السقوط العمودي.",". Complete the measurement at angles either side of the minimum from 44 to 70 degrees, with the polariser at 45 degrees, the analyser crossing the s part at 90, and the zero calibrated at normal incidence.")}</p>`;
    if(g.zero||g.polarizer||g.analyser){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد وسببه معلن باسمه: صفر غير معاير فلا مرجع للزاوية، أو مستقطب ليس عند 45° فالمركبتان غير متساويتين، أو محلّل لا يقطع مركبة s فيتسرب انعكاسها الساطع ويخفي الحد الأدنى. المطلوب بالضبط: عاير الصفر عند السقوط العمودي، واجعل المستقطب 45° والمحلّل 90° بيدك، ثم سجّل من جديد.","The honesty gate: your table holds an excluded row with its cause stated by name: an uncalibrated zero leaving the angle without a reference, a polariser not at 45 degrees leaving the two parts unequal, or an analyser not crossing the s part so its bright reflection leaks through and hides the minimum. Exactly what is required: calibrate the zero at normal incidence, stand the polariser at 45 degrees and the analyser at 90 by hand, then record afresh.")}</p>`;
    }
    if(g.range||g.repeat){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد وسببه معلن باسمه: زاوية خارج نافذة 40° إلى 72° حول الحد الأدنى، أو زاوية محسوبة من قبل لا تضيف جديدًا. المطلوب بالضبط: زوايا جديدة داخل النافذة على جانبي الحد الأدنى.","The honesty gate: your table holds an excluded row with its cause stated by name: an angle outside the 40 to 72 degree window around the minimum, or an angle already counted adding nothing new. Exactly what is required: fresh angles inside the window on either side of the minimum.")}</p>`;
    }
    const sumLine99a=b.samples.map((s2,i2)=>{
      const e2x=brewExtract(s2.runs,LAB_BREW.SAMPLES[s2.ix0]);
      return T("الكتلة ","Block ")+(i2+1)+": "+(e2x.ok?T("مكتملة","complete"):T("زوايا محسوبة ","counted angles ")+e2x.gates.distinct+"/"+LAB_BREW.NEED);
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine99a}</p>`;
    pD.innerHTML=out;
    return;
  }
  const errPct=ex.err;
  const score=orbGradeB(errPct);
  out+=`<div class="lab-extract">
   <div class="lab-xrow"><span>${T("نقاطك المحسوبة ومداها على جانبي الحد الأدنى","Your counted points and their span either side of the minimum")}</span><b dir="ltr">n = ${ex.pts.length}, θ = ${brewFmt1(ex.pts[0].th)}° … ${brewFmt1(ex.pts[ex.pts.length-1].th)}° (span ${brewFmt1(g.span)}°)</b></div>
   <div class="lab-xrow"><span>${T("منحنى فرينل الموافق لنقاطك: الشدة هي كسب العداد في انعكاسية p زائد إزاحة صفر صغيرة، وحدّه الأدنى عند زاوية بروستر","The Fresnel curve fitted to your points: the intensity is the meter gain times the p reflectance plus a small zero offset, and its minimum stands at the Brewster angle")}</span><b dir="ltr">I = K·Rp(θ) + c, K = ${Math.round(ex.fit.K)} div, c = ${brewFmt2(ex.fit.c)} div, rms = ${brewFmt2(ex.rms)} div</b></div>
   <div class="lab-xrow"><span>${T("زاوية الحد الأدنى من المنحنى، محصورة بين قراءاتك على الجانبين","The angle of the minimum from the curve, bracketed by your readings on both sides")}</span><b dir="ltr">θB = ${brewFmt2(ex.tb)}°</b></div>
   <div class="lab-xrow"><span>${T("التعويض: معامل الانكسار هو ظل زاوية بروستر لأن السقوط من الهواء","Substituting: the refractive index is the tangent of the Brewster angle, the incidence being from air")}</span><b dir="ltr">n = tan(θB) = tan(${brewFmt2(ex.tb)}°) = ${brewFmt3(ex.nExt)}</b></div>
   <div class="lab-xrow"><span>${T("معامل انكسار هذه الكتلة الحقيقي ونسبة خطأ مستخرجك عنه","The true refractive index of this block and the percentage error of your extraction against it")}</span><b dir="ltr">n true = ${brewFmt3(sd.n)} (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="brewFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine99=b.samples.map((s2,i2)=>{
    const sd2=LAB_BREW.SAMPLES[s2.ix0],e2x=brewExtract(s2.runs,sd2);
    return T("الكتلة ","Block ")+(i2+1)+": "+(e2x.ok?T("مكتملة، مستخرجها n = ","complete, its extraction n = ")+brewFmt3(e2x.nExt)+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("زوايا محسوبة ","counted angles ")+e2x.gates.distinct+"/"+LAB_BREW.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine99}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#brewFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows99=smp.runs.filter(r=>r.counted).map(r=>[r.th,r.I]);window.LAB_REPORT={n:99,rows:rows99,cols:{th:["زاوية السقوط θ (°)","Incidence angle theta (degrees)"],I:["قراءة العداد I (div)","Meter reading I (div)"]},meta:{runs:rows99.length,tb:+ex.tb.toFixed(2),nExt:+ex.nExt.toFixed(3),nTrue:sd.n},graph:{pts:ex.pts.map(p=>[p.th,p.I])},result:{sym:"n",value:+ex.nExt.toFixed(3),unit:"",accepted:sd.n,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست معامل انكسار "+sd.nameAr+" بزاوية بروستر: شغّلت الليزر الأحمر المعلن "+LAB_BREW.LAM+" nm، وعايرت صفر طاولة الدوران عند السقوط العمودي، وجعلت المستقطب عند 45° فحملت الحزمة الساقطة مركبتي s وp متساويتين، وأدرت المحلّل بيدك حتى قطع مركبة s عند 90° فلم يمرر إلا مركبة p. ثم أدرت الكتلة على طاولتها بيدك وسجّلت قراءة العداد التناظري عند "+ex.pts.length+" زوايا على جانبي الحد الأدنى بمدى "+brewFmt1(g.span)+"°، فرسمت الشدة I ضد زاوية السقوط θ من قياساتك أنت، ووافق منحنى فرينل نقاطك فجاء حدّه الأدنى عند θB = "+brewFmt2(ex.tb)+"°، وعوّضت n يساوي ظل زاوية بروستر فخرج معامل انكسارك المستخرج "+brewFmt3(ex.nExt)+" ضد الحقيقي "+brewFmt3(sd.n)+" بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: عند زاوية بروستر تتلاشى مركبة p في الانعكاس تمامًا فيصبح الضوء المنعكس مستقطبًا خطيًا في مركبة s وحدها، وظل تلك الزاوية هو معامل انكسار الزجاج نفسه، فقياس زاوية واحدة محصورة بقراءات كثيرة على جانبيها يكشف ثابت المادة.",
      "You measured the refractive index of "+sd.nameEn+" by the Brewster angle: you switched on the red laser stated "+LAB_BREW.LAM+" nm, calibrated the rotation stage zero at normal incidence, stood the polariser at 45 degrees so the incident beam carried equal s and p parts, and rotated the analyser by hand until it crossed the s part at 90 degrees and passed the p part alone. Then you turned the block on its stage by hand and recorded the analog meter reading at "+ex.pts.length+" angles either side of the minimum spanning "+brewFmt1(g.span)+" degrees, plotted the intensity I against the incidence angle theta from your own measurements, and the Fresnel curve fitted to your points placed its minimum at theta_B = "+brewFmt2(ex.tb)+" degrees; substituting n equals the tangent of the Brewster angle gave your extracted refractive index "+brewFmt3(ex.nExt)+" against the true "+brewFmt3(sd.n)+", with an error of "+ex.err.toFixed(2)+" percent. The lesson: at the Brewster angle the p part vanishes in reflection entirely, so the reflected light is linearly polarised in the s part alone, and the tangent of that angle is the refractive index of the glass itself, so measuring one angle bracketed by many readings on either side reveals the constant of the material.");
    completeExp(session.exp,score,explain);
    if(session._brewPaint)session._brewPaint();
  };
}

/* ---------- Exp 99 registration glue ---------- */
LAB_BENCH_BUILDERS[99]=buildBrewBench;
window.ORB_LAB_99={meta:{id:99,engine:"1.0"},
  mount:function(session){return buildBrewBench(session);},
  paintData:function(session){return paintBrew2Data(session);},
  extract:brewExtract,scene:brew2SceneInner,smp:brew2Smp,
  state:brew2StateOf,BREW:LAB_BREW};
