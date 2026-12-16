"use strict";
/* Two-phase boot split (2026-12-16 slow-connection pass): this fragment is the
   deferred part of s014.js, loaded in phase B at its original boot position so
   every wrapper chain keeps its exact order. The critical part stays in s014.js
   and loads in phase A for first paint. */
const _ooExp2=openExp;
openExp=function(n){_ooExp2(n);try{setExpProg(Math.min(1,(expXpMap[n]||0)/100));}catch(e){}};
const _ocExp2=completeExp;
completeExp=function(exp,score,explain){
  const before=S.xp;
  _ocExp2(exp,score,explain);
  const gp=window.__gainParts||{completion:Math.max(0,S.xp-before),bonus:0,replay:false};
  bumpExpXp(exp.n,gp.completion);
  setExpProg(Math.min(1,(expXpMap[exp.n]||0)/100));
  try{
    const fb=document.getElementById("expFeedback");
    if(fb){
      const thG=(window.__theoryGain&&window.__theoryGain.n===exp.n)?window.__theoryGain.amt:0;
      const teRec=(((S.quiz||{})[exp.n]||{}).bonus||0);
      const teSess=(window.__testGain&&window.__testGain.n===exp.n)?window.__testGain.amt:0;
      const sess=thG+gp.completion+(gp.bonus||0)+teSess;
      const rows=[];
      rows.push('<div class="xrow"><span>'+T("النظرية + فتح المعمل","Theory + opening the lab")+'</span><b>'+(thG?("+"+AR(thG)+" XP"):T("اتحسبت قبل كده","Counted before"))+'</b></div>');
      rows.push(gp.replay
        ?'<div class="xrow"><span>'+T("إعادة لعب: التجربة منجزة من قبل","Replay: experiment already completed")+'</span><b>+'+AR(gp.completion)+' XP</b></div>'
        :'<div class="xrow"><span>'+T("إكمال التجربة: دقة ","Experiment completion: accuracy ")+AR(score)+T("٪","%")+'</span><b>+'+AR(gp.completion)+' XP</b></div>');
      if(gp.improve)rows.push('<div class="xrow"><span>'+T("مكافأة كسر رقمك القياسي في التجربة (أفضل سابق: ","Personal-best improvement bonus (previous best: ")+AR(gp.improveFrom||0)+T("٪)","%)")+'</span><b>+'+AR(gp.improve)+' XP</b></div>');
      if(teRec)rows.push('<div class="xrow"><span>'+T("اختبار التجربة (Bonus)","Experiment test (bonus)")+'</span><b>+'+AR(teRec)+' XP</b></div>');
      if(gp.bonus)rows.push('<div class="xrow"><span>'+T("مكافآت: تحدي اليوم","Bonuses: daily challenge")+'</span><b>+'+AR(gp.bonus)+' XP</b></div>');
      /* insertAdjacentHTML - NEVER fb.innerHTML += here: re-serializing the
         feedback box would destroy the onclick handlers the base completeExp
         just wired onto «إعادة التجربة / التجربة التالية / القائمة», leaving
         the result buttons visible but dead. */
      fb.insertAdjacentHTML("beforeend",'<div class="xpsum"><h4>'+T("ملخص XP: هذه التجربة","XP summary: this experiment")+'</h4>'+rows.join("")
        +'<div class="xrow xtot"><span>'+T("إجمالي ما كسبته في هذه الجلسة","Total earned this session")+'</span><b>+'+AR(sess)+' XP</b></div>'
        +'<div class="xrow"><span>'+T("رصيد XP الكلي الآن","Your total XP balance now")+'</span><b>'+AR(S.xp)+' XP</b></div>'
        +'<div class="xrow"><span>'+T("حالة حلقة هذه التجربة","This experiment's ring")+'</span><b>'+AR(Math.min(100,expXpMap[exp.n]||0))+' / '+AR(100)+' XP</b></div></div>');
    }
  }catch(e){}
};
const _enterOrig=document.getElementById("enterLabBtn").onclick;
document.getElementById("enterLabBtn").onclick=function(){
  /* Defensive wrapper: the read-check, the original handler, and the ring update are
     each isolated: none of them may ever veto the transition into the lab. If the
     original handler throws or the lab still isn't showing, force the lab open here. */
  let n=0,had=true;
  try{n=curExp?curExp.n:0;had=(n&&S.theoryRead&&typeof S.theoryRead.has==="function")?S.theoryRead.has(n):true;}catch(e){}
  let opened=false;
  try{if(_enterOrig)_enterOrig();opened=true;}catch(e){}
  if(!opened||!inLab){try{showExpStep("lab");startLab(curExp);}catch(e){}}
  /* ONE behaviour for «فهمت النظرية» in every experiment: it enters
     the lab AND starts the bench at once. If the lab opened on its
     instructions screen (the first-visit screen with «ابدأ
     التجربة»), press that start button through, so no experiment
     needs a second tap to begin; the instructions stay one tap
     away inside the bench («التعليمات») exactly as before. */
  try{const sb=document.getElementById("labStartBtn");if(sb&&inLab)sb.click();}catch(e){}
  try{const earned=!!(n&&!had&&S.theoryRead&&typeof S.theoryRead.has==="function"&&S.theoryRead.has(n));if(earned)bumpExpXp(n,10);window.__theoryGain={n:n,amt:earned?10:0};}catch(e){}
  /* The ring has ONE meaning on every screen: XP actually earned in this experiment
     out of 100 (theory 10 + completion up to 50 + test up to 40 + replay gains).
     It never shows transient round progress, so it never jumps or drops unexplained. */
  try{setExpProg(Math.min(1,((expXpMap[n]||0))/100));}catch(e){}
};
/* ===== رسوم بيانية إضافية لنظريات كانت بلا جراف، كل منحنى مرسوم من قانونه نفسه ===== */
Object.assign(FIG,{
6:{x:"ρ_body/ρ_water",y:"نسبة الغارق",fn:t=>t,cap:"نسبة الجزء الغارق من جسم طافٍ تساوي نسبة كثافته إلى كثافة الماء تمامًا، خط مستقيم ميله واحد.",capEn:"The submerged fraction of a floating body equals exactly its density ratio to water, a straight line of slope one."},
14:{x:"N·I",y:"B",fn:t=>1-Math.exp(-2.4*t),cap:"شدة مجال المغناطيس الكهربائي تنمو مع (عدد اللفات × التيار) ثم تتشبّع حين يتشبّع القلب الحديدي مغناطيسيًا.",capEn:"Electromagnet field grows with (turns × current), then saturates as the iron core saturates magnetically."},
15:{x:"dΦ/dt",y:"ε",fn:t=>t,cap:"قانون فاراداي: القوة الدافعة المستحثّة تتناسب طرديًا مع معدل تغيّر الفيض، لا مع قيمة الفيض نفسه.",capEn:"Faraday's law: the induced EMF is proportional to the rate of change of flux, not to the flux itself."},
18:{x:"r",y:"E",fn:t=>Math.pow(.22/(.22+t),2),cap:"شدة المجال الكهربائي لشحنة نقطية تتناقص مع مربع المسافة: E = kQ/r².",capEn:"Electric field of a point charge falls with the square of distance: E = kQ/r²."},
19:{kind:"bars",items:[["سخان 2000W × ساعة",1],["لمبة 100W × 10 ساعات",.5]],cap:"الطاقة المستهلكة = القدرة × الزمن: السخان القوي لساعة واحدة يستهلك ضعف لمبة ضعيفة لعشر ساعات.",capEn:"Energy = power × time: a powerful heater for one hour uses twice a weak lamp for ten hours."},
20:{x:"θ",y:"τ",fn:t=>Math.sin(t*Math.PI),cap:"عزم الدوران على ملف في مجال مغناطيسي يتناسب مع sinθ، أقصاه حين يكون مستوى الملف موازيًا للمجال.",capEn:"Torque on a coil in a magnetic field is proportional to sinθ, maximum when the coil plane is parallel to the field."},
24:{x:"ρ_f/ρ_body",y:"W_app/W",fn:t=>1-t,cap:"الوزن الظاهري المغمور = الوزن × (1 − ρ السائل/ρ الجسم): كلما اقتربت الكثافتان ازداد فقدان الوزن.",capEn:"Submerged apparent weight = weight × (1 − ρ_fluid/ρ_body): the closer the densities, the greater the weight loss."},
25:{x:"μ",y:"f₁",fn:t=>Math.sqrt(.15/(.15+t)),cap:"التردد الأساسي للوتر يتناسب عكسيًا مع جذر كتلته الخطية: وتر أسمك بأربعة أضعاف يعني نصف التردد.",capEn:"The string's fundamental frequency is inversely proportional to the square root of its linear density: four times the mass means half the frequency."},
28:{x:"N_s",y:"V_s",fn:t=>t,cap:"جهد خرج المحوّل يتناسب طرديًا مع عدد لفات الثانوي عند ثبات الابتدائي: Vs/Vp = Ns/Np.",capEn:"Transformer output voltage is proportional to the secondary turns at fixed primary: Vs/Vp = Ns/Np."},
34:{x:"B",y:"r",fn:t=>.22/(.22+t),cap:"نصف قطر مسار الإلكترون في مجال مغناطيسي يتناسب عكسيًا مع شدة المجال: r = mv/(eB).",capEn:"The electron's path radius in a magnetic field is inversely proportional to field strength: r = mv/(eB)."},
38:{x:"I_B",y:"I_C",fn:t=>t,cap:"في المنطقة النشطة تيار المجمّع خطي تمامًا في تيار القاعدة: I_C = β·I_B.",capEn:"In the active region the collector current is exactly linear in the base current: I_C = β·I_B."},
41:{x:"r",y:"المعدل",fn:t=>Math.pow(.2/(.2+t),2),cap:"معدل عدّات جايجر من مصدر نقطي يتناقص مع مربع المسافة (قانون التربيع العكسي).",capEn:"Geiger count rate from a point source falls with the square of distance (inverse-square law)."},
49:{x:"λ (خط العرض)",y:"زاوية الميل",fn:t=>Math.atan(2*t)/(Math.PI/2)*1.15,cap:"لنموذج ثنائي القطب الأرضي: tan(زاوية الميل) = 2·tan(خط العرض)، صفر عند الاستواء و90° عند القطب.",capEn:"For the dipole Earth model: tan(dip angle) = 2·tan(latitude), zero at the equator, 90° at the pole."},
50:{x:"I",y:"θ",fn:t=>t,cap:"انحراف الجلفانومتر ذي الملف المتحرك خطي في التيار: θ ∝ I، لهذا تدريجه متساوي الأقسام.",capEn:"Moving-coil galvanometer deflection is linear in current: θ ∝ I, hence its evenly spaced scale."},
56:{x:"T",y:"R",fn:t=>t<.45?.85:.02,cap:"مقاومة الموصل الفائق تسقط فجأة إلى الصفر عند الحرارة الحرجة Tc وتبقى صفرًا تحتها (مع طرد المجال: مايسنر).",capEn:"Superconductor resistance drops abruptly to zero at the critical temperature Tc and stays zero below it (with field expulsion: Meissner)."}
});
renderTheory(document.getElementById("thSearch")?document.getElementById("thSearch").value.trim():"");
setExpProg(0);
