"use strict";
/* Experiment 24 bench, split from s175.js for per-experiment lazy loading. */
/* ---------------- Experiment 24: Archimedes' principle ---------------- */
/* ARC2.GEO is the single source of truth for every measurement
   geometry value this bench adds: the hoist crank hit rectangle
   (covering the whole crank drawing, hub, handle and knob at
   every rotation) and the control deck drawn at the foot of the
   scene (the hoist pad and the to-the-bottom pad) are defined
   here once; the scene drawing and every hit test read these
   numbers and nothing else. The apparatus itself, the hoist
   travel, the force model and the cylinder levels all read the
   shipped sources (archSceneSVG, arcTopY, archForceAt,
   LAB_ARCH, archTrueW and the session volumes and starting
   levels drawn by archObjVol and the LAB_DEFS 24 init), so the
   drawn body, the standing meter and the stamped captures can
   never disagree. Captures stamp the standing displayed value
   at the instrument's own granularity: the weights at the
   force meter's 0.1 N (the rounding the instrument itself
   applies) and the volume as the difference of the two
   standing cylinder levels, which stand on the cylinders'
   2 mL grid by construction. */
const ARC2={
  GEO:{W:360,H:384,
    crank:{x:166,y:0,w:68,h:60},
    deck:{x:4,y:308,w:352,h:56},
    padHoist:{x:12,y:330,w:196,h:24},
    padBottom:{x:216,y:330,w:132,h:24}}
};
function arc2DeckSVG(session){
  const b=session.bench,G=ARC2.GEO;
  const hoistLbl=b.travelling?T("الجسم يسافر على الرافعة…","The body is travelling…")
    :b.hoist==="immersed"?T("رفع الجسم من السائل","Lift the body out")
    :b.hoist==="bottom"?T("رفع الجسم عن قاع الحوض","Lift the body off the bottom")
    :T("إنزال الجسم في السائل","Lower the body in");
  const botOn=!b.travelling&&b.hoist==="immersed";
  const pad=(g,label,sel,on)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}" opacity="${on?1:0.45}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${(g.y+16).toFixed(1)}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:11px;font-weight:700" opacity="${on?1:0.5}">${label}</text>`;
  return `<rect x="${G.deck.x}" y="${G.deck.y}" width="${G.deck.w}" height="${G.deck.h}" rx="7" fill="#232932" stroke="#12161c" stroke-width="0.8"/>
   <text x="110" y="326" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${T("وسادة الرافعة","HOIST PAD")}</text>
   <text x="282" y="326" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${T("وسادة القاع","BOTTOM PAD")}</text>
   ${pad(G.padHoist,hoistLbl,b.sel==="hoist",!b.travelling)}
   ${pad(G.padBottom,T("إنزال الجسم إلى قاع الحوض","Lower to the bottom"),b.sel==="bottom",botOn)}
   ${b.sel==="crank"?`<circle cx="200" cy="36" r="17" fill="none" stroke="var(--amber)" stroke-width="2.2" stroke-dasharray="5 4"/>`:""}`;
}
function arch2SceneInner(session){
  const inner0=archSceneSVG(session.bench).replace(/^<svg[^>]*>/,"").replace(/<\/svg>\s*$/,"").replace(/<rect id="arcCrankHit"[^>]*>/,"");
  return inner0+arc2DeckSVG(session);
}

