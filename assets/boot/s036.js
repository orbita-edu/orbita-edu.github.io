
"use strict";
/* ================= PASSWORD VISIBILITY — eye toggle inside EVERY password field =================
   Wraps each password input (sign-in, registration + confirm, owner setup, recovery)
   in a positioned container and adds one small eye button inside the field itself.
   One tap flips type password<->text and swaps the eye / slashed-eye icon; the
   button lives at the inline-end edge, so it works identically in RTL and LTR and
   never disturbs the mobile layout. */
(function(){
  var EYE='<svg class="ic-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYEOFF='<svg class="ic-eyeoff" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 8 10 8a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/></svg>';
  document.querySelectorAll('input[type="password"]').forEach(function(inp){
    if(inp.closest(".pwwrap"))return;
    var wrap=document.createElement("div");wrap.className="pwwrap";
    inp.parentNode.insertBefore(wrap,inp);wrap.appendChild(inp);
    var b=document.createElement("button");
    b.type="button";b.className="pwtoggle";b.setAttribute("aria-pressed","false");
    b.innerHTML=EYE+EYEOFF;
    /* ONE label setter for every toggle: aria-label AND title, always in the
       ACTIVE language (through T), always matching the field's current state
       (shown -> "Hide password", hidden -> "Show password"). */
    var setLbl=function(){
      var s=inp.type==="text"?T("إخفاء كلمة السر","Hide password"):T("إظهار كلمة السر","Show password");
      b.setAttribute("aria-label",s);b.setAttribute("title",s);
    };
    b._pwSetLbl=setLbl;setLbl();
    b.addEventListener("click",function(){
      var show=inp.type==="password";
      inp.type=show?"text":"password";
      wrap.classList.toggle("on",show);
      b.setAttribute("aria-pressed",show?"true":"false");
      setLbl();
      try{inp.focus({preventScroll:true});}catch(e){inp.focus();}
    });
    wrap.appendChild(b);
  });
  /* A language switch re-renders the page's static strings through applyLang;
     hook the toggles into that same pass so their labels follow the language
     too — in both directions, on every form that has an eye button. */
  window.refreshPwToggleLabels=function(){
    document.querySelectorAll(".pwtoggle").forEach(function(b){if(b._pwSetLbl)b._pwSetLbl();});
  };
  if(typeof applyLang==="function"){
    var _alPwT=applyLang;
    applyLang=function(l){_alPwT(l);window.refreshPwToggleLabels();};
  }
})();

/* ================= THEORY UPGRADE — worked examples for the thinnest theories =================
   The seven weakest theories (shortest definition/derivation/link in BOTH languages)
   each gain a fully worked, step-by-step numerical example (the "ex" section that
   theoryBlock renders between the symbols and the experiment link), written to end
   with the exact judgment the learner must make inside that experiment's lab. */
