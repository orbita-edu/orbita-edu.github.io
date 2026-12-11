/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 48 (optical fibres
   and total internal reflection: the numerical aperture of a
   fibre from the diameter of its output cone on a screen at a
   stated distance, the acceptance angle whose sine is the
   numerical aperture, and the attenuation coefficient in dB
   per metre from the output powers at stated cut lengths of
   the same fibre, the graph of log power against length
   fitted by least squares). This file is the bench code that
   used to live inline in index.html, MOVED here unchanged
   (same constants, generators, gates, tolerances, scoring
   and extraction) and loaded on demand by the small loader
   in index.html the first time a learner enters Experiment
   48; it is cached by the browser after that first load.
   With this module the optics specialty split is complete:
   all fourteen optics benches now live as on-demand modules.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[48] = buildFibreBench) and publishes
   window.ORB_LAB_48 = { meta: { id: 48, engine: "1.0" }, mount,
   paintData, extract, scene, cart, tint, R, P, FIBRE }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   Experiment 83, 62, 40, 86, 84, 85, 31, 32, 45, 88, 46, 47
   and 87 splits: the LAB_DEFS[48] descriptor in the Batch 14
   descriptor block (its init is self-contained, carrying its
   own inline cartridge generator on the same shipped grids,
   and runs only through startBenchLab, which the loader
   wraps, so this module's functions exist by the time the
   bench is built), the theory, quiz and numeric content for
   experiment 48, and the fs48 workspace shell, the accordion
   prep contract and prediction, free play, sound and the
   Orbi guidance blocks, which read this module's functions at
   run time behind their existing typeof guards, exactly as
   the fs83, fs62, fs40, fs86, fs84, fs85, fs31, fs32, fs45,
   fs88, fs46, fs47 and fs87 shells read their modules'
   functions. Shared pieces that stay in the monolith:
   b14Screw, the batch 14 screw glyph defined in the monolith
   directly above where the Experiment 46 bench used to live,
   is called directly by other experiments' benches
   (Experiment 47's laser scenes, Experiment 37's hydrogen
   spectrometer scenes and later benches) as well as by this
   bench's own fibre scenes, so it remains a monolith global
   and this module's scenes read it at run time; filmScrew,
   the shared screw glyph other benches call, likewise stays
   in the monolith (the Exp 48 bench does not call it); and
   LAB_INSTRUMENTS, the platform instrument registry (its
   powerMeter panel among it), stays in the monolith as
   registry data. No fibre helper (LAB_FIBRE, fibreTint,
   fibreCart, fibreR, fibreP, fib2Extract, fib2SceneInner,
   buildFibreBench, paintFibreData) is called directly by any
   other experiment's bench: the only readers outside this
   module are Experiment 48's own fs48 shell and its Orbi
   guidance blocks in index.html, at run time behind their
   typeof guards, so nothing else had to stay behind for
   other benches. Everything else the bench needs from the
   platform (T, AR, ri, feedbackBox, labFit, labPlot12,
   typesetInlineTex, renderLabInstructions, completeExp,
   b14Screw, the session object) is likewise read at run
   time from the same globals as before.
   ===================================================================== */
"use strict";
/* ---------- Exp 48 constants and helpers ---------- */
/* The three fibre cartridges: each carries its own NA and
   attenuation in b.carts (drawn in init from the audited
   grids: NA in {0.20, 0.22, ..., 0.40}, alpha in {0.15,
   ..., 0.35} dB/m), its own preserved recorded cone edges
   and powers, its graph and its extraction, and completing
   any one cartridge satisfies the goal. LAB_FIBRE.carts
   holds the jacket tints both scenes draw the mounted
   fibre in. b.NA and b.alpha are the mounted cartridge's
   values, written only by init, by the migration and by
   the fit in buildFibreBench, so the cone, the spot, the
   spool and every power reading follow the one source.
   fibreR and fibreP are the single source of truth: the
   drawn cone, the drawn spot and the power panel all come
   from these two formulas and from nothing else. */
const LAB_FIBRE={lens:[5,10,20,30,40],carts:[
 {tag:"A",jack:"#f59e0b",core:"#fde68a"},
 {tag:"B",jack:"#22d3ee",core:"#cffafe"},
 {tag:"C",jack:"#a78bfa",core:"#ede9fe"}]};
