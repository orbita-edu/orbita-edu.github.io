/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 48 (optical fibres
   and total internal reflection, aim redesigned 2026-12-11
   on Mohamed's optics audit: the numerical aperture of a
   fibre from the slope of the output cone diameter,
   measured by two hand markers at six screen distances,
   against distance, the acceptance angle whose sine is the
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
const LAB_FIBRE={lens:[5,10,20,30,40],
  LS:[25,40,55,70,85,100], /* screen distance stations, mm */
  NEED_NA:6,  /* counted cone diameter rows the extraction needs */
  TOL:0.5,    /* stated marker alignment tolerance, mm */
  MSTEP:0.1,  /* marker granularity, mm */
  carts:[
 {tag:"A",jack:"#f59e0b",core:"#fde68a"},
 {tag:"B",jack:"#22d3ee",core:"#cffafe"},
 {tag:"C",jack:"#a78bfa",core:"#ede9fe"}]};
function fibreTint(b){return LAB_FIBRE.carts[b.fib||0]||LAB_FIBRE.carts[0];}
function fibreCart(b){return b.carts[b.fib||0];}
/* Per-session reading scatter: the drawn cone radius at a
   station and the panel power at a cut length carry small
   seeded factors, so readings differ student to student
   around the true mean; scene, gate and record agree. */
function fibreR(b,Lmm){return Lmm*b.NA/Math.sqrt(1-b.NA*b.NA)*(1+((typeof orbScatter==="function")?orbScatter("fib48r:"+b.NA+":"+Lmm,0.004):0));}
function fibreP(b,L){const sc=(typeof orbScatter==="function")?orbScatter("fib48p:"+b.alpha+":"+b.P0+":"+L,0.01):0;return Math.round(b.P0*Math.pow(10,-b.alpha*L/10)*(1+sc)*100)/100;}
/* Pure extraction, counted rows only. Stage 1: the cone
   diameter D at screen distance L obeys D = 2 L tan(theta_a),
   so the slope through the origin of D against L is
   2 tan(theta_a) and NA = sin(theta_a). Stage 2 is the
   shipped attenuation slope of log power against length.
   Perfect-learner audit at instrument granularity (markers
   to 0.1 mm at all six stations, powers to 0.01 mW at all
   five lengths), over the whole generator grid, 20000
   seeds (2026-12-14 audit): worst NA error 0.45 percent,
   worst attenuation error 1.62 percent with all five
   lengths counted, inside the standing 3.5 percent
   rule. */
function fib2Extract(b,cart){
  const naRows=(cart.naRows||[]).filter(r=>r.counted);
  const spanL=naRows.length?Math.max.apply(null,naRows.map(r=>r.L))-Math.min.apply(null,naRows.map(r=>r.L)):0;
  let sLD=0,sLL=0;
  naRows.forEach(r=>{sLD+=r.L*r.D;sLL+=r.L*r.L;});
  const slope=sLL?sLD/sLL:null;
  const thHat=slope==null?null:Math.atan(slope/2)*180/Math.PI;
  const NAhat=slope==null?null:Math.sin(Math.atan(slope/2));
  const naErr=NAhat==null?null:Math.abs(NAhat-b.NA)/b.NA*100;
  const naDone=naRows.length>=LAB_FIBRE.NEED_NA&&spanL>=60&&slope>0;
  const rows=cart.rows;
  const lenSpan=rows.length?Math.max.apply(null,rows.map(r=>r.L))-Math.min.apply(null,rows.map(r=>r.L)):0;
  const logRows=rows.map(r=>({x:r.L,y:Math.log10(r.P)}));
  const fit=rows.length>=2?labFit(logRows,"x","y"):null;
  const fitOk=!!fit&&fit.slope<0;
  const alHat=fitOk?-10*fit.slope:null;
  const alErr=fitOk?Math.abs(alHat-b.alpha)/b.alpha*100:null;
  const ok=naDone&&rows.length>=5&&lenSpan>=30&&fitOk;
  const score=ok?orbGradeB(Math.max(naErr,alErr)):null;
  return {naRows:naRows,naCount:naRows.length,spanL:spanL,sLD:sLD,sLL:sLL,slope:slope,
    thHat:thHat,NAhat:NAhat,naErr:naErr,naDone:naDone,
    naPts:naRows.map(r=>({x:r.L,y:r.D})),
    logRows:logRows,fit:fit,fitOk:fitOk,lenSpan:lenSpan,alHat:alHat,alErr:alErr,ok:ok,score:score};
}
/* ---------- Exp 48 flagship scene: a realistic optical
   fibre bench in a 720 x 600 workspace, drawn with the
   shared ORB_OPTICS_KIT from the shell (Optics Realism
   Batch 6, the final optics batch). The stated 650 nm
   laser (engraved with its stated wavelength, red beam
   and housing band to match) stands cabled to its power
   supply at the top left, in the space the retired
   in-scene cartridges tray and targets panel used to take:
   cartridge switching lives in the dock sample popover and
   target and cut-length selection in the glass side menu,
   exposed through session._orbMenuControls with the
   bench's own handlers; the scene shows only the apparatus
   and its instruments. Stage 1: the laser feeds the
   mounted fibre, tinted with its cartridge jacket, whose
   end stands at the protractor stage with the acceptance
   cone drawn to the screen at the stated distance, and
   beside it the front face of the screen with the cone
   disc drawn live from fibreR itself, the printed
   millimetre ruler and the measuring cursor with its
   magnifier ring, dragged by hand in 0.1 mm steps; the
   magnified fibre end face shows core and cladding.
   Stage 2: the same laser launches into the mounted
   cartridge's spool, the output ferrule faces the
   photodetector, and the analog optical power meter reads
   fibreP at the selected cut length to its 0.01 mW least
   count; tapping the meter chooses the power target, as
   before. The analog meter at the top reads the standing
   marker in the cone stage and the output power in the
   attenuation stage. Every value comes from fibreR and
   fibreP, the same formulas the extraction uses. Scene
   drawing only: hit areas, drag mapping, physics, gates
   and scoring live outside this function and are untouched
   (the pointer changes are that the retired tray, targets
   panel, spool tap and cut-length pad tap zones are gone
   with the panels; the dock switches cartridges through
   the bench's own fitCart, published as
   session._orbFitSample, and the side menu drives the
   target and the cut length, wired in the builder below). */
function fib2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="fib2";
  const cart=fibreCart(b),tint=fibreTint(b),on=!!b.power;
  const tgt=b.target||"E";
  const r=fibreR(b,cart.L),col="#ef4444";
  const endX=170,scrX=endX+cart.L*1.1,halfSide=r*1.1,cyS=212;
  const thA=Math.atan(r/cart.L);
  /* ----- protractor stage ticks (geometry unchanged) ----- */
  let prot="";
  for(let d=-25;d<=25;d+=5){
    const a=d*Math.PI/180,c=Math.cos(a),s=Math.sin(a),long=d%25===0||d===0;
    prot+=`<line x1="${(endX+34*c).toFixed(1)}" y1="${(cyS+34*s).toFixed(1)}" x2="${(endX+(long?43:39)*c).toFixed(1)}" y2="${(cyS+(long?43:39)*s).toFixed(1)}" stroke="#aeb9c4" stroke-width="0.8"/>`;
  }
  const arcPt=(rad,ang)=>`${(endX+rad*Math.cos(ang)).toFixed(1)},${(cyS+rad*Math.sin(ang)).toFixed(1)}`;
  prot+=`<path d="M ${arcPt(43,-25*Math.PI/180)} A 43 43 0 0 1 ${arcPt(43,25*Math.PI/180)}" fill="none" stroke="#aeb9c4" stroke-width="0.9"/>`;
  prot+=`<path d="M ${arcPt(27,-thA)} A 27 27 0 0 1 ${arcPt(27,thA)}" fill="none" stroke="#f0b93e" stroke-width="1.4"/>`;
  prot+=`<text x="${(endX+30).toFixed(1)}" y="${(cyS-27*Math.sin(thA)-4).toFixed(1)}" font-size="9.5" font-weight="700" fill="#f0b93e">θa</text>`;
  /* ----- front view ruler (geometry unchanged) ----- */
  const pxMm=1.6,cxF=545,cyF=232,rPx=r*pxMm,mxL=cxF+cart.mkL*pxMm,mxR=cxF+cart.mkR*pxMm,width=cart.mkR-cart.mkL;
  let ruler="";
  for(let v=-45;v<=45;v++){
    const x=cxF+v*pxMm,h=v%10===0?11:(v%5===0?7:4);
    ruler+=`<line x1="${x.toFixed(1)}" y1="316" x2="${x.toFixed(1)}" y2="${316+h}" stroke="#39414b" stroke-width="${v%5===0?1:0.6}"/>`;
    if(v%10===0)ruler+=`<text x="${x.toFixed(1)}" y="340" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${v}</text>`;
  }
  const Pw=fibreP(b,cart.lenSel),glow=2+5*Math.sqrt(Pw/b.P0);
  const meterE=tgt==="E";
  let stations="";
  LAB_FIBRE.LS.forEach(L=>{
    const x=endX+L*1.1,done=(cart.naRows||[]).some(rw=>rw.L===L&&rw.counted);
    stations+=`<line x1="${x.toFixed(1)}" y1="254" x2="${x.toFixed(1)}" y2="262" stroke="${done?"#57c98a":"#f0b93e"}" stroke-width="2"/><text x="${x.toFixed(1)}" y="250" text-anchor="middle" font-size="8" font-weight="700" fill="${done?"#57c98a":"#9fb0bd"}" font-family="ui-monospace,Menlo,Consolas,monospace">${L}</text>`;
  });
  return `
   ${OK.defs(P)}
   <defs><radialGradient id="fib2G"><stop offset="0%" stop-color="${col}" stop-opacity="0.95"/><stop offset="80%" stop-color="${col}" stop-opacity="0.9"/><stop offset="96%" stop-color="${col}" stop-opacity="0.55"/><stop offset="100%" stop-color="${col}" stop-opacity="0.35"/></radialGradient></defs>
   <rect x="0" y="0" width="720" height="600" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="300" rx="350" ry="280" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="520" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="520" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="520" width="720" height="80" fill="url(#${P}-bench)"/>
   <rect x="0" y="520" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:120,y1:94,x2:44,y2:196,sag:30})}
   ${OK.psu({p:P,x:20,y:14,w:150,h:80,on:on,label:"LASER PSU"})}
   ${OK.meter({p:P,x:186,y:14,w:514,h:96,
     value:meterE?Math.max(0,Math.min(90,width)):(on?Pw:0),max:meterE?90:b.P0,
     label:meterE?T("قطر مخروط الخروج بين العلامتين","OUTPUT CONE DIAMETER BETWEEN MARKERS"):T("قدرة الخروج","OUTPUT POWER"),
     zones:meterE?[[0,45,"#3d5a73"],[45,90,"#7a5a1e"]]:[[0,b.P0/2,"#7a5a1e"],[b.P0/2,b.P0,"#2e6b4f"]],
     digital:meterE?"0-90 mm":(on?("0-"+b.P0+" mW"):T("اللوحة مظلمة","PANEL DARK")),
     digCol:meterE||on?"#57e389":"#8b96a1",
     foot:meterE?("L = "+cart.L+" mm"):("L = "+cart.lenSel+" m · P0 = "+b.P0+" mW"),
     footCol:"#f0b93e"})}
   <text x="30" y="152" font-size="11" font-weight="700" fill="#d7dee6">${T("المرحلة 1: الفتحة العددية","Stage 1: numerical aperture")}</text>
   <text x="712" y="140" text-anchor="end" font-size="9.5" fill="#aeb9c4">${T("ليزر 650 nm يغذي الليف، والشاشة عند ","A 650 nm laser feeds the fibre, the screen at ")}L = ${cart.L} mm</text>
   <rect x="16" y="262" width="348" height="10" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   <rect x="16" y="272" width="348" height="12" fill="url(#${P}-foam)"/>
   ${on?`<polygon points="${endX},${cyS-3} ${scrX.toFixed(1)},${(cyS-halfSide).toFixed(1)} ${scrX.toFixed(1)},${(cyS+halfSide).toFixed(1)} ${endX},${cyS+3}" fill="${col}" opacity="0.14"/>`:""}
   ${on?OK.beam({x1:endX,y1:cyS,x2:scrX,y2:cyS,color:col,w:1.6}):""}
   <path d="M ${endX} ${cyS} L ${arcPt(48,-25*Math.PI/180)} A 48 48 0 0 1 ${arcPt(48,25*Math.PI/180)} Z" fill="url(#${P}-foam)" opacity=".55" stroke="#4a545f" stroke-width=".9"/>
   ${prot}
   ${OK.fibreLead({d:`M76 ${cyS} C 102 ${cyS-34}, 132 ${cyS-34}, 148 ${cyS-10}`,jack:tint.jack,core:tint.core})}
   ${OK.laser({p:P,x:14,y:cyS,len:66,h:40,on:on,color:col,band:col,label:"650 nm",baseY:262})}
   ${OK.stem({p:P,x:156,y0:220,y1:262})}
   <rect x="148" y="${cyS-8}" width="16" height="16" rx="2" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   <ellipse cx="${endX}" cy="${cyS}" rx="2.6" ry="6.4" fill="${tint.jack}" stroke="#0e1114" stroke-width="0.8"/>
   <ellipse cx="${endX}" cy="${cyS}" rx="1.2" ry="3.2" fill="${tint.core}"/>
   <text x="156" y="188" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("طرف الليف","fibre end")}</text>
   ${stations}
   ${OK.screen({p:P,x:scrX+12,axisY:cyS,w:24,h:88,stemY:262,imgH:0})}
   <text x="${(scrX+30).toFixed(1)}" y="${cyS+4}" font-size="9.5" fill="#aeb9c4">${T("الشاشة","screen")}</text>
   <text x="${scrX.toFixed(1)}" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f0b93e" stroke="#14181d" stroke-width="3" paint-order="stroke" dir="ltr">L = ${cart.L} mm</text>
   <g>
     <circle cx="330" cy="166" r="17" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
     <circle cx="330" cy="166" r="11" fill="${tint.jack}" stroke="#0e1114" stroke-width="1"/>
     <circle cx="330" cy="166" r="5" fill="${tint.core}"/>
     <path d="M 320 157 A 13 13 0 0 1 334 154" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round"/>
     <text x="322" y="196" text-anchor="middle" font-size="8.5" fill="#aeb9c4">${T("وجه الطرف: قلب وغلاف","end face: core + cladding")}</text>
   </g>
   ${OK.screenFace({p:P,x:378,y:148,w:334,h:196,face:{x:390,y:160,w:310,h:150},faceCol:"#0b1a21"})}
   <text x="392" y="250" text-anchor="middle" transform="rotate(-90 392 250)" font-size="9.5" font-weight="700" fill="#9fd8bb">${T("الشاشة من الأمام","Screen, front view")}</text>
   ${on?`<circle cx="545" cy="232" r="${rPx.toFixed(1)}" fill="url(#fib2G)"/><circle cx="545" cy="232" r="${rPx.toFixed(1)}" fill="none" stroke="#fca5a5" stroke-width="1.3"/>`:`<text x="545" y="237" text-anchor="middle" font-size="13" font-weight="700" fill="#54707c">${T("الليزر مطفأ","LASER OFF")}</text>`}
   <rect x="453" y="314" width="184" height="14" fill="url(#${P}-brushed)" stroke="#0e1114" stroke-width=".8"/>
   ${ruler}
   ${OK.measuringCursor({p:P,x:mxL,top:154,bottom:330,col:"#f0b93e",ringY:232,ringR:16,selected:meterE&&cart.selMk==="L",rot:cart.mkL*24})}
   ${OK.measuringCursor({p:P,x:mxR,top:154,bottom:330,col:"#2dd4a7",ringY:232,ringR:16,selected:meterE&&cart.selMk==="R",rot:cart.mkR*24})}
   <text x="545" y="360" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4" dir="ltr">L = ${cart.L} mm</text>
   <text x="545" y="380" text-anchor="middle" font-size="9" fill="#8b96a1">${T("مسطرة الشاشة: تدريج 1 mm، وتُقرأ المواضع لأقرب 0.1 mm","Screen ruler: 1 mm graduations, positions read to the nearest 0.1 mm")}</text>
   <text x="30" y="404" font-size="11" font-weight="700" fill="#d7dee6">${T("المرحلة 2: التوهين","Stage 2: attenuation")}</text>
   <text x="690" y="404" text-anchor="end" font-size="9.5" fill="#aeb9c4">${T("القدرة المدخلة المعلنة ","Stated launched power ")}P0 = ${b.P0} mW</text>
   <rect x="20" y="492" width="680" height="8" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   <rect x="20" y="500" width="680" height="12" fill="url(#${P}-foam)"/>
   ${OK.fibreLead({d:"M86 448 L160 448",jack:tint.jack,core:tint.core})}
   ${OK.fibreLead({d:"M300 448 L420 448",jack:tint.jack,core:tint.core})}
   ${OK.laser({p:P,x:20,y:448,len:66,h:38,on:on,color:col,band:col,label:"650 nm",baseY:492})}
   ${OK.fibreSpool({p:P,x:230,y:448,r:46,jack:tint.jack,core:tint.core,tag:tint.tag})}
   <rect x="420" y="441" width="13" height="14" rx="2" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   <ellipse cx="433" cy="448" rx="2.4" ry="5.8" fill="${tint.jack}" stroke="#0e1114" stroke-width="0.8"/>
   <ellipse cx="433" cy="448" rx="1.1" ry="2.9" fill="${tint.core}"/>
   ${OK.photodetector({p:P,x:462,y:448,on:on,color:"#57c98a",label:"Si PD",stemY:492})}
   ${on?`<circle cx="446" cy="448" r="${glow.toFixed(1)}" fill="${col}" opacity=".9"/>`:`<circle cx="446" cy="448" r="2.4" fill="#64748b"/>`}
   <text x="462" y="508" text-anchor="middle" font-size="9" fill="#aeb9c4">${T("الخروج","output")}</text>
   ${OK.meter({p:P,x:486,y:416,w:214,h:72,value:on?Pw:0,max:b.P0,
     label:T("القدرة الضوئية","OPTICAL POWER"),
     zones:[[0,b.P0/2,"#7a5a1e"],[b.P0/2,b.P0,"#2e6b4f"]],
     digital:on?("0-"+b.P0+" mW"):"OFF",digCol:on?"#7dd3fc":"#8b96a1",
     foot:"LC 0.01 · L = "+cart.lenSel+" m",footCol:"#aeb9c4"})}
   <text x="593" y="512" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("أصغر قراءة ","least count ")}0.01 mW${T(" · الطول المختار "," · selected length ")}${cart.lenSel} m</text>
   <g>
     <rect x="60" y="548" width="150" height="24" rx="5" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="60" y="548" width="150" height="3" fill="#ffffff" opacity=".14"/>
     <rect x="78" y="538" width="86" height="10" rx="4" fill="url(#${P}-aluFace)" stroke="#0e1114" stroke-width="1"/>
     ${OK.knob({p:P,x:188,y:560,r:9,rot:cart.lenSel*9})}
     ${OK.plate({x:135,y:588,w:128,h:15,label:T("قاطع الليف","FIBRE CLEAVER"),fs:8.5})}
   </g>
   ${OK.equipCase({p:P,x:520,y:532,w:170,h:52,title:T("موصلات","CONNECTORS")})}
   ${[556,605,654].map(cx=>`<rect x="${cx-13}" y="556" width="26" height="12" rx="3" fill="url(#${P}-steel)" stroke="#0e1114" stroke-width=".9"/><ellipse cx="${cx+13}" cy="562" rx="2.2" ry="4.6" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width=".7"/>`).join("")}
   <text x="360" y="584" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("ليف مقطوع بطول ","Cut fibre of length ")}${cart.lenSel} m${T("، والخرطوشة "," , cartridge ")}${tint.tag}${T(" مركّبة"," mounted")}</text>`;
}
function buildFibreBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate benches saved by earlier builds into the
     redesigned shape, preserving each cartridge's hidden
     values and its recorded powers; the old single-distance
     cone edges do not convert into a diameter table, so
     that table starts empty. */
  if(!Array.isArray(b.carts)){
    const vals=Array.isArray(b.fibres)&&b.fibres.length===3?b.fibres:[{NA:b.NA,alpha:b.alpha},{NA:(20+2*ri(0,10))/100,alpha:(15+ri(0,20))/100},{NA:(20+2*ri(0,10))/100,alpha:(15+ri(0,20))/100}];
    b.carts=vals.map(v=>({NA:v.NA,alpha:v.alpha,naRows:[],rows:[],L:25,mkL:-6.0,mkR:6.0,selMk:"L",lenSel:5}));
    const cur=b.carts[b.fib||0];
    if(Array.isArray(session.rows))cur.rows=session.rows.map(r=>({L:r.L,P:r.P}));
    if(b.lenSel!=null)cur.lenSel=b.lenSel;
    delete b.fibres;delete b.naRec;delete b.edge;delete b.marker;delete b.lenSel;delete b.tab;
  }
  b.carts.forEach(c=>{
    if(!Array.isArray(c.naRows))c.naRows=[];
    if(!Array.isArray(c.rows))c.rows=[];
    if(c.L==null||LAB_FIBRE.LS.indexOf(c.L)<0)c.L=25;
    if(c.mkL==null)c.mkL=-6.0;
    if(c.mkR==null)c.mkR=6.0;
    if(!c.selMk)c.selMk="L";
    if(c.lenSel==null)c.lenSel=5;
    delete c.naRec;delete c.edge;delete c.marker;
  });
  delete b.Lmm;
  if(b.power===undefined)b.power=false;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(b.target!=="E"&&b.target!=="P")b.target="E";
  const cur0=fibreCart(b);b.NA=cur0.NA;b.alpha=cur0.alpha;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="fibState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="fibScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تجربة الليف الضوئي: اضغط جسم الليزر للطاقة، واسحب الشاشة بين محطات المسافة من 25 إلى 100 مليمتر، واسحب علامتي القياس بيدك على حافتي قرص مخروط الخروج في منظر الشاشة الأمامي وسجّل القطر عند كل مسافة، واضغط لوحة القدرة لاختيار هدف القدرة، وبدّل الخرطوشة من قائمة العينات في الدوك واختر المرحلة والمسافة والعلامة والطول المقطوع من القائمة الجانبية، واستخدم الأسهم لتحريك العلامة","The optical fibre workspace: tap the laser body for power, drag the screen between the distance stations from 25 to 100 millimetres, drag the two measuring markers by hand onto the two edges of the output cone disc in the front view of the screen and record the diameter at each distance, tap the power meter to choose the power target, switch the cartridge from the dock sample popover and choose the stage, distance, marker and cut length in the side menu, and use the arrow keys to move the marker")}"><svg id="fib2Svg" viewBox="0 0 720 600" role="img" aria-label="${T("منصة ليف ضوئي واقعية: ليزر 650 nm موصول بمصدر طاقته يغذي طرف ليف عند مرحلة منقلة مدرجة بمخروط القبول وشاشة منزلقة بين محطات مسافة معلّمة، ومنظر أمامي للشاشة بقرص مخروط الخروج ومسطرة مليمترية وعلامتي قياس، وبكرة الليف المركّبة وكاشف ضوئي وعداد قدرة ضوئية أنالوج، وعداد أنالوج علوي","A realistic optical fibre bench: a 650 nm laser cabled to its power supply feeding a fibre end at a graduated protractor stage with the acceptance cone and a screen sliding between marked distance stations, a front view of the screen with the output cone disc, a millimetre ruler and two measuring markers, the mounted fibre spool, a photodetector and an analog optical power meter, and an analog meter above")}"></svg></div>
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
    const cnt=ex.naCount+cart.rows.length;
    const tb=q("#fibTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+cnt+")";
    const rb=q("#fibRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :b.target==="P"?T("تسجيل القدرة عند هذا الطول (قراءة اللوحة الواقفة الآن)","Record the power at this length (the standing panel reading)")
      :T("تسجيل قطر المخروط عند هذه المسافة","Record the cone diameter at this distance");
    const stx=q("#fibState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id48=T("خرطوشة الليف ","fibre cartridge ")+tint.tag+"/3";
        const rec48=T("اتسجل: أقطار محسوبة ","Recorded: counted diameters ")+ex.naCount+"/"+LAB_FIBRE.NEED_NA+T(" · قدرات "," · powers ")+cart.rows.length+"/5"+T(" · خراطيش مكتملة "," · completed cartridges ")+done+"/3.";
        let step48,nxt48;
        if(ex.ok){
          step48=T("الخطوة: ","Step: ")+id48+T(": جدولاها مكتملان والرسمان والاستخراج مفتوحون.",": its two tables are complete and the graphs and extraction are open.");
          nxt48=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(!b.power){
          step48=T("الخطوة: ","Step: ")+id48+T(" · الليزر مطفأ ولوحة القدرة مظلمة."," · the laser is off and the power panel is dark.");
          nxt48=T("شغّل الليزر بضغط جسمه في المشهد.","Switch the laser on by tapping its body in the scene.");
        }else if(b.target==="P"){
          step48=T("الخطوة: ","Step: ")+id48+T(" · الطول المقطوع المختار "," · the selected cut length is ")+cart.lenSel+" m"+T("، اقرأ قدرة اللوحة على إبرة العداد واكتبها عند التسجيل.",", read the panel power on the meter needle and type it when recording.");
          nxt48=T("سجّل قدرة الخروج عند هذا الطول، وكرر عند بقية الأطوال: أربعة على الأقل، فميل خط لوغاريتم القدرة يعطي التوهين.","Record the output power at this length, and repeat at the remaining lengths: at least four, for the slope of the log power line gives the attenuation.");
        }else{
          step48=T("الخطوة: ","Step: ")+id48+T(" · الشاشة عند "," · the screen stands at ")+"L = "+cart.L+" mm"+T("، اقرأ العلامتين على مسطرة الشاشة واكتب القطر عند التسجيل.",", read the two markers on the screen ruler and type the diameter when recording.");
          nxt48=T("حاذِ العلامتين على الحافة الخارجية لقرص مخروط الخروج وسجّل القطر، ثم اسحب الشاشة إلى محطة المسافة التالية وكرر حتى ستة أقطار محسوبة على الأقل، فميل خط القطر ضد المسافة يعطي الفتحة العددية.","Align the two markers on the outer edge of the output cone disc and record the diameter, then drag the screen to the next distance station and repeat until at least six counted diameters, for the slope of the line of diameter against distance gives the numerical aperture.");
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
    hint.textContent=T("ركّبت خرطوشة الليف ","You fitted fibre cartridge ")+LAB_FIBRE.carts[i].tag+T(": أقطارها وقدراتها المحفوظة كما تركتها بالضبط، وتغيّر المخروط والبقعة والقدرات كلها إلى قيم هذا الليف. قراءات الخراطيش الأخرى محفوظة كما هي ولا تتداخل أبدًا."," : its preserved diameters and powers are exactly as you left them, and the cone, the spot and every power moved to the values of this fibre. The readings of the other cartridges are preserved exactly as they are and never mix.");
  };
  session._orbFitSample=fitCart;
  session._orbMenuControls=()=>{
    const cart=fibreCart(b),tint=fibreTint(b),ex=fib2Extract(b,cart);
    return [
      {title:T("المرحلة","Stage"),
       options:[
         {label:T("قطر مخروط الخروج عند مسافة","Output cone diameter at a distance"),
          sub:"L = "+cart.L+" mm · "+T("محسوب ","counted ")+ex.naCount+"/"+LAB_FIBRE.NEED_NA,
          on:b.target==="E"},
         {label:T("قدرة الخروج عند طول مقطوع","Output power at a cut length"),
          sub:cart.lenSel+" m"+(b.power?"":T(" · اللوحة مظلمة"," · panel dark")),
          on:b.target==="P"}],
       pick:i=>{
         if(session.finished)return;
         const k=i===0?"E":"P";
         if(k!==b.target){b.target=k;paintAll();}
       }},
      {title:T("مسافة الشاشة L","Screen distance L"),
       options:LAB_FIBRE.LS.map(L=>({label:L+" mm",
         sub:cart.naRows.some(r=>r.L===L&&r.counted)?T("قطرها محسوب","diameter counted"):cart.naRows.some(r=>r.L===L)?T("مستبعد: أعد المحاذاة","excluded: realign"):"",
         on:cart.L===L})),
       pick:i=>{if(session.finished)return;cart.L=LAB_FIBRE.LS[i];b.target="E";paintAll();}},
      {title:T("علامة القياس","Measuring marker"),
       options:[
         {label:T("العلامة اليسرى","Left marker"),sub:T("على مسطرة الشاشة","on the screen ruler"),on:cart.selMk==="L"},
         {label:T("العلامة اليمنى","Right marker"),sub:T("على مسطرة الشاشة","on the screen ruler"),on:cart.selMk==="R"}],
       pick:i=>{if(session.finished)return;cart.selMk=i===0?"L":"R";b.target="E";paintAll();}},
      {title:T("الطول المقطوع","Cut length"),
       options:LAB_FIBRE.lens.map(L=>({
         label:L+" m",
         sub:cart.rows.some(rw=>rw.L===L)?T("قدرتها مسجلة ✓","power recorded ✓"):T("لم تُسجّل بعد","not recorded yet"),
         on:cart.lenSel===L})),
       pick:i=>{
         if(session.finished)return;
         cart.lenSel=LAB_FIBRE.lens[i];b.target="P";paintAll();
       }},
      {title:T("الخرطوشة المركّبة","Mounted cartridge"),
       lines:[T("خرطوشة الليف ","Fibre cartridge ")+tint.tag+"/3",
         "L = "+cart.L+" mm · P0 = "+b.P0+" mW",
         T("أقطار محسوبة ","Counted diameters ")+ex.naCount+"/"+LAB_FIBRE.NEED_NA+T(" · قدرات "," · powers ")+cart.rows.length+"/5"]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#fibTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#fibTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/600);
    const ox=(r.width-720*s)/2,oy=(r.height-600*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const setMarker=(side,x)=>{
    const cart=fibreCart(b);
    const v=Math.max(-45,Math.min(45,Math.round(((x-545)/1.6)*10)/10));
    if(side==="L")cart.mkL=v;else cart.mkR=v;
    cart.selMk=side;b.target="E";
  };
  const nearestL=x=>{
    const raw=(x-170)/1.1;let best=LAB_FIBRE.LS[0];
    LAB_FIBRE.LS.forEach(L=>{if(Math.abs(L-raw)<Math.abs(best-raw))best=L;});
    return best;
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),cart=fibreCart(b);
    if((p.x>=14&&p.x<=100&&p.y>=170&&p.y<=264)||(p.x>=24&&p.x<=90&&p.y>=412&&p.y<=490)){
      b.power=!b.power;
      hint.textContent=b.power
        ?T("يعمل الليزر: مخروط الخروج وبقعته ظاهران ولوحة القدرة مضيئة، ويمكنك القياس والتسجيل.","The laser is on: the output cone and its spot are showing and the power panel is lit, and you can measure and record.")
        :T("أُطفئ الليزر: لا مخروط ولا بقعة ولوحة القدرة مظلمة، والتسجيل مرفوض حتى تشغّله من جديد. قراءاتك المسجلة محفوظة كما هي.","The laser is off: no cone, no spot and the power panel is dark, and recording is refused until you switch it on again. Your recorded readings are kept as they are.");
      paintAll();
      return;
    }
    const scrX=170+cart.L*1.1;
    if(p.x>=scrX-8&&p.x<=scrX+44&&p.y>=150&&p.y<=274){
      drag={role:"screen",pid:e.pointerId,off:p.x-scrX};b.target="E";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();
      return;
    }
    if(p.x>=180&&p.x<=340&&p.y>=240&&p.y<=274){
      cart.L=nearestL(p.x);b.target="E";paintAll();
      return;
    }
    if(p.x>=390&&p.x<=700&&p.y>=148&&p.y<=344){
      const xL=545+cart.mkL*1.6,xR=545+cart.mkR*1.6;
      const side=Math.abs(p.x-xL)<=Math.abs(p.x-xR)?"L":"R";
      drag={role:"marker",side:side,pid:e.pointerId,off:p.x-(side==="L"?xL:xR)};
      cart.selMk=side;b.target="E";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(p.x>=486&&p.x<=700&&p.y>=416&&p.y<=488){
      if(b.target!=="P"){b.target="P";paintAll();}
      return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    const p=svgPt(e),cart=fibreCart(b);
    if(drag.role==="marker"){setMarker(drag.side,p.x-drag.off);paintSoon();}
    else if(drag.role==="screen"){cart.L=nearestL(p.x-drag.off);paintSoon();}
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    if(e&&e.type==="pointerup"){
      const p=svgPt(e),cart=fibreCart(b);
      if(drag.role==="marker")setMarker(drag.side,p.x-drag.off);
      else if(drag.role==="screen")cart.L=nearestL(p.x-drag.off);
    }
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
    const cart=fibreCart(b),d=up?1:-1;
    if(e.shiftKey){
      const i=LAB_FIBRE.LS.indexOf(cart.L);
      cart.L=LAB_FIBRE.LS[Math.max(0,Math.min(LAB_FIBRE.LS.length-1,i+d))];
    }else{
      const key=cart.selMk==="L"?"mkL":"mkR";
      cart[key]=Math.max(-45,Math.min(45,Math.round((cart[key]+d*0.1)*10)/10));
    }
    b.target="E";
    paintAll();
  });
  q("#fibRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const cart=fibreCart(b);
    if(!b.power){hint.textContent=T("الليزر مطفأ: لا بقعة تُقاس ولا قدرة تُقرأ. شغّل الليزر بضغط جسمه في المشهد أولًا.","The laser is off: there is no spot to measure and no power to read. Switch the laser on by tapping its body in the scene first.");return;}
    if(b.target==="P"){
      typeRec([{title:"Output power P",unit:"mW",min:0.01,max:10,_true:fibreP(b,cart.lenSel),
        hint:T("اقرأ إبرة عداد القدرة واكتب قدرة الخروج بنفسك؛ تتسجل كما كتبتها.","Read the power meter needle and type the output power yourself; recorded as typed.")}],
      function(vals){
      const P=vals[0];
      const ix=cart.rows.findIndex(r=>r.L===cart.lenSel);
      if(ix>=0)cart.rows.splice(ix,1,{L:cart.lenSel,P:P});else cart.rows.push({L:cart.lenSel,P:P});
      cart.rows.sort((x,y)=>x.L-y.L);
      paintAll();
      hint.textContent=T("سُجّلت القدرة في جدول هذه الخرطوشة. اختر الطول المقطوع التالي من القائمة الجانبية وسجّل قدرته.","Power recorded in the table of this cartridge. Choose the next cut length in the side menu and record its power.");
      });
      return;
    }
    typeRec([{title:"Cone diameter D",unit:"mm",min:0.1,max:90,_true:Math.round((cart.mkR-cart.mkL)*10)/10,
      hint:T("اقرأ العلامتين على مسطرة الشاشة واكتب قطر المخروط بنفسك؛ يتسجل كما كتبته.","Read the two markers on the screen ruler and type the cone diameter yourself; recorded as typed.")}],
    function(vals){
    const D=vals[0];
    const trueR=fibreR(b,cart.L);
    const cause=cart.mkR<=cart.mkL?"crossed"
      :(Math.abs(cart.mkL+trueR)>LAB_FIBRE.TOL||Math.abs(cart.mkR-trueR)>LAB_FIBRE.TOL)?"align":null;
    const row={L:cart.L,D:D,mkL:cart.mkL,mkR:cart.mkR,counted:!cause,cause:cause};
    const ix=cart.naRows.findIndex(r=>r.L===cart.L);
    if(ix>=0)cart.naRows[ix]=row;else cart.naRows.push(row);
    cart.naRows.sort((a,c)=>a.L-c.L);
    paintAll();
    const ex=fib2Extract(b,cart);
    if(cause==="crossed")hint.textContent=T("العلامتان متقاطعتان: العلامة اليمنى يجب أن تقف يمين اليسرى على حافة قرص المخروط اليمنى. القياس مستبعد من ميل الفتحة العددية.","The markers are crossed: the right marker must stand to the right of the left one, on the right edge of the cone disc. The row is excluded from the numerical aperture slope.");
    else if(cause==="align")hint.textContent=T("علامة خارج حافة قرص المخروط: حاذِ كل علامة على الحافة الخارجية للقرص حيث تنتهي حلقته بالضبط، فالقطر المقاس الآن ليس قطر المخروط. القياس مستبعد من ميل الفتحة العددية.","A marker stands off the edge of the cone disc: align each marker exactly on the outer edge of the disc, where its rim ring ends, for the diameter measured now is not the cone diameter. The row is excluded from the numerical aperture slope.");
    else hint.textContent=ex.naDone
      ?T("سُجّل القطر عند L = "+cart.L+" mm واكتمل جدول الأقطار: رسم D ضد L مفتوح.","Diameter recorded at L = "+cart.L+" mm and the diameter table is complete: the graph of D against L is open.")
      :T("سُجّل القطر "+D.toFixed(1)+" mm عند L = "+cart.L+" mm (أقطار محسوبة "+ex.naCount+" من "+LAB_FIBRE.NEED_NA+"). اسحب الشاشة إلى محطة المسافة التالية وحاذِ العلامتين وكرر.","Diameter "+D.toFixed(1)+" mm recorded at L = "+cart.L+" mm (counted diameters "+ex.naCount+" of "+LAB_FIBRE.NEED_NA+"). Drag the screen to the next distance station, align the two markers and repeat.");
    });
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
  let th=`<p class="small" style="margin:8px 0 0">${T("جدولا خرطوشة الليف ","Tables of fibre cartridge ")}<b>${tint.tag}</b>${T(". علامتا الشاشة تُقرآن لأقرب "," . The two screen markers are read to the nearest ")}<b dir="ltr">0.1 mm</b>${T(" ولوحة القدرة أصغر قراءة لها "," and the power panel has a least count of ")}<b dir="ltr">0.01 mW</b>${T("، وكل قيمة في الجدول هي القيمة الواقفة نفسها لحظة التسجيل. فتحة هذه الخرطوشة وتوهينها مخفيان. الاستخراج يحتاج ستة أقطار مخروط محسوبة بمدى مسافة 60 mm على الأقل، وقدرات عند الأطوال الخمسة كلها بمدى طول 30 m على الأقل."," , and every value in the table is the standing value itself at the moment of recording. The aperture and attenuation of this cartridge are hidden. The extraction needs six counted cone diameters spanning at least 60 mm of distance, and powers at all five lengths spanning at least 30 m.")}</p>`;
  th+=`<h3 style="margin-top:14px">${T("قطر مخروط الخروج ضد مسافة الشاشة","Output cone diameter against screen distance")}</h3>
   <table class="tt"><thead><tr><th>${T("مسافة الشاشة L (mm)","Screen distance L (mm)")}</th><th>${T("العلامة اليسرى (mm)","Left marker (mm)")}</th><th>${T("العلامة اليمنى (mm)","Right marker (mm)")}</th><th>${T("قطر المخروط D (mm)","Cone diameter D (mm)")}</th><th>${T("الحالة","Status")}</th></tr></thead><tbody>`;
  if(!cart.naRows.length)th+=`<tr><td colspan="5">${T("لا أقطار بعد: حاذِ العلامتين على حافتي قرص المخروط وسجّل عند كل محطة مسافة.","No diameters yet: align the two markers on the two edges of the cone disc and record at each distance station.")}</td></tr>`;
  cart.naRows.forEach(r=>{
    const stat=r.counted?T("محسوب","counted"):r.cause==="crossed"?T("مستبعد: علامتان متقاطعتان","excluded: markers crossed"):T("مستبعد: علامة خارج حافة القرص","excluded: a marker off the disc edge");
    th+=`<tr><td dir="ltr">${r.L}</td><td dir="ltr">${r.mkL.toFixed(1)}</td><td dir="ltr">${r.mkR.toFixed(1)}</td><td dir="ltr">${r.D.toFixed(1)}</td><td>${stat}</td></tr>`;
  });
  th+=`</tbody></table>`;
  if(rows.length){
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.L}</td><td dir="ltr">${r.P.toFixed(2)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    th+=`<h3 style="margin-top:14px">${T("جدول القدرة","Power table")}</h3>
   <table class="tt"><thead><tr><th>${T("طول الليف L (m)","Fibre length L (m)")}</th><th>${T("قدرة الخروج P (mW)","Output power P (mW)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if((cart.naRows.length||rows.length)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="fibClearCart" style="margin-top:8px;min-height:44px">${T("مسح قراءات هذه الخرطوشة والبدء من جديد","Clear the readings of this cartridge and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{rows.splice(+x.dataset.i,1);if(session._fibPaint)session._fibPaint();};});
  const clrC=pT.querySelector("#fibClearCart");
  if(clrC)clrC.onclick=()=>{cart.naRows=[];cart.rows=[];if(session._fibPaint)session._fibPaint();};
  /* ----- graphs and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسمان والاستخراج","Graphs and extraction")} · ${T("الخرطوشة ","cartridge ")}${tint.tag}${T(" : قطر المخروط ضد المسافة وميله الفتحة العددية، ولوغاريتم قدرة الخروج ضد الطول وميله التوهين"," : cone diameter against distance, its slope the numerical aperture, and logarithm of the output power against length, its slope the attenuation")}</h3>`;
  if(ex.naPts.length){
    out+=labPlot12(ex.naPts,{prefix:"fibNA",aria:T("رسم قطر مخروط الخروج المحسوب مقابل مسافة الشاشة من قراءاتك، مع خط القانون المار بالأصل وميله ضعف ظل زاوية القبول","Graph of your counted output cone diameter against screen distance, from your own readings, with the line of the law through the origin whose slope is twice the tangent of the acceptance angle"),xTitle:T("مسافة الشاشة L (mm)","Screen distance L (mm)"),yTitle:T("قطر المخروط D (mm)","Cone diameter D (mm)"),xMin:0,xMax:110,yMin:0,fit:(ex.naDone&&ex.slope)?{slope:ex.slope,inter:0}:null,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("النقاط أقطارك المحسوبة عند محطات المسافة، والخط خط القانون المار بالأصل لأن قطر المخروط يتناسب مع المسافة: ميله ضعف ظل زاوية القبول، ومنه الفتحة العددية في الاستخراج أسفله.","The points are your counted diameters at the distance stations, and the line is the line of the law through the origin because the cone diameter is proportional to the distance: its slope is twice the tangent of the acceptance angle, and from it comes the numerical aperture in the extraction below.")}</p>`;
  }
  if(rows.length>=1){
    out+=labPlot12(ex.logRows,{prefix:"fibLog",aria:T("رسم لوغاريتم قدرة الخروج مقابل طول الليف من قراءاتك","Graph of the logarithm of the output power against fibre length from your readings"),xTitle:T("طول الليف L (m)","Fibre length L (m)"),yTitle:T("log10 P (بالملي واط)","log10 P (P in mW)"),xMin:0,xMax:40,yMin:-1,yMax:1.5,fit:(rows.length>=5&&ex.lenSpan>=30&&ex.fit)?{slope:ex.fit.slope,inter:ex.fit.inter}:null,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
    out+=`<p class="small" style="margin:6px 0 0">${T("النقاط قراءاتك أنت، والخط خط أفضل مطابقة يمر بها: ميله هو الذي يعطي معامل التوهين في الاستخراج أسفله.","The points are your own readings and the line is the best fit through them: its slope is what gives the attenuation coefficient in the extraction below.")}</p>`;
  }
  if(!ex.ok){
    const miss=[];
    if(!ex.naDone)miss.push(T("أقطار محسوبة ","counted diameters ")+ex.naCount+"/"+LAB_FIBRE.NEED_NA+T(" بمدى "," spanning ")+ex.spanL+" mm");
    if(rows.length<5||ex.lenSpan<30)miss.push(T("أطوال مسجلة بقدراتها: ","recorded lengths with powers: ")+rows.length+T(" من "," of ")+"5"+T(" بمدى طول "," spanning ")+ex.lenSpan+T(" m من 30 m على الأقل"," m of at least 30 m"));
    if(rows.length>=5&&ex.lenSpan>=30&&!ex.fitOk)miss.push(T("خط استخراج صالح من نقاطك","a usable extraction line from your points"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين يكتمل الجدولان لهذه الخرطوشة. الناقص الآن: ","The extraction opens when both tables are complete for this cartridge. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;
    return;
  }
  const fit=ex.fit;
  out+=`<h3 style="margin-top:14px">${T("الاستخراج","Extraction")}</h3>
   <div class="lab-extract">`;
  ex.naRows.forEach((r,i)=>{
    out+=`<div class="lab-xrow"><span>${T("نقطة القطر ","Diameter point ")}${i+1}${T(": عند L = "," : at L = ")}${r.L} mm${T(" علامتاك عند "," your markers stood at ")}${r.mkL.toFixed(1)} / ${r.mkR.toFixed(1)} mm</span><b dir="ltr">D = ${r.D.toFixed(1)} mm, L·D = ${(r.L*r.D).toFixed(0)}, L² = ${r.L*r.L}</b></div>`;
  });
  out+=`<div class="lab-xrow"><span>${T("ميل خط القطر ضد المسافة المار بالأصل، وهو ضعف ظل زاوية القبول لأن D تساوي 2L في ظل θa","The slope of the line of diameter against distance through the origin, which is twice the tangent of the acceptance angle because D equals 2L times tan theta_a")}</span><b dir="ltr">slope = Σ(L·D)/Σ(L²) = ${ex.sLD.toFixed(0)} / ${ex.sLL} = ${ex.slope.toFixed(4)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة زاوية القبول: ظلها نصف الميل","Acceptance angle step: its tangent is half the slope")}</span><b dir="ltr">θa = atan(${(ex.slope/2).toFixed(4)}) = ${ex.thHat.toFixed(1)}°</b></div>
     <div class="lab-xrow"><span>${T("خطوة الفتحة العددية: جيب زاوية القبول","Numerical aperture step: the sine of the acceptance angle")}</span><b dir="ltr">NA = sin ${ex.thHat.toFixed(1)}° = ${ex.NAhat.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("الفتحة العددية المقبولة ونسبة خطأ فتحتك","Accepted numerical aperture and the percentage error of your aperture")}</span><b dir="ltr">NA = ${b.NA.toFixed(2)} · ${ex.naErr.toFixed(2)}%</b></div>
     <div class="lab-xrow"><span>${T("ميل خطك في رسم اللوغاريتم","Slope of your line in the log graph")}</span><b dir="ltr">${fit.slope.toFixed(4)} /m</b></div>
     <div class="lab-xrow"><span>${T("خطوة التوهين: عشرة أمثال القيمة المطلقة للميل = ","Attenuation step: ten times the magnitude of the slope = ")}<span dir="ltr">−10 × (${fit.slope.toFixed(4)})</span></span><b dir="ltr">${ex.alHat.toFixed(3)} dB/m</b></div>
     <div class="lab-xrow"><span>${T("معامل التوهين المقبول ونسبة خطأ توهينك","Accepted attenuation coefficient and the percentage error of your attenuation")}</span><b dir="ltr">${b.alpha.toFixed(2)} dB/m · ${ex.alErr.toFixed(2)}%</b></div>
   </div>
   <button class="btn primary block" id="fibFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine48=b.carts.map((cc,i2)=>{
    const e2x=fib2Extract(i2===(b.fib||0)?b:Object.assign({},b,{NA:cc.NA,alpha:cc.alpha}),cc);
    return T("الخرطوشة ","Cartridge ")+LAB_FIBRE.carts[i2].tag+": "+(e2x.ok?T("مكتملة، فتحتها ","complete, its aperture ")+e2x.NAhat.toFixed(3)+T(" بخطأ "," with an error of ")+e2x.naErr.toFixed(2)+"%":T("أقطار ","diameters ")+e2x.naCount+"/"+LAB_FIBRE.NEED_NA+T(" · قدرات "," · powers ")+cc.rows.length+"/5");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم الخراطيش: ","Cartridges progress: ")}${sumLine48}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#fibFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:48,rows:ex.naRows.map(r=>[r.L,r.D]),cols:{L:["مسافة الشاشة L (mm)","Screen distance L (mm)"],D:["قطر المخروط D (mm)","Cone diameter D (mm)"]},meta:{cartridge:tint.tag,diameters:ex.naCount,powers:rows.length,slope:+ex.slope.toFixed(4),NAExt:+ex.NAhat.toFixed(3),NAAcc:b.NA,alphaExt:+ex.alHat.toFixed(3),alphaAcc:b.alpha},graph:{pts:ex.naPts.map(p=>[p.x,p.y])},result:{sym:"NA",value:+ex.NAhat.toFixed(3),unit:"",accepted:b.NA,errPct:ex.naErr}};}catch(e){}
    const explain=T(
      "قست ليفًا ضوئيًا بنفسك بقياسين على الخرطوشة "+tint.tag+". في مرحلة الفتحة العددية سحبت الشاشة بين محطات المسافة، وعند كل مسافة حاذيت علامتي القياس بيدك على حافتي قرص مخروط الخروج وسجلت قطره، فجاءت أقطارك المحسوبة "+AR(ex.naCount)+" أقطار بمدى مسافة "+AR(ex.spanL)+" مليمتر، ورسم القطر ضد المسافة استقام على خط يمر بالأصل ميله "+AR(ex.slope.toFixed(4))+"، وهو ضعف ظل زاوية القبول، فجاءت زاوية قبولك "+AR(ex.thHat.toFixed(1))+" درجة وفتحتك العددية بجيبها "+AR(ex.NAhat.toFixed(3))+" مقابل المقبولة "+AR(b.NA.toFixed(2))+"، بنسبة خطأ "+AR(ex.naErr.toFixed(2))+"٪. وفي مرحلة التوهين قرأت قدرة الخروج على لوحة القدرة عند "+AR(rows.length)+" أطوال مقطوعة، فرسمت لوغاريتم القدرة مقابل الطول فجاء خطًا ميله "+AR(fit.slope.toFixed(4))+" في المتر، ومعامل توهينك منه "+AR(ex.alHat.toFixed(3))+" ديسيبل في المتر مقابل المقبول "+AR(b.alpha.toFixed(2))+"، بنسبة خطأ "+AR(ex.alErr.toFixed(2))+"٪. الدرس: الانعكاس الكلي الداخلي يحبس الضوء داخل القلب، وزاوية القبول هي بوابته التي تلخصها الفتحة العددية وميل نمو المخروط أصدق من أي قطر وحيد، والتوهين لوغاريتمي لأن كل متر يأخذ الكسر نفسه من القدرة لا مقدارًا ثابتًا، فلا يظهر معدله إلا على رسم لوغاريتمي.",
      "You measured an optical fibre yourself with two measurements, on cartridge "+tint.tag+". In the numerical aperture stage you dragged the screen between the distance stations, and at each distance you aligned the two measuring markers by hand on the two edges of the output cone disc and recorded its diameter, giving "+ex.naCount+" counted diameters spanning "+ex.spanL+" mm; the graph of diameter against distance straightened onto a line through the origin of slope "+ex.slope.toFixed(4)+", which is twice the tangent of the acceptance angle, so your acceptance angle came out as "+ex.thHat.toFixed(1)+" degrees and your numerical aperture, its sine, as "+ex.NAhat.toFixed(3)+" against the accepted "+b.NA.toFixed(2)+", a percentage error of "+ex.naErr.toFixed(2)+"%. In the attenuation stage you read the output power on the power panel at "+rows.length+" cut lengths, plotted the logarithm of the power against length, and your line had a slope of "+fit.slope.toFixed(4)+" per metre, giving your attenuation coefficient of "+ex.alHat.toFixed(3)+" dB/m against the accepted "+b.alpha.toFixed(2)+" dB/m, a percentage error of "+ex.alErr.toFixed(2)+"%. The lesson: total internal reflection traps the light inside the core, the acceptance angle is its gate, summarized by the numerical aperture, and the slope of the cone growth is more honest than any single diameter; attenuation is logarithmic because each metre takes the same fraction of the power, not a fixed amount, so its rate only appears on a logarithmic graph.");
    completeExp(session.exp,ex.score,explain);
    if(session._fibPaint)session._fibPaint();
  };
}

/* ---------- Exp 48 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[48]=buildFibreBench;
window.ORB_LAB_48={meta:{id:48,engine:"2.0"},
  mount:function(session){return buildFibreBench(session);},
  paintData:function(session){return paintFibreData(session);},
  extract:fib2Extract,scene:fib2SceneInner,cart:fibreCart,tint:fibreTint,R:fibreR,P:fibreP,FIBRE:LAB_FIBRE};
