
"use strict";
/* ================= RELATIVE DRAG for every prediction slider =================
   Root cause of "the value jumps to where I press": a native range input sets its value
   from the ABSOLUTE press position, and the engines read that jumped value straight off
   the element. This controller therefore takes the slider over completely:
   • A prediction slider is recognized AT EVENT TIME (class "unplaced" at birth, or the
     data-rel tag it earns on first contact) — never dependent on observer timing.
   • On pointerdown (capture): the native press is preventDefault-ed, the start point is
     stored, the initial value is the scale ZERO (the slider's minimum — where every
     fresh round is parked; an already-placed mark keeps its own value as its base),
     and the element's value is FORCED back to that base, so even a UA that applies its
     own press behaviour first cannot leak a position value into the round.
   • During the drag the value is COMPUTED here — base + drag displacement × the track
     calibration (one full track-width of drag = the full range) — written into the
     element by this controller, and only then announced with a synthetic "input".
     The prediction is never read from the element's native position again.
   • While a drag is active, any NATIVE (trusted) "input" event from that slider is
     stopped in the capture phase before it can reach an engine listener.
   • A mousedown/mousemove fallback drives the same drag in mouse-only environments;
     when real pointer events exist, the compatibility mouse events are simply
     preventDefault-ed so the drag is never handled twice.
   Acceptance: pressing the MIDDLE of the pencil slider leaves the displayed value at
   the scale zero; dragging right grows it gradually from zero. */
(function(){
  function tagRel(){
    document.querySelectorAll('input[type=range].unplaced').forEach(el=>{el.dataset.rel="1";});
  }
  tagRel();
  new MutationObserver(()=>tagRel()).observe(document.body,{childList:true,subtree:true});
  function predSlider(e){
    const t=e.target;
    if(!t||!t.closest)return null;
    const el=t.closest('input[type=range]');
    if(!el||el.disabled)return null;
    if(el.classList.contains("unplaced")||el.dataset.rel==="1"){el.dataset.rel="1";return el;}
    return null;
  }
  let rd=null,lastPtrDown=0;
  function beginDrag(el,clientX){
    const min=parseFloat(el.min||"0"),max=parseFloat(el.max||"100");
    const cur=parseFloat(el.value);
    // initial value: scale ZERO for a fresh (still unplaced) slider, otherwise the
    // value the learner already placed — the press POSITION contributes nothing.
    const base=el.classList.contains("unplaced")?min:(isNaN(cur)?min:cur);
    el.value=base; // force: no native jump survives into the element
    rd={el,x0:clientX,v0:base,val:base,min,max};
    el.dispatchEvent(new Event("input",{bubbles:true})); // place the mark at the base value
  }
  function moveDrag(clientX){
    if(!rd)return;
    const el=rd.el,w=el.getBoundingClientRect().width||240;
    let v=rd.v0+(clientX-rd.x0)/w*(rd.max-rd.min); // drag distance only × calibration
    v=Math.max(rd.min,Math.min(rd.max,v));
    const step=parseFloat(el.step||"0");
    if(step>0){v=rd.min+Math.round((v-rd.min)/step)*step;v=Math.round(v*1000)/1000;}
    rd.val=v;
    if(String(v)!==String(el.value)){el.value=v;el.dispatchEvent(new Event("input",{bubbles:true}));}
  }
  function endDrag(){
    if(rd){ // leave the element holding exactly the computed value, nothing native
      if(String(rd.val)!==String(rd.el.value)){rd.el.value=rd.val;rd.el.dispatchEvent(new Event("input",{bubbles:true}));}
      rd=null;
    }
  }
  window.addEventListener("pointerdown",e=>{
    const el=predSlider(e);if(!el)return;
    e.preventDefault();
    lastPtrDown=Date.now();
    beginDrag(el,e.clientX);
    try{el.setPointerCapture(e.pointerId);}catch(_){}
  },true);
  window.addEventListener("pointermove",e=>{if(rd)moveDrag(e.clientX);},true);
  /* The release point is run through moveDrag first (Round 5 drag
     audit): the drag is relative by design, but endDrag used to
     discard the release coordinates, swallowing the final segment
     of the guess. Pointercancel applies nothing. */
  window.addEventListener("pointerup",e=>{if(rd)moveDrag(e.clientX);endDrag();},true);
  window.addEventListener("pointercancel",endDrag,true);
  // mouse-only fallback (no pointer events): same relative drag off mouse events.
  // If a pointerdown just began this drag, the compatibility mousedown is swallowed.
  window.addEventListener("mousedown",e=>{
    const el=predSlider(e);if(!el)return;
    e.preventDefault();
    if(rd||Date.now()-lastPtrDown<500)return;
    beginDrag(el,e.clientX);
  },true);
  window.addEventListener("mousemove",e=>{if(rd&&Date.now()-lastPtrDown>=500)moveDrag(e.clientX);},true);
  window.addEventListener("mouseup",e=>{if(rd&&Date.now()-lastPtrDown>=500){moveDrag(e.clientX);endDrag();}},true);
  // shield: while a relative drag is active, a native "input" from the dragged slider
  // (a UA that still applied its absolute press/drag behaviour) never reaches the
  // engines — the prediction comes only from the value computed above.
  window.addEventListener("input",e=>{
    if(rd&&e.isTrusted&&e.target===rd.el){e.stopPropagation();e.preventDefault();}
  },true);
})();

/* ================= NO MCQ INSIDE ANY LAB — choice labs become marker predictions ========
   The 24 former multiple-choice labs are now continuous visual predictions on the same
   physical quantity (drag a marker, watch the simulation). Their conceptual questions
   moved, complete, into each experiment's separate post-experiment Test. */
