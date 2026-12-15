"use strict";
/* =====================================================================
   ARENA PASS: RATE US + INSTALL APP, SMOOTH LAYER (2026-12-15,
   Mohamed: do not take simplicity to mean do not develop; develop
   normally, overall smooth like the big platforms).
   Arena, judged against the calm-surface standard the earlier parts
   set: a celebratory confetti hero lost (noise on a feedback form),
   merging both screens into one help hub lost (two different jobs,
   two doors already in My account), a gamified quest lost (rating
   is a favour, not a game). Winner: big-platform smoothness on the
   same calm screens. No logic changes: the rating still goes to the
   same server table with the same rules, install still uses the
   browser offer and the same written route.
   - Stars preview on hover, touch and keyboard focus, with the same
     words the form already uses, and arrow keys move the rating.
   - Each note field counts its characters and grows as you write.
   - One quiet line above Send says what is left: stars first, notes
     optional, ready.
   - Install steps are written for the device in hand (Android,
     iPhone, computer), with the app icon and name like an app store
     row, and the installed state is recognised on iPhone too.
   Arabic and English, RTL safe, no new images or requests.
   ===================================================================== */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function $(id){return document.getElementById(id);}
var WORDS=[["",""],["ضعيف","Poor"],["مقبول","Fair"],["جيد","Good"],["جيد جدًا","Very good"],["ممتاز","Excellent"]];

/* ================= RATE US ================= */
var box=$("rateStars"),lbl=$("rateStarLbl"),msg=$("rateMsg"),send=$("rateSend");
if(msg){msg.setAttribute("aria-live","polite");msg.setAttribute("role","status");}
if(lbl)lbl.setAttribute("aria-live","polite");
function selected(){return box?box.querySelectorAll("[data-star].on").length:0;}
function paintAria(){
  if(!box)return;
  var n=selected();
  box.querySelectorAll("[data-star]").forEach(function(b){
    b.setAttribute("role","radio");
    b.setAttribute("aria-checked",(+b.dataset.star===n)?"true":"false");
    b.setAttribute("aria-label",L("تقييم "+b.dataset.star+" من 5","Rate "+b.dataset.star+" of 5"));
  });
}
var hint=null;
function paintHint(){
  if(!hint)return;
  var n=selected(),wrote=["rateOpinion","rateFix","rateIdeas"].some(function(id){
    var el=$(id);return el&&el.value.trim().length>0;});
  hint.textContent=!n?L("اختار النجوم الأول، والملاحظات اختيارية","Pick your stars first, notes are optional")
    :wrote?L("جاهز، شكرًا على ملاحظاتك ✓","Ready, thanks for your notes ✓")
    :L("جاهز للإرسال ✓","Ready to send ✓");
  hint.classList.toggle("rb-ready",n>0);
  if(send)send.classList.toggle("rb-ready",n>0);
}
function preview(n){
  if(!box)return;
  box.querySelectorAll("[data-star]").forEach(function(b){
    b.classList.toggle("rb-pv",n>0&&+b.dataset.star<=n);});
  if(lbl&&n>0)lbl.textContent=n+" / 5، "+WORDS[n][EN()?1:0];
}
function unpreview(){
  if(!box)return;
  box.querySelectorAll("[data-star]").forEach(function(b){b.classList.remove("rb-pv");});
  var n=selected();
  if(lbl)lbl.textContent=n?(n+" / 5، "+WORDS[n][EN()?1:0])
    :L("اضغط على النجوم لتقييم المختبر","Tap the stars to rate the lab");
}
if(box){
  box.setAttribute("role","radiogroup");
  box.setAttribute("aria-label",L("تقييمك للمختبر","Your rating of the lab"));
  paintAria();
  box.querySelectorAll("[data-star]").forEach(function(b){
    var n=+b.dataset.star;
    b.addEventListener("mouseenter",function(){preview(n);});
    b.addEventListener("focus",function(){preview(n);});
    b.addEventListener("click",function(){setTimeout(function(){paintAria();paintHint();unpreview();},0);});
  });
  box.addEventListener("mouseleave",unpreview);
  box.addEventListener("focusout",function(e){if(!box.contains(e.relatedTarget))unpreview();});
  box.addEventListener("keydown",function(e){
    var rtl=document.documentElement.dir==="rtl";
    var fwd=rtl?"ArrowLeft":"ArrowRight",back=rtl?"ArrowRight":"ArrowLeft";
    var cur=selected(),next=null;
    if(e.key===fwd)next=Math.min(5,cur+1);
    else if(e.key===back)next=Math.max(1,cur-1);
    else if(e.key==="Home")next=1;
    else if(e.key==="End")next=5;
    if(next===null)return;
    e.preventDefault();
    var btn=box.querySelector('[data-star="'+next+'"]');
    if(btn){btn.focus();btn.click();}
  });
  new MutationObserver(function(){paintAria();paintHint();})
    .observe(box,{subtree:true,attributes:true,attributeFilter:["class"]});
}
["rateOpinion","rateFix","rateIdeas"].forEach(function(id){
  var el=$(id);if(!el)return;
  var c=document.createElement("div");
  c.className="rb-count";c.setAttribute("aria-hidden","true");
  el.insertAdjacentElement("afterend",c);
  function upd(){
    c.textContent=el.value.length+" / 1000";
    c.classList.toggle("rb-near",el.value.length>900);
    el.style.height="auto";
    el.style.height=Math.min(el.scrollHeight,260)+"px";
    paintHint();
  }
  el.addEventListener("input",upd);
  el._rbUpd=upd;upd();
});
if(send&&msg){
  hint=document.createElement("p");
  hint.className="small rb-hint";
  msg.insertAdjacentElement("beforebegin",hint);
  paintHint();
}
var again=$("rateAgain");
if(again)again.addEventListener("click",function(){
  setTimeout(function(){
    ["rateOpinion","rateFix","rateIdeas"].forEach(function(id){
      var el=$(id);if(el&&el._rbUpd)el._rbUpd();});
    paintAria();paintHint();unpreview();
  },0);
});
var done=$("rateDone");
if(done){
  var chk=document.createElement("div");
  chk.className="rb-check";chk.setAttribute("aria-hidden","true");
  chk.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5L19.5 7"/></svg>';
  done.insertBefore(chk,done.firstChild);
  new MutationObserver(function(){
    var vis=done.style.display!=="none";
    done.classList.toggle("rb-show",vis);
  }).observe(done,{attributes:true,attributeFilter:["style"]});
}

