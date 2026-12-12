
"use strict";
/* ============================================================
   NUCLEAR ROUND N3 (2026-12-06): Experiments 44 and 52
   REBUILT to the flagship realistic bench paradigm, in the
   pattern of Experiments 36, 41, 42 and 43 (Rounds N1/N2).
   ONE unified workspace drawn as real equipment; DIRECT
   MANIPULATION ONLY (source pots, absorber rack cells, the
   lead shutter cover, the sample rack discs and the power
   rockers are all tapped on their drawings inside the
   scene); NO HTML sliders and NO typed input fields for
   physical quantities anywhere. The table sits behind the
   table button inside the workspace; the graphs and the
   extraction sit BELOW the workspace and update on their own.

   REGISTRATION PROOF (checked in the built page before this
   rebuild): LAB_DEFS[44] and LAB_DEFS[52] both exist, are
   method-form (init(session){...}, not a return-style init),
   carry full Arabic and English five-part instructions
   (aim, idea, steps, extract, watch), and their builders
   were registered (LAB_BENCH_BUILDERS[44]=buildAbsBench,
   LAB_BENCH_BUILDERS[52]=buildRdBench). This block replaces
   both descriptors and both builders with the rebuilt
   ab2/rd2 pair below; no other experiment is touched.

   SINGLE SOURCE OF TRUTH (the Experiment 34 rule): every
   physical constant stays in the ONE shipped definition
   (LAB_ABS for Exp 44, LAB_RD for Exp 52: generator sets,
   the beta attenuation coefficient, the stated half-life
   5730 yr, the 60 s stated interval, the TMIN gate, the
   time scale), the shipped transmission model abTrans and
   the shipped rate model rdRate are reused unchanged, and
   every measurement-geometry value of the new workspaces
   is defined EXACTLY ONCE in AB2_GEO / RD2_GEO below, read
   alike by the scene drawing, the pointer conversion, the
   panel displays and the row stamps. Values are kept at
   full internal precision; the only rounding is the
   shipped one (the watch reading to its 0.1 s least count
   via abWatchT / rdWatchT, the count to an integer, every
   stored rate rounded once at record time to the displayed
   0.1 counts/min via abR1 / rdR1), and the recorded value
   is always the standing displayed value.

   SAMPLES RULE: Exp 44's measured unknowns are the
   background B, the three source rates and the gamma
   half-value thickness of LAB_ABS (Bset [24, 30, 36],
   Aset [850, 950, 1050], Btset [1150, 1300, 1450], Gset
   [1500, 1650, 1800], HVTset [9, 10, 11]); the tray holds
   THREE source kits, kit 1 carrying exactly the deal the
   shipped generator dealt at init and the other two the
   remaining distinct values paired in set order, clearly
   separated. Exp 52's measured unknowns are the background
   B, the modern reference rate R0 and the two unknown ages
   of LAB_RD (Bset [24, 30, 36], R0set [480, 540, 600],
   A1set [3500, 4500, 5500, 6500], A2set [9500, 11500,
   13500, 15500]); the tray holds THREE dating sets, set 1
   carrying exactly the deal the shipped generator dealt at
   init and the other two the remaining distinct values
   paired in set order, clearly separated. Each kit/set
   keeps its own preserved background, table, graphs and
   extraction; completing ONE kit/set satisfies the goal
   of its experiment.

   DECLARED MODEL CHANGES: none to any generator, gate,
   tolerance or scoring formula. The paradigm changes are
   interaction only: (a) Exp 44's HTML source and absorber
   chips become taps on the drawn source pots and absorber
   rack cells inside the scene, its HTML power chip becomes
   the drawn rocker on the counter unit, and its sliding
   absorber tray is replaced by the rack: the selected sheet
   is the sheet in the beam (the old tray-out state, which
   recorded a "no absorber" row while a sheet stood
   selected, has no counterpart; selecting the "no absorber"
   cell is that measurement, stated openly in the
   instructions); the background stage, the full-interval
   gate, the row stamps, the fits, the verdict thresholds
   and the scoring are exactly the shipped ones. (b) Exp
   52's HTML stage chips are joined by tappable sample rack
   discs in the scene (the chips remain as the stage
   indicator, as in Exp 41's rebuild), its HTML shutter
   lever becomes a tap on the drawn lead shutter plate in
   the chamber, and its HTML power chip becomes the drawn
   rocker; the stage order gates, the shutter refusals, the
   full-interval gate and the dating extraction are exactly
   the shipped ones.
   ============================================================ */

/* ================= EXP 44: PENETRATION (ab2) ================= */
/* The ONE reading geometry of the rebuilt Exp 44 bench: the
   workspace size in scene units. The scene drawing (tray,
   counter unit, source pots, beam apparatus, absorber rack),
   the pointer conversion and every hit test read these same
   numbers, so the control the hand touches is the control
   the bench operates. */