const CONV_MARKER={
3:{unit:"°م",min:0,max:120,b:.775,cue:"سخّنا كتلتين متساويتين — حديد ومية — بنفس كمية الحرارة بالظبط، والمية ارتفعت حرارتها ١٠ درجات بس. الحديد هيرتفع كام درجة؟ (حرارته النوعية أصغر من المية بحوالي ٩ مرات)",cueEn:"We heated two equal masses — iron and water — with exactly the same amount of heat, and the water rose by only 10 degrees. By how many degrees will the iron rise? (Its specific heat is about 9 times smaller than water's)"},
7:{unit:"قطرة",min:0,max:50,b:.7,cue:"هنحط قطرات مية واحدة ورا التانية على عملة معدنية مسطحة — القطرات هتتكوّم لفوق قبل ما تفيض بفضل التوتر السطحي. كام قطرة تقريبًا قبل الفيضان؟",cueEn:"We place water drops one after another on a flat coin — the drops mound upward before overflowing, thanks to surface tension. Roughly how many drops before the overflow?"},
10:{unit:"جو",min:0,max:3,b:.667,cue:"غاز محبوس في محقنة عند ضغط ١ جو. ضغطنا المكبس فالحجم بقى النص بالظبط والحرارة ثابتة (قانون بويل). الضغط الجديد هيبقى كام جو؟",cueEn:"A gas trapped in a syringe at 1 atm. We pushed the piston until the volume became exactly half, at constant temperature (Boyle's law). What will the new pressure be, in atm?"},
13:{unit:"درجة",min:0,max:90,b:.45,cue:"سلك مستقيم فوق إبرة بوصلة وبيعدي فيه تيار قوي (تجربة أورستد). الإبرة كانت بتشاور للشمال المغناطيسي — هتنحرف بكام درجة لما التيار يشتغل؟",cueEn:"A straight wire above a compass needle, carrying a strong current (Oersted's experiment). The needle pointed to magnetic north — by how many degrees will it deflect when the current is switched on?"},
14:{unit:"مشبك",min:0,max:24,b:.5,cue:"مغناطيس كهربائي بـ١٠٠ لفة شال ٦ مشابك ورق. ضاعفنا اللفات لـ٢٠٠ بنفس التيار — هيشيل كام مشبك تقريبًا؟ (القوة تتناسب مع عدد اللفات)",cueEn:"An electromagnet with 100 turns lifted 6 paper clips. We doubled the turns to 200 at the same current — roughly how many clips will it lift now? (The force is proportional to the number of turns)"},
15:{unit:"٪ من التدريج",min:0,max:100,b:.8,cue:"مغناطيس بيتحرك بسرعة رايح جاي جوه ملف موصّل بجلفانومتر حساس. مؤشر الجلفانومتر هيوصل لكام في المية من تدريجه الكامل في ذروة الانحراف؟",cueEn:"A magnet moves quickly back and forth inside a coil connected to a sensitive galvanometer. To what percentage of its full scale will the galvanometer pointer swing at peak deflection?"},
17:{unit:"أمبير",min:0,max:5,b:.6,cue:"تيار ٥ أمبير وصل لعقدة واتفرع: فرع خد ٢ أمبير. الفرع التاني خد كام أمبير؟ (قانون كيرشوف للعقدة: الداخل = الخارج)",cueEn:"A current of 5 amperes reached a node and branched: one branch took 2 amperes. How many amperes did the second branch take? (Kirchhoff's node law: in = out)"},
19:{unit:"واط·ساعة",min:0,max:3000,b:.667,cue:"سخان قدرته ٢٠٠٠ واط اشتغل ساعة كاملة. الطاقة اللي استهلكها كام واط·ساعة؟ (الطاقة = القدرة × الزمن)",cueEn:"A heater of power 2000 watts ran for one full hour. How much energy did it consume, in watt-hours? (Energy = power × time)"},
20:{unit:"٪ (اتجاه)",min:-100,max:100,b:.15,cue:"المحور ده اتجاه دوران ملف المحرك: اليمين (+) دوران مع عقارب الساعة، والشمال (−) عكسها. عكسنا أقطاب البطارية فالتيار انعكس — حط علامتك على اتجاه وقوة الدوران الجديد.",cueEn:"This axis is the rotation direction of the motor's coil: right (+) is clockwise, left (−) is counter-clockwise. We reversed the battery terminals so the current reversed — place your mark on the new rotation's direction and strength."},
23:{unit:"سم",min:0,max:200,b:.18,cue:"صندوق اتزحلق بسرعة ابتدائية ثابتة على سجادة خشنة (معامل احتكاك كبير). هيقف بعد مسافة كام سنتيمتر؟ فكّر قد إيه الاحتكاك الكبير بياكل الطاقة بسرعة.",cueEn:"A box slid with a fixed initial speed on a rough carpet (a large friction coefficient). After how many centimetres will it stop? Think how fast strong friction eats the energy."},
26:{unit:"أوم",min:0,max:200,b:.5,cue:"ملف حثي ممانعته ٥٠ أوم عند تردد معين. ضاعفنا تردد المصدر للضعف — ممانعته الحثية الجديدة كام أوم؟ (XL = 2πfL)",cueEn:"An inductor whose reactance is 50 ohms at a certain frequency. We doubled the source frequency — what is its new inductive reactance, in ohms? (XL = 2πfL)"},
28:{unit:"فولت",min:0,max:1200,b:.917,cue:"محول ملفه الابتدائي ١٠٠ لفة والثانوي ٥٠٠ لفة، ودخله ٢٢٠ فولت. جهد الخرج كام فولت؟ (نسبة الجهد = نسبة اللفات)",cueEn:"A transformer whose primary has 100 turns and secondary 500 turns, with a 220-volt input. What is the output voltage? (The voltage ratio equals the turns ratio)"},
29:{unit:"فولت",min:0,max:2,b:.35,cue:"دايود سيليكون في الانحياز الأمامي: التيار بيبقى ملحوظ بس بعد جهد عتبة معين. جهد العتبة ده كام فولت تقريبًا؟",cueEn:"A silicon diode in forward bias: the current becomes noticeable only after a certain threshold voltage. What is that threshold voltage, approximately?"},
35:{unit:"فولت",min:0,max:10,b:.49,cue:"تجربة فرانك–هيرتز ببخار الزئبق: التيار بيزيد مع الجهد وبعدين يهبط فجأة عند جهد معين. أول هبوط بيحصل عند كام فولت؟",cueEn:"The Franck–Hertz experiment with mercury vapour: the current rises with voltage, then suddenly drops at a certain voltage. At how many volts does the first drop occur?"},
37:{unit:"نانومتر",min:380,max:700,b:.8625,cue:"إلكترون في الهيدروجين نزل من المستوى التالت للتاني (سلسلة بالمر — خط H-alpha الشهير). الطول الموجي للفوتون المنبعث كام نانومتر؟ (الأحمر حوالين ٦٥٠)",cueEn:"An electron in hydrogen fell from the third level to the second (the Balmer series — the famous H-alpha line). What is the emitted photon's wavelength, in nanometres? (Red is around 650)"},
38:{unit:"مللي أمبير",min:0,max:25,b:.8,cue:"ترانزستور معامل تكبيره β = 100 وتيار قاعدته 0.2 مللي أمبير. تيار المجمّع كام مللي أمبير؟ (تيار المجمع = β × تيار القاعدة)",cueEn:"A transistor with gain β = 100 and a base current of 0.2 milliamperes. What is the collector current, in milliamperes? (Collector current = β × base current)"},
40:{unit:"٪",min:0,max:100,b:.5,cue:"ضوء مستقطب شدته الأصلية ١٠٠٪ عدى من مرشح استقطاب مدوّر بزاوية ٤٥°. الشدة النافذة كام في المية؟ (قانون مالوس: I = I₀ cos²θ)",cueEn:"Polarized light of original intensity 100% passed through a polarizing filter rotated by 45°. What percentage is transmitted? (Malus's law: I = I₀ cos²θ)"},
43:{unit:"MeV",min:0,max:10,b:.88,cue:"طاقة الربط لكل نيوكليون في نواة الحديد-56 — قمة منحنى طاقة الربط وأكتر نواة مستقرة في الكون. قيمتها كام MeV تقريبًا؟",cueEn:"The binding energy per nucleon in the iron-56 nucleus — the peak of the binding-energy curve and the most stable nucleus in the universe. What is its value, in MeV, approximately?"},
44:{unit:"٪",min:0,max:100,b:.7,cue:"أشعة جاما عدّت من لوح رصاص رفيع. جاما شديدة الاختراق والرصاص الرفيع بيضعفها بس — كام في المية منها هيعدي تقريبًا؟",cueEn:"Gamma rays passed through a thin lead plate. Gamma is highly penetrating and thin lead only weakens it — roughly what percentage will get through?"},
47:{unit:"سم",min:0,max:50,b:.2,cue:"شعاع ليزر سافر ١٠٠ متر كاملة. شعاع الليزر شبه متوازٍ (تماسك مكاني عالٍ) فبينتشر ببطء شديد — قطر بقعته بعد ١٠٠ متر كام سنتيمتر تقريبًا؟",cueEn:"A laser beam travelled a full 100 metres. A laser beam is almost parallel (high spatial coherence) so it spreads very slowly — what will its spot diameter be after 100 metres, in centimetres, approximately?"},
48:{unit:"درجة",min:0,max:90,b:.85,cue:"ليف ضوئي: قلب معامل انكساره ١٫٤٨ وغلاف ١٫٤٦. الزاوية الحرجة للانعكاس الداخلي الكلي عند سطح القلب والغلاف كام درجة تقريبًا؟ (قريبة من ٨٠ لأن الفرق صغير)",cueEn:"An optical fibre: core refractive index 1.48, cladding 1.46. What is the critical angle for total internal reflection at the core–cladding boundary, approximately? (Close to 80 because the difference is small)"},
56:{unit:"٪",min:0,max:100,b:.06,cue:"موصل فائق اتبرّد تحت حرارته الحرجة وهو جوه مجال مغناطيسي خارجي. المجال جوه الموصل هيبقى كام في المية من المجال اللي بره؟ (تأثير مايسنر: الطرد الكامل)",cueEn:"A superconductor cooled below its critical temperature while inside an external magnetic field. The field inside the superconductor will be what percentage of the field outside? (The Meissner effect: complete expulsion)"},
58:{unit:"نانومتر",min:380,max:700,b:.4375,cue:"جسيمات ذهب نانوية (٢٠ نانومتر) بتمتص لونًا معينًا بقوة بسبب رنين البلازمون السطحي — وعشان كده المحلول بيبان أحمر ياقوتي. الطول الموجي لذروة الامتصاص كام نانومتر؟ (الأخضر حوالين ٥٢٠)",cueEn:"Gold nanoparticles (20 nm) absorb one colour strongly because of surface plasmon resonance — which is why the solution looks ruby red. What is the absorption peak's wavelength, in nanometres? (Green is around 520)"},
60:{unit:"٪",min:0,max:100,b:.94,cue:"زوج فوتونات متشابك في حالة الاستقطاب القصوى: بنقيس الفوتونين بنفس الاتجاه مرات كتير. كام في المية من المرات هتطلع النتيجتان مترابطتين (نفس النتيجة)؟",cueEn:"A maximally entangled photon pair: we measure both photons in the same direction many times. In what percentage of the trials will the two results come out correlated (the same result)?"},
63:"تختار شوكة رنانة وكتلة معلقة وتضرب الشوكة، وتحرك الجسر المتحرك على مسطرة المنصة ملليمترًا بملليمتر وأنت تراقب سعة اهتزاز الوتر والراكب الورقي فوقه حتى تبلغ السعة أقصاها ويقفز الراكب، فتقرأ طول الرنين وتسجل الصف قبل خفوت الصوت. تكرر الصيد لست تركيبات مختلفة على الأقل بينها ثلاث كتل وثلاث شوكات، على أي سلك من ثلاثة أسلاك فولاذية معايرة أقطارها معلنة، وترسم (2fL)² ضد الشد T فيخرج خط مستقيم يمر بالأصل ميله مقلوب الكثافة الخطية، وتستخرج μ وتقارنها بقيمتها التي تُكشف عند الاستخراج.",
89:"تقيس الطول الموجي لموجات دقيقة من تباعد نهاياتها العظمى في تداخل شقين بنفسك: مرسل تردده المعلن 10.5 GHz يشع عبر حاجز معدني فيه شقان فاصلُهما المعلن d على الحاجز، وثلاثة حواجز بفواصل مختلفة تختار بينها من قائمة العينات، فتتداخل الموجتان خلف الحاجز وتقف النهايات العظمى حيث فرق المسار عدد صحيح من الأطوال الموجية. تزحلق مستقبِلًا موصلًا بمقياس تناظري بيدك على مسار موازٍ للحاجز على بعد معلن D يساوي 60 cm، وتراقب إبرة المقياس تصعد وتهبط مع شدة التداخل، فتصطاد كل نهاية عظمى ببلوغ الإبرة قمتها وتقرأ موضعها y على مسطرة المسار وتسجله، لخمس نهايات عظمى على الأقل بينها المركزية وبمدى أربع رتب. ترسم y ضد رتبتها m فيخرج خط ميله تباعد الهدب Δy، وتستخرج الطول الموجي من الميل في d على D وتقارنه بالمقبول. وموضع يُسجل والإبرة عند نهاية صغرى قريبة من الصفر يُستبعد لأنه نهاية صغرى اختلطت بعظمى وتسميه البوابة، وموضع يبعد عن القمة الحقيقية بأكثر من التسامح المعلن 0.3 cm يُستبعد ويُسمى انحرافه، وبإطفاء المرسل لا إشارة فلا تسجيل ممكن.",
90:"تقيس الكثافة الطولية لوتر من موجاته الموقوفة بطريقة ميلدي بنفسك: وتر أفقي من هزاز كهربائي تردده المعلن 50 Hz يمر فوق بكرة تسحبها بيدك على المنصة إلى كتلة معلقة تختارها من طقم كتل معلّم، فوزنها يضبط الشد T، وثلاثة أوتار تختار بينها من قائمة العينات. عند الشدود الرنانة يستقر الوتر في حلقات متساوية على طوله المهتز L الذي تقرؤه على مسطرة المنصة، وكل حلقة نصف طول موجي فسرعة الموجة v تساوي f في 2L على n، وتربط v تربيع بالشد والكثافة: v تربيع تساوي T على μ. تعلق كتلة وتشغل الهزاز وتسحب البكرة حتى يقفل النمط في حلقات كبيرة ثابتة حادة، وتعد الحلقات بعينك وتقرأ الطول وتسجل، لخمس قراءات على الأقل عند خمس كتل مختلفة، وترسم v تربيع ضد T فيخرج خط مستقيم يمر بالأصل ميله مقلوب الكثافة، وتستخرج μ من مقلوب الميل وتقارنها بالمقبول. وقراءة يُسجل نمطها خارج الرنين تستبعدها البوابة وتسميها نمطًا غير ثابت، وقراءة يختلف عدد حلقاتها المدون عن عدد النمط الفعلي تستبعدها وتسميها خطأ في العد، وبإطفاء الهزاز لا نمط فلا تسجيل ممكن."
};
CATALOG.forEach(e=>{
  const c=CONV_MARKER[e.n];
  if(c&&e.type==="choice"){
    e.type="marker";e.scene="generic";e.unit=c.unit;e.min=c.min;e.max=c.max;e.b=c.b;e.cue=c.cue;
    if(c.cueEn)CUE_EN[e.n]=c.cueEn;
  }
});
if(typeof TYPE_NAME!=="undefined"){TYPE_NAME.marker="قياس بسحب علامة — ٣ جولات";}
if(typeof TYPE_EN!=="undefined"){TYPE_EN.marker="Drag-the-marker measurement — 3 rounds";}