function fibreTint(b){return LAB_FIBRE.carts[b.fib||0]||LAB_FIBRE.carts[0];}
function fibreCart(b){return b.carts[b.fib||0];}
function fibreR(b){return b.Lmm*b.NA/Math.sqrt(1-b.NA*b.NA);}
function fibreP(b,L){return Math.round(b.P0*Math.pow(10,-b.alpha*L/10)*100)/100;}
function fib2Extract(b,cart){
  const naDone=cart.naRec.L!=null&&cart.naRec.R!=null;
  const D=naDone?cart.naRec.R-cart.naRec.L:null;
  const rHat=naDone?D/2:null;
  const thHat=naDone?Math.atan(rHat/b.Lmm)*180/Math.PI:null;
  const NAhat=naDone?rHat/Math.sqrt(rHat*rHat+b.Lmm*b.Lmm):null;
  const naErr=naDone?Math.abs(NAhat-b.NA)/b.NA*100:null;
  const rows=cart.rows;
  const logRows=rows.map(r=>({x:r.L,y:Math.log10(r.P)}));
  const fit=rows.length>=2?labFit(logRows,"x","y"):null;
  const fitOk=!!fit&&fit.slope<0;
  const alHat=fitOk?-10*fit.slope:null;
  const alErr=fitOk?Math.abs(alHat-b.alpha)/b.alpha*100:null;
  const ok=naDone&&rows.length>=4&&fitOk;
  const score=ok?Math.max(0,Math.min(100,Math.round(100-(naErr+alErr)/2))):null;
  return {naDone:naDone,D:D,rHat:rHat,thHat:thHat,NAhat:NAhat,naErr:naErr,logRows:logRows,fit:fit,fitOk:fitOk,alHat:alHat,alErr:alErr,ok:ok,score:score};
}
function fib2SceneInner(b){
  const cart=fibreCart(b),tint=fibreTint(b),on=!!b.power;
  const tgt=b.target||"E";
  const r=fibreR(b);
  /* ----- samples tray and targets panel ----- */
  let tray=`<rect x="14" y="14" width="286" height="118" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("خراطيش الليف (اضغط خرطوشة لتركيبها)","Fibre cartridges (tap a cartridge to fit it)")}</text>`;
  b.carts.forEach((cc,i)=>{
    const ex=fib2Extract(i===(b.fib||0)?b:Object.assign({},b,{NA:cc.NA,alpha:cc.alpha}),cc),y=42+i*30,sel=i===(b.fib||0),tn=LAB_FIBRE.carts[i];
    tray+=`<rect x="22" y="${y}" width="270" height="27" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="27" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/>`;
    tray+=`<circle cx="40" cy="${y+13.5}" r="8" fill="${tn.jack}" stroke="var(--ink)" stroke-width="0.9"/><circle cx="40" cy="${y+13.5}" r="3.6" fill="${tn.core}"/>`;
    tray+=`<text class="ins-num" x="56" y="${y+18}">${T("الخرطوشة ","Cartridge ")}${tn.tag}</text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+18}" text-anchor="end">${ex.naDone?T("الفتحة تمت","NA done"):T("الفتحة ناقصة","NA pending")} · ${cc.rows.length}/5 ${T("قدرات","powers")}</text>`;
  });
  let tg=`<rect x="314" y="14" width="392" height="118" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tg+=`<text class="ins-num-sm" x="326" y="33">${T("الهدف (ما يسجّله زر التسجيل)","Target (what the record button records)")}</text>`;
  const trow=(key,y,label,sub)=>{
    const sel=tgt===key;
    return `<rect x="322" y="${y}" width="376" height="40" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/><rect x="322" y="${y}" width="376" height="40" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/><text class="ins-num" x="334" y="${y+25}">${label}</text><text class="ins-num-sm" x="690" y="${y+25}" text-anchor="end">${sub}</text>`;
  };
  tg+=trow("E",42,T("حافة مخروط الخروج","Output cone edge"),(cart.edge==="L"?T("اليسرى","left"):T("اليمنى","right"))+" · "+cart.marker.toFixed(1)+" mm");
  tg+=trow("P",86,T("قدرة الخروج عند طول مقطوع","Output power at a cut length"),cart.lenSel+" m · "+(on?fibreP(b,cart.lenSel).toFixed(2)+" mW":T("اللوحة مظلمة","panel dark")));
  /* ----- stage 1 side view ----- */
  const endX=170,scrX=endX+b.Lmm*1.1,halfSide=r*1.1,cyS=212;
  const thA=Math.atan(r/b.Lmm);
  let prot="";
  for(let d=-25;d<=25;d+=5){
    const a=d*Math.PI/180,c=Math.cos(a),s=Math.sin(a),long=d%25===0||d===0;
    prot+=`<line x1="${(endX+34*c).toFixed(1)}" y1="${(cyS+34*s).toFixed(1)}" x2="${(endX+(long?43:39)*c).toFixed(1)}" y2="${(cyS+(long?43:39)*s).toFixed(1)}" stroke="var(--muted)" stroke-width="0.8"/>`;
  }
  const arcPt=(rad,ang)=>`${(endX+rad*Math.cos(ang)).toFixed(1)},${(cyS+rad*Math.sin(ang)).toFixed(1)}`;
  prot+=`<path d="M ${arcPt(43,-25*Math.PI/180)} A 43 43 0 0 1 ${arcPt(43,25*Math.PI/180)}" fill="none" stroke="var(--muted)" stroke-width="0.9"/>`;
  prot+=`<path d="M ${arcPt(27,-thA)} A 27 27 0 0 1 ${arcPt(27,thA)}" fill="none" stroke="var(--amber)" stroke-width="1.4"/>`;
  prot+=`<text class="ins-num-sm" x="${(endX+30).toFixed(1)}" y="${(cyS-27*Math.sin(thA)-4).toFixed(1)}" fill="var(--amber)">θa</text>`;
  let s1=`<text class="ins-num" x="30" y="152">${T("المرحلة 1: الفتحة العددية","Stage 1: numerical aperture")}</text>`;
  s1+=`<text class="ins-num-sm" x="360" y="152" text-anchor="end">${T("ليزر 650 nm يغذي الليف، والشاشة عند ","A 650 nm laser feeds the fibre, the screen at ")}L = ${b.Lmm} mm</text>`;
  s1+=`<rect class="b13-bench" x="20" y="266" width="340" height="7" rx="2"/>
   <rect class="b13-benchfront" x="20" y="273" width="340" height="9"/>
   ${on?`<polygon points="${endX},${cyS-3} ${scrX.toFixed(1)},${(cyS-halfSide).toFixed(1)} ${scrX.toFixed(1)},${(cyS+halfSide).toFixed(1)} ${endX},${cyS+3}" fill="#f87171" opacity="0.16"/>
   <line x1="${endX}" y1="${cyS}" x2="${scrX.toFixed(1)}" y2="${cyS}" stroke="#f87171" stroke-width="1.4" opacity="0.7"/>`:""}
   ${prot}
   <path d="M76 ${cyS} C 102 ${cyS-34}, 132 ${cyS-34}, 148 ${cyS-10}" fill="none" stroke="${tint.jack}" stroke-width="5"/>
   <path d="M76 ${cyS} C 102 ${cyS-34}, 132 ${cyS-34}, 148 ${cyS-10}" fill="none" stroke="${tint.core}" stroke-width="1.8"/>
   <g>
     <rect x="22" y="176" width="72" height="76" fill="#fff" opacity="0"/>
     <g transform="translate(52 ${cyS})">
       <rect class="b13-body" x="-18" y="-18" width="36" height="36" rx="6"/>
       <rect class="b13-shade" x="-18" y="-18" width="36" height="10" rx="6"/>
       ${b14Screw(-11,-10)}${b14Screw(11,-10)}
       <circle cx="11" cy="-12" r="2.6" fill="${on?"#4ade80":"#475569"}" stroke="var(--ink)" stroke-width="0.8"/>
       <rect x="-14" y="7" width="28" height="8" rx="1.5" fill="#facc15"/>
       <text x="0" y="13.6" text-anchor="middle" style="font-size:6px;font-weight:700" fill="#1f2937">LASER</text>
       <rect class="ins-metal" x="18" y="-4" width="8" height="8"/>
       <circle cx="27" cy="0" r="2.8" fill="${on?"#f87171":"#64748b"}" stroke="var(--ink)" stroke-width="1"/>
       <rect class="ins-metal" x="-5" y="18" width="10" height="40"/>
     </g>
   </g>
   <text class="ins-num-sm" x="52" y="182" text-anchor="middle">${T("ليزر 650 nm (اضغطه للطاقة)","laser, 650 nm (tap for power)")}</text>
   <rect class="ins-metal" x="148" y="${cyS-8}" width="16" height="16" rx="2"/>
   <ellipse cx="${endX}" cy="${cyS}" rx="2.6" ry="6.4" fill="${tint.jack}" stroke="var(--ink)" stroke-width="0.8"/>
   <ellipse cx="${endX}" cy="${cyS}" rx="1.2" ry="3.2" fill="${tint.core}"/>
   <text class="ins-num-sm" x="156" y="188" text-anchor="middle">${T("طرف الليف","fibre end")}</text>
   <rect class="ins-face" x="${scrX.toFixed(1)}" y="${cyS-44}" width="8" height="88"/>
   <rect class="ins-metal" x="${(scrX-2).toFixed(1)}" y="${cyS+44}" width="12" height="12"/>
   <text class="ins-num-sm" x="${(scrX+16).toFixed(1)}" y="${cyS+4}">${T("الشاشة","screen")}</text>
   <circle cx="330" cy="166" r="11" fill="${tint.jack}" stroke="var(--ink)" stroke-width="1"/>
   <circle cx="330" cy="166" r="5" fill="${tint.core}"/>
   <text class="ins-num-sm" x="330" y="150" text-anchor="middle">${T("وجه طرف الليف: القلب والغلاف","fibre end face: core and cladding")}</text>`;
  /* ----- stage 1 front view ----- */
  const pxMm=2.0,cxF=545,cyF=232,rPx=r*pxMm,mx=cxF+cart.marker*pxMm;
  let ruler="";
  for(let v=-45;v<=45;v++){
    const x=cxF+v*pxMm,h=v%10===0?11:(v%5===0?7:4);
    ruler+=`<line x1="${x.toFixed(1)}" y1="316" x2="${x.toFixed(1)}" y2="${316+h}" stroke="var(--muted)" stroke-width="${v%5===0?1:0.6}"/>`;
    if(v%10===0)ruler+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="340" text-anchor="middle">${v}</text>`;
  }
  let s1f=`<rect x="390" y="160" width="310" height="150" fill="#0b1a21"/>
   <rect x="390" y="160" width="310" height="150" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text class="ins-num-sm" x="398" y="178" style="fill:#9fd8bb">${T("الشاشة من الأمام: اسحب العلامة على حافتي قرص المخروط","Screen, front view: drag the marker onto the two edges of the cone disc")}</text>
   <circle cx="398" cy="168" r="2.2" fill="rgba(125,211,252,.35)"/><circle cx="692" cy="168" r="2.2" fill="rgba(125,211,252,.35)"/><circle cx="398" cy="302" r="2.2" fill="rgba(125,211,252,.35)"/><circle cx="692" cy="302" r="2.2" fill="rgba(125,211,252,.35)"/>
   ${on?`<circle cx="545" cy="232" r="${rPx.toFixed(1)}" fill="url(#fib2G)"/><circle cx="545" cy="232" r="${rPx.toFixed(1)}" fill="none" stroke="#fca5a5" stroke-width="1.3"/>`:`<text x="545" y="237" text-anchor="middle" style="fill:#54707c;font-size:13px;font-weight:700">${T("الليزر مطفأ","LASER OFF")}</text>`}
   <rect x="453" y="314" width="184" height="14" class="b13-body"/>
   ${ruler}
   <line x1="${mx.toFixed(1)}" y1="154" x2="${mx.toFixed(1)}" y2="330" stroke="var(--amber)" stroke-width="2"/>
   <polygon points="${mx.toFixed(1)},148 ${(mx-5).toFixed(1)},158 ${(mx+5).toFixed(1)},158" fill="var(--amber)"/>
   <text class="ins-num" x="${Math.max(400,Math.min(690,mx)).toFixed(1)}" y="360" text-anchor="middle" dir="ltr">${cart.marker.toFixed(1)} mm</text>
   <text class="ins-lc" x="545" y="380" text-anchor="middle">${T("مسطرة الشاشة: تدريج 1 mm، وتُقرأ المواضع لأقرب 0.5 mm","Screen ruler: 1 mm graduations, positions read to the nearest 0.5 mm")}</text>`;
  /* ----- stage 2 spool, lengths and power panel ----- */
  const P=fibreP(b,cart.lenSel),glow=2+5*Math.sqrt(P/b.P0);
  let pads="";
  LAB_FIBRE.lens.forEach((L,i)=>{
    const x=36+i*132,sel=cart.lenSel===L,has=cart.rows.some(rw=>rw.L===L);
    pads+=`<rect x="${x}" y="520" width="120" height="40" rx="9" fill="var(--amber)" opacity="${sel?0.3:0.05}"/><rect x="${x}" y="520" width="120" height="40" rx="9" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/><text class="ins-num" x="${x+60}" y="546" text-anchor="middle" dir="ltr">${L} m${has?" ✓":""}</text>`;
  });
  let s2=`<text class="ins-num" x="30" y="404">${T("المرحلة 2: التوهين","Stage 2: attenuation")}</text>`;
  s2+=`<text class="ins-num-sm" x="690" y="404" text-anchor="end">${T("القدرة المدخلة المعلنة ","Stated launched power ")}P0 = ${b.P0} mW${T(" · اضغط طولًا لاختياره، واضغط البكرة لتبديل الليف"," · tap a length to select it, tap the spool to change fibre")}</text>`;
  s2+=`<rect class="b13-bench" x="20" y="492" width="680" height="6" rx="2"/>
   <rect class="b13-benchfront" x="20" y="498" width="680" height="9"/>
   <line x1="86" y1="448" x2="160" y2="448" stroke="${tint.jack}" stroke-width="5"/>
   <line x1="86" y1="448" x2="160" y2="448" stroke="${tint.core}" stroke-width="1.8"/>
   <line x1="300" y1="448" x2="420" y2="448" stroke="${tint.jack}" stroke-width="5"/>
   <line x1="300" y1="448" x2="420" y2="448" stroke="${tint.core}" stroke-width="1.8"/>
   <g>
     <rect x="24" y="412" width="66" height="72" fill="#fff" opacity="0"/>
     <g transform="translate(56 448)">
       <rect class="b13-body" x="-17" y="-16" width="34" height="33" rx="6"/>
       <rect class="b13-shade" x="-17" y="-16" width="34" height="9" rx="6"/>
       ${b14Screw(-10,-8)}${b14Screw(10,-8)}
       <circle cx="10" cy="-11" r="2.4" fill="${on?"#4ade80":"#475569"}" stroke="var(--ink)" stroke-width="0.8"/>
       <rect x="-13" y="6" width="26" height="8" rx="1.5" fill="#facc15"/>
       <text x="0" y="12.6" text-anchor="middle" style="font-size:6px;font-weight:700" fill="#1f2937">LASER</text>
       <rect class="ins-metal" x="17" y="-3.5" width="7" height="7"/>
       <circle cx="25" cy="0" r="2.6" fill="${on?"#f87171":"#64748b"}" stroke="var(--ink)" stroke-width="1"/>
       <rect class="ins-metal" x="-5" y="17" width="10" height="25"/>
     </g>
   </g>
   <g>
     <circle cx="230" cy="448" r="52" fill="#fff" opacity="0"/>
     <circle cx="230" cy="448" r="46" class="b13-body"/>
     <circle cx="230" cy="448" r="37" fill="none" stroke="${tint.jack}" stroke-width="5"/>
     <circle cx="230" cy="448" r="27" fill="none" stroke="${tint.jack}" stroke-width="5" opacity="0.7"/>
     <circle cx="230" cy="448" r="17" fill="none" stroke="${tint.jack}" stroke-width="5" opacity="0.45"/>
     <circle cx="230" cy="448" r="7" class="ins-metal"/>
     ${b14Screw(230,448)}
     <text class="ins-num" x="230" y="482" text-anchor="middle">${tint.tag}</text>
   </g>
   <rect class="ins-metal" x="420" y="441" width="13" height="14" rx="2"/>
   <ellipse cx="433" cy="448" rx="2.4" ry="5.8" fill="${tint.jack}" stroke="var(--ink)" stroke-width="0.8"/>
   <ellipse cx="433" cy="448" rx="1.1" ry="2.9" fill="${tint.core}"/>
   ${on?`<circle cx="446" cy="448" r="${glow.toFixed(1)}" fill="#f87171"/>`:`<circle cx="446" cy="448" r="2.4" fill="#64748b"/>`}
   <text class="ins-num-sm" x="452" y="428" text-anchor="middle">${T("الخروج","output")}</text>
   <rect x="486" y="416" width="214" height="72" rx="8" fill="#0b1a21"/>
   <rect x="486" y="416" width="214" height="72" rx="8" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text class="ins-num-sm" x="498" y="436" style="fill:#9fd8bb">${T("لوحة القدرة الضوئية","OPTICAL POWER PANEL")}</text>
   ${on?`<text x="593" y="472" text-anchor="middle" style="fill:#7dd3fc;font-size:24px;font-weight:700" dir="ltr">${P.toFixed(2)} mW</text>`:`<text x="593" y="470" text-anchor="middle" style="fill:#54707c;font-size:14px;font-weight:700">${T("اللوحة مظلمة","PANEL DARK")}</text>`}
   <text class="ins-num-sm" x="593" y="512" text-anchor="middle">${T("أصغر قراءة ","least count ")}0.01 mW${T(" · الطول المختار "," · selected length ")}${cart.lenSel} m</text>
   ${pads}
   <text class="ins-num-sm" x="360" y="584" text-anchor="middle">${T("ليف مقطوع بطول ","Cut fibre of length ")}${cart.lenSel} m${T("، والخرطوشة "," , cartridge ")}${tint.tag}${T(" مركّبة"," mounted")}</text>`;
  return `<defs><radialGradient id="fib2G"><stop offset="0%" stop-color="#f87171" stop-opacity="0.95"/><stop offset="80%" stop-color="#f87171" stop-opacity="0.9"/><stop offset="96%" stop-color="#f87171" stop-opacity="0.55"/><stop offset="100%" stop-color="#f87171" stop-opacity="0.35"/></radialGradient></defs>`
    +tray+tg+s1+s1f+s2;
}
function buildFibreBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one mounted cartridge whose recorded edges
     and powers were cleared on every swap) into the samples
     shape: the three cartridges become three samples, the
     mounted one keeps its values, its recorded edges and
     the powers held in session.rows, and every cartridge
     from now on keeps its own preserved edges, powers,
     graph and extraction. */
  if(!Array.isArray(b.carts)){
    const vals=Array.isArray(b.fibres)&&b.fibres.length===3?b.fibres:[{NA:b.NA,alpha:b.alpha},{NA:(20+2*ri(0,10))/100,alpha:(15+ri(0,20))/100},{NA:(20+2*ri(0,10))/100,alpha:(15+ri(0,20))/100}];
    b.carts=vals.map(v=>({NA:v.NA,alpha:v.alpha,naRec:{},rows:[],edge:"L",marker:0,lenSel:5}));
    const cur=b.carts[b.fib||0];
    if(b.naRec)cur.naRec=b.naRec;
    if(Array.isArray(session.rows))cur.rows=session.rows.map(r=>({L:r.L,P:r.P}));
    if(b.edge)cur.edge=b.edge;
    if(b.marker!=null)cur.marker=b.marker;
    if(b.lenSel!=null)cur.lenSel=b.lenSel;
    delete b.fibres;delete b.naRec;delete b.edge;delete b.marker;delete b.lenSel;delete b.tab;
  }
  if(b.power===undefined)b.power=false;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.target)b.target="E";
  const cur0=fibreCart(b);b.NA=cur0.NA;b.alpha=cur0.alpha;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="fibState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="fibScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تجربة الليف الضوئي: اضغط خرطوشة على الصينية لتركيبها، واضغط جسم الليزر للطاقة، واسحب علامة القياس على حافتي قرص مخروط الخروج في منظر الشاشة الأمامي، واضغط بكرة الليف لتدوير الخرطوشة التالية، واضغط لوحات الأطوال المقطوعة لاختيار طول، واضغط هدفًا في لوحة الأهداف، واستخدم الأسهم لتحريك العلامة","The optical fibre workspace: tap a cartridge on the tray to fit it, tap the laser body for power, drag the measuring marker onto the two edges of the output cone disc in the front view of the screen, tap the fibre spool to turn the next cartridge in, tap the cut length pads to select a length, tap a target in the targets panel, and use the arrow keys to move the marker")}"><svg id="fib2Svg" viewBox="0 0 720 600" role="img" aria-label="${T("منصة ليف ضوئي واقعية: صينية عليها ثلاث خراطيش ليف، ولوحة أهداف، وطرف ليف عند مرحلة منقلة مدرجة بمخروط القبول وشاشة عند المسافة المعلنة، ومنظر أمامي للشاشة بقرص مخروط الخروج ومسطرة مليمترية وعلامة قياس، وبكرة ليف ولوحات أطوال مقطوعة ولوحة قدرة ضوئية رقمية","A realistic optical fibre bench: a tray with three fibre cartridges, a targets panel, a fibre end at a graduated protractor stage with the acceptance cone and a screen at the stated distance, a front view of the screen with the output cone disc, a millimetre ruler and a measuring marker, a fibre spool, cut length pads and a digital optical power panel")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="fibTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="fibRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="fibHint"></p>
   <div id="fibTblPanel" style="display:none"></div>
   <div id="fibData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#fibHint");
  const svg=q("#fib2Svg");
  const paintScene=()=>{if(svg)svg.innerHTML=fib2SceneInner(b);};
  const paintState=()=>{
    const cart=fibreCart(b),ex=fib2Extract(b,cart),tint=fibreTint(b);
    const done=b.carts.filter((cc,i)=>fib2Extract(i===(b.fib||0)?b:Object.assign({},b,{NA:cc.NA,alpha:cc.alpha}),cc).ok).length;
    const cnt=(ex.naDone?2:(cart.naRec.L!=null?1:0)+(cart.naRec.R!=null?1:0))+cart.rows.length;
    const tb=q("#fibTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+cnt+")";
    const rb=q("#fibRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :b.target==="P"?T("تسجيل القدرة عند هذا الطول (قراءة اللوحة الواقفة الآن)","Record the power at this length (the standing panel reading)")
      :T("تسجيل موضع هذه الحافة (العلامة الواقفة الآن)","Record this edge position (the standing marker)");
    const stx=q("#fibState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        /* Stage card, three short lines (Step / Recorded / Next),
           the batch standard of the optics perfection pass: text
           composition only, every value still read from the same
           bench state and the same fib2Extract as before. The
           numerical aperture and attenuation of the cartridge stay
           unnamed, exactly as the bench keeps them. */
        const id48=T("خرطوشة الليف ","fibre cartridge ")+tint.tag+"/3";
        const rec48=T("اتسجل: قراءات هذه الخرطوشة ","Recorded: readings of this cartridge ")+cnt+"/7"+T(" · خراطيش مكتملة "," · completed cartridges ")+done+"/3.";
        let step48,nxt48;
        if(ex.ok){
          step48=T("الخطوة: ","Step: ")+id48+T(": حافتاها وقدراتها مكتملة والاستخراج مفتوح.",": its two edges and its powers are complete and the extraction is open.");
          nxt48=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(!b.power){
          step48=T("الخطوة: ","Step: ")+id48+T(" · الليزر مطفأ ولوحة القدرة مظلمة."," · the laser is off and the power panel is dark.");
          nxt48=T("شغّل الليزر بضغط جسمه في المشهد.","Switch the laser on by tapping its body in the scene.");
        }else if(b.target==="P"){
          step48=T("الخطوة: ","Step: ")+id48+T(" · الطول المقطوع المختار "," · the selected cut length is ")+cart.lenSel+" m"+T(" وقدرة اللوحة "," and the panel power is ")+fibreP(b,cart.lenSel).toFixed(2)+" mW.";
          nxt48=T("سجّل قدرة الخروج عند هذا الطول، وكرر عند بقية الأطوال: أربعة على الأقل.","Record the output power at this length, and repeat at the remaining lengths: at least four.");
        }else{
          step48=T("الخطوة: ","Step: ")+id48+T(" · علامة القياس عند "," · the measuring marker stands at ")+cart.marker.toFixed(1)+" mm"+T(" على "," on the ")+(cart.edge==="L"?T("الحافة اليسرى","left edge"):T("الحافة اليمنى","right edge"))+".";
          nxt48=T("اسحب العلامة إلى الحافة الخارجية لقرص مخروط الخروج، حيث تنتهي حلقته، وسجّل موضعها.","Drag the marker to the outer edge of the output cone disc, where its rim ring ends, and record its position.");
        }
        stx.textContent=step48+"\n"+rec48+"\n"+T("اللي جاي: ","Next: ")+nxt48;
      }
    }
  };
  const paintAll=()=>{session.rows=fibreCart(b).rows;paintScene();paintState();paintFibreData(session);};
  session._fibPaint=paintAll;
  const fitCart=i=>{
    if(i===(b.fib||0))return;
    b.fib=i;const c=fibreCart(b);b.NA=c.NA;b.alpha=c.alpha;
    paintAll();
    hint.textContent=T("ركّبت خرطوشة الليف ","You fitted fibre cartridge ")+LAB_FIBRE.carts[i].tag+T(": حوافها وقدراتها المحفوظة كما تركتها بالضبط، وتغيّر المخروط والبقعة والقدرات كلها إلى قيم هذا الليف. قراءات الخراطيش الأخرى محفوظة كما هي ولا تتداخل أبدًا."," : its preserved edges and powers are exactly as you left them, and the cone, the spot and every power moved to the values of this fibre. The readings of the other cartridges are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#fibTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#fibTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a drag or its pointer capture. Taps act at
     pointerdown themselves. Drag state is tracked by
     pointerId and cleared on that pointer's pointerup or
     pointercancel; a move never cancels it. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/600);
    const ox=(r.width-720*s)/2,oy=(r.height-600*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const setMarker=x=>{
    const cart=fibreCart(b);
    cart.marker=Math.max(-45,Math.min(45,Math.round(((x-545)/2)*2)/2));
    if(cart.marker<0)cart.edge="L";else if(cart.marker>0)cart.edge="R";
    b.target="E";
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),cart=fibreCart(b);
    if(p.x>=14&&p.x<=300&&p.y>=42&&p.y<=132){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-42)/30)));
      if(row!==(b.fib||0))fitCart(row);
      return;
    }
    if(p.x>=314&&p.x<=706&&p.y>=42&&p.y<=132){
      const k=p.y<86?"E":"P";
      if(k!==b.target){b.target=k;paintAll();}
      return;
    }
    if((p.x>=14&&p.x<=100&&p.y>=170&&p.y<=264)||(p.x>=24&&p.x<=90&&p.y>=412&&p.y<=490)){
      b.power=!b.power;
      hint.textContent=b.power
        ?T("يعمل الليزر: مخروط الخروج وبقعته ظاهران ولوحة القدرة مضيئة، ويمكنك القياس والتسجيل.","The laser is on: the output cone and its spot are showing and the power panel is lit, and you can measure and record.")
        :T("أُطفئ الليزر: لا مخروط ولا بقعة ولوحة القدرة مظلمة، والتسجيل مرفوض حتى تشغّله من جديد. قراءاتك المسجلة محفوظة كما هي.","The laser is off: no cone, no spot and the power panel is dark, and recording is refused until you switch it on again. Your recorded readings are kept as they are.");
      paintAll();
      return;
    }
    if(p.x>=390&&p.x<=700&&p.y>=148&&p.y<=344){
      /* The marker keeps its grab offset (it stands at
         545 + marker x 2), so grabbing the screen away from it
         never snaps it (Round 5 drag audit). */
      drag={role:"marker",pid:e.pointerId,off:p.x-(545+cart.marker*2)};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(Math.hypot(p.x-230,p.y-448)<=52){fitCart(((b.fib||0)+1)%3);return;}
    if(p.y>=520&&p.y<=560&&p.x>=36&&p.x<=696){
      const i=Math.max(0,Math.min(4,Math.floor((p.x-36)/132)));
      cart.lenSel=LAB_FIBRE.lens[i];b.target="P";paintAll();
      return;
    }
    if(p.x>=486&&p.x<=700&&p.y>=416&&p.y<=488){
      if(b.target!=="P"){b.target="P";paintAll();}
      return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    if(drag.role==="marker"){setMarker(svgPt(e).x-drag.off);paintSoon();}
  });
  /* The release point is applied before the drag ends, so the
     final segment of a drag is never swallowed. The drag is
     tracked by pointerId (SWEEP FIX ROUND 8): moves from other
     pointers are ignored and a move never cancels the drag. */
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    if(e&&e.type==="pointerup"&&drag.role==="marker"){setMarker(svgPt(e).x-drag.off);paintSoon();}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#fibScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const cart=fibreCart(b);
    cart.marker=Math.max(-45,Math.min(45,cart.marker+(up?0.5:-0.5)));
    if(cart.marker<0)cart.edge="L";else if(cart.marker>0)cart.edge="R";
    b.target="E";
    paintAll();
  });
  q("#fibRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const cart=fibreCart(b);
    if(!b.power){hint.textContent=T("الليزر مطفأ: لا بقعة تُقاس ولا قدرة تُقرأ. شغّل الليزر بضغط جسمه في المشهد أولًا.","The laser is off: there is no spot to measure and no power to read. Switch the laser on by tapping its body in the scene first.");return;}
    if(b.target==="P"){
      /* The recorded power is the panel's displayed value
         itself, fibreP at the panel's 0.01 mW least count:
         displayed equals stored equals scored. */
      const P=fibreP(b,cart.lenSel);
      const ix=cart.rows.findIndex(r=>r.L===cart.lenSel);
      if(ix>=0)cart.rows.splice(ix,1,{L:cart.lenSel,P:P});else cart.rows.push({L:cart.lenSel,P:P});
      cart.rows.sort((x,y)=>x.L-y.L);
      paintAll();
      hint.textContent=T("سُجّلت القدرة في جدول هذه الخرطوشة. اضغط الطول المقطوع التالي وسجّل قدرته.","Power recorded in the table of this cartridge. Tap the next cut length and record its power.");
      return;
    }
    if(cart.edge==="L"&&!(cart.marker<0)){hint.textContent=T("الحافة اليسرى تقع يسار مركز البقعة: حرّك العلامة إلى اليسار من الصفر.","The left edge sits to the left of the spot centre: move the marker to the left of zero.");return;}
    if(cart.edge==="R"&&!(cart.marker>0)){hint.textContent=T("الحافة اليمنى تقع يمين مركز البقعة: حرّك العلامة إلى اليمين من الصفر.","The right edge sits to the right of the spot centre: move the marker to the right of zero.");return;}
    /* Rounded once, here at record time, to the screen
       ruler's own 0.5 mm granularity: the stored value is
       the displayed value is the scored value. */
    cart.naRec[cart.edge]=Math.round(cart.marker*2)/2;
    paintAll();
    hint.textContent=T("سُجّل موضع الحافة. اسحب العلامة إلى الحافة الأخرى وسجّلها.","Edge position recorded. Drag the marker to the other edge and record it.");
  };
  paintAll();
}
function paintFibreData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#fibTblPanel"),pD=stage.querySelector("#fibData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.carts))return;
  const cart=fibreCart(b),rows=cart.rows,ex=fib2Extract(b,cart),tint=fibreTint(b);
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول خرطوشة الليف ","Table of fibre cartridge ")}<b>${tint.tag}</b>${T(". مسطرة الشاشة أصغر قراءة لها "," . The screen ruler has a least count of ")}<b dir="ltr">0.5 mm</b>${T(" ولوحة القدرة أصغر قراءة لها "," and the power panel a least count of ")}<b dir="ltr">0.01 mW</b>${T("، وكل قيمة في الجدول هي القيمة الواقفة نفسها لحظة التسجيل، مقروءة على المسطرة ولوحة القدرة في المشهد. فتحة هذه الخرطوشة وتوهينها مخفيان، والاستخراج يفتح حين تكتمل الحافتان وأربعة أطوال على الأقل."," , and every value in the table is the standing value itself at the moment of recording, read on the ruler and the power panel in the scene. The aperture and attenuation of this cartridge are hidden, and the extraction opens when both edges and at least four lengths are complete.")}</p>`;
  const fmt=v=>v==null?T("لم تُسجّل","not recorded"):v.toFixed(1);
  th+=`<h3 style="margin-top:14px">${T("حواف مخروط الخروج","Output cone edges")}</h3>
   <table class="tt"><thead><tr><th>${T("الحافة اليسرى (mm)","Left edge (mm)")}</th><th>${T("الحافة اليمنى (mm)","Right edge (mm)")}</th><th>${T("قطر المخروط (mm)","Cone diameter (mm)")}</th></tr></thead><tbody>
   <tr><td dir="ltr">${fmt(cart.naRec.L)}</td><td dir="ltr">${fmt(cart.naRec.R)}</td><td dir="ltr">${ex.naDone?ex.D.toFixed(1):""}</td></tr>
   </tbody></table>`;
  if(rows.length){
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.L}</td><td dir="ltr">${r.P.toFixed(2)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    th+=`<h3 style="margin-top:14px">${T("جدول القدرة","Power table")}</h3>
   <table class="tt"><thead><tr><th>${T("طول الليف L (m)","Fibre length L (m)")}</th><th>${T("قدرة الخروج P (mW)","Output power P (mW)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(((cart.naRec.L!=null||cart.naRec.R!=null)||rows.length)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="fibClearCart" style="margin-top:8px;min-height:44px">${T("مسح قراءات هذه الخرطوشة والبدء من جديد","Clear the readings of this cartridge and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{rows.splice(+x.dataset.i,1);if(session._fibPaint)session._fibPaint();};});
  const clrC=pT.querySelector("#fibClearCart");
  if(clrC)clrC.onclick=()=>{cart.naRec={};cart.rows=[];if(session._fibPaint)session._fibPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("الخرطوشة ","cartridge ")}${tint.tag}${T(" : لوغاريتم قدرة الخروج مقابل الطول، والفتحة العددية من قطر المخروط"," : logarithm of the output power against length, and the numerical aperture from the cone diameter")}</h3>`;
  if(rows.length>=2&&ex.fit){
    out+=labPlot12(ex.logRows,{prefix:"fibLog",aria:T("رسم لوغاريتم قدرة الخروج مقابل طول الليف من قراءاتك","Graph of the logarithm of the output power against fibre length from your readings"),xTitle:T("طول الليف L (m)","Fibre length L (m)"),yTitle:T("log10 P (بالملي واط)","log10 P (P in mW)"),xMin:0,xMax:40,yMin:-1,yMax:1.5,fit:{slope:ex.fit.slope,inter:ex.fit.inter},xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
    out+=`<p class="small" style="margin:6px 0 0">${T("النقاط قراءاتك أنت، والخط خط أفضل مطابقة يمر بها: ميله هو الذي يعطي معامل التوهين في الاستخراج أسفله.","The points are your own readings and the line is the best fit through them: its slope is what gives the attenuation coefficient in the extraction below.")}</p>`;
  }
  if(!ex.ok){
    const miss=[];
    if(!ex.naDone)miss.push(T("حافتا مخروط الخروج","the two edges of the output cone"));
    if(rows.length<4)miss.push(T("أطوال مسجلة بقدراتها: ","recorded lengths with powers: ")+rows.length+T(" من "," of ")+"4");
    if(rows.length>=4&&!ex.fitOk)miss.push(T("خط استخراج صالح من نقاطك","a usable extraction line from your points"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تكتمل البيانات لهذه الخرطوشة. الناقص الآن: ","The extraction unlocks when the data is complete for this cartridge. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;
    return;
  }
  const fit=ex.fit;
  out+=`<h3 style="margin-top:14px">${T("الاستخراج","Extraction")}</h3>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة القطر: الحافة اليمنى ناقص اليسرى = ","Diameter step: right edge minus left edge = ")}<span dir="ltr">${cart.naRec.R.toFixed(1)} − (${cart.naRec.L.toFixed(1)})</span></span><b dir="ltr">D = ${ex.D.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("خطوة نصف القطر: نصف القطر = ","Radius step: half the diameter = ")}<span dir="ltr">${ex.D.toFixed(1)} / 2</span></span><b dir="ltr">r = ${ex.rHat.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("خطوة زاوية القبول: ظلها نصف القطر على المسافة المعلنة = ","Acceptance angle step: its tangent is the radius over the stated distance = ")}<span dir="ltr">atan(${ex.rHat.toFixed(1)} / ${b.Lmm})</span></span><b dir="ltr">θa = ${ex.thHat.toFixed(1)}°</b></div>
     <div class="lab-xrow"><span>${T("خطوة الفتحة العددية: جيب زاوية القبول = ","Numerical aperture step: the sine of the acceptance angle = ")}<span dir="ltr">sin ${ex.thHat.toFixed(1)}°</span></span><b dir="ltr">NA = ${ex.NAhat.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("الفتحة العددية المقبولة","Accepted numerical aperture")}</span><b dir="ltr">NA = ${b.NA.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ الفتحة العددية","Percentage error of the numerical aperture")}</span><b dir="ltr">${ex.naErr.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("ميل خطك في رسم اللوغاريتم","Slope of your line in the log graph")}</span><b dir="ltr">${fit.slope.toFixed(4)} /m</b></div>
     <div class="lab-xrow"><span>${T("خطوة التوهين: عشرة أمثال القيمة المطلقة للميل = ","Attenuation step: ten times the magnitude of the slope = ")}<span dir="ltr">−10 × (${fit.slope.toFixed(4)})</span></span><b dir="ltr">${ex.alHat.toFixed(3)} dB/m</b></div>
     <div class="lab-xrow"><span>${T("معامل التوهين المقبول","Accepted attenuation coefficient")}</span><b dir="ltr">${b.alpha.toFixed(2)} dB/m</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ التوهين","Percentage error of the attenuation")}</span><b dir="ltr">${ex.alErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="fibFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine48=b.carts.map((cc,i2)=>{
    const e2x=fib2Extract(i2===(b.fib||0)?b:Object.assign({},b,{NA:cc.NA,alpha:cc.alpha}),cc);
    return T("الخرطوشة ","Cartridge ")+LAB_FIBRE.carts[i2].tag+": "+(e2x.ok?T("مكتملة، فتحتها ","complete, its aperture ")+e2x.NAhat.toFixed(3)+T(" بخطأ "," with an error of ")+e2x.naErr.toFixed(1)+"%":T("قراءات ","readings ")+((cc.naRec.L!=null?1:0)+(cc.naRec.R!=null?1:0)+cc.rows.length)+"/7");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم الخراطيش: ","Cartridges progress: ")}${sumLine48}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#fibFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست ليفًا ضوئيًا بنفسك بقياسين على الخرطوشة "+tint.tag+". في مرحلة الفتحة العددية حاذيت علامة القياس على حافتي بقعة مخروط الخروج عند المسافة المعلنة "+AR(b.Lmm)+" مليمتر، فجاء قطر مخروطك "+AR(ex.D.toFixed(1))+" مليمتر، وزاوية قبولك "+AR((Math.atan(ex.rHat/b.Lmm)*180/Math.PI).toFixed(1))+" درجة، وفتحتك العددية بجيبها "+AR(ex.NAhat.toFixed(3))+" مقابل المقبولة "+AR(b.NA.toFixed(2))+"، بنسبة خطأ "+AR(ex.naErr.toFixed(1))+"٪. وفي مرحلة التوهين قرأت قدرة الخروج على لوحة القدرة عند "+AR(rows.length)+" أطوال مقطوعة، فرسمت لوغاريتم القدرة مقابل الطول فجاء خطًا ميله "+AR(fit.slope.toFixed(4))+" في المتر، ومعامل توهينك منه "+AR(ex.alHat.toFixed(3))+" ديسيبل في المتر مقابل المقبول "+AR(b.alpha.toFixed(2))+"، بنسبة خطأ "+AR(ex.alErr.toFixed(1))+"٪. الدرس: الانعكاس الكلي الداخلي يحبس الضوء داخل القلب، وزاوية القبول هي بوابته التي تلخصها الفتحة العددية، والتوهين لوغاريتمي لأن كل متر يأخذ الكسر نفسه من القدرة لا مقدارًا ثابتًا، فلا يظهر معدله إلا على رسم لوغاريتمي.",
      "You measured an optical fibre yourself with two measurements, on cartridge "+tint.tag+". In the numerical aperture stage you aligned the marker on the two edges of the output cone spot at the stated distance of "+b.Lmm+" mm, and your cone diameter came out as "+ex.D.toFixed(1)+" mm, your acceptance angle as "+(Math.atan(ex.rHat/b.Lmm)*180/Math.PI).toFixed(1)+" degrees, and your numerical aperture, its sine, as "+ex.NAhat.toFixed(3)+" against the accepted "+b.NA.toFixed(2)+", a percentage error of "+ex.naErr.toFixed(1)+"%. In the attenuation stage you read the output power on the power panel at "+rows.length+" cut lengths, plotted the logarithm of the power against length, and your line had a slope of "+fit.slope.toFixed(4)+" per metre, giving your attenuation coefficient of "+ex.alHat.toFixed(3)+" dB/m against the accepted "+b.alpha.toFixed(2)+" dB/m, a percentage error of "+ex.alErr.toFixed(1)+"%. The lesson: total internal reflection traps the light inside the core, the acceptance angle is its gate, summarized by the numerical aperture, and attenuation is logarithmic because each metre takes the same fraction of the power, not a fixed amount, so its rate only appears on a logarithmic graph.");
    completeExp(session.exp,ex.score,explain);
    if(session._fibPaint)session._fibPaint();
  };
}

/* ---------- Exp 48 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[48]=buildFibreBench;
window.ORB_LAB_48={meta:{id:48,engine:"1.0"},
  mount:function(session){return buildFibreBench(session);},
  paintData:function(session){return paintFibreData(session);},
  extract:fib2Extract,scene:fib2SceneInner,cart:fibreCart,tint:fibreTint,R:fibreR,P:fibreP,FIBRE:LAB_FIBRE};