Object.assign(THEORY,{}); /* no-op guard: THEORY entries are patched field-by-field below */
THEORY[3].ex="مثال محلول خطوة بخطوة: سخّان غمر قدرته 1000 واط يعمل 21 ثانية مرة في 0.5 كجم ماء ومرة في 0.5 كجم حديد. الطاقة المعطاة للاثنين واحدة: Q = القدرة × الزمن = 1000 × 21 = 21000 جول. للماء: ΔT = Q ÷ (m × c) = 21000 ÷ (0.5 × 4186) ≈ 10 درجات فقط. للحديد: ΔT = 21000 ÷ (0.5 × 450) ≈ 93 درجة. لاحظ أن نسبة الارتفاعين (نحو 9.3) تساوي بالضبط نسبة الحرارة النوعية للماء إلى الحديد (4186 ÷ 450) — ففي المعمل قارن النِّسب دائمًا قبل الأرقام المطلقة، وستجد أن المادة الأصغر c هي دائمًا الأعلى حرارة بفارق كبير.";
THEORY[17].ex="مثال محلول خطوة بخطوة: بطارية 12 فولت تغذّي مقاومتين 2 Ω و4 Ω على التوالي. التيار واحد في كل الحلقة: I = 12 ÷ (2 + 4) = 2 أمبير. هبوط الجهد على المقاومة الأولى = I × R = 2 × 2 = 4 فولت، وعلى الثانية = 2 × 4 = 8 فولت، والمجموع 4 + 8 = 12 فولت = جهد البطارية بالضبط — هذا هو قانون الحلقة يعمل أمامك. والآن قانون العقدة: لو وصل تيار 2.0 أمبير إلى عقدة وتفرّع إلى فرعين يحملان 1.2 و0.8 أمبير، فالمجموع الخارج يساوي الداخل تمامًا؛ الشحنة لا تُخلق ولا تتراكم عند أي نقطة. في المعمل، أي توزيع تتوقعه يجب أن يحقق القانونين معًا قبل أي شيء آخر.";
THEORY[19].ex="مثال محلول خطوة بخطوة: أيهما يكلّف أكثر في فاتورة الكهرباء — سخّان 2000 واط يعمل نصف ساعة، أم لمبة 60 واطًا مضاءة يومًا كاملًا؟ طاقة السخّان: E = P × t = 2 كيلوواط × 0.5 ساعة = 1 كيلوواط·ساعة (وحدة واحدة). طاقة اللمبة: E = 0.06 كيلوواط × 24 ساعة = 1.44 وحدة. اللمبة «الضعيفة» كلّفت أكثر لأن الزمن عامل مضروب لا يُنسى أبدًا. في المعمل لا تحكم من القدرة وحدها: اضرب القدرة في الزمن أولًا، وقارن حاصلَي الضرب — هذا هو الحكم الفيزيائي الصحيح.";
THEORY[24].ex="مثال محلول خطوة بخطوة: حجر كتلته 10 كجم وكثافته 2500 كجم/م³ يُعلَّق في ميزان زنبركي ويُغمر كاملًا في الماء. نسبة الوزن الظاهري إلى الحقيقي = 1 − (كثافة الماء ÷ كثافة الحجر) = 1 − (1000 ÷ 2500) = 1 − 0.4 = 0.6، فيقرأ الميزان 6 كجم فقط — فقد الحجر 40٪ من وزنه رغم أن كتلته لم تتغير. ترتيب الحل الصحيح في المعمل: احسب نسبة الكثافتين أولًا، اطرحها من الواحد، ثم اضرب في الوزن الحقيقي. وكلما اقتربت كثافة الجسم من كثافة الماء، اقترب وزنه الظاهري من الصفر.";
THEORY[27].ex="مثال محلول خطوة بخطوة: دائرة رنين فيها ملف L = 10 مللي هنري (0.01 هنري) ومكثف C = 100 بيكوفاراد (100×10⁻¹² فاراد). حاصل الضرب LC = 0.01 × 10⁻¹⁰ = 10⁻¹²، وجذره التربيعي = 10⁻⁶. إذن تردد الرنين f₀ = 1 ÷ (2π × 10⁻⁶) ≈ 159000 هرتز ≈ 159 كيلوهرتز — في قلب نطاق موجات الراديو. قاعدة عملية للمعمل: لأن f₀ يتناسب عكسيًا مع جذر LC، فمضاعفة التردد تتطلب تقسيم LC على أربعة — لا على اثنين كما يوحي التفكير الخطي.";
THEORY[42].ex="مثال محلول خطوة بخطوة: عيّنة نشاطها الابتدائي 800 عدّة/دقيقة وعمر نصف نظيرها 5 أيام؛ بعد كم يوم يهبط المعدل إلى 100 عدّة/دقيقة؟ تتبّع التنصيفات واحدًا واحدًا: 800 ← 400 (عمر نصف) ← 200 (عمران) ← 100 (ثلاثة أعمار نصف كاملة)، فيكون الزمن = 3 × 5 = 15 يومًا. وفي الاتجاه العكسي الذي ستواجهه في المعمل: اقرأ النسبة المتبقية وحوّلها إلى عدد تنصيفات — 25٪ تعني تنصيفين، و12.5٪ تعني ثلاثة، و10٪ تعني نحو 3.32 تنصيفًا — ثم اضرب في عمر النصف.";
THEORY[46].ex="مثال محلول خطوة بخطوة: محزز فيه 500 خط في المليمتر يُضاء بضوء طوله الموجي 600 نانومتر. ثابت المحزز (المسافة بين شقين متجاورين) d = 1 ÷ 500 مم = 0.002 مم = 2 ميكرومتر. للهدبة المضيئة من الرتبة الأولى: sinθ = λ ÷ d = 0.6 ÷ 2 = 0.3، فتكون الزاوية θ ≈ 17.5°. ولاحظ قيدًا فيزيائيًا صارمًا: sinθ لا يمكن أن يتجاوز 1، فأعلى رتبة ممكنة هنا هي الثالثة (3 × 0.3 = 0.9) والرابعة مستحيلة مهما كان المحزز. في المعمل قدّر الزاوية من النسبة λ/d أولًا — هي التي تحكم كل شيء.";
THEORY_EN[3].ex="Worked example, step by step: a 1000 W immersion heater runs for 21 s, once in 0.5 kg of water and once in 0.5 kg of iron. The energy delivered is the same in both cases: Q = power × time = 1000 × 21 = 21,000 J. For water: ΔT = Q/(m × c) = 21,000/(0.5 × 4186) ≈ 10 degrees only. For iron: ΔT = 21,000/(0.5 × 450) ≈ 93 degrees. Notice that the ratio of the two rises (about 9.3) is exactly the ratio of the two specific heats (4186/450) — so in the lab always compare ratios before absolute numbers, and expect the material with the smaller c to end up hotter by a wide margin.";
THEORY_EN[17].ex="Worked example, step by step: a 12 V battery feeds two resistors of 2 Ω and 4 Ω in series. One and the same current flows around the loop: I = 12/(2 + 4) = 2 A. The voltage drop across the first resistor is I × R = 2 × 2 = 4 V, and across the second 2 × 4 = 8 V, and the sum 4 + 8 = 12 V equals the battery voltage exactly — that is the loop rule working in front of you. Now the junction rule: if a current of 2.0 A reaches a junction and splits into branches carrying 1.2 A and 0.8 A, what leaves equals what entered exactly; charge is neither created nor stored at a node. In the lab, any distribution you predict must satisfy both rules at once before anything else.";
THEORY_EN[19].ex="Worked example, step by step: which costs more on the electricity bill — a 2000 W heater running for half an hour, or a 60 W lamp lit for a whole day? The heater's energy: E = P × t = 2 kW × 0.5 h = 1 kWh (one unit). The lamp's energy: E = 0.06 kW × 24 h = 1.44 units. The 'weak' lamp cost more, because time is a multiplied factor that must never be forgotten. In the lab, never judge from power alone: multiply power by time first, then compare the two products — that is the physically correct judgment.";
THEORY_EN[24].ex="Worked example, step by step: a stone of mass 10 kg and density 2500 kg/m³ hangs from a spring balance and is fully immersed in water. The ratio of apparent to true weight is 1 − (water density/stone density) = 1 − (1000/2500) = 1 − 0.4 = 0.6, so the balance reads only 6 kg — the stone has 'lost' 40% of its weight although its mass has not changed. The correct order of working in the lab: compute the density ratio first, subtract it from one, then multiply by the true weight. The closer the body's density is to water's, the closer its apparent weight is to zero.";
THEORY_EN[27].ex="Worked example, step by step: a resonant circuit has an inductor L = 10 mH (0.01 H) and a capacitor C = 100 pF (100×10⁻¹² F). The product LC = 0.01 × 10⁻¹⁰ = 10⁻¹², and its square root is 10⁻⁶. The resonance frequency is therefore f₀ = 1/(2π × 10⁻⁶) ≈ 159,000 Hz ≈ 159 kHz — right in the radio band. A practical rule for the lab: because f₀ varies inversely with the square root of LC, doubling the frequency requires dividing LC by four — not by two, as linear thinking suggests.";
THEORY_EN[42].ex="Worked example, step by step: a sample starts at 800 counts per minute and its isotope has a half-life of 5 days; after how many days does the rate fall to 100 counts per minute? Follow the halvings one by one: 800 → 400 (one half-life) → 200 (two) → 100 (three full half-lives), so the time is 3 × 5 = 15 days. In the reverse direction, which is what the lab asks of you: read the remaining fraction and convert it into a number of halvings — 25% means two, 12.5% means three, 10% means about 3.32 — then multiply by the half-life.";
THEORY_EN[46].ex="Worked example, step by step: a grating with 500 lines per millimetre is lit by light of wavelength 600 nm. The grating spacing (distance between neighbouring slits) is d = 1/500 mm = 0.002 mm = 2 micrometres. For the first-order bright fringe: sinθ = λ/d = 0.6/2 = 0.3, so the angle is θ ≈ 17.5°. Note a strict physical limit: sinθ can never exceed 1, so the highest possible order here is the third (3 × 0.3 = 0.9) and a fourth order is impossible however good the grating is. In the lab, estimate the angle from the ratio λ/d first — it governs everything.";
/* re-render the theory list so the new sections are present from the first open */
try{if(typeof renderTheory==="function")renderTheory(document.getElementById("thSearch")?document.getElementById("thSearch").value.trim():"");}catch(e){}