/* ================= CONVERTED LABS: REAL MODELS + «ليه؟» FOR EVERY ROUND =====
   The 24 converted labs used to reveal a truth and a score with NO physical
   explanation, and #56's anchor (b = .06) made its "truth" a 6% residual
   field inside a superconductor in the Meissner state — flatly contradicting
   its own theory (B_inside = 0). Two root fixes:
   • CONV_LAB_MODELS gives #56 a real per-round model (below): every round
     sits in the Meissner state with the regime NAMED in the task and the
     givens (material, Tc, the actual temperature below Tc), and the
     estimation target varies across rounds in physically consistent ways —
     the field inside as % of the field outside, or the resistance as % of
     its normal value — whose truths are the sharp limits the theory teaches
     (0 and 0). Never a nonzero residual field in the Meissner state.
   • CONV_WHY gives every other converted lab a why(guess, truth) computed
     from its round's own numbers — the governing law worked on the cue's
     givens, the round's truth, and where the guess went wrong — exactly
     like the native models' whys, in Arabic and English. */
const CONV_LAB_MODELS={
56(){const M=pk([["نيوبيوم","Niobium",9.2,4.2,"هيليوم سائل","liquid helium"],["رصاص","Lead",7.2,4.2,"هيليوم سائل","liquid helium"],["YBCO (خزف فائق التوصيل)","YBCO (a ceramic superconductor)",92,77,"نيتروجين سائل","liquid nitrogen"]]);
  const B=pk([0.2,0.5,0.8,1]),Rn=pk([2,4,5,10]);
  if(Math.random()<.5){
    return {task:T(`قطعة من ${M[0]} اتبرّدت في ${M[4]} لحد ${M[3]} كلفن — يعني تحت حرارتها الحرجة Tc — وهي جوه مجال مغناطيسي خارجي شدته ${NV(B,1)} تسلا. قدّر: المجال المغناطيسي جوه القطعة هيبقى كام في المية من المجال اللي بره؟`,`A piece of ${M[1]} was cooled in ${M[5]} down to ${M[3]} K — that is, below its critical temperature Tc — while inside an external magnetic field of ${NV(B,1)} tesla. Predict: the magnetic field inside the piece will be what percentage of the field outside?`),
     givens:[["المادة","Material",[M[0],M[1]]],["درجة الحرارة الحرجة Tc","Critical temperature Tc",M[2]+" K"],["حرارة القطعة دلوقتي","The piece's temperature now",[M[3]+" K — أقل من Tc",M[3]+" K — below Tc"]],["المجال المغناطيسي الخارجي","The external magnetic field",NV(B,1)+" T"]],
     trueVal:0,
     why(g){return T(`الحرارة ${M[3]} K أقل من Tc = ${M[2]} K، فالقطعة في حالة الموصلية الفائقة، وتأثير مايسنر بيطرد المجال من داخلها طردًا كاملًا: تيارات سطحية بتولّد مجالًا معاكسًا يلغي المجال الداخلي بالظبط، فالمجال جوه = <b>٠٪</b> من المجال اللي بره — مهما كانت شدته (${NV(B,1)} تسلا هنا). مش «أقل شوية»: صفر تمامًا، وهو ده اللي بيشيل المغناطيس الطافي. تقديرك كان ${NV(g)}٪.`,`The temperature ${M[3]} K is below Tc = ${M[2]} K, so the piece is in the superconducting state, and the Meissner effect expels the field from its interior completely: surface currents generate an opposing field that cancels the internal field exactly, so the field inside = <b>0%</b> of the field outside — whatever its strength (${NV(B,1)} T here). Not "a bit less": exactly zero, and that is what carries the floating magnet. Your estimate was ${NV(g)}%.`);}};
  }
  return {task:T(`سلك من ${M[0]} اتبرّد في ${M[4]} لحد ${M[3]} كلفن — تحت حرارته الحرجة Tc — وبيمرّ فيه تيار مستمر. قدّر: مقاومته الكهربائية دلوقتي كام في المية من مقاومته العادية (قيمتها فوق Tc على طول)؟`,`A wire of ${M[1]} was cooled in ${M[5]} down to ${M[3]} K — below its critical temperature Tc — and carries a steady current. Predict: its electrical resistance now is what percentage of its normal resistance (its value just above Tc)?`),
   givens:[["المادة","Material",[M[0],M[1]]],["درجة الحرارة الحرجة Tc","Critical temperature Tc",M[2]+" K"],["حرارة السلك دلوقتي","The wire's temperature now",[M[3]+" K — أقل من Tc",M[3]+" K — below Tc"]],["مقاومته العادية فوق Tc","Its normal resistance above Tc",Rn+" Ω"]],
   trueVal:0,
   why(g){return T(`الحرارة ${M[3]} K أقل من Tc = ${M[2]} K: تحت الحرارة الحرجة بتنهار المقاومة فجأة إلى <b>الصفر تمامًا</b> — أزواج كوبر بتتحرك من غير أي تشتّت، فالمقاومة = ٠٪ من قيمتها العادية (${Rn} Ω)، والتيار بيتلف في السلك لسنوات من غير مصدر. تقديرك كان ${NV(g)}٪.`,`The temperature ${M[3]} K is below Tc = ${M[2]} K: below the critical temperature the resistance collapses suddenly to <b>exactly zero</b> — Cooper pairs move with no scattering at all, so the resistance = 0% of its normal value (${Rn} Ω), and the current circulates in the wire for years with no source. Your estimate was ${NV(g)}%.`);}};
}
};
function convDir(g,tv){
  const d=Math.abs(g-tv),tol=Math.max(Math.abs(tv)*.15,.02);
  if(d<=tol)return T("تقديرك قريب جدًا من الحقيقة — فهمك للقانون ده مظبوط.","Your estimate was very close to the truth — your grasp of this law is sound.");
  return g>tv?T("تقديرك أكبر من حقيقة الجولة دي — راجع مقدار القانون نفسه قبل الحماس.","Your estimate was higher than this round's truth — check the law's own size before enthusiasm."):T("تقديرك أصغر من حقيقة الجولة دي — القانون هنا بيدي أكتر مما التقدير الحذر بيقول.","Your estimate was lower than this round's truth — the law here gives more than a cautious estimate suggests.");
}
const CONV_WHY={
3(g,tv){return T(`من Q = mcΔT: نفس الطاقة Q ونفس الكتلة m للمادتين، فالارتفاع في الحرارة ΔT بيتناسب عكسيًا مع الحرارة النوعية c. المية ارتفعت ١٠° بس لأن c بتاعتها ضخمة، والحديد c بتاعته ≈ ١/٩ من المية، فبيرتفع ≈ ٩ أضعاف الارتفاع ده — حوالين ٩٠°. الحقيقة في الجولة دي ${NV(tv,1)}° وتقديرك ${NV(g,1)}°.`,`From Q = mcΔT: the same energy Q and the same mass m for both materials, so the temperature rise ΔT is inversely proportional to the specific heat c. The water rose by only 10° because its c is huge, and iron's c is ≈ 1/9 of water's, so it rises ≈ 9 times as much — around 90°. This round's truth is ${NV(tv,1)}° and your prediction was ${NV(g,1)}°.`)+" "+convDir(g,tv);},
7(g,tv){return T(`التوتر السطحي بيشدّ سطح المية زي غشاء مرن، فالقطرات بتتكوّم في قبّة فوق العملة بدل ما تفيض على طول — وعملة كبيرة بتستحمل حوالين ٣٥ قطرة قبل الفيضان. الحقيقة في الجولة دي ${NV(tv,1)} قطرة وتقديرك ${NV(g,1)}.`,`Surface tension pulls the water's surface like an elastic membrane, so the drops mound into a dome above the coin instead of overflowing at once — a large coin holds around 35 drops before the overflow. This round's truth is ${NV(tv,1)} drops and your prediction was ${NV(g,1)}.`)+" "+convDir(g,tv);},
10(g,tv){return T(`قانون بويل: عند ثبات الحرارة حاصل الضرب PV ثابت. الحجم بقى النص بالظبط، فالضغط لازم يتضاعف بالظبط: من ١ جو إلى ٢ جو. الحقيقة في الجولة دي ${NV(tv)} جو وتقديرك ${NV(g,1)} جو.`,`Boyle's law: at constant temperature the product PV is constant. The volume became exactly half, so the pressure must exactly double: from 1 atm to 2 atm. This round's truth is ${NV(tv)} atm and your prediction was ${NV(g,1)} atm.`)+" "+convDir(g,tv);},
13(g,tv){return T(`التيار بيولّد مجالًا مغناطيسيًا دائريًا حوالين السلك (تجربة أورستد)، والإبرة بتلفّ لحد ما تتوازى مع محصّلة مجال الأرض ومجال السلك معًا. مع تيار قوي وسلك قريب، مجال السلك بيبقى قريب من مجال الأرض في القوة، فالانحراف بيبقى كبير — حوالين ٤٥°. الحقيقة في الجولة دي ${NV(tv,1)}° وتقديرك ${NV(g,1)}°.`,`The current generates a circular magnetic field around the wire (Oersted's experiment), and the needle turns until it aligns with the resultant of the Earth's field and the wire's field together. With a strong current and a close wire, the wire's field rivals the Earth's in strength, so the deflection is large — around 45°. This round's truth is ${NV(tv,1)}° and your prediction was ${NV(g,1)}°.`)+" "+convDir(g,tv);},
14(g,tv){return T(`قوة المغناطيس الكهربائي بتتناسب مع حاصل ضرب عدد اللفات في التيار. التيار ثابت واللفات اتضاعفت من ١٠٠ إلى ٢٠٠، فالقوة تتضاعف: اللي كان بيشيل ٦ مشابك بقى يشيل ≈ ١٢ مشبكًا. الحقيقة في الجولة دي ${NV(tv,1)} مشبك وتقديرك ${NV(g,1)}.`,`An electromagnet's strength is proportional to the product of its turns and its current. The current is fixed and the turns doubled from 100 to 200, so the force doubles: what lifted 6 clips now lifts ≈ 12 clips. This round's truth is ${NV(tv,1)} clips and your prediction was ${NV(g,1)}.`)+" "+convDir(g,tv);},
15(g,tv){return T(`بقانون فاراداي: التيار المستحثّ بيتناسب مع سرعة تغيّر الفيض المغناطيسي في الملف. مغناطيس بيتحرك بسرعة رايح جاي يعني فيضًا بيتغيّر بأقصى سرعة، فالانحراف بيقرب من أقصى التدريج — حوالين ٨٠٪. الحقيقة في الجولة دي ${NV(tv,1)}٪ وتقديرك ${NV(g,1)}٪.`,`By Faraday's law: the induced current is proportional to the rate of change of the magnetic flux through the coil. A magnet moving quickly back and forth means flux changing at its fastest, so the deflection nears the top of the scale — around 80%. This round's truth is ${NV(tv,1)}% and your prediction was ${NV(g,1)}%.`)+" "+convDir(g,tv);},
17(g,tv){return T(`قانون كيرشوف للعقدة: التيار الداخل للعقدة = التيار الخارج منها بالظبط (حفظ الشحنة). الداخل ٥ أمبير، والفرع الأول خد ٢، فالفرع التاني = ٥ − ٢ = ٣ أمبير. الحقيقة في الجولة دي ${NV(tv,1)} أمبير وتقديرك ${NV(g,1)} أمبير.`,`Kirchhoff's junction rule: the current entering a junction equals exactly the current leaving it (conservation of charge). In came 5 A, the first branch took 2, so the second branch = 5 − 2 = 3 A. This round's truth is ${NV(tv,1)} A and your prediction was ${NV(g,1)} A.`)+" "+convDir(g,tv);},
19(g,tv){return T(`الطاقة المستهلكة = القدرة × الزمن: السخّان ٢٠٠٠ واط اشتغل ساعة كاملة، فالطاقة = ٢٠٠٠ × ١ = ٢٠٠٠ واط·ساعة (٢ وحدة كهربا). الحقيقة في الجولة دي ${NV(tv)} واط·ساعة وتقديرك ${NV(g)}.`,`Energy used = power × time: the 2000-watt heater ran for one full hour, so the energy = 2000 × 1 = 2000 watt-hours (2 electricity units). This round's truth is ${NV(tv)} Wh and your prediction was ${NV(g)}.`)+" "+convDir(g,tv);},
20(g,tv){const dir=g>=0?T("تقديرك فضل على الجهة الموجبة — والعكس التام معناه إن العلامة كان لازم تعبر الصفر للجهة التانية.","Your prediction stayed on the positive side — a complete reversal means the mark had to cross zero to the other side."):Math.abs(g-tv)<=30?T("تقديرك قريب — حطّيت العلامة على جهة العكس وبقوة قريبة من الأصلية.","Your estimate was close — you placed the mark on the reversed side at close to the original strength."):T("الاتجاه صح (العكس) لكن القوة اللي قدّرتها بعيدة عن قوة الدوران الأصلية.","The direction is right (reversed) but the strength you judged is far from the original rotation's strength.");
  return T(`اتجاه القوة على جانبي الملف بيتبع اتجاه التيار (قاعدة فليمنج لليد اليسرى). عكس أقطاب البطارية بيعكس التيار، فبتتعكس القوة على كل جانب، وبيلفّ الملف في الاتجاه المعاكس بنفس القوة تقريبًا — عشان كده الحقيقة على الجهة السالبة من المحور. الحقيقة في الجولة دي ${NV(tv,1)}٪ وتقديرك ${NV(g,1)}٪.`,`The direction of the force on the coil's sides follows the current's direction (Fleming's left-hand rule). Reversing the battery terminals reverses the current, so the force on each side reverses, and the coil spins the opposite way at nearly the same strength — which is why the truth sits on the negative side of the axis. This round's truth is ${NV(tv,1)}% and your prediction was ${NV(g,1)}%.`)+" "+dir;},
23(g,tv){return T(`الاحتكاك بيحوّل طاقة حركة الصندوق لحرارة، ومسافة التوقف = v² ÷ (2μg). على السجادة الخشنة معامل الاحتكاك μ كبير، فالمقام كبير والمسافة قصيرة — عشرات السنتيمترات بس بنفس الدفعة اللي كانت هتمشّيه أمتارًا على التلج. الحقيقة في الجولة دي ${NV(tv,1)} سم وتقديرك ${NV(g,1)} سم.`,`Friction converts the box's kinetic energy into heat, and the stopping distance = v² ÷ (2μg). On the rough carpet the friction coefficient μ is large, so the denominator is large and the distance short — only tens of centimetres with the same push that would send it metres on ice. This round's truth is ${NV(tv,1)} cm and your prediction was ${NV(g,1)} cm.`)+" "+convDir(g,tv);},
26(g,tv){return T(`الممانعة الحثية XL = 2πfL بتتناسب طرديًا مع التردد. التردد اتضاعف للضعف، فالممانعة تتضاعف بنفس النسبة: من ٥٠ أوم إلى ١٠٠ أوم. الحقيقة في الجولة دي ${NV(tv,1)} أوم وتقديرك ${NV(g,1)} أوم.`,`The inductive reactance XL = 2πfL is directly proportional to the frequency. The frequency doubled, so the reactance doubles in the same ratio: from 50 Ω to 100 Ω. This round's truth is ${NV(tv,1)} Ω and your prediction was ${NV(g,1)} Ω.`)+" "+convDir(g,tv);},
28(g,tv){return T(`في المحوّل نسبة جهد الخرج لجهد الدخل = نسبة لفات الثانوي للابتدائي: الخرج = ٢٢٠ × (٥٠٠ ÷ ١٠٠) = ٢٢٠ × ٥ = ١١٠٠ فولت. الحقيقة في الجولة دي ${NV(tv)} فولت وتقديرك ${NV(g)} فولت.`,`In a transformer, the ratio of output to input voltage equals the ratio of secondary to primary turns: the output = 220 × (500 ÷ 100) = 220 × 5 = 1100 volts. This round's truth is ${NV(tv)} V and your prediction was ${NV(g)} V.`)+" "+convDir(g,tv);},
29(g,tv){return T(`الدايود السيليكوني مش بيوصّل توصيلًا ملحوظًا إلا بعد ما الجهد الأمامي يعدّي حاجز الوصلة p-n — جهد العتبة ≈ ٠٫٧ فولت للسيليكون (والجرمانيوم ≈ ٠٫٣). تحت العتبة التيار ضئيل جدًا، وفوقها بيطير. الحقيقة في الجولة دي ${NV(tv)} فولت وتقديرك ${NV(g)} فولت.`,`A silicon diode does not conduct appreciably until the forward voltage crosses the p-n junction barrier — the threshold voltage ≈ 0.7 V for silicon (germanium ≈ 0.3). Below the threshold the current is negligible; above it, it soars. This round's truth is ${NV(tv)} V and your prediction was ${NV(g)} V.`)+" "+convDir(g,tv);},
35(g,tv){return T(`أول هبوط في التيار بيحصل لما طاقة الإلكترونات توصل لأول مستوى إثارة في ذرة الزئبق: ٤٫٩ إلكترون فولت — يعني عند جهد ٤٫٩ فولت. قبلها التصادمات مرنة والتيار بيزيد عادي، وعندها الإلكترون بيسلّم طاقته كلها لذرة وبيبدأ من الصفر تقريبًا. الحقيقة في الجولة دي ${NV(tv)} فولت وتقديرك ${NV(g)} فولت.`,`The first drop in current happens when the electrons' energy reaches the mercury atom's first excitation level: 4.9 electron-volts — that is, at a voltage of 4.9 V. Before it, collisions are elastic and the current rises normally; at it, an electron hands all its energy to an atom and starts again from nearly zero. This round's truth is ${NV(tv)} V and your prediction was ${NV(g)} V.`)+" "+convDir(g,tv);},
37(g,tv){return T(`خط H-alpha هو انتقال الإلكترون في الهيدروجين من المستوى التالت للتاني (سلسلة بالمر). فرق الطاقة بين المستويين = ١٣٫٦ × (١/٤ − ١/٩) ≈ ١٫٨٩ إلكترون فولت، والفوتون اللي طاقته كده طوله الموجي ٦٥٦ نانومتر — في قلب الأحمر المرئي. الحقيقة في الجولة دي ${NV(tv)} نانومتر وتقديرك ${NV(g)} نانومتر.`,`The H-alpha line is the electron transition in hydrogen from the third level to the second (the Balmer series). The energy difference between the levels = 13.6 × (1/4 − 1/9) ≈ 1.89 electron-volts, and a photon of that energy has a wavelength of 656 nm — in the heart of visible red. This round's truth is ${NV(tv)} nm and your prediction was ${NV(g)} nm.`)+" "+convDir(g,tv);},
38(g,tv){return T(`في المنطقة النشطة للترانزستور: تيار المجمّع = β × تيار القاعدة = ١٠٠ × ٠٫٢ مللي أمبير = ٢٠ مللي أمبير — تيار صغير في القاعدة بيتحكم في تيار أكبر منه مية مرة. الحقيقة في الجولة دي ${NV(tv,1)} مللي أمبير وتقديرك ${NV(g,1)} مللي أمبير.`,`In the transistor's active region: collector current = β × base current = 100 × 0.2 mA = 20 mA — a small base current controls a current a hundred times larger. This round's truth is ${NV(tv,1)} mA and your prediction was ${NV(g,1)} mA.`)+" "+convDir(g,tv);},
40(g,tv){return T(`قانون مالوس: الشدة النافذة = I₀ × cos²θ. عند θ = ٤٥°: cos²٤٥° = ٠٫٥ بالظبط، فبينفذ نص الشدة: ٥٠٪ من الأصلية. الحقيقة في الجولة دي ${NV(tv,1)}٪ وتقديرك ${NV(g,1)}٪.`,`Malus's law: the transmitted intensity = I₀ × cos²θ. At θ = 45°: cos²45° = 0.5 exactly, so half the intensity gets through: 50% of the original. This round's truth is ${NV(tv,1)}% and your prediction was ${NV(g,1)}%.`)+" "+convDir(g,tv);},
43(g,tv){return T(`منحنى طاقة الربط لكل نيوكليون بيطلع مع الكتلة لحد ما يوصل لقمته عند الحديد-56: ≈ ٨٫٨ MeV لكل نيوكليون — أعلى قيمة في الجدول كله، فهي أكتر نواة مستقرة في الكون، والاندماج بيقف عندها والانشطار بيقف عندها. الحقيقة في الجولة دي ${NV(tv)} MeV وتقديرك ${NV(g)} MeV.`,`The binding-energy-per-nucleon curve climbs with mass until it peaks at iron-56: ≈ 8.8 MeV per nucleon — the highest value in the whole table, making it the most stable nucleus in the universe; fusion stops there and fission stops there. This round's truth is ${NV(tv)} MeV and your prediction was ${NV(g)} MeV.`)+" "+convDir(g,tv);},
44(g,tv){return T(`أشعة جاما شديدة الاختراق: لوح الرصاص الرفيع بيوهنها جزئيًا بس — سمك النص (اللي بيقطع شدتها للنص) في الرصاص أكبر من سُمك اللوح ده بكتير — فأغلب الإشعاع بيعدّي، حوالين ٧٠٪. الحقيقة في الجولة دي ${NV(tv,1)}٪ وتقديرك ${NV(g,1)}٪.`,`Gamma rays are highly penetrating: a thin lead plate only partly attenuates them — the half-value layer in lead (which cuts their intensity in half) is much thicker than this plate — so most of the radiation passes, around 70%. This round's truth is ${NV(tv,1)}% and your prediction was ${NV(g,1)}%.`)+" "+convDir(g,tv);},
47(g,tv){return T(`قطر بقعة الليزر بعد مسافة L ≈ الانحراف الزاوي × المسافة. انحراف الليزر النموذجي ≈ ١ مللي راديان (٠٫٠٠١)، فبعد ١٠٠ متر: ٠٫٠٠١ × ١٠٠ م = ٠٫١ م = ١٠ سم — الشعاع شبه متوازٍ (تماسك مكاني عالٍ) فبينتشر ببطء شديد جدًا مقارنة بأي مصباح. الحقيقة في الجولة دي ${NV(tv,1)} سم وتقديرك ${NV(g,1)} سم.`,`A laser spot's diameter after a distance L ≈ the angular divergence × the distance. A typical laser's divergence ≈ 1 milliradian (0.001), so after 100 m: 0.001 × 100 m = 0.1 m = 10 cm — the beam is almost parallel (high spatial coherence), so it spreads extremely slowly compared with any lamp. This round's truth is ${NV(tv,1)} cm and your prediction was ${NV(g,1)} cm.`)+" "+convDir(g,tv);},
48(g,tv){return T(`الزاوية الحرجة عند سطح القلب والغلاف: sin θc = n₂ ÷ n₁ = ١٫٤٦ ÷ ١٫٤٨ ≈ ٠٫٩٨٦، فـθc ≈ ٨٠° — قريبة جدًا من ٨٠ لأن معاملَي الانكسار قريبين من بعض، وأي شعاع يضرب السطح بزاوية أكبر منها بينعكس انعكاسًا كليًا وبيفضل محبوسًا في الليف. الحقيقة في الجولة دي ${NV(tv,1)}° وتقديرك ${NV(g,1)}°.`,`The critical angle at the core–cladding boundary: sin θc = n₂ ÷ n₁ = 1.46 ÷ 1.48 ≈ 0.986, so θc ≈ 80° — very close to 80 because the two refractive indices are close to each other, and any ray striking the boundary at a larger angle reflects totally and stays trapped in the fibre. This round's truth is ${NV(tv,1)}° and your prediction was ${NV(g,1)}°.`)+" "+convDir(g,tv);},
58(g,tv){return T(`جسيمات الذهب النانوية (٢٠ نانومتر) عندها رنين بلازمون سطحي بيمتصّ الأخضر بقوة حوالين ٥٢٠ نانومتر. ولأن الأخضر هو اللي بيتمتصّ من الضوء الأبيض، المحلول بيبان بلونه المكمّل: الأحمر الياقوتي. الحقيقة في الجولة دي ${NV(tv)} نانومتر وتقديرك ${NV(g)} نانومتر.`,`Gold nanoparticles (20 nm) have a surface plasmon resonance that absorbs green strongly around 520 nm. And because green is what is absorbed from white light, the solution appears in its complementary colour: ruby red. This round's truth is ${NV(tv)} nm and your prediction was ${NV(g)} nm.`)+" "+convDir(g,tv);},
60(g,tv){return T(`لزوج متشابك تشابكًا أقصى، الترابط بين نتيجتَي القياس = cos² للزاوية بين اتجاهَي القياس. هنا الاتجاهان متطابقان (الزاوية صفر): cos²0° = ١ — النتيجتان بتتفقان في كل مرة تقريبًا (عمليًا أقل من ١٠٠٪ بحاجة بسيطة بسبب عيوب الأجهزة). الحقيقة في الجولة دي ${NV(tv,1)}٪ وتقديرك ${NV(g,1)}٪.`,`For a maximally entangled pair, the correlation between the two measurement results = cos² of the angle between the two measurement directions. Here the directions are identical (the angle is zero): cos²0° = 1 — the results agree essentially every time (in practice a little under 100% because of apparatus imperfections). This round's truth is ${NV(tv,1)}% and your prediction was ${NV(g,1)}%.`)+" "+convDir(g,tv);}
};

