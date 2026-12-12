"use strict";
/* Experiment 9 bench, split from s175.js for per-experiment lazy loading. */
/* ================================================================
   FLUIDS ROUND F2 REBUILD (Experiments 9 and 24 only): the two
   benches rebuilt to the platform's realistic-bench paradigm (one
   unified workspace, direct manipulation only, readings stamped
   from the standing displayed values, table behind the table
   button inside the workspace, graph and extraction below it).

   REGISTRATION PROOF (checked against the built page before this
   rebuild): LAB_DEFS[9] and LAB_DEFS[24] both exist, are
   method-form entries (init(session){...}, not return-style
   inits) carrying full Arabic and English instructions, and
   LAB_BENCH_BUILDERS[9] and LAB_BENCH_BUILDERS[24] were already
   registered (to buildPressBench and buildArchBench), so neither
   experiment fell back to the legacy estimation game. The
   overrides below replace those two descriptors and builders
   only; no other experiment is touched (8 keeps buildVisc2Bench,
   10 keeps buildBoyleBench, 23 keeps buildFricBench, 25 keeps
   buildResBench).

   MODEL CHANGE (one, declared): the shipped physics, constants,
   gates, tolerances and scoring of both experiments are
   unchanged (LAB_PRESS, pressDhMm, LAB_ARCH, archTrueW,
   archVolOK, archObjVol, archForceAt and the ARC hoist geometry
   are read, never edited). The single extension is on
   Experiment 9's sample axis: the shipped liquid set has only
   two members (water and glycerine), and the samples rule of
   this rebuild requires at least three samples on an axis the
   experiment itself offers, so a third standard liquid is added
   on that axis only: kerosene, rho = 820 kg/m3 (a standard
   textbook value), whose manometer differences run 6 mm at
   0.10 m to 36 mm at 0.60 m, clearly separated from water
   (7 to 44 mm) and glycerine (9 to 56 mm). Water and glycerine
   keep their shipped LAB_PRESS constants exactly, and the gates
   (valve open, five distinct depths per liquid), the free least
   squares fit, the row pressure P = rho_mano g dh and the score
   (100 minus the percentage error) are untouched. What changed
   elsewhere is only the interaction: Experiment 9's HTML depth
   slider and typed dh box are gone (the probe is dragged by
   hand in the tank and refined with drawn step pads, and the
   record button stamps the standing manometer difference at
   its 1 mm least count), and Experiment 24's four typed boxes
   are gone (the two weights and the displaced volume are
   stamped by capture buttons from the standing force meter and
   the standing cylinder levels, at the instruments' own
   granularity), and Experiment 24 gains the paradigm's graph
   below the workspace (measured buoyant force against the
   predicted force, through-origin line, slope shown); its
   comparison table, mean error and score are unchanged.

   SAMPLES: Experiment 9's samples are its tank liquids, three
   after the declared extension (water 1000, glycerine 1260,
   kerosene 820 kg/m3, all stated), each with its own preserved
   rows, graph and extraction, and completing ONE liquid (five
   depths) satisfies the goal. Experiment 24's samples are its
   four bodies (brass, aluminium, steel, lead), each with a
   session volume drawn by the shipped archObjVol from the
   archVolOK-admitted set and its own preserved rows in both
   liquids; completing three different bodies satisfies the
   goal. Neither experiment is a no-sample experiment.

   GENERATOR-SPACE AUDIT (Node, run at build time over the
   shipped formulas under the realistic learner procedure of
   these benches: the record stamps the standing displayed
   value at the instrument's granularity, so a careful learner
   is the perfect reader of the audits below): Experiment 9,
   all 1,486 subsets of 5 or more of the 11 grid depths per
   liquid, dh at the manometer's 1 mm granularity, free least
   squares fit of P against h: worst extracted density error
   water 2.97 percent, glycerine 2.86 percent, kerosene 0.49
   percent, every dh inside the manometer's 0 to 80 mm span, no
   NaN anywhere. (The natural alternative third liquids were
   audited and rejected on the numbers: brine at 1200 gives
   3.84 percent and ethanol at 789 gives 6.92 percent, both
   outside the 3.5 percent calibration rule.) Experiment 24,
   the full admitted space (the archVolOK volume sets: brass,
   aluminium and steel 42, 50, 52, 60, 84 mL, lead 52 and
   84 mL; all 250 volume assignments x every recordable row
   subset with at least 3 distinct bodies, 47,250 sessions):
   worst per-row error 2.91 percent, worst session mean error
   2.91 percent, every weight inside the meter's 0 to 10 N span,
   every apparent weight positive, no NaN anywhere.
   ================================================================ */

/* ---------------- Experiment 9: pressure in liquids ---------------- */
/* PRS2_LIQUIDS is this bench's liquid table: water and glycerine
   are the shipped LAB_PRESS.liquids entries themselves (read,
   not copied), and kerosene is the one declared extension above.
   PRS2.GEO is the single source of truth for every measurement
   geometry value of this bench: the tank surface datum and its
   pixel-per-metre scale, the probe drag band and grip, the
   valve hit rectangle and the control deck drawn at the foot of
   the scene (four depth step pads and the standing depth
   window) are defined here once; the scene drawing, the
   vertical drag conversion, every hit test and the recorded
   depth all read these numbers and nothing else. Every physical
   value is read from PRS2_LIQUIDS and LAB_PRESS (g and the
   manometer density), and the standing manometer difference is
   pressDhMm's own formula on the selected liquid, rendered by
   the kit manometer at its 1 mm least count: the difference
   the learner reads by eye off the two arm levels is the value
   the record button stamps. Depths stand on the shipped slider
   grid, 0.10 to 0.60 m in 0.05 m steps. */
