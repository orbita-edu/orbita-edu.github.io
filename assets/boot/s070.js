
"use strict";
/* ---------- Exp 63 constants and the resonance physics ---------- */
const LAB_SONO={
  G:9.81,                 /* tension per kilogram of hanging mass */
  GAMMA:1.5,              /* resonance half-width in Hz */
  LMIN:150,LMAX:950,      /* movable bridge range on the ruler, mm */
  TAU:4000,               /* fork decay time constant, ms */
  SND:0.15,               /* envelope level at which the fork counts as sounding */
  FORKS:[256,288,320,384,440,512],
  LOADS:[2,3,4,5],
  /* three calibrated steel wires; mu from the steel density
     7850 kg/m^3 and the stated diameter, exactly as audited */
  WIRES:[0.22,0.24,0.26].map(dmm=>{const d=dmm/1000;return{d:dmm,mu:7850*Math.PI*(d/2)*(d/2)};})
};
function sonoMu(b){return LAB_SONO.WIRES[b.wi].mu;}
function sonoT(b){return b.load*LAB_SONO.G;}
/* The wire's natural frequency at vibrating length Lmm under
   the bench's current load, from f0 = (1/2L) sqrt(T/mu). */
function sonoF0(b,Lmm){return Math.sqrt(sonoT(b)/sonoMu(b))/(2*(Lmm/1000));}
/* The steady resonance response at bridge position Lmm for
   the selected fork: a Lorentzian in the detuning between
   the wire's natural frequency and the fork frequency. */
function sonoResp(b,Lmm){
  const dF=sonoF0(b,Lmm)-b.fork,g=LAB_SONO.GAMMA;
  return g/Math.sqrt(dF*dF+g*g);
}
/* The recordable resonance: the present bridge position is a
   local maximum of the response on the 1 mm ruler grid, the
   recordable-null discipline of experiments 61 and 62. */
function sonoAtMax(b){
  const r=sonoResp(b,b.L);
  return r>=sonoResp(b,b.L-1)&&r>=sonoResp(b,b.L+1);
}
/* The struck fork's sounding envelope: an exponential decay
   from the moment of the strike; below SND the fork counts
   as silent and nothing can be recorded. */
function sonoEnv(b){
  if(!b.struckAt)return 0;
  const e=Math.exp(-(Date.now()-b.struckAt)/LAB_SONO.TAU);
  return e<0.01?0:e;
}
function sonoSounding(b){return sonoEnv(b)>=LAB_SONO.SND;}
/* The fork's real tone, by ear: a sine oscillator at the fork
   frequency whose gain follows the same decaying envelope.
   Best effort only; the bench is fully usable without audio. */
let SONO_AC=null,SONO_OSC=null,SONO_GN=null;
function sonoBeep(freq){
  try{
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    if(!SONO_AC)SONO_AC=new AC();
    if(SONO_AC.state==="suspended")SONO_AC.resume();
    if(SONO_OSC){try{SONO_OSC.stop();}catch(e){}}
    SONO_OSC=SONO_AC.createOscillator();SONO_GN=SONO_AC.createGain();
    SONO_OSC.type="sine";SONO_OSC.frequency.value=freq;
    const t=SONO_AC.currentTime;
    SONO_GN.gain.setValueAtTime(0.0001,t);
    SONO_GN.gain.exponentialRampToValueAtTime(0.20,t+0.02);
    SONO_GN.gain.exponentialRampToValueAtTime(0.0001,t+7.6);
    SONO_OSC.connect(SONO_GN);SONO_GN.connect(SONO_AC.destination);
    SONO_OSC.start(t);SONO_OSC.stop(t+7.7);
  }catch(e){}
}
/* SONO_GEOM: the ONE measurement-geometry definition of this
   bench (the Experiment 34 rule). The fixed bridge position,
   the pixel-per-metre scale of the ruler, the bridge drag
   band and the control deck drawn at the foot of the scene
   (four bridge step pads and the standing length window) are
   defined here once; the scene drawing, the horizontal drag
   conversion, every hit test and the recorded length all
   read these numbers and nothing else, so the drawn
   instrument and the recorded value can never drift apart.
   Lengths stand on the shipped 1 mm ruler grid. */
const SONO_GEOM={W:360,H:300,X0:44,PXM:264,WAVEY:100,
  deck:{x:4,y:254,w:352,h:42},
  padM10:{x:12,y:267,w:42,h:22},padM1:{x:58,y:267,w:34,h:22},padP1:{x:96,y:267,w:34,h:22},padP10:{x:134,y:267,w:42,h:22},
  win:{x:196,y:267,w:152,h:22}};
