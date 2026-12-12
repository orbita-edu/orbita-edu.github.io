
"use strict";
/* ================= SETTINGS → LOGIN SCREEN LINK =================
   The sign-in screen itself is wired by wireAuth() + the online layer; the only
   job left here is the Settings button that returns to it. (An earlier prepared
   entry pointed at loginName/loginEnter/loginGuest fields that the official
   login screen never had — removed so nothing references missing elements.) */
(function(){
  const ob=document.getElementById("openLoginBtn");
  if(ob)ob.onclick=()=>showScreen("scr-login");
})();
/* ---- i18n: login screen + store ---- */
Object.assign(I18N,{
"login_h":["تسجيل الدخول","Sign in"],
"login_sub":["سجّل دخولك بحسابك في أوربيتا لمتابعة تقدمك ورتبتك.","Sign in with your Orbita account to continue your progress and tier."],
"login_name":["اسمك (هيظهر في التحية)","Your name (it will appear in the greeting)"],
"login_name_ph":["اكتب اسمك","Type your name"],
"login_email":["البريد الإلكتروني","Email"],
"login_email_ph":["name@example.com","name@example.com"],
"login_phone":["رقم التليفون","Phone number"],
"login_phone_ph":["01xxxxxxxxx","01xxxxxxxxx"],
"login_btn":["ادخل المختبر","Enter the lab"],
"login_guest":["الدخول كزائر من غير اسم","Continue as a guest"],
"login_note":["حسابك يحفظ تقدمك ورتبتك ونتائجك، واسمك يظهر في تحية المختبر عند كل دخول.","Your account keeps your progress, tier and results, and your name greets you in the lab at every sign-in."],
"set_acc_login_btn":["تسجيل الخروج","Sign out"],
"set_store_h":["المتجر","Store"],
"set_store_d":["في المتجر تجد حزمًا وأساسيات تشتريها بالجواهر التي تجمعها من الدعوات والإنجازات والترقيات: إطارات وألقاب وثيمات لحسابك، ودرع يحمي سلسلة دخولك، ومحاولات إضافية لتحدي اليوم، مع إمكانية إهداء الحزم لأصدقائك.","In the store you will find bundles and essentials to buy with the gems you collect from invites, achievements and promotions: frames, titles and themes for your account, a shield that protects your login streak, and extra daily-challenge attempts, with the option to gift bundles to your friends."],
"set_store_bal":["رصيدك الحالي:","Your current balance:"]});
if(LANG==="en")applyLang("en");
