
"use strict";
/* ---------- Exp 64 constants and the Kundt physics ---------- */
const LAB_KUNDT={
  TEMPS:[18,20,22,24,26,28,30],   /* bench temperatures the thermometer can show, C */
  FMIN:500,FMAX:2000,FSTEP:5,     /* generator dial range and step, Hz */
  LMIN:300,LMAX:1000,             /* reflector piston travel on the ruler, mm */
  W:8,                            /* air column resonance half-width, mm of piston travel */
  MINSPAN:250,                    /* shortest recordable cursor span, mm */
  CURTOL:2,                       /* a cursor counts as on a heap within this, mm */
  TAU:6000,                       /* rod ring decay time constant, ms */
  SND:0.15,                       /* envelope level at which the rod counts as sounding */
  /* four rod metals: accepted longitudinal speed (m/s) and the
     rod length of the session (mm), stamped on the rod */
  METALS:[
    {v:5000,Lrod:1000,ar:"الفولاذ",en:"steel"},
    {v:5100,Lrod:1100,ar:"الألومنيوم",en:"aluminium"},
    {v:3900,Lrod:950,ar:"النحاس",en:"copper"},
    {v:3500,Lrod:900,ar:"النحاس الأصفر",en:"brass"}
  ]
};
function kuVair(T){return 331.3+0.606*T;}
function kuMetal(b){return LAB_KUNDT.METALS[b.mi];}
/* The rod's longitudinal resonance: its length is half its
   longitudinal wavelength, f = v_metal / (2 L_rod). */
function kuRodF(b){const m=kuMetal(b);return m.v*1000/(2*m.Lrod);}
function kuFreq(b){return b.mode==="rod"?kuRodF(b):b.freq;}
/* Half the wavelength in air, in mm, at the driving frequency
   of the current mode and the session's true air speed. */
function kuHalf(b){return kuVair(b.tempC)*1000/(2*kuFreq(b));}
/* The air column resonance response at piston position L: a
   Lorentzian around each resonance length n * lambda/2. */
function kuResp(b,L){
  const h=kuHalf(b);let r=0;const n0=Math.round(L/h);
  for(let n=Math.max(1,n0-1);n<=n0+1;n++){
    const d=(L-n*h)/LAB_KUNDT.W,v=1/(1+d*d);if(v>r)r=v;
  }
  return r;
}
/* The recordable resonance: the present piston position is a
   local maximum of the response on the 1 mm ruler grid, the
   recordable-null discipline of experiments 61 to 63. */
function kuAtPeak(b){
  const r=kuResp(b,b.L);
  return r>=kuResp(b,Math.max(LAB_KUNDT.LMIN,b.L-1))&&r>=kuResp(b,Math.min(LAB_KUNDT.LMAX,b.L+1));
}
/* Heap positions in mm from the speaker face, ascending: the
   displacement nodes of the standing wave, anchored at the
   reflector piston face (a node) and spaced lambda/2. */
function kuHeaps(b){
  const h=kuHalf(b),xs=[];
  for(let k=0;;k++){const x=b.L-k*h;if(x<-1e-9)break;xs.push(x);}
  return xs.reverse();
}
/* The heap nearest to a cursor position, with its distance. */
function kuHeapAt(b,pos){
  const xs=kuHeaps(b);let bi=0,bd=1e9;
  xs.forEach((x,i)=>{const d=Math.abs(x-pos);if(d<bd){bd=d;bi=i;}});
  return {i:bi,x:xs[bi],d:bd};
}
/* Excitation envelope: stage 1 is the generator power itself;
   stage 2 is the struck rod's decaying ring, as in exp 63. */
function kuEnv(b){
  if(b.mode!=="rod")return b.power?1:0;
  if(!b.struckAt)return 0;
  const e=Math.exp(-(Date.now()-b.struckAt)/LAB_KUNDT.TAU);
  return e<0.01?0:e;
}
function kuSounding(b){return b.mode==="rod"?kuEnv(b)>=LAB_KUNDT.SND:b.power;}
/* Best-effort tones: a short blip when the generator is
   switched on, and the rod's ring when it is stroked. The
   bench is fully usable without audio. */