function sonoBridgeX(L){return SONO_GEOM.X0+(L/1000)*SONO_GEOM.PXM;}
function sonoXtoL(x){return Math.max(LAB_SONO.LMIN,Math.min(LAB_SONO.LMAX,Math.round((x-SONO_GEOM.X0)/SONO_GEOM.PXM*1000)));}
function sonoDeckSVG(b){
  const G=SONO_GEOM;
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${(g.y+15).toFixed(1)}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:11px;font-weight:700">${label}</text>`;
  const lbl=(x,txt)=>`<text x="${x}" y="264" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${txt}</text>`;
  return `<rect x="${G.deck.x}" y="${G.deck.y}" width="${G.deck.w}" height="${G.deck.h}" rx="7" fill="#232932" stroke="#12161c" stroke-width="0.8"/>
   ${lbl(94,T("خطوات الجسر (mm)","BRIDGE STEPS (mm)"))}${lbl(272,T("الطول الواقف L","STANDING LENGTH L"))}
   ${pad(G.padM10,"−10",b.sel==="padM10")}${pad(G.padM1,"−1",b.sel==="padM1")}${pad(G.padP1,"+1",b.sel==="padP1")}${pad(G.padP10,"+10",b.sel==="padP10")}
   <rect x="${G.win.x}" y="${G.win.y}" width="${G.win.w}" height="${G.win.h}" rx="5" fill="#0b1a21" stroke="${b.sel==="bridge"?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${b.sel==="bridge"?2.2:1.2}"/>
   <text x="${G.win.x+G.win.w/2}" y="${G.win.y+15}" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:12px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">L = ${(b.L/10).toFixed(1)} cm</text>`;
}
function sonoSceneSVG(b){
  const env=sonoEnv(b),snd=env>=LAB_SONO.SND;
  const amp=b.amp;                       /* displayed amplitude 0..1 (response x envelope, smoothed) */
  const x0=SONO_GEOM.X0;                 /* fixed bridge x */
  const bx=sonoBridgeX(b.L);             /* movable bridge x, from the one geometry */
  const mid=(x0+bx)/2;
  const waveY=SONO_GEOM.WAVEY;
  /* standing wave on the vibrating segment + faint envelope */
  let wave="",envp="";
  const N=26,ph=Math.sin(b.phase);
  let pts=[],ptp=[],ptm=[];
  for(let i=0;i<=N;i++){
    const u=i/N,x=x0+(bx-x0)*u,s=Math.sin(Math.PI*u);
    pts.push((x).toFixed(1)+","+(waveY-amp*15*s*ph).toFixed(1));
    ptp.push((x).toFixed(1)+","+(waveY-amp*15*s).toFixed(1));
    ptm.push((x).toFixed(1)+","+(waveY+amp*15*s).toFixed(1));
  }
  if(amp>0.02){
    envp=`<polyline points="${ptp.join(" ")}" fill="none" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.7"/><polyline points="${ptm.join(" ")}" fill="none" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.7"/>`;
    wave=`<polyline points="${pts.join(" ")}" fill="none" stroke="#38bdf8" stroke-width="2.2"/>`;
  }else{
    wave=`<line x1="${x0}" y1="${waveY}" x2="${bx}" y2="${waveY}" stroke="#38bdf8" stroke-width="2"/>`;
  }
  /* ruler: zero at the fixed bridge, numbered every 10 cm */
  let ruler="";
  for(let cm=0;cm<=90;cm+=5){
    const x=x0+cm*(SONO_GEOM.PXM/100),big=cm%10===0;
    ruler+=`<line x1="${x.toFixed(1)}" y1="118" x2="${x.toFixed(1)}" y2="${big?126:122}" class="ins-tick"/>`;
    if(big)ruler+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="136" text-anchor="middle">${cm}</text>`;
  }
  /* the tuning fork above the segment midpoint; it vibrates
     while it sounds, and tapping it strikes it */
  const vib=snd?1.3*Math.sin(b.phase*2.2):0;
  const fork=`<g id="snFork" style="cursor:pointer">
    <rect x="${(mid-26).toFixed(1)}" y="30" width="52" height="52" fill="#ffffff" opacity="0"/>
    <line x1="${(mid+vib).toFixed(1)}" y1="42" x2="${(mid+vib).toFixed(1)}" y2="64" stroke="var(--ink)" stroke-width="3.4"/>
    <line x1="${(mid+9+vib).toFixed(1)}" y1="42" x2="${(mid+9+vib).toFixed(1)}" y2="64" stroke="var(--ink)" stroke-width="3.4"/>
    <path d="M ${(mid+vib).toFixed(1)} 64 A 4.5 4.5 0 0 1 ${(mid+9+vib).toFixed(1)} 64" fill="none" stroke="var(--ink)" stroke-width="3.4"/>
    <line x1="${(mid+4.5).toFixed(1)}" y1="68" x2="${(mid+4.5).toFixed(1)}" y2="80" stroke="var(--ink)" stroke-width="3.4"/>
    <circle cx="${(mid+4.5).toFixed(1)}" cy="83" r="3.4" class="ins-hub"/>
    ${snd?`<path d="M ${(mid-8).toFixed(1)} 46 A 14 14 0 0 0 ${(mid-8).toFixed(1)} 62" fill="none" stroke="var(--amber)" stroke-width="1.6" opacity="${(0.35+0.6*env).toFixed(2)}"/><path d="M ${(mid+17).toFixed(1)} 46 A 14 14 0 0 1 ${(mid+17).toFixed(1)} 62" fill="none" stroke="var(--amber)" stroke-width="1.6" opacity="${(0.35+0.6*env).toFixed(2)}"/>`:""}
    <text class="ins-num-sm" x="${(mid+4.5).toFixed(1)}" y="26" text-anchor="middle" dir="ltr">${b.fork} Hz</text>
  </g>`;
  /* the paper rider: on the wire at the antinode, or thrown
     off onto the board, where tapping it places it back */
  const rider=b.riderOff
    ?`<g id="snRider" style="cursor:pointer"><g transform="translate(${(mid+16).toFixed(1)} 128) rotate(38)"><path d="M -6 4 L 0 -6 L 6 4 Z" fill="#fbbf24" stroke="var(--ink)" stroke-width="1"/></g><text class="ins-num-sm" x="${(mid+16).toFixed(1)}" y="146" text-anchor="middle">${T("الراكب سقط","rider off")}</text></g>`
    :`<g id="snRider"><g transform="translate(${mid.toFixed(1)} ${(waveY-amp*15*Math.abs(ph)-2).toFixed(1)})"><path d="M -6 2 L 0 -8 L 6 2 Z" fill="#fbbf24" stroke="var(--ink)" stroke-width="1"/></g></g>`;
  /* hanging mass: stacked discs, height grows with the load,
     its stamped value printed on it */
  const mh=10+b.load*6,my=196-mh;
  const mass=`<line x1="322" y1="109" x2="322" y2="${my}" stroke="var(--muted)" stroke-width="1.6"/>
   <rect x="300" y="${my}" width="44" height="${mh}" rx="4" class="ins-metal"/>
   <line x1="300" y1="${my+mh/2}" x2="344" y2="${my+mh/2}" stroke="var(--muted)" stroke-width="0.8" opacity="0.6"/>
   <text class="ins-num-sm" x="322" y="${my+mh/2+3.5}" text-anchor="middle" dir="ltr">${b.load} kg</text>
   <text class="ins-num-sm" x="322" y="216" text-anchor="middle">${T("الكتلة المعلقة","hanging mass")}</text>`;
  return `<defs>
     <linearGradient id="snWood" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0%" stop-color="#c9a06a"/>
       <stop offset="100%" stop-color="#9a743f"/>
     </linearGradient>
   </defs>
   <rect x="10" y="112" width="340" height="34" rx="4" fill="url(#snWood)" stroke="var(--muted)" stroke-width="1"/>
   ${ruler}
   <line x1="18" y1="${waveY}" x2="${x0}" y2="${waveY}" stroke="var(--muted)" stroke-width="2"/>
   ${envp}${wave}
   <line x1="${bx.toFixed(1)}" y1="${waveY}" x2="322" y2="${waveY}" stroke="var(--muted)" stroke-width="1.6"/>
   <polygon points="${x0-6},112 ${x0+6},112 ${x0},${waveY+1}" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.2"/>
   ${b.sel==="bridge"?`<rect x="${(bx-8).toFixed(1)}" y="88" width="16" height="62" fill="#fbbf24" opacity="0.12"/>`:""}
   <polygon points="${(bx-6).toFixed(1)},112 ${(bx+6).toFixed(1)},112 ${bx.toFixed(1)},${waveY+1}" fill="var(--amber)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="${(bx-3).toFixed(1)}" y="88" width="6" height="12" rx="2" fill="var(--amber)" stroke="var(--ink)" stroke-width="0.8"/>
   <circle cx="322" cy="${waveY}" r="9" class="ins-metal"/>
   <circle cx="322" cy="${waveY}" r="3" class="ins-hub"/>
   ${fork}
   ${rider}
   ${mass}
   <text class="ins-num-sm" x="${x0}" y="160" text-anchor="middle">${T("الجسر الثابت","fixed bridge")}</text>
   <text class="ins-num-sm" x="${bx.toFixed(1)}" y="160" text-anchor="middle">${T("الجسر المتحرك","movable bridge")}</text>
   <rect class="b13-bench" x="0" y="224" width="360" height="7"/>
   <rect class="b13-benchfront" x="0" y="231" width="360" height="9"/>
   <text class="ins-lc" x="180" y="248" text-anchor="middle">${T("المسطرة مدرجة بالسنتيمتر وأصغر قراءة فيها 1 مم عند موضع الجسر المتحرك، والطول المهتز بين الجسرين","The ruler is graduated in centimetres with a least count of 1 mm at the movable bridge position; the vibrating length is between the two bridges")}</text>
   ${sonoDeckSVG(b)}`;
}

