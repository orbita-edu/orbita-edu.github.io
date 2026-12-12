
"use strict";
/* ================= CENTRAL CURRENT-USER (single source of truth) =================
   The greeting and every future account feature read the name from HERE only.
   When the online/email-login phase arrives, the login flow will set
   CURRENT_USER.name / nameEn from the signed-in account — no screen edits needed. */
const CURRENT_USER={name:"محمد",nameEn:"Mohamed"};
function setGreeting(){const el=document.getElementById("homeGreet");if(!el)return;const hr=new Date().getHours();const g=hr<12?["صباح الخير","Good morning"]:hr<17?["نهارك سعيد","Good afternoon"]:["مساء الخير","Good evening"];let nm="";try{const a=(typeof curAccount==="function")?curAccount():null;if(a&&!a.guest)nm=(LANG==="en"?(a.nameEn||a.name):a.name)||"";}catch(e){}if(!nm&&typeof CURRENT_USER!=="undefined")nm=LANG==="en"?CURRENT_USER.nameEn:CURRENT_USER.name;nm=(nm||"").trim().split(/\s+/)[0]||"";el.textContent=(LANG==="en"?g[1]:g[0])+(nm?((LANG==="en"?", ":"، ")+nm):"");}
const _applyLangFull=applyLang;
applyLang=function(l){_applyLangFull(l);setGreeting();};
setGreeting();
/* ================= UNIT NAMES IN ENGLISH (display layer) ================= */
const UNIT_EN={"سم":"cm","كجم":"kg","لتر":"L","°م":"°C","ثانية":"s","مم":"mm","٪ من ارتفاعه":"% of its height","٪ من العمق":"% of the depth","٪ من جهد البطارية":"% of the battery voltage","٪ من المسافة":"% of the distance","٪ من وزنه":"% of its weight","هرتز":"Hz","كيلوهرتز":"kHz","درجة":"degrees","٪":"%","بيكومتر":"pm","أنجستروم":"Å","متر":"m","كيلو أوم":"kΩ","٪ من التدريج":"% of full scale","نانومتر":"nm","٪ عبر البقعة":"% across the spot","٪ عبر الشاشة":"% across the screen","درجة (2θ)":"° (2θ)","سنة":"years","٪ من وزنه الأصلي":"% of its original weight"};
const _fmtValFull=fmtVal;
fmtVal=function(v,unit){return _fmtValFull(v,LANG==="en"?(UNIT_EN[unit]||unit):unit);};
/* ================= ENGLISH LAB CONTENT: conversions, prompts, cues ================= */
const UNITS_NAME_EN={"الطول":"Length","الكتلة":"Mass","الحجم":"Volume","درجة الحرارة":"Temperature","الزمن":"Time"};
const UNITS_PROMPT_EN={
"الطول":"A pencil on a desk — and the scene is completely clean: no measuring tool, no size reference, nothing beside it to compare with. Estimate its length with your eye and your visual memory alone. There is no pre-placed marker: drag on the drawing itself or on the empty estimation strip below — the first touch starts from zero, and dragging moves your mark by exactly your drag distance — until you reach the tip you expect; after you confirm, we will measure it with the ruler in front of you.",
"الكتلة":"A watermelon on a kitchen table — no scale in sight. The blue dashed outline is the size of your guess: enlarge or shrink it with the slider until it matches your sense of its mass, and guess how many kilograms it is.",
"الحجم":"A glass jug of maximum capacity 3 litres containing an unknown amount of water — there are no graduations on the glass. The dashed line is the level of your guess. Guess the volume of the water in litres.",
"درجة الحرارة":"A cup of freshly made tea with steam rising from it — no thermometer in sight. Guess the temperature of the tea in degrees Celsius from the density of the steam and the look of the scene.",
"الزمن":"A ball at the top of a long ramp will roll down to the flag at the bottom — no clock or counter in sight. Guess how many seconds the journey will take, and after you confirm we will run it in real time."};
const CUE_EN={
5:"The rod has been heated strongly — look at the glow of its heat and its original length, and guess how far it will stretch.",
6:"The cube will be placed in a water tank — look at its size and the sheen of its surface (metal? wood?) and guess how much of its height will sink.",
8:"The sphere has been released into a tube of viscous oil — watch the speed of the first moments of its descent and guess where it will have reached after 4 seconds.",
9:"The tank is full of water and has a hole near the bottom — look at the depth of the hole below the water surface and guess how far the jet will reach.",
16:"The capacitor is charging from a battery through a resistor. After a time exactly equal to the time constant RC, what percentage of the battery voltage will its voltage have reached? Think about the shape of the expected charging curve.",
18:"A large positive charge and a smaller positive charge on the same line. Where will the zero-field point between them be? Think: the point sits closer to the weaker charge, because it needs more closeness to match the stronger one.",
21:"Look at the length of the string — this is a long pendulum, close to a metre. Guess the period of one complete oscillation (there and back) in seconds.",
22:"The ball will be released from the roof of a building — count its storeys with your eye (a storey is about 3 metres) and guess how many seconds it will take to reach the ground. Each round has a building of a different height.",
24:"A wooden block will be placed on the water's surface and left to float freely. How much of its height will sink below the surface until the displaced water's weight exactly equals its own?",
25:"A thick guitar string, of full length and medium tension — thick strings have lower frequencies. Guess the frequency of its fundamental note.",
27:"A series RLC circuit, and this axis is the frequency of the source. The current will reach its peak at one particular frequency — drag the marker to where you expect the peak.",
31:"A soap bubble lit by white light — one colour will stand out more strongly than the rest depending on the thickness of the film. Drag the marker to its expected wavelength on the colour strip.",
32:"An oil slick on water: the colours grade across the spot as the thickness changes. Where will the second-order colour appear across the spot?",
34:"A fast electron beam entered a uniform magnetic field and curved into an arc. Look at the apparent speed of the beam and the strength of the magnet, and guess the radius of the curvature.",
36:"Most alpha particles will pass straight through because the atom is mostly empty space. But what percentage will strike the tiny nucleus and deflect by more than 90 degrees? The percentage is smaller than you imagine.",
39:"An LDR in darkness has an enormous resistance, and in strong light it collapses to fractions of a kilohm. The lighting here is medium (inside a lit room) — guess its resistance in kiloohms.",
45:"Two narrow, close slits and monochromatic light: the bright fringes are distributed across the screen around one brightest central fringe. Where will the second fringe be?",
46:"A diffraction grating has decomposed white light into its spectrum: one clear coloured line will appear at a specific wavelength — guess its position on the wavelength scale.",
49:"A magnetic needle free to move vertically, in Egypt (a middle northern latitude). Will it tilt from the horizontal upwards or downwards, and by roughly how many degrees? In the northern hemisphere the north end tilts downward.",
50:"A very small current (microamperes) has entered a highly sensitive galvanometer whose full scale is 50 microamperes. The current is about 30 microamperes — at what percentage of the scale will the pointer stand?",
51:"A crystal has been exposed to X-rays: at what 2θ angle will the first sharp diffraction peak (the first Bragg peak) appear?",
53:"Individual photons accumulate point by point on the screen: after thousands of photons, where will the highest peak of the final pattern form?",
54:"An electron beam on a thin crystal: diffraction rings form around the centre. What is the radius of the first ring?",
55:"A photon collided with a nearly free electron and scattered at an angle of 90°. The Compton shift at 90° is a famous constant value — guess it in picometres (smaller than you imagine).",
57:"An STM scan line passed over a single atom sitting on a flat surface. Roughly how many angstroms high is the bump that will appear in the line? (The typical diameter of an atom is 1–3 angstroms).",
59:"A high-energy proton is moving in a strong magnetic field inside an accelerator. The higher the energy, the straighter the path (the larger the radius). Look at the apparent strength of the magnet and the speed of the proton, and guess the radius."};
const FRINGE_FU_EN={
thin:{q:"A soap film has become extremely thin (its thickness approaching zero) just before bursting — what colour does it appear?",opts:["Bright red","Almost black","Bright blue"],ex:"At a thickness approaching zero, the reflection from the front surface flips the phase while the back one does not, so destructive interference occurs for almost all colours and the film appears black before it bursts."},
oil:{q:"The colours of an oil slick change from point to point on the same slick. What is the direct reason?",opts:["The thickness of the film differs from point to point","The colour of the oil itself is graded","The light weakens at the edges"],ex:"Each thickness strengthens a particular colour by constructive interference and extinguishes others, so the variation of thickness across the slick draws a map of colours."},
double:{q:"We doubled the separation between the slits and kept everything else fixed. The fringe width (the distance between two consecutive bright fringes) will become…",opts:["Larger","Smaller","The same as before"],ex:"Fringe width is inversely proportional to the separation between the slits: slits farther apart mean narrower fringes, closer to each other."},
grating:{q:"We used a grating with more lines per centimetre. The spectral lines will become…",opts:["Wider and dimmer","Sharper and brighter","They will not change"],ex:"More lines mean sharper interference, and the energy concentrates in narrower, brighter peaks — the secret of the grating's power to separate close wavelengths."},
xrd:{q:"We used X-rays of a longer wavelength on the same crystal. The first diffraction peak will move to…",opts:["A smaller angle","A larger angle","It will stay in place"],ex:"Bragg's law: sinθ = λ/(2d) — a larger λ means a larger θ for the same crystal planes."},
photon:{q:"We closed one of the two slits and let the photons pass through a single slit only. The accumulated pattern on the screen will be…",opts:["Exactly the same interference pattern","The broad single-slit distribution, with no interference fringes","A small point in the centre"],ex:"Without two alternative paths there is no self-interference — what remains is single-slit diffraction: a broad spot that fades at the sides."},
electron:{q:"We accelerated the electrons more (greater momentum) onto the same crystal. How will the diffraction rings change?",opts:["They move away from the centre (wider)","They move closer to the centre (narrower)","They stay the same"],ex:"From de Broglie, λ = h/p: a greater momentum means a shorter wavelength and smaller diffraction angles, so the rings shrink towards the centre."}};
/* ================= PLATFORM REGISTRY: the extensible architecture =================
   The 100 experiments are data, not hard-coded screens. To add an experiment later:
   push one catalog entry (same shape as E(...)) + one THEORY entry, then call
   LAB_PLATFORM.registerExperiment(entry) — lists, search and ranks pick it up.
   To open a dedicated lab/platform for an instructor (a professor's own subject space):
   LAB_PLATFORM.registerLab("اسم المعمل", {owner:"...", level:...}) and register its
   experiments with lab set to that name — the app shell never needs rebuilding. */
