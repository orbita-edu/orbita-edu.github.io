/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 53 (single-photon
   interference. The learner picks one of three photon sources
   from the chips above the scene, switches the power by tapping
   the source body, and accumulates the double-slit pattern run
   by run on the scaled stopwatch: each full run of 12 seconds of
   experiment time adds a stated batch of 300 photons, the dots
   appear on the detector screen one pattern at a time, and the
   histogram readout shows the integer counts of the central
   maximum bin, the two first-order maximum bins and the first
   minimum bin. After at least four recorded runs the learner
   drags the measuring marker by hand on the screen ruler to the
   centres of the bright peaks of the stated orders plus and
   minus N, refining with the 0.5 mm step pads or the keyboard
   arrows, and records both positions; the extraction takes the
   fringe visibility from the final run bin counts and the
   wavelength from the span across the two peaks. A blocker
   slide on the slit plate covers the second slit and restarts
   the accumulation, so the two patterns never mix in one
   table).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 53; it is cached by the
   browser after that first load. The deliberate differences
   from the inline original are text composition only: the
   bench state line (#phState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the
   new phStageText, every value still read from the same bench
   state, and four scene labels that overflowed or overlapped
   their neighbours (the photon source label, the detector
   screen label with the screen distance label, and the marker
   hint under the ruler) are shortened and repositioned so
   they read fully in Arabic and English.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[53] = buildPhBench) and publishes
   window.ORB_LAB_53 = { meta: { id: 53, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey, gateKeyPos } for the
   loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 51
   split: the LAB_DEFS[53] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built; the
   init calls phMakeSample and phMirror from here), the theory,
   quiz and numeric content for experiment 53, and the fs53
   workspace shell, prep contract and prediction, free play,
   sound and Orbi guidance blocks, which read this module's
   functions at run time behind their existing typeof guards.
   Shared primitives that stay in the shell and are named here:
   the platform helpers T, AR, ri, LANG, LAB_SESSION, b14Screw,
   b15DarkPanel, feedbackBox, typesetInlineTex,
   renderLabInstructions and completeExp, the kit graph helper
   labPlot12, and the instrument kit LAB_INSTRUMENTS (its
   scaled stopwatch). No other ph helper is called directly by
   any other experiment's bench (grep proof at build time: zero
   references to LAB_PH, PH_GEOM or any ph function outside
   this module and the LAB_DEFS[53] descriptor across
   index.html and labs/*.js).
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 53: SINGLE-PHOTON INTERFERENCE
   A build-up bench. A stated single-photon source sends
   photons one at a time through a double slit of stated
   separation onto a position-sensitive detector strip at a
   stated screen distance. Each accumulation run runs on
   the scaled stopwatch (declared time scale) for a stated
   run length and adds a stated batch of photon hits: the
   dots appear on the screen one pattern at a time, and the
   histogram readout displays the integer counts of the
   central maximum bin, the two first-order maximum bins
   and the first minimum bin. The bench honestly declares
   that it presents the model's accumulated pattern: bin
   counts are the model mean counts for the accumulated
   total, a declared idealization of the statistics. After
   at least four runs the learner also reads the positions
   of the bright peaks of order plus and minus N on the
   screen ruler, in the span method of Exp 45, and the
   extraction takes their fringe visibility from the final
   run bin counts against the model's visibility at the
   same bins, and their wavelength from the span. The watch
   stops itself at the exact end of a run (12 experiment
   seconds), each recorded row stores the full histogram
   the readout displayed, and a blocker slide on the slit
   plate covers the second slit: phIntensity then returns
   the single-slit envelope alone, so the scene dots, the
   histogram, the bin probabilities and the model
   visibility all follow the one model, and flipping the
   slide restarts the accumulation so the two patterns
   never mix in one table.
   ============================================================ */
const LAB_PH={lams:[405,532,650],ds:[0.20,0.25,0.30,0.40],Ds:[0.90,1.00,1.10,1.20],Vset:[0.84,0.88,0.92],BATCH:300,RUNLEN:12,SCALE:6,MAXRUN:6,STRIP:30,
  cols:{405:"#a78bfa",532:"#4ade80",650:"#f87171"}};
/* SINGLE SOURCE OF TRUTH for the Exp 53 screen geometry
   (the Exp 34 rule): the detector screen centre and the
   pixels per millimetre of the screen ruler are defined
   exactly once here, together with the marker step pad
   rectangles and the source body and slit plate
   rectangles; the scene drawing, the marker position, the
   pointer hit tests and the drag conversion all read this
   one definition, so the drawn marker is the measured
   marker. The physics is likewise single-sourced: each
   source sample's wavelength, slit separation, screen
   distance and visibility feed phIntensity, the bin
   probabilities, the dot accumulation and the extraction
   alike, and the recorded marker position is the standing
   marker position on its 0.5 mm grid. */
const PH_GEOM={cx:180,pxMm:3,
  padL:{x:52,y:254,w:80,h:20},padR:{x:228,y:254,w:80,h:20},
  src:{x:14,y:6,w:54,h:30},slit:{x:110,y:0,w:24,h:42}};
/* Three photon source samples per session, one at each of
   the generator's own wavelengths (405, 532 and 650 nm,
   clearly separated), each with its own slit separation,
   screen distance, fringe order, visibility, dot seed and
   preserved runs and peak positions drawn from the
   experiment's own combination set; completing one source
   satisfies the goal. */
function phMakeSample(lam){
  const cs=phCombos().filter(c=>c.lam===lam);
  const c=cs[ri(0,cs.length-1)];
  const s={lam:c.lam,d:c.d,D:c.D,dy:c.dy,N:c.N,V0:LAB_PH.Vset[ri(0,LAB_PH.Vset.length-1)],blocked:false,runs:0,rows:[],recL:null,recR:null,seed:ri(1,1000000000)};
  s.probs=phBinProbs(s);
  s.Vmodel=phVisModel(s);
  s.dots=phMakeDots(s,s.seed);
  return s;
}
function phSample(b){return b.samples[b.ix||0];}
/* Mirror the active source sample onto the bench top level
   (and its rows onto session.rows), the single channel
   through which the scene, the histogram and the
   extraction read the sample in use. */
function phMirror(session){
  const b=session.bench,s=phSample(b);
  b.lam=s.lam;b.d=s.d;b.D=s.D;b.dy=s.dy;b.N=s.N;b.V0=s.V0;
  b.probs=s.probs;b.Vmodel=s.Vmodel;b.seed=s.seed;b.dots=s.dots;
  b.runs=s.runs;b.blocked=s.blocked;b.recL=s.recL;b.recR=s.recR;
  session.rows=s.rows;
}

