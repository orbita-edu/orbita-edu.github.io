/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 62 (the glass prism:
   refraction and minimum deviation). This file is the bench code
   that used to live inline in index.html, MOVED here unchanged
   (same constants, generators, the plateau-certification gate
   prAtMin, tolerances, scoring and extraction) and loaded on
   demand by the small loader in index.html the first time a
   learner enters Experiment 62; it is cached by the browser after
   that first load.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[62] = buildPrBench) and publishes
   window.ORB_LAB_62 = { meta: { id: 62, engine: "1.0" }, mount,
   paintData, extract, atMin, delta, PRISM } for the loader and
   for tests.

   What stays in index.html on purpose, mirroring the Experiment
   83 split: the LAB_DEFS[62] descriptor (its init runs only
   through startBenchLab, which the loader wraps, so LAB_PRISM
   exists by the time it runs), the theory, quiz and numeric
   content for experiment 62, and the fs62 workspace shell, the
   prep contract and prediction, and the Orbi guidance blocks,
   which read this module's functions at run time behind their
   existing typeof guards, exactly as the fs83 shell reads
   Experiment 83's functions. No prism helper is called directly
   by any other experiment's bench, so no shared primitive had to
   stay behind for other benches. Everything else the bench needs
   from the platform (T, AR, LANG, ri, labPlot12, feedbackBox,
   typesetInlineTex, completeExp, LAB_REPORT, the session object)
   is likewise read at run time from the same globals as before.
   ===================================================================== */
"use strict";
/* ---------- Exp 62 constants and the prism physics ---------- */
const LAB_PRISM={
  I0:53,                 /* incidence angle at table vernier zero */
  RHO_MIN:-8,RHO_MAX:14, /* table vernier range in degrees */
  APEXES:[59,60,61],
  GLASSES:[
    {n:1.510,ar:"زجاج التاج",en:"crown glass"},
    {n:1.560,ar:"زجاج تاج الباريوم",en:"barium crown glass"},
    {n:1.620,ar:"الزجاج الصوّاني",en:"flint glass"},
    {n:1.680,ar:"الزجاج الصوّاني الكثيف",en:"dense flint glass"}
  ],
  STARTS:[
    {k:"lo",rho:-6},
    {k:"mid",rho:2},
    {k:"hi",rho:10}
  ]
};
const PR_RAD=Math.PI/180;
function prRound1(v){return Math.round(v*10)/10;}
/* Deviation in degrees from Snell's law at both faces for
   incidence iDeg on a prism of apex Adeg and index n.
   Returns null when the ray cannot emerge (total internal
   reflection at the second face). */
function prDelta(iDeg,Adeg,n){
  const i=iDeg*PR_RAD,A=Adeg*PR_RAD;
  const r1=Math.asin(Math.sin(i)/n),r2=A-r1,s=n*Math.sin(r2);
  if(s>=1)return null;
  return (i+Math.asin(s)-A)/PR_RAD;
}
function prInc(b){return LAB_PRISM.I0+b.rho;}
function prDevAt(b,rho){return prDelta(LAB_PRISM.I0+rho,b.A,b.glassN);}
/* The recordable minimum: the present table position is a
   local minimum of the deviation on the 0.1 degree vernier
   grid, the same recordable-null discipline as experiment 61.
   The deviation is judged at the precision it is recorded at:
   the telescope reading the learner stamps is prRound1 of the
   deviation, and near the bottom the full precision deviation
   keeps falling by thousandths of a degree across a wide flat
   of table travel over which every stamped reading is the
   same minimum reading (a 2.6 degree wide flat was measured
   live on one session glass, with exactly one full precision
   grid point converting). Judging the unrounded model there
   made the fitted bottom of the learner's own survey
   unrecordable as Dm. Judging the rounded model alone is not
   enough either: on the shallow stretches of the deviation
   curve the rounded readings form local flats far from the
   bottom (a generator space audit found false flats reading
   up to 4.4 degrees above the minimum). So once the learner
   has noted survey points, the bottom is certified from
   their own readings, the way the hunt is taught: the
   standing recorded deviation is a local minimum at the
   recorded precision, it is no greater than the smallest
   deviation among their noted survey points, and their
   survey brackets the position with a noted point at a
   smaller and at a larger incidence angle. With no survey
   points yet, the strict full precision local minimum
   remains, so a learner who steps onto the exact bottom can
   always record it. */
function prAtMin(b){
  const d0=prDevAt(b,b.rho);if(d0==null)return false;
  const dm=prDevAt(b,prRound1(b.rho-0.1)),dp=prDevAt(b,prRound1(b.rho+0.1));
  if(dm==null||dp==null)return false;
  const sv=b.survey?Object.values(b.survey):[];
  if(!sv.length)return d0<=dm+1e-9&&d0<=dp+1e-9;
  const r0=prRound1(d0);
  if(!(r0<=prRound1(dm)+1e-9&&r0<=prRound1(dp)+1e-9))return false;
  const ci=prRound1(prInc(b));
  let mn=Infinity,lo=false,hi=false;
  sv.forEach(p=>{if(p.d<mn)mn=p.d;if(p.i<ci-1e-9)lo=true;if(p.i>ci+1e-9)hi=true;});
  return lo&&hi&&r0<=mn+1e-9;
}
function prApexA(b){return (b.T1!=null&&b.T2!=null)?Math.abs(b.T2-b.T1)/2:null;}
function prIndex(A,Dm){return Math.sin((A+Dm)/2*PR_RAD)/Math.sin(A/2*PR_RAD);}
function prTargetAngle(b){
  if(b.target==="f1")return -b.A;
  if(b.target==="f2")return b.A;
  return prDelta(prInc(b),b.A,b.glassN);
}
function prFmtDeg(v){return (v>0?"+":"")+v.toFixed(1)+"°";}
function prStartName(k){
  const st=LAB_PRISM.STARTS.find(x=>x.k===k);if(!st)return k;
  const i=LAB_PRISM.I0+st.rho;
  return T("البداية "+(k==="lo"?"المنخفضة":k==="mid"?"المتوسطة":"العالية")+" (i = "+i+"°)",
           (k==="lo"?"Low":k==="mid"?"Middle":"High")+" start (i = "+i+"°)");
}
/* ---------- Exp 62 flagship helpers ---------- */
function pr2Smp(b){return b.samples[b.ix];}
/* The shipped extraction of one prism sample, pure: the apex
   angle from the learner's two face readings, the index of
   each hunt from its recorded Dm with that apex angle, and
   the mean of the three hunt indices against the true index
   of the sample glass, with the shipped scoring. */
function prExtract(smp){
  const A=prApexA(smp),rows=smp.rows;
  const ok=A!=null&&rows.length>=3;
  if(!ok)return {ok:false,A:A,count:rows.length};
  const sum=rows.reduce((s,r)=>s+r.n,0),mean=sum/rows.length;
  const err=Math.abs(mean-smp.glassN)/smp.glassN*100;
  const score=Math.max(0,Math.min(100,Math.round(100-10*err)));
  return {ok:true,A:A,count:rows.length,sum:sum,mean:mean,err:err,score:score};
}
function prTargetName(k){
  return k==="f1"?T("انعكاس الوجه الأول","Face 1 reflection")
    :k==="f2"?T("انعكاس الوجه الثاني","Face 2 reflection")
    :T("الشعاع المنحرف","Deviated ray");
}
/* ---------- Exp 62 flagship scene: a realistic spectrometer
   in a 720 x 500 workspace. The collimator at the left carries
   the power switch and the shutter lever, both tapped in the
   scene. The prism stands on its rotating table at the centre
   of the graduated circle: the table is dragged by hand on its
   fine vernier in 0.1 degree steps, and the telescope arm is
   dragged by hand around the same pivot on the circle vernier
   of 0.1 degree least count, whose magnified scale and vernier
   strip along the bottom is drawn at the standing telescope
   angle itself. The circular telescope field view at the top
   right shows the target line offset from the crosshair by
   exactly the difference between the ray direction and the
   telescope angle, so alignment is judged by eye. The targets
   panel and the samples tray are tapped in the scene, and the
   three hunt starts sit as stops under the table in the
   deviated ray mode. Every angle in the scene comes from
   Snell's law through prDelta, the same formula the
   extraction uses, at full precision. */
