
"use strict";
/* ================= ENGLISH-EXPERIENCE COMPLETION (S3 + S4) =================
   The last applyLang wrapper in the chain. It closes the measured
   gaps the base pass and the screen renders leave behind: strings
   that are only written by a screen's own render (the teacher
   workspace placeholders, the join-course code placeholder), static
   aria-labels nothing re-writes (the catalogue filter rails, the
   profile edit pencil, the Orbi floating button, the home quick
   cards), and the login screen's server-down note, which is created
   once at boot in the boot language and must follow every later
   switch. Each switch rewrites them all in the newly active
   language, in both directions. */
(function(){
  function fixLangStrings(){
    var en=(typeof LANG!=="undefined"&&LANG==="en");
    var ph=function(id,ar,enz){var e=document.getElementById(id);if(e)e.placeholder=en?enz:ar;};
    var al=function(id,ar,enz){var e=document.getElementById(id);if(e)e.setAttribute("aria-label",en?enz:ar);};
    ph("jcCode","اكتب كود الكورس","Enter the course code");
    ph("tcTitle","مثال: مراجعة الكهرباء قبل الامتحان","Example: Electricity revision before the exam");
    ph("tcPass","اتركها فاضية لو الكورس بالكود بس","Leave empty for a code-only course");
    ph("tcOrg","مثال: أكاديمية النور لتدريس الفيزياء","Example: Al-Noor Academy for Physics");
    ph("tcCTitle","مثال: فيزياء الصف الثالث الثانوي، الترم الأول","Example: Physics, Grade 12, first term");
    ph("tcCDesc","الكورس ده هيعلّم الطالب إيه؟ ومين الطلاب المستهدفين؟","What will this course teach, and who is it for?");
    ph("tcCPass","اتركها فاضية لو الكورس بالكود بس","Leave empty for a code-only course");
    ph("tcNewPass","كلمة سر جديدة","New password");
    ph("trTopic","مثال: قياس سرعة الصوت بالرنين","Example: Measuring the speed of sound by resonance");
    ph("trNotes","أي تفاصيل تساعد المالك: الهدف التعليمي، الجهاز المتاح، ملاحظات للطلاب…","Any details that help the owner: the learning goal, the available apparatus, notes for students…");
    al("specFilters","التخصصات","Specialties");
    al("lvlFilters","الصعوبة","Difficulty");
    al("hubEditBtn","تعديل الملف الشخصي","Edit profile");
    al("orbiFab","أوربي: افتح المساعد","Orbi: open the assistant");
    al("qaProgressCard","مؤشر تقدم التعلم","Learning Progress Index");
    al("qaRankCard","الترتيب","Standings");
    al("qaCoursesCard","الكورسات","Courses");
    var n=document.getElementById("sbDownNote");
    if(n)n.textContent=en
      ?"The accounts server cannot be reached right now. You can continue as a guest, and sign-in returns as soon as the connection does."
      :"تعذّر الاتصال بخادم الحسابات الآن. تقدر تكمل كزائر، وأول ما الاتصال يرجع هتقدر تسجّل وتدخل عادي.";
  }
  var _alPrev=applyLang;
  applyLang=function(l){_alPrev(l);try{fixLangStrings();}catch(e){}};
  try{fixLangStrings();}catch(e){}
})();