const PRS2_LIQUIDS={
  water:LAB_PRESS.liquids.water,
  glycerine:LAB_PRESS.liquids.glycerine,
  kerosene:{ar:"كيروسين",en:"Kerosene",rho:820}
};
const PRS2_KEYS=["water","glycerine","kerosene"];
function prs2DhMm(k,h){return Math.round(PRS2_LIQUIDS[k].rho*h/LAB_PRESS.manoRho*1000);}
const PRS2={
  GEO:{W:360,H:384,YS:64,PPM:356,
    band:{x:148,y:50,w:128,h:238},
    grip:{x:152,w:30,dy:-9,h:18},
    valve:{x:244,y:0,w:56,h:42},
    deck:{x:4,y:308,w:352,h:56},
    padM2:{x:12,y:330,w:36,h:24},padM:{x:52,y:330,w:36,h:24},padP:{x:92,y:330,w:36,h:24},padP2:{x:132,y:330,w:36,h:24},
    win:{x:180,y:330,w:168,h:24}},
  FILL:{water:["prsWatG","rgb(150,195,225)","rgb(84,150,205)"],glycerine:["prsGlyG","rgb(243,203,110)","rgb(217,164,65)"],kerosene:["prsKerG","rgb(178,219,199)","rgb(96,172,148)"]}
};
function prs2YtoDepth(y){const G=PRS2.GEO;return Math.max(0.10,Math.min(0.60,Math.round((y-G.YS)/G.PPM*20)/20));}
function prs2DepthToY(h){const G=PRS2.GEO;return G.YS+h*G.PPM;}
function prs2DeckSVG(b){
  const G=PRS2.GEO;
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${(g.y+16).toFixed(1)}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:10.5px;font-weight:700">${label}</text>`;
  const lbl=(x,txt)=>`<text x="${x}" y="326" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${txt}</text>`;
  return `<rect x="${G.deck.x}" y="${G.deck.y}" width="${G.deck.w}" height="${G.deck.h}" rx="7" fill="#232932" stroke="#12161c" stroke-width="0.8"/>
   ${lbl(90,T("خطوات العمق (m)","DEPTH STEPS (m)"))}${lbl(264,T("العمق الواقف h","STANDING DEPTH h"))}
   ${pad(G.padM2,"−0.10",b.sel==="padM2")}${pad(G.padM,"−0.05",b.sel==="padM")}${pad(G.padP,"+0.05",b.sel==="padP")}${pad(G.padP2,"+0.10",b.sel==="padP2")}
   <rect x="${G.win.x}" y="${G.win.y}" width="${G.win.w}" height="${G.win.h}" rx="5" fill="#0b1a21" stroke="${b.sel==="probe"?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${b.sel==="probe"?2.2:1.2}"/>
   <text x="${G.win.x+G.win.w/2}" y="${G.win.y+16}" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:12px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">h = ${b.depth.toFixed(2)} m</text>`;
}
function press2SceneInner(session){
  const b=session.bench,G=PRS2.GEO,YS=G.YS;
  const yOf=h=>YS+h*G.PPM;
  let scale="";
  for(let i=0;i<=12;i++){
    const v=i*0.05,y=yOf(v),len=i%2===0?13:8;
    scale+=`<line class="${i%2===0?"ins-tick-l":"ins-tick"}" x1="56" y1="${y.toFixed(1)}" x2="${(56-len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(i%2===0)scale+=`<text class="ins-num-sm" x="34" y="${(y+3).toFixed(1)}" text-anchor="middle">${v.toFixed(1)}</text>`;
  }
  const py=yOf(b.depth);
  const F=PRS2.FILL[b.liq];
  return `<defs>
    <linearGradient id="prsWatG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(150,195,225)"/><stop offset="1" stop-color="rgb(84,150,205)"/></linearGradient>
    <linearGradient id="prsGlyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(243,203,110)"/><stop offset="1" stop-color="rgb(217,164,65)"/></linearGradient>
    <linearGradient id="prsKerG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(178,219,199)"/><stop offset="1" stop-color="rgb(96,172,148)"/></linearGradient>
    <linearGradient id="prsGlassG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".30"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".06"/><stop offset="1" stop-color="#ffffff" stop-opacity=".22"/></linearGradient>
    <linearGradient id="prsMetalG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/></linearGradient>
   </defs>
   <ellipse cx="186" cy="289" rx="126" ry="4" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="286" width="344" height="7"/>
   <rect class="pp-benchfront" x="8" y="293" width="344" height="7"/>
   <rect class="ins-plate" x="14" y="50" width="48" height="234" rx="3"/>
   <rect class="pp-shade" x="16.5" y="53" width="6" height="228" rx="3"/>
   <rect class="pp-shade-d" x="53.5" y="53" width="6" height="228" rx="3"/>
   <line class="ins-datum" x1="56" y1="${YS}" x2="56" y2="${yOf(0.6).toFixed(1)}" opacity=".4"/>
   ${scale}
   <text class="ins-num-sm" x="34" y="${YS-8}" text-anchor="middle">m</text>
   ${b.sel==="probe"?`<rect x="${G.band.x}" y="${G.band.y}" width="${G.band.w}" height="${G.band.h}" fill="#fbbf24" opacity="0.07"/>`:""}
   <path d="M74 ${YS} Q185 ${(YS+4).toFixed(1)} 296 ${YS} L296 270 Q296 282 284 282 L86 282 Q74 282 74 270 Z" fill="url(#${F[0]})" opacity=".55"/>
   <path class="ins-glass" d="M70 40 L70 272 Q70 286 84 286 L286 286 Q300 286 300 272 L300 40"/>
   <path d="M70 40 L70 272 Q70 286 84 286 L286 286 Q300 286 300 272 L300 40" fill="url(#prsGlassG)" stroke="none"/>
   <path d="M74 ${YS} Q185 ${(YS+4).toFixed(1)} 296 ${YS} L296 270 Q296 282 284 282 L86 282 Q74 282 74 270 Z" fill="url(#${F[0]})" opacity=".30"/>
   <path class="ins-meniscus" d="M74 ${YS} Q185 ${(YS+4).toFixed(1)} 296 ${YS}"/>
   <circle cx="112" cy="${YS+72}" r="2" fill="#ffffff" opacity=".5"/>
   <circle cx="252" cy="${YS+118}" r="1.5" fill="#ffffff" opacity=".45"/>
   <circle cx="164" cy="${YS+158}" r="1.2" fill="#ffffff" opacity=".4"/>
   <line class="ins-datum" x1="70" y1="${YS}" x2="300" y2="${YS}" opacity=".5"/>
   <path d="M70 40 Q185 33 300 40" fill="none" stroke="var(--muted)" stroke-width="2"/>
   <rect class="pp-glass" x="79" y="54" width="8" height="196" rx="4"/>
   <rect class="pp-glass" x="284" y="62" width="4" height="150" rx="2"/>
   <line class="lab-setmark" x1="56" y1="${py.toFixed(1)}" x2="182" y2="${py.toFixed(1)}"/>
   <rect x="${G.grip.x}" y="${(py+G.grip.dy).toFixed(1)}" width="${G.grip.w}" height="${G.grip.h}" rx="4" fill="var(--amber)" stroke="var(--ink)" stroke-width="0.8" opacity="${b.sel==="probe"?1:0.75}"/>
   <rect x="197.6" y="30" width="4.8" height="${(py-39).toFixed(1)}" fill="url(#prsMetalG)"/>
   <path d="M209 28 L336 28" fill="none" stroke="var(--muted)" stroke-width="3"/>
   <rect x="269.2" y="17" width="5.6" height="5" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width=".8"/>
   <rect x="258.5" y="20.5" width="27" height="15" rx="3.5" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="261.5" y="23" width="4" height="10" rx="2" fill="#ffffff" opacity=".25"/>
   <g>
    <g transform="rotate(${b.valveOpen?90:0} 272 11)">
     <circle cx="272" cy="11" r="9.5" fill="var(--surface)" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.6"/>
     <line x1="272" y1="11" x2="272" y2="2.8" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <line x1="272" y1="11" x2="279.1" y2="15.1" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <line x1="272" y1="11" x2="264.9" y2="15.1" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <circle cx="272" cy="3.9" r="1.9" fill="${b.valveOpen?"var(--teal)":"var(--red)"}"/>
    </g>
    <circle cx="272" cy="11" r="2.7" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width=".9"/>
    ${b.sel==="valve"?`<circle cx="272" cy="11" r="15" fill="none" stroke="var(--amber)" stroke-width="2.2" stroke-dasharray="5 4"/>`:""}
   </g>
   <rect x="191" y="23.5" width="18" height="9" rx="2" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="184" y="${(py-9).toFixed(1)}" width="32" height="18" rx="8" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width="1.4"/>
   <rect x="188.5" y="${(py-6).toFixed(1)}" width="5" height="12" rx="2.5" fill="#ffffff" opacity=".25"/>
   <circle cx="200" cy="${py.toFixed(1)}" r="3.6" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num-sm" x="354" y="52" text-anchor="end">${T("إلى المانومتر","To the manometer")}</text>
   ${prs2DeckSVG(b)}`;
}
/* ---------- F2 descriptor: Experiment 9, paradigm interaction ---------- */
Object.assign(LAB_DEFS,{
  9:{
    n:9,kind:"bench",
    formula:"P = \\rho\\,g\\,h",
    init(session){
      session.bench={liq:"water",depth:0.30,gLiq:null,valveOpen:false,sel:"probe",tblOpen:false};
    },
    instructions:{
      ar:{
        aim:"استخراج كثافة سائل الخزان من قياسات ضغطه عند أعماق مختلفة: اختر سائل الخزان من الشرائح أعلى مساحة العمل (الماء وكثافته المعلنة ρ تساوي 1000 kg/m³، أو الجليسرين ρ تساوي 1260 kg/m³، أو الكيروسين ρ تساوي 820 kg/m³)، واخفض مجس الضغط بيدك داخل الخزان إلى أعماق تختارها على شبكة 0.05 m بين 0.10 و0.60 m، واقرأ بعينك فرق الارتفاع Δh على تدريج المانومتر الأنبوبي الذي سائله الزئبق وكثافته المعلنة 13600 kg/m³، فكل صف تسجله يحمل عمقك المضبوط وقراءة المانومتر الواقفة والضغط المحسوب منها P يساوي ρ المانومتر في g في Δh. ثم ترسم المنصة P مقابل h من صفوفك فيخرج خط مستقيم ميله يساوي ρ في g، فتستخرج كثافة سائلك من الميل مقسومًا على g وتقارنها بالكثافة المعلنة. أكمل خمسة أعماق مختلفة لسائل واحد لتسجيل نتيجتك، ولكل سائل صفوفه ورسمه واستخراجه المحفوظة على حدة.",
        idea:"ضغط السائل عند نقطة داخله لا يأتي من وزن عمود الهواء فوقه، بل من وزن السائل نفسه فوق تلك النقطة: كلما نزلت أعمق زاد ارتفاع عمود السائل فوقك، فيزداد الضغط بالعلاقة P يساوي ρ في g في h، حيث ρ كثافة السائل وh العمق تحت السطح الحر، فيتناسب الضغط طرديًا مع العمق. لكن كيف نقيس ضغطًا داخل سائل؟ المانومتر الأنبوبي على شكل U يحوّل الضغط إلى فرق ارتفاع تراه عينك: يوصل أحد ذراعيه بمجس الضغط الغائص في السائل ويترك الذراع الآخر مفتوحًا للهواء، فيدفع ضغط السائل عمود الزئبق الكثيف إلى أسفل في ذراع المجس وإلى أعلى في الذراع المفتوح، ويستقر فرق الارتفاع Δh بحيث يساوي الضغط المقاس ρ المانومتر في g في Δh. وبما أن سائل المانومتر أكثف من سائل الخزان بكثير، تكون فروق الارتفاع صغيرة وتحتاج قراءة دقيقة على مستوى العين، ولهذا يقسم خط أفضل مطابقة عبر أعماق كثيرة خطأ القراءة الواحدة على المدى كله.",
        steps:[
          "اختر سائل الخزان من الشرائح أعلى مساحة العمل، ولاحظ كثافته المعلنة في سطر الحالة، وكثافة سائل المانومتر المعلنة 13600 kg/m³، وتبديل السائل يبدل استجابة المانومتر عند العمق نفسه بينما تبقى صفوف كل سائل محفوظة على حدة.",
          "افتح الصمام قبل أي قياس: الصمام هو العجلة اليدوية المرسومة على الخرطوم أعلى الخزان، يبدأ مغلقًا وما دام مغلقًا يبقى عمودا المانومتر متساويين ويُرفض تسجيل أي صف، فالمس العجلة نفسها في المشهد لفتحها (تدور ربع لفة ويخضر لونها)، ولمسها مرة أخرى يغلق الصمام فيعود العمودان إلى التساوي.",
          "اضبط عمق المجس بيدك: اسحب المجس نفسه أو مقبضه الكهرماني على خط الضبط داخل الخزان إلى أعلى أو أسفل، فيتحرك المجس على شبكة 0.05 m نفسها ويظهر العمق الواقف في كل لحظة في نافذة اللوحة أسفل المشهد، وهو الرقم الذي يدخل الصف عند التسجيل. ودقق الموضع بوسادات خطوات العمق المرسومة في اللوحة نفسها: وسادة ±0.05 m للخطوة الدقيقة ووسادة ±0.10 m للاقتراب السريع، وكل لمسة وسادة تعمل عند الضغط عليها مباشرة. وقارن موضع المجس بتدريج العمق المرسوم بجانب الخزان وصفره عند سطح السائل.",
          "اقرأ المانومتر بعينك: بين ذراعيه تدريج ملليمتري أصغر قسم فيه 1 mm وقيمه تكبر إلى أعلى. اقرأ مستوى سطح الزئبق في كل ذراع على حدة مقابل التدريج، وفرق الارتفاع Δh يساوي قراءة الذراع المفتوح (الأعلى) ناقص قراءة ذراع المجس (الأدنى). المستويان يستقران دائمًا على قسمين صحيحين من التدريج، فقراءة صادقة على مستوى العين تعطي الفرق الصحيح بالملليمتر.",
          "اضغط زر «تسجيل الصف» أسفل مساحة العمل: يختم الصف سائلك وعمقك الواقف وفرق الارتفاع كما يقف على تدريج المانومتر في هذه اللحظة والضغط المحسوب منه، بلا كتابة في أي خانة. تسجيل العمق نفسه مرة أخرى يستبدل صفّه القديم.",
          "كرر القياس عند أعماق مختلفة حتى تحصل على ٥ صفوف على الأقل بأعماق مختلفة لسائل واحد، ووزّع الأعماق على المدى كله من الضحل 0.10 m إلى العميق 0.60 m، فالأعماق المتقاربة وحدها تجعل الميل رهن خطأ ملليمتر واحد.",
          "جرّب السائلين الآخرين إن شئت وسجل صفوفهما أيضًا، ثم افتح جدول القراءات من زره داخل مساحة العمل للمراجعة، وانزل إلى قسم «الرسم والاستخراج» أسفل مساحة العمل: اختر سائلك من شرائحه هناك إن سجلت أكثر من سائل، واقرأ خطوة الميل بأرقامك، وقارن كثافتك المستخرجة بالكثافة المعلنة ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من أرقامك أنت: ترسم المنصة نقاط الضغط P مقابل العمق h لصفوف سائلك وتلائمها بخط أفضل مطابقة بالمربعات الصغرى، والميل يساوي تغيّر الضغط على خطك ΔP عبر مدى أعماق صفوفك مقسومًا على ذلك المدى، ولأن الميل يساوي ρ في g فكثافة السائل المستخرجة هي ρ تساوي الميل مقسومًا على g، وg تساوي 9.81 m/s² مطبوعة برقمها في اللوحة. تُقارن كثافتك بالكثافة المعلنة لسائلك وتُحسب نتيجتك 100 ناقص نسبة الخطأ. والبوابات معلنة وصادقة: لا تسجيل والصمام مغلق لأن المانومتر لا يستقبل ضغط المجس أصلًا والعمودان متساويان؛ ولا استخراج قبل خمسة صفوف بأعماق مختلفة لسائل واحد لأن الميل يحتاج مدى العمق كله؛ وصفّ سجلته ثم أعدت قياسه يُستبدل لا يتضاعف.",
        watch:"أخطاء شائعة: قراءة ذراع واحدة من المانومتر بدل طرح المستويين، فالضغط يسكن في الفرق بينهما لا في مستوى واحد. والقراءة من زاوية مائلة، فالمنيّة والتدريج يُقرآن على مستوى العين وإلا دخل خطأ المنظر. والتسجيل قبل فتح الصمام أو بعد إغلاقه من جديد، فبلا صمام مفتوح لا يصل ضغط المجس إلى المانومتر. وحشد الأعماق في مدى ضيق قريب، فخطأ ملليمتر واحد على تدريج المانومتر يهيمن على ميل خط قصير المدى. والخلط بين السوائل عند تبديل الشريحة في منتصف العمل، فلكل سائل صفوفه المحفوظة ورسمه واستخراجه. وحذف صفوف من الجدول حتى تسقط بوابة الخمسة أعماق بعد اكتمالها."
      },
      en:{
        aim:"To extract the density of the tank liquid from pressure measurements at different depths: choose the tank liquid from the chips above the workspace (water, of stated density rho equal to 1000 kg/m3, glycerine, rho equal to 1260 kg/m3, or kerosene, rho equal to 820 kg/m3), lower the pressure probe by hand inside the tank to depths you choose on the 0.05 m grid between 0.10 and 0.60 m, and read the height difference dh with your eye on the scale of the U-tube manometer, whose liquid is mercury of stated density 13600 kg/m3; every row you record carries your set depth, the standing manometer reading, and the pressure computed from it, P equals rho of the manometer liquid times g times dh. The bench then plots P against h from your rows, giving a straight line whose slope equals rho times g, and you extract the density of your liquid as the slope divided by g and compare it with the stated density. Complete five different depths for one liquid to record your result, and every liquid keeps its own rows, graph and extraction separately.",
        idea:"The pressure at a point inside a liquid does not come from the air above it; it comes from the weight of the liquid itself above that point. The deeper you go, the taller the column of liquid above you, and the pressure grows according to P equals rho times g times h, where rho is the density of the liquid and h is the depth below the free surface, so pressure is directly proportional to depth. But how do you measure a pressure inside a liquid? The U-tube manometer turns pressure into a height difference your eye can read: one arm connects to the pressure probe immersed in the liquid and the other arm is left open to the air, so the liquid pressure pushes the dense mercury column down in the probe arm and up in the open arm, and the height difference dh settles so that the measured pressure equals rho of the manometer liquid times g times dh. Because the manometer liquid is far denser than the tank liquid, the height differences are small and need a careful reading at eye level, which is why a best fit line across many depths divides the error of a single reading over the whole span.",
        steps:[
          "Choose the tank liquid from the chips above the workspace, and note its stated density in the state line, and the stated density of the manometer liquid, 13600 kg/m3. Changing the liquid changes the manometer response at the same depth, while the rows of every liquid are kept separately.",
          "Open the valve before any measurement: the valve is the handwheel drawn on the hose at the top of the tank. It starts closed, and while it is closed the manometer columns stay level and recording any row is refused, so tap the wheel itself in the scene to open it (it turns a quarter turn and goes green); tapping it again closes the valve and the columns return to level.",
          "Set the probe depth by hand: drag the probe itself, or its amber grip on the set mark line, up or down inside the tank, and the probe moves on the same 0.05 m grid, with the standing depth shown at every moment in the window of the deck at the foot of the scene, which is the number a row records. Refine the position with the depth step pads drawn in the same deck: a ±0.05 m pad for the fine step and a ±0.10 m pad for a quick approach, and every pad tap acts at pointerdown itself. Check the probe position against the depth scale drawn beside the tank, whose zero is at the liquid surface.",
          "Read the manometer with your eye: between its two arms stands a millimetre scale whose smallest division is 1 mm and whose values grow upward. Read the mercury surface level in each arm separately against the scale, and the height difference dh is the reading of the open arm (the higher one) minus the reading of the probe arm (the lower one). The two levels always settle exactly on whole divisions of the scale, so an honest reading at eye level gives the true difference in millimetres.",
          "Press the «Record row» button below the workspace: the row stamps your liquid, your standing depth, the height difference exactly as it stands on the manometer scale at that moment, and the pressure computed from it, with no typing in any box. Recording the same depth again replaces its old row.",
          "Repeat the measurement at different depths until you have at least 5 rows at different depths for one liquid, and spread the depths over the whole range, from the shallow 0.10 m to the deep 0.60 m, because bunched depths leave the slope at the mercy of a single millimetre.",
          "Try the other two liquids if you wish and record their rows too, then open the readings table from its button inside the workspace to review, and go down to the graph and extraction section below the workspace: choose your liquid from its chips there if you recorded more than one, read the slope step with your own numbers, compare your extracted density with the stated density and your percentage error, then press the finish button."
        ],
        extract:"From your own numbers: the bench plots your points of pressure P against depth h for your liquid and fits them with a least squares best fit line, and the slope is the change of pressure along your line, delta P, across the depth span of your rows, divided by that span, and because the slope equals rho times g, the extracted density of the liquid is rho equal to the slope divided by g, with g equal to 9.81 m/s2 printed with its number in the panel. Your density is compared with the stated density of your liquid, and your score is 100 minus the percentage error. The gates are stated and honest: no recording while the valve is closed, because the manometer receives no probe pressure at all and the columns are level; no extraction before five rows at different depths for one liquid, because the slope needs the whole depth span; and a row you recorded and then re-measured is replaced, not duplicated.",
        watch:"Common mistakes: reading only one arm of the manometer instead of subtracting the two levels, for the pressure lives in the difference between them, not in a single level. Reading at a slant, for the meniscus and the scale are read at eye level, otherwise parallax error enters. Recording before opening the valve, or after closing it again, for without an open valve no probe pressure reaches the manometer. Bunching the depths in a narrow, shallow range, for a single millimetre of error on the manometer scale dominates the slope of a short-span line. Mixing liquids up when switching the chip in the middle of the work, for every liquid keeps its own preserved rows, graph and extraction. And deleting rows from the table until the five depth gate falls after it was complete."
      }
    }
  }
});

/* ---------- Exp 9 F2 bench builder ---------- */
function buildPress2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (an HTML slider for the depth and a typed dh
     box) into the unified direct-manipulation shape: the saved
     liquid, depth, graph liquid and valve state carry over
     untouched, the rows live in session.rows and are preserved
     as they are, and only the new interaction fields are added.
     The depth is snapped onto the shipped 0.05 m grid it
     already stands on. */
  if(b.valveOpen===undefined)b.valveOpen=false;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="probe";
  if(PRS2_KEYS.indexOf(b.liq)<0)b.liq="water";
  b.depth=Math.max(0.10,Math.min(0.60,Math.round((+b.depth||0.30)*20)/20));
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("سائل الخزان:","Tank liquid:")}</p>
   <div class="lab-matrow" id="prs2Liqs"></div>
   <p class="small" id="prs2State" style="margin:0 0 8px"></p>
   <div class="lab-duo">
     <div class="lab-scene" id="prs2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تجربة ضغط السوائل: اسحب المجس بيدك داخل الخزان لتغيير عمقه، والمس عجلة الصمام على الخرطوم لفتحها أو إغلاقها، والمس وسادات خطوات العمق في لوحة المشهد للضبط الدقيق، والأسهم تنقّل الاختيار بين التحكمات واليمين واليسار يغيّران العمق","The pressure in liquids workspace: drag the probe by hand inside the tank to change its depth, tap the valve wheel on the hose to open or close it, tap the depth step pads in the scene deck for fine setting, and the arrow keys move the selection between the controls, with right and left changing the depth")}"><svg id="prs2Svg" viewBox="0 0 ${PRS2.GEO.W} ${PRS2.GEO.H}" style="touch-action:none" role="img" aria-label="${T("خزان سائل فيه مجس ضغط يُسحب بيدك على عمق يقاس بتدريج بجانب الخزان، وصمام بعجلة يدوية على خرطومه، ولوحة خطوات عمق ونافذة عمق واقف أسفل المشهد","A tank of liquid with a pressure probe you drag by hand to a depth read on a scale beside the tank, a handwheel valve on its hose, and a deck of depth step pads and a standing depth window at the foot of the scene")}"></svg></div>
     <div class="lab-scene" id="prs2Mano" dir="ltr"></div>
   </div>
   <p class="small" id="prs2Note" style="margin-top:8px"></p>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn ghost" id="prs2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="prs2RecBtn" style="flex:1;min-height:52px;min-width:150px">${T("تسجيل الصف","Record row")}</button>
     <span class="lab-chip" id="prs2Stat"></span>
   </div>
   <p class="small lab-hint" id="prs2Hint"></p>
   <div id="prs2TblPanel" style="display:none"></div>
   <div id="prs2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#prs2Hint");
  const svg=q("#prs2Svg");
  const paintChips=()=>{
    const w=q("#prs2Liqs");if(!w)return;
    w.innerHTML=PRS2_KEYS.map(k=>`<button type="button" class="lab-chip${k===b.liq?" on":""}${session.rows.some(r=>r.liq===k)?" done":""}" data-liq="${k}">${LANG==="en"?PRS2_LIQUIDS[k].en:PRS2_LIQUIDS[k].ar}</button>`).join("");
    w.querySelectorAll("button[data-liq]").forEach(x=>{x.onclick=()=>{if(session.finished)return;b.liq=x.dataset.liq;paintAll();};});
  };
  const paintScene=()=>{
    if(svg)svg.innerHTML=press2SceneInner(session);
    const mn=q("#prs2Mano");if(mn)mn.innerHTML=LAB_INSTRUMENTS.manometer(b.valveOpen?prs2DhMm(b.liq,b.depth):0);
    const L=PRS2_LIQUIDS[b.liq];
    const st=q("#prs2State");
    if(st)st.innerHTML=T("سائل الخزان: ","Tank liquid: ")+"<b>"+(LANG==="en"?L.en:L.ar)+"</b>"+T(" · كثافته المعلنة "," · its stated density ")+"<b dir=\"ltr\">ρ = "+L.rho+" kg/m³</b>"+T(" · سائل المانومتر: زئبق، كثافته المعلنة "," · manometer liquid: mercury, stated density ")+"<b dir=\"ltr\">ρ = "+LAB_PRESS.manoRho+" kg/m³</b>"+T(" · الصمام: "," · valve: ")+"<b>"+(b.valveOpen?T("مفتوح","Open"):T("مغلق","Closed"))+"</b>";
    const nt=q("#prs2Note");
    if(nt)nt.textContent=b.valveOpen
      ?T("الصمام مفتوح والمانومتر يستجيب لعمق المجس: اقرأ مستوى الزئبق في كل ذراع على التدريج الملليمتري واطرح الأدنى من الأعلى لتحصل على Δh بنفسك، ثم سجّل الصف فيُختم الفرق كما يقف.","The valve is open and the manometer responds to the probe depth: read the mercury level in each arm on the millimetre scale and subtract the lower from the higher to get Δh yourself, then record the row and the difference is stamped exactly as it stands.")
      :T("الصمام مغلق وعمودا المانومتر متساويان: المس عجلة الصمام على الخرطوم أعلى الخزان لفتحه قبل أي قياس، فالتسجيل مرفوض والصمام مغلق.","The valve is closed and the manometer columns are level: tap the valve wheel on the hose at the top of the tank to open it before any measurement, for recording is refused while the valve is closed.");
    const tb=q("#prs2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const sc=q("#prs2Stat");
    if(sc)sc.textContent=T("صفوف هذا السائل: ","Rows for this liquid: ")+new Set(session.rows.filter(r=>r.liq===b.liq).map(r=>r.h)).size+T(" من 5 أعماق"," of 5 depths");
  };
  const paintAll=()=>{paintChips();paintScene();paintPress2Data(session);};
  session._prs2Paint=paintAll;
  const toggleValve=()=>{
    if(session.finished)return;
    b.sel="valve";
    b.valveOpen=!b.valveOpen;
    paintScene();
    hint.textContent=b.valveOpen?T("فُتح الصمام: يستجيب المانومتر الآن لعمق المجس، ويمكنك تسجيل الصفوف كالمعتاد.","Valve opened: the manometer now responds to the probe depth, and you can record rows as usual."):T("أُغلق الصمام: عاد عمودا المانومتر متساويين، والتسجيل متوقف حتى تفتح الصمام.","Valve closed: the manometer columns are level again, and recording is paused until you open the valve.");
  };
  const setDepth=(v,light)=>{
    v=Math.max(0.10,Math.min(0.60,Math.round(v*20)/20));
    if(v===b.depth){if(!light)paintScene();return;}
    b.depth=v;
    if(light)paintScene();else paintAll();
  };
  const stepDepth=(d,sel)=>{
    if(session.finished)return;
    b.sel=sel;setDepth(b.depth+d,true);
    hint.textContent=T("خطوة عمق: العمق الواقف في نافذة اللوحة الآن ","Depth step: the standing depth in the deck window is now ")+b.depth.toFixed(2)+T(" m. تابع بسحب المجس بيدك أو بوسادات الخطوة حتى العمق الذي تختاره."," m. Continue by dragging the probe by hand or with the step pads to the depth you choose.");
  };
  const record=()=>{
    if(session.finished)return;
    if(!b.valveOpen){hint.textContent=T("الصمام مغلق: افتح الصمام بلمس عجلته على الخرطوم أولًا، لأن المانومتر لا يستقبل ضغط المجس والصمام مغلق، فلا يمكن تسجيل أي صف.","The valve is closed: open the valve by tapping its wheel on the hose first, because the manometer receives no probe pressure while the valve is closed, so no row can be recorded.");return;}
    const dh=prs2DhMm(b.liq,b.depth);
    const row={liq:b.liq,h:b.depth,dh:dh,P:LAB_PRESS.manoRho*LAB_PRESS.g*dh/1000};
    const ix=session.rows.findIndex(rw=>rw.liq===row.liq&&rw.h===row.h);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    hint.textContent=T("سُجل الصف في الجدول: العمق ","Row recorded in the table: depth ")+b.depth.toFixed(2)+T(" m وفرق الارتفاع "," m and height difference Δh ")+dh+T(" mm كما وقف على تدريج المانومتر. غيّر العمق بسحب المجس وكرر القياس."," mm, exactly as it stood on the manometer scale. Change the depth by dragging the probe and repeat the measurement.");
    paintAll();
  };
  session._prs2Record=record;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#prs2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#prs2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#prs2RecBtn").onclick=()=>{b.sel="probe";record();};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     the letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or its
     pointer capture. Taps act at pointerdown themselves: the
     valve wheel toggles at pointerdown and each step pad tap
     steps the standing depth by exactly its step at
     pointerdown. The probe itself is dragged by hand
     vertically inside the tank; drags carry their pointer id,
     end at pointerup or pointercancel, and are never cancelled
     by a pointermove that reports no button held. Every
     conversion reads the one PRS2.GEO definition the scene
     itself is drawn from. */
  const G=PRS2.GEO;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/G.W,r.height/G.H);
    const ox=(r.width-G.W*sc)/2,oy=(r.height-G.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,R)=>p.x>=R.x&&p.x<=R.x+R.w&&p.y>=R.y&&p.y<=R.y+R.h;
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      if(drag){
        let cap=false;
        try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
        if(cap)return;
        drag=null;
      }
      const p=svgPt(e);
      if(inRect(p,G.valve)){toggleValve();e.preventDefault();return;}
      if(inRect(p,G.padM2)){stepDepth(-0.10,"padM2");e.preventDefault();return;}
      if(inRect(p,G.padM)){stepDepth(-0.05,"padM");e.preventDefault();return;}
      if(inRect(p,G.padP)){stepDepth(0.05,"padP");e.preventDefault();return;}
      if(inRect(p,G.padP2)){stepDepth(0.10,"padP2");e.preventDefault();return;}
      const py=prs2DepthToY(b.depth);
      const onGrip=p.x>=G.grip.x&&p.x<=G.grip.x+G.grip.w&&p.y>=py+G.grip.dy&&p.y<=py+G.grip.dy+G.grip.h;
      if(inRect(p,G.band)||onGrip){
        /* The probe keeps its grab offset (Round 5 drag audit):
           the band covers the whole tube, and the absolute mapping
           used to snap the depth at the press itself. */
        drag={pid:e.pointerId,off:p.y-py};
        b.sel="probe";
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();paintSoon();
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
    });
    /* The drag math, factored out so the release point can be run
       through it at pointerup (Round 5 drag audit). */
    const applyDrag=p=>{setDepth(prs2YtoDepth(p.y-drag.off),true);};
    const endDrag=e=>{
      if(drag&&e.pointerId===drag.pid){
        if(e.type==="pointerup"){const p=svgPt(e);if(p)applyDrag(p);}
        drag=null;paintScene();
      }
    };
    svg.addEventListener("pointerup",endDrag);
    svg.addEventListener("pointercancel",endDrag);
  }
  const sceneBox=q("#prs2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const order=["probe","valve","padM","padP"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=0;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      const d=e.key==="ArrowRight"?1:-1;
      if(b.sel==="padM"||b.sel==="padP"||b.sel==="probe")setDepth(b.depth+d*0.05,true);
      else{b.sel=order[(ix+d+order.length)%order.length];paintScene();}
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.sel==="valve")toggleValve();
      else if(b.sel==="padM")stepDepth(-0.05,"padM");
      else if(b.sel==="padP")stepDepth(0.05,"padP");
      paintScene();
    }
  });
  paintAll();
}

/* ---------- Exp 9 F2 readings table, graph and extraction ---------- */
function paintPress2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#prs2TblPanel"),pG=stage.querySelector("#prs2Data");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const tb=stage.querySelector("#prs2TblBtn");
  if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+rows.length+")";
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: كثافات سوائل الخزان: الماء ","The stated bench constants: the tank liquid densities: water ")}<b dir="ltr">1000</b>${T(" والجليسرين "," , glycerine ")}<b dir="ltr">1260</b>${T(" والكيروسين "," and kerosene ")}<b dir="ltr">820 kg/m³</b>${T("، وسائل المانومتر زئبق كثافته "," , the manometer liquid is mercury of density ")}<b dir="ltr">13600 kg/m³</b>${T(" وتدريجه أصغر قسم فيه "," and its scale has a least count of ")}<b dir="ltr">1 mm</b>${T("، وg تساوي "," , and g equals ")}<b dir="ltr">9.81 m/s²</b>${T(". ضغط كل صف محسوب من فرق الارتفاع كما وقف على تدريج المانومتر: P تساوي كثافة سائل المانومتر في g في Δh، ولكل سائل صفوفه المحفوظة على حدة."," . The pressure of every row is computed from the height difference exactly as it stood on the manometer scale: P equals the manometer liquid density times g times Δh, and every liquid keeps its own preserved rows.")}</p>`;
  if(rows.length){
    th+=`<table class="tt"><thead><tr><th>${T("السائل","Liquid")}</th><th>${T("العمق h (م)","Depth h (m)")}</th><th>${T("فرق الارتفاع Δh (مم)","Height difference Δh (mm)")}</th><th>${T("الضغط P (Pa)","Pressure P (Pa)")}</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${LANG==="en"?PRS2_LIQUIDS[r.liq].en:PRS2_LIQUIDS[r.liq].ar}</td><td dir="ltr">${(+r.h).toFixed(2)}</td><td dir="ltr">${(+r.dh).toFixed(0)}</td><td dir="ltr">${(+r.P).toFixed(0)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dprs2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد: افتح الصمام بلمس عجلته، واسحب المجس بيدك إلى عمق تختاره، واقرأ فرق الارتفاع على المانومتر، ثم سجّل الصف، وكرر عند خمسة أعماق مختلفة لسائل واحد.","No rows yet: open the valve by tapping its wheel, drag the probe by hand to a depth you choose, read the height difference on the manometer, then record the row, and repeat at five different depths for one liquid.")}</p>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-dprs2]").forEach(bt=>bt.onclick=()=>{session.rows.splice(+bt.dataset.dprs2,1);if(session._prs2Paint)session._prs2Paint();else paintPress2Data(session);});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("كثافة السائل هي ميل خط الضغط ضد العمق على g","The density of the liquid is the slope of the line of pressure against depth, over g")}</h3>`;
  const liqs=PRS2_KEYS.filter(lk=>rows.some(r=>r.liq===lk));
  if(!liqs.length){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل صفوفك الأولى من مساحة العمل: افتح الصمام واسحب المجس إلى أعماق مختلفة وسجّل صفوفها، فلكل سائل رسمه واستخراجه الخاص بعد اكتمال أعماقه الخمسة.","Record your first rows from the workspace: open the valve, drag the probe to different depths and record their rows, for every liquid has its own graph and extraction once its five depths are complete.")}</p>`;
    pG.innerHTML=out;
    return;
  }
  if(!b.gLiq||liqs.indexOf(b.gLiq)<0){
    let best=liqs[0],bn=0;
    liqs.forEach(lk=>{const c=new Set(rows.filter(r=>r.liq===lk).map(r=>r.h)).size;if(c>bn){bn=c;best=lk;}});
    b.gLiq=best;
  }
  out+=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">${liqs.map(lk=>`<button type="button" class="btn sm ${lk===b.gLiq?"amber":"ghost"}" data-gliq2="${lk}">${LANG==="en"?PRS2_LIQUIDS[lk].en:PRS2_LIQUIDS[lk].ar} (${new Set(rows.filter(r=>r.liq===lk).map(r=>r.h)).size})</button>`).join("")}</div>`;
  const L=PRS2_LIQUIDS[b.gLiq];
  const rs=rows.filter(r=>r.liq===b.gLiq);
  const distinct=new Set(rs.map(r=>r.h)).size;
  if(distinct<5){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل صفوفًا عند ","Record rows at ")}${AR(5)}${T(" أعماق مختلفة لسائل واحد لفتح الرسم والاستخراج. سائلك المختار له الآن "," different depths for one liquid to unlock the graph and extraction. Your selected liquid currently has ")}${AR(distinct)}${T(" من "," of ")}${AR(5)}${T(".",".")}</p>`;
    pG.innerHTML=out;
    pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintPress2Data(session);};});
    return;
  }
  const fit=labFit(rs,"h","P");
  if(!fit||!(fit.slope>0)){
    out+=`<p class="small" style="margin:6px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    pG.innerHTML=out;
    pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintPress2Data(session);};});
    return;
  }
  const slope=fit.slope,inter=fit.inter;
  const rho=slope/LAB_PRESS.g,acc=L.rho;
  const hs=rs.map(r=>r.h),hLo=Math.min.apply(null,hs),hHi=Math.max.apply(null,hs);
  const dDepth=hHi-hLo,dP=slope*dDepth;
  const pctErr=Math.abs(rho-acc)/acc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  out+=`<p class="small" style="margin:6px 0 0">${T("رسمك من قراءاتك أنت: الضغط P مقابل العمق h لصفوف ","Your graph, from your own readings: the pressure P against the depth h for your ")}${LANG==="en"?L.en:L.ar}${T("، مع خط أفضل مطابقة بالمربعات الصغرى."," rows, with a least squares best fit line.")}</p>`;
  out+=labPlot12(rs.map(r=>({x:r.h,y:r.P})),{prefix:"prs2G",aria:T("رسم الضغط مقابل العمق مع خط أفضل مطابقة","Scatter graph of pressure against depth with the best fit line"),xTitle:T("العمق h (م)","Depth h (m)"),yTitle:T("الضغط P (Pa)","Pressure P (Pa)"),fit:{slope:slope,inter:inter},zeroX:true,zeroY:true,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(0)});
  out+=`<p class="lab-eq" dir="ltr">P = ${slope.toFixed(0)} · h ${inter<0?"-":"+"} ${Math.abs(inter).toFixed(0)}</p>`;
  out+=`<div class="lab-extract">
   <div class="lab-xrow"><span>${T("تغيّر الضغط على خطك عبر مدى أعماقك ΔP","Change of pressure along your line across your depths, ΔP")}</span><b dir="ltr">${dP.toFixed(0)} Pa</b></div>
   <div class="lab-xrow"><span>${T("مدى العمق لصفوفك","Depth span of your rows")}</span><b dir="ltr">${dDepth.toFixed(2)} m</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = ΔP ÷ مدى العمق","Slope of the best fit line = ΔP ÷ depth span")}</span><b dir="ltr">${dP.toFixed(0)} ÷ ${dDepth.toFixed(2)} = ${slope.toFixed(0)} Pa/m</b></div>
   <div class="lab-xrow"><span>${T("كثافة السائل التي استخرجتها","Your extracted liquid density")}</span><b dir="ltr">${rho.toFixed(0)} kg/m³</b></div>
   <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">ρ = slope / g = ${slope.toFixed(0)} Pa/m / ${LAB_PRESS.g} m/s² = ${rho.toFixed(0)} kg/m³</p>
   <div class="lab-xrow"><span>${T("الكثافة المعلنة","Stated density")}</span><b dir="ltr">${acc} kg/m³</b></div>
   <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="prs2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintPress2Data(session);};});
  const fb=pG.querySelector("#prs2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const ln=LANG==="en"?L.en:L.ar;
    try{window.LAB_REPORT={n:9,rows:rs.map(r=>[r.liq,+r.h,+r.dh,+r.P.toFixed(0)]),cols:{a:["السائل","Liquid"],b:["العمق h (m)","Depth h (m)"],c:["فرق الارتفاع Δh (mm)","Height difference Δh (mm)"],d:["الضغط P (Pa)","Pressure P (Pa)"]},meta:{liq:b.gLiq,rhoAcc:acc,slope:+slope.toFixed(0)},graph:{pts:rs.map(r=>[+r.h,+r.P.toFixed(0)])},result:{sym:"ρ",value:+rho.toFixed(0),unit:"kg/m³",accepted:acc,errPct:pctErr}};}catch(e){}
    const explain=T(
      "رسمت الضغط P مقابل العمق h من قراءاتك أنت على المانومتر، فجاء ميل خط أفضل مطابقة "+slope.toFixed(0)+" Pa/م. ولأن الميل يساوي ρ في g، استخرجت كثافة "+ln+" مساوية "+rho.toFixed(0)+" كجم/م³، مقابل الكثافة المعلنة "+acc+" كجم/م³، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. المانومتر حوّل كل ضغط إلى فرق ارتفاع قرأته بعينك على تدريج الملليمتر، ودقة طرحك لمستويي الذراعين وتوزيع أعماقك على مدى واسع هما ما جعلا الميل المستخرج دقيقًا.",
      "You plotted the pressure P against the depth h from your own manometer readings, and the slope of the best fit line came out as "+slope.toFixed(0)+" Pa/m. Because the slope equals rho times g, you extracted the density of "+ln+" as "+rho.toFixed(0)+" kg/m3, against the stated density of "+acc+" kg/m3, a percentage error of "+pctErr.toFixed(1)+"%. The manometer turned every pressure into a height difference that you read by eye on the millimetre scale, and the care of your subtraction of the two arm levels, together with spreading your depths over a wide range, is what made the extracted slope accurate.");
    completeExp(session.exp,score,explain);
    if(session._prs2Paint)session._prs2Paint();
  };
}
LAB_BENCH_BUILDERS[9]=buildPress2Bench;