function phCombos(){
  const out=[];
  LAB_PH.lams.forEach(lam=>{LAB_PH.ds.forEach(d=>{LAB_PH.Ds.forEach(D=>{
    const dy=lam*D/(1000*d);
    if(dy<2.0||dy>4.2)return;
    let N=0;for(const cand of [6,7,8]){if(2*cand*dy>=32){N=cand;break;}}
    if(!N)return;
    out.push({lam:lam,d:d,D:D,dy:dy,N:N});
  });});});
  return out;
}
function phIntensity(b,x){
  const u=Math.PI*x/(12*b.dy);
  const env=u===0?1:Math.pow(Math.sin(u)/u,2);
  if(b.blocked)return env;
  return env*(1+b.V0*Math.cos(2*Math.PI*x/b.dy))/(1+b.V0);
}
function phIntegrate(b,x0,x1){
  const n=Math.max(2,Math.round((x1-x0)/0.05)),h=(x1-x0)/n;
  let s=0;
  for(let i=0;i<=n;i++){const w=(i===0||i===n)?1:(i%2?4:2);s+=w*phIntensity(b,x0+i*h);}
  return s*h/3;
}
function phBinProbs(b){
  const probs=[];let tot=0;
  for(let c=-LAB_PH.STRIP;c<=LAB_PH.STRIP;c++){const p=phIntegrate(b,c-0.5,c+0.5);probs.push(p);tot+=p;}
  return probs.map(p=>p/tot);
}
function phBinIdx(b,kind){
  if(kind==="c0")return LAB_PH.STRIP;
  if(kind==="c1l")return LAB_PH.STRIP-Math.round(b.dy);
  if(kind==="c1r")return LAB_PH.STRIP+Math.round(b.dy);
  return LAB_PH.STRIP+Math.round(b.dy/2);
}
function phCountsAt(b,total){
  const g=k=>Math.round(total*b.probs[phBinIdx(b,k)]);
  return {c0:g("c0"),c1l:g("c1l"),c1r:g("c1r"),cmin:g("min")};
}
function phVisModel(b){
  const p0=b.probs[phBinIdx(b,"c0")],pm=b.probs[phBinIdx(b,"min")];
  return (p0-pm)/(p0+pm);
}
function phRng(seed){
  let a=seed>>>0;
  return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
}
function phMakeDots(b,seed){
  const xs=[],cdf=[];let acc=0;
  for(let x=-33;x<=33.001;x+=0.25){xs.push(+x.toFixed(2));acc+=phIntensity(b,x);cdf.push(acc);}
  const rnd=phRng(seed),dots=[],total=LAB_PH.MAXRUN*LAB_PH.BATCH;
  for(let i=0;i<total;i++){
    const r=rnd()*acc;let lo=0,hi=cdf.length-1;
    while(lo<hi){const mid=(lo+hi)>>1;if(cdf[mid]<r)lo=mid+1;else hi=mid;}
    let x;
    if(lo===0)x=xs[0];
    else{const f=(r-cdf[lo-1])/Math.max(1e-9,cdf[lo]-cdf[lo-1]);x=xs[lo-1]+f*0.25;}
    dots.push({x:x,y:rnd()});
  }
  return dots;
}
function phSceneSVG(b,shown){
  const col=LAB_PH.cols[b.lam],pxMm=PH_GEOM.pxMm,cxS=PH_GEOM.cx;
  let dots="";
  if(b.power&&shown>0){
    let path="";
    const n=Math.min(shown,b.dots.length);
    for(let i=0;i<n;i++){
      const px=cxS+b.dots[i].x*pxMm,py=76+b.dots[i].y*102;
      path+="M"+px.toFixed(1)+" "+py.toFixed(1)+"h2.2v2.2h-2.2Z";
    }
    dots=`<path d="${path}" fill="${col}" opacity="0.85"/>`;
  }
  let ruler="";
  for(let v=-50;v<=50;v++){
    const x=cxS+v*pxMm,h=v%10===0?11:(v%5===0?7:4);
    ruler+=`<line x1="${x}" y1="194" x2="${x}" y2="${194+h}" stroke="var(--muted)" stroke-width="${v%5===0?1.1:0.7}"/>`;
    if(v%10===0)ruler+=`<text class="ins-num-sm" x="${x}" y="220" text-anchor="middle">${v}</text>`;
  }
  const mx=cxS+b.marker*pxMm;
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${g.y+14}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:9.5px;font-weight:700">${label}</text>`;
  const pads=pad(PH_GEOM.padL,"−0.5 mm",b.sel==="padL")+pad(PH_GEOM.padR,"+0.5 mm",b.sel==="padR");
  return `
   <rect class="ins-metal" x="8" y="40" width="344" height="4" rx="2"/>
   <rect class="b13-body" x="${PH_GEOM.src.x}" y="${PH_GEOM.src.y}" width="${PH_GEOM.src.w}" height="${PH_GEOM.src.h}" rx="6" ${b.sel==="src"?'stroke="var(--amber)" stroke-width="2.2"':""}/>
   <rect class="b13-shade" x="14" y="6" width="54" height="9" rx="6"/>
   <line x1="59" y1="18" x2="59" y2="32" stroke="var(--muted)" stroke-width="1.1"/>
   <line x1="62.5" y1="18" x2="62.5" y2="32" stroke="var(--muted)" stroke-width="1.1"/>
   <line x1="66" y1="18" x2="66" y2="32" stroke="var(--muted)" stroke-width="1.1"/>
   ${b14Screw(22,12)}${b14Screw(50,12)}
   <circle cx="29" cy="26" r="6.2" class="ins-face"/>
   <line x1="29" y1="26" x2="33" y2="22.5" stroke="var(--ink)" stroke-width="1.2"/>
   <circle cx="71" cy="21" r="3.4" fill="${col}" stroke="var(--ink)" stroke-width="1" opacity="${b.power?1:0.3}"/>
   <text class="ins-num-sm" x="44" y="52" text-anchor="middle">${T("مصدر الفوتونات","photon source")}</text>
   <line x1="74" y1="21" x2="118" y2="21" stroke="${col}" stroke-width="1.8" opacity="${b.power?0.75:0.1}"/>
   ${b.sel==="slit"?`<rect x="${PH_GEOM.slit.x}" y="${PH_GEOM.slit.y}" width="${PH_GEOM.slit.w}" height="${PH_GEOM.slit.h}" fill="none" stroke="var(--amber)" stroke-width="2"/>`:""}
   <rect class="ins-metal" x="114" y="36" width="16" height="4"/>
   <rect class="ins-metal" x="118" y="2" width="8" height="13"/>
   <rect class="ins-metal" x="118" y="18" width="8" height="6"/>
   <rect class="ins-metal" x="118" y="27" width="8" height="11"/>
   ${b.blocked?`<rect x="115" y="23" width="14" height="7" fill="#1f2937" stroke="var(--amber)" stroke-width="1"/>
   <line x1="122" y1="23" x2="122" y2="12" stroke="var(--amber)" stroke-width="1.6"/>
   <circle cx="122" cy="10" r="2.6" fill="var(--amber)"/>
   <text class="ins-num-sm" x="136" y="13" style="fill:var(--amber)">${T("الشق الثاني محجوب","second slit blocked")}</text>`:""}
   <text class="ins-num-sm" x="122" y="56" text-anchor="middle" dir="ltr">d = ${b.d.toFixed(2)} mm</text>
   <polygon points="126,21 330,7 330,35" fill="${col}" opacity="${b.power?(b.blocked?0.04:0.07):0.015}"/>
   <line x1="126" y1="21" x2="330" y2="9" stroke="${col}" stroke-width="1.1" opacity="${b.power?0.3:0.05}"/>
   <line x1="126" y1="21" x2="330" y2="21" stroke="${col}" stroke-width="1.1" opacity="${b.power?0.45:0.05}"/>
   <line x1="126" y1="21" x2="330" y2="33" stroke="${col}" stroke-width="1.1" opacity="${b.power?0.3:0.05}"/>
   <rect class="b13-body" x="337" y="0" width="6" height="42" rx="2"/>
   <rect class="ins-face" x="330" y="2" width="7" height="38"/>
   <text class="ins-num-sm" x="315" y="56" text-anchor="middle" dir="ltr">L = ${b.D.toFixed(2)} m</text>
   <text class="ins-num-sm" x="208" y="56" text-anchor="middle">${T("الشاشة الكاشفة","detector screen")}</text>
   <rect class="b13-body" x="9" y="64" width="342" height="150" rx="10"/>
   <rect class="b13-shade" x="9" y="64" width="342" height="12" rx="10"/>
   ${b14Screw(19,70)}${b14Screw(341,70)}
   <rect x="15" y="70" width="330" height="116" fill="#0b1a21"/>
   ${dots}
   <polygon points="15,70 150,70 90,186 15,186" fill="#ffffff" opacity="0.045"/>
   ${b.power?"":`<text x="180" y="128" text-anchor="middle" style="fill:#33503f;font-size:15px;font-weight:700">${T("الشاشة مظلمة: الطاقة مطفأة","SCREEN DARK: POWER OFF")}</text>`}
   <rect x="15" y="70" width="330" height="116" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <rect x="15" y="192" width="330" height="16" class="ins-face"/>
   ${ruler}
   ${b.sel==="marker"?`<rect x="${(mx-6).toFixed(1)}" y="64" width="12" height="148" fill="#fbbf24" opacity="0.13"/>`:""}
   <line x1="${mx.toFixed(1)}" y1="64" x2="${mx.toFixed(1)}" y2="212" stroke="var(--amber)" stroke-width="${b.sel==="marker"?3:2}"/>
   <polygon points="${mx.toFixed(1)},58 ${(mx-5).toFixed(1)},68 ${(mx+5).toFixed(1)},68" fill="var(--amber)"/>
   <text class="ins-lc" x="180" y="240" text-anchor="middle">${T("اسحب العلامة على المسطرة أو حرّكها بالوسادتين أو الأسهم","Drag the marker, or use the step pads or arrow keys")}</text>
   ${pads}
  `;
}