/* ---------- F2 descriptor: Experiment 24, paradigm interaction ---------- */
Object.assign(LAB_DEFS,{
  24:{
    n:24,kind:"bench",
    formula:"F_b = \\rho\\,g\\,V",
    init(session){
      const vols={},v1s={};
      Object.keys(LAB_ARCH.objects).forEach(k=>{
        vols[k]=archObjVol(k);
        /* The starting level is paired with the object's
           volume so the displaced level v1 + V never runs past
           the cylinder's 100 mL end: v1 stays in the shipped
           28 to 38 mL band whenever the volume leaves room. */
        const hi=Math.min(19,Math.floor((100-vols[k])/2));
        v1s[k]=2*ri(Math.min(14,hi),hi);
      });
      session.bench={liq:"water",obj:"brass",hoist:"air",pos:0,travelling:false,posFrom:0,posTo:0,hoistT0:0,dest:"air",waArmed:false,vols:vols,v1s:v1s,capW:null,capWa:null,capV:null,sel:"crank",tblOpen:false};
    },
    instructions:{
      ar:{
        aim:"التحقق من قاعدة أرخميدس بقياس قوة الطفو على أجسام معدنية أربعة (نحاس أصفر وألومنيوم وصلب ورصاص، لكل جسم حجم جلسة خاص يظهر لك بالإزاحة): تزن الجسم في الهواء ثم وهو مغمور بالكامل على مقياس القوة الزنبركي الذي أصغر تدريج فيه 0.1 N، وتقيس حجمه بالإزاحة في الأسطوانتين المدرجتين اللتين أصغر تدريج فيهما 2 mL، فتختم المنصة قراءاتك الواقفة بأزرار الختم، ويحمل كل صف قوة الطفو من فرق وزنيك وقوة الطفو المتوقعة ρ في g في V من كثافة سائل الحوض المعلنة (الماء 1000 kg/m³ أو المحلول الملحي 1200 kg/m³) وحجمك المقيس، ثم تقارن المقيس بالمتوقع لكل جسم وتحسب متوسط نسبة الخطأ. أكمل ثلاثة أجسام مختلفة على الأقل لتسجيل نتيجتك، وصفوف كل جسم وسائل محفوظة في الجدول.",
        idea:"حين يغمر جسم في سائل، يدفعه السائل إلى أعلى بقوة تسمى قوة الطفو. مصدرها فرق الضغط: ضغط السائل عند أسفل الجسم أكبر منه عند أعلاه لأن العمق أكبر، فيكون دفع السائل إلى أعلى أكبر من دفعه إلى أسفل، والفرق بينهما هو قوة الطفو. وقاعدة أرخميدس تقول إن قوة الطفو تساوي وزن السائل الذي أزاحه الجسم: F تساوي ρ في g في V، حيث ρ كثافة السائل وV حجم الجسم المغمور، وهو هنا حجم الجسم كله لأننا نغمره بالكامل. ولهذا ينقص الوزن الظاهري للجسم وهو مغمور بمقدار قوة الطفو بالضبط: الوزن الظاهري يساوي الوزن في الهواء ناقص قوة الطفو. فإذا قست الفرق بين الوزنين بنفسك على المقياس، وقست الحجم بعينك على الأسطوانة، واتفق الفرق مع ρ في g في V المحسوبة، فقد تحققت من القاعدة بيدك لا بكتاب.",
        steps:[
          "اختر سائل الحوض من الشرائح أعلى مساحة العمل ولاحظ كثافته المعلنة في سطر الحالة، ثم اختر الجسم من شرائح الأجسام: تبديل السائل أو الجسم يمسح أي أختام لم تسجلها بعد، لأن كل ختم ينتمي إلى الجسم والسائل اللذين قيس عليهما.",
          "اختم الوزن في الهواء: الجسم يتدلى الآن من الرافعة في الهواء، فاقرأ وزنه على مقياس القوة الزنبركي عند مستوى العين (أصغر تدريج 0.1 N) ثم اضغط زر «ختم الوزن في الهواء» فيُحفظ الوزن كما يقف على المقياس بالضبط.",
          "أنزل الجسم في السائل: المس ذراع تدوير الرافعة في المشهد، أو وسادة الرافعة في لوحة المشهد أسفله. يسافر الجسم على الرافعة نحو ثانية ونصف حتى يستقر مغمورًا بالكامل ومعلّقًا بعيدًا عن قاع الحوض، وأثناء السفر يكون غمره جزئيًا فقراءة المقياس ليست وزنًا صالحًا ولا ختم يقبل حتى يستقر.",
          "اختم الوزن الظاهري: اقرأ الوزن الجديد على المقياس نفسه والجسم مستقر مغمورًا بالكامل، ثم اضغط زر «ختم الوزن الظاهري». وإن أنزلت الجسم أكثر بوسادة القاع حتى ارتاح على قاع الحوض ارتخى الحبل وقرأ المقياس صفرًا لأن القاع يحمل الجسم، فهذه ليست قراءة وزن ظاهري والتسجيل مرفوض والجسم على القاع: ارفعه حتى يتدلى مغمورًا بالكامل من جديد.",
          "اختم الحجم من الأسطوانتين: الأسطوانة الأولى تعرض مستوى الماء قبل غمر الجسم والثانية بعده، فاقرأ المستوى عند قاع السطح الهلالي في كلتيهما (أصغر تدريج 2 mL) ثم اضغط زر «ختم الحجم من الأسطوانتين» فيُحفظ الفرق بين المستويين الواقفين حجمًا للجسم.",
          "اضغط زر «تسجيل الصف»: يحسب الصف قوة الطفو من فرق وزنيك المختومين، وقوة الطفو المتوقعة ρ في g في V من كثافة السائل المعلنة وحجمك المختوم، ويحفظ حالة الغمر التي قيس فيها الوزن الظاهري، ثم تُمسح الأختام استعدادًا للقياس التالي.",
          "ارفع الجسم من السائل وكرر القياس لأجسام أخرى حتى تسجل ٣ أجسام مختلفة على الأقل، وجرّب السائل الثاني إن شئت، ثم افتح جدول القراءات من زره داخل مساحة العمل للمراجعة.",
          "انزل إلى قسم الاستخراج أسفل مساحة العمل: يرسم لك قوة الطفو المقيسة مقابل المتوقعة لنقاط صفوفك مع خط يمر بالأصل ميله المثالي 1، ويقارن لكل جسم قوة الطفو التي قستها بالقوة المتوقعة مع نسبة خطأ كل قياس ومتوسط الخطأ، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ],
        extract:"من أرقامك أنت: قوة الطفو المقيسة في كل صف هي فرق وزنيك المختومين كما وقفا على مقياس القوة، وقوة الطفو المتوقعة هي ρ في g في V من كثافة سائل الحوض المعلنة وحجم الإزاحة الذي ختمته من الأسطوانتين، وg تساوي 9.81 m/s² مطبوعة برقمها في سطر الحالة. نسبة خطأ كل قياس هي الفرق بين المقيس والمتوقع على المتوقع، ونتيجتك هي 100 ناقص متوسط نسب الخطأ. ورسم قوة الطفو المقيسة مقابل المتوقعة يجمع قياساتك كلها في صورة واحدة: لو صدقت القاعدة تمامًا لوقعت النقاط كلها على خط الميل 1 المار بالأصل، وانحراف خط نقاطك عنه يلخص دقة قياسك. والبوابات معلنة وصادقة: لا ختم ولا تسجيل أثناء سفر الرافعة لأن الغمر جزئي؛ ولا ختم للوزن الظاهري قبل أن يستقر الجسم مغمورًا بالكامل في هذا القياس؛ ولا تسجيل والجسم على قاع الحوض لأن القاع يحمله فلا تقيس قوة الطفو شيئًا منه؛ ولا استخراج قبل ثلاثة أجسام مختلفة.",
        watch:"أخطاء شائعة: قراءة المقياس أثناء سفر الرافعة، فالغمر الجزئي يعطي وزنًا بين الوزنين ليس وزنًا ظاهريًا. ووزن الجسم وهو مرتاح على قاع الحوض، فالمقياس يقرأ صفرًا بالحبل المرتخي ولا علاقة لذلك بالطفو. ونسيان أن تبديل الجسم أو السائل يمسح الأختام غير المسجلة، فاختم وسجّل كل قياس على الجسم والسائل اللذين اخترتهما قبل التبديل. وقراءة مستوى الأسطوانة عند أعلى السطح الهلالي بدل قاعه، أو من زاوية مائلة تدخل خطأ المنظر. وتوقّع أن يكون الوزن الظاهري أكبر من الوزن في الهواء، فالطفو ينقص الوزن دائمًا بمقدار وزن السائل المزاح. وحذف صفوف من الجدول حتى تسقط بوابة الأجسام الثلاثة بعد اكتمالها."
      },
      en:{
        aim:"To verify Archimedes' principle by measuring the buoyant force on four metal bodies (brass, aluminium, steel and lead, each with its own session volume that the displacement shows you): you weigh the body in air and then fully immersed on the spring force meter, whose smallest division is 0.1 N, and you measure its volume by displacement in the two graduated cylinders, whose smallest division is 2 mL; the bench stamps your standing readings with the capture buttons, and every row carries the buoyant force from the difference of your two weights and the predicted buoyant force rho times g times V from the stated density of the tank liquid (water 1000 kg/m3 or the salt solution 1200 kg/m3) and your measured volume, then compares measured with predicted for each body and works out the mean percentage error. Complete at least three different bodies to record your result, and the rows of every body and liquid are kept in the table.",
        idea:"When a body is immersed in a liquid, the liquid pushes it upward with a force called the buoyant force. Its origin is the pressure difference: the liquid pressure at the bottom of the body is greater than at its top because the depth is greater, so the upward push of the liquid exceeds its downward push, and the difference between them is the buoyant force. Archimedes' principle states that the buoyant force equals the weight of the liquid displaced by the body: F equals rho times g times V, where rho is the density of the liquid and V is the volume of the immersed body, which here is the whole volume of the body because we immerse it completely. That is why the apparent weight of the body while immersed drops by exactly the buoyant force: the apparent weight equals the weight in air minus the buoyant force. So if you measure the difference between the two weights yourself on the meter, measure the volume with your eye on the cylinder, and the difference agrees with the computed rho times g times V, you have verified the principle with your own hands, not from a book.",
        steps:[
          "Choose the tank liquid from the chips above the workspace and note its stated density in the state line, then choose the body from the body chips: changing the liquid or the body clears any captures you have not recorded yet, because every capture belongs to the body and liquid it was measured on.",
          "Capture the weight in air: the body now hangs from the hoist in air, so read its weight on the spring force meter at eye level (smallest division 0.1 N), then press the «Capture the weight in air» button and the weight is kept exactly as it stands on the meter.",
          "Lower the body into the liquid: tap the hoist crank in the scene, or the hoist pad in the scene deck below it. The body travels on the hoist for about a second and a half until it settles fully immersed, hanging clear of the bottom of the tank, and while it travels its immersion is only partial, so the meter reading is not a valid weighing and no capture is accepted until it settles.",
          "Capture the apparent weight: read the new weight on the same meter with the body settled fully immersed, then press the «Capture the apparent weight» button. If you lower the body further with the bottom pad until it rests on the bottom of the tank, the cord goes slack and the meter reads zero, because the bottom carries the body, so that is not an apparent weight reading and recording is refused while the body is on the bottom: lift it until it hangs fully immersed again.",
          "Capture the volume from the two cylinders: the first cylinder shows the water level before the body is immersed and the second after it, so read the level at the bottom of the meniscus in both (smallest division 2 mL), then press the «Capture the volume from the cylinders» button and the difference of the two standing levels is kept as the volume of the body.",
          "Press the «Record row» button: the row computes the buoyant force from the difference of your two captured weights, and the predicted buoyant force rho times g times V from the stated liquid density and your captured volume, and stores the immersion state in which the apparent weight was measured; the captures are then cleared, ready for the next measurement.",
          "Lift the body out of the liquid and repeat the measurement for other bodies until you have recorded at least 3 different bodies; try the second liquid if you wish, then open the readings table from its button inside the workspace to review.",
          "Go down to the extraction section below the workspace: it plots your measured buoyant force against the predicted force for your rows, with a line through the origin whose ideal slope is 1, and compares, for each body, the buoyant force you measured with the predicted force, with the percentage error of each measurement and the mean error; then press the finish button to save your result."
        ],
        extract:"From your own numbers: the measured buoyant force in every row is the difference of your two captured weights, exactly as they stood on the force meter, and the predicted buoyant force is rho times g times V from the stated density of the tank liquid and the displaced volume you captured from the cylinders, with g equal to 9.81 m/s2 printed with its number in the state line. The percentage error of each measurement is the difference between measured and predicted over the predicted, and your score is 100 minus the mean of the percentage errors. The graph of measured buoyant force against predicted gathers all your measurements into one picture: if the principle held exactly, every point would stand on the line of slope 1 through the origin, and the deviation of your points' line from it summarises the accuracy of your measuring. The gates are stated and honest: no capture and no recording while the hoist travels, because the immersion is partial; no apparent weight capture before the body has settled fully immersed in this measurement; no recording while the body rests on the bottom of the tank, because the bottom carries it, so the buoyant force carries none of it; and no extraction before three different bodies.",
        watch:"Common mistakes: reading the meter while the hoist travels, for partial immersion gives a weight between the two weights that is not an apparent weight. Weighing the body while it rests on the bottom of the tank, for the meter reads zero on the slack cord, which has nothing to do with buoyancy. Forgetting that changing the body or the liquid clears unrecorded captures, so capture and record each measurement on the body and liquid you chose before switching. Reading the cylinder level at the top of the meniscus instead of its bottom, or at a slant that lets parallax in. Expecting the apparent weight to be larger than the weight in air, for buoyancy always reduces the weight by exactly the weight of the displaced liquid. And deleting rows from the table until the three body gate falls after it was complete."
      }
    }
  }
});

/* ---------- Exp 24 F2 bench builder ---------- */
function buildArch2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (hoist buttons and four typed reading boxes)
     into the unified direct-manipulation shape: the hoist
     state, the session volumes and starting levels and the
     recorded rows carry over untouched, and only the new
     interaction fields (the three captures, the selection and
     the table flag) are added. */
  if(b.pos===undefined){b.pos=b.immersed?1:0;b.hoist=b.immersed?"immersed":"air";b.travelling=false;b.posFrom=b.pos;b.posTo=b.pos;b.dest=b.hoist;b.waArmed=!!b.immersed;}
  if(b.capW===undefined)b.capW=null;
  if(b.capWa===undefined)b.capWa=null;
  if(b.capV===undefined)b.capV=null;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="crank";
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("سائل الحوض:","Tank liquid:")}</p>
   <div class="lab-matrow" id="arc2Liqs"></div>
   <p class="small" style="margin:0 0 6px">${T("الجسم:","Body:")}</p>
   <div class="lab-matrow" id="arc2Objs"></div>
   <p class="small" id="arc2State" style="margin:0 0 8px"></p>
   <div class="lab-duo">
     <div class="lab-scene" id="arc2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تجربة أرخميدس: المس ذراع تدوير الرافعة في المشهد أو وسادة الرافعة في لوحته لإنزال الجسم أو رفعه، والمس وسادة القاع لإنزاله حتى قاع الحوض، والأسهم تنقّل الاختيار بين التحكمات وEnter يشغّل المختار","The Archimedes workspace: tap the hoist crank in the scene or the hoist pad in its deck to lower or lift the body, tap the bottom pad to lower it to the bottom of the tank, and the arrow keys move the selection between the controls, with Enter working the selected one")}"><svg id="arc2Svg" viewBox="0 0 ${ARC2.GEO.W} ${ARC2.GEO.H}" style="touch-action:none" role="img" aria-label="${T("جسم معدني يتدلى من رافعة على حامل فوق حوض سائل ويمكن إنزاله فيه حتى يرتاح على قاعه، ولوحة رافعة أسفل المشهد فيها وسادة رافعة ووسادة قاع","A metal body hanging from a hoist on a stand above a tank of liquid, which can be lowered into it until it rests on its bottom, and a hoist deck at the foot of the scene with a hoist pad and a bottom pad")}"></svg></div>
     <div>
       <div class="lab-scene" id="arc2Meter" dir="ltr"></div>
       <p class="small" id="arc2Mode" style="margin-top:8px"></p>
     </div>
   </div>
   <p class="small" id="arc2HoistNote" style="margin-top:8px"></p>
   <div class="lab-scene" id="arc2Cyl" dir="ltr" style="margin-top:10px"></div>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn" id="arc2CapW" style="flex:1;min-height:52px;min-width:150px"></button>
     <button type="button" class="btn" id="arc2CapWa" style="flex:1;min-height:52px;min-width:150px"></button>
     <button type="button" class="btn" id="arc2CapV" style="flex:1;min-height:52px;min-width:150px"></button>
   </div>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn ghost" id="arc2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="arc2RecBtn" style="flex:1;min-height:52px;min-width:150px">${T("تسجيل الصف","Record row")}</button>
     <span class="lab-chip" id="arc2Stat"></span>
   </div>
   <p class="small lab-hint" id="arc2Hint"></p>
   <div id="arc2TblPanel" style="display:none"></div>
   <div id="arc2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#arc2Hint");
  const svg=q("#arc2Svg");
  const clearCaps=()=>{b.capW=null;b.capWa=null;b.capV=null;};
  const paintChips=()=>{
    const w=q("#arc2Liqs");if(!w)return;
    w.innerHTML=Object.keys(LAB_ARCH.liquids).map(k=>`<button type="button" class="lab-chip${k===b.liq?" on":""}" data-liq="${k}">${LANG==="en"?LAB_ARCH.liquids[k].en:LAB_ARCH.liquids[k].ar}</button>`).join("");
    w.querySelectorAll("button[data-liq]").forEach(x=>{x.onclick=()=>{if(b.travelling||x.dataset.liq===b.liq||session.finished)return;b.liq=x.dataset.liq;b.waArmed=false;clearCaps();paintAll();};});
    const o=q("#arc2Objs");if(!o)return;
    o.innerHTML=Object.keys(LAB_ARCH.objects).map(k=>`<button type="button" class="lab-chip${k===b.obj?" on":""}${session.rows.some(r=>r.obj===k)?" done":""}" data-obj="${k}">${LANG==="en"?LAB_ARCH.objects[k].en:LAB_ARCH.objects[k].ar}</button>`).join("");
    o.querySelectorAll("button[data-obj]").forEach(x=>{x.onclick=()=>{if(session.finished)return;b.obj=x.dataset.obj;b.travelling=false;b.hoist="air";b.pos=0;b.dest="air";b.waArmed=false;clearCaps();paintAll();};});
  };
  /* The hoist travels between its detents over about a second
     and a half, exactly as shipped. Starting a travel never
     clears captures (the weight in air is captured before the
     lowering, and must survive it), but changing the body or
     the liquid does, because every capture belongs to the body
     and liquid it was measured on. */
  const startTravel=dest=>{
    if(b.travelling||session.finished)return;
    b.dest=dest;b.posFrom=b.pos;b.posTo=dest==="immersed"?1:(dest==="bottom"?ARC_POS_BOT:0);
    b.travelling=true;b.hoistT0=performance.now();
    paintScene();
    hint.textContent=T("الرافعة تتحرك: انتظر حتى يستقر الجسم قبل قراءة المقياس أو الختم أو التسجيل.","The hoist is moving: wait until the body settles before reading the meter, capturing, or recording.");
  };
  const hoistToggle=()=>{
    if(b.travelling||session.finished)return;
    if(b.hoist==="air")startTravel("immersed");
    else if(b.hoist==="immersed")startTravel("air");
    else if(b.hoist==="bottom")startTravel("immersed");
  };
  const paintScene=()=>{
    if(svg)svg.innerHTML=arch2SceneInner(session);
    const mt=q("#arc2Meter"),cy=q("#arc2Cyl"),st=q("#arc2State"),md=q("#arc2Mode"),nt=q("#arc2HoistNote");
    if(mt)mt.innerHTML=LAB_INSTRUMENTS.forceMeter(archForceAt(b));
    if(cy)cy.innerHTML=LAB_INSTRUMENTS.cylinders(b.v1s[b.obj],b.v1s[b.obj]+b.vols[b.obj]);
    const L=LAB_ARCH.liquids[b.liq];
    if(st)st.innerHTML=T("سائل الحوض: ","Tank liquid: ")+"<b>"+(LANG==="en"?L.en:L.ar)+"</b>"+T(" · كثافته المعلنة "," · its stated density ")+"<b dir=\"ltr\">ρ = "+L.rho+" kg/m³</b>"+T(" · عجلة الجاذبية المعلنة "," · stated gravitational acceleration ")+"<b dir=\"ltr\">g = "+LAB_ARCH.g+" m/s²</b>";
    if(md)md.textContent=b.travelling
      ?(b.dest==="air"
        ?T("الجسم يسافر إلى أعلى على الرافعة: قراءة المقياس أثناء السفر ليست وزنًا صالحًا، فانتظر حتى يستقر في الهواء.","The body is travelling up on the hoist: the meter reading during travel is not a valid weighing, so wait until it settles in air.")
        :T("الجسم يسافر إلى أسفل على الرافعة: غمره جزئي أثناء السفر وقراءة المقياس ليست وزنًا صالحًا، فانتظر حتى يستقر.","The body is travelling down on the hoist: its immersion is only partial during travel and the meter reading is not a valid weighing, so wait until it settles."))
      :b.hoist==="immersed"
      ?T("الجسم مغمور بالكامل الآن ومعلّق بعيدًا عن قاع الحوض: اقرأ وزنه الظاهري على مقياس القوة واختمه.","The body is now fully immersed, hanging clear of the bottom of the tank: read its apparent weight on the force meter and capture it.")
      :b.hoist==="bottom"
      ?T("الجسم مرتاح على قاع الحوض والحبل مرتخٍ: المقياس يقرأ صفرًا لأن القاع يحمل الجسم، فهذه ليست قراءة وزن ظاهري. ارفع الجسم حتى يتدلى مغمورًا بالكامل بعيدًا عن القاع.","The body is resting on the bottom of the tank and the cord is slack: the meter reads zero because the bottom carries the body, so this is not an apparent weight reading. Lift the body until it hangs fully immersed, clear of the bottom.")
      :T("الجسم في الهواء الآن: اقرأ وزنه على مقياس القوة واختمه، ثم أنزله بالرافعة في السائل.","The body is in air now: read its weight on the force meter and capture it, then lower it into the liquid with the hoist.");
    if(nt)nt.textContent=b.travelling
      ?T("الرافعة في منتصف السفر: لا ختم ولا تسجيل حتى يستقر الجسم عند أحد مواضعه.","The hoist is mid-travel: no capture and no recording until the body settles at one of its positions.")
      :b.hoist==="bottom"
      ?T("الجسم على قاع الحوض: التسجيل مرفوض في هذه الحالة، لأن القاع يحمل الجسم فلا تقيس قوة الطفو شيئًا منه.","The body is on the bottom of the tank: recording is refused in this state, because the bottom carries the body, so the buoyant force carries none of it.")
      :T("كل صف مسجل يحمل حالة الغمر التي قيس فيها وزنه الظاهري: مغمور بالكامل ومعلّق بعيدًا عن قاع الحوض.","Every recorded row carries the immersion state its apparent weight was measured in: fully immersed and hanging clear of the bottom of the tank.");
    const cw=q("#arc2CapW"),ca=q("#arc2CapWa"),cv=q("#arc2CapV");
    if(cw)cw.textContent=b.capW==null?T("ختم الوزن في الهواء من المقياس","Capture the weight in air from the meter"):T("الوزن في الهواء مختوم: ","Weight in air captured: ")+b.capW.toFixed(1)+" N ✓";
    if(ca)ca.textContent=b.capWa==null?T("ختم الوزن الظاهري مغمورًا","Capture the apparent weight immersed"):T("الوزن الظاهري مختوم: ","Apparent weight captured: ")+b.capWa.toFixed(1)+" N ✓";
    if(cv)cv.textContent=b.capV==null?T("ختم الحجم من الأسطوانتين","Capture the volume from the cylinders"):T("الحجم مختوم: ","Volume captured: ")+b.v1s[b.obj]+" ← "+(b.v1s[b.obj]+b.capV)+" = "+b.capV+" mL ✓";
    const tb=q("#arc2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const sc2=q("#arc2Stat");
    if(sc2)sc2.textContent=T("أجسام مسجلة: ","Recorded bodies: ")+new Set(session.rows.map(r=>r.obj)).size+T(" من 3 على الأقل"," of at least 3");
  };
  const paintAll=()=>{paintChips();paintScene();paintArch2Data(session);};
  session._arc2Paint=paintAll;
  const capWeight=()=>{
    if(session.finished)return;
    if(b.travelling){hint.textContent=T("الجسم ما زال يسافر على الرافعة: انتظر حتى يستقر تمامًا قبل الختم، فقراءة المقياس أثناء السفر ليست قراءة صالحة.","The body is still travelling on the hoist: wait until it settles completely before capturing, because the meter reading during travel is not a valid reading.");return;}
    if(b.hoist!=="air"){hint.textContent=T("الوزن في الهواء يُختم والجسم مستقر في الهواء: ارفع الجسم بالرافعة حتى يستقر خارج السائل ثم اختم وزنه.","The weight in air is captured with the body settled in air: raise the body with the hoist until it settles out of the liquid, then capture its weight.");return;}
    b.capW=Math.round(archForceAt(b)*10)/10;
    hint.textContent=T("خُتم الوزن في الهواء ","The weight in air is captured: ")+b.capW.toFixed(1)+T(" N كما وقف على مقياس القوة. أنزل الجسم بالرافعة الآن واختم وزنه الظاهري وهو مغمور."," N, exactly as it stood on the force meter. Lower the body with the hoist now and capture its apparent weight while immersed.");
    paintScene();
  };
  const capApparent=()=>{
    if(session.finished)return;
    if(b.travelling){hint.textContent=T("الجسم ما زال يسافر على الرافعة: انتظر حتى يستقر مغمورًا بالكامل قبل ختم الوزن الظاهري.","The body is still travelling on the hoist: wait until it settles fully immersed before capturing the apparent weight.");return;}
    if(b.hoist==="bottom"){hint.textContent=T("الجسم مرتاح على قاع الحوض والقاع يحمله والمقياس يقرأ صفرًا: ارفعه بالرافعة حتى يتدلى مغمورًا بالكامل بعيدًا عن القاع، ثم اختم وزنه الظاهري.","The body is resting on the bottom of the tank, the bottom carries it and the meter reads zero: raise it with the hoist until it hangs fully immersed, clear of the bottom, then capture its apparent weight.");return;}
    if(!b.waArmed||b.hoist!=="immersed"){hint.textContent=T("أنزل الجسم بالرافعة حتى ينغمر بالكامل ويستقر معلّقًا بعيدًا عن القاع واقرأ وزنه الظاهري أولًا، فلا ختم قبل أن يُقاس الوزن الظاهري في حالة الغمر الكامل.","Lower the body with the hoist until it is fully immersed and settled, hanging clear of the bottom, and read its apparent weight first: no capture before the apparent weight has been measured in the fully immersed state.");return;}
    b.capWa=Math.round(archForceAt(b)*10)/10;
    hint.textContent=T("خُتم الوزن الظاهري ","The apparent weight is captured: ")+b.capWa.toFixed(1)+T(" N كما وقف على مقياس القوة والجسم مغمور بالكامل. اختم الحجم من الأسطوانتين إن لم تختمه، ثم سجّل الصف."," N, exactly as it stood on the force meter with the body fully immersed. Capture the volume from the cylinders if you have not, then record the row.");
    paintScene();
  };
  const capVolume=()=>{
    if(session.finished)return;
    b.capV=b.vols[b.obj];
    hint.textContent=T("خُتم الحجم من الأسطوانتين: المستوى قبل الغمر ","The volume is captured from the cylinders: the level before immersion is ")+b.v1s[b.obj]+T(" mL وبعده "," mL and after it ")+(b.v1s[b.obj]+b.capV)+T(" mL، فحجم الجسم "," mL, so the volume of the body is ")+b.capV+T(" mL كما وقف المستويان على تدريج الأسطوانتين."," mL, exactly as the two levels stood on the cylinder scales.");
    paintScene();
  };
  const record=()=>{
    if(session.finished)return;
    /* Hoist gates first, as shipped: a row is a pair of
       weighings, and a weighing only exists at a settled
       detent. While the body travels its immersion is partial;
       while it rests on the tank floor the floor carries it;
       and the apparent weight must have been captured in the
       fully immersed state during this measurement. */
    if(b.travelling){hint.textContent=T("الجسم ما زال يسافر على الرافعة: انتظر حتى يستقر تمامًا قبل التسجيل، فقراءة المقياس أثناء السفر ليست قراءة صالحة.","The body is still travelling on the hoist: wait until it settles completely before recording, because the meter reading during travel is not a valid reading.");return;}
    if(b.hoist==="bottom"){hint.textContent=T("الجسم مرتاح على قاع الحوض والقاع يحمله: ارفعه بالرافعة حتى يتدلى مغمورًا بالكامل بعيدًا عن القاع، ثم اختم وزنه الظاهري وسجل الصف.","The body is resting on the bottom of the tank and the bottom carries it: raise it with the hoist until it hangs fully immersed, clear of the bottom, then capture its apparent weight and record the row.");return;}
    if(b.capW==null){hint.textContent=T("اختم الوزن في الهواء أولًا: اقرأه على مقياس القوة والجسم مستقر في الهواء واضغط زر ختمه.","Capture the weight in air first: read it on the force meter with the body settled in air and press its capture button.");return;}
    if(b.capWa==null){hint.textContent=T("اختم الوزن الظاهري أولًا: أنزل الجسم بالرافعة حتى يستقر مغمورًا بالكامل معلّقًا بعيدًا عن القاع، واقرأ وزنه على المقياس واضغط زر ختمه.","Capture the apparent weight first: lower the body with the hoist until it settles fully immersed, hanging clear of the bottom, read its weight on the meter and press its capture button.");return;}
    if(b.capV==null){hint.textContent=T("اختم الحجم من الأسطوانتين أولًا: اقرأ مستويي الماء قبل الغمر وبعده عند قاع السطح الهلالي واضغط زر ختم الحجم.","Capture the volume from the cylinders first: read the two water levels, before and after immersion, at the bottom of the meniscus and press the volume capture button.");return;}
    const W=b.capW,Wa=b.capWa,vol=b.capV;
    const rhoL=LAB_ARCH.liquids[b.liq].rho;
    const row={obj:b.obj,liq:b.liq,st:"imm",W:W,Wa:Wa,Fb:Math.round((W-Wa)*100)/100,V:vol,Fpred:Math.round(rhoL*LAB_ARCH.g*vol*1e-6*1000)/1000};
    const ix=session.rows.findIndex(rw=>rw.obj===row.obj&&rw.liq===row.liq);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    clearCaps();
    b.waArmed=false;
    hint.textContent=T("سُجل الصف في الجدول: قوة الطفو من قراءتيك ","Row recorded in the table: the buoyant force from your readings is ")+row.Fb.toFixed(2)+T(" N والمتوقعة "," N and the predicted is ")+row.Fpred.toFixed(3)+T(" N. اختر جسمًا آخر وكرر القياس."," N. Choose another body and repeat the measurement.");
    paintAll();
  };
  session._arc2Record=record;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#arc2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#arc2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#arc2CapW").onclick=capWeight;
  q("#arc2CapWa").onclick=capApparent;
  q("#arc2CapV").onclick=capVolume;
  q("#arc2RecBtn").onclick=record;
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     the letterbox aware transform, so the repaints (which
     replace only the inner content, including the hoist
     travel frames) never drop a tap. Every tap acts at
     pointerdown itself: the crank and the hoist pad work the
     hoist, the bottom pad lowers the body to the tank floor.
     Hit areas cover the whole drawing of each control. Every
     conversion reads the one ARC2.GEO definition the deck
     itself is drawn from, and the apparatus geometry stays the
     shipped ARC source the old scene drew from. */
  const G=ARC2.GEO;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/G.W,r.height/G.H);
    const ox=(r.width-G.W*sc)/2,oy=(r.height-G.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,R)=>p.x>=R.x&&p.x<=R.x+R.w&&p.y>=R.y&&p.y<=R.y+R.h;
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      const p=svgPt(e);
      if(inRect(p,G.crank)){b.sel="crank";hoistToggle();e.preventDefault();paintScene();return;}
      if(inRect(p,G.padHoist)){b.sel="hoist";hoistToggle();e.preventDefault();paintScene();return;}
      if(inRect(p,G.padBottom)){b.sel="bottom";if(!b.travelling&&b.hoist==="immersed")startTravel("bottom");else if(!b.travelling)hint.textContent=T("وسادة القاع تعمل والجسم مغمور معلّق فقط: أنزل الجسم في السائل أولًا بالرافعة، ثم المس الوسادة لإنزاله حتى يرتاح على القاع.","The bottom pad works only while the body hangs immersed: lower the body into the liquid with the hoist first, then tap the pad to lower it until it rests on the bottom.");e.preventDefault();paintScene();return;}
    });
  }
  const sceneBox=q("#arc2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const order=["crank","hoist","bottom"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=0;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.sel==="bottom"){if(!b.travelling&&b.hoist==="immersed")startTravel("bottom");}
      else hoistToggle();
      paintScene();
    }
  });
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: while
     the hoist travels it drives the body position, the crank
     and the meter from the single force model archForceAt;
     on settling at the immersed detent the apparent weight
     becomes measurable for this measurement (waArmed). */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){session._arc2Loop=false;return;}
    if(b.travelling){
      const p=Math.min(1,(performance.now()-b.hoistT0)/1500);
      const e2=p*p*(3-2*p);
      b.pos=b.posFrom+(b.posTo-b.posFrom)*e2;
      if(p>=1){
        b.pos=b.posTo;b.travelling=false;b.hoist=b.dest;
        if(b.dest==="immersed")b.waArmed=true;
        paintScene();
        hint.textContent=b.hoist==="immersed"
          ?T("استقر الجسم مغمورًا بالكامل ومعلّقًا بعيدًا عن القاع: اقرأ وزنه الظاهري الآن واختمه.","The body has settled fully immersed, hanging clear of the bottom: read its apparent weight now and capture it.")
          :b.hoist==="bottom"
          ?T("الجسم الآن مرتاح على قاع الحوض والحبل مرتخٍ: ارفعه بالرافعة قبل أي قياس.","The body is now resting on the bottom of the tank with the cord slack: lift it with the hoist before any measurement.")
          :T("استقر الجسم في الهواء: اقرأ وزنه واختمه، أو أنزله من جديد.","The body has settled in air: read its weight and capture it, or lower it again.");
      }else{
        if(svg)svg.innerHTML=arch2SceneInner(session);
        const mt=q("#arc2Meter");
        if(mt)mt.innerHTML=LAB_INSTRUMENTS.forceMeter(archForceAt(b));
      }
    }
    window.__raf=requestAnimationFrame(loop);
  };
  if(!session._arc2Loop){session._arc2Loop=true;window.__raf=requestAnimationFrame(loop);}
}
/* ---------- Exp 24 F2 readings table, graph and extraction ---------- */
function paintArch2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#arc2TblPanel"),pG=stage.querySelector("#arc2Data");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const tb=stage.querySelector("#arc2TblBtn");
  if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+rows.length+")";
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: كثافتا سائل الحوض: الماء ","The stated bench constants: the tank liquid densities: water ")}<b dir="ltr">1000</b>${T(" والمحلول الملحي "," and the salt solution ")}<b dir="ltr">1200 kg/m³</b>${T("، ومقياس قوة أصغر تدريج فيه "," , a force meter of least count ")}<b dir="ltr">0.1 N</b>${T(" وأسطوانتان مدرجتان أصغر تدريج فيهما "," and graduated cylinders of least count ")}<b dir="ltr">2 mL</b>${T("، وg تساوي "," , and g equals ")}<b dir="ltr">9.81 m/s²</b>${T(". قوة الطفو في كل صف هي فرق وزنيك المختومين، وقوة الطفو المتوقعة محسوبة من كثافة السائل المعلنة وحجم الإزاحة الذي ختمته أنت."," . The buoyant force in each row is the difference of your two captured weights, and the predicted buoyant force is computed from the stated liquid density and the displaced volume you captured.")}</p>`;
  if(rows.length){
    th+=`<table class="tt"><thead><tr><th>${T("الجسم","Body")}</th><th>${T("السائل","Liquid")}</th><th>${T("الوزن في الهواء (N)","Weight in air (N)")}</th><th>${T("الوزن الظاهري (N)","Apparent weight (N)")}</th><th>${T("قوة الطفو من قراءاتك (N)","Buoyant force from your readings (N)")}</th><th>${T("الحجم المزاح (مل)","Displaced volume (mL)")}</th><th>${T("قوة الطفو المتوقعة ρgV (N)","Predicted buoyant force ρgV (N)")}</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${LANG==="en"?LAB_ARCH.objects[r.obj].en:LAB_ARCH.objects[r.obj].ar}${r.st==="imm"?`<div class="small" style="opacity:.75">${T("الوزن الظاهري قيس مغمورًا بالكامل، معلّقًا بعيدًا عن القاع","Apparent weight measured fully immersed, hanging clear of the bottom")}</div>`:""}</td><td>${LANG==="en"?LAB_ARCH.liquids[r.liq].en:LAB_ARCH.liquids[r.liq].ar}</td><td dir="ltr">${(+r.W).toFixed(1)}</td><td dir="ltr">${(+r.Wa).toFixed(1)}</td><td dir="ltr">${(+r.Fb).toFixed(2)}</td><td dir="ltr">${(+r.V).toFixed(0)}</td><td dir="ltr">${(+r.Fpred).toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-darc2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد: اختم وزن الجسم في الهواء، وأنزله بالرافعة واختم وزنه الظاهري مغمورًا، واختم حجمه من الأسطوانتين، ثم سجّل الصف، وكرر لثلاثة أجسام مختلفة على الأقل.","No rows yet: capture the weight of the body in air, lower it with the hoist and capture its apparent weight immersed, capture its volume from the cylinders, then record the row, and repeat for at least three different bodies.")}</p>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-darc2]").forEach(bt=>bt.onclick=()=>{session.rows.splice(+bt.dataset.darc2,1);if(session._arc2Paint)session._arc2Paint();else paintArch2Data(session);});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("قوة الطفو المقيسة تقع على خط الميل 1 ضد المتوقعة إن صدقت قاعدة أرخميدس","The measured buoyant force stands on the line of slope 1 against the predicted, if Archimedes' principle holds")}</h3>`;
  const distinct=new Set(rows.map(r=>r.obj)).size;
  if(rows.length){
    let sxy=0,sxx=0;rows.forEach(r=>{sxy+=r.Fpred*r.Fb;sxx+=r.Fpred*r.Fpred;});
    const gslope=sxx>0?sxy/sxx:0;
    out+=`<p class="small" style="margin:6px 0 0">${T("رسمك من قراءاتك أنت: قوة الطفو التي قستها بفرق وزنيك مقابل قوة الطفو المتوقعة من حجمك المقيس، مع خط أفضل مطابقة يمر بالأصل.","Your graph, from your own readings: the buoyant force you measured from the difference of your two weights, against the buoyant force predicted from your measured volume, with a best fit line through the origin.")}</p>`;
    out+=labPlot12(rows.map(r=>({x:r.Fpred,y:r.Fb})),{prefix:"arc2G",aria:T("رسم قوة الطفو المقيسة مقابل المتوقعة مع خط يمر بالأصل","Graph of the measured buoyant force against the predicted, with a line through the origin"),xTitle:T("قوة الطفو المتوقعة ρgV (N)","Predicted buoyant force ρgV (N)"),yTitle:T("قوة الطفو المقيسة (N)","Measured buoyant force (N)"),fit:{slope:gslope,inter:0},zeroX:true,zeroY:true,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(2)});
    out+=`<p class="lab-eq" dir="ltr">F_measured = ${gslope.toFixed(3)} · F_predicted</p>`;
  }
  if(distinct<3){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل قياسات لـ ","Record measurements for ")}${AR(3)}${T(" أجسام مختلفة على الأقل لفتح الاستخراج. عندك الآن "," different bodies at least to unlock the extraction. You currently have ")}${AR(distinct)}${T(" من "," of ")}${AR(3)}${T(".",".")}</p>`;
    pG.innerHTML=out;
    return;
  }
  let sumErr=0;
  const cmpRows=rows.map(r=>{
    const err=Math.abs(r.Fb-r.Fpred)/r.Fpred*100;sumErr+=err;
    return `<tr><td>${LANG==="en"?LAB_ARCH.objects[r.obj].en:LAB_ARCH.objects[r.obj].ar}</td><td>${LANG==="en"?LAB_ARCH.liquids[r.liq].en:LAB_ARCH.liquids[r.liq].ar}</td><td dir="ltr">${(+r.Fb).toFixed(2)}</td><td dir="ltr">${(+r.Fpred).toFixed(3)}</td><td dir="ltr">${err.toFixed(1)}%</td></tr>`;
  }).join("");
  const meanErr=sumErr/rows.length;
  const score=Math.max(0,Math.min(100,Math.round(100-meanErr)));
  out+=`<table class="tt"><thead><tr><th>${T("الجسم","Body")}</th><th>${T("السائل","Liquid")}</th><th>${T("قوة الطفو المقيسة (N)","Measured buoyant force (N)")}</th><th>${T("قوة الطفو المتوقعة (N)","Predicted buoyant force (N)")}</th><th>${T("نسبة الخطأ","Error")}</th></tr></thead><tbody>${cmpRows}</tbody></table>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("متوسط نسبة الخطأ في قياساتك","Mean percentage error of your measurements")}</span><b dir="ltr">${meanErr.toFixed(1)}%</b></div>
     <p class="small" style="margin:4px 0 0">${T("قوة الطفو المقيسة هي فرق وزني الجسم في الهواء ومغمورًا كما ختمتهما أنت من مقياس القوة، والمتوقعة هي ρ في g في V من كثافة السائل المعلنة وحجم الإزاحة الذي ختمته من الأسطوانتين.","The measured buoyant force is the difference of the body's weights in air and immersed, as you captured them from the force meter, and the predicted one is rho times g times V from the stated liquid density and the displaced volume you captured from the cylinders.")}</p>
   </div>
   <button class="btn primary block" id="arc2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#arc2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست قوة الطفو على "+AR(rows.length)+" قياسات لأجسام مختلفة بفرق قراءتيك على مقياس القوة بين الهواء والغمر الكامل، وقارنت كل قياس بقوة الطفو المتوقعة ρ في g في V من كثافة السائل المعلنة وحجم الإزاحة الذي قسته بالأسطوانة المدرجة، فجاء متوسط نسبة الخطأ "+meanErr.toFixed(1)+"٪. اتفاق الفرق بين وزنين قرأتهما بنفسك مع وزن السائل المزاح المحسوب من حجم قسته بعينك هو التحقق التجريبي نفسه من قاعدة أرخميدس، ومصدر الخطأ الأكبر هو تدريج مقياس القوة 0.1 نيوتن حين تكون قوة الطفو نفسها صغيرة.",
      "You measured the buoyant force in "+rows.length+" measurements of different bodies as the difference of your force meter readings between air and full immersion, and compared each measurement with the predicted buoyant force rho times g times V from the stated liquid density and the displaced volume you measured with the graduated cylinder; the mean percentage error came out as "+meanErr.toFixed(1)+"%. The agreement between a difference of two weights you read yourself and the weight of displaced liquid computed from a volume you read by eye is itself the experimental verification of Archimedes' principle, and the largest error source is the 0.1 N division of the force meter when the buoyant force itself is small.");
    completeExp(session.exp,score,explain);
    if(session._arc2Paint)session._arc2Paint();
  };
}

/* Register the F2 builders with the existing bench engine. */
LAB_BENCH_BUILDERS[24]=buildArch2Bench;