function pr2SceneInner(b){
  const smp=pr2Smp(b);
  const P={x:330,y:292},rad=d=>d*PR_RAD;
  const raysOn=b.power&&b.shutter;
  const dev=smp.target==="dev";
  const delta=dev?prDelta(prInc(smp),smp.A,smp.glassN):null;
  const ex=prExtract(smp);
  /* ----- samples tray (top left) ----- */
  let trayRows="";
  for(let s=0;s<3;s++){
    const sm=b.samples[s],ry=48+s*28,fitted=s===b.ix;
    const exS=prExtract(sm);
    const stat=fitted?T("قيد القياس الآن","IN USE NOW"):exS.ok?T("مكتملة ✓","COMPLETE ✓"):prApexA(sm)!=null?T("صيود ","HUNTS ")+sm.rows.length+"/3":T("لم تبدأ","NOT STARTED");
    trayRows+=`
    <g opacity="${fitted?0.45:1}">
      <circle cx="40" cy="${ry+13}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
      <text x="40" y="${ry+17}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
      <polygon points="62,${ry+4} 74,${ry+22} 50,${ry+22}" fill="#7dd3fc" opacity="0.55" stroke="#0e1114" stroke-width="1"/>
      <text x="78" y="${ry+17}" font-size="11.5" font-weight="700" fill="#e8eef4">${T("عينة المنشور ","Prism sample ")}${s+1}</text>
      <text x="196" y="${ry+17}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":exS.ok?"#7ee2a0":"#8b96a1"}">${stat}</text>
    </g>`;
  }
  /* ----- targets panel (top centre) ----- */
  let targetRows="";
  ["f1","f2","dev"].forEach((k,ti)=>{
    const ry=48+ti*28,on=smp.target===k;
    const done=k==="f1"?smp.T1!=null:k==="f2"?smp.T2!=null:smp.rows.length>0;
    targetRows+=`
    <g opacity="${on?0.5:1}">
      <rect x="348" y="${ry+2}" width="184" height="24" rx="6" fill="${on?"#31404d":"#1c2127"}" stroke="${on?"#f0b93e":"#3c454f"}" stroke-width="1"/>
      <text x="358" y="${ry+18}" font-size="10.5" font-weight="700" fill="#e8eef4">${prTargetName(k)}</text>
      <text x="524" y="${ry+18}" text-anchor="end" font-size="10.5" font-weight="700" fill="${done?"#7ee2a0":"#8b96a1"}">${done?"✓":""}</text>
    </g>`;
  });
  /* ----- telescope field view (top right) ----- */
  let fieldInner="";
  if(raysOn){
    const ta=prTargetAngle(smp);
    if(ta==null){
      fieldInner=`<text x="626" y="74" text-anchor="middle" font-size="9" fill="#f87171">${T("انعكاس كلي","TOTAL REFLECTION")}</text>`;
    }else{
      const off=prRound1(ta)-smp.tel;
      if(Math.abs(off)<=6){
        const x=626+off*6;
        fieldInner=`<line x1="${x.toFixed(1)}" y1="38" x2="${x.toFixed(1)}" y2="102" stroke="${dev?"#fbbf24":"#f8fafc"}" stroke-width="3" opacity="0.95"/>`;
      }else{
        fieldInner=`<text x="626" y="74" text-anchor="middle" font-size="9" fill="#8b96a1">${T("لا خط في المجال","NO LINE IN FIELD")}</text>`;
      }
    }
  }else{
    fieldInner=`<text x="626" y="74" text-anchor="middle" font-size="9" fill="#64748b">${b.power?T("الغالق مغلق","SHUTTER CLOSED"):T("المصدر مطفأ","SOURCE OFF")}</text>`;
  }
  /* ----- graduated circle ----- */
  let scale="";
  for(let a=-70;a<=70;a+=5){
    const c=Math.cos(rad(a)),s=Math.sin(rad(a));
    const r1=a%30===0?112:116,r2=124;
    scale+=`<line x1="${(P.x+r1*c).toFixed(1)}" y1="${(P.y+r1*s).toFixed(1)}" x2="${(P.x+r2*c).toFixed(1)}" y2="${(P.y+r2*s).toFixed(1)}" stroke="#5b6672" stroke-width="${a%30===0?1.2:0.7}"/>`;
    if(a%30===0)scale+=`<text x="${(P.x+140*c).toFixed(1)}" y="${(P.y+140*s+3).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${a}</text>`;
  }
  /* ----- prism and rays ----- */
  let prism="",rays="";
  if(!dev){
    const hh=Math.round(48*Math.tan(smp.A/2*PR_RAD));
    prism=`<polygon points="${P.x-38},${P.y} ${P.x+32},${P.y-hh} ${P.x+32},${P.y+hh}" fill="url(#prGlass)" stroke="#0e1114" stroke-width="1.2"/>
    <text x="${P.x+2}" y="${P.y+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2233">A</text>`;
    if(raysOn){
      const M1={x:P.x-4,y:P.y-hh/2},M2={x:P.x-4,y:P.y+hh/2};
      const e1={x:M1.x+128*Math.cos(rad(-smp.A)),y:M1.y+128*Math.sin(rad(-smp.A))};
      const e2={x:M2.x+128*Math.cos(rad(smp.A)),y:M2.y+128*Math.sin(rad(smp.A))};
      rays=`<line x1="150" y1="${P.y}" x2="${P.x-38}" y2="${P.y}" stroke="#38bdf8" stroke-width="2.4" opacity="0.9"/>
      <line x1="${M1.x}" y1="${M1.y}" x2="${e1.x.toFixed(1)}" y2="${e1.y.toFixed(1)}" stroke="${smp.target==="f1"?"#f59e0b":"#7dd3fc"}" stroke-width="${smp.target==="f1"?3:1.8}" opacity="${smp.target==="f1"?0.95:0.4}"/>
      <line x1="${M2.x}" y1="${M2.y}" x2="${e2.x.toFixed(1)}" y2="${e2.y.toFixed(1)}" stroke="${smp.target==="f2"?"#f59e0b":"#7dd3fc"}" stroke-width="${smp.target==="f2"?3:1.8}" opacity="${smp.target==="f2"?0.95:0.4}"/>`;
    }
  }else{
    const rot=(x,y,deg)=>{const c=Math.cos(rad(deg)),s=Math.sin(rad(deg)),dx=x-P.x,dy=y-P.y;return{x:P.x+dx*c-dy*s,y:P.y+dx*s+dy*c};};
    const Ap=rot(P.x,P.y-42,smp.rho),B1=rot(P.x-36,P.y+30,smp.rho),B2=rot(P.x+36,P.y+30,smp.rho);
    const E=rot(P.x-18,P.y-6,smp.rho),X=rot(P.x+18,P.y-6,smp.rho);
    prism=`<polygon points="${Ap.x.toFixed(1)},${Ap.y.toFixed(1)} ${B1.x.toFixed(1)},${B1.y.toFixed(1)} ${B2.x.toFixed(1)},${B2.y.toFixed(1)}" fill="url(#prGlass)" stroke="#0e1114" stroke-width="1.2"/>`;
    if(raysOn){
      rays=`<line x1="150" y1="${P.y-2}" x2="${E.x.toFixed(1)}" y2="${E.y.toFixed(1)}" stroke="#38bdf8" stroke-width="2.4" opacity="0.9"/>
      <line x1="${E.x.toFixed(1)}" y1="${E.y.toFixed(1)}" x2="${X.x.toFixed(1)}" y2="${X.y.toFixed(1)}" stroke="#38bdf8" stroke-width="2" opacity="0.75"/>
      <line x1="${P.x+40}" y1="${P.y-2}" x2="700" y2="${P.y-2}" stroke="#8b96a1" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.8"/>`;
      if(delta!=null){
        const ex2=X.x+165*Math.cos(rad(delta)),ey2=X.y+165*Math.sin(rad(delta));
        rays+=`<line x1="${X.x.toFixed(1)}" y1="${X.y.toFixed(1)}" x2="${ex2.toFixed(1)}" y2="${ey2.toFixed(1)}" stroke="#f59e0b" stroke-width="3" opacity="0.95"/>`;
      }else{
        rays+=`<text x="${(X.x+10).toFixed(1)}" y="${(X.y-10).toFixed(1)}" font-size="10" fill="#f87171">${T("انعكاس كلي: لا شعاع خارج","total internal reflection: no emergent ray")}</text>`;
      }
    }
  }
  /* ----- hunt start stops (left column, under the collimator) ----- */
  let starts=`<text x="26" y="334" font-size="8.5" font-weight="700" fill="#9fb0bd">${T("بدايات الصيد","HUNT STARTS")}</text>`;
  LAB_PRISM.STARTS.forEach((s0,si)=>{
    const cx=40,cy=348+si*32,on=smp.hunt===s0.k,done=smp.rows.some(r=>r.start===s0.k);
    starts+=`<g opacity="${dev?1:0.35}">
      <circle cx="${cx}" cy="${cy}" r="13" fill="${on?"#31404d":"#1c2127"}" stroke="${on?"#f0b93e":"#3c454f"}" stroke-width="1.4"/>
      <text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e8eef4">${s0.k==="lo"?"L":s0.k==="mid"?"M":"H"}</text>
      <text x="60" y="${cy+3}" font-size="9" fill="${done?"#7ee2a0":"#8b96a1"}">${done?"✓ ":""}<tspan dir="ltr">i = ${LAB_PRISM.I0+s0.rho}°</tspan></text>
    </g>`;
  });
  /* ----- magnified telescope scale and vernier strip ----- */
  const base=Math.round(smp.tel*10);
  let stripTicks="";
  for(let k=-45;k<=45;k++){
    const tenth=base+k,v=tenth/10,x=360+k*7;
    const isDeg=tenth%10===0,isHalf=tenth%5===0;
    stripTicks+=`<line x1="${x}" y1="466" x2="${x}" y2="${466-(isDeg?17:isHalf?12:8)}" stroke="#aeb9c4" stroke-width="${isDeg?1.4:0.8}"/>`;
    if(isDeg)stripTicks+=`<text x="${x}" y="444" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${v.toFixed(0)}</text>`;
  }
  const coinc=((base%10)+10)%10;
  let vern="";
  for(let j=0;j<=10;j++){
    const x=360+j*6.3,hot=j===coinc;
    vern+=`<line x1="${x.toFixed(1)}" y1="468" x2="${x.toFixed(1)}" y2="${468+(hot?15:j%5===0?11:8)}" stroke="${hot?"#57c98a":"#aeb9c4"}" stroke-width="${hot?1.8:j%5===0?1.2:0.8}"/>`;
    if(j%5===0)vern+=`<text x="${x.toFixed(1)}" y="492" text-anchor="middle" font-size="8.5" fill="#8b96a1" font-family="ui-monospace,Menlo,Consolas,monospace">${j}</text>`;
  }
  const sel=b.sel||"tel";
  return `
   <defs>
    <linearGradient id="pr2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#1a1e24"/></linearGradient>
    <linearGradient id="pr2Steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb8c2"/><stop offset=".5" stop-color="#78828d"/><stop offset="1" stop-color="#59636e"/></linearGradient>
    <linearGradient id="prGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bae6fd" stop-opacity="0.85"/><stop offset="55%" stop-color="#7dd3fc" stop-opacity="0.45"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.3"/></linearGradient>
    <clipPath id="pr2ViewClip"><circle cx="626" cy="70" r="36"/></clipPath>
   </defs>
   <rect x="0" y="0" width="720" height="500" fill="url(#pr2Bg)"/>
   <rect x="0" y="424" width="720" height="76" fill="#22262c"/>
   <rect x="0" y="424" width="720" height="4" fill="#39414b"/>
   <g>
    <rect x="20" y="18" width="308" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="23" y="21" width="302" height="114" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="174" y="38" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("عينات المنشور","PRISM SAMPLES")}</text>
    ${trayRows}
   </g>
   <g>
    <rect x="340" y="18" width="200" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="440" y="38" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("الهدف: اضغط للاختيار","TARGET: TAP TO CHOOSE")}</text>
    ${targetRows}
   </g>
   <g>
    <rect x="552" y="18" width="148" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <circle cx="626" cy="70" r="38" fill="#10151b" stroke="#4a545f" stroke-width="2"/>
    <g clip-path="url(#pr2ViewClip)">
      <circle cx="626" cy="70" r="36" fill="#1c2733"/>
      ${fieldInner}
      <line x1="626" y1="38" x2="626" y2="102" stroke="#e8eef4" stroke-width="0.7" opacity="0.35"/>
      <line x1="594" y1="70" x2="658" y2="70" stroke="#e8eef4" stroke-width="0.7" opacity="0.35"/>
    </g>
    <text x="626" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("منظر التلسكوب","TELESCOPE VIEW")}</text>
    <text x="626" y="134" text-anchor="middle" font-size="8.8" fill="#8b96a1">${prTargetName(smp.target)}</text>
   </g>
   <circle cx="${P.x}" cy="${P.y}" r="128" fill="#20262d" stroke="#14171b" stroke-width="1.4"/>
   ${scale}
   <g opacity="${b.power?1:0.45}">
     <rect x="30" y="${P.y-40}" width="38" height="17" rx="3" fill="#1c2127" stroke="#3c454f" stroke-width="1"/>
     <circle cx="${b.power?60:38}" cy="${P.y-31.5}" r="5.5" fill="${b.power?"#57c98a":"#5b6672"}"/>
     <text x="49" y="${P.y-46}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9fb0bd">POWER</text>
     <rect x="30" y="${P.y-12}" width="118" height="22" rx="4" fill="url(#pr2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="140" y="${P.y-9}" width="9" height="16" fill="#334155"/>
     <circle cx="42" cy="${P.y-1}" r="3" fill="${b.power?"#57e389":"#39424c"}"/>
     <text x="89" y="${P.y+26}" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("المُسدِّد","collimator")}</text>
   </g>
   <g>
     <line x1="158" y1="${P.y-13}" x2="158" y2="${P.y+8}" stroke="#0e1114" stroke-width="3"/>
     ${b.shutter
       ?`<line x1="158" y1="${P.y-20}" x2="174" y2="${P.y-34}" stroke="#dc2626" stroke-width="4"/>`
       :`<line x1="158" y1="${P.y-20}" x2="158" y2="${P.y+16}" stroke="#dc2626" stroke-width="4"/>`}
     <circle cx="158" cy="${P.y-20}" r="6.5" fill="#2b3138" stroke="#0e1114" stroke-width="1.1"/>
     <text x="158" y="${P.y+30}" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("الغالق","shutter")}</text>
   </g>
   <circle cx="${P.x}" cy="${P.y}" r="62" fill="#2b323b" stroke="#4a545f" stroke-width="1.3"/>
   ${sel==="tbl"?`<circle cx="${P.x}" cy="${P.y}" r="62" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`:""}
   ${prism}
   ${rays}
   <g transform="rotate(${smp.tel} ${P.x} ${P.y})">
     <line x1="${P.x+64}" y1="${P.y}" x2="${P.x+88}" y2="${P.y}" stroke="#5b6672" stroke-width="3"/>
     ${sel==="tel"?`<rect x="${P.x+82}" y="${P.y-17}" width="122" height="34" rx="8" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`:""}
     <rect x="${P.x+86}" y="${P.y-14}" width="9" height="28" rx="2" fill="url(#pr2Steel)" stroke="#0e1114" stroke-width="1"/>
     <rect x="${P.x+95}" y="${P.y-11}" width="94" height="22" rx="4" fill="url(#pr2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${P.x+189}" y="${P.y-7}" width="13" height="14" rx="2" fill="#334155"/>
   </g>
   <circle cx="${P.x}" cy="${P.y}" r="6" fill="#39424c" stroke="#0e1114" stroke-width="1.2"/>
   <g>
     <rect x="${P.x-100}" y="${P.y+78}" width="200" height="24" rx="5" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
     <text x="${P.x}" y="${P.y+94}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e8eef4" font-family="ui-monospace,Menlo,Consolas,monospace">TABLE ${prFmtDeg(prRound1(smp.rho))} · i = ${prInc(smp).toFixed(1)}°</text>
   </g>
   ${starts}
   <g>
    <text x="40" y="436" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("دائرة التلسكوب والورنية مكبرين · أصغر قراءة ","TELESCOPE CIRCLE AND VERNIER, MAGNIFIED · LC ")}<tspan dir="ltr">0.1°</tspan></text>
    <rect x="32" y="440" width="656" height="56" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <line x1="40" y1="466" x2="680" y2="466" stroke="#4a545f" stroke-width="1.4"/>
    ${stripTicks}
    <rect x="358" y="467" width="66" height="23" rx="3" fill="#242a31" stroke="#4a545f" stroke-width="0.9"/>
    ${vern}
    <line x1="360" y1="448" x2="360" y2="490" stroke="#57c98a" stroke-width="1.8"/>
   </g>`;
}

