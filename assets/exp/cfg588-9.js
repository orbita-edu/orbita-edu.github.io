/* Experiment 9 specialty texts, split from s588.js for per-experiment lazy loading. */
window.ORB_FM_CFG[9]={"formula": "P=\\rho gh", "instructions": {"ar": {"aim": "قياس كثافة سائل مجهول من ضغطه عند أعماق مختلفة بمانومتر زئبقي، واستخراجها من ميل رسم الضغط ضد العمق.", "idea": "ضغط السائل عند عمق h هو P = ρgh، فيزيد خطيًا مع العمق ومعدل زيادته يحمل كثافة السائل. أنزل مجس الضغط في الخزان إلى أعماق متباعدة، واقرأ فرق ارتفاعي الزئبق في ذراعي المانومتر فالضغط هو ρ الزئبق × g × فرق الارتفاع. ارسم P ضد h لأعماق كثيرة فيخرج خط مستقيم يمر بالأصل ميله ρg، ومنه كثافة سائلك. ثلاثة سوائل مجهولة عينات للمنصة، وإتمام أي واحد يحقق الهدف.", "works": "الضغط يتناسب طرديًا مع العمق، فرسم P ضد h خط من الأصل ميله ρg، والسائل الأكثف يضغط أشد عند العمق نفسه.", "moves": "كل شيء بيدك: اسحب مجس الضغط على الخزان أو اختر العمق من القائمة الجانبية، وراقب ذراعي المانومتر الزئبقي تتباعدان، ثم سجّل الصف. تبديل السائل من قائمة العينات في الدوك وحدها.", "steps": ["بدّل السائل المجهول من قائمة العينات في الدوك، وصفوف كل سائل محفوظة كما تركتها، وإكمال أي سائل واحد يكفي.", "اسحب مجس الضغط بيدك على الخزان أو اختر عمقه من القائمة الجانبية.", "اقرأ فرق ارتفاعي الزئبق Δh في المانومتر بالمليمتر، فالضغط هو كثافة الزئبق في g في Δh.", "سجّل صف العمق، وكرر لسبعة أعماق متباعدة على الأقل من الأحد عشر؛ فالعمق المكرر مستبعد وسببه مسمّى.", "افتح لوحة الرسم والاستخراج: P ضد h وخط ميله ρg فتخرج الكثافة بخطوات التعويض، ثم اضغط زر الإنهاء."], "extract": "افتح لوحة الرسم والاستخراج: P ضد h وخط ميله ρg فتخرج الكثافة بخطوات التعويض، ثم اضغط زر الإنهاء.", "watch": "أخطاء شائعة: قراءة ارتفاع ذراع واحدة من المانومتر لا فرق الذراعين، ونسيان تحويل مليمترات الزئبق إلى ضغط، وحصر الأعماق في مدى ضيق فلا يثبت الميل."}, "en": {"aim": "To measure an unknown liquid's density from its pressure at different depths with a mercury manometer, extracting it from the slope of pressure against depth.", "idea": "Liquid pressure at depth h is P = rho g h, growing linearly with depth at a rate that carries the liquid's density. Lower the pressure probe into the tank to well-spread depths and read the mercury height difference in the manometer arms: the pressure is mercury density x g x height difference. Plot P against h for many depths: a straight line through the origin whose slope is rho g, and your liquid's density follows. Three unknown liquids are the bench samples, and completing any one satisfies the goal.", "works": "Pressure is proportional to depth, so plotting P against h gives a line through the origin of slope rho g, and the denser liquid presses harder at the same depth.", "moves": "Everything is by hand: drag the pressure probe on the tank or choose the depth from the side menu, watch the mercury manometer arms separate, then record the row. Switching the liquid is from the dock sample popover alone.", "steps": ["Switch the unknown liquid from the dock sample popover; every liquid keeps its own preserved rows, and completing any one liquid is enough.", "Drag the pressure probe by hand on the tank or choose its depth from the side menu.", "Read the mercury height difference in the manometer in millimetres; the pressure is mercury density times g times that difference.", "Record the depth row, and repeat for at least seven well-spread depths of the eleven; a repeated depth is excluded with its cause named.", "Open the graph and extraction panel: P against h with a line whose slope is rho g, so the density comes out in substitution steps, then press the finish button."], "extract": "Open the graph and extraction panel: P against h with a line whose slope is rho g, so the density comes out in substitution steps, then press the finish button.", "watch": "Common mistakes: reading one manometer arm's height instead of the arms' difference, forgetting to convert millimetres of mercury into pressure, and crowding the depths into a narrow range so the slope is not pinned."}}, "prep": {"method": [["أنزل مجس الضغط إلى عمق واقرأ فرق ارتفاعي الزئبق في المانومتر.", "Lower the pressure probe to a depth and read the mercury height difference in the manometer."], ["كرر لسبعة أعماق متباعدة على الأقل من الأحد عشر.", "Repeat for at least seven well-spread depths of the eleven."], ["ارسم الضغط ضد العمق واستخرج كثافة السائل من الميل.", "Plot pressure against depth and extract the liquid density from the slope."]], "objectives": [["قياس كثافة سائل من ضغطه عند أعماق مختلفة.", "Measure a liquid's density from its pressure at different depths."], ["فهم أن ضغط السائل يزيد خطيًا مع العمق.", "Understand that liquid pressure grows linearly with depth."], ["قراءة ضغط من مانومتر زئبقي.", "Read a pressure from a mercury manometer."]], "principle": ["كل طبقة سائل تحمل وزن ما فوقها، فالضغط عند عمق ما هو وزن عمود السائل فوق وحدة المساحة: P = ρgh، ومعدل زيادته مع العمق يقيس الكثافة مباشرة.", "Each liquid layer carries the weight above it, so pressure at a depth is the weight of the liquid column over unit area: P = rho g h, and its rate of growth with depth measures the density directly."], "pred": {"q": ["لو نزلت بالمجس إلى ضعف العمق في السائل نفسه، ضغط السائل عنده يكون:", "If you lower the probe to twice the depth in the same liquid, the liquid pressure there is:"], "opts": [["ضعفه", "Double"], ["نفسه", "The same"], ["أربعة أمثاله", "Four times"]], "verdicts": [["توقعك: الضعف، وهو الصواب: P = ρgh علاقة خطية في العمق، فمضاعفته تضاعف الضغط.", "Your prediction: double, and that is right: P = rho g h is linear in depth, so doubling depth doubles pressure."], ["توقعك: نفسه. كلما نزلت حملت فوقك عمود سائل أطول فزاد الضغط، وبنسبة العمق نفسها.", "Your prediction: the same. The deeper you go the taller the liquid column above you, so pressure grows in proportion to depth."], ["توقعك: أربعة أمثاله. الضغط يتناسب مع العمق نفسه لا مع مربعه، فالمضاعفة تعطي الضعف فقط.", "Your prediction: four times. Pressure is proportional to depth itself, not its square, so doubling gives just double."]]}}, "guide": {"overview": ["هدفك كثافة السائل المجهول من ميل رسم الضغط P ضد العمق h.", "Your goal is the unknown liquid's density from the slope of pressure P against depth h."], "extract": ["افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض للكثافة.", "Open the graph and extraction panel to see the points, the line and the substitution steps for the density."]}};