const AB2_GEO={W:720,H:640};
function ab2Kit(b){return b.samples[b.ix||0];}
function ab2AbsObj(b){return LAB_ABS.ABSLIST.find(a=>a.key===b.abs)||LAB_ABS.ABSLIST[0];}
function ab2Rate(b){
  if(b.stage===1)return b.B;
  return b.B+b.R[b.src]*abTrans(b,b.src,ab2AbsObj(b));
}
function ab2Count(session){
  const b=session.bench;
  if(!b.power)return 0;
  return Math.round(ab2Rate(b)*abWatchT(session)/60);
}
function ab2Extract(smp){
  const rows=smp.rows;
  const rowOf=(src,abs)=>rows.find(r=>r.src===src&&r.abs===abs);
  const need=[["a","none"],["a","paper"],["b","none"],["b","al05"],["b","al1"],["b","al2"],["b","al4"],["g","none"],["g","pb5"],["g","pb10"],["g","pb20"]];
  const miss=[];
  if(!smp.bg)miss.push({k:"bg"});
  need.forEach(n=>{if(!rowOf(n[0],n[1]))miss.push({k:"row",src:n[0],abs:n[1]});});
  if(miss.length)return {ok:false,miss:miss};
  const bPts=rows.filter(r=>r.src==="b"&&(r.abs==="none"||LAB_ABS.ABSLIST.find(a=>a.key===r.abs).mat==="al")&&r.rate>=20)
    .map(r=>({x:LAB_ABS.ABSLIST.find(a=>a.key===r.abs).x,y:Math.log(r.rate)})).sort((x,y)=>x.x-y.x);
  const bFit=bPts.length>=3?labFit(bPts,"x","y"):null;
  const gPts=rows.filter(r=>r.src==="g"&&(r.abs==="none"||LAB_ABS.ABSLIST.find(a=>a.key===r.abs).mat==="pb")&&r.rate>0)
    .map(r=>({x:LAB_ABS.ABSLIST.find(a=>a.key===r.abs).x,y:Math.log(r.rate)})).sort((x,y)=>x.x-y.x);
  const gFit=gPts.length>=3?labFit(gPts,"x","y"):null;
  if(!bFit||!(bFit.slope<0)||!gFit||!(gFit.slope<0))return {ok:false,miss:[{k:"fit"}]};
  const hvtB=Math.LN2/(-bFit.slope),hvtBAcc=Math.LN2/LAB_ABS.MUB;
  const errB=Math.abs(hvtB-hvtBAcc)/hvtBAcc*100;
  const hvtG=Math.LN2/(-gFit.slope);
  const errG=Math.abs(hvtG-smp.HVT)/smp.HVT*100;
  const vA={ok:rowOf("a","paper").rate<=0.05*rowOf("a","none").rate,ratio:rowOf("a","paper").rate/rowOf("a","none").rate};
  const vB={ok:rowOf("b","al4").rate<=0.05*rowOf("b","none").rate,ratio:rowOf("b","al4").rate/rowOf("b","none").rate};
  const gFrac=rowOf("g","pb20").rate/rowOf("g","none").rate;
  const vG={ok:gFrac>=0.10&&gFrac<=0.60,ratio:gFrac};
  const fails=(vA.ok?0:1)+(vB.ok?0:1)+(vG.ok?0:1);
  const score=Math.max(0,Math.min(100,Math.round(100-errG-12*fails)));
  return {ok:true,bPts:bPts,bFit:bFit,gPts:gPts,gFit:gFit,hvtB:hvtB,hvtBAcc:hvtBAcc,errB:errB,hvtG:hvtG,errG:errG,vA:vA,vB:vB,vG:vG,fails:fails,score:score};
}
let AB2_COUNT_TXT="0";
function ab2SceneInner(b){
  const names=["A","B","C"];
  const kit=ab2Kit(b);
  /* ----- kits tray (top left) ----- */
  let tray=`<rect x="14" y="14" width="300" height="118" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="36">${T("مجموعات المصادر (المس مجموعة لتركيبها)","SOURCE KITS (tap a kit to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const y=44+i*28,sel=i===(b.ix||0),ex=ab2Extract(ss);
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="var(--amber)" opacity="${sel?0.22:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
    if(b.kbd==="k"+i)tray+=`<rect x="19" y="${y-3}" width="290" height="31" rx="9" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    tray+=`<circle cx="38" cy="${y+12.5}" r="6" fill="#a78bfa" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="50" y="${y+17}">Kit ${names[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="298" y="${y+17}" text-anchor="end">${sel?T("قيد القياس الآن","IN USE NOW"):ex.ok?T("مكتملة ✓","COMPLETE ✓"):ss.bg?T("صفوف ","ROWS ")+ss.rows.length:T("لا خلفية بعد","NO BACKGROUND YET")}</text>`;
  });
  /* ----- counter unit (top right) with its power rocker ----- */
  const lamp=!b.power?"#475569":"#57e389";
  const srcS=abSrc(b),absO=ab2AbsObj(b);
  const stateTxt=b.stage===1?T("الحاجز مغلق: الخلفية","SHUTTER CLOSED: BACKGROUND"):srcS.sym+" · "+(LANG==="en"?absO.en:absO.ar);
  let unit=`<rect class="b13-body" x="330" y="14" width="376" height="118" rx="10"/>
   <rect class="b13-shade" x="330" y="14" width="376" height="16" rx="10"/>
   ${b14Screw(342,26)}${b14Screw(694,26)}
   <text class="ins-num-sm" x="518" y="27" text-anchor="middle">GEIGER COUNTER</text>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="#0b1a21"/>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text x="455" y="76" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:24px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?AB2_COUNT_TXT:"–––"}</text>
   <text x="556" y="76" text-anchor="end" style="fill:#9fd8bb;font-size:9px;font-weight:700">cts</text>
   <circle cx="360" cy="108" r="5" fill="${lamp}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="372" y="112">${!b.power?"OFF":"READY"}</text>
   <text class="ins-num" x="486" y="112" text-anchor="middle">${stateTxt}</text>
   <rect x="580" y="44" width="112" height="62" rx="8" fill="var(--surface)" stroke="${b.kbd==="pwr"?"#0d9488":"var(--line)"}" stroke-width="${b.kbd==="pwr"?2:1.2}" ${b.kbd==="pwr"?"stroke-dasharray=\"5 4\"":""}/>
   <rect x="592" y="54" width="88" height="26" rx="6" fill="${b.power?"#57e389":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="636" y="71" text-anchor="middle">${b.power?"ON":"OFF"}</text>
   <text class="ins-num-sm" x="636" y="98" text-anchor="middle">${T("مفتاح الطاقة (المسه)","POWER (tap it)")}</text>`;
  /* ----- source selector pots ----- */
  let pots=`<text class="ins-num-sm" x="26" y="158">${T("أوعية المصادر المختومة: المس وعاءً لاختيار مصدره (المرحلة الثانية)","SEALED SOURCE POTS: tap a pot to select its source (stage two)")}</text>`;
  LAB_ABS.SRCS.forEach((s,i)=>{
    const cx=180+i*180,sel=b.src===s.key&&b.stage===2;
    pots+=`<rect x="${cx-62}" y="166" width="124" height="86" rx="10" fill="var(--amber)" opacity="${sel?0.16:0.03}"/>`;
    pots+=`<rect x="${cx-62}" y="166" width="124" height="86" rx="10" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2.2:1.1}"/>`;
    if(b.kbd==="src"+s.key)pots+=`<rect x="${cx-66}" y="162" width="132" height="94" rx="12" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    pots+=`<circle cx="${cx}" cy="198" r="24" fill="${s.col}" stroke="var(--ink)" stroke-width="1.6" opacity="${b.stage===1?0.3:1}"/>`;
    pots+=`<text x="${cx}" y="206" text-anchor="middle" font-size="17" font-weight="800" fill="#1f2937">${s.sym}</text>`;
    pots+=`<text class="ins-num" x="${cx}" y="242" text-anchor="middle">${LANG==="en"?s.en:s.ar}</text>`;
  });
  /* ----- beam apparatus: GM tube, absorber slot, source pot ----- */
  const tr=b.stage===1?0:abTrans(b,b.src,absO);
  let rays="";
  if(b.power&&b.stage===2){
    for(let i=0;i<5;i++){
      const y=318+i*7;
      rays+=`<line x1="556" y1="${y}" x2="392" y2="${y}" stroke="${srcS.col}" stroke-width="1.7" opacity="0.5" stroke-dasharray="3 4"/>`;
      if(tr>0.003)rays+=`<line x1="368" y1="${y}" x2="176" y2="${y}" stroke="${srcS.col}" stroke-width="1.7" opacity="${(0.15+0.45*tr).toFixed(2)}" stroke-dasharray="3 4"/>`;
    }
  }
  let sheet="";
  if(absO.mat==="paper")sheet=`<rect x="377" y="292" width="6" height="84" fill="#f8fafc" stroke="var(--ink)" stroke-width="0.9"/>`;
  else if(absO.mat==="al"){const w=Math.max(7,4+2.4*absO.x);sheet=`<rect x="${(380-w/2).toFixed(1)}" y="292" width="${w.toFixed(1)}" height="84" fill="#9ca3af" stroke="var(--ink)" stroke-width="1"/>`;}
  else if(absO.mat==="pb"){const w=Math.max(7,4+1.2*absO.x);sheet=`<rect x="${(380-w/2).toFixed(1)}" y="292" width="${w.toFixed(1)}" height="84" fill="#4b5563" stroke="var(--ink)" stroke-width="1"/><text x="380" y="340" text-anchor="middle" font-size="10" font-weight="700" fill="#f3f4f6">Pb</text>`;}
  else sheet=`<rect x="366" y="292" width="28" height="84" rx="3" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
  let beam=`<rect class="ins-metal" x="36" y="392" width="110" height="8" rx="2"/>
   ${b14Screw(46,396)}${b14Screw(136,396)}
   <rect class="ins-metal" x="62" y="338" width="6" height="54"/><rect class="ins-metal" x="112" y="338" width="6" height="54"/>
   <rect class="b13-body" x="30" y="306" width="118" height="36" rx="15"/>
   <rect class="b13-shade" x="30" y="306" width="118" height="11" rx="6"/>
   <rect x="142" y="312" width="7" height="24" rx="2" fill="#fbbf24" opacity="${b.power?(b.stage===1?0.3:0.55):0.12}"/>
   <text class="ins-num-sm" x="89" y="294" text-anchor="middle">${T("أنبوبة جايجر مولر","GM tube")}</text>
   ${rays}
   <rect class="ins-metal" x="356" y="282" width="5" height="104"/><rect class="ins-metal" x="399" y="282" width="5" height="104"/>
   ${b14Screw(358,288)}${b14Screw(401,288)}
   <rect class="ins-metal" x="350" y="384" width="60" height="7" rx="2"/>
   ${sheet}
   <text class="ins-num-sm" x="380" y="272" text-anchor="middle">${T("فتحة الماصّات","absorber slot")}</text>
   <text class="ins-num-sm" x="380" y="410" text-anchor="middle">${b.stage===1?T("الحاجز مغلق","shutter closed"):(LANG==="en"?absO.en:absO.ar)}</text>
   <rect class="ins-metal" x="566" y="382" width="118" height="8" rx="2"/>
   ${b14Screw(576,386)}${b14Screw(674,386)}
   <rect class="ins-metal" x="592" y="356" width="7" height="28"/><rect class="ins-metal" x="652" y="356" width="7" height="28"/>
   <rect x="574" y="282" width="104" height="76" rx="8" fill="#6b7280" stroke="var(--ink)" stroke-width="1.4"/>
   <rect x="574" y="282" width="104" height="13" rx="7" fill="#4b5563" opacity="0.8"/>
   <circle cx="626" cy="326" r="21" fill="${srcS.col}" stroke="var(--ink)" stroke-width="1.6" opacity="${b.stage===1?0.3:1}"/>
   <text x="626" y="334" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2937">${srcS.sym}</text>
   <text class="ins-num-sm" x="626" y="272" text-anchor="middle">${T("المصدر المركّب","fitted source")}</text>
   ${b.stage===1?`<rect x="566" y="274" width="120" height="92" rx="6" fill="#6b7280" stroke="${b.kbd==="shut"?"#0d9488":"var(--ink)"}" stroke-width="${b.kbd==="shut"?2.2:1.4}" ${b.kbd==="shut"?"stroke-dasharray=\"6 4\"":""}/>
   <rect x="566" y="274" width="120" height="13" rx="6" fill="#4b5563" opacity="0.65"/>
   <text x="626" y="326" text-anchor="middle" font-size="13" font-weight="700" fill="#f3f4f6">Pb</text>
   <text class="ins-num-sm" x="626" y="410" text-anchor="middle">${T("الحاجز الرصاصي مغلق (المسه لفتح المرحلة الثانية بعد الخلفية)","lead shutter closed (tap it to open stage two after the background)")}</text>`:`<text class="ins-num-sm" x="626" y="410" text-anchor="middle">${T("مصدر ","source ")}${LANG==="en"?srcS.en:srcS.ar}</text>`}
   <text class="ins-num-sm" x="250" y="272" text-anchor="middle">${T("مسافة مصدر–أنبوبة ثابتة","fixed source–tube distance")}</text>`;
  /* ----- absorber rack ----- */
  let rack=`<text class="ins-num-sm" x="26" y="446">${T("رف الماصّات: المس صفيحة لوضعها في الفتحة (المختارة هي التي في الشعاع)","ABSORBER RACK: tap a sheet to put it in the slot (the selected sheet is the one in the beam)")}</text>`;
  LAB_ABS.ABSLIST.forEach((a,i)=>{
    const col=i%5,row=(i-col)/5,x=14+col*140,y=456+row*52,sel=b.abs===a.key;
    const done=kit.rows.some(r=>r.src===b.src&&r.abs===a.key);
    rack+=`<rect x="${x}" y="${y}" width="132" height="44" rx="8" fill="var(--amber)" opacity="${sel?0.22:0.04}"/>`;
    rack+=`<rect x="${x}" y="${y}" width="132" height="44" rx="8" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2.2:1.1}"/>`;
    if(b.kbd==="abs"+i)rack+=`<rect x="${x-3}" y="${y-3}" width="138" height="50" rx="10" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    if(a.mat==="paper")rack+=`<rect x="${x+10}" y="${y+8}" width="5" height="28" fill="#f8fafc" stroke="var(--ink)" stroke-width="0.7"/>`;
    else if(a.mat==="al")rack+=`<rect x="${x+9}" y="${y+8}" width="${Math.max(6,3+2.2*a.x)}" height="28" fill="#9ca3af" stroke="var(--ink)" stroke-width="0.8"/>`;
    else if(a.mat==="pb")rack+=`<rect x="${x+9}" y="${y+8}" width="${Math.max(6,3+1.1*a.x)}" height="28" fill="#4b5563" stroke="var(--ink)" stroke-width="0.8"/>`;
    else rack+=`<rect x="${x+8}" y="${y+8}" width="10" height="28" rx="2" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 2"/>`;
    rack+=`<text class="ins-num" x="${x+24}" y="${y+27}">${LANG==="en"?a.en:a.ar}${done?" ✓":""}</text>`;
  });
  return tray+unit+pots+beam+rack+`<rect class="b13-bench" x="0" y="634" width="720" height="6"/>`;
}
function buildAb2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  /* Migrate a bench saved by the previous build (one source
     deal, HTML chips) into the kits shape: the saved deal
     becomes kit 1 with its background and rows, and the
     other two kits carry the remaining distinct values of
     the generator sets paired in set order. */
  if(!Array.isArray(b.samples)){
    const B1=b.B!=null?b.B:LAB_ABS.Bset[0];
    const R1=b.R?{a:b.R.a,b:b.R.b,g:b.R.g}:{a:LAB_ABS.Aset[0],b:LAB_ABS.Btset[0],g:LAB_ABS.Gset[0]};
    const H1=b.HVT!=null?b.HVT:LAB_ABS.HVTset[0];
    const rB=LAB_ABS.Bset.filter(v=>v!==B1),rH=LAB_ABS.HVTset.filter(v=>v!==H1);
    const rA=LAB_ABS.Aset.filter(v=>v!==R1.a),rBt=LAB_ABS.Btset.filter(v=>v!==R1.b),rG=LAB_ABS.Gset.filter(v=>v!==R1.g);
    b.samples=[
      {B:B1,R:R1,HVT:H1,bg:b.bg||null,rows:(session.rows||[]).slice()},
      {B:rB[0],R:{a:rA[0],b:rBt[0],g:rG[0]},HVT:rH[0],bg:null,rows:[]},
      {B:rB[1],R:{a:rA[1],b:rBt[1],g:rG[1]},HVT:rH[1],bg:null,rows:[]}];
    b.ix=0;b.tblOpen=false;b.kbd="src a".replace(" ","");
    if(b.src===undefined)b.src="a";
    if(b.abs===undefined)b.abs="none";
    if(b.stage===undefined)b.stage=b.samples[0].bg?2:1;
    delete b.tab;delete b.trayTo;delete b.trayFrom;delete b.trayT0;delete b.trayDur;delete b.trayMove;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.kbd)b.kbd="srca";
  const kit0=ab2Kit(b);
  b.B=kit0.B;b.R=kit0.R;b.HVT=kit0.HVT;b.bg=kit0.bg;
  session.rows=kit0.rows;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_ABS.SCALE);
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="ab2State" style="margin:0 0 8px"></p>
   <div class="lab-matrow" style="align-items:center">
     <button type="button" class="lab-chip" id="ab2Stage1"></button>
     <button type="button" class="lab-chip" id="ab2Stage2"></button>
   </div>
   <div class="lab-scene" id="ab2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل الامتصاص: المس مجموعة مصادر على الصينية لتركيبها، والمس مفتاح الطاقة على وحدة العدّاد، والمس وعاء مصدر لاختياره، والمس صفيحة على رف الماصّات لوضعها في الفتحة، والمس غطاء الحاجز الرصاصي لفتح المرحلة الثانية، واقرأ العدد على شاشة العدّاد، واستخدم الأسهم الأفقية لاختيار العنصر والرأسية للتنقل بين الماصّات والإدخال لتشغيله","The absorption workspace: tap a source kit on the tray to fit it, tap the power rocker on the counter unit, tap a source pot to select it, tap a sheet on the absorber rack to put it in the slot, tap the lead shutter cover to open stage two, read the count on the counter screen, and use the horizontal arrow keys to choose a control, the vertical arrows to move between absorbers, and Enter to operate it")}"><svg id="ab2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة امتصاص واقعية: صينية عليها ثلاث مجموعات مصادر، ووحدة عدّاد جايجر رقمية بمفتاح طاقة، وثلاثة أوعية مصادر مختومة، وأنبوبة جايجر مولر وفتحة ماصّات ومصدر مركّب بحاجز رصاصي، ورف عليه عشر صفائح ماصّة","A realistic absorption bench: a tray with three source kits, a digital Geiger counter unit with a power rocker, three sealed source pots, a Geiger-Muller tube, an absorber slot, a fitted source with a lead shutter, and a rack of ten absorber sheets")}"></svg></div>
   <div id="ab2Sw" style="margin-top:10px"></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="ab2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="ab2Rec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="ab2Hint"></p>
   <div id="ab2TblPanel" style="display:none"></div>
   <div id="ab2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ab2Hint");
  const svg=q("#ab2Svg");
  if(session.sw)q("#ab2Sw").appendChild(session.sw.el);
  const names=["A","B","C"];
  const paintScene=()=>{AB2_COUNT_TXT=""+ab2Count(session);if(svg)svg.innerHTML=ab2SceneInner(b);};
  const paintState=()=>{
    const kit=ab2Kit(b),ex=ab2Extract(kit);
    const done=b.samples.filter(ss=>ab2Extract(ss).ok).length;
    const tb=q("#ab2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+kit.rows.length+")";
    const rb=q("#ab2Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :(b.stage===1?T("تسجيل عدّ الخلفية (العدد والزمن)","Record the background count (count and time)")
        :T("تسجيل هذا العدّ (المصدر والماصّ والعدد الكلي والمعدّل المصحح)","Record this count (source, absorber, total count and corrected rate)"));
    const s1=q("#ab2Stage1"),s2=q("#ab2Stage2");
    if(s1){s1.textContent=T("المرحلة ١: الخلفية (الحاجز مغلق)","Stage 1: background (shutter closed)")+(kit.bg?T("، سُجّلت "," , recorded ")+AR(kit.bg.rate.toFixed(1))+T(" عدّ/دقيقة"," counts/min"):"");s1.classList.toggle("on",b.stage===1);s1.classList.toggle("done",!!kit.bg);}
    if(s2){s2.textContent=T("المرحلة ٢: الامتصاص (الحاجز مفتوح)","Stage 2: absorption (shutter open)");s2.classList.toggle("on",b.stage===2);}
    const stx=q("#ab2State");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("المجموعة قيد القياس: ","The kit in use: ")+names[b.ix||0]+T(" من 3 على الصينية، خلفيتها ومعدّلات مصادرها وسمك تنصيفها مخفية حتى استخراجها. المصدر المختار "," of 3 on the tray, its background, source rates and half-value thickness hidden until its extraction. The selected source is ")+(LANG==="en"?abSrc(b).en:abSrc(b).ar)+T(" والماصّ في الفتحة "," and the absorber in the slot is ")+(LANG==="en"?ab2AbsObj(b).en:ab2AbsObj(b).ar)+T("، والطاقة "," , and the power is ")+(b.power?T("مشغّلة","ON"):T("مطفأة","OFF"))+T(". فترة العدّ المعلنة 60 ثانية من زمن التجربة بمقياس مضغوط معلن: كل ثانية حقيقية تساوي 10 ثوانٍ من زمن التجربة، وساعة الإيقاف تعرض زمن التجربة نفسه. صفوف هذه المجموعة ",". The stated counting interval is 60 seconds of experiment time on a declared compressed scale: one real second equals 10 experiment seconds, and the stopwatch displays experiment time itself. Rows of this kit are ")+kit.rows.length+T(" من 11 صفًا مطلوبًا للاستخراج، والمجموعات المكتملة "," of the 11 rows required for the extraction, and completed kits are ")+done+T(" من 3، والمجموعة المعتمدة عند الإنهاء هي قيد القياس الآن."," of 3, and the kit adopted at the finish is the one in use now.");
  };
  const paintAll=()=>{paintScene();paintState();paintAb2Data(session);};
  session._ab2Paint=paintAll;
  const syncKit=()=>{
    const k=ab2Kit(b);
    b.B=k.B;b.R=k.R;b.HVT=k.HVT;b.bg=k.bg;
    session.rows=k.rows;
  };
  const fitKit=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;syncKit();
    b.stage=ab2Kit(b).bg?2:1;
    if(session.sw)session.sw.reset();
    paintAll();
    hint.textContent=T("ركّبت مجموعة ","You fitted kit ")+names[ix]+T(": صفوفها المسجلة "," : its recorded rows are ")+ab2Kit(b).rows.length+T(" محفوظة كما تركتها، وخلفيتها المقاسة "," preserved exactly as you left them, and its measured background is ")+(ab2Kit(b).bg?T("محفوظة معها","preserved with it"):T("غير مقاسة بعد، فابدأ بالمرحلة الأولى","not measured yet, so begin with stage one"))+T(". بيانات المجموعات الأخرى محفوظة كما هي ولا تتداخل أبدًا. صُفّرت الساعة لعدّ جديد بهذه المجموعة.",". The data of the other kits are preserved exactly as they are and never mix. The watch was reset for a fresh count with this kit.");
  };
  const resetSwSoft=msg=>{
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){session.sw.reset();if(msg)hint.textContent=msg;}
  };
  const goStage=s=>{
    if(s===b.stage)return;
    if(s===2&&!ab2Kit(b).bg){hint.textContent=T("المرحلة الثانية مقفلة حتى تقيس الخلفية: الخلفية تُقاس أولًا دائمًا، لأن كل عدّ لاحق يشملها ويجب طرحها منه.","Stage two stays locked until you measure the background: the background is always measured first, because every later count includes it and it must be subtracted.");return;}
    b.stage=s;
    resetSwSoft(s===1?T("رجعت إلى مرحلة الخلفية فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا بالحاجز مغلقًا.","You returned to the background stage, so the counter and the watch were reset: start a fresh count with the shutter closed."):T("فتحت الحاجز فصُفّر العدّاد والساعة: ابدأ عدّ المصدر الأول.","You opened the shutter, so the counter and the watch were reset: start the count of your first source."));
    paintAll();
  };
  const setSrc=k=>{
    if(b.stage===1||k===b.src)return;
    b.src=k;b.kbd="src"+k;
    resetSwSoft(T("غيّرت المصدر فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا.","You changed the source, so the counter and the watch were reset: start a fresh count."));
    paintAll();
  };
  const setAbs=k=>{
    if(b.stage===1||k===b.abs)return;
    b.abs=k;
    const ix=LAB_ABS.ABSLIST.findIndex(a=>a.key===k);
    b.kbd="abs"+ix;
    resetSwSoft(T("غيّرت الماصّ فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا.","You changed the absorber, so the counter and the watch were reset: start a fresh count."));
    paintAll();
  };
  const togglePower=()=>{
    b.power=!b.power;b.kbd="pwr";paintAll();
    hint.textContent=b.power?T("الطاقة مشغّلة: شاشة العدّاد مضيئة وتجمع حين تدور الساعة.","The power is on: the counter screen is lit and accumulates while the watch runs."):T("الطاقة مطفأة: العدّاد مظلم ولا تسجيل حتى تشغّلها من مفتاحها على وحدة العدّاد.","The power is off: the counter is dark and recording is disabled until you switch it on at its rocker on the counter unit.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#ab2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#ab2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#ab2Stage1").onclick=()=>goStage(1);
  q("#ab2Stage2").onclick=()=>goStage(2);
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a tap. Every tap acts at pointerdown itself, and
     every hit area covers the whole drawing of its control:
     the full tray row, the full rocker, the full source pot
     cell, the full shutter cover and the full rack cell. */
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/AB2_GEO.W,r.height/AB2_GEO.H);
    const ox=(r.width-AB2_GEO.W*sc)/2,oy=(r.height-AB2_GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e);
    if(p.x>=14&&p.x<=314&&p.y>=44&&p.y<=132){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-44)/28)));
      b.kbd="k"+row;
      if(row!==(b.ix||0))fitKit(row);else paintAll();
      return;
    }
    if(p.x>=580&&p.x<=692&&p.y>=44&&p.y<=106){togglePower();return;}
    if(p.y>=166&&p.y<=252&&p.x>=56&&p.x<=664){
      const i=Math.max(0,Math.min(2,Math.floor((p.x-56)/180)));
      const cx=180+i*180;
      if(Math.abs(p.x-cx)<=62){setSrc(LAB_ABS.SRCS[i].key);return;}
    }
    if(b.stage===1&&p.x>=566&&p.x<=686&&p.y>=274&&p.y<=366){b.kbd="shut";goStage(2);return;}
    if(p.y>=456&&p.y<=552&&p.x>=14&&p.x<=706){
      const col=Math.max(0,Math.min(4,Math.floor((p.x-14)/140)));
      const row=Math.max(0,Math.min(1,Math.floor((p.y-456)/52)));
      const ix=row*5+col;
      if(ix<LAB_ABS.ABSLIST.length)setAbs(LAB_ABS.ABSLIST[ix].key);
      return;
    }
  });
  const sceneBox=q("#ab2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       horizontal arrows move the selection between the kits,
       the power rocker, the three source pots, the shutter
       and the absorber rack (the selected control carries
       the dashed teal frame), the vertical arrows move the
       rack selection between absorbers, and Enter or Space
       operates the selected control. */
    const order=["k0","k1","k2","pwr","srca","srcb","srcg","shut","abs0"];
    let ix=order.indexOf(b.kbd||"srca");if(ix<0)ix=4;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      ix=(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length;
      b.kbd=order[ix];paintAll();return;
    }
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){
      e.preventDefault();
      const cur=LAB_ABS.ABSLIST.findIndex(a=>a.key===b.abs);
      const nx=Math.max(0,Math.min(LAB_ABS.ABSLIST.length-1,cur+(e.key==="ArrowDown"?1:-1)));
      b.kbd="abs"+nx;setAbs(LAB_ABS.ABSLIST[nx].key);return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.kbd==="pwr")togglePower();
      else if(b.kbd&&b.kbd.charAt(0)==="k")fitKit(+b.kbd.charAt(1));
      else if(b.kbd&&b.kbd.indexOf("src")===0)setSrc(b.kbd.charAt(3));
      else if(b.kbd==="shut")goStage(2);
      else if(b.kbd&&b.kbd.indexOf("abs")===0)setAbs(LAB_ABS.ABSLIST[+b.kbd.slice(3)].key);
    }
  });
  q("#ab2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا، فمن غير طاقة العدّاد مظلم ولا تسجيل.","The power is off: switch it on first; with no power the counter is dark and recording is disabled.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة العدّ، ثم سجّل.","Stop the stopwatch first at the end of the counting interval, then record.");return;}
    const tq=abWatchT(session);
    if(!(tq>=LAB_ABS.TMIN)){
      hint.textContent=b.stage===1
        ?T("عدّ الخلفية لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(tq.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. الخلفية تُطرح من كل عدّ لاحق، ومعدّلها من عدّ قصير يتأرجح بتقريب العدد الصحيح وحده فيشوّه كل معدّل مصحح، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The background count has not completed the stated counting interval: the stopwatch reads "+tq.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. The background is subtracted from every later count, and its rate from a short count swings on integer rounding alone and would distort every corrected rate, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.")
        :T("العدّ لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(tq.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. خلف الماصّات السميكة يجمع العدّاد أعدادًا صغيرة، وتقريب العدد الصحيح وحده يشوّه معدّلها المصحح، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The count has not completed the stated counting interval: the stopwatch reads "+tq.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. Behind thick absorbers the counter collects only small numbers, and integer rounding alone would distort their corrected rate, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.");
      return;
    }
    const N=ab2Count(session);
    if(!(N>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
    const kit=ab2Kit(b);
    if(b.stage===1){
      kit.bg={N:N,t:tq,rate:abR1(N*60/tq)};
      b.bg=kit.bg;
      session.sw.reset();
      paintAll();
      hint.textContent=T("سُجّلت خلفية هذه المجموعة: معدّلها من عدّك وزمنك، وستطرحه المنصة من كل عدّ في المرحلة الثانية لهذه المجموعة. افتح المرحلة الثانية من شريحة المرحلة أو بلمس غطاء الحاجز في المشهد.","Background of this kit recorded: its rate comes from your count and your time, and the bench will subtract it from every stage two count of this kit. Open stage two from the stage chip or by tapping the shutter cover in the scene.");
      return;
    }
    const tot=abR1(N*60/tq);
    const row={src:b.src,abs:b.abs,N:N,t:tq,tot:tot,rate:abR1(tot-kit.bg.rate)};
    const ix=kit.rows.findIndex(r=>r.src===row.src&&r.abs===row.abs);
    if(ix>=0)kit.rows.splice(ix,1,row);else kit.rows.push(row);
    const so=LAB_ABS.SRCS.map(s=>s.key),ao=LAB_ABS.ABSLIST.map(a=>a.key);
    kit.rows.sort((x,y)=>so.indexOf(x.src)-so.indexOf(y.src)||ao.indexOf(x.abs)-ao.indexOf(y.abs));
    session.rows=kit.rows;
    session.sw.reset();
    paintAll();
    hint.textContent=T("سُجّل العدّ في جدول هذه المجموعة وصُفّرت الساعة. بدّل المصدر بلمس وعائه أو الماصّ بلمس صفيحته على الرف وكرر العدّ الكامل بالفترة نفسها.","Count recorded in the table of this kit and the watch reset. Change the source by tapping its pot or the absorber by tapping its sheet on the rack and repeat the full count over the same interval.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: it
     keeps the stopwatch display and the accumulating counter
     honest to the same experiment clock, repainting the
     counter unit only when its displayed count changes. */
  let lastCountKey="";
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw)session.sw.update();
    const key=(b.power?1:0)+"|"+ab2Count(session);
    if(key!==lastCountKey){lastCountKey=key;paintScene();}
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintAb2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ab2TblPanel"),pD=stage.querySelector("#ab2Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const kit=ab2Kit(b),rows=kit.rows,ex=ab2Extract(kit);
  const names=["A","B","C"];
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول مجموعة ","Table of kit ")}<b>Kit ${names[b.ix||0]}</b>${kit.bg?T(". الخلفية التي قستها لهذه المجموعة: ",". Your measured background for this kit: ")+`<b dir="ltr">${kit.bg.N} cts / ${kit.bg.t.toFixed(1)} s = ${kit.bg.rate.toFixed(1)} counts/min</b>`+T("، مطروحة من كل صف بالأسفل."," , subtracted from every row below."):T(". لا خلفية مقاسة بعد لهذه المجموعة.",". No background measured yet for this kit.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد لهذه المجموعة: قِس الخلفية أولًا، ثم افتح الحاجز وعدّ عند مصدر وماصّ وسجّل.","No rows yet for this kit: measure the background first, then open the shutter, count at a source and absorber, and record it.")}</p>`;
  }else{
    const body=rows.map((r,i)=>{
      const s=LAB_ABS.SRCS.find(x=>x.key===r.src),a=LAB_ABS.ABSLIST.find(x=>x.key===r.abs);
      return `<tr><td>${s.sym} ${LANG==="en"?s.en:s.ar}</td><td>${LANG==="en"?a.en:a.ar}</td><td dir="ltr">${r.N}</td><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.tot.toFixed(1)}</td><td dir="ltr">${r.rate.toFixed(1)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-ab2del="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;
    }).join("");
    th+=`<table class="tt"><thead><tr><th>${T("المصدر","Source")}</th><th>${T("الماصّ","Absorber")}</th><th>${T("العدد الكلي N","Total count N")}</th><th>${T("زمن العدّ t (ث)","Counting time t (s)")}</th><th>${T("المعدّل الكلي (عدّ/دقيقة)","Total rate (counts/min)")}</th><th>${T("المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-ab2del]").forEach(x=>{x.onclick=()=>{kit.rows.splice(+x.dataset.ab2del,1);session.rows=kit.rows;if(session._ab2Paint)session._ab2Paint();};});
  let out=`<h3 style="margin:14px 0 4px">${T("الرسوم والاستخراج","Graphs and extraction")} · Kit ${names[b.ix||0]}</h3>`;
  if(rows.length){
    const rowOf=(src,abs)=>rows.find(r=>r.src===src&&r.abs===abs);
    const gDone=rows.filter(r=>r.src==="g");
    if(gDone.length>=2)out+=labPlot12(gDone.map(r=>({x:LAB_ABS.ABSLIST.find(a=>a.key===r.abs).mat==="pb"?LAB_ABS.ABSLIST.find(a=>a.key===r.abs).x:0,y:r.rate})),{prefix:"ab2P0",aria:T("رسم معدّل جاما المصحح مقابل سمك الرصاص من قراءاتك","Graph of the corrected gamma rate against lead thickness from your readings"),xTitle:T("سمك الرصاص x (مم)","Lead thickness x (mm)"),yTitle:T("المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)"),xMin:0,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  }
  if(!ex.ok){
    const miss=ex.miss.map(m=>{
      if(m.k==="bg")return T("قياس الخلفية في المرحلة الأولى","the background measurement of stage one");
      if(m.k==="fit")return T("خطوط استخراج صالحة من الصفوف الحالية","usable extraction lines from the current rows");
      const s=LAB_ABS.SRCS.find(x=>x.key===m.src),a=LAB_ABS.ABSLIST.find(x=>x.key===m.abs);
      return (LANG==="en"?s.en:s.ar)+" · "+(LANG==="en"?a.en:a.ar);
    });
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج الكامل حين تكتمل بيانات هذه المجموعة. الناقص الآن: ","The full extraction unlocks when the data of this kit is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  out+=labPlot12(ex.bPts,{prefix:"ab2B",aria:T("رسم لوغاريتم المعدّل المصحح لبيتا مقابل سمك الألمنيوم من قراءاتك مع خط أفضل مطابقة","Graph of the logarithm of the corrected beta rate against aluminium thickness from your readings with the best fit line"),xTitle:T("سمك الألمنيوم x (مم)","Aluminium thickness x (mm)"),yTitle:T("لوغاريتم المعدّل المصحح ln R","Logarithm of corrected rate, ln R"),xMin:0,xMax:2.5,fit:ex.bFit,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1)});
  out+=labPlot12(ex.gPts,{prefix:"ab2G",aria:T("رسم لوغاريتم المعدّل المصحح لجاما مقابل سمك الرصاص من قراءاتك مع خط أفضل مطابقة","Graph of the logarithm of the corrected gamma rate against lead thickness from your readings with the best fit line"),xTitle:T("سمك الرصاص x (مم)","Lead thickness x (mm)"),yTitle:T("لوغاريتم المعدّل المصحح ln R","Logarithm of corrected rate, ln R"),xMin:0,xMax:22,fit:ex.gFit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  const mark=ok=>ok?T("ناجح ✓","PASS ✓"):T("غير ناجح ✗","FAIL ✗");
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("سمك تنصيف بيتا في الألمنيوم من ميل خطك","Your beta half-value thickness in aluminium, from your slope")}</span><b dir="ltr">${ex.hvtB.toFixed(2)} mm</b></div>
     <div class="lab-xrow"><span>${T("سمك التنصيف المقبول لبيتا في الألمنيوم","Accepted beta half-value thickness in aluminium")}</span><b dir="ltr">${ex.hvtBAcc.toFixed(2)} mm</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق في سمك تنصيف بيتا","Percentage difference of the beta half-value thickness")}</span><b dir="ltr">${ex.errB.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("ميل خط جاما في الرصاص (يساوي سالب معامل الامتصاص μ)","Slope of your gamma line in lead (equals minus the absorption coefficient μ)")}</span><b dir="ltr">${ex.gFit.slope.toFixed(4)} /mm</b></div>
     <div class="lab-xrow"><span>${T("سمك تنصيف جاما في الرصاص من ميلك: ln2 على μ","Your gamma half-value thickness in lead, from your slope: ln 2 over μ")}</span><b dir="ltr">${ex.hvtG.toFixed(2)} mm</b></div>
     <div class="lab-xrow"><span>${T("سمك التنصيف المقبول لجاما في رصاص هذه المجموعة","Accepted gamma half-value thickness in lead for this kit")}</span><b dir="ltr">${kit.HVT.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ سمك تنصيف جاما","Percentage error of the gamma half-value thickness")}</span><b dir="ltr">${ex.errG.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("الحكم ١: ألفا توقفه الورقة (نسبتك ","Verdict 1: paper stops alpha (your ratio ")}${(ex.vA.ratio*100).toFixed(1)}%)</span><b>${mark(ex.vA.ok)}</b></div>
     <div class="lab-xrow"><span>${T("الحكم ٢: بيتا يوقفه ألمنيوم بسمك مليمترات قليلة (نسبتك ","Verdict 2: a few millimetres of aluminium stop beta (your ratio ")}${(ex.vB.ratio*100).toFixed(1)}%)</span><b>${mark(ex.vB.ok)}</b></div>
     <div class="lab-xrow"><span>${T("الحكم ٣: جاما يضعفه الرصاص ولا يوقفه (نسبتك ","Verdict 3: lead only reduces gamma, it does not stop it (your ratio ")}${(ex.vG.ratio*100).toFixed(1)}%)</span><b>${mark(ex.vG.ok)}</b></div>
   </div>
   <button class="btn primary block" id="ab2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const e2=ab2Extract(ss);
    return "Kit "+names[i2]+": "+(e2.ok?T("مكتملة، سمك تنصيف جاما ","complete, its gamma half-value thickness is ")+e2.hvtG.toFixed(2)+T(" مم بخطأ "," mm with an error of ")+e2.errG.toFixed(2)+"%":T("صفوف ","rows ")+ss.rows.length+"/11");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم المجموعات: ","Kits progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#ab2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست اختراق الإشعاعات الثلاثة بنفسك بمجموعة "+names[b.ix||0]+": بدأت بالخلفية والحاجز مغلق فجاء معدّلها "+AR(kit.bg.rate.toFixed(1))+" عدّ/دقيقة من عدّك وزمنك وطُرح من كل صف، ثم عددت عند كل مصدر مع ماصّاته بالفترة نفسها 60 ثانية. فرسم لوغاريتم معدّلك المصحح لجاما مقابل سمك الرصاص استقام على خط ميله "+AR(ex.gFit.slope.toFixed(4))+" لكل مليمتر، فجاء سمك تنصيفك "+AR(ex.hvtG.toFixed(2))+" مم مقابل المقبول "+AR(kit.HVT.toFixed(1))+" مم، بنسبة خطأ "+AR(ex.errG.toFixed(1))+"٪، وجاء سمك تنصيف بيتا في الألمنيوم من خطك "+AR(ex.hvtB.toFixed(2))+" مم. والأحكام الثلاثة على معدّلاتك أنت: ألفا مع الورقة "+(ex.vA.ok?"توقف":"لم يتوقف كما يجب")+"، وبيتا عند ألمنيوم 4 مم "+(ex.vB.ok?"توقف":"لم يتوقف كما يجب")+"، وجاما عند رصاص 20 مم بقي عند "+AR((ex.vG.ratio*100).toFixed(1))+"٪ من قيمته بلا ماصّ فهو "+(ex.vG.ok?"مُضعَف فقط لا موقوف":"خارج النطاق المتوقع")+". الدرس: الأكثر تأيينًا هو الأقصر مدى، فألفا توقفه ورقة وبيتا مليمترات من المعدن، أما جاما فلا مدى قاطعًا له ويُدار بالتنصيف المتكرر في الرصاص.",
      "You measured the penetration of the three radiations yourself with kit "+names[b.ix||0]+": you began with the background, shutter closed, and its rate came out as "+kit.bg.rate.toFixed(1)+" counts per minute from your own count and time and was subtracted from every row, then you counted at each source with its absorbers over the same 60 second interval. Your graph of the logarithm of your corrected gamma rate against lead thickness straightened onto a line of slope "+ex.gFit.slope.toFixed(4)+" per millimetre, giving your half-value thickness as "+ex.hvtG.toFixed(2)+" mm against the accepted "+kit.HVT.toFixed(1)+" mm, a percentage error of "+ex.errG.toFixed(1)+"%, and your beta half-value thickness in aluminium from your line was "+ex.hvtB.toFixed(2)+" mm. The three verdicts on your own rates: alpha with paper was "+(ex.vA.ok?"stopped":"not stopped as it should be")+", beta at 4 mm of aluminium was "+(ex.vB.ok?"stopped":"not stopped as it should be")+", and gamma at 20 mm of lead remained at "+(ex.vG.ratio*100).toFixed(1)+"% of its unshielded value, so it was "+(ex.vG.ok?"only reduced, not stopped":"outside the expected band")+". The lesson: the strongest ioniser has the shortest range, so paper stops alpha and millimetres of metal stop beta, while gamma has no definite range at all and is managed by repeated halving in lead.");
    completeExp(session.exp,ex.score,explain);
    if(session._ab2Paint)session._ab2Paint();
  };
}

/* ================= EXP 52: RADIOCARBON DATING (rd2) ================= */
/* The ONE reading geometry of the rebuilt Exp 52 bench: the
   workspace size in scene units, read alike by the scene
   drawing, the pointer conversion and every hit test. */
const RD2_GEO={W:720,H:640};
function rd2Set(b){return b.samples[b.ix||0];}
function rd2Extract(smp){
  if(!(smp.bg&&smp.ref&&smp.s1&&smp.s2)){
    const miss=[];
    if(!smp.bg)miss.push({k:"bg"});
    if(!smp.ref)miss.push({k:"ref"});
    if(!smp.s1)miss.push({k:"s1"});
    if(!smp.s2)miss.push({k:"s2"});
    return {ok:false,miss:miss};
  }
  const corrRef=rdR1(smp.ref.tot-smp.bg.rate),corr1=rdR1(smp.s1.tot-smp.bg.rate),corr2=rdR1(smp.s2.tot-smp.bg.rate);
  const C=LAB_RD.TH/Math.LN2;
  const age1=corr1>0?C*Math.log(corrRef/corr1):NaN;
  const age2=corr2>0?C*Math.log(corrRef/corr2):NaN;
  if(!(age1>0)||!(age2>0))return {ok:false,miss:[{k:"fit"}]};
  const err1=Math.abs(age1-smp.age1)/smp.age1*100;
  const err2=Math.abs(age2-smp.age2)/smp.age2*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(err1+err2)/2)));
  const pts=[{x:0,y:Math.log(corrRef)},{x:age1,y:Math.log(corr1)},{x:age2,y:Math.log(corr2)}];
  const fit=labFit(pts,"x","y");
  return {ok:true,corrRef:corrRef,corr1:corr1,corr2:corr2,age1:age1,age2:age2,err1:err1,err2:err2,score:score,pts:pts,fit:fit,C:C,ratio1:corrRef/corr1,ratio2:corrRef/corr2,ln1:Math.log(corrRef/corr1),ln2:Math.log(corrRef/corr2)};
}
let RD2_COUNT_TXT="0";
function rd2Count(session){
  const b=session.bench;
  if(!b.power)return 0;
  return rdCountAt(b,rdWatchT(session));
}
function rd2SceneInner(b){
  const names=["A","B","C"];
  const set=rd2Set(b);
  /* ----- sets tray (top left) ----- */
  let tray=`<rect x="14" y="14" width="300" height="118" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="36">${T("مجموعات التأريخ (المس مجموعة لتركيبها)","DATING SETS (tap a set to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const y=44+i*28,sel=i===(b.ix||0),ex=rd2Extract(ss);
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="var(--amber)" opacity="${sel?0.22:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
    if(b.kbd==="k"+i)tray+=`<rect x="19" y="${y-3}" width="290" height="31" rx="9" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    tray+=`<circle cx="38" cy="${y+12.5}" r="6" fill="#f59e0b" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="50" y="${y+17}">Set ${names[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="298" y="${y+17}" text-anchor="end">${sel?T("قيد القياس الآن","IN USE NOW"):ex.ok?T("مكتملة ✓","COMPLETE ✓"):T("مراحل ","STAGES ")+((ss.bg?1:0)+(ss.ref?1:0)+(ss.s1?1:0)+(ss.s2?1:0))+"/4"}</text>`;
  });
  /* ----- counter unit (top right) with its power rocker ----- */
  const lamp=!b.power?"#475569":"#57e389";
  const tag=["BACKGROUND","MODERN REFERENCE","SAMPLE A","SAMPLE B"][b.stage-1];
  const shutTxt=b.shutter?"SHUTTER OPEN":"SHUTTER CLOSED";
  let unit=`<rect class="b13-body" x="330" y="14" width="376" height="118" rx="10"/>
   <rect class="b13-shade" x="330" y="14" width="376" height="16" rx="10"/>
   ${b14Screw(342,26)}${b14Screw(694,26)}
   <text class="ins-num-sm" x="518" y="27" text-anchor="middle">GEIGER COUNTER</text>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="#0b1a21"/>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text x="455" y="76" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:24px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?RD2_COUNT_TXT:"–––"}</text>
   <text x="556" y="76" text-anchor="end" style="fill:#9fd8bb;font-size:9px;font-weight:700">cts</text>
   <circle cx="360" cy="101" r="5" fill="${lamp}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="372" y="105">${!b.power?"OFF":tag}</text>
   <text class="ins-num" x="518" y="124" text-anchor="middle">${shutTxt}</text>
   <rect x="580" y="44" width="112" height="62" rx="8" fill="var(--surface)" stroke="${b.kbd==="pwr"?"#0d9488":"var(--line)"}" stroke-width="${b.kbd==="pwr"?2:1.2}" ${b.kbd==="pwr"?"stroke-dasharray=\"5 4\"":""}/>
   <rect x="592" y="54" width="88" height="26" rx="6" fill="${b.power?"#57e389":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="636" y="71" text-anchor="middle">${b.power?"ON":"OFF"}</text>
   <text class="ins-num-sm" x="636" y="98" text-anchor="middle">${T("مفتاح الطاقة (المسه)","POWER (tap it)")}</text>`;
  /* ----- chamber, GM tube, shutter plate and loaded disc ----- */
  const disc=(cx,cy,st)=>{
    if(st===2)return `<ellipse cx="${cx}" cy="${cy}" rx="34" ry="12" fill="#b45309" stroke="var(--ink)" stroke-width="1.4"/><ellipse cx="${cx}" cy="${cy-3}" rx="23" ry="7.5" fill="none" stroke="#7c2d12" stroke-width="1" opacity="0.7"/><ellipse cx="${cx}" cy="${cy-3}" rx="12" ry="4" fill="none" stroke="#7c2d12" stroke-width="1" opacity="0.7"/>`;
    if(st===3)return `<ellipse cx="${cx}" cy="${cy}" rx="34" ry="12" fill="#26262a" stroke="var(--ink)" stroke-width="1.4"/><path d="M${cx-22} ${cy-4} L${cx-5} ${cy-8} L${cx+3} ${cy-1} L${cx-11} ${cy+4} Z" fill="#3f3f46" opacity="0.85"/><path d="M${cx+5} ${cy-7} L${cx+23} ${cy-3} L${cx+12} ${cy+5} L${cx+1} ${cy+1} Z" fill="#17171a" opacity="0.9"/>`;
    if(st===4)return `<ellipse cx="${cx}" cy="${cy}" rx="34" ry="12" fill="#e7e0cd" stroke="var(--ink)" stroke-width="1.4"/><path d="M${cx-20} ${cy-5} L${cx-4} ${cy-1} L${cx+8} ${cy-6} M${cx-4} ${cy-1} L${cx+3} ${cy+5}" stroke="#a89f83" stroke-width="1.1" fill="none"/>`;
    return `<ellipse cx="${cx}" cy="${cy}" rx="34" ry="12" fill="none" stroke="#8a8f98" stroke-width="1.1" stroke-dasharray="4 3"/>`;
  };
  const plateX=b.shutter?92:0;
  const rays=(b.power&&b.stage>1&&b.shutter)?`<line x1="222" y1="330" x2="232" y2="292" stroke="#fbbf24" stroke-width="1.7" opacity="0.6" stroke-dasharray="3 4"/><line x1="246" y1="332" x2="246" y2="292" stroke="#fbbf24" stroke-width="1.7" opacity="0.6" stroke-dasharray="3 4"/><line x1="270" y1="330" x2="260" y2="292" stroke="#fbbf24" stroke-width="1.7" opacity="0.6" stroke-dasharray="3 4"/>`:"";
  let cham=`<path d="M246 176 C 290 160, 330 168, 366 158" fill="none" stroke="var(--ink)" stroke-width="2" opacity="0.65"/>
   <rect x="216" y="182" width="60" height="86" rx="12" fill="#9aa0a8" stroke="var(--ink)" stroke-width="1.4"/>
   <rect x="216" y="182" width="60" height="16" rx="12" fill="#ffffff" opacity="0.28"/>
   <rect x="223" y="206" width="46" height="40" rx="8" fill="#fbbf24" opacity="${b.power?0.55:0.14}"/>
   <rect x="210" y="266" width="72" height="12" rx="4" fill="#5d646e" stroke="var(--ink)" stroke-width="1.2"/>
   <text class="ins-num-sm" x="246" y="166" text-anchor="middle">${T("أنبوبة جايجر مولر","GM tube")}</text>
   <rect x="96" y="286" width="300" height="196" rx="12" fill="#2e3238" stroke="var(--ink)" stroke-width="1.6"/>
   <rect x="106" y="296" width="280" height="176" rx="9" fill="#1d2025"/>
   ${b14Screw(114,304)}${b14Screw(378,304)}${b14Screw(114,464)}${b14Screw(378,464)}
   <rect x="140" y="428" width="212" height="12" rx="4" class="ins-metal"/>
   <rect x="232" y="414" width="28" height="15" class="ins-metal"/>
   ${disc(246,404,b.stage)}
   ${rays}
   <g transform="translate(${plateX} 0)">
     <rect x="118" y="306" width="200" height="15" rx="4" fill="#5d646e" stroke="${b.kbd==="shut"?"#0d9488":"var(--ink)"}" stroke-width="${b.kbd==="shut"?2.2:1.3}" ${b.kbd==="shut"?"stroke-dasharray=\"6 4\"":""}/>
     <rect x="118" y="306" width="200" height="5" rx="2.5" fill="#ffffff" opacity="0.25"/>
     <rect x="306" y="301" width="24" height="25" rx="4" fill="#9aa0a8" stroke="var(--ink)" stroke-width="1.2"/>
   </g>
   <text class="ins-num-sm" x="246" y="500" text-anchor="middle">${T("لوح الحاجز الرصاصي: المسه لفتحه أو إغلاقه · ","Lead shutter plate: tap it to open or close it · ")}${b.shutter?T("مفتوح","OPEN"):T("مغلق","CLOSED")}</text>
   <text class="ins-num-sm" x="246" y="522" text-anchor="middle">${b.stage===1?T("حجرة العينات فارغة: الخلفية وحدها","sample chamber empty: background alone"):rdStageName(b.stage)}</text>`;
  /* ----- sample rack (right): the four stage discs ----- */
  let rack=`<rect x="420" y="286" width="286" height="196" rx="10" class="b13-body"/>
   <rect x="420" y="286" width="286" height="14" rx="10" class="b13-shade"/>
   <text class="ins-num-sm" x="563" y="282" text-anchor="middle">${T("رف العينات: المس قرصًا لتحميل مرحلته","SAMPLE RACK: tap a disc to load its stage")}</text>`;
  const rackNames=[T("الخلفية: الحجرة فارغة","Background: empty chamber"),T("المرجعية الحديثة: خشب حي","Modern reference: fresh wood"),T("العينة أ: فحم موقد قديم","Sample A: ancient hearth charcoal"),T("العينة ب: عظم مدفن قديم","Sample B: ancient burial bone")];
  for(let s=1;s<=4;s++){
    const y=310+(s-1)*42,sel=b.stage===s,rec=set[rdRecKey(s)]||(s===1?set.bg:null);
    rack+=`<rect x="432" y="${y}" width="262" height="36" rx="8" fill="var(--amber)" opacity="${sel?0.22:0.04}"/>`;
    rack+=`<rect x="432" y="${y}" width="262" height="36" rx="8" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2.2:1.1}"/>`;
    if(b.kbd==="st"+s)rack+=`<rect x="429" y="${y-3}" width="268" height="42" rx="10" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    if(s>1)rack+=disc(458,y+18,s).replace(/rx="34" ry="12"/g,'rx="17" ry="6"');
    else rack+=`<ellipse cx="458" cy="${y+18}" rx="17" ry="6" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 2"/>`;
    rack+=`<text class="ins-num" x="484" y="${y+23}">${rackNames[s-1]}${rec?T(" · سُجّلت ✓"," · recorded ✓"):""}</text>`;
  }
  let note=`<text class="ins-num-sm" x="360" y="560" text-anchor="middle">${T("فترة العدّ المعلنة 60 ثانية من زمن التجربة · عمر النصف المعلن للكربون 14 هو 5730 سنة · الأعمار المقبولة مخفية حتى الاستخراج","Stated counting interval 60 s of experiment time · stated carbon-14 half-life 5730 yr · accepted ages hidden until the extraction")}</text>
   <text class="ins-lc" x="360" y="586" text-anchor="middle">${T("العدد الواقف على شاشة العدّاد وزمنك على الساعة هما ما يُختم على كل مرحلة","The standing count on the counter screen and your time on the watch are what is stamped on every stage")}</text>`;
  return tray+unit+cham+rack+note+`<rect class="b13-bench" x="0" y="634" width="720" height="6"/>`;
}
function buildRd2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  /* Migrate a bench saved by the previous build (one dating
     deal, HTML chips and lever) into the sets shape: the
     saved deal becomes set 1 with its four stage records,
     and the other two sets carry the remaining distinct
     values of the generator sets paired in set order. */
  if(!Array.isArray(b.samples)){
    const B1=b.B!=null?b.B:LAB_RD.Bset[0],R01=b.R0!=null?b.R0:LAB_RD.R0set[0];
    const A11=b.age1!=null?b.age1:LAB_RD.A1set[0],A21=b.age2!=null?b.age2:LAB_RD.A2set[0];
    const rB=LAB_RD.Bset.filter(v=>v!==B1),rR=LAB_RD.R0set.filter(v=>v!==R01);
    const rA1=LAB_RD.A1set.filter(v=>v!==A11),rA2=LAB_RD.A2set.filter(v=>v!==A21);
    b.samples=[
      {B:B1,R0:R01,age1:A11,age2:A21,bg:b.bg||null,ref:b.ref||null,s1:b.s1||null,s2:b.s2||null},
      {B:rB[0],R0:rR[0],age1:rA1[0],age2:rA2[0],bg:null,ref:null,s1:null,s2:null},
      {B:rB[1],R0:rR[1],age1:rA1[1],age2:rA2[1],bg:null,ref:null,s1:null,s2:null}];
    b.ix=0;b.tblOpen=false;b.kbd="shut";
    if(b.stage===undefined)b.stage=1;
    if(b.shutter===undefined)b.shutter=false;
    delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.kbd)b.kbd="shut";
  const set0=rd2Set(b);
  b.B=set0.B;b.R0=set0.R0;b.age1=set0.age1;b.age2=set0.age2;
  b.bg=set0.bg;b.ref=set0.ref;b.s1=set0.s1;b.s2=set0.s2;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_RD.SCALE);
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="rd2State" style="margin:0 0 8px"></p>
   <div class="lab-matrow" style="align-items:center">
     <button type="button" class="lab-chip" id="rd2Stage1"></button>
     <button type="button" class="lab-chip" id="rd2Stage2"></button>
     <button type="button" class="lab-chip" id="rd2Stage3"></button>
     <button type="button" class="lab-chip" id="rd2Stage4"></button>
   </div>
   <div class="lab-scene" id="rd2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل التأريخ بالكربون المشع: المس مجموعة تأريخ على الصينية لتركيبها، والمس مفتاح الطاقة على وحدة العدّاد، والمس لوح الحاجز الرصاصي في الحجرة لفتحه أو إغلاقه، والمس قرصًا على رف العينات لتحميل مرحلته، واقرأ العدد على شاشة العدّاد، واستخدم الأسهم الأفقية لاختيار العنصر والإدخال لتشغيله","The radiocarbon dating workspace: tap a dating set on the tray to fit it, tap the power rocker on the counter unit, tap the lead shutter plate in the chamber to open or close it, tap a disc on the sample rack to load its stage, read the count on the counter screen, and use the horizontal arrow keys to choose a control and Enter to operate it")}"><svg id="rd2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة تأريخ بالكربون المشع واقعية: صينية عليها ثلاث مجموعات تأريخ، ووحدة عدّاد جايجر رقمية بمفتاح طاقة، وحجرة عينات مبطنة بالرصاص بأنبوبة جايجر ولوح حاجز منزلق وقرص العينة المحمّلة، ورف عينات عليه أقراص المراحل الأربع","A realistic radiocarbon dating bench: a tray with three dating sets, a digital Geiger counter unit with a power rocker, a lead-lined sample chamber with a Geiger tube, a sliding shutter plate and the loaded sample disc, and a sample rack with the discs of the four stages")}"></svg></div>
   <div id="rd2Sw" style="margin-top:10px"></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="rd2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="rd2Rec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="rd2Hint"></p>
   <div id="rd2TblPanel" style="display:none"></div>
   <div id="rd2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#rd2Hint");
  const svg=q("#rd2Svg");
  if(session.sw)q("#rd2Sw").appendChild(session.sw.el);
  const names=["A","B","C"];
  const paintScene=()=>{RD2_COUNT_TXT=""+rd2Count(session);if(svg)svg.innerHTML=rd2SceneInner(b);};
  const paintState=()=>{
    const set=rd2Set(b),ex=rd2Extract(set);
    const done=b.samples.filter(ss=>rd2Extract(ss).ok).length;
    const tb=q("#rd2TblBtn");
    if(tb)tb.textContent=T("جدول المراحل","Stages table")+" ("+((set.bg?1:0)+(set.ref?1:0)+(set.s1?1:0)+(set.s2?1:0))+"/4)";
    const rb=q("#rd2Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished"):T("تسجيل عدّ هذه المرحلة (العدد والزمن)","Record the count of this stage (count and time)");
    for(let s=1;s<=4;s++){
      const ch=q("#rd2Stage"+s);if(!ch)continue;
      const rec=set[rdRecKey(s)];
      ch.textContent=rdStageName(s)+(rec?T("، سُجّلت "," , recorded ")+AR(rec.N)+T(" عدّة"," counts"):"");
      ch.classList.toggle("on",b.stage===s);
      ch.classList.toggle("done",!!rec);
    }
    const stx=q("#rd2State");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("المجموعة قيد القياس: ","The set in use: ")+names[b.ix||0]+T(" من 3 على الصينية، خلفيتها ومعدّل مرجعيتها وعمرا عينتيها مخفية حتى استخراجها. المرحلة الحالية "," of 3 on the tray, its background, reference rate and the ages of its two samples hidden until its extraction. The current stage is ")+rdStageName(b.stage)+T("، والحاجز الرصاصي "," , and the lead shutter is ")+(b.shutter?T("مفتوح","OPEN"):T("مغلق","CLOSED"))+T("، والطاقة "," , and the power is ")+(b.power?T("مشغّلة","ON"):T("مطفأة","OFF"))+T(". فترة العدّ المعلنة 60 ثانية من زمن التجربة بمقياس مضغوط معلن: كل ثانية حقيقية تساوي 10 ثوانٍ من زمن التجربة. مراحل هذه المجموعة المسجلة ",". The stated counting interval is 60 seconds of experiment time on a declared compressed scale: one real second equals 10 experiment seconds. Recorded stages of this set are ")+((set.bg?1:0)+(set.ref?1:0)+(set.s1?1:0)+(set.s2?1:0))+T(" من 4 للاستخراج، والمجموعات المكتملة "," of 4 for the extraction, and completed sets are ")+done+T(" من 3، والمجموعة المعتمدة عند الإنهاء هي قيد القياس الآن."," of 3, and the set adopted at the finish is the one in use now.");
  };
  const paintAll=()=>{paintScene();paintState();paintRd2Data(session);};
  session._rd2Paint=paintAll;
  const syncSet=()=>{
    const s=rd2Set(b);
    b.B=s.B;b.R0=s.R0;b.age1=s.age1;b.age2=s.age2;
    b.bg=s.bg;b.ref=s.ref;b.s1=s.s1;b.s2=s.s2;
  };
  const fitSet=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;syncSet();
    b.stage=1;
    if(session.sw)session.sw.reset();
    paintAll();
    hint.textContent=T("ركّبت مجموعة التأريخ ","You fitted dating set ")+names[ix]+T(": مراحلها المسجلة "," : its recorded stages are ")+((rd2Set(b).bg?1:0)+(rd2Set(b).ref?1:0)+(rd2Set(b).s1?1:0)+(rd2Set(b).s2?1:0))+T(" من 4 محفوظة كما تركتها، وخلفيتها وعمراها خاصان بها وحدها ومخفيان حتى استخراجها. بيانات المجموعات الأخرى محفوظة كما هي ولا تتداخل أبدًا. صُفّرت الساعة ورجعت المنصة إلى مرحلة الخلفية."," of 4, preserved exactly as you left them, and its background and ages are its own alone, hidden until its extraction. The data of the other sets are preserved exactly as they are and never mix. The watch was reset and the bench returned to the background stage.");
  };
  const resetSwSoft=msg=>{
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){session.sw.reset();if(msg)hint.textContent=msg;}
  };
  const goStage=s=>{
    if(s===b.stage)return;
    const need=[null,null,"bg","ref","s1"][s];
    const set=rd2Set(b);
    if(need&&!set[need]){hint.textContent=T("هذه المرحلة مقفلة حتى تسجّل المرحلة التي قبلها: الترتيب إلزامي، فالخلفية أولًا، ثم المرجعية، ثم العينتان بالترتيب.","This stage stays locked until you record the stage before it: the order is compulsory, background first, then the reference, then the two samples in order.");return;}
    b.stage=s;b.kbd="st"+s;
    resetSwSoft(T("غيّرت المرحلة فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا كاملًا لهذه المرحلة.","You changed the stage, so the counter and the watch were reset: start a fresh full count for this stage."));
    paintAll();
    if(s>1&&!b.shutter)hint.textContent=T("المرحلة مفتوحة، لكن الحاجز الرصاصي ما زال مغلقًا: افتحه بلمس لوحه في الحجرة قبل بدء العدّ، فالحاجز مغلقًا لا يصل إشعاع العينة إلى الأنبوبة ويعدّ العدّاد الخلفية وحدها.","The stage is open, but the lead shutter is still closed: open it by tapping its plate in the chamber before you start counting, because with the shutter closed no sample radiation reaches the tube and the counter counts background alone.");
    if(s===1&&b.shutter)hint.textContent=T("رجعت إلى مرحلة الخلفية والحاجز الرصاصي مفتوح: أغلقه بلمس لوحه في الحجرة قبل العدّ، فالخلفية تُعرَّف بالحاجز مغلقًا.","You are back at the background stage with the lead shutter open: close it by tapping its plate in the chamber before counting, because the background is defined with the shutter closed.");
  };
  const toggleShutter=()=>{
    b.shutter=!b.shutter;b.kbd="shut";
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){
      session.sw.reset();
      hint.textContent=b.shutter
        ?T("فتحت الحاجز الرصاصي فانزلق لوحه في الحجرة وصُفّر العدّاد والساعة: العدّ الواحد يكون على حالة حاجز واحدة، فابدأ عدًّا جديدًا كاملًا والحاجز مفتوح.","You opened the lead shutter and its plate slid in the chamber, so the counter and the watch were reset: one count belongs to one shutter state, so start a fresh full count with the shutter open.")
        :T("أغلقت الحاجز الرصاصي فانزلق لوحه فوق العينة وصُفّر العدّاد والساعة: العدّ الواحد يكون على حالة حاجز واحدة، فابدأ عدًّا جديدًا كاملًا والحاجز مغلق.","You closed the lead shutter and its plate slid over the sample, so the counter and the watch were reset: one count belongs to one shutter state, so start a fresh full count with the shutter closed.");
    }
    paintAll();
  };
  const togglePower=()=>{
    b.power=!b.power;b.kbd="pwr";paintAll();
    hint.textContent=b.power?T("الطاقة مشغّلة: شاشة العدّاد مضيئة وتجمع حين تدور الساعة.","The power is on: the counter screen is lit and accumulates while the watch runs."):T("الطاقة مطفأة: العدّاد مظلم ولا تسجيل حتى تشغّلها من مفتاحها على وحدة العدّاد.","The power is off: the counter is dark and recording is disabled until you switch it on at its rocker on the counter unit.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#rd2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#rd2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  for(let s=1;s<=4;s++){const ch=q("#rd2Stage"+s);if(ch)ch.onclick=()=>goStage(s);}
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a tap. Every tap acts at pointerdown itself, and
     every hit area covers the whole drawing of its control:
     the full tray row, the full rocker, the full shutter
     plate and the full rack row. */
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/RD2_GEO.W,r.height/RD2_GEO.H);
    const ox=(r.width-RD2_GEO.W*sc)/2,oy=(r.height-RD2_GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e);
    if(p.x>=14&&p.x<=314&&p.y>=44&&p.y<=132){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-44)/28)));
      b.kbd="k"+row;
      if(row!==(b.ix||0))fitSet(row);else paintAll();
      return;
    }
    if(p.x>=580&&p.x<=692&&p.y>=44&&p.y<=106){togglePower();return;}
    /* The shutter hit area is the WHOLE drawn shutter
       assembly wherever it currently stands (it slides 92
       units when open): the full plate, its edge, the grey
       sliding bar and the slot knob at its end, with a clear
       margin around the drawing on every side, so a tap or
       a drag starting anywhere on the assembly toggles the
       shutter exactly as a tap on the bar does. The drawn
       assembly spans x 118..330 and y 301..326 before the
       slide (the knob alone is x 306..330, y 301..326, its
       centre at 318, 313.5): the hit area extends at least
       9 units past the knob's right edge, 15 above it and
       16 below it in both slid positions, and 18 past the
       plate's left end. Its right edge is capped at 431 so
       it never reaches the sample rack's hit area, which
       starts at x 432, and nothing tappable stands above
       or below the band, so no neighbouring control is
       swallowed. */
    const shX=b.shutter?92:0;
    const shR=Math.min(352+shX,431);
    if(p.x>=100+shX&&p.x<=shR&&p.y>=286&&p.y<=342){toggleShutter();return;}
    if(p.x>=432&&p.x<=694&&p.y>=310&&p.y<=478){
      const s=1+Math.max(0,Math.min(3,Math.floor((p.y-310)/42)));
      goStage(s);return;
    }
  });
  const sceneBox=q("#rd2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       horizontal arrows move the selection between the sets,
       the power rocker, the shutter plate and the four rack
       stages (the selected control carries the dashed teal
       frame), and Enter or Space operates the selected
       control. */
    const order=["k0","k1","k2","pwr","shut","st1","st2","st3","st4"];
    let ix=order.indexOf(b.kbd||"shut");if(ix<0)ix=4;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      ix=(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length;
      b.kbd=order[ix];paintAll();return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.kbd==="pwr")togglePower();
      else if(b.kbd==="shut")toggleShutter();
      else if(b.kbd&&b.kbd.charAt(0)==="k")fitSet(+b.kbd.charAt(1));
      else if(b.kbd&&b.kbd.indexOf("st")===0)goStage(+b.kbd.charAt(2));
    }
  });
  q("#rd2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا، فمن غير طاقة العدّاد مظلم ولا تسجيل.","The power is off: switch it on first; with no power the counter is dark and recording is disabled.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة العدّ، ثم سجّل.","Stop the stopwatch first at the end of the counting interval, then record.");return;}
    if(b.stage===1&&b.shutter){hint.textContent=T("الحاجز الرصاصي مفتوح: عدّ الخلفية يُعرَّف بالحاجز مغلقًا والحجرة فارغة، فأغلق الحاجز بلمس لوحه ثم أعد العدّ كاملًا من الصفر، فلا يُسجَّل عدّ خلفية والحاجز مفتوح.","The lead shutter is open: the background count is defined with the shutter closed and the chamber empty, so close the shutter by tapping its plate and repeat the full count from zero; no background count is recorded with the shutter open.");return;}
    if(b.stage>1&&!b.shutter){hint.textContent=T("الحاجز الرصاصي مغلق: لوح الرصاص يحجب إشعاع العينة عن الأنبوبة، فما جمعته حتى الآن هو الخلفية وحدها لا نشاط العينة. افتح الحاجز بلمس لوحه ثم أعد العدّ كاملًا من الصفر، فلا يُسجَّل عدّ عينة والحاجز مغلق.","The lead shutter is closed: the lead plate blocks the sample radiation from the tube, so what you have accumulated so far is background alone, not the sample activity. Open the shutter by tapping its plate and repeat the full count from zero; no sample count is recorded with the shutter closed.");return;}
    const tq=rdWatchT(session);
    if(!(tq>=LAB_RD.TMIN)){
      hint.textContent=T("العدّ لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(tq.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. عند هذه المعدّلات الصغيرة يشوّه تقريب العدد الصحيح وحده المعدّل المصحح، وفي العينة الأقدم يحرّك اللوغاريتمَ هذا التشويه إلى خطأ كبير في العمر، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The count has not completed the stated counting interval: the stopwatch reads "+tq.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. At these small rates, integer rounding alone distorts the corrected rate, and in the older sample the logarithm turns that distortion into a large error in the age, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.");
      return;
    }
    const N=rd2Count(session);
    if(!(N>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
    const set=rd2Set(b);
    if(b.stage===1)set.bg={N:N,t:tq,rate:rdR1(N*60/tq)};
    else set[rdRecKey(b.stage)]={N:N,t:tq,tot:rdR1(N*60/tq)};
    syncSet();
    session.sw.reset();
    paintAll();
    hint.textContent=b.stage===1
      ?T("سُجّلت خلفية هذه المجموعة: معدّلها من عدّك وزمنك، وستطرحه المنصة من كل مرحلة لاحقة لها. افتح الحاجز الرصاصي بلمس لوحه في الحجرة، ثم حمّل المرحلة الثانية من رف العينات أو شرائح المراحل.","Background of this set recorded: its rate comes from your count and your time, and the bench will subtract it from every later stage of this set. Open the lead shutter by tapping its plate in the chamber, then load stage two from the sample rack or the stage chips.")
      :T("سُجّل عدّ المرحلة في جدول هذه المجموعة وصُفّرت الساعة. انتقل إلى المرحلة التالية من الرف أو الشرائح وكرر العدّ الكامل بالفترة نفسها.","Stage count recorded in the table of this set and the watch reset. Move to the next stage from the rack or the chips and repeat the full count over the same interval.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: it
     keeps the stopwatch display and the accumulating counter
     honest to the same experiment clock, repainting the
     counter unit only when its displayed count changes. */
  let lastCountKey="";
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw)session.sw.update();
    const key=(b.power?1:0)+"|"+rd2Count(session)+"|"+(b.shutter?1:0);
    if(key!==lastCountKey){lastCountKey=key;paintScene();}
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintRd2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#rd2TblPanel"),pD=stage.querySelector("#rd2Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const set=rd2Set(b),ex=rd2Extract(set);
  const names=["A","B","C"];
  const recs=[];
  if(set.bg)recs.push({stage:1,N:set.bg.N,t:set.bg.t,tot:set.bg.rate,corr:null});
  if(set.ref)recs.push({stage:2,N:set.ref.N,t:set.ref.t,tot:set.ref.tot,corr:rdR1(set.ref.tot-set.bg.rate)});
  if(set.s1)recs.push({stage:3,N:set.s1.N,t:set.s1.t,tot:set.s1.tot,corr:rdR1(set.s1.tot-set.bg.rate)});
  if(set.s2)recs.push({stage:4,N:set.s2.N,t:set.s2.t,tot:set.s2.tot,corr:rdR1(set.s2.tot-set.bg.rate)});
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول مجموعة ","Table of set ")}<b>Set ${names[b.ix||0]}</b>${T(". المعدّل المصحح هو المعدّل الكلي مطروحًا منه معدّل خلفية هذه المجموعة المقاس في مرحلتها الأولى، وهو المعدّل الذي يدخل التأريخ.",". The corrected rate is the total rate minus the background rate of this set measured in its first stage, and it is the rate that enters the dating.")}</p>`;
  if(!recs.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا مراحل مسجلة بعد لهذه المجموعة: قِس الخلفية أولًا بالحاجز مغلقًا، ثم المرجعية، ثم العينتين بالترتيب.","No stages recorded yet for this set: measure the background first with the shutter closed, then the reference, then the two samples in order.")}</p>`;
  }else{
    const body=recs.map(r=>`<tr><td>${rdStageName(r.stage)}</td><td dir="ltr">${r.N}</td><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.tot.toFixed(1)}</td><td dir="ltr">${r.corr==null?"-":r.corr.toFixed(1)}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("المرحلة","Stage")}</th><th>${T("العدد الكلي N","Total count N")}</th><th>${T("زمن العدّ t (ث)","Counting time t (s)")}</th><th>${T("المعدّل الكلي (عدّ/دقيقة)","Total rate (counts/min)")}</th><th>${T("المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)")}</th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.innerHTML=th;
  let out=`<h3 style="margin:14px 0 4px">${T("الرسوم والاستخراج","Graphs and extraction")} · Set ${names[b.ix||0]}</h3>`;
  if(!ex.ok){
    const miss=ex.miss.map(m=>{
      if(m.k==="bg")return T("عدّ الخلفية بالحاجز مغلقًا","the background count with the shutter closed");
      if(m.k==="ref")return T("عدّ العينة المرجعية الحديثة","the count of the modern reference sample");
      if(m.k==="s1")return T("عدّ العينة أ","the count of sample A");
      if(m.k==="s2")return T("عدّ العينة ب","the count of sample B");
      return T("معدّلات مصححة صالحة للتأريخ","corrected rates valid for dating");
    });
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل المراحل الأربع لهذه المجموعة. الناقص الآن: ","The graph and extraction unlock when all four stages of this set are complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  out+=labPlot12(ex.pts,{prefix:"rd2G",aria:T("رسم لوغاريتم المعدّل المصحح مقابل العمر الذي قسته لكل عينة مع خط أفضل مطابقة","Graph of the logarithm of the corrected rate against the age you measured for each sample, with a best fit line"),xTitle:T("العمر (سنة)","Age (years)"),yTitle:T("لوغاريتم المعدّل المصحح","ln corrected rate"),zeroX:true,fit:ex.fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  out+=`<p class="lab-eq" dir="ltr">ln R = ${ex.fit.slope.toExponential(3)} · t + ${ex.fit.inter.toFixed(3)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("المعدّل المصحح للمرجعية الحديثة (نقطة صفر الساعة)","Corrected rate of the modern reference (the zero point of the clock)")}</span><b dir="ltr">${ex.corrRef.toFixed(1)} counts/min</b></div>
     <div class="lab-xrow"><span>${T("المعدّل المصحح للعينة أ","Corrected rate of sample A")}</span><b dir="ltr">${ex.corr1.toFixed(1)} counts/min</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر أ ١: نسبة المعدّلين R₀ على R بأرقامك أنت","Age A computation step 1: the ratio of the rates R0 over R, with your own numbers")}</span><b dir="ltr">${ex.corrRef.toFixed(1)} ÷ ${ex.corr1.toFixed(1)} = ${ex.ratio1.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر أ ٢: لوغاريتم النسبة","Age A computation step 2: the logarithm of the ratio")}</span><b dir="ltr">ln ${ex.ratio1.toFixed(3)} = ${ex.ln1.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر أ ٣: العمر يساوي (عمر النصف على ln2) في لوغاريتم النسبة","Age A computation step 3: the age equals (half-life over ln 2) times the logarithm of the ratio")}</span><b dir="ltr">${ex.C.toFixed(1)} × ${ex.ln1.toFixed(3)} = ${Math.round(ex.age1)} yr</b></div>
     <div class="lab-xrow"><span>${T("عمرك للعينة أ من نسبة المعدّلين","Your age for sample A from the ratio of the rates")}</span><b dir="ltr">${Math.round(ex.age1)} yr</b></div>
     <div class="lab-xrow"><span>${T("العمر المقبول للعينة أ في هذه المجموعة","Accepted age of sample A in this set")}</span><b dir="ltr">${set.age1} yr</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ عمر العينة أ","Percentage error of the age of sample A")}</span><b dir="ltr">${ex.err1.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("المعدّل المصحح للعينة ب","Corrected rate of sample B")}</span><b dir="ltr">${ex.corr2.toFixed(1)} counts/min</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر ب ١: نسبة المعدّلين R₀ على R بأرقامك أنت","Age B computation step 1: the ratio of the rates R0 over R, with your own numbers")}</span><b dir="ltr">${ex.corrRef.toFixed(1)} ÷ ${ex.corr2.toFixed(1)} = ${ex.ratio2.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر ب ٢: لوغاريتم النسبة","Age B computation step 2: the logarithm of the ratio")}</span><b dir="ltr">ln ${ex.ratio2.toFixed(3)} = ${ex.ln2.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر ب ٣: العمر يساوي (عمر النصف على ln2) في لوغاريتم النسبة","Age B computation step 3: the age equals (half-life over ln 2) times the logarithm of the ratio")}</span><b dir="ltr">${ex.C.toFixed(1)} × ${ex.ln2.toFixed(3)} = ${Math.round(ex.age2)} yr</b></div>
     <div class="lab-xrow"><span>${T("عمرك للعينة ب من نسبة المعدّلين","Your age for sample B from the ratio of the rates")}</span><b dir="ltr">${Math.round(ex.age2)} yr</b></div>
     <div class="lab-xrow"><span>${T("العمر المقبول للعينة ب في هذه المجموعة","Accepted age of sample B in this set")}</span><b dir="ltr">${set.age2} yr</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ عمر العينة ب","Percentage error of the age of sample B")}</span><b dir="ltr">${ex.err2.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="rd2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const e2=rd2Extract(ss);
    return "Set "+names[i2]+": "+(e2.ok?T("مكتملة، عمراها ","complete, its ages are ")+Math.round(e2.age1)+" / "+Math.round(e2.age2)+T(" سنة"," yr"):T("مراحل ","stages ")+((ss.bg?1:0)+(ss.ref?1:0)+(ss.s1?1:0)+(ss.s2?1:0))+"/4");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم المجموعات: ","Sets progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#rd2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "أرّخت عينتين أثريتين بالكربون المشع بنفسك بمجموعة "+names[b.ix||0]+": بدأت بالخلفية وحدها والحاجز الرصاصي مغلق فوجدت معدّلها "+AR(set.bg.rate.toFixed(1))+" عدّ/دقيقة من عدّك أنت، ثم عدّت العينة المرجعية الحديثة فجاء معدّلها المصحح "+AR(ex.corrRef.toFixed(1))+" عدّ/دقيقة، وهو نقطة صفر الساعة. ثم عدّت العينة أ (فحم الموقد) والعينة ب (عظم المدفن) بالفترة نفسها وصححت معدّليهما بخلفية هذه المجموعة، فجاء عمر أ عندك "+AR(Math.round(ex.age1))+" سنة مقابل المقبول "+AR(set.age1)+" سنة، بنسبة خطأ "+AR(ex.err1.toFixed(1))+"٪، وعمر ب عندك "+AR(Math.round(ex.age2))+" سنة مقابل المقبول "+AR(set.age2)+" سنة، بنسبة خطأ "+AR(ex.err2.toFixed(1))+"٪. الدرس: الكائن الحي يبدّل كربونه مع الهواء طوال حياته فتبقى نسبة الكربون 14 فيه ثابتة، ومن لحظة موته يقف التبديل وتبدأ النسبة بالتنصيف كل 5730 سنة، فنسبة المعدّلين وحدها، لا المعدّل المطلق، هي الساعة.",
      "You dated two ancient samples by radiocarbon yourself with set "+names[b.ix||0]+": you began with the background alone, the lead shutter closed, and found its rate to be "+set.bg.rate.toFixed(1)+" counts per minute from your own count, then you counted the modern reference sample and its corrected rate came out as "+ex.corrRef.toFixed(1)+" counts per minute, the zero point of the clock. Then you counted sample A (the hearth charcoal) and sample B (the burial bone) over the same interval and corrected their rates by the background of this set, giving your age for A as "+Math.round(ex.age1)+" years against the accepted "+set.age1+" years, a percentage error of "+ex.err1.toFixed(1)+"%, and your age for B as "+Math.round(ex.age2)+" years against the accepted "+set.age2+" years, a percentage error of "+ex.err2.toFixed(1)+"%. The lesson: a living organism exchanges its carbon with the air all its life, so its carbon-14 fraction stays fixed, and from the moment of death the exchange stops and the fraction starts halving every 5730 years, so the ratio of the two rates alone, not the absolute rate, is the clock.");
    completeExp(session.exp,ex.score,explain);
    if(session._rd2Paint)session._rd2Paint();
  };
}