const LAB_PLATFORM={
  version:1,labs:{},
  indexLab(exp){const L=this.labs[exp.lab]||(this.labs[exp.lab]={experiments:[],levels:new Set()});if(!L.experiments.includes(exp.n))L.experiments.push(exp.n);L.levels.add(exp.lvl);},
  registerLab(name,meta){this.labs[name]=Object.assign(this.labs[name]||{experiments:[],levels:new Set()},meta||{});return this.labs[name];},
  registerExperiment(exp){CATALOG.push(exp);this.indexLab(exp);if(typeof renderExps==="function")renderExps(document.getElementById("expSearch")?document.getElementById("expSearch").value.trim():"",true);if(typeof renderHome==="function")renderHome();return exp;}
};
CATALOG.forEach(e=>LAB_PLATFORM.indexLab(e));
window.LAB_PLATFORM=LAB_PLATFORM;
/* ---- settings: account & invite sections (i18n keys) ---- */
Object.assign(I18N,{
"set_acc_h":["الحساب","Account"],
"set_acc_d":["بيانات حسابك في أوربيتا: تقدمك ورتبتك ونتائجك محفوظة في حسابك.","Your Orbita account details: your progress, tier and results are kept under your account."],
"set_acc_email":["البريد الإلكتروني","Email"],
"set_acc_email_ph":["بريدك الإلكتروني المسجّل","Your registered email"],
"set_acc_phone":["رقم التليفون المرتبط","Linked phone number"],
"set_acc_phone_ph":["رقم تليفونك المرتبط بحسابك","Your phone number linked to your account"],
"set_owner_badge":["حساب المالك","Owner account"],
"set_inv_h":["ادعُ صديقًا واكسب جواهر","Invite a friend and earn gems"],
"set_inv_d":["كل مستخدم يقدر يدعو لحد <b>5 أصدقاء</b>. كل صديق يسجّل حسابه فعلًا يضيف لك <b>100 جيم</b>. والجواهر هي عملة المنصة الداخلية، تشتري بها من المتجر حزمًا ومزايا لحسابك.","Every user can invite up to <b>5 friends</b>. Every friend who actually registers adds <b>100 gems</b> to your balance. Gems are the platform's internal currency, used in the store for bundles and account extras."],
"set_inv_used":["دعوات مستخدمة: 0 من 5","Invites used: 0 of 5"],
"set_inv_gems":["رصيد الجيمز:","Gem balance:"],
"set_inv_soon":["كل صديق يسجّل حسابه من دعوتك ويبدأ رحلته في المختبر يضيف 100 جيم إلى رصيدك.","Every friend who registers from your invite and starts their lab journey adds 100 gems to your balance."]});
if(LANG==="en")applyLang("en");