/* ============================================================
   Exp 9 core 3D pilot opt-in stub (2026-12-16, Arena winner
   C12). Containment first: the pilot chunk and the 3D engine
   are fetched only inside Experiment 9, only after sign-in,
   only for owner and tester accounts (the launch gate's own
   allowed() check, default OFF for every public account), and
   only after an explicit tap that states the measured
   transfer, or on a later visit when the student already chose
   3D and the connection gives positive evidence (downlink at
   least 1.5 Mbps, effective type 4g, save-data off). With the
   flag off there is no chip, no chunk request and no engine
   request: the public launch opens the audited 2D bench.
   The swap happens only at a safe boundary (no active pointer,
   no keypad, drawer, menu or info sheet open, no focused
   input) and the bench snapshot must be identical across it.
   ============================================================ */
(function(){
if(window.__e9pStub)return;window.__e9pStub=true;
var CHUNK="assets/exp/exp9-pilot.js?v=b1015590df";
var KB="243";
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function tester(){
  try{return typeof window.__orbLaunchAllowed==="function"&&window.__orbLaunchAllowed();}
  catch(e){return false;}
}
function choice(){
  try{return localStorage.getItem("orbExp9PilotView");}catch(e){return null;}
}
function goodConnection(){
  try{
    var c=navigator.connection;
    return !!(c&&typeof c.downlink==="number"&&c.downlink>=1.5&&
      c.effectiveType==="4g"&&!c.saveData);
  }catch(e){return false;}
}
var chip=null,loading=false,pointerDown=false,autoTried=false;
document.addEventListener("pointerdown",function(){pointerDown=true;},true);
document.addEventListener("pointerup",function(){pointerDown=false;},true);
document.addEventListener("pointercancel",function(){pointerDown=false;},true);
function snapshot(){
  try{
    var b=LAB_SESSION.bench;
    return JSON.stringify({h:b.h,ix:b.ix,
      rows:b.samples.map(function(s){return s.rows;}),
      finished:!!LAB_SESSION.finished});
  }catch(e){return "";}
}
function safeBoundary(shell){
  if(pointerDown)return false;
  if(shell.querySelector(".ww-keypad.open,.ww-drawer.open,.ww-menu.open,.ww-info.open"))
    return false;
  var ae=document.activeElement;
  if(ae&&(ae.tagName==="INPUT"||ae.tagName==="TEXTAREA"))return false;
  return true;
}
function setChip(text,disabled){
  if(!chip)return;
  chip.textContent=text;chip.disabled=!!disabled;
}
window.__e9pFail=function(msg){
  loading=false;
  if(chip){
    chip.style.display="";
    setChip(msg+" "+L("اضغط للمحاولة تاني","Tap to retry"),false);
    chip.dataset.state="retry";
  }
};
window.__e9pChip=function(){scan();};
function startLoad(shell){
  if(loading)return;
  if(!safeBoundary(shell)){
    setChip(L("لحظة، بنبدّل العرض في وقت آمن من غير ما تضيع قراءاتك",
              "One moment: switching view at a safe point, your readings stay"),true);
    setTimeout(function(){startLoad(shell);},350);
    return;
  }
  loading=true;
  var before=snapshot();
  setChip(L("بيتحمّل العرض ثلاثي الأبعاد، والبنش ثنائي الأبعاد شغال",
            "Loading the 3D view; the 2D bench keeps working"),true);
  var sc=document.createElement("script");
  sc.src=CHUNK;
  var settled=false;
  var to=setTimeout(function(){
    if(settled)return;settled=true;sc.remove();
    window.__e9pFail(L("التحميل أخد وقت طويل واتوقف.",
                       "Loading took too long and was stopped."));
  },30000);
  sc.onload=function(){
    if(settled)return;settled=true;clearTimeout(to);
    loading=false;
    if(chip)chip.style.display="none";
    /* identity guard: the swap must not move any bench state */
    setTimeout(function(){
      if(snapshot()!==before&&window.__ORB_EXP9_PILOT&&
         window.__ORB_EXP9_PILOT.teardown){
        window.__ORB_EXP9_PILOT.teardown();
        window.__e9pFail(L("التبديل اتلغى عشان حالة البنش تفضل زي ما هي.",
                           "The switch was cancelled so the bench state stays exactly as it was."));
      }
    },600);
  };
  sc.onerror=function(){
    if(settled)return;settled=true;clearTimeout(to);sc.remove();
    window.__e9pFail(L("وحدة العرض ثلاثي الأبعاد ما اتحملتش.",
                       "The 3D view module did not load."));
  };
  document.head.appendChild(sc);
}
function ensureChip(scene,shell){
  if(chip&&chip.parentNode===scene)return chip;
  if(chip)chip.remove();
  chip=document.createElement("button");
  chip.type="button";chip.id="e9pOptIn";
  chip.style.cssText="position:absolute;top:8px;inset-inline-end:8px;z-index:8;"
    +"min-height:48px;max-width:min(340px,86%);padding:8px 14px;border-radius:14px;"
    +"border:1px solid rgba(47,212,167,.6);background:rgba(8,24,28,.92);color:#e9f3f0;"
    +"font:inherit;font-weight:700;font-size:.92rem;line-height:1.5;cursor:pointer;"
    +"box-shadow:0 10px 28px rgba(0,0,0,.45)";
  chip.addEventListener("click",function(){
    try{localStorage.setItem("orbExp9PilotView","3d");}catch(e){}
    startLoad(shell);
  });
  scene.appendChild(chip);
  return chip;
}
function scan(){
  var shell=document.querySelector(".ww-shell");
  var scene=document.getElementById("wav9Scene");
  var inExp9=false;
  try{inExp9=typeof curExp!=="undefined"&&curExp&&curExp.n===9;}catch(e){}
  var pilotOn=window.__ORB_EXP9_PILOT&&window.__ORB_EXP9_PILOT.active;
  if(!shell||!scene||!inExp9||!tester()||pilotOn){
    if(chip)chip.style.display="none";
    return;
  }
  ensureChip(scene,shell);
  if(!loading&&chip.dataset.state!=="retry"){
    chip.style.display="";
    setChip(L("جرّب البنش ثلاثي الأبعاد (للمختبرين) · حوالي "+KB+" KB",
              "Try the 3D bench (tester) · about "+KB+" KB"),false);
  }
  /* later visits: auto-load only with a prior 3D choice and
     positive connection evidence; a saved 2D choice is honoured */
  if(!autoTried&&choice()==="3d"&&goodConnection()){
    autoTried=true;
    startLoad(shell);
  }
}
setInterval(scan,500);
scan();
})();