function phHistSVG(b,total){
  const counts=[];let maxC=1;
  for(let i=0;i<b.probs.length;i++){const c=Math.round(total*b.probs[i]);counts.push(c);if(c>maxC)maxC=c;}
  const sel=phBinIdx(b,b.binSel);
  let bars="";
  for(let i=0;i<counts.length;i++){
    const h=counts[i]/maxC*88,x=24+i*5.1;
    bars+=`<rect x="${x.toFixed(1)}" y="${(128-h).toFixed(1)}" width="4" height="${h.toFixed(1)}" fill="${i===sel?"#f59e0b":"#2dd4bf"}" opacity="${i===sel?1:0.75}"/>`;
  }
  const selC=counts[sel],selPos=sel-LAB_PH.STRIP;
  const binName=(b.blocked?{"c0":T("الخانة المركزية","central bin"),"c1l":T("خانة عند ","bin at ")+(-Math.round(b.dy))+" mm","c1r":T("خانة عند ","bin at ")+"+"+Math.round(b.dy)+" mm","min":T("خانة عند ","bin at ")+"+"+Math.round(b.dy/2)+" mm"}:{"c0":T("خانة القمة المركزية","central maximum bin"),"c1l":T("خانة القمة من الرتبة الأولى يسارًا","first-order maximum bin, left"),"c1r":T("خانة القمة من الرتبة الأولى يمينًا","first-order maximum bin, right"),"min":T("خانة الحد الأدنى الأول","first minimum bin")})[b.binSel];
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("قراءة المدرج التكراري للكاشف: أعداد صحيحة في خانات مليمترية على شريط الكاشف","The detector histogram readout: integer counts in millimetre bins along the detector strip")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">DETECTOR HISTOGRAM</text>
    <line x1="24" y1="128" x2="336" y2="128" stroke="var(--muted)" stroke-width="1"/>
    ${bars}
    <text class="ins-num-sm" x="24" y="146">-30</text>
    <text class="ins-num-sm" x="180" y="146" text-anchor="middle">0</text>
    <text class="ins-num-sm" x="336" y="146" text-anchor="end">+30 mm</text>
    <text class="ins-num" x="180" y="176" text-anchor="middle" dir="ltr">${binName}: ${selPos>0?"+":""}${selPos} mm = ${selC} counts</text>
    <text class="ins-lc" x="180" y="192" text-anchor="middle">LC = 1 count · bin width 1 mm</text>
  </svg>`;
}
/* The bench state line (#phState), composed as the batch
   standard three short lines (Step / Recorded / Next). Every
   value is read from the same bench state the shipped long
   state line read: the source in use with its stated slit
   separation and screen distance, the power and blocker
   states, the standing marker position, the recorded runs
   and peak positions of the source in use and the completed
   sources. It never states a hidden wavelength or fringe
   visibility. */
function phStageText(session,b){
  const names=["A","B","C"];
  const doneSamples=b.samples.filter(ss=>ss.rows.length>=4&&ss.recL!=null&&ss.recR!=null).length;
  const ok=b.runs>=4&&b.recL!=null&&b.recR!=null;
  const step=session.finished?T("انتهت التجربة وحُفظت نتيجتها","the experiment is finished and its result is saved")
    :!b.power?T("الطاقة مطفأة وتشغيلها بضغط جسم المصدر","the power is off, switch it on by tapping the source body")
    :b.blocked?T("الشق الثاني محجوب ونمط شق واحد يتراكم","the second slit is blocked and a single-slit pattern is accumulating")
    :b.runs<4?T("تراكم الفوتونات وتسجيل التشغيلات","accumulating photons and recording the runs")
    :!ok?T("قياس موضعي قمتي الرتبتين على مسطرة الشاشة","measuring the two order peak positions on the screen ruler")
    :T("الاستخراج مكتمل والإنهاء من لوحته","the extraction is complete, finishing from its panel");
  const rec=T("سجّلت: مصدر ","Recorded: source ")+names[b.ix||0]
    +T(" · تشغيلات "," · runs ")+b.runs+T(" من "," of ")+LAB_PH.MAXRUN
    +T(" · موضع أيسر "," · left position ")+(b.recL!=null?b.recL.toFixed(1)+" mm":T("لم يُسجّل","not yet"))
    +T(" · موضع أيمن "," · right position ")+(b.recR!=null?b.recR.toFixed(1)+" mm":T("لم يُسجّل","not yet"))
    +T(" · مصادر مكتملة "," · completed sources ")+doneSamples+T(" من 3"," of 3");
  const next=session.finished?T("راجع جدولك ورسمك واستخراجك من لوحتيهما","review your table, graph and extraction from their panels")
    :!b.power?T("اضغط جسم مصدر الفوتونات في المشهد لتشغيل الطاقة","tap the body of the photon source in the scene to switch the power on")
    :b.blocked?T("شغّل تشغيلات لترى توزيع الشق الواحد، أو اضغط لوحة الشقين لفتح الشقين","run runs to see the single-slit distribution, or tap the slit plate to open both slits")
    :b.runs<4?T("شغّل ساعة الإيقاف لتشغيل كامل من 12 ثانية ثم أوقفها وسجّل التشغيل","start the stopwatch for a full run of 12 seconds, then stop it and record the run")
    :!ok?T("اسحب العلامة إلى مركز قمة الهدف المختار واضبطها بالوسادتين ثم سجّل موضعه","drag the marker to the centre of the chosen target peak, refine it with the pads, then record its position")
    :T("افتح لوحة الرسم والاستخراج واقرأ نتيجتك واضغط زر الإنهاء فيها","open the graph and extraction panel, read your result, and press the finish button in it");
  return T("الخطوة: ","Step: ")+step
    +"\n"+rec+T(" · العلامة الواقفة "," · standing marker ")+b.marker.toFixed(1)+" mm"
    +"\n"+T("التالي: ","Next: ")+next;
}

function buildPhBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_PH.SCALE);
  /* Migrate a bench saved by the previous build of this
     experiment (one source configuration and one shared row
     list) into the samples shape: the saved configuration,
     with its runs, rows and recorded positions, becomes the
     sample of its own wavelength, and the other two
     wavelengths of the generator's own set gain fresh
     samples, so every session offers three sources. */
  if(!Array.isArray(b.samples)){
    const cur={lam:b.lam,d:b.d,D:b.D,dy:b.dy,N:b.N,V0:b.V0,blocked:!!b.blocked,runs:b.runs||0,rows:session.rows||[],recL:b.recL!=null?b.recL:null,recR:b.recR!=null?b.recR:null,seed:b.seed||ri(1,1000000000)};
    cur.probs=b.probs||phBinProbs(cur);cur.Vmodel=b.Vmodel!=null?b.Vmodel:phVisModel(cur);cur.dots=b.dots||phMakeDots(cur,cur.seed);
    b.samples=[405,532,650].map(lam=>lam===cur.lam?cur:phMakeSample(lam));
    b.ix=[405,532,650].indexOf(cur.lam);
    b.tblOpen=false;b.sel="marker";
    delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="marker";
  if(b.binSel===undefined)b.binSel="c0";
  if(b.target===undefined)b.target="L";
  if(b.runState===undefined)b.runState="idle";
  if(b.marker===undefined)b.marker=0;
  phMirror(session);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="phState" style="margin:0 0 8px"></p>
   <div class="lab-matrow" style="align-items:center">
     <button type="button" class="lab-chip" data-sample="0"></button>
     <button type="button" class="lab-chip" data-sample="1"></button>
     <button type="button" class="lab-chip" data-sample="2"></button>
     <span class="lab-chip" id="phStat"></span>
   </div>
   <div class="lab-scene" id="phScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تداخل الفوتون الواحد: اضغط جسم مصدر الفوتونات لتبديل الطاقة، واضغط لوحة الشقين لتبديل مزلاج الحجب، واسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها على مركز قمة الهدف، واضبط موضعها بوسادتي الخطوة أسفل المشهد أو بأسهم لوحة المفاتيح نصف مليمتر في كل ضغطة","The single-photon interference workspace: tap the body of the photon source to switch the power, tap the slit plate to flip the blocker slide, drag the measuring marker by hand on the screen ruler until its line stands on the centre of the target peak, and refine its position with the two step pads at the bottom of the scene or with the keyboard arrows, half a millimetre per press")}"><svg id="ph2Svg" viewBox="0 0 360 276" role="img" aria-label="${T("منصة فوتونات مفردة واقعية: مصدر فوتونات مفردة ولوحة شق مزدوج بمزلاج حجب وشاشة كاشفة تتراكم عليها النقاط ومسطرة مليمترية وعلامة قياس متحركة ووسادتا خطوة","A realistic single-photon bench: a single-photon source, a double-slit plate with a blocker slide, a detector screen on which the dots accumulate, a millimetre ruler, a movable measuring marker and two step pads")}"></svg></div>
   <div class="lab-duo" style="margin-top:10px">
     <div id="phHist"></div>
     <div id="phSw"></div>
   </div>
   <div class="lab-matrow" style="margin-top:10px">
     <button type="button" class="lab-chip" data-bin="c0"></button>
     <button type="button" class="lab-chip" data-bin="c1l"></button>
     <button type="button" class="lab-chip" data-bin="c1r"></button>
     <button type="button" class="lab-chip" data-bin="min"></button>
   </div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="phTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="phRecRun" style="flex:1;min-height:52px">${T("تسجيل هذا التشغيل (رقمه والعدد الكلي وأعداد الخانات)","Record this run (its number, the total and the bin counts)")}</button>
   </div>
   <div class="lab-matrow" style="margin-top:10px">
     <button type="button" class="lab-chip" id="phTgtL" style="width:auto"></button>
     <button type="button" class="lab-chip" id="phTgtR" style="width:auto"></button>
   </div>
   <button class="btn amber block" id="phRecPos" style="margin-top:10px;min-height:52px">${T("تسجيل موضع هذا الهدف (موضع العلامة الواقف على المسطرة)","Record this target position (the standing marker position on the ruler)")}</button>
   <p class="small lab-hint" id="phHint"></p>
   <div id="phTblPanel" style="display:none"></div>
   <div id="phData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#phHint");
  const svg=q("#ph2Svg");
  if(session.sw)q("#phSw").appendChild(session.sw.el);
  const sampleNames=["A","B","C"];
  const swT=()=>session.sw?session.sw.value():0;
  const accPhotons=()=>{
    const cur=b.runState==="idle"?0:Math.floor(Math.min(swT(),LAB_PH.RUNLEN)/LAB_PH.RUNLEN*LAB_PH.BATCH);
    return b.runs*LAB_PH.BATCH+cur;
  };
  let lastKey="",lastShown=-1,lastPower=null;
  const paintScene=(force)=>{
    if(!svg)return;
    const shown=accPhotons();
    if(force||Math.abs(shown-lastShown)>=20||b.power!==lastPower){lastShown=shown;lastPower=b.power;svg.innerHTML=phSceneSVG(b,shown);}
  };
  const paintHist=()=>{
    const hs=q("#phHist");if(!hs)return;
    const total=accPhotons();
    const c=phCountsAt(b,total);
    const key=total+"|"+c.c0+"|"+c.c1l+"|"+c.c1r+"|"+c.cmin+"|"+b.binSel+"|"+b.power;
    if(key===lastKey)return;
    lastKey=key;
    hs.innerHTML=b.power?phHistSVG(b,total):b15DarkPanel("DETECTOR HISTOGRAM",T("شغّل طاقة المنصة لتشغيل الكاشف","Switch the bench power on to run the detector"));
  };
  const paintState=()=>{
    const tb=q("#phTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const st=q("#phStat");
    if(st)st.textContent=T("تشغيلات مسجلة: "+AR(b.runs)+" من "+AR(LAB_PH.MAXRUN)+" · فوتونات متراكمة: "+AR(accPhotons()),"Recorded runs: "+b.runs+" of "+LAB_PH.MAXRUN+" · accumulated photons: "+accPhotons());
    const stx=q("#phState");
    if(stx)stx.textContent=phStageText(session,b);
    stage.querySelectorAll("[data-sample]").forEach(ch=>{
      const ix=+ch.dataset.sample;
      const ss=b.samples[ix];
      const dn=ss.rows.length>=4&&ss.recL!=null&&ss.recR!=null;
      ch.textContent=T("المصدر ","Source ")+sampleNames[ix]+(dn?T("، مكتمل"," , complete"):"");
      ch.classList.toggle("on",(b.ix||0)===ix);
      ch.classList.toggle("done",dn);
    });
    stage.querySelectorAll("[data-bin]").forEach(ch=>{
      const k=ch.dataset.bin;
      ch.textContent=(b.blocked?{"c0":T("الخانة المركزية","Central bin"),"c1l":T("خانة عند ","Bin at ")+(-Math.round(b.dy))+" mm","c1r":T("خانة عند ","Bin at ")+"+"+Math.round(b.dy)+" mm","min":T("خانة عند ","Bin at ")+"+"+Math.round(b.dy/2)+" mm"}:{"c0":T("خانة القمة المركزية","Central maximum bin"),"c1l":T("قمة الرتبة الأولى يسارًا","First-order maximum, left"),"c1r":T("قمة الرتبة الأولى يمينًا","First-order maximum, right"),"min":T("خانة الحد الأدنى الأول","First minimum bin")})[k];
      ch.classList.toggle("on",b.binSel===k);
    });
    const tl=q("#phTgtL"),tr=q("#phTgtR");
    if(tl){tl.textContent=T("الهدف الأيسر: الرتبة ","Left target: order ")+(-b.N)+(b.recL!=null?T("، سُجّل "," , recorded ")+b.recL.toFixed(1)+" mm":"");tl.classList.toggle("on",b.target==="L");tl.classList.toggle("done",b.recL!=null);}
    if(tr){tr.textContent=T("الهدف الأيمن: الرتبة +","Right target: order +")+b.N+(b.recR!=null?T("، سُجّل "," , recorded ")+b.recR.toFixed(1)+" mm":"");tr.classList.toggle("on",b.target==="R");tr.classList.toggle("done",b.recR!=null);}
  };
  const paintAll=()=>{paintScene(true);paintHist();paintState();paintPhData(session);};
  session._ph2Paint=paintAll;
  const fitSource=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;phMirror(session);
    b.runState="idle";b.marker=0;
    if(session.sw)session.sw.reset();
    lastKey="";lastShown=-1;
    paintAll();
    const ss=phSample(b);
    hint.textContent=T("ركّبت مصدر الفوتونات ","You fitted photon source ")+sampleNames[ix]+T(" بفصل شقين "," with a slit separation of ")+ss.d.toFixed(2)+" mm"+T(" وبعد شاشة "," and a screen distance of ")+ss.D.toFixed(2)+" m"+T(": تشغيلاته المسجلة "," : its recorded runs are ")+ss.rows.length+T(" ومواضعه المسجلة محفوظة كما تركتها، وطوله الموجي ووضوحه مختلفان عن غيره. بيانات المصادر الأخرى محفوظة كما هي ولا تتداخل أبدًا."," and its recorded positions are preserved exactly as you left them, and its wavelength and visibility differ from the others. The data of the other sources are preserved exactly as they are and never mix.");
  };
  const flipBlocked=()=>{
    const s=phSample(b);
    s.blocked=!s.blocked;
    s.probs=phBinProbs(s);s.Vmodel=phVisModel(s);s.dots=phMakeDots(s,s.seed);
    s.rows.length=0;s.runs=0;s.recL=null;s.recR=null;
    phMirror(session);
    b.runState="idle";
    if(session.sw)session.sw.reset();
    lastKey="";lastShown=-1;
    paintAll();
    hint.textContent=b.blocked?T("حُجب الشق الثاني بمزلاج الحجب على لوحة الشقين: النمط الآن توزيع شق واحد في المشهد والمدرج معًا، وبدأ تراكم هذا المصدر من الصفر لأن أعداد النمطين لا تختلط في جدول واحد. شغّل تشغيلات جديدة لترى التوزيع العريض بلا أهداب.","The blocker slide on the slit plate now covers the second slit: the pattern is a single-slit distribution in the scene and in the histogram together, and the accumulation of this source restarted from zero because the counts of the two patterns never mix in one table. Run new runs to see the broad distribution with no fringes."):T("فُتح الشقان: عاد نمط التداخل، وبدأ تراكم هذا المصدر من الصفر لأن أعداد النمطين لا تختلط في جدول واحد.","Both slits are open again: the interference pattern is back, and the accumulation of this source restarted from zero because the counts of the two patterns never mix in one table.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#phTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#phTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  stage.querySelectorAll("[data-sample]").forEach(ch=>{ch.onclick=()=>fitSource(+ch.dataset.sample);});
  stage.querySelectorAll("[data-bin]").forEach(ch=>{ch.onclick=()=>{b.binSel=ch.dataset.bin;lastKey="";paintHist();paintState();};});
  q("#phTgtL").onclick=()=>{b.target="L";paintState();};
  q("#phTgtR").onclick=()=>{b.target="R";paintState();};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the animation loop's
     inner repaints never drop a drag or its pointer
     capture. Taps act at pointerdown themselves: the source
     body toggles the power, the slit plate flips the
     blocker slide, and each marker step pad tap moves the
     marker by exactly 0.5 mm at pointerdown. The marker
     drag carries its pointer id, ends at pointerup or
     pointercancel, and is never cancelled by a pointermove
     that reports no button held. The marker position is
     converted through the one PH_GEOM definition the scene
     itself is drawn from. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene(true);paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/360,r.height/276);
    const ox=(r.width-360*sc)/2,oy=(r.height-276*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  const setMarker=mm=>{b.marker=Math.max(-45,Math.min(45,Math.round(mm*2)/2));};
  const stepPad=(dir,sel)=>{
    b.sel=sel;
    setMarker(b.marker+dir*0.5);
    const sceneBox=q("#phScene");if(sceneBox)sceneBox.focus();
    paintAll();
    hint.textContent=T("خطوة علامة: موضع العلامة الواقف الآن ","Marker step: the standing marker position is now ")+b.marker.toFixed(1)+" mm"+T(" على مسطرة الشاشة. تابع بوسادتي الخطوة ±0.5 mm أو بأسهم لوحة المفاتيح حتى يقف خط العلامة على مركز قمة الهدف بالضبط."," on the screen ruler. Continue with the ±0.5 mm step pads or the keyboard arrows until the marker line stands exactly on the centre of the target peak.");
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
    if(inRect(p,PH_GEOM.padL)){stepPad(-1,"padL");return;}
    if(inRect(p,PH_GEOM.padR)){stepPad(1,"padR");return;}
    if(inRect(p,PH_GEOM.src)){
      b.sel="src";b.power=!b.power;lastKey="";
      hint.textContent=b.power
        ?T("تعمل المنصة: الشاشة والمدرج يعملان وزمن التجربة يجري على الساعة، ويمكنك التراكم والتسجيل.","The bench is on: the screen and the histogram work and experiment time runs on the watch, and you can accumulate and record.")
        :T("أُطفئت المنصة: الشاشة مظلمة وزمن التجربة متجمد على الساعة، والتسجيل مرفوض حتى تعيد تشغيلها بضغط جسم المصدر. تشغيلاتك المسجلة محفوظة كما هي.","The bench is off: the screen is dark and experiment time is frozen on the watch, and recording is refused until you switch it back on by tapping the source body. Your recorded runs are kept as they are.");
      paintAll();
      return;
    }
    if(inRect(p,PH_GEOM.slit)){b.sel="slit";flipBlocked();return;}
    const mx=PH_GEOM.cx+b.marker*PH_GEOM.pxMm;
    if(Math.abs(p.x-mx)<=11&&p.y>=54&&p.y<=218){
      /* Relative drag: the grab offset between the pointer
         and the marker line is preserved for the whole
         drag, so grabbing the marker off-centre never
         snaps it to the pointer, and the marker tracks the
         pointer's travel on the ruler exactly. */
      drag={role:"marker",pid:e.pointerId,off:p.x-mx};
      b.sel="marker";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      const sceneBox=q("#phScene");if(sceneBox)sceneBox.focus();
      e.preventDefault();
      paintSoon();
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
    if(drag.role==="marker")setMarker((p.x-drag.off-PH_GEOM.cx)/PH_GEOM.pxMm);
    paintSoon();
  });
  const endDrag=e=>{
    if(!drag)return;
    /* The release point is the last segment of the drag:
       apply it, so a drag whose final travel arrives with
       the pointerup itself is never silently dropped. */
    if(e&&e.type==="pointerup"&&drag.role==="marker"&&e.pointerId===drag.pid){
      const p=svgPt(e);setMarker((p.x-drag.off-PH_GEOM.cx)/PH_GEOM.pxMm);
    }
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#phScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    b.sel="marker";
    setMarker(b.marker+(up?0.5:-0.5));
    paintAll();
  });
  q("#phRecPos").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها بضغط جسم المصدر في المشهد أولًا، فمن غير طاقة الشاشة مظلمة ولا نمط يُقاس عليه.","The power is off: switch it on by tapping the body of the source in the scene first; with no power the screen is dark and there is no pattern to measure.");return;}
    if(b.blocked){hint.textContent=T("الشق الثاني محجوب بمزلاج الحجب: النمط الحالي توزيع شق واحد بلا قمم تداخل تُقاس مواضعها. افتح الشقين بضغط لوحة الشقين في المشهد وسجّل المواضع من نمط التداخل.","The second slit is blocked by the blocker slide: the present pattern is a single-slit distribution with no interference peaks whose positions can be measured. Open both slits by tapping the slit plate in the scene and record the positions from the interference pattern.");return;}
    if(b.runs<4){hint.textContent=T("المواضع تُقرأ من النمط المتراكم نفسه: أكمل أربعة تشغيلات مسجلة على الأقل أولًا حتى تقف قمم الرتبتين واضحة في التراكم.","Positions are read from the accumulated pattern itself: complete at least four recorded runs first, until the peaks of the two orders stand clearly in the accumulation.");return;}
    const s=phSample(b);
    if(b.target==="L"){
      if(!(b.marker<0)){hint.textContent=T("الهدف الأيسر يقع يسار القمة المركزية: اسحب العلامة بيدك إلى اليسار من الصفر.","The left target sits to the left of the central maximum: drag the marker by hand to the left of zero.");return;}
      s.recL=b.marker;b.recL=b.marker;
    }else{
      if(!(b.marker>0)){hint.textContent=T("الهدف الأيمن يقع يمين القمة المركزية: اسحب العلامة بيدك إلى اليمين من الصفر.","The right target sits to the right of the central maximum: drag the marker by hand to the right of zero.");return;}
      s.recR=b.marker;b.recR=b.marker;
    }
    paintAll();
    hint.textContent=T("سُجّل الموضع، وهو موضع العلامة الواقف نفسه على المسطرة. اختر الهدف الآخر واسحب العلامة إلى مركز قمته وسجّله.","Position recorded, and it is the standing marker position itself on the ruler. Choose the other target, drag the marker to the centre of its peak, and record it.");
  };
  q("#phRecRun").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها بضغط جسم المصدر في المشهد أولًا، فمن غير طاقة الشاشة مظلمة وزمن التجربة متجمد ولا تسجيل.","The power is off: switch it on by tapping the body of the source in the scene first; with no power the screen is dark, experiment time is frozen and recording is disabled.");return;}
    if(!session.sw)return;
    if(b.runs>=LAB_PH.MAXRUN){hint.textContent=T("اكتملت التشغيلات الستة كلها لهذا المصدر: انظر الرسم والاستخراج أسفل مساحة العمل.","All six runs of this source are complete: see the graph and extraction below the workspace.");return;}
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية التشغيل، ثم سجّل.","Stop the stopwatch first at the end of the run, then record.");return;}
    if(b.runState==="idle"||swT()<=0){hint.textContent=T("لا تشغيل جاهزًا للتسجيل: شغّل ساعة الإيقاف لبدء تشغيل تراكم كامل من 12 ثانية من زمن التجربة.","No run is ready to record: start the stopwatch to begin a full accumulation run of 12 seconds of experiment time.");return;}
    if(swT()<LAB_PH.RUNLEN){hint.textContent=T("التشغيل لم يكتمل: أكمله حتى 12 ثانية كاملة من زمن التجربة على الساعة ثم أوقفها وسجّل، فكل تشغيل يضيف الدفعة المعلنة نفسها.","The run is not complete: complete it to the full 12 seconds of experiment time on the watch, then stop it and record, because every run adds the same stated batch.");return;}
    const s=phSample(b);
    const total=(s.runs+1)*LAB_PH.BATCH;
    const c=phCountsAt(b,total);
    const hist=[];for(let i=0;i<b.probs.length;i++)hist.push(Math.round(total*b.probs[i]));
    session.rows.push({run:s.runs+1,total:total,c0:c.c0,c1l:c.c1l,c1r:c.c1r,cmin:c.cmin,hist:hist});
    s.runs++;b.runs=s.runs;b.runState="idle";
    session.sw.reset();lastShown=-1;lastKey="";
    paintAll();
    hint.textContent=T("سُجّل التشغيل في جدول هذا المصدر بأعداد خاناته. ابدأ التشغيل التالي بساعة الإيقاف واترك النقاط تتراكم أكثر.","Run recorded in the table of this source with its bin counts. Start the next run with the stopwatch and let the dots accumulate further.");
  };
  paintAll();
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw){
      if(!b.power&&session.sw.isRunning()&&typeof session.sw.stop==="function")session.sw.stop();
      if(b.power&&session.sw.isRunning()&&b.runState==="idle"&&b.runs<LAB_PH.MAXRUN)b.runState="running";
      if(session.sw.isRunning()&&b.runs<LAB_PH.MAXRUN&&swT()>=LAB_PH.RUNLEN)session.sw.stop();
      session.sw.update();
    }
    paintScene(false);paintHist();
    const st=q("#phStat");
    if(st)st.textContent=T("تشغيلات مسجلة: "+AR(b.runs)+" من "+AR(LAB_PH.MAXRUN)+" · فوتونات متراكمة: "+AR(accPhotons()),"Recorded runs: "+b.runs+" of "+LAB_PH.MAXRUN+" · accumulated photons: "+accPhotons());
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}

function paintPhData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#phTblPanel"),pD=stage.querySelector("#phData");
  if(!pT||!pD)return;
  const b=session.bench,rows=session.rows;
  if(!Array.isArray(b.samples))return;
  const sampleNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول مصدر الفوتونات ","Table of photon source ")}<b>Source ${sampleNames[b.ix||0]}</b>${T(" بفصل شقين معلن "," with a stated slit separation of ")}<b dir="ltr">d = ${b.d.toFixed(2)} mm</b>${T(" وبعد شاشة معلن "," and a stated screen distance of ")}<b dir="ltr">L = ${b.D.toFixed(2)} m</b>${T(". كل صف هو تشغيل تراكم كامل من 12 ثانية من زمن التجربة أضاف 300 فوتون، وأعداد خاناته هي التي عرضها مدرج الكاشف لحظتها."," . Every row is one full accumulation run of 12 seconds of experiment time that added 300 photons, and its bin counts are the ones the detector histogram displayed at that moment.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا تشغيلات بعد لهذا المصدر: شغّل الطاقة بضغط جسم المصدر، وشغّل ساعة الإيقاف لتشغيل كامل من 12 ثانية من زمن التجربة، ثم أوقفها وسجّل التشغيل.","No runs yet for this source: switch the power on by tapping the source body, run the stopwatch for a full run of 12 seconds of experiment time, then stop it and record the run.")}</p>`;
  }else{
    const body=rows.map(r=>`<tr><td dir="ltr">${r.run}</td><td dir="ltr">${r.total}</td><td dir="ltr">${r.c0}</td><td dir="ltr">${r.c1l}</td><td dir="ltr">${r.c1r}</td><td dir="ltr">${r.cmin}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("رقم التشغيل","Run number")}</th><th>${T("إجمالي الفوتونات حتى الآن","Total photons so far")}</th><th>${T("خانة القمة المركزية","Central maximum bin")}</th><th>${T("قمة الرتبة الأولى يسارًا","First-order maximum, left")}</th><th>${T("قمة الرتبة الأولى يمينًا","First-order maximum, right")}</th><th>${T("خانة الحد الأدنى الأول","First minimum bin")}</th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.innerHTML=th;
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Source ${sampleNames[b.ix||0]}${T(" : أعداد خانات التشغيل الأخير مقابل موضع الخانة، والوضوح من الأعداد، والطول الموجي من امتداد القمتين"," : bin counts of the final run against bin position, the visibility from the counts, and the wavelength from the span of the two peaks")}</h3>`;
  if(rows.length<4||b.recL==null||b.recR==null){
    const miss=[];
    if(rows.length<4)miss.push(T("تشغيلات مسجلة: "+AR(rows.length)+" من "+AR(4),"recorded runs: "+rows.length+" of 4"));
    if(b.recL==null)miss.push(T("موضع قمة الرتبة "+AR(-b.N)+" على مسطرة الشاشة","the peak position of order "+(-b.N)+" on the screen ruler"));
    if(b.recR==null)miss.push(T("موضع قمة الرتبة +"+AR(b.N)+" على مسطرة الشاشة","the peak position of order +"+b.N+" on the screen ruler"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل بيانات هذا المصدر. الناقص الآن: ","The graph and extraction unlock when the data of this source is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;
    return;
  }
  const last=rows[rows.length-1];
  const vHat=(last.c0-last.cmin)/(last.c0+last.cmin);
  const vDiff=Math.abs(vHat-b.Vmodel)/b.Vmodel*100;
  const span=b.recR-b.recL,dyHat=span/(2*b.N);
  const lamHat=dyHat*b.d/b.D*1000;
  const errL=Math.abs(lamHat-b.lam)/b.lam*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(vDiff+errL)/2)));
  const pts=[];
  for(let i=0;i<b.probs.length;i++)pts.push({x:i-LAB_PH.STRIP,y:(last.hist&&last.hist[i]!=null)?last.hist[i]:Math.round(last.total*b.probs[i])});
  let html=labPlot12(pts,{prefix:"phG",aria:T("رسم أعداد خانات تشغيلك الأخير المسجلة مقابل موضع الخانة على شريط الكاشف","Graph of the recorded bin counts of your final run against bin position on the detector strip"),xTitle:T("موضع الخانة (mm)","Bin position (mm)"),yTitle:T("العدد في الخانة","Count in bin"),zeroY:true,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  html+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة حساب الوضوح: (عدد خانة القمة المركزية − عدد خانة الحد الأدنى الأول) ÷ مجموعهما، بأعداد تشغيلك الأخير المسجلة نفسها","Visibility computation step: (count of the central maximum bin − count of the first minimum bin) ÷ their sum, with the recorded counts of your final run themselves")}</span><b dir="ltr">(${last.c0} − ${last.cmin}) ÷ (${last.c0} + ${last.cmin}) = ${vHat.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("وضوح أهدابك من أعداد التشغيل الأخير: (المركزية ناقص الدنيا) على (المركزية زائد الدنيا)","Your fringe visibility from the final run counts: (central minus minimum) over (central plus minimum)")}</span><b dir="ltr">${vHat.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("وضوح النموذج عند الخانات نفسها","Model visibility at the same bins")}</span><b dir="ltr">${b.Vmodel.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق في الوضوح","Percentage difference of the visibility")}</span><b dir="ltr">${vDiff.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب الامتداد: موضع قمة الرتبة اليمنى − موضع قمة الرتبة اليسرى، بقراءتيك على مسطرة الشاشة","Span computation step: position of the right order peak − position of the left order peak, with your two screen-ruler readings")}</span><b dir="ltr">${b.recR.toFixed(1)} − (${b.recL.toFixed(1)}) = ${span.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("الامتداد المقاس عبر قمتي الرتبتين","Measured span across the two order peaks")}</span><b dir="ltr">${span.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب تباعد الأهداب: الامتداد ÷ عدد التباعدات بين الرتبتين","Fringe spacing computation step: the span ÷ the number of spacings between the two orders")}</span><b dir="ltr">${span.toFixed(1)} ÷ ${2*b.N} = ${dyHat.toFixed(3)} mm</b></div>
     <div class="lab-xrow"><span>${T("تباعد أهدابك (الامتداد ÷ عدد التباعدات)","Your fringe spacing (span / number of spacings)")}</span><b dir="ltr">${dyHat.toFixed(3)} mm</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب الطول الموجي: تباعد الأهداب × فصل الشقين ÷ بعد الشاشة، بأرقامك والمعلن على المنصة","Wavelength computation step: fringe spacing × slit separation ÷ screen distance, with your numbers and the values stated on the bench")}</span><b dir="ltr">${dyHat.toFixed(3)} × ${b.d.toFixed(2)} ÷ ${b.D.toFixed(2)} × 1000 = ${lamHat.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("طولك الموجي من λ = Δy · d / L","Your wavelength from λ = Δy · d / L")}</span><b dir="ltr">${lamHat.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("الطول الموجي المقبول للمصدر","Accepted wavelength of the source")}</span><b dir="ltr">${b.lam} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ الطول الموجي","Percentage error of the wavelength")}</span><b dir="ltr">${errL.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="phFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const dn2=ss.rows.length>=4&&ss.recL!=null&&ss.recR!=null;
    return "Source "+sampleNames[i2]+": "+(dn2?T("مكتمل","complete"):T("تشغيلات ","runs ")+ss.rows.length+"/4");
  }).join(T(" · "," · "));
  html+=`<p class="small" style="margin:10px 0 0">${T("تقدّم المصادر: ","Sources progress: ")}${sumLine}</p>`;
  pD.innerHTML=out+html;
  const fb=pD.querySelector("#phFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "بنيت نمط تداخل من فوتونات مفردة بنفسك على مصدر الفوتونات "+sampleNames[b.ix||0]+": شغّلت "+AR(b.runs)+" تشغيلات تراكم حتى بلغ مجموع الفوتونات "+AR(last.total)+" فوتونًا، يهبط كل منها نقطة واحدة على الشاشة، فتراكمت النقاط حتى رسمت الأهداب. ومن أعداد خانات تشغيلك الأخير جاء وضوح أهدابك "+AR(vHat.toFixed(3))+" مقابل وضوح النموذج "+AR(b.Vmodel.toFixed(3))+"، بنسبة فرق "+AR(vDiff.toFixed(1))+"٪. وقست موضعي قمتي الرتبة "+AR(-b.N)+" والرتبة +"+AR(b.N)+" بسحب علامة القياس بيدك على مسطرة الشاشة فجاء الامتداد "+AR(span.toFixed(1))+" مليمتر عبر "+AR(2*b.N)+" تباعدًا، وطولك الموجي "+AR(lamHat.toFixed(0))+" نانومتر مقابل المقبول "+AR(b.lam)+" نانومتر، بنسبة خطأ "+AR(errL.toFixed(1))+"٪. الدرس: لا فوتون واحد رسم النمط، فكل فوتون هبط نقطة واحدة عشوائية الموضع على ما يبدو، والنمط وُلد من التراكم وحده، كأن كل فوتون تداخل مع نفسه عبر الشقين معًا.",
      "You built an interference pattern out of single photons yourself on photon source "+sampleNames[b.ix||0]+": you ran "+b.runs+" accumulation runs until the photons totalled "+last.total+", each one landing as a single dot on the screen, and the dots accumulated until they drew the fringes. From the bin counts of your final run your fringe visibility came out as "+vHat.toFixed(3)+" against the model visibility of "+b.Vmodel.toFixed(3)+", a percentage difference of "+vDiff.toFixed(1)+"%. And you measured the positions of the peaks of order "+(-b.N)+" and +"+b.N+" by dragging the measuring marker by hand on the screen ruler, giving a span of "+span.toFixed(1)+" mm across "+(2*b.N)+" spacings, and your wavelength as "+lamHat.toFixed(0)+" nm against the accepted "+b.lam+" nm, a percentage error of "+errL.toFixed(1)+"%. The lesson: no single photon drew the pattern, because each photon landed as one seemingly random dot, and the pattern was born of the accumulation alone, as if each photon had interfered with itself through both slits together.");
    completeExp(session.exp,score,explain);
    if(session._ph2Paint)session._ph2Paint();
  };
}