/* ================= INSTALL APP ================= */
var card=$("installCard"),steps=$("installSteps"),doneEl=$("installDone"),btn=$("installBtn");
function platform(){
  var ua=navigator.userAgent||"";
  var ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  if(ios)return /Safari/.test(ua)&&!/CriOS|FxiOS|EdgiOS/.test(ua)?"ios-safari":"ios-other";
  if(/Android/.test(ua))return "android";
  if(/Macintosh|Mac OS X/.test(ua)&&/Safari/.test(ua)&&!/Chrome|Chromium|Edg/.test(ua))return "mac-safari";
  return "desktop";
}
function stepList(){
  switch(platform()){
    case "android":return [
      L("افتح قائمة المتصفح (⋮) من فوق","Open the browser menu (⋮) at the top"),
      L("اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»","Choose “Install app” or “Add to Home screen”"),
      L("أكد التثبيت، وهتلاقي أوربيتا على شاشتك الرئيسية","Confirm, and Orbita will be on your home screen")];
    case "ios-safari":return [
      L("اضغط زرار المشاركة تحت في سفاري","Tap the Share button at the bottom of Safari"),
      L("اختار «إضافة إلى الشاشة الرئيسية»","Choose “Add to Home Screen”"),
      L("اضغط «إضافة» فوق، وهتلاقي أوربيتا على شاشتك","Tap “Add” at the top, and Orbita will be on your home screen")];
    case "ios-other":return [
      L("التثبيت على آيفون بيتم من سفاري، افتح أوربيتا في سفاري الأول","On iPhone, installing works from Safari, open Orbita in Safari first"),
      L("اضغط زرار المشاركة تحت واختار «إضافة إلى الشاشة الرئيسية»","Tap Share at the bottom and choose “Add to Home Screen”"),
      L("اضغط «إضافة» فوق، وهتلاقي أوربيتا على شاشتك","Tap “Add” at the top, and Orbita will be on your home screen")];
    case "mac-safari":return [
      L("افتح قائمة «ملف» في سفاري","Open the File menu in Safari"),
      L("اختار «إضافة إلى Dock» لو ظهرت عندك","Choose “Add to Dock” if it appears"),
      L("هتلاقي أوربيتا في الـ Dock، يفتح زي أي تطبيق","Orbita will sit in your Dock and open like any app")];
    default:return [
      L("اضغط أيقونة التثبيت في شريط العنوان، أو افتح قائمة المتصفح","Click the install icon in the address bar, or open the browser menu"),
      L("اختار «تثبيت أوربيتا»","Choose “Install Orbita”"),
      L("أكد التثبيت، وهيفتح في نافذة لوحده زي أي تطبيق","Confirm, and it will open in its own window like any app")];
  }
}
var devLine=null,benRow=null,appRow=null;
function renderInstall(){
  if(!card||!steps)return;
  if(!appRow){
    appRow=document.createElement("div");
    appRow.className="rb-app";
    var img=document.createElement("img");
    img.src="assets/icon-192.png";img.alt="";img.width=64;img.height=64;img.loading="lazy";
    var tx=document.createElement("div");tx.className="grow";
    var nm=document.createElement("b");nm.className="rb-app-name";
    var sub=document.createElement("span");sub.className="small rb-app-sub";
    tx.appendChild(nm);tx.appendChild(sub);
    appRow.appendChild(img);appRow.appendChild(tx);
    appRow._nm=nm;appRow._sub=sub;
    if(btn)card.insertBefore(appRow,btn);else card.appendChild(appRow);
  }
  appRow._nm.textContent=L("أوربيتا","Orbita");
  appRow._sub.textContent=L("المختبر الافتراضي، على جهازك","The virtual laboratory, on your device");
  if(!devLine){
    devLine=document.createElement("p");
    devLine.className="small rb-dev";
    steps.insertAdjacentElement("beforebegin",devLine);
  }
  var names={android:L("أندرويد","Android"),"ios-safari":L("آيفون، سفاري","iPhone, Safari"),
    "ios-other":L("آيفون","iPhone"),"mac-safari":L("ماك، سفاري","Mac, Safari"),
    desktop:L("كمبيوتر","Computer")};
  devLine.textContent=L("الخطوات دي لجهازك: ","These steps are for your device: ")+names[platform()];
  steps.innerHTML="";
  var ol=document.createElement("ol");ol.className="rb-steps";
  stepList().forEach(function(s){
    var li=document.createElement("li");li.textContent=s;ol.appendChild(li);});
  steps.appendChild(ol);
  if(!benRow){
    benRow=document.createElement("ul");
    benRow.className="rb-ben";
    steps.insertAdjacentElement("afterend",benRow);
  }
  benRow.innerHTML="";
  [L("يفتح من أيقونته على الشاشة الرئيسية","Opens from its icon on your home screen"),
   L("شاشة كاملة، من غير شريط المتصفح","Full screen, without the browser bar"),
   L("نفس حسابك وتقدمك، زي ما هو بالظبط","Same account and progress, exactly as they are")
  ].forEach(function(s){
    var li=document.createElement("li");
    li.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7"/></svg>';
    var sp=document.createElement("span");sp.textContent=s;li.appendChild(sp);
    benRow.appendChild(li);
  });
  var installed=(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)
    ||window.navigator.standalone===true;
  if(installed){
    if(doneEl)doneEl.style.display="block";
    steps.style.display="none";devLine.style.display="none";benRow.style.display="none";
    if(btn)btn.style.display="none";
  }
}
renderInstall();
if(btn)new MutationObserver(function(){
  if(btn.style.display!=="none"&&devLine)
    devLine.textContent=L("ضغطة واحدة من الزرار اللي فوق، أو كمل بالخطوات دي لجهازك",
      "One tap on the button above, or follow these steps for your device");
}).observe(btn,{attributes:true,attributeFilter:["style"]});

/* language switches re-render the words this layer owns */
new MutationObserver(function(){
  paintAria();unpreview();paintHint();renderInstall();
}).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
})();