/* ---------- Exp 62 bench builder ---------- */
function buildPrBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one session prism, hunt rows on the session)
     into the samples shape: the old prism becomes the first
     sample on the tray and keeps its glass, its apex, its face
     readings, its survey points and its hunt rows. */
  if(!Array.isArray(b.samples)){
    const mkSample=(gi,A)=>{
      const rest=[59,60,61].filter(x=>x!==A);
      return {gi:gi,glassN:LAB_PRISM.GLASSES[gi].n,A:A!=null?A:rest[0],target:"f1",tel:0,rho:2,hunt:null,T1:null,T2:null,survey:{},rows:[]};
    };
    const used=[b.gi];
    const pickGi=()=>{for(let g=0;g<4;g++)if(used.indexOf(g)<0){used.push(g);return g;}return 0;};
    const first={gi:b.gi,glassN:b.glassN,A:b.A,target:b.target||"f1",tel:b.tel||0,rho:b.rho!=null?b.rho:2,hunt:b.hunt||null,T1:b.T1!=null?b.T1:null,T2:b.T2!=null?b.T2:null,survey:b.survey||{},rows:(session.rows||[]).map(r=>({start:r.start,i:r.i,Dm:r.Dm,n:r.n}))};
    const apexPool=[59,60,61].filter(x=>x!==b.A);
    b.samples=[first,mkSample(pickGi(),apexPool[0]),mkSample(pickGi(),apexPool[1])];
    b.ix=0;b.tblOpen=false;b.sel="tel";b.power=!!b.power;b.shutter=!!b.shutter;
    session.rows=[];
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="prState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="prScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مطياف المنشور: اسحب التلسكوب بيدك حول الدائرة المدرجة، واسحب طاولة المنشور بيدك على ورنيتها الدقيقة، واضغط الطاقة والغالق والعينات والأهداف وبدايات الصيد في المشهد، واستخدم الأسهم لتحريك الجزء المحدد","The prism spectrometer workspace: drag the telescope by hand around the graduated circle, drag the prism table by hand on its fine vernier, tap the power, the shutter, the samples, the targets and the hunt starts in the scene, and use the arrow keys to move the selected part")}"><svg id="pr2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("مطياف منشور واقعي: مسدد بمفتاح طاقة وغالق، ومنشور زجاجي على طاولة دوارة بورنية دقيقة، وتلسكوب يدور على دائرة مدرجة بورنية أصغر قراءة فيها 0.1 درجة، ومنظر تلسكوب دائري بشعيرة تصويب، ودائرة وورنية مكبران عند موضع التلسكوب نفسه، وثلاث عينات مناشير على صينية","A realistic prism spectrometer: a collimator with a power switch and a shutter, a glass prism on a rotating table with a fine vernier, a telescope swinging on a graduated circle with a vernier of 0.1 degree least count, a circular telescope field view with a crosshair, a magnified circle and vernier drawn at the standing telescope position, and three prism samples on a tray")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="prTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="prRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="prHint"></p>
   <div id="prTblPanel" style="display:none"></div>
   <div id="prData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#prHint");
  const svg=q("#pr2Svg");
  const smp=()=>pr2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=pr2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),A=prApexA(sm);
    const done=b.samples.filter(s2=>prExtract(s2).ok).length;
    const tb=q("#prTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+((sm.T1!=null?1:0)+(sm.T2!=null?1:0)+Object.keys(sm.survey).length+sm.rows.length)+")";
    const rb=q("#prRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :sm.target==="f1"?T("تسجيل قراءة التلسكوب للوجه الأول","Record the telescope reading for face 1")
      :sm.target==="f2"?T("تسجيل قراءة التلسكوب للوجه الثاني","Record the telescope reading for face 2")
      :(A!=null&&sm.hunt&&prAtMin(sm))?T("تسجيل أصغر انحراف Dm لهذا الصيد","Record Dm, the minimum of this hunt")
      :T("تسجيل نقطة مسح عند القراءتين الواقفتين","Note a survey point at the standing readings");
    const stx=q("#prState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const svN62=Object.keys(sm.survey||{}).length;
        const ex62=prExtract(sm);
        const faces62=(sm.T1!=null?1:0)+(sm.T2!=null?1:0);
        const step62=!b.power?T("الخطوة: شغّل المصدر من مفتاح الطاقة على المسدد.","Step: switch the source on at the power switch on the collimator.")
          :!b.shutter?T("الخطوة: افتح الغالق من ذراعه بجانب فم المسدد.","Step: open the shutter by its lever beside the collimator mouth.")
          :A==null?T("الخطوة: قِس زاوية الرأس، سجّل قراءتي انعكاس الوجهين (اتسجل "+faces62+" من 2).","Step: measure the apex angle, record the two face reflection readings ("+faces62+" of 2 recorded).")
          :sm.target!=="dev"?T("الخطوة: اختر هدف الشعاع المنحرف من لوحة الأهداف.","Step: choose the deviated ray target from the targets panel.")
          :!sm.hunt?T("الخطوة: اختر بداية صيد من البدايات الثلاث أسفل يسار المشهد.","Step: choose a hunt start from the three starts at the bottom left of the scene.")
          :prAtMin(sm)?T("الخطوة: أنت عند القاع، اضغط زر تسجيل Dm.","Step: you are at the bottom, press the record Dm button.")
          :T("الخطوة: اصطد القاع، حرّك الطاولة خطوة واتبع الشعاع بالتلسكوب وسجّل نقاط مسح.","Step: hunt the bottom, move the table one step, follow the ray with the telescope and note survey points.");
        const rec62=T("اتسجل: ","Recorded: ")+(A!=null?T("زاوية الرأس ","apex angle ")+A.toFixed(1)+"°":T("زاوية الرأس لسه","apex angle pending"))+T(" · صيود "," · hunts ")+sm.rows.length+"/3"+T(" · نقاط مسح "," · survey points ")+svN62+T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        const nxt62=A==null?T("بعد زاوية الرأس يبدأ صيد أصغر انحراف.","After the apex angle, the minimum deviation hunt begins.")
          :ex62.ok?T("افتح لوحة الرسم واضغط زر الإنهاء.","Open the graph panel and press the finish button.")
          :T("أكمل الصيود حتى ثلاثة من بدايات مختلفة.","Complete the hunts up to three, from different starts.");
        stx.textContent=step62+"\n"+rec62+"\n"+T("اللي جاي: ","Next: ")+nxt62;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintPrData(session);};
  session._prPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;b.sel="tel";
    paintAll();
    const sm=smp();
    hint.textContent=T("انتقلت إلى عينة المنشور "+(ix+1)+": قراءتا وجهيها وصيودها ونقاط مسحها محفوظة كما تركتها ("+(prApexA(sm)!=null?"زاوية رأسها المقاسة "+prApexA(sm).toFixed(1)+"° وصيودها "+sm.rows.length+" من 3":"لم تُقَس زاوية رأسها بعد")+". بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا.","You switched to prism sample "+(ix+1)+": its two face readings, its hunts and its survey points are preserved exactly as you left them ("+(prApexA(sm)!=null?"its measured apex angle is "+prApexA(sm).toFixed(1)+" degrees and its hunts are "+sm.rows.length+" of 3":"its apex angle is not measured yet")+". The data of the other samples are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#prTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#prTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. Taps on the tray, the targets, the
     power switch, the shutter and the hunt starts act at
     pointerdown themselves. A drag is tracked by its pointer
     id and ends only at pointerup or pointercancel for that
     same id: a move that reports no button held never cancels
     it (Round 7 fix). */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const P={x:330,y:292};
  const ptAng=p=>Math.atan2(p.y-P.y,p.x-P.x)*180/Math.PI;
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if(p.x>=20&&p.x<=328&&p.y>=44&&p.y<=136){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-48)/28)));
      if(row!==b.ix)fitSample(row);
      return;
    }
    /* The telescope tube is drawn rotated about the pivot and
       its far tip sweeps across the targets panel zone when the
       telescope stands at a face angle: a grab that lands on
       the drawn tube itself must drag the telescope, never
       switch the target (Round 9: grabbing the tip at a face
       angle switched the target instead of dragging). The arm
       is therefore claimed before the panel, but as a pending
       drag: a press that travels is a telescope drag, while a
       press released without travelling is still the panel tap
       it would have been off the tube, so both behaviours
       survive on the overlap. The arm test is the drawn tube:
       radius 70 to 212 about the pivot and within 10 degrees
       of the standing telescope angle; a point in the panel
       off the tube falls through to the tap at once. */
    const distArm=Math.hypot(p.x-P.x,p.y-P.y);
    if(distArm>=70&&distArm<=212){
      let da=Math.abs(ptAng(p)-sm.tel)%360;if(da>180)da=360-da;
      if(da<=10){
        drag={role:"telP",pid:e.pointerId,lastX:p.x,lastY:p.y,acc:sm.tel,sx:p.x,sy:p.y};b.sel="tel";
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();paintSoon();
        return;
      }
    }
    if(p.x>=340&&p.x<=540&&p.y>=44&&p.y<=136){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-48)/28)));
      const k=["f1","f2","dev"][row];
      if(k!==sm.target){sm.target=k;paintAll();}
      return;
    }
    if(Math.hypot(p.x-49,p.y-(P.y-32))<=20){
      b.power=!b.power;paintAll();
      hint.textContent=b.power?T("شُغّل المصدر: الشعاع يخرج من المسدد الآن. افتح الغالق إن كان مغلقًا ليصل الشعاع إلى المنشور.","The source is on: the beam now leaves the collimator. Open the shutter if it is closed, so the beam reaches the prism."):T("أُطفئ المصدر: لا شعاع يخرج من المسدد والمنظر مظلم، ولا تسجيل والمصدر مطفأ.","The source is off: no beam leaves the collimator, the field is dark, and there is no recording while the source is off.");
      return;
    }
    if(p.x>=136&&p.x<=190&&p.y>=P.y-46&&p.y<=P.y+36){
      b.shutter=!b.shutter;paintAll();
      hint.textContent=b.shutter?T("فُتح الغالق: الشعاع يصل إلى المنشور من جديد.","The shutter is open: the beam reaches the prism again."):T("أُغلق الغالق: يحجب الشعاع قبل المنشور فلا يصل أي خط إلى التلسكوب، ولا تسجيل وهو مغلق.","The shutter is closed: it blocks the beam before the prism so no line reaches the telescope, and there is no recording while it is closed.");
      return;
    }
    if(sm.target==="dev"&&p.x>=20&&p.x<=150&&p.y>=330&&p.y<=440){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-335)/32)));
      const s0=LAB_PRISM.STARTS[row];
      if(s0){
        sm.hunt=s0.k;sm.rho=s0.rho;
        hint.textContent=T("بدأ الصيد من "+prStartName(s0.k)+": اسحب طاولة المنشور بيدك خطوة خطوة واتبع الشعاع المنحرف بسحب التلسكوب، وسجّل نقاط مسح في طريقك، فإذا وقف الانحراف عن النقصان ثم انعكس فارجع إلى موضع القاع وسجّل Dm.","The hunt starts from the "+prStartName(s0.k)+": drag the prism table by your hand step by step and follow the deviated ray by dragging the telescope, noting survey points on your way; when the deviation stops falling and reverses, go back to the bottom position and record Dm.");
        paintAll();
      }
      return;
    }
    const distC=Math.hypot(p.x-P.x,p.y-P.y);
    if(distC<=64){drag={role:"tbl",pid:e.pointerId,lastX:p.x,lastY:p.y,acc:sm.rho};b.sel="tbl";}
    else if(distC>=70&&distC<=212){drag={role:"tel",pid:e.pointerId,lastX:p.x,lastY:p.y,acc:sm.tel};b.sel="tel";}
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
    paintSoon();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup. Both drags are tangential and
     incremental at a fixed fine gain (Round 7 fix): what moves
     the value is the pointer's travel along the tangent at the
     pivot, not its angle around the pivot — the angle of a grab
     near the pivot changes by degrees per unit (5.7 degrees per
     unit at radius 10, so a few units of travel overshot the
     table by tens of degrees), and even at the telescope's
     radius one mouse move event skipped several vernier steps,
     so the exact bottom and the crosshair alignment could not
     be landed on by dragging. The accumulated value is held in
     float and snapped to the 0.1 degree grid once: two units
     of tangential travel move the table exactly one step, one
     unit moves the telescope exactly one step. */
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="telP"){
      /* A pending arm grab becomes a telescope drag only once
         the press has actually travelled; until then nothing
         moves, so a tap on the tube stays a tap. */
      if(Math.hypot(p.x-drag.sx,p.y-drag.sy)<=4)return;
      drag.role="tel";
    }
    const th=Math.atan2(drag.lastY-P.y,drag.lastX-P.x);
    const tang=(p.x-drag.lastX)*-Math.sin(th)+(p.y-drag.lastY)*Math.cos(th);
    drag.lastX=p.x;drag.lastY=p.y;
    if(drag.role==="tel"){
      drag.acc=Math.max(-70,Math.min(70,drag.acc+tang*0.1));
      sm.tel=prRound1(drag.acc);
    }else{
      drag.acc=Math.max(LAB_PRISM.RHO_MIN,Math.min(LAB_PRISM.RHO_MAX,drag.acc+tang*0.05));
      sm.rho=prRound1(drag.acc);
    }
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.pid)return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag||(e&&e.pointerId!==undefined&&e.pointerId!==drag.pid))return;
    if(e&&e.type==="pointerup")applyDrag(svgPt(e));
    const tapP=drag.role==="telP"&&e&&e.type==="pointerup"?{x:drag.sx,y:drag.sy}:null;
    drag=null;
    if(tapP&&tapP.x>=340&&tapP.x<=540&&tapP.y>=44&&tapP.y<=136){
      /* The arm grab never travelled: it was a tap on the
         targets panel that happened to land on the drawn
         tube, so it switches the target like any panel tap. */
      const sm=smp();
      const row=Math.max(0,Math.min(2,Math.floor((tapP.y-48)/28)));
      const k=["f1","f2","dev"][row];
      if(k!==sm.target)sm.target=k;
    }
    paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#prScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const d=up?0.1:-0.1,sm=smp();
    if(b.sel==="tbl")sm.rho=prRound1(Math.max(LAB_PRISM.RHO_MIN,Math.min(LAB_PRISM.RHO_MAX,sm.rho+d)));
    else sm.tel=Math.max(-70,Math.min(70,prRound1(sm.tel+d)));
    paintAll();
  });
  const gateCheck=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return false;}
    if(!b.power){hint.textContent=T("المصدر مطفأ: شغّله بضغط مفتاح الطاقة على المسدد في المشهد أولًا. لا شعاع يخرج من المسدد والمنظر مظلم، ولا تسجيل والمصدر مطفأ.","The source is off: switch it on by tapping the power switch on the collimator in the scene first. No beam leaves the collimator, the field is dark, and there is no recording while the source is off.");return false;}
    if(!b.shutter){hint.textContent=T("الغالق مغلق: اضغطه في المشهد ليفتح. الغالق مغلقًا يحجب الشعاع قبل المنشور فلا يصل أي خط إلى التلسكوب، ولا تسجيل وهو مغلق.","The shutter is closed: tap it in the scene to open it. Closed, it blocks the beam before the prism so no line reaches the telescope, and there is no recording while it is closed.");return false;}
    return true;
  };
  /* One source for the judged and the drawn line position
     (Round 7 fix): the target angle is judged at the same
     vernier precision, prRound1, at which the telescope field
     view draws its line, so a line the view shows sitting on
     the crosshair is a line the gate accepts. The gate
     computes the identical expression the view draws with,
     prRound1(ta) minus the standing telescope reading, so the
     judged offset is the drawn offset to the last digit
     (Round 9). */
  const alignedCheck=()=>{
    const sm=smp(),ta=prTargetAngle(sm);
    if(ta==null){hint.textContent=T("لا شعاع خارج عند زاوية السقوط هذه: الانعكاس الكلي الداخلي عند الوجه الثاني يحبس الشعاع داخل الزجاج. اسحب الطاولة إلى زاوية سقوط أخرى.","No emergent ray at this incidence angle: total internal reflection at the second face traps the ray inside the glass. Drag the table to another incidence angle.");return false;}
    if(Math.abs(prRound1(ta)-sm.tel)>0.1+1e-9){hint.textContent=T("الخط ليس على شعيرة التصويب: اسحب التلسكوب حتى يجلس الخط تمامًا على الشعيرة في منظر التلسكوب، فالقراءة لا تؤخذ إلا والخط على الشعيرة، بدقة ورنية التلسكوب 0.1 درجة.","The line is not on the crosshair: drag the telescope until the line sits exactly on the crosshair in the telescope view, for a reading is taken only with the line on the crosshair, at the telescope vernier accuracy of 0.1 degree.");return false;}
    return true;
  };
  q("#prRec").onclick=()=>{
    if(!gateCheck())return;
    const sm=smp();
    if(sm.target!=="dev"){
      if(!alignedCheck())return;
      const v=prRound1(sm.tel);
      if(sm.target==="f1")sm.T1=v;else sm.T2=v;
      const A=prApexA(sm);
      hint.textContent=A!=null
        ?T("سُجّلت قراءتا الوجهين، فزاوية الرأس من قراءتيك: A = |"+prFmtDeg(sm.T2)+" − "+prFmtDeg(sm.T1)+"| / 2 = "+A.toFixed(1)+"°. اختر هدف الشعاع المنحرف من لوحة الأهداف واصطد أصغر انحراف.","Both face readings are recorded, so the apex angle from your own readings: A = |"+prFmtDeg(sm.T2)+" − "+prFmtDeg(sm.T1)+"| / 2 = "+A.toFixed(1)+"°. Choose the deviated ray target from the targets panel and hunt the minimum deviation.")
        :T("سُجّلت قراءة هذا الوجه على الورنية. اختر الوجه الآخر من لوحة الأهداف وكرر المحاذاة والتسجيل لتكتمل زاوية الرأس.","This face's reading is recorded on the vernier. Choose the other face from the targets panel and repeat the alignment and recording to complete the apex angle.");
      paintAll();
      return;
    }
    const A=prApexA(sm);
    if(A==null){hint.textContent=T("قِس زاوية الرأس أولًا: سجّل قراءتي انعكاس الوجهين، فمعامل الانكسار لكل صيد يُحسب بزاوية رأسك المقاسة أنت، ولا تسجيل لأصغر انحراف قبلها.","Measure the apex angle first: record both face-reflection readings, for the index of each hunt is computed with your own measured apex angle, and no minimum deviation is recorded before it.");return;}
    if(!sm.hunt){hint.textContent=T("اختر بداية صيد أولًا بضغط إحدى بدايات الصيد في المشهد، فكل صف Dm ينتمي إلى صيد بدأ من اتجاه مختلف لطاولة المنشور.","Choose a hunt start first by tapping one of the hunt starts in the scene, for every Dm row belongs to a hunt that began from a different orientation of the prism table.");return;}
    if(!alignedCheck())return;
    if(!prAtMin(sm)){
      const i=prRound1(prInc(sm)),d=prRound1(sm.tel);
      sm.survey[i.toFixed(1)]={i:i,d:d};
      const d0=prDevAt(sm,sm.rho),dp=prDevAt(sm,prRound1(sm.rho+0.1)),dm=prDevAt(sm,prRound1(sm.rho-0.1));
      /* The direction verdict describes the learner's own
         recorded points first (Round 7 fix): the shipped text
         derived it from the model at rho + 0.1 alone, so it
         announced "still decreasing in this direction" to a
         learner travelling toward smaller incidence angles
         whose recorded points showed the deviation rising.
         The model branches remain only as the fallback when
         fewer than two recorded points can speak, and they
         name their direction explicitly. */
      let prev=null;
      Object.values(sm.survey).forEach(p=>{if(p.i!==i)prev=p;});
      const trend=prev?(d<prev.d-1e-9?"down":d>prev.d+1e-9?"up":null):null;
      hint.textContent=T("سُجّلت نقطة مسح: i = "+i.toFixed(1)+"° والانحراف "+d.toFixed(1)+"° من قراءة تلسكوبك. ","Survey point noted: i = "+i.toFixed(1)+"° and deviation "+d.toFixed(1)+"° from your telescope reading. ")
        +(trend==="down"
          ?T("وبين آخر نقطتين سجّلتهما هبط الانحراف من "+prev.d.toFixed(1)+"° عند i = "+prev.i.toFixed(1)+"° إلى "+d.toFixed(1)+"° عند i = "+i.toFixed(1)+"° وأنت تتحرك بهذا الاتجاه: ما زال يتناقص باتجاه حركتك، فاسحب الطاولة خطوة أخرى بالاتجاه نفسه واتبع الشعاع، فالقاع لم يُبلغ بعد.","And between the last two points you noted, the deviation fell from "+prev.d.toFixed(1)+"° at i = "+prev.i.toFixed(1)+"° to "+d.toFixed(1)+"° at i = "+i.toFixed(1)+"° as you travelled this way: it is still decreasing along your direction of travel, so drag the table one more step the same way and follow the ray, for the bottom has not been reached yet.")
          :trend==="up"
          ?T("وبين آخر نقطتين سجّلتهما صعد الانحراف من "+prev.d.toFixed(1)+"° عند i = "+prev.i.toFixed(1)+"° إلى "+d.toFixed(1)+"° عند i = "+i.toFixed(1)+"°: لقد تجاوزت القاع باتجاه حركتك، فاسحب الطاولة خطوة إلى الوراء واتبع الشعاع حتى يجلس على الشعيرة عند موضع القاع وسجّل هناك.","And between the last two points you noted, the deviation rose from "+prev.d.toFixed(1)+"° at i = "+prev.i.toFixed(1)+"° to "+d.toFixed(1)+"° at i = "+i.toFixed(1)+"°: you have passed the bottom along your direction of travel, so drag the table one step back, follow the ray until it sits on the crosshair at the bottom position, and record there.")
          :(dp!=null&&d0!=null&&dp<d0)
            ?T("والانحراف ما زال يتناقص نحو زوايا السقوط الأكبر: اسحب الطاولة خطوة نحوها واتبع الشعاع، فالقاع لم يُبلغ بعد.","And the deviation is still decreasing toward larger incidence angles: drag the table one step that way and follow the ray, for the bottom has not been reached yet.")
            :(dm!=null&&d0!=null&&dm<d0)
              ?T("والانحراف عند خطوة نحو زوايا السقوط الأصغر كان أصغر: اسحب الطاولة خطوة نحوها واتبع الشعاع حتى يجلس على الشعيرة عند موضع القاع وسجّل هناك.","And the deviation one step toward smaller incidence angles was smaller: drag the table one step that way, follow the ray until it sits on the crosshair at the bottom position, and record there.")
              :T("وموضع الطاولة هذا ليس قاع الانحراف عند خطوة الورنية: جرّب خطوة في كل اتجاه، فالقاع هو الموضع الذي يكبر عنده الانحراف في الاتجاهين معًا.","And this table position is not the bottom of the deviation at the vernier step: try one step in each direction, for the bottom is the position where the deviation grows in both directions."));
      paintAll();
      return;
    }
    const Dm=prRound1(sm.tel),nv=prIndex(A,Dm);
    const row={start:sm.hunt,i:prRound1(prInc(sm)),Dm:Dm,n:nv};
    const ex2=sm.rows.find(r=>r.start===sm.hunt);
    if(ex2){Object.assign(ex2,row);hint.textContent=T("حُدّث صف هذا الصيد بقيمته الجديدة: Dm = "+Dm.toFixed(1)+"° فيعطي n = "+nv.toFixed(3)+" بزاوية رأسك المقاسة. اختر بداية مختلفة واصطد من جديد.","This hunt's row has been updated with its new value: Dm = "+Dm.toFixed(1)+"°, giving n = "+nv.toFixed(3)+" with your measured apex angle. Choose a different start and hunt again.");}
    else{sm.rows.push(row);hint.textContent=T("سُجّل أصغر انحراف هذا الصيد: Dm = "+Dm.toFixed(1)+"° فيعطي n = "+nv.toFixed(3)+" بزاوية رأسك المقاسة A = "+A.toFixed(1)+"°. اختر بداية مختلفة واصطد القاع من جديد.","This hunt's minimum deviation is recorded: Dm = "+Dm.toFixed(1)+"°, giving n = "+nv.toFixed(3)+" with your measured apex angle A = "+A.toFixed(1)+"°. Choose a different start and hunt the bottom again.");}
    paintAll();
  };
  paintAll();
}
function paintPrData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#prTblPanel"),pD=stage.querySelector("#prData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=pr2Smp(b),rows=smp.rows;
  const A=prApexA(smp);
  const ex=prExtract(smp);
  const sv=Object.values(smp.survey).sort((x,y)=>x.i-y.i);
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة المنشور ","Table of prism sample ")}<b>${b.ix+1}</b>${T(". ثوابت المنصة المعلنة: ورنية تلسكوب أصغر قراءة لها "," . The stated bench constants: a telescope vernier of least count ")}<b dir="ltr">0.1°</b>${T("، وورنية طاولة دقيقة بخطوات "," , and a fine table vernier in steps of ")}<b dir="ltr">0.1°</b>${T("، وزاوية السقوط عند صفر الورنية "," , and the incidence angle at the vernier zero is ")}<b dir="ltr">i = ${LAB_PRISM.I0}°</b>${T(". زجاج العينة وزاوية رأسها الحقيقية مخفيان حتى الاستخراج، وكل قيمة في الجدول من قراءاتك أنت: قراءتا انعكاس الوجهين لزاوية رأسك، وصف Dm لكل صيد من بداياته الثلاث."," . The glass of the sample and its true apex angle are hidden until the extraction, and every value in the table comes from your own readings: the two face reflection readings for your apex angle, and a Dm row for each hunt from its three starts.")}</p>`;
  th+=`<h4 style="margin:10px 0 6px">${T("زاوية الرأس من انعكاس الوجهين","The apex angle from the two face reflections")}</h4>`;
  th+=`<table class="tt"><thead><tr><th>${T("الوجه الأول","Face 1")}</th><th>${T("الوجه الثاني","Face 2")}</th><th>${T("زاوية الرأس A = |الفرق| / 2","Apex angle A = |difference| / 2")}</th></tr></thead><tbody><tr>
    <td dir="ltr">${smp.T1!=null?prFmtDeg(smp.T1):T("لم تُسجّل","not recorded")}</td>
    <td dir="ltr">${smp.T2!=null?prFmtDeg(smp.T2):T("لم تُسجّل","not recorded")}</td>
    <td dir="ltr">${A!=null?A.toFixed(1)+"°":T("بانتظار القراءتين","waiting for both readings")}</td></tr></tbody></table>`;
  th+=`<p class="small" style="margin:8px 0 0">${T("نقاط المسح المسجلة: ","Survey points noted: ")}<b>${AR(sv.length)}</b>${sv.length?T(" · أصغر انحراف بينها "," · the smallest deviation among them ")+"<b dir=\"ltr\">"+Math.min.apply(null,sv.map(p=>p.d)).toFixed(1)+"°</b>"+T(" عند "," at ")+"<b dir=\"ltr\">i = "+sv.reduce((m,p)=>p.d<m.d?p:m,sv[0]).i.toFixed(1)+"°</b>":""}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:8px 0 0">${T("لا صفوف أصغر انحراف بعد لهذه العينة: قِس زاوية الرأس، ثم اصطد القاع من بداية أولى وسجّل Dm، وكرر من البدايتين الباقيتين.","No minimum deviation rows yet for this sample: measure the apex angle, then hunt the bottom from a first start and record Dm, and repeat from the two remaining starts.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td>${prStartName(r.start)}</td><td dir="ltr">${r.i.toFixed(1)}°</td><td dir="ltr">${r.Dm.toFixed(1)}°</td><td dir="ltr">${r.n.toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delpr="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<h4 style="margin:12px 0 6px">${T("صفوف أصغر الانحراف","Minimum deviation rows")}</h4><table class="tt"><thead><tr><th>${T("الصيد","Hunt")}</th><th>${T("i عند القاع","i at the bottom")}</th><th>${T("Dm (درجة)","Dm (deg)")}</th><th>${T("n من الصف","n from the row")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${T("بوابات استخراج هذه العينة: صيود مكتملة ","Extraction gates of this sample: completed hunts ")}${AR(rows.length)}${T(" من 3 ببدايات مختلفة"," of 3 from different starts")}${ex.ok?" ✓":""}</p>`;
  if((rows.length||sv.length)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="prClearSmp" style="margin-top:8px;min-height:44px">${T("مسح صيود ونقاط مسح هذه العينة والبدء من جديد","Clear the hunts and survey points of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delpr]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.delpr,1);if(session._prPaint)session._prPaint();});
  const clrP=pT.querySelector("#prClearSmp");
  if(clrP)clrP.onclick=()=>{smp.rows=[];smp.survey={};if(session._prPaint)session._prPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} — ${T("عينة المنشور ","Prism sample ")}${b.ix+1}${T(" : الانحراف مقابل زاوية السقوط، وقاع المنحنى هو موضع أصغر انحراف"," : deviation against incidence angle, and the bottom of the curve is the position of the minimum deviation")}</h3>`;
  const ptMap={};
  sv.forEach(p=>{ptMap[p.i.toFixed(1)]={x:p.i,y:p.d};});
  rows.forEach(r=>{const k=r.i.toFixed(1);if(!ptMap[k])ptMap[k]={x:r.i,y:r.Dm};});
  const pts=Object.values(ptMap).sort((x,y)=>x.x-y.x);
  if(pts.length>=2){
    const mn=pts.reduce((m,p)=>p.y<m.y?p:m,pts[0]);
    out+=labPlot12(pts,{prefix:"prG",aria:T("رسم زاوية الانحراف مقابل زاوية السقوط من نقاط مسحك وصفوفك، وقاع المنحنى مُعلَّم","Graph of the angle of deviation against the angle of incidence from your survey points and rows, with the bottom of the curve marked"),xTitle:T("زاوية السقوط i (درجة)","Incidence angle i (deg)"),yTitle:T("زاوية الانحراف δ (درجة)","Deviation δ (deg)"),xMin:44,xMax:68,yMin:30,yMax:72,mark:{x:mn.x,y:mn.y},xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("قاع منحنى نقاطك عند i = "+AR(mn.x.toFixed(1))+"° بانحراف "+AR(mn.y.toFixed(1))+"°: هذا هو موضع المسار المتماثل الذي يصطاده كل صيد من صيودك الثلاثة.","The bottom of your points' curve is at i = "+mn.x.toFixed(1)+"° with deviation "+mn.y.toFixed(1)+"°: this is the symmetric path position that each of your three hunts catches.")}</p>`;
  }else{
    out+=`<p class="small" style="margin:8px 0 0">${T("يرسم منحنى الانحراف نفسه حين تسجّل نقطتي مسح على الأقل أثناء صيودك: كل نقطة هي زاوية سقوط ضبطتها بالورنية وانحراف قرأته على التلسكوب.","The deviation curve draws itself once you note at least two survey points during your hunts: each point is an incidence angle you set on the vernier and a deviation you read on the telescope.")}</p>`;
  }
  if(!ex.ok){
    const missing=LAB_PRISM.STARTS.filter(s0=>!rows.some(r=>r.start===s0.k)).map(s0=>prStartName(s0.k));
    out+=`<p class="small" style="margin:8px 0 0">${A==null?T("يفتح استخراج هذه العينة بعد قياس زاوية رأسها من قراءتي انعكاس الوجهين ثم إكمال صيود البدايات الثلاثة، لأن متوسط ثلاث قيم n مستقلة أمتن من أي صيد وحده. ","The extraction of this sample opens after its apex angle is measured from the two face reflection readings and then all three start hunts are complete, because the mean of three independent n values is sounder than any single hunt. "):T("يفتح استخراج هذه العينة حين تكتمل صيود البدايات الثلاثة كلها، لأن متوسط ثلاث قيم n مستقلة أمتن من أي صيد وحده. الناقص الآن: ","The extraction of this sample opens when all three start hunts are complete, because the mean of three independent n values is sounder than any single hunt. Still missing: ")}${A==null?"":missing.join(T(" · "," · "))+(T(".","."))}</p>`;
  }else{
    const glass=LANG==="en"?LAB_PRISM.GLASSES[smp.gi].en:LAB_PRISM.GLASSES[smp.gi].ar;
    out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("زاوية رأسك المقاسة من قراءتي الانعكاس","Your measured apex angle from the two reflection readings")}</span><b dir="ltr">A = ${A.toFixed(1)}°</b></div>
     ${rows.map(r=>`<div class="lab-xrow"><span>${T("n صيد ","n of the ")}${prStartName(r.start)}${T(" = جا(("," hunt = sin((")}${A.toFixed(1)} + ${r.Dm.toFixed(1)}) / 2) / ${T("جا(","sin(")}${(A/2).toFixed(1)}°)</span><b dir="ltr">${r.n.toFixed(3)}</b></div>`).join("")}
     <div class="lab-xrow"><span>${T("مجموع قيم n الثلاث من صيودك","The sum of the three n values from your hunts")}</span><b dir="ltr">${ex.sum.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("متوسط n المستخرج = المجموع / 3","The extracted mean n = the sum / 3")}</span><b dir="ltr">${ex.mean.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("زجاج هذه العينة الحقيقي (يُكشف الآن): ","The true glass of this sample (revealed now): ")}${glass}</span><b dir="ltr">n = ${smp.glassN.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك","Your percentage error")}</span><b dir="ltr">${ex.err.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${ex.err<=3.5?T("حكم الاستخراج: متوسطك يطابق معامل انكسار الزجاج الحقيقي ضمن حد الدقة المطلوب (3.5٪)، وصيودك الثلاثة من بدايات مختلفة اتفقت على قاع واحد.","Extraction verdict: your mean matches the true refractive index of the glass within the required accuracy bound (3.5%), and your three hunts from different starts agreed on one bottom."):T("حكم الاستخراج: متوسطك أبعد من حد الدقة المطلوب (3.5٪) عن معامل الانكسار الحقيقي: راجع صفوفك، فالصف الشاذ غالبًا صيد سُجّل قبل بلوغ القاع الحقيقي أو بقراءة تلسكوب لم يجلس خطها على الشعيرة.","Extraction verdict: your mean is farther than the required accuracy bound (3.5%) from the true index: review your rows, for the odd row out is most likely a hunt recorded before the true bottom was reached, or with a telescope reading whose line was not on the crosshair.")}</p>
   <button class="btn primary block" id="prFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    const sumLine62=b.samples.map((s2,i2)=>{
      const e2x=prExtract(s2);
      return T("العينة ","Sample ")+(i2+1)+": "+(e2x.ok?T("مكتملة، مستخرجها ","complete, its extraction ")+e2x.mean.toFixed(3)+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("صيود ","hunts ")+s2.rows.length+"/3");
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine62}</p>`;
    pD.innerHTML=out;
    const fb=pD.querySelector("#prFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{window.LAB_REPORT={n:62,rows:rows.map(r=>[r.i,r.Dm]),cols:{i:["زاوية السقوط i عند القاع (درجة)","Incidence angle i at the bottom (deg)"],Dm:["أصغر انحراف Dm (درجة)","Minimum deviation Dm (deg)"]},meta:{A:+A.toFixed(1),T1:smp.T1,T2:smp.T2,glass:glass,nExt:+ex.mean.toFixed(3),nAcc:smp.glassN},graph:{pts:pts.map(p=>[p.x,p.y])},result:{sym:"n",value:+ex.mean.toFixed(3),unit:"",accepted:smp.glassN,errPct:ex.err}};}catch(e){}
      const dms=rows.map(r=>r.Dm.toFixed(1)).join(T(" و"," and "));
      const explain=T(
        "قست زاوية رأس المنشور بنفسك من انعكاس الشعاع على وجهيه: قراءتاك "+prFmtDeg(smp.T1)+" و"+prFmtDeg(smp.T2)+" أعطتا A تساوي "+AR(A.toFixed(1))+" درجة. ثم اصطدت أصغر انحراف بيدك ثلاث مرات من ثلاث بدايات مختلفة لطاولة المنشور، فجاءت قيم Dm: "+dms+" درجة، وحسبت لكل صيد معامل انكساره بصيغة المنشور فكان متوسط قيمك الثلاث n تساوي "+AR(ex.mean.toFixed(3))+"، مقابل القيمة الحقيقية لزجاج العينة ("+glass+") وهي "+AR(smp.glassN.toFixed(3))+" بنسبة خطأ "+AR(ex.err.toFixed(2))+"٪. الدرس: قاع منحنى الانحراف يحدث عند المسار المتماثل وحده، فقراءتان على الورنية (زاوية الرأس وأصغر انحراف) تكفيان لاستخراج معامل الانكسار بصيغة مغلقة، وتكرار الصيد من بدايات مختلفة ومتوسطه يوزّع أثر خطوة الورنية الأخيرة فلا تحكم النتيجة وحدها.",
        "You measured the apex angle of the prism yourself from the reflection of the beam on its two faces: your readings "+prFmtDeg(smp.T1)+" and "+prFmtDeg(smp.T2)+" gave A = "+A.toFixed(1)+" degrees. Then you hunted the minimum deviation by hand three times from three different starting orientations of the prism table, and your Dm values came out as "+dms+" degrees; for each hunt you computed its refractive index with the prism formula, and the mean of your three values was n = "+ex.mean.toFixed(3)+", against the true value for the sample glass ("+glass+") of "+smp.glassN.toFixed(3)+", a percentage error of "+ex.err.toFixed(2)+"%. The lesson: the bottom of the deviation curve occurs at the symmetric path alone, so two vernier readings (the apex angle and the minimum deviation) suffice to extract the refractive index in a closed formula, and repeating the hunt from different starts and averaging spreads the effect of the last vernier step so that it does not rule the result alone.");
      completeExp(session.exp,ex.score,explain);
      if(session._prPaint)session._prPaint();
    };
    return;
  }
  const sumLine62=b.samples.map((s2,i2)=>{
    const e2x=prExtract(s2);
    return T("العينة ","Sample ")+(i2+1)+": "+(e2x.ok?T("مكتملة، مستخرجها ","complete, its extraction ")+e2x.mean.toFixed(3)+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("صيود ","hunts ")+s2.rows.length+"/3");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine62}</p>`;
  pD.innerHTML=out;
}
/* ---------- Exp 62 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[62]=buildPrBench;
window.ORB_LAB_62={meta:{id:62,engine:"1.0"},
  mount:function(session){return buildPrBench(session);},
  paintData:function(session){return paintPrData(session);},
  extract:prExtract,atMin:prAtMin,delta:prDelta,PRISM:LAB_PRISM};