/* ---- fringe & decay: the follow-up question leaves the lab (it lives in the Test now).
        The lab score is the position prediction alone. ---- */
fringeFinish=function(exp,posSc,baseEx,kind){completeExp(exp,posSc,baseEx);};
decayFinish=function(exp,posSc,baseEx,carbon,remainPct){completeExp(exp,posSc,baseEx);};

/* ---- scene corrections: #49 is Earth's field (not two charges), #57 is an STM scan ---- */
const _drawSceneOrig=drawScene;
drawScene=function(exp,ctx,w,h,anim,guessPct,truePct,reveal){
  if(exp.n===49){
    ctx.clearRect(0,0,w,h);
    // Earth + field lines slanting at the dip angle + a free dip needle
    ctx.fillStyle="#7fb069";ctx.beginPath();ctx.arc(90,300,120,0,7);ctx.fill();
    ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("الأرض","Earth"),90,246);
    const dip=(reveal?anim:0.25)*truePct*Math.PI/2; // needle settles at the true dip when revealed
    ctx.strokeStyle="rgba(125,147,158,.55)";ctx.lineWidth=1.5;
    for(let i=-2;i<=2;i++){const y0=86+i*26;ctx.beginPath();ctx.moveTo(190,y0);ctx.lineTo(600,y0+Math.tan(truePct*Math.PI/2)*410*.35);ctx.stroke();}
    const px=360,py=110,L=95,a=reveal?dip:0.12;
    ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px-120,py);ctx.lineTo(px+120,py);ctx.stroke();
    ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("الأفقي","Horizontal"),px+124,py+4);
    ctx.strokeStyle=C_RED;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(px-Math.cos(a)*L,py-Math.sin(a)*L);ctx.lineTo(px+Math.cos(a)*L,py+Math.sin(a)*L);ctx.stroke();
    ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(px+Math.cos(a)*L,py+Math.sin(a)*L,6,0,7);ctx.fill();
    ctx.fillStyle=C_INK;ctx.beginPath();ctx.arc(px,py,5,0,7);ctx.fill();
    ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,T("إبرة ميل حرة في مصر — الطرف الشمالي (الأحمر) بيميل لتحت مع مجال الأرض","A free dip needle in Egypt — the north end (red) dips down with the Earth's field"),w-16,24,"right",17,w);
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);
    return;
  }
  if(exp.n===57){
    ctx.clearRect(0,0,w,h);
    const sy=196,x0=70,x1=570,cx=(x0+x1)/2;
    ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x0,sy);ctx.lineTo(cx-16,sy);
    ctx.arc(cx,sy,16,Math.PI,0);ctx.lineTo(x1,sy);ctx.stroke();
    ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(cx,sy-2,7,0,7);ctx.fill();
    ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("ذرة واحدة","A single atom"),cx,sy+22);
    // scan profile (top): flat, with a bump over the atom — bump height grows in on reveal
    const py=86,bh=reveal?anim*truePct*44:0;
    ctx.strokeStyle=C_TEAL;ctx.lineWidth=2.5;ctx.beginPath();
    for(let x=x0;x<=x1;x+=6){const d=Math.exp(-Math.pow((x-cx)/22,2));const y=py-d*bh;x===x0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
    ctx.stroke();
    const tipX=reveal?x0+anim*(x1-x0):x0+40;
    ctx.fillStyle="#46525a";ctx.beginPath();ctx.moveTo(tipX-9,py-58);ctx.lineTo(tipX+9,py-58);ctx.lineTo(tipX,py-Math.exp(-Math.pow((tipX-cx)/22,2))*bh-8);ctx.fill();
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,T("خط مسح STM فوق سطح مستوٍ عليه ذرة واحدة — البروز في خط المسح هو ارتفاع الذرة","An STM scan line over a flat surface with one atom — the bump in the scan line is the atom's height"),w-16,24,"right",17,w);
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);
    return;
  }
  return _drawSceneOrig(exp,ctx,w,h,anim,guessPct,truePct,reveal);
};