let KUNDT_AC=null;
function kuBeep(freq,secs,vol){
  try{
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    if(!KUNDT_AC)KUNDT_AC=new AC();
    if(KUNDT_AC.state==="suspended")KUNDT_AC.resume();
    const o=KUNDT_AC.createOscillator(),g=KUNDT_AC.createGain(),t=KUNDT_AC.currentTime;
    o.type="sine";o.frequency.value=freq;
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(vol||0.12,t+0.02);
    g.gain.exponentialRampToValueAtTime(0.0001,t+secs);
    o.connect(g);g.connect(KUNDT_AC.destination);
    o.start(t);o.stop(t+secs+0.05);
  }catch(e){}
}
function kuSceneSVG(b){
  const X0=54,PX=0.28;
  const X=mm=>X0+mm*PX;
  const mode=b.mode,m=kuMetal(b);
  const exc=mode==="rod"?kuEnv(b):(b.power?1:0);
  const strength=kuResp(b,b.L)*exc;
  const amp=b.amp;
  const h=kuHalf(b);
  /* standing wave inside the tube: nodes at the heaps */
  let wave="",envp="";
  if(amp>0.02&&b.L>0){
    const N=44;let pts=[],ptp=[],ptm=[];
    for(let i=0;i<=N;i++){
      const mm=b.L*i/N,x=X(mm),s=Math.sin(Math.PI*(b.L-mm)/h);
      pts.push(x.toFixed(1)+","+(96-amp*13*s*Math.sin(b.phase)).toFixed(1));
      ptp.push(x.toFixed(1)+","+(96-amp*13*s).toFixed(1));
      ptm.push(x.toFixed(1)+","+(96+amp*13*s).toFixed(1));
    }
    envp=`<polyline points="${ptp.join(" ")}" fill="none" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.7"/><polyline points="${ptm.join(" ")}" fill="none" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.7"/>`;
    wave=`<polyline points="${pts.join(" ")}" fill="none" stroke="#38bdf8" stroke-width="2"/>`;
  }else{
    wave=`<line x1="${X(0)}" y1="96" x2="${X(b.L)}" y2="96" stroke="#38bdf8" stroke-width="1.6" opacity="0.55"/>`;
  }
  /* dust: a sprinkled baseline plus heaps at the nodes, their
     height following the live pattern strength */
  let dust="";
  if(b.dust){
    let dots="";
    for(let mm=8;mm<b.L;mm+=17)dots+=`<circle cx="${X(mm).toFixed(1)}" cy="110.5" r="1.2" fill="#d9b45c" opacity="0.5"/>`;
    let heaps="";
    kuHeaps(b).forEach(x=>{
      const hh=2.5+6.5*strength;
      heaps+=`<path d="M ${(X(x)-6).toFixed(1)} 111.5 Q ${X(x).toFixed(1)} ${(111.5-hh).toFixed(1)} ${(X(x)+6).toFixed(1)} 111.5 Z" fill="#e3c565" stroke="var(--ink)" stroke-width="0.5" opacity="${(0.4+0.6*Math.max(strength,0.2)).toFixed(2)}"/>`;
    });
    dust=dots+heaps;
  }
  /* ruler: zero at the speaker face, numbered every 10 cm */
  let ruler="";
  for(let mm=0;mm<=1000;mm+=25){
    const x=X(mm),big=mm%100===0,mid=mm%50===0;
    ruler+=`<line x1="${x.toFixed(1)}" y1="126" x2="${x.toFixed(1)}" y2="${big?136:mid?132:129}" class="ins-tick"/>`;
    if(big)ruler+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="147" text-anchor="middle">${mm/10}</text>`;
  }
  /* the two measuring cursors, draggable in the scene */
  const cursor=(id,pos,color,letter)=>`<g id="${id}" style="cursor:ew-resize">
    <rect x="${(X(pos)-8).toFixed(1)}" y="46" width="16" height="106" fill="#ffffff" opacity="0"/>
    <line x1="${X(pos).toFixed(1)}" y1="58" x2="${X(pos).toFixed(1)}" y2="150" stroke="${color}" stroke-width="1.8"/>
    <polygon points="${(X(pos)-6).toFixed(1)},58 ${X(pos)+6},58 ${X(pos).toFixed(1)},66" fill="${color}" stroke="var(--ink)" stroke-width="0.7"/>
    <text x="${X(pos).toFixed(1)}" y="50" text-anchor="middle" style="font-size:10px;font-weight:800" fill="${color}">${letter}</text>
  </g>`;
  /* thermometer: mercury column set by the session temperature */
  const tY=50-(b.tempC/50)*38;
  let thScale="";
  for(let tv=0;tv<=40;tv+=10){
    const y=50-(tv/50)*38;
    thScale+=`<line x1="324" y1="${y.toFixed(1)}" x2="328" y2="${y.toFixed(1)}" class="ins-tick"/><text class="ins-num-sm" x="322" y="${(y+3).toFixed(1)}" text-anchor="end">${tv}</text>`;
  }
  const thermo=`<g>
    <rect x="330" y="8" width="6" height="44" rx="3" fill="var(--surface2)" stroke="var(--muted)" stroke-width="0.9"/>
    <rect x="331.5" y="${tY.toFixed(1)}" width="3" height="${(56-tY).toFixed(1)}" fill="#dc2626"/>
    <circle cx="333" cy="56" r="6.5" fill="#dc2626" stroke="var(--muted)" stroke-width="0.9"/>
    ${thScale}
    <text class="ins-num-sm" x="333" y="76" text-anchor="middle" dir="ltr">${b.tempC} °C</text>
    <text class="ins-num-sm" x="333" y="88" text-anchor="middle">${T("الترمومتر","thermometer")}</text>
  </g>`;
  /* the driving end: loudspeaker (air) or the rod and its disc (rod) */
  let head="";
  if(mode==="air"){
    head=`<g opacity="${b.power?1:0.55}">
      <rect x="12" y="78" width="16" height="36" rx="3" class="ins-metal"/>
      <polygon points="28,84 50,74 50,118 28,108" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.2"/>
      <circle cx="47" cy="96" r="4" class="ins-hub"/>
      ${b.power?`<path d="M 20 66 A 34 34 0 0 1 44 66" fill="none" stroke="var(--amber)" stroke-width="1.6" opacity="0.8"/><path d="M 14 60 A 44 44 0 0 1 50 60" fill="none" stroke="var(--amber)" stroke-width="1.4" opacity="0.5"/>`:""}
      <text class="ins-num-sm" x="31" y="130" text-anchor="middle">${T("مكبر الصوت","loudspeaker")}</text>
    </g>`;
  }else{
    const ring=exc>=LAB_KUNDT.SND;
    head=`<g id="kuRod" style="cursor:pointer">
      <rect x="0" y="40" width="120" height="30" fill="#ffffff" opacity="0"/>
      ${ring?`<line x1="4" y1="91" x2="58" y2="91" stroke="var(--amber)" stroke-width="1.2" opacity="0.55"/><line x1="4" y1="101" x2="58" y2="101" stroke="var(--amber)" stroke-width="1.2" opacity="0.55"/>`:""}
      <line x1="4" y1="96" x2="58" y2="96" stroke="var(--ink)" stroke-width="3.4"/>
      <rect x="26" y="88" width="10" height="16" rx="2" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>
      <rect x="52" y="80" width="7" height="32" rx="2" fill="#b45309"/>
      <rect x="59" y="82" width="4" height="28" fill="var(--ink)"/>
      <text class="ins-num-sm" x="31" y="130" text-anchor="middle">${T("القضيب المعدني","metal rod")}</text>
      <text class="ins-num-sm" x="31" y="52" text-anchor="middle">${LANG==="en"?m.en:m.ar}</text>
      <text class="ins-num-sm" x="31" y="63" text-anchor="middle" dir="ltr">L = ${(m.Lrod/1000).toFixed(2)} m</text>
    </g>`;
  }
  /* the dust tray: the sprinkle touch, present until sprinkled */
  const tray=b.dust?"":`<g id="kuTray" style="cursor:pointer">
    <rect x="8" y="146" width="46" height="18" fill="#ffffff" opacity="0"/>
    <path d="M 12 158 L 20 150 L 28 158 L 36 150 L 44 158 Z" fill="#e3c565" stroke="var(--ink)" stroke-width="0.8"/>
    <text class="ins-num-sm" x="28" y="146" text-anchor="middle">${T("رشّ الغبار","sprinkle dust")}</text>
  </g>`;
  /* the instrument panel: generator (air) or rod state (rod) */
  let panel="";
  if(mode==="air"){
    panel=`<rect x="66" y="164" width="228" height="50" rx="9" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.1"/>
    <rect x="76" y="174" width="104" height="24" rx="4" fill="#0f1b24"/>
    <text x="128" y="191" text-anchor="middle" dir="ltr" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;font-weight:700" fill="${b.power?"#7dd3fc":"#33503f"}">${b.power?b.freq+" Hz":"OFF"}</text>
    <circle cx="198" cy="186" r="5.5" fill="${b.power?"#22c55e":"#475569"}"/>
    <circle cx="228" cy="186" r="12" fill="none" stroke="var(--muted)" stroke-width="1.4"/>
    <line x1="228" y1="186" x2="${(228+9*Math.cos(-2.4+b.freq/2000*4.2)).toFixed(1)}" y2="${(186+9*Math.sin(-2.4+b.freq/2000*4.2)).toFixed(1)}" stroke="var(--ink)" stroke-width="1.8"/>
    <text class="ins-num-sm" x="270" y="190" text-anchor="middle">${T("المولّد","generator")}</text>`;
  }else{
    panel=`<rect x="66" y="164" width="228" height="50" rx="9" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.1"/>
    <text class="ins-num-sm" x="180" y="184" text-anchor="middle">${T("قضيب ","Rod: ")}${LANG==="en"?m.en:m.ar}${T(" · طوله "," · length ")}<tspan dir="ltr">${(m.Lrod/1000).toFixed(2)} m</tspan></text>
    <text class="ins-num-sm" x="180" y="202" text-anchor="middle">${exc>=LAB_KUNDT.SND?T("القضيب يرنّ ويقود عمود الهواء (بقي من رنينه ","The rod is ringing and driving the air column (")+Math.round(exc*100)+T("٪)","% of its ring left)"):T("القضيب ساكن: افركه طوليًا ليرنّ","The rod is silent: stroke it longitudinally to ring it")}</text>`;
  }
  return `<svg viewBox="0 0 360 252" role="img" aria-label="${T("منصة أنبوبة كوندت: أنبوبة زجاجية أفقية يقودها مكبر صوت من مولّد إشارات أو قضيب معدني مرنّ، ومكبس عاكس متحرك داخلها، وغبار ليكوبوديوم يتجمع في أكوام عند عقد الموجة الواقفة، ومسطرة مدرجة بالسنتيمتر تحت الأنبوبة ومؤشرا قياس A وB ينزلقان عليها، وترمومتر يعرض حرارة المنصة","The Kundt's tube bench: a horizontal glass tube driven by a loudspeaker from a signal generator or by a ringing metal rod, a movable reflector piston inside it, lycopodium dust gathering in heaps at the nodes of the standing wave, a ruler graduated in centimetres under the tube with two measuring cursors A and B sliding on it, and a thermometer showing the bench temperature")}">
   <defs>
     <linearGradient id="kuGlass" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.35"/>
       <stop offset="50%" stop-color="#e0f2fe" stop-opacity="0.10"/>
       <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.25"/>
     </linearGradient>
   </defs>
   ${thermo}
   ${head}
   <rect x="50" y="76" width="300" height="40" rx="9" fill="url(#kuGlass)" stroke="var(--muted)" stroke-width="1.2"/>
   ${envp}${wave}
   ${dust}
   <rect x="${X(b.L).toFixed(1)}" y="79" width="7" height="34" rx="2" class="ins-metal"/>
   <line x1="${(X(b.L)+7).toFixed(1)}" y1="96" x2="350" y2="96" stroke="var(--muted)" stroke-width="2"/>
   <circle cx="350" cy="96" r="3.4" class="ins-hub"/>
   <text class="ins-num-sm" x="${Math.min(356,X(b.L)+10).toFixed(1)}" y="161" text-anchor="end">${T("المكبس العاكس","reflector piston")}</text>
   ${ruler}
   ${cursor("kuCurA",b.curA,"#f59e0b","A")}
   ${cursor("kuCurB",b.curB,"#38bdf8","B")}
   ${tray}
   ${panel}
   <rect class="b13-bench" x="0" y="224" width="360" height="7"/>
   <rect class="b13-benchfront" x="0" y="231" width="360" height="9"/>
   <text class="ins-lc" x="180" y="248" text-anchor="middle">${T("المسطرة مدرجة بالسنتيمتر وأصغر قراءة فيها 1 مم عند موضعي المؤشرين، وتباعد الأكوام المتجاورة نصف الطول الموجي","The ruler is graduated in centimetres with a least count of 1 mm at the two cursor positions; neighbouring heaps are spaced half a wavelength")}</text>
  </svg>`;
}