/* ---------- Round N3 descriptors (replace the batch 18/19 entries) ---------- */
Object.assign(LAB_DEFS,{
  44:{
    n:44,kind:"bench",
    formula:"I = I_0\\,e^{-\\mu x}, \\qquad x_{1/2} = \\frac{\\ln 2}{\\mu}",
    init(session){
      const B1=LAB_ABS.Bset[ri(0,LAB_ABS.Bset.length-1)];
      const R1={a:LAB_ABS.Aset[ri(0,LAB_ABS.Aset.length-1)],b:LAB_ABS.Btset[ri(0,LAB_ABS.Btset.length-1)],g:LAB_ABS.Gset[ri(0,LAB_ABS.Gset.length-1)]};
      const H1=LAB_ABS.HVTset[ri(0,LAB_ABS.HVTset.length-1)];
      const rB=LAB_ABS.Bset.filter(v=>v!==B1),rH=LAB_ABS.HVTset.filter(v=>v!==H1);
      const rA=LAB_ABS.Aset.filter(v=>v!==R1.a),rBt=LAB_ABS.Btset.filter(v=>v!==R1.b),rG=LAB_ABS.Gset.filter(v=>v!==R1.g);
      const samples=[
        {B:B1,R:R1,HVT:H1,bg:null,rows:[]},
        {B:rB[0],R:{a:rA[0],b:rBt[0],g:rG[0]},HVT:rH[0],bg:null,rows:[]},
        {B:rB[1],R:{a:rA[1],b:rBt[1],g:rG[1]},HVT:rH[1],bg:null,rows:[]}];
      session.bench={samples:samples,ix:0,B:B1,R:R1,HVT:H1,bg:null,power:false,stage:1,src:"a",abs:"none",tblOpen:false,kbd:"srca"};
      session.rows=samples[0].rows;
    },
    instructions:{
      ar:{
        aim:"قياس كيف تخترق إشعاعات ألفا وبيتا وجاما ماصّات معلنة، واستخراج سمك تنصيف جاما في الرصاص من معدّلاتك المصححة.",
        idea:"الإشعاعات الثلاثة شخصيات مختلفة: ألفا ثقيل ومشحون فيفرّغ طاقته بالتأيين الكثيف على مسافة قصيرة فتوقفه ورقة، وبيتا أخف وأسرع فيمتد مداه مليمترات في المعدن، وجاما فوتونات بلا مدى قاطع: كل سمك إضافي من الرصاص يضرب شدته في العامل نفسه، فتهبط أسيًا ولا تقف أبدًا عند سمك محدد. وسمك التنصيف هو السمك الذي يخفض المعدّل إلى نصفه بالضبط، وهو ثابت لكل مادة وطاقة. وكما في كل عدّ إشعاعي، الخلفية جزء من كل عدد، فتُقاس أولًا بالحاجز مغلقًا وتُطرح من كل صف بشفافية. على الصينية ثلاث مجموعات مصادر من مجموعات المولّد نفسها، لكل مجموعة خلفيتها ومعدّلات مصادرها وسمك تنصيفها وجدولها ورسمها واستخراجها المحفوظة؛ وإكمال مجموعة واحدة يحقق هدف التجربة.",
        steps:[
          "المس المجموعة الأولى على الصينية أعلى يسار مساحة العمل لتركيبها، ثم المس مفتاح الطاقة المرسوم على وحدة عدّاد جايجر أعلى اليمين لتشغيلها، وابقَ في المرحلة الأولى: الحاجز الرصاصي المرسوم مغلق على المصدر المركّب، فالعدّاد يعدّ إشعاع الخلفية وحده.",
          "شغّل ساعة الإيقاف بزرها واترك العدّاد يجمع طوال فترة العدّ المعلنة كاملة، 60 ثانية من زمن التجربة، ثم أوقفها قرب 60.0 قدر استطاعتك: زمنك أنت هو ما يُسجَّل ويُحسب به المعدّل، ولا يُسجَّل إلا عدّ كامل الفترة.",
          "اضغط زر تسجيل عدّ الخلفية: تحفظ المنصة معدّل خلفية هذه المجموعة لتطرحه من كل صف لاحق لها، ثم افتح المرحلة الثانية من شريحة المرحلة أو بلمس غطاء الحاجز الرصاصي في المشهد.",
          "المس وعاء مصدر ألفا في صف الأوعية لاختياره، والمس خلية «بدون ماصّ» على رف الماصّات أسفل المشهد، وعُدّ بالفترة نفسها بالضبط وسجّل، ثم المس صفيحة الورقة على الرف وعُدّ وسجّل: الصفيحة التي تلمسها هي التي تقف في فتحة الماصّات في الشعاع، وهذان الصفان هما حكم الورقة على ألفا.",
          "المس وعاء مصدر بيتا وعُدّ وسجّل عند: بدون ماصّ، ثم ألمنيوم 0.5 و1 و2 و4 مم بلمس صفائحها على الرف بالترتيب.",
          "المس وعاء مصدر جاما وعُدّ وسجّل عند: بدون ماصّ، ثم رصاص 5 و10 و20 مم (وتستطيع إضافة رصاص 2 مم أو ماصّات أخرى للمقارنة، فالجدول يقبلها كلها). وباللوحة المفاتيح: اضغط مساحة العمل للتركيز، والأسهم الأفقية تختار العنصر (المجموعات، مفتاح الطاقة، أوعية المصادر، الحاجز، رف الماصّات)، والأسهم الرأسية تنقّل اختيار الرف بين الماصّات، والإدخال يشغّل العنصر المختار.",
          "افتح جدول هذه المجموعة بزر الجدول داخل مساحة العمل لمراجعة صفوفها، ثم انزل إلى الرسم والاستخراج أسفل مساحة العمل: اقرأ سمك تنصيف جاما من ميل خطك مقابل المقبول، وسمك تنصيف بيتا، والأحكام الثلاثة على معدّلاتك أنت، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"تحسب المنصة معدّل كل صف من عددك وزمنك وتطرح منه معدّل خلفية هذه المجموعة المقاس، ثم ترسم لوغاريتم المعدّل المصحح مقابل السمك مرتين: لبيتا في الألمنيوم (النقاط ذات المعدّل 20 عدّ/دقيقة فأكثر فقط، لأن لوغاريتم معدّل قريب من الخلفية لا يحمل معلومة) ولجاما في الرصاص، وتُمرّر خط أفضل مطابقة بالمربعات الصغرى في كل مرة، بمقطعٍ حرّ يُقدَّر من نقاطك نفسها. مقدار ميل خط جاما هو معامل الامتصاص μ، وسمك تنصيفك هو ln2 على μ، وتقارنه المنصة بسمك تنصيف المجموعة المقبول مع نسبة الخطأ. ثم تتحقق من ثلاثة أحكام على معدّلاتك أنت بعتبات معلنة: ألفا مع الورقة عند 5٪ أو أقل من قيمته بلا ماصّ، وبيتا عند ألمنيوم 4 مم عند 5٪ أو أقل، وجاما عند رصاص 20 مم بين 10٪ و60٪ من قيمته بلا ماصّ.",
        watch:"أخطاء شائعة: تخطي قياس الخلفية أو تغيير فترة العدّ بين الصفوف، فالأعداد لا تقارَن إلا بفترة واحدة معلنة وخلفية واحدة مقاسة للمجموعة نفسها. وتغيير المصدر أو الماصّ في منتصف العدّ بلمس وعاء أو صفيحة: التغيير يصفّر العدّاد والساعة، فأكمل كل عدّ حتى النهاية. والحكم على جاما بأنه «توقف» لأنه ضعف: الضعف الأسي لا يصل إلى الصفر أبدًا، والحكم الصحيح يُبنى على النسبة المتبقية لا على الانطباع. وخلط صفوف المجموعات: كل مجموعة لها جدولها المحفوظ، فأنهِ مجموعتك المركبة قبل أن تبدّلها."
      },
      en:{
        aim:"To measure how alpha, beta and gamma radiation penetrate stated absorbers, and to extract the half-value thickness of gamma in lead from your own corrected rates.",
        idea:"The three radiations are different characters: alpha is heavy and charged, so it dumps its energy in dense ionization over a short distance and a sheet of paper stops it; beta is lighter and faster, so its range stretches to millimetres in metal; gamma photons have no definite range at all, because every added thickness of lead multiplies their intensity by the same factor, so it falls exponentially and never stops at a definite thickness. The half-value thickness is the thickness that reduces the rate to exactly half, a constant for each material and energy. And as in all radiation counting, the background is part of every count, so it is measured first with the shutter closed and subtracted transparently from every row. On the tray stand three source kits from the bench's own generator sets, each kit with its own background, source rates, half-value thickness, table, graphs and extraction preserved; completing one kit satisfies the goal of the experiment.",
        steps:[
          "Tap the first kit on the tray at the top left of the workspace to fit it, then tap the drawn power rocker on the Geiger counter unit at the top right to switch it on, and stay in stage one: the drawn lead shutter is closed over the fitted source, so the counter counts background radiation alone.",
          "Start the stopwatch with its own button and let the counter accumulate for the full stated counting interval, 60 seconds of experiment time, then stop it as close to 60.0 as you can: your own time is what is recorded and what the rate is computed from, and only a full interval count is recorded.",
          "Press Record the background count: the bench stores the background rate of this kit to subtract from every later row of it, then open stage two from the stage chip or by tapping the lead shutter cover in the scene.",
          "Tap the alpha source pot in the row of pots to select it, tap the no absorber cell on the absorber rack at the foot of the scene, count over exactly the same interval and record, then tap the paper sheet on the rack, count and record: the sheet you tap is the one that stands in the absorber slot in the beam, and these two rows are the verdict of paper on alpha.",
          "Tap the beta source pot and count and record at: no absorber, then aluminium 0.5, 1, 2 and 4 mm by tapping their sheets on the rack in order.",
          "Tap the gamma source pot and count and record at: no absorber, then lead 5, 10 and 20 mm (you may add lead 2 mm or other absorbers for comparison; the table accepts them all). By keyboard: tap the workspace to focus it, the horizontal arrows choose the control (the kits, the power rocker, the source pots, the shutter, the absorber rack), the vertical arrows move the rack selection between absorbers, and Enter operates the selected control.",
          "Open the table of this kit with the table button inside the workspace to review its rows, then go down to the graphs and extraction below the workspace: read your gamma half-value thickness from your slope against the accepted value, your beta half-value thickness, and the three verdicts on your own rates, then press the finish button."
        ],
        extract:"The bench computes each row rate from your own count and time, subtracts the measured background rate of this kit, then plots the logarithm of the corrected rate against thickness twice: for beta in aluminium (only the points with a rate of 20 counts per minute or more, because the logarithm of a near background rate carries no information) and for gamma in lead, fitting a least squares line each time, with a free intercept estimated from your own points. The magnitude of the slope of your gamma line is the absorption coefficient μ, and your half-value thickness is ln 2 over μ, which the bench compares with the accepted value of the kit, with the percentage error. It then checks three verdicts on your own rates with stated thresholds: alpha with paper at 5 percent or less of its unshielded rate, beta at 4 mm of aluminium at 5 percent or less, and gamma at 20 mm of lead between 10 and 60 percent of its unshielded rate.",
        watch:"Common mistakes: skipping the background measurement or changing the counting interval between rows, since counts are only comparable under one stated interval and one background measured for the same kit. Changing the source or the absorber in the middle of a count by tapping a pot or a sheet: the change resets the counter and the watch, so finish every count to the end. And judging gamma as stopped because it weakened: exponential weakening never reaches zero, and the correct verdict is built on the remaining fraction, not on an impression. And mixing the rows of the kits: each kit has its own preserved table, so finish your fitted kit before you swap it."
      }
    }
  },
  52:{
    n:52,kind:"bench",
    formula:"t = \\frac{T_{1/2}}{\\ln 2}\\,\\ln\\frac{R_0}{R}, \\qquad T_{1/2} = 5730\\ \\mathrm{yr}",
    init(session){
      const B1=LAB_RD.Bset[ri(0,LAB_RD.Bset.length-1)];
      const R01=LAB_RD.R0set[ri(0,LAB_RD.R0set.length-1)];
      const A11=LAB_RD.A1set[ri(0,LAB_RD.A1set.length-1)];
      const A21=LAB_RD.A2set[ri(0,LAB_RD.A2set.length-1)];
      const rB=LAB_RD.Bset.filter(v=>v!==B1),rR=LAB_RD.R0set.filter(v=>v!==R01);
      const rA1=LAB_RD.A1set.filter(v=>v!==A11),rA2=LAB_RD.A2set.filter(v=>v!==A21);
      const samples=[
        {B:B1,R0:R01,age1:A11,age2:A21,bg:null,ref:null,s1:null,s2:null},
        {B:rB[0],R0:rR[0],age1:rA1[0],age2:rA2[0],bg:null,ref:null,s1:null,s2:null},
        {B:rB[1],R0:rR[1],age1:rA1[1],age2:rA2[1],bg:null,ref:null,s1:null,s2:null}];
      session.bench={samples:samples,ix:0,B:B1,R0:R01,age1:A11,age2:A21,bg:null,ref:null,s1:null,s2:null,power:false,shutter:false,stage:1,tblOpen:false,kbd:"shut"};
      session.rows=[];
    },
    instructions:{
      ar:{
        aim:"تأريخ عينتين أثريتين مجهولتين بقياس معدّل عدّ الكربون 14 فيهما نسبة إلى عينة حديثة مرجعية تقيسها بنفسك.",
        idea:"الكائن الحي يتبادل الكربون مع الغلاف الجوي طوال حياته، فتبقى نسبة الكربون 14 إلى الكربون 12 فيه ثابتة عند القيمة الجوية. فإذا مات توقف التبادل وبدأت الساعة: مخزون الكربون 14 يضمحل بعمر نصف 5730 سنة ولا يُعوَّض، فتهبط النسبة بلا توقف. ولأن المعدّل الذي يعدّه الجهاز يتناسب مع النسبة الباقية، فإن نسبة معدّل العينة المصحح إلى معدّل عينة حديثة هي كسر البقاء نفسه، واللوغاريتم يقلب هذا الكسر إلى زمن. ولا عدّ يخلو من الخلفية، فتُقاس أولًا بالحاجز مغلقًا وتُطرح من كل مرحلة. على الصينية ثلاث مجموعات تأريخ من مجموعات المولّد نفسها، لكل مجموعة خلفيتها ومعدّل مرجعيتها وعمرا عينتيها وجدول مراحلها ورسمها واستخراجها المحفوظة؛ وإكمال مجموعة واحدة يحقق هدف التجربة.",
        steps:[
          "المس المجموعة الأولى على الصينية أعلى يسار مساحة العمل لتركيبها، ثم المس مفتاح الطاقة المرسوم على وحدة عدّاد جايجر أعلى اليمين لتشغيلها، وابقَ في المرحلة الأولى وتأكد أن لوح الحاجز الرصاصي في الحجرة على «مغلق»: اللوح فوق الحجرة الفارغة، فالعدّاد يعدّ إشعاع الخلفية وحده. والحاجز يُفتح ويُغلق بلمس لوحه المرسوم داخل الحجرة نفسه.",
          "شغّل ساعة الإيقاف بزرها واترك العدّاد يجمع طوال فترة العدّ المعلنة كاملة، 60 ثانية من زمن التجربة، ثم أوقفها عند 60.0: لا يُسجَّل أي عدّ قبل اكتمال الفترة كاملة (59.5 ثانية على الأقل بدقة الساعة)، فإن أوقفتها قبل اكتمالها فأعد تشغيلها من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة، وزمنك المسجل بدقة 0.1 ثانية هو ما يُحسب به المعدّل.",
          "اضغط زر تسجيل عدّ المرحلة: تحفظ المنصة لهذه المجموعة العدد والزمن ومعدّل الخلفية المحسوب منهما لتطرحه من كل مرحلة لاحقة لها.",
          "المس لوح الحاجز الرصاصي في الحجرة لفتحه حتى ينزلق جانبًا، ثم المس قرص العينة المرجعية الحديثة على رف العينات يمين المشهد (أو افتح المرحلة الثانية من شرائح المراحل): العينة المرجعية على الصينية داخل الحجرة. عُدّ بالفترة نفسها كاملة وسجّل: معدّلها المصحح هو نقطة صفر ساعتك. والحاجز مغلقًا لا يصل إشعاع أي عينة إلى العدّاد، فلا يُسجَّل عدّ عينة والحاجز مغلق.",
          "المس قرص العينة أ على الرف لفتح المرحلة الثالثة: فحم من موقد قديم. عُدّ بالفترة نفسها بالضبط وسجّل.",
          "المس قرص العينة ب على الرف لفتح المرحلة الرابعة: عظم من مدفن قديم. عُدّ بالفترة نفسها بالضبط وسجّل. وباللوحة المفاتيح: اضغط مساحة العمل للتركيز، والأسهم الأفقية تختار العنصر (المجموعات، مفتاح الطاقة، لوح الحاجز، أقراص الرف)، والإدخال يشغّل العنصر المختار.",
          "افتح جدول مراحل هذه المجموعة بزر الجدول داخل مساحة العمل لمراجعة أعدادها، ثم انزل إلى الرسم والاستخراج أسفل مساحة العمل: اقرأ عمر كل عينة من نسبة معدّلها المصحح إلى معدّل المرجعية مقابل عمرها المقبول ونسبة الخطأ، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"تحسب المنصة معدّل كل مرحلة من عددك وزمنك أنت وتطرح منه معدّل خلفية هذه المجموعة المقاس، ثم تؤرخ كل عينة بالعلاقة المعلنة: العمر يساوي عمر النصف على ln2 مضروبًا في لوغاريتم نسبة معدّل المرجعية المصحح إلى معدّل العينة المصحح. وتقارن عمرك لكل عينة بعمرها المقبول في هذه المجموعة مع نسبة الخطأ، وترسم لوغاريتم المعدّل المصحح مقابل أعمارك المقاسة مع خط أفضل مطابقة لترى الهبوط الأسي نفسه. وفي لوحة الاستخراج ترى خطوات حساب كل عمر بأرقامك أنت معروضة خطوة خطوة: نسبة المعدّلين المصححين، ثم لوغاريتمها الطبيعي، ثم ضربها في عمر النصف على ln2.",
        watch:"أخطاء شائعة: تخطي قياس الخلفية أو قياسها بعد العينات، فكل عدّ يشمل الخلفية والطرح لا يصح إلا بخلفية مقاسة للمجموعة نفسها وبالترتيب نفسه. وتغيير فترة العدّ بين المراحل: الفترة المختلفة تجعل المعدّلات غير قابلة للمقارنة في نسبة واحدة، فالفترة الواحدة المعلنة لكل عدّ. وتغيير المرحلة أو حالة الحاجز في منتصف العدّ بلمس قرص أو اللوح: التغيير يصفّر العدّاد والساعة، فأكمل عدّ كل مرحلة حتى النهاية. وخلط مراحل المجموعات: كل مجموعة لها جدولها المحفوظ، فأنهِ مجموعتك المركبة قبل أن تبدّلها."
      },
      en:{
        aim:"To date two unknown ancient samples by measuring their carbon-14 count rates relative to a modern reference sample that you measure yourself.",
        idea:"A living organism exchanges carbon with the atmosphere all its life, so the ratio of carbon-14 to carbon-12 inside it stays fixed at the atmospheric value. When it dies the exchange stops and the clock starts: the carbon-14 stock decays with a half-life of 5730 years and is never replaced, so the ratio falls without pause. Because the rate the counter registers is proportional to the surviving fraction, the ratio of a sample corrected rate to the rate of a modern sample is the survival fraction itself, and the logarithm turns that fraction into a time. And no count is free of the background, so it is measured first with the shutter closed and subtracted from every stage. On the tray stand three dating sets from the bench's own generator sets, each set with its own background, reference rate, two sample ages, stage table, graph and extraction preserved; completing one set satisfies the goal of the experiment.",
        steps:[
          "Tap the first set on the tray at the top left of the workspace to fit it, then tap the drawn power rocker on the Geiger counter unit at the top right to switch it on, and stay in stage one, and make sure the lead shutter plate in the chamber is at CLOSED: the plate sits over the empty chamber, so the counter counts background radiation alone. The shutter is opened and closed by tapping its drawn plate inside the chamber itself.",
          "Start the stopwatch with its own button and let the counter accumulate for the full stated counting interval, 60 seconds of experiment time, then stop it at 60.0: no count is recorded before the full interval is complete (at least 59.5 seconds at the watch least count), and if you stop it early, restart it where it stopped and the counter keeps accumulating until the interval is complete; your recorded time, at 0.1 second granularity, is what the rate is computed from.",
          "Press Record the count of this stage: the bench stores for this set the count, the time, and the background rate computed from them, to subtract from every later stage of it.",
          "Tap the lead shutter plate in the chamber to open it until it slides aside, then tap the disc of the modern reference sample on the sample rack at the right of the scene (or open stage two from the stage chips): the reference sample is on the tray inside the chamber. Count over the full same interval and record: its corrected rate is the zero point of your clock. With the shutter closed no sample radiation reaches the counter, so no sample count is recorded with the shutter closed.",
          "Tap the disc of sample A on the rack to open stage three: charcoal from an ancient hearth. Count over exactly the same interval and record.",
          "Tap the disc of sample B on the rack to open stage four: bone from an ancient burial. Count over exactly the same interval and record. By keyboard: tap the workspace to focus it, the horizontal arrows choose the control (the sets, the power rocker, the shutter plate, the rack discs), and Enter operates the selected control.",
          "Open the stages table of this set with the table button inside the workspace to review its counts, then go down to the graph and extraction below the workspace: read the age of each sample from the ratio of its corrected rate to the reference rate, against its accepted age and the percentage error, then press the finish button."
        ],
        extract:"The bench computes each stage rate from your own count and time and subtracts the measured background rate of this set, then dates each sample with the stated relation: the age equals the half-life over ln 2 times the logarithm of the ratio of the reference corrected rate to the sample corrected rate. It compares your age for each sample with its accepted age in this set, with the percentage error, and plots the logarithm of the corrected rate against your measured ages with a best fit line so you can see the exponential fall itself. In the extraction panel you see the computation steps of each age with your own numbers, step by step: the ratio of the two corrected rates, then its natural logarithm, then its product with the half-life over ln 2.",
        watch:"Common mistakes: skipping the background measurement or measuring it after the samples, since every count includes the background and the subtraction is only valid with a background measured for the same set and in the same order. Changing the counting interval between stages: different intervals make the rates not comparable in a single ratio, so keep the one stated interval for every count. And changing the stage or the shutter state in the middle of a count by tapping a disc or the plate: changing resets the counter and the watch, so finish each stage count to the end. And mixing the stages of the sets: each set has its own preserved table, so finish your fitted set before you swap it."
      }
    }
  }
});
LAB_BENCH_BUILDERS[44]=buildAb2Bench;
LAB_BENCH_BUILDERS[52]=buildRd2Bench;
