
"use strict";
/* ================= ABOUT SCREEN: opened by the (?) button on the LOGIN page.
   Every app section is explained in order, each with a visual preview built
   from the app's own components/styles and an explanation under it. Rendered
   fresh on every open and on every language switch (T() throughout), so the
   page is always in the current language. ================= */
function renderInfo(){
  const body=document.getElementById("infoBody");if(!body)return;
  const loggedIn=(typeof SESSION!=="undefined"&&SESSION.mode&&SESSION.mode!=="none");
  const bb=document.getElementById("infoBack");
  if(bb)bb.textContent=loggedIn?T("→ رجوع للرئيسية","← Back to home"):T("→ رجوع لتسجيل الدخول","← Back to sign in");
  const sec=(title,inner)=>`<div class="about-acc"><button type="button" class="about-acc-head" aria-expanded="false"><span>${title}</span><span class="about-chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span></button><div class="about-acc-body">${inner}</div></div>`;
  const step=(n,t,d)=>`<div class="mpstep"><span class="n">${AR(n)}</span><span><b>${t}</b> ${d}</span></div>`;
  body.innerHTML=
  `<h1 style="margin-bottom:2px">${T("عن أوربيتا","About Orbita")}</h1>
   <p class="small" style="margin-bottom:14px">${T("ما هي أوربيتا، وكيف تتعلّم فيها خطوة بخطوة، وما الذي تجده في أقسامها.","What Orbita is, how you learn in it step by step, and what you will find in its sections.")}</p>`
  +sec(T("ما هي أوربيتا؟","What is Orbita?"),
      `<div class="row" style="gap:12px;align-items:center;margin-bottom:12px"><img class="lg-l" data-logo="l" alt="" style="width:64px;height:64px;object-fit:contain"><img class="lg-d" data-logo="d" alt="" style="width:64px;height:64px;object-fit:contain"><div><b style="font-size:1.1rem">${T("أوربيتا","Orbita")}</b><div class="small">${T("منصة تعليمية للفيزياء، بالعربية والإنجليزية، وبمظهرين فاتح وداكن","A physics learning platform, in Arabic and English, with light and dark themes")}</div></div></div>
       <p>${T("أوربيتا منصة تعليمية تجمع بين كورسات منظمة ومختبر فيزياء افتراضي تفاعلي يضم ١٢٠ تجربة أساسية و١٠ تجارب إضافية بمستوى جامعي. الفرق الجوهري هنا أنك لا تكتفي بمشاهدة التجربة أو قراءة نتيجتها جاهزة، بل تنفّذها بنفسك من أول خطوة إلى آخر خطوة: تضبط الأجهزة، وتقرأ الأدوات، وتسجّل قياساتك، وترسم المنحنى، وتستخرج النتيجة، تمامًا كما تعمل في المعمل الحقيقي.","Orbita is a learning platform that brings together structured courses and an interactive virtual physics laboratory holding 120 core experiments plus 10 extra labs, all at university level. The essential difference is that you do not just watch an experiment or read its result ready-made: you perform it yourself from the first step to the last, setting up the apparatus, reading the instruments, recording your measurements, plotting the graph and extracting the result, exactly as you would in a real laboratory.")}</p>`)
  +sec(T("ركيزتا المنصة","The two pillars"),
      `<div class="pillars" style="margin-top:2px">
        <div class="pillar" style="cursor:default"><b>${T("الكورسات","Courses")}</b><span>${T("كورسات كتب عالمية وكورسات يعدّها معلمون ومنظمات لطلابهم: محاضرات مرتبة بالترتيب، واختبارات، وشهادات إتمام. تنضم إلى كورس معلمك بكود خاص يشاركه معك، وتمضي في محاضراته وتجاربه خطوة بعد خطوة.","World textbook courses, plus courses prepared by teachers and organizations for their students: lectures in a set order, quizzes, and completion certificates. You join your teacher's course with a private code they share with you, and work through its lectures and experiments step by step.")}</span></div>
        <div class="pillar" style="cursor:default"><b>${T("المختبر الافتراضي","The virtual laboratory")}</b><span>${T("١٢٠ تجربة أساسية و١٠ تجارب إضافية في ثلاثة مستويات، من أساسيات القياس والحركة إلى موضوعات جامعية متقدمة في الكهربية والبصريات والفيزياء الحديثة. لكل تجربة هدف ونظرية كاملة، ثم منصة تنفيذ تقيس عليها بنفسك.","120 core experiments plus 10 extra labs in three levels, from the fundamentals of measurement and motion to advanced university topics in electricity, optics and modern physics. Each experiment has a goal and a complete theory, then a bench where you take the measurements yourself.")}</span></div>
      </div>`)
  +sec(T("كورسات الكتب والعالم الافتراضي","Book courses and the virtual world"),
      `<p>${T("إلى جانب مختبر التجارب، تضم أوربيتا خمسة كورسات مبنية على كتب جامعية عالمية في الفيزياء والهندسة، مجموعها ١٥٤ درسًا و١٥٨ تجربة داخل الكتب نفسها، وكل كورس كتاب يُفتح بـ٥٠٠ جوهرة تكسبها من نشاطك في المنصة. كل درس له تجربته على منصة عمل كاملة، وامتحان قصير بشرح للإجابات يفتح لك الدرس التالي.","Alongside the experiment laboratory, Orbita holds five courses built on world university textbooks in physics and engineering, totalling 154 lessons and 158 experiments inside the books themselves, and each book course unlocks for 500 gems you earn from your activity on the platform. Every lesson has its own experiment on a full workbench, and a short exam with explained answers opens the next lesson.")}</p>
       <p>${T("وفي العالم الافتراضي خمس ورش مستقلة تبني فيها بيدك: الميكانيكا، والبصريات، والديناميكا الحرارية، والدوائر الكهربائية، والأردوينو. تركّب المكونات بنفسك، وتوصّل، وتقيس، وترى النتيجة من حسابات حقيقية لا من رسوم جاهزة.","And in the virtual world there are five standalone workshops where you build by hand: mechanics, optics, thermodynamics, electric circuits, and Arduino. You assemble the components yourself, wire them, measure, and see results from real calculations, not ready-made drawings.")}</p>`)
  +sec(T("أوربي، مساعدك داخل المنصة","Orbi, your assistant inside the platform"),
      `<p>${T("أوربي مساعدك الذي يرافقك في كل قسم: اسأله عن أي تجربة أو قانون أو خطوة، فيشرح لك بالعربية أو الإنجليزية ويدلّك على مكان ما تبحث عنه داخل المنصة. وداخل المعمل يقف بجانبك خطوة بخطوة أثناء التنفيذ، من غير أن يقيس عنك أو يعطيك النتيجة جاهزة.","Orbi is your assistant across every section: ask him about any experiment, law or step, and he explains in Arabic or English and points you to what you are looking for inside the platform. Inside the laboratory he stands beside you step by step while you work, without measuring for you or handing you the result ready-made.")}</p>`)
  +sec(T("كيف تتعلّم داخل المختبر؟","How do you learn in the laboratory?"),
      step(1,T("ابدأ بالهدف والنظرية.","Start with the goal and the theory."),
        T("لكل تجربة هدف واضح ونظرية كاملة: الفكرة مشروحة بوضوح، والقانون مكتوب بصيغته الرياضية الصحيحة مع شرح رموزه ووحداته وحدود صلاحيته، ومثال محلول خطوة بخطوة يمهّد للتنفيذ.","Each experiment has a clear goal and a complete theory: the idea explained clearly, the law written in its correct mathematical form with its symbols, units and limits explained, and a worked example, step by step, that prepares you for the bench."))
      +step(2,T("نفّذ وقِس بأدوات حقيقية.","Perform it and measure with real instruments."),
        T("على منصة التجربة أنت من يشغّل الأجهزة ويضبط القيم ويقرأ التدريج بعينك: المسطرة والفرجار والميكرومتر والميزان والترمومتر والأميتر والفولتميتر وساعة الإيقاف وغيرها، ولكل أداة دقتها وحدود قياسها كما في المعمل الحقيقي.","On the bench you are the one who runs the apparatus, sets the values and reads the scales with your own eyes: the ruler, vernier caliper, micrometer, balance, thermometer, ammeter, voltmeter, stopwatch and more, each instrument with its real precision and measurement limits."))
      +step(3,T("سجّل قراءاتك في الجدول.","Record your readings in the table."),
        T("كل قراءة تأخذها تُسجَّل في جدول التجربة كما في كراسة المعمل، وبإعادة القياس عند قيم مختلفة يمتلئ جدولك ببيانات من عملك أنت، لا بأرقام جاهزة.","Every reading you take is recorded in the experiment's table, as in a lab notebook, and by repeating the measurement at different values your table fills with data from your own work, not ready-made numbers."))
      +step(4,T("ارسم المنحنى.","Plot the graph."),
        T("من جدولك ترسم العلاقة بين الكميات المقاسة، فترى القانون يتشكّل أمامك من نقاطك أنت، خطًا مستقيمًا أو منحنى، بحسب طبيعة العلاقة.","From your table you plot the relation between the measured quantities, and watch the law take shape in front of you from your own points, a straight line or a curve, according to the nature of the relation."))
      +step(5,T("استخرج النتيجة وقارنها.","Extract the result and compare it."),
        T("من ميل المنحنى أو مساحته تستخرج الثابت الفيزيائي أو الكمية المطلوبة بنفسك، ثم تقارن نتيجتك بالقيمة المقبولة وتعرف نسبة خطئك وسببه، فتحمل من كل تجربة مهارة قياس أدق من التي قبلها.","From the graph's slope or area you extract the physical constant or the required quantity yourself, then compare your result with the accepted value and learn your percentage error and its cause, carrying a sharper measurement skill out of every experiment.")))
  +sec(T("النظرية وملفات PDF","Theory and the PDF files"),
      `<p>${T("نظرية كل تجربة متاحة داخل المنصة بالعربية والإنجليزية، مكتوبة بأسلوب أكاديمي واضح: الفكرة، والقانون بصيغته الرياضية، واشتقاقه، وشرح رموزه، وحدوده، ومثال محلول. وتستطيع تنزيل نظرية أي تجربة في ملف PDF مستقل من صفحتها، أو تنزيل نظرية التجارب كلها في ملف واحد من قسم النظرية، لتقرأها في أي وقت دون اتصال.","Every experiment's theory is available inside the platform in Arabic and English, written in a clear academic style: the idea, the law in mathematical form, its derivation, its symbols explained, its limits, and a worked example. You can download any experiment's theory as its own PDF file from its page, or download the theory of all the experiments in a single file from the Theory section, to read at any time offline.")}</p>`)
  +sec(T("الكورسات والشهادات","Courses and certificates"),
      `<p>${T("تستضيف أوربيتا نوعين من الكورسات: كورسات يرتّبها المعلم من تجارب مختبر المنصة في مسار واحد لطلابه، وكورسات متكاملة تبنيها المنظمات محاضرة بعد محاضرة، من فيديو شرح ونظرية مكتوبة واختبارات. ومن يكمل كورسًا متكاملًا ويجتاز اختباره النهائي يستلم شهادة إتمام باسمه ونتيجته.","Orbita hosts two kinds of courses: courses a teacher arranges from the platform laboratory's experiments into a single path for their students, and integrated courses that organizations build lecture by lecture, with video lessons, written theory and quizzes. Whoever completes an integrated course and passes its final exam receives a completion certificate in their name, with their score.")}</p>
       <p>${T("وإلى جانب شهادات الكورسات، تمنح المنصة شهادات إنجاز عند إتمام مستوى كامل، أو إتمام تجارب المختبر كلها، أو بلوغ مراتب محددة من XP. لكل شهادة كود تحقق خاص، يستطيع أي شخص إدخاله في قسم «شهاداتي» للتأكد من صحتها وصاحبها وتاريخ إصدارها، دون حاجة إلى حساب.","Alongside course certificates, the platform awards achievement certificates for completing a whole level, all the laboratory experiments, or reaching set XP tiers. Every certificate carries its own verification code, which anyone can enter in the My Certificates section to confirm that it is genuine, whose it is, and when it was issued, with no account needed.")}</p>
       <p>${T("وفوق ذلك، لكل تخصص من تخصصات المختبر الاثني عشر شهادة خاصة به: أكمل كل تجارب تخصص واحد، من أساسيات القياس إلى الفيزياء النووية والإشعاع، وتفتح لك شهادته في قسم «شهاداتي».","On top of that, each of the laboratory's twelve specialties has its own certificate: complete every experiment of one specialty, from Measurement Foundations to Nuclear Physics and Radiation, and its certificate unlocks for you in the My Certificates section.")}</p>`)
  +sec(T("لمن أوربيتا؟","Who is Orbita for?"),
      `<ul class="infolist">
        <li><b>${T("الطلاب:","Students:")}</b> ${T("من أول تجربة قياس إلى موضوعات جامعية متقدمة، تتعلّم بالتطبيق العملي وتبني مهارة قياس حقيقية تجربة بعد تجربة.","From a first measurement experiment to advanced university topics, you learn by hands-on practice and build a real measurement skill, experiment after experiment.")}</li>
        <li><b>${T("المعلمون:","Teachers:")}</b> ${T("افتح كورسك من قسم الكورسات، ورتّب تجارب طلابك أو محاضراتك، وضع اختباراتك، وتابع تقدم كل طالب بالاسم من حسابك. ولو حسابك طالب وأنت معلم فعلًا، اطلب الترقية لمعلم مجانًا من صفحة حسابك، فيوافق عليها المالك وتفتح لك مساحة المنظمات.","Open your course from the Courses section, arrange your students' experiments or your lectures, set your quizzes, and follow each student's progress by name from your account. And if your account is a student account but you are a teacher, request a free promotion to teacher from your account page; once the owner approves it, the organizations workspace opens for you.")}</li>
        <li><b>${T("المنظمات والمدارس:","Organizations and schools:")}</b> ${T("قدّموا كورساتكم باسمكم لطلابكم، بمحاضرات واختبارات وشهادات موثّقة من المنصة، بينما يتعلّم طلابكم بالتطبيق داخل مختبر افتراضي كامل دون حاجة إلى معمل مجهّز. حسابات المنظمات مدفوعة، وطلبها يبدأ من صفحة الحساب أيضًا.","Offer your courses under your own name to your students, with lectures, quizzes and platform-verified certificates, while your students learn by practice inside a complete virtual laboratory, with no equipped lab needed. Organization accounts are paid, and requesting one also starts from the account page.")}</li>
       </ul>`)
  +sec(T("ابدأ الآن","Start now"),
      `<p>${loggedIn?T("حسابك يحفظ تقدمك ورتبتك وشهاداتك ويعيدها إليك في كل دخول. اختر تجربتك الأولى من المختبر، أو افتح كورسًا من الكورسات، وابدأ القياس.","Your account keeps your progress, tier and certificates and brings them back at every sign-in. Pick your first experiment from the laboratory, or open a course, and start measuring."):T("الدخول معلّق مؤقتًا حتى الإطلاق الرسمي يوم السبت ١٩ ديسمبر ٢٠٢٦: إنشاء الحسابات الجديدة والدخول كزائر متوقفان الآن، وحسابات المالك وفريق الاختبار تعمل كالمعتاد من صفحة تسجيل الدخول. عند الإطلاق تستطيع تصفّح المنصة كزائر لمدة خمس دقائق، وإنشاء حساب مجاني يحفظ تقدمك ورتبتك وشهاداتك. نراكم في الإطلاق الرسمي بإذن الله.","Entry is temporarily suspended until the official launch on Saturday 19 December 2026: new accounts and guest entry are paused right now, and owner and test-team accounts work as usual from the sign-in page. At launch you will be able to look around as a guest for five minutes and create a free account that keeps your progress, tier and certificates. See you at the official launch.")}</p>
       <button class="btn primary block" id="infoCta" style="margin-top:8px">${loggedIn?T("ابدأ التعلم","Start learning"):T("ارجع لصفحة الدخول وابدأ","Back to sign-in and start")}</button>`);
  const cta=document.getElementById("infoCta");
  if(cta)cta.onclick=()=>showScreen(loggedIn?"scr-home":"scr-login");
  /* the freshly rendered logo imgs carry data-logo only; hydrate
     them now or the About header shows an empty box */
  try{if(typeof orbLogoHydrate==="function")orbLogoHydrate();}catch(e){}
}
const _ifab=document.getElementById("infoFab");
if(_ifab)_ifab.onclick=()=>showScreen("scr-info");
/* #infoFab floats over the viewport with position:fixed from outside
   #scr-login (see its CSS note for why it cannot live inside the
   section); keep it visible on the login screen ONLY by mirroring
   #scr-login's .on class onto it. Every screen switch goes through
   class toggles on the sections, so a MutationObserver stays in sync
   with all of them. */
(function(){
  const fab=document.getElementById("infoFab"),login=document.getElementById("scr-login");
  if(!fab||!login)return;
  const sync=()=>fab.classList.toggle("fabon",login.classList.contains("on"));
  sync();
  new MutationObserver(sync).observe(login,{attributes:true,attributeFilter:["class"]});
})();
const _ibk=document.getElementById("infoBack");
if(_ibk)_ibk.onclick=()=>showScreen((typeof SESSION!=="undefined"&&SESSION.mode!=="none")?"scr-home":"scr-login");
try{if(typeof orbLogoHydrate==="function")orbLogoHydrate();}catch(e){}