/* ---------- Exp 53 read-only views for the Lab System V2 shell,
   guidance and tests. They only read the bench state; the shipped
   extraction above is unchanged and is what extract mirrors on the
   recorded rows and peak positions of the source in use, with the
   shipped formulas and the shipped score. calc states only what
   the bench shows openly and what the learner's own work shows:
   the source letter with its stated slit separation, screen
   distance and stated peak order, the power and blocker states,
   the standing marker position and chosen target, each source's
   recorded run count and peak positions, and the learner's own
   visibility and wavelength once the extraction of the source in
   use is complete. It never states any hidden or accepted
   wavelength or visibility. */
function phExtractBench(b){
  if(!b||!Array.isArray(b.samples))return {ok:false,done:0};
  const names=["A","B","C"];
  const s=phSample(b),rows=s.rows;
  if(rows.length<4||s.recL==null||s.recR==null)
    return {ok:false,done:rows.length,ix:b.ix||0,sampleName:names[b.ix||0]};
  const last=rows[rows.length-1];
  const vHat=(last.c0-last.cmin)/(last.c0+last.cmin);
  const vDiff=Math.abs(vHat-s.Vmodel)/s.Vmodel*100;
  const span=s.recR-s.recL,dyHat=span/(2*s.N);
  const lamHat=dyHat*s.d/s.D*1000;
  const errL=Math.abs(lamHat-s.lam)/s.lam*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(vDiff+errL)/2)));
  return {ok:true,done:rows.length,ix:b.ix||0,sampleName:names[b.ix||0],
    runs:s.runs,total:last.total,c0:last.c0,cmin:last.cmin,
    vHat:vHat,vDiff:vDiff,span:span,dyHat:dyHat,lamHat:lamHat,errL:errL,score:score};
}
function phCalcOf(b){
  const names=["A","B","C"];
  const ex=phExtractBench(b);
  const s=phSample(b);
  const perSample=b.samples.map((ss,i2)=>({
    name:names[i2],d:ss.d,D:ss.D,N:ss.N,runs:ss.rows.length,
    recL:ss.recL,recR:ss.recR,blocked:!!ss.blocked,
    complete:ss.rows.length>=4&&ss.recL!=null&&ss.recR!=null,
    current:i2===(b.ix||0)}));
  return {ix:b.ix||0,sampleName:names[b.ix||0],
    power:!!b.power,blocked:!!b.blocked,d:s.d,D:s.D,N:s.N,
    runs:s.rows.length,maxRuns:LAB_PH.MAXRUN,
    recL:s.recL,recR:s.recR,marker:b.marker,target:b.target,binSel:b.binSel,
    done:ex.done,ok:ex.ok,
    vHat:ex.ok?ex.vHat:null,lamHat:ex.ok?ex.lamHat:null,
    doneSamples:perSample.filter(x=>x.complete).length,
    perSample:perSample};
}
/* The shipped record gates, pure: each mirrors, in the shipped
   order, what a press of its record button does at the bench's
   current state, and returns the name of the gate that would
   refuse it (or null when the press lands). They compute with
   the bench state only and name gates only; in particular they
   never report how far the marker stands from a peak. */
function phGateKeyRun(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(b.runs>=LAB_PH.MAXRUN)return "maxRuns";
  if(!session.sw)return null;
  if(session.sw.isRunning())return "watchRunning";
  const t=session.sw.value();
  if(b.runState==="idle"||t<=0)return "noRun";
  if(t<LAB_PH.RUNLEN)return "runIncomplete";
  return null;
}
function phGateKeyPos(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(b.blocked)return "blocked";
  if(b.runs<4)return "runsFirst";
  if(b.target==="L"&&!(b.marker<0))return "leftSide";
  if(b.target!=="L"&&!(b.marker>0))return "rightSide";
  return null;
}

/* ---------- Exp 53 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[53]=buildPhBench;
window.ORB_LAB_53={meta:{id:53,engine:"1.0"},
  mount:function(session){return buildPhBench(session);},
  paintData:function(session){return paintPhData(session);},
  extract:phExtractBench,calc:phCalcOf,gateKey:phGateKeyRun,gateKeyPos:phGateKeyPos};
