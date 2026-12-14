
"use strict";
/* ================= CATALOG PHYSICS FIXES ================= */
(function(){
  const byN=n=>CATALOG.find(e=>e.n===n);
  // #18: نقطة انعدام المجال لا توجد بين شحنتين مختلفتين (مجالاهما يجمعان) — التصحيح: شحنتان موجبتان
  const e18=byN(18);
  e18.t="خطوط المجال الكهربائي ونقطة التعادل";
  e18.goal="بين شحنتين موجبتين مختلفتي الحجم توجد نقطة واحدة على الخط الواصل بينهما ينعدم عندها المجال تمامًا، لأن الدفعين بيتساووا في اتجاهين متعاكسين. قدّر موضعها — وهتلاحظ إنها دايمًا أقرب للشحنة الأضعف.";
  e18.theory=["خطوط المجال الكهربائي","المجال بين شحنتين موجبتين مختلفتين","نقطة التعادل: تساوي المجالين","المجال يتناسب مع الشحنة ويتناقص مع مربع المسافة"];
  e18.cue="شحنة موجبة كبيرة وشحنة موجبة أصغر على نفس الخط. نقطة انعدام المجال بينهم هتكون فين؟ فكّر: النقطة بتقرب من الشحنة الأضعف لأنها محتاجة قرب أكتر عشان تعادل القوية.";
  // #36: النسبة الحقيقية للانحراف الكبير في رذرفورد ~1/8000 — مدى 0-5٪ كان مضللًا فيزيائيًا
  const e36=byN(36);
  e36.max=0.2;
  e36.cue="معظم جسيمات ألفا هتعدي مستقيمة لأن الذرة فراغ أغلبها. النسبة اللي هتنحرف أكتر من 90 درجة حوالي 1 من كل 8000 جسيم — يعني كام في المية؟ ركّز: النسبة أصغر بكتير مما تقديرك الأول هيقول.";
  e36.goal="نسبة الجسيمات المنحرفة أكثر من 90 درجة (الحقيقة ≈ 0.0125٪).";
  // تلميحات توقع مخصوصة لتجارب الحيود/التداخل بدل النص العام
  const cues={31:"فقاعة صابون مضيئة بضوء أبيض — لون واحد هيبرز أقوى من الباقي حسب سُمك الغشاء. اسحب العلامة لطوله الموجي المتوقع على شريط الألوان.",
   32:"بقعة زيت على مية: الألوان بتتدرج عبر البقعة مع تغيّر السُمك. لون الرتبة التانية هيظهر فين عبر البقعة؟",
   45:"شقان ضيقان متقاربان وضوء أحادي اللون: الهدب المضيئة بتتوزع على الشاشة حوالين هدبة مركزية أسطع واحدة. الهدبة التانية هتكون فين؟",
   46:"محزز حيود فكّك ضوءًا أبيض لطيفه: خط لوني واضح هيظهر عند طول موجي معين — قدّر موضعه على تدريج الأطوال الموجية.",
   51:"بلورة اتعرضت لأشعة سينية: أول قمة حيود حادة (قمة براج الأولى) هتظهر عند أي زاوية 2θ؟",
   53:"فوتونات فردية بتتراكم نقطة نقطة على الشاشة: بعد آلاف الفوتونات، أعلى قمة في النمط النهائي هتتكوّن فين؟",
   54:"شعاع إلكترونات على بلورة رقيقة: حلقات حيود بتتكوّن حوالين المركز. أول حلقة نصف قطرها كام؟"};
  Object.keys(cues).forEach(k=>{const e=byN(+k);if(e)e.cue=cues[k];});
  // #59: نصف قطر حلقة LHC الحقيقي ≈ 4.3 كم — مدى 0–100 متر كان يناقض النظرية تمامًا؛ المدى بقى 0–5000 متر
  const e59=byN(59);
  e59.max=5000;
  e59.cue="مصادم الهدرونات الكبير LHC: حلقة مغناطيسات عملاقة تحت الأرض بتلفّ بروتونات بسرعة قريبة من سرعة الضوء. نصف قطر الحلقة نفسها كام متر؟ فكّر في محيط الحلقة المشهور (حوالي 27 كم) واقسمه على 2π.";
  e59.goal="نصف قطر حلقة مصادم الهدرونات الكبير LHC بالمتر (≈ 4300 م).";
})();

/* ================= DRAW SCENE FIXES (field / drop / liquid) ================= */
const _origDrawScene=drawScene;
drawScene=function(exp,ctx,w,h,anim,guessPct,truePct,reveal){
  if(exp.scene==="field"&&exp.n===49){
    // إبرة ميل مغناطيسية حرة — مشهد مخصوص لتجربة مجال الأرض (مش شحنات)
    ctx.clearRect(0,0,w,h);
    const cx=w/2,cy=110,L=120;
    ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-L-30,cy);ctx.lineTo(cx+L+30,cy);ctx.stroke();
    ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("الأفقي","Horizontal"),cx+L+6,cy-8);
    const ang=(reveal?truePct*anim:.3)*Math.PI/2; // قبل الكشف: ميل ثابت لا يتناسب مع الإجابة حتى لا تتسرب
    ctx.save();ctx.translate(cx,cy);ctx.rotate(ang);
    ctx.fillStyle=C_RED;ctx.beginPath();ctx.moveTo(L,0);ctx.lineTo(-14,-8);ctx.lineTo(-14,8);ctx.fill();
    ctx.fillStyle=C_BLUE;ctx.beginPath();ctx.moveTo(-L,0);ctx.lineTo(14,-8);ctx.lineTo(14,8);ctx.fill();
    ctx.restore();
    ctx.fillStyle=C_INK;ctx.beginPath();ctx.arc(cx,cy,7,0,7);ctx.fill();
    ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";fillCap(ctx,T("إبرة مغناطيسية حرة الحركة رأسيًا — الطرف الأحمر (الشمالي) بيميل لتحت عندنا","A magnetic needle free to move vertically — the red (north) end dips downward here"),cx,30,"center",17,w);
    if(reveal)ctx.fillText(T("زاوية الميل الحقيقية: ","True dip angle: ")+Math.round(truePct*90)+T("° عن الأفقي","° from the horizontal"),cx,196);
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);return;
  }
  if(exp.scene==="field"){
    ctx.clearRect(0,0,w,h);
    const r2=clamp(24*Math.pow((1-truePct)/Math.max(truePct,.05),2/3),10,30);
    ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(120,95,24,0,7);ctx.fill();
    ctx.fillStyle="#e07b39";ctx.beginPath();ctx.arc(w-120,95,r2,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.font="bold 18px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
    ctx.fillText("+",120,102);ctx.fillText("+",w-120,95+r2*.35);
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";
    fillCap(ctx,T("شحنتان موجبتان — نقطة التعادل بينهما، وأقرب للأضعف دائمًا","Two positive charges — the zero point between them, always closer to the weaker"),w/2,30,"center",17,w);
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);return;
  }
  if(exp.scene==="drop"){
    ctx.clearRect(0,0,w,h);
    // ارتفاع العمارة يتناسب مع مربع زمن السقوط (h = ½gt²) — كان خطيًا قبل كده وده غلط فيزيائيًا
    const tSec=exp.min+truePct*(exp.max-exp.min);
    const hReal=4.9*tSec*tSec;
    const hgt=clamp(30+hReal*3.1,44,168),topY=192-hgt;
    ctx.fillStyle="#7d8fa0";ctx.fillRect(36,topY,86,hgt);
    ctx.fillStyle="#aebfca";
    const rows=Math.max(2,Math.round(hgt/30));
    for(let r=0;r<rows;r++)for(let c=0;c<2;c++){const wy=topY+10+r*30;if(wy<176)ctx.fillRect(50+c*38,wy,24,18);}
    ctx.fillStyle="#5b6d77";ctx.fillRect(30,topY-6,98,8);
    const by=reveal?(topY+4)+(anim*anim)*(192-15-(topY+4)):topY+4;
    ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(152,by,11,0,7);ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.5)";ctx.beginPath();ctx.arc(148,by-4,3.5,0,7);ctx.fill();
    ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(24,192);ctx.lineTo(w-24,192);ctx.stroke();
    ctx.fillStyle="#5f7a4a";ctx.fillRect(24,192,w-48,6);
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
    fillCap(ctx,T("كرة بتتساب من سطح عمارة — الشبابيك مرجع بصري لارتفاعها بس","A ball released from a building roof — the windows are only a visual reference for its height"),w-16,22,"right",17,w);
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);return;
  }
  if(exp.scene==="wave"&&exp.n===27){
    // رنين RLC: منحنى التيار ضد التردد وقمته عند تردد الرنين — مش موجة عادية
    ctx.clearRect(0,0,w,h);
    const x0=70,x1=w-50,y0=168,y1=42;
    ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y0);ctx.moveTo(x0,y0);ctx.lineTo(x0,y1);ctx.stroke();
    ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";ctx.fillText(T("التيار","Current"),x0-6,y1+4);
    ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";fillCap(ctx,T("دايرة RLC على التوالي: التيار بيتغيّر مع تردد المصدر — القمة هتظهر فين؟","A series RLC circuit: the current varies with the source frequency — where will the peak appear?"),w-16,24,"right",17,w);
    if(reveal){ctx.strokeStyle=C_RED;ctx.lineWidth=3;ctx.beginPath();
      for(let i=0;i<=60;i++){const p=i/60;const I=Math.exp(-Math.pow((p-truePct)*4.5,2));const x=x0+p*(x1-x0),y=y0-I*(y0-y1)*anim;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();
      ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("عند الرنين: X_L = X_C والممانعة الكلية أصغر ما يمكن","At resonance: X_L = X_C and the total impedance is at its minimum"),320,196);}
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);return;
  }
  if(exp.scene==="scatter"&&exp.n===55){
    // كومبتون: فوتون X يصطدم بإلكترون — مش نواة ذهب
    ctx.clearRect(0,0,w,h);
    const ey=110;
    ctx.strokeStyle="#7a4fd0";ctx.lineWidth=2.5;ctx.beginPath();
    for(let x=30;x<250;x+=4){const y=ey+Math.sin(x/9)*10;x===30?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();
    ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("فوتون X داخل","Incoming X photon"),140,68);
    ctx.fillStyle=C_TEAL;ctx.beginPath();ctx.arc(268,ey,13,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.font="bold 12px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText("e⁻",268,ey+4);
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,T("تصادم فوتون أشعة سينية بإلكترون شبه حر","An X-ray photon colliding with a nearly free electron"),w-16,24,"right",17,w);
    if(reveal){
      const a=-0.55;
      ctx.strokeStyle="#b07fe8";ctx.lineWidth=2.5;ctx.beginPath();
      for(let i=0;i<=44;i++){const d=i*3.4*anim;const x=268+Math.cos(a)*d,y=ey+Math.sin(a)*d+Math.sin(d/13)*8;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();
      ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("فوتون متشتت — موجته أطول","Scattered photon — longer wavelength"),392,44);
      ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(268+70*anim,ey+52*anim,9,0,7);ctx.fill();
      ctx.fillStyle=C_INK;ctx.fillText(T("إلكترون مرتد","Recoiling electron"),338,196);
    }
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);return;
  }
  if(exp.scene==="liquid"&&exp.n===8){
    // اللزوجة: كرة نازلة في أنبوبة زيت بسرعة حدية
    ctx.clearRect(0,0,w,h);
    const tx=270,ty=24,tw=100,th=172;
    ctx.fillStyle="rgba(230,170,60,.35)";ctx.fillRect(tx+3,ty+3,tw-6,th-6);
    ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.strokeRect(tx,ty,tw,th);
    const by=ty+13+(reveal?anim*(truePct*th-13):0);
    ctx.fillStyle="#8a8f96";ctx.beginPath();ctx.arc(tx+tw/2,by,13,0,7);ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.5)";ctx.beginPath();ctx.arc(tx+tw/2-4,by-4,4,0,7);ctx.fill();
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
    fillCap(ctx,T("كرة معدنية نازلة في أنبوبة زيت لزج — هتكون وصلت لفين بعد ٤ ثوانٍ؟","A metal sphere descending in a tube of viscous oil — where will it have reached after 4 seconds?"),w-16,20,"right",17,w);
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);return;
  }
  if(exp.scene==="liquid"&&exp.n===9){
    // ضغط السوائل: نفاث ماء من ثقب قرب قاع الخزان
    ctx.clearRect(0,0,w,h);
    const tx=120,ty=30,tw=240,th=150;
    const wg9=ctx.createLinearGradient(0,ty,0,ty+th);wg9.addColorStop(0,"rgba(90,160,230,.30)");wg9.addColorStop(1,"rgba(25,90,180,.5)");
    ctx.fillStyle=wg9;ctx.fillRect(tx+3,ty+20,tw-6,th-23);
    ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.strokeRect(tx,ty,tw,th);
    ctx.fillStyle="#22303a";ctx.fillRect(tx+tw-4,ty+th-34,10,10);
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
    fillCap(ctx,T("خزان مية وثقب قريب من القاع — النفاث هيوصل لحد فين؟","A water tank with a hole near the bottom — how far will the jet reach?"),w-16,20,"right",17,w);
    ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(24,196);ctx.lineTo(w-24,196);ctx.stroke();
    const hx=tx+tw+4,hy=ty+th-29;
    if(reveal){
      const dist=truePct*(w-38-hx);
      ctx.strokeStyle="rgba(29,111,209,.85)";ctx.lineWidth=3;ctx.beginPath();
      for(let i=0;i<=30;i++){const p=i/30*anim;const x=hx+p*dist;const y=hy+Math.pow(p,2)*(196-hy);i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();
    }
    // محور أرضي مخصص: صفره عند الثقب نفسه ومداه 0–120 سم — نقطة هبوط النفاث وعلامتا التوقع والحقيقة على نفس المقياس بالضبط
    const ax0=hx,ax1=w-38,ay=196;
    ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
    for(let i=0;i<=4;i++){const x=ax0+(ax1-ax0)*i/4;ctx.beginPath();ctx.moveTo(x,ay-4);ctx.lineTo(x,ay+4);ctx.stroke();ctx.fillText(fmtVal(exp.min+(exp.max-exp.min)*i/4,exp.unit),x,ay+16);}
    if(guessPct!=null){const gx=ax0+(ax1-ax0)*guessPct;ctx.fillStyle=C_BLUE;ctx.beginPath();ctx.moveTo(gx,ay-16);ctx.lineTo(gx-7,ay-28);ctx.lineTo(gx+7,ay-28);ctx.fill();ctx.fillRect(gx-1,ay-16,2,12);ctx.fillText(T("تقديرك","Your prediction"),gx,ay-32);}
    if(reveal){const txp=ax0+(ax1-ax0)*truePct;ctx.fillStyle=C_GOOD;ctx.beginPath();ctx.moveTo(txp,ay-16);ctx.lineTo(txp-7,ay-28);ctx.lineTo(txp+7,ay-28);ctx.fill();ctx.fillRect(txp-1,ay-16,2,12);ctx.fillText(T("الحقيقة","The truth"),txp,ay-32);}
    return;
  }
  if(exp.scene==="liquid"&&exp.n===24){
    // الطفو: قطعة خشب طافية — التوقع هو خط سطح الماء على جسم الخشب نفسه، والحقيقة هي
    // نسبة الغمر من ارتفاع القطعة عند الاتزان (كثافة الخشب ÷ كثافة المية)
    ctx.clearRect(0,0,w,h);
    /* the whole tank sits lower than the other liquid scenes: at zero
       submersion the block's top (waterTop − pieceH) must stay BELOW the
       caption row at y=20, so the caption line is never crossed by the wood */
    const tx=170,ty=48,tw=300,th=146;
    const wg24=ctx.createLinearGradient(0,ty,0,ty+th);wg24.addColorStop(0,"rgba(90,160,230,.30)");wg24.addColorStop(1,"rgba(25,90,180,.5)");
    ctx.fillStyle=wg24;ctx.fillRect(tx+3,ty+34,tw-6,th-37);
    ctx.fillStyle="rgba(255,255,255,.35)";
    for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(tx+40+i*38,ty+th-14-((i*29)%70),2.6,0,7);ctx.fill();}
    ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.strokeRect(tx,ty,tw,th);
    const waterTop=ty+34,pieceH=44,pieceW=76,px=w/2-pieceW/2;
    // قبل الكشف القطعة قاعدة عند عمق تقديرك بالظبط؛ وفي الكشف بتنزل لعمق اتزانها الحقيقي
    const f24=reveal?anim*truePct:(guessPct!=null?guessPct:0);
    const py=waterTop-pieceH*(1-f24);
    ctx.fillStyle="#9c6b34";ctx.fillRect(px,py,pieceW,pieceH);
    ctx.fillStyle="rgba(0,0,0,.18)";ctx.fillRect(px,py+pieceH-13,pieceW,13);
    ctx.strokeStyle="#5f3d17";ctx.lineWidth=2;ctx.strokeRect(px,py,pieceW,pieceH);
    ctx.beginPath();ctx.moveTo(px,py+14);ctx.lineTo(px+pieceW,py+14);ctx.moveTo(px,py+29);ctx.lineTo(px+pieceW,py+29);ctx.stroke();
    // خط سطح الماء الحقيقي ممتد على عرض الحوض — بيقطع الخشب عند نسبة الغمر
    ctx.strokeStyle="rgba(255,255,255,.65)";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(tx+2,waterTop);ctx.lineTo(tx+tw-2,waterTop);ctx.stroke();
    if(!reveal&&guessPct!=null){
      ctx.save();ctx.setLineDash([7,5]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2.5;
      ctx.beginPath();ctx.moveTo(tx+6,waterTop);ctx.lineTo(tx+tw-6,waterTop);ctx.stroke();ctx.restore();
      ctx.fillStyle=C_BLUE;ctx.font="bold 12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";
      ctx.fillText(T("خط الماء على الخشب = تقديرك","The waterline on the wood = your prediction"),tx+10,waterTop-10);
    }
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
    fillCap(ctx,T("قطعة خشب طافية على المية — هتغوص قد إيه من ارتفاعها لحد ما تتوازن؟","A piece of wood floating on water — how much of its height will sink before it settles?"),w-16,20,"right",17,w);
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);return;
  }
  if(exp.scene==="liquid"){
    ctx.clearRect(0,0,w,h);
    const tx=170,ty=26,tw=300,th=170,midX=w/2;
    const wg=ctx.createLinearGradient(0,ty,0,ty+th);wg.addColorStop(0,"rgba(90,160,230,.30)");wg.addColorStop(1,"rgba(25,90,180,.5)");
    ctx.fillStyle=wg;ctx.fillRect(tx+3,ty+34,tw-6,th-37);
    ctx.fillStyle="rgba(255,255,255,.35)";
    for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(tx+40+i*38,ty+th-14-((i*29)%70),2.6,0,7);ctx.fill();}
    ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.strokeRect(tx,ty,tw,th);
    ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(tx+2,ty+34);ctx.lineTo(tx+tw-2,ty+34);ctx.stroke();
    // ارتفاع المكعب 34px وسطح الماء عند ty+34: كسر الغمر من ارتفاع المكعب نفسه = f بالضبط (cy = سطح الماء − 34 + 34f)
    const cy=(ty+34)-34+34*(reveal?anim*truePct:0);
    // لون المكعب ولمعته بيعبّروا عن مادته: خفيف وخشبي فاتح، أو تقيل ومعدني غامق — عشان التوقع يبقى مبني على قراءة المشهد
    ctx.fillStyle=truePct<.34?"#c9a35f":truePct<.67?"#9c6b34":"#5f6b73";
    ctx.fillRect(midX-32,cy,64,34);
    ctx.fillStyle="rgba(0,0,0,.18)";ctx.fillRect(midX-32,cy+22,64,12);
    if(truePct>=.67){ctx.fillStyle="rgba(255,255,255,.35)";ctx.fillRect(midX-26,cy+5,20,7);}
    ctx.strokeStyle="#46525a";ctx.lineWidth=2;ctx.strokeRect(midX-32,cy,64,34);
    ctx.beginPath();ctx.moveTo(midX-32,cy+11);ctx.lineTo(midX+32,cy+11);ctx.moveTo(midX-32,cy+23);ctx.lineTo(midX+32,cy+23);ctx.stroke();
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
    fillCap(ctx,T("حوض مية وجسم بينزل فيه — بص على مادة الجسم ولمعته، مفيش تدريج على الحوض","A water tank and a body sinking in it — look at the body's material and sheen; there are no graduations on the tank"),w-16,20,"right",17,w);
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);return;
  }
  _origDrawScene(exp,ctx,w,h,anim,guessPct,truePct,reveal);
};

/* ================= RESULT NOTES: the physics point of each marker experiment ================= */
const MARKER_NOTES={
5:"القانون الحاكم: ΔL = α·L₀·ΔT — التمدد خطي مع الحرارة والطول الأصلي، وعشان كده بيبان على الأطوال الكبيرة بس.",
6:"النسبة الغارقة من أي جسم طافٍ = كثافته ÷ كثافة المية بالظبط (ρ = m/V مع قاعدة أرخميدس).",
8:"الكرة وصلت لسرعة حدية: قوة ستوكس 6πηrv بقت تساوي الوزن ناقص الطفو، فبطلت تتسارع.",
9:"سرعة النفاث من توريشيلي v = √(2gh) — نفس سرعة سقوط حر من نفس الارتفاع، والضغط P = ρgh.",
16:"بعد ثابت زمني واحد RC، جهد المكثف = 63٪ من البطارية بالظبط: V = V₀(1 − e^(−t/RC)) — المنحنى أسي مش خطي.",
18:"نقطة التعادل تحقق Q₁/x² = Q₂/(d−x)² — وهي دايمًا أقرب للشحنة الأضعف. وبين شحنتين مختلفتي الإشارة لا توجد نقطة انعدام بينهما أصلًا.",
21:"T = 2π√(L/g): الزمن بيتبع جذر الطول — أربعة أضعاف الطول = ضعف الزمن بس، والكتلة لا تدخل في القانون أصلًا.",
22:"h = ½gt²: المسافة تربيعية في الزمن — دي أهم نقطة في السقوط الحر، وارتفاع العمارة في المشهد نفسه اتبنى بالقانون ده.",
24:"عند الطفو والاتزان: النسبة الغارقة من ارتفاع الجسم = كثافته ÷ كثافة المية بالظبط — قوة الطفو (وزن المية المزاحة) بتساوي وزن الجسم، فكل ما الخشب بقى أخف غاص أقل.",
25:"f₁ = v/(2L) مع v = √(T/μ): الوتر الأسمك (μ أكبر) تردده أقل، والشد الأقوى بيرفع النغمة.",
27:"عند الرنين X_L = X_C وتردده f₀ = 1/(2π√(LC)) — الممانعة الكلية أصغر ما يمكن والتيار أقصى ما يمكن.",
34:"r = mv/(eB): المجال الأقوى أو السرعة الأقل = انحناء أحدّ ونصف قطر أصغر — ومن r بنحسب e/m.",
36:"الحقيقة ≈ 1 من كل 8000 جسيم (0.0125٪) — رذرفورد نفسه قال إن الارتداد كان كقذيفة ضربت منديلًا ورجعت. الذرة فراغ ساحق ونواة متناهية الصغر.",
39:"مقاومة LDR بتنهار أسيًا تقريبًا مع شدة الضوء: من ميجا أوم في الضلمة لكيلو أومات قليلة في نور الأوضة.",
49:"زاوية ميل المجال الأرضي في مصر ≈ +45° — صفر عند خط الاستواء المغناطيسي و90° عند القطب، وبتزيد مع خط العرض.",
50:"انحراف الجلفانومتر يتناسب خطيًا مع التيار: النسبة من التدريج = التيار ÷ تيار الانحراف الكامل (30 من 50 ميكرو أمبير = 60٪).",
55:"انزياح كومبتون عند 90° ثابت كوني: Δλ = h/(mₑc) = 2.43 بيكومتر — لا يعتمد على المادة ولا على الطول الموجي الأصلي.",
57:"قطر الذرة النموذجي 1–3 أنجستروم، وتيار النفق I ∝ e^(−2κd) بيخلي STM يحس بفرق ارتفاع أقل من ذرة.",
59:"r = p/(qB): كل ما زخم الجسيم زاد، صعُب ثنيه واحتاج نصف قطر أكبر — عشان كده المسرعات العملاقة حلقية وضخمة."};
const MARKER_NOTES_EN={
5:"The governing law: ΔL = α·L₀·ΔT — expansion is linear in temperature and in the original length, which is why it only shows up over large lengths.",
6:"The submerged fraction of any floating body = its density ÷ the density of water, exactly (ρ = m/V together with Archimedes' principle).",
8:"The sphere reached a terminal velocity: the Stokes drag 6πηrv came to equal weight minus buoyancy, so it stopped accelerating.",
9:"The jet's speed from Torricelli v = √(2gh) — the same as free fall from the same height, and the pressure is P = ρgh.",
16:"After one time constant RC, the capacitor's voltage is exactly 63% of the battery's: V = V₀(1 − e^(−t/RC)) — the curve is exponential, not linear.",
18:"The zero point satisfies Q₁/x² = Q₂/(d−x)² — and it is always closer to the weaker charge. Between two charges of opposite sign there is no zero point between them at all.",
21:"T = 2π√(L/g): the period follows the square root of the length — four times the length means only twice the period, and mass does not enter the law at all.",
22:"h = ½gt²: distance is quadratic in time — the key point in free fall, and the building in the scene itself was built with this law.",
24:"In floating equilibrium, the submerged fraction of the body's height = its density ÷ the density of water, exactly — the buoyancy force (the displaced water's weight) equals the body's weight, so the lighter the wood, the less it sinks.",
25:"f₁ = v/(2L) with v = √(T/μ): a thicker string (larger μ) has a lower frequency, and stronger tension raises the pitch.",
27:"At resonance X_L = X_C and the frequency is f₀ = 1/(2π√(LC)) — the total impedance is at its minimum and the current at its maximum.",
34:"r = mv/(eB): a stronger field or a lower speed means a sharper curve and a smaller radius — and from r we compute e/m.",
36:"The truth ≈ 1 in every 8000 particles (0.0125%) — Rutherford himself said the rebound was like a shell striking a tissue and bouncing back. The atom is overwhelmingly empty space with a minuscule nucleus.",
39:"An LDR's resistance collapses almost exponentially with light intensity: from megaohms in darkness to a few kiloohms in room light.",
49:"The dip angle of Earth's field in Egypt ≈ +45° — zero at the magnetic equator and 90° at the pole, growing with latitude.",
50:"A galvanometer's deflection is linearly proportional to the current: the fraction of full scale = the current ÷ the full-scale current (30 of 50 microamperes = 60%).",
55:"The Compton shift at 90° is a cosmic constant: Δλ = h/(mₑc) = 2.43 picometres — it depends neither on the material nor on the original wavelength.",
57:"A typical atomic diameter is 1–3 ångströms, and the tunnelling current I ∝ e^(−2κd) lets the STM sense height differences smaller than one atom.",
59:"r = p/(qB): the higher a particle's momentum, the harder it is to bend and the larger the radius it needs — which is why giant accelerators are circular and huge."};
const _origComplete=completeExp;
completeExp=function(exp,score,explain){
  const note=(LANG==="en"?MARKER_NOTES_EN:MARKER_NOTES)[exp.n];
  _origComplete(exp,score,note?explain+"<br><b>"+T("القانون اللي كان بيحكم الجولة:","The law that governed the round:")+"</b> "+note:explain);
};

/* ================= THEORY RENDERING (screen + runner + print) ================= */
/* ================= THEORY FIGURES: official-style graphs & diagrams (SVG, drawn from the laws themselves) ================= */
const FIG={
1:{x:"in",y:"cm",fn:t=>t,cap:"العلاقة بين البوصة والسنتيمتر خطية وتمر بالأصل: كل بوصة تساوي 2.54 سم بالضبط، فالتحويل ضرب في ثابت واحد.",capEn:"The inch–centimetre relation is linear through the origin: 1 in = 2.54 cm exactly, so conversion is a single multiplication."},
2:{x:"x",y:"T",fn:t=>Math.exp(-2.6*t),cap:"توزيع درجة الحرارة على طول قضيب يُسخّن من طرفه: الأعلى عند المصدر ويتناقص تدريجيًا بلا قفزات حادة.",capEn:"Temperature profile along a rod heated at one end: highest at the source, decaying smoothly with no sharp jumps."},
3:{kind:"bars",items:[["Fe حديد",1],["Al ألومنيوم",.48],["H₂O ماء",.11]],cap:"نفس الطاقة Q ونفس الكتلة m: الزيادة في درجة الحرارة ΔT تتناسب عكسيًا مع الحرارة النوعية c — الحديد يسخن نحو 9 أضعاف الماء.",capEn:"Same energy Q and same mass m: ΔT is inversely proportional to specific heat c — iron heats about 9 times more than water."},
4:{x:"t",y:"x",fn:t=>Math.sqrt(t),cap:"موضع جبهة الحرارة يتقدم مع جذر الزمن √t (قانون الانتشار): سريع في البداية ثم يتباطأ باستمرار.",capEn:"The heat-front position advances as √t (diffusion law): fast at first, then ever slower."},
5:{x:"ΔT",y:"ΔL",fn:t=>t,cap:"التمدد الطولي يتناسب خطيًا مع فرق الحرارة في المدى الحراري المعتاد: ΔL = αL₀ΔT.",capEn:"Linear expansion is proportional to the temperature change in the usual range: ΔL = αL₀ΔT."},
8:{x:"t",y:"v",fn:t=>1-Math.exp(-3*t),cap:"سرعة الكرة في السائل اللزج تقترب من السرعة الحدية أسيًا ثم تثبت — لا تتسارع إلى ما لا نهاية.",capEn:"The sphere's speed in a viscous liquid approaches the terminal velocity exponentially, then stays constant."},
9:{x:"x",y:"y",fn:t=>4*t*(1-t)*.92,cap:"مسار نفاث الماء من ثقب الخزان قوس قطع مكافئ: سرعة الخروج من توريشيلي v = √(2gh) ثم الجاذبية ترسم القوس.",capEn:"The water jet follows a parabolic arc: exit speed from Torricelli v = √(2gh), then gravity draws the arc."},
10:{x:"V",y:"P",fn:t=>1/(1+2.5*t),cap:"قانون بويل عند ثبات الحرارة: الضغط يتناسب عكسيًا مع الحجم، فالمنحنى قطع زائد وحاصل PV ثابت.",capEn:"Boyle's law at constant temperature: pressure is inversely proportional to volume — a hyperbola with PV constant."},
11:{x:"I",y:"V",fn:t=>t,cap:"قانون أوم للمقاوم الأومي: خط مستقيم ميله هو المقاومة R نفسها (V = IR).",capEn:"Ohm's law for an ohmic resistor: a straight line whose slope is the resistance R itself (V = IR)."},
13:{x:"r",y:"B",fn:t=>1/(1+3*t),cap:"شدة المجال حول سلك مستقيم تتناقص مع البعد كـ 1/r (قانون أمبير: B = μ₀I/2πr) — لا مع مربع البعد.",capEn:"Field strength around a straight wire falls as 1/r (Ampère: B = μ₀I/2πr) — not as 1/r²."},
16:{x:"t",y:"V_C",fn:t=>1-Math.exp(-2.2*t),hline:.632,cap:"شحن المكثف عبر مقاومة: بعد ثابت زمني واحد (t = RC) يبلغ الجهد 63.2٪ من جهد البطارية، ويقترب من الكامل أسيًا.",capEn:"Capacitor charging through a resistor: after one time constant (t = RC) the voltage reaches 63.2% of the battery voltage, approaching full charge exponentially."},
21:{x:"L",y:"T",fn:t=>Math.sqrt(t),cap:"زمن ذبذبة البندول يتناسب مع جذر طول الخيط: T = 2π√(L/g) — أربعة أضعاف الطول تعني ضعف الزمن فقط.",capEn:"The pendulum period grows as the square root of length: T = 2π√(L/g) — four times the length means only twice the period."},
22:{x:"t",y:"h",fn:t=>t*t,cap:"مسافة السقوط الحر تنمو مع مربع الزمن: h = ½gt² — الجسم يقطع في الثانية الثانية ثلاثة أضعاف ما قطعه في الأولى.",capEn:"Free-fall distance grows with the square of time: h = ½gt² — the body covers three times more in the second second than in the first."},
26:{x:"f",y:"X",fn:t=>t,fn2:t=>1/(1+3*t),l1:"X_L (ملف)",l2:"X_C (مكثف)",cap:"الممانعة الحثية X_L = 2πfL ترتفع مع التردد، والسعوية X_C = 1/(2πfC) تهبط — سلوكان متعاكسان تمامًا.",capEn:"Inductive reactance X_L = 2πfL rises with frequency while capacitive reactance X_C = 1/(2πfC) falls — exactly opposite behaviour."},
27:{x:"f",y:"I",fn:t=>1/(1+Math.pow((t-.5)/.09,2)),cap:"منحنى الرنين في دائرة RLC: التيار يبلغ ذروته الحادة عند تردد الرنين f₀ = 1/(2π√(LC)).",capEn:"Resonance curve of an RLC circuit: the current peaks sharply at f₀ = 1/(2π√(LC))."},
29:{x:"V",y:"I",fn:t=>t<.45?.02:.02+.95*Math.pow((t-.45)/.55,3),cap:"منحنى الدايود: لا تيار يُذكر قبل جهد العتبة (~0.7 V للسيليكون)، ثم يرتفع التيار أسيًا بعدها.",capEn:"Diode characteristic: negligible current below the threshold (~0.7 V for silicon), then an exponential rise."},
33:{x:"f",y:"KE_max",fn:t=>t<.35?0:(t-.35)/.65*.92,vline:.35,cap:"الطاقة الحركية القصوى للإلكترونات المنبعثة خطية في تردد الضوء، ولا انبعاث أصلًا تحت التردد الحدي f₀ (معادلة أينشتاين).",capEn:"Maximum kinetic energy of emitted electrons is linear in light frequency, with no emission below the threshold f₀ (Einstein's equation)."},
35:{x:"V",y:"I",fn:t=>.12+.6*((t*3)%1),cap:"منحنى فرانك–هيرتز: التيار يصعد ثم يهبط فجأة عند 4.9 V ومضاعفاتها (9.8، 14.7) — دليل تكميم مستويات الطاقة.",capEn:"Franck–Hertz curve: the current rises then drops suddenly at 4.9 V and its multiples (9.8, 14.7) — evidence of quantized energy levels."},
36:{x:"θ",y:"dN/dΩ",fn:t=>Math.pow(1/(.3+t),2)/11,cap:"توزيع تشتت رذرفورد: الغالبية العظمى تمر بزوايا صغيرة، والزوايا الكبيرة نادرة جدًا (∝ 1/sin⁴(θ/2)) — نحو 1 من 8000 فقط ترتد أكثر من 90°.",capEn:"Rutherford scattering distribution: most particles pass at small angles; large angles are extremely rare (∝ 1/sin⁴(θ/2)) — only about 1 in 8000 rebounds beyond 90°."},
37:{kind:"levels",cap:"مستويات طاقة ذرة الهيدروجين: E_n = −13.6/n² eV — تتقارب كلما ارتفعت، والفوتون المنبعث طاقته فرق مستويين بالضبط.",capEn:"Hydrogen energy levels: E_n = −13.6/n² eV — they crowd together as n grows; the emitted photon carries exactly the level difference."},
39:{x:"شدة الضوء",y:"R",fn:t=>.04+.92*Math.pow(1-t,1.6),cap:"مقاومة الـLDR تنهار مع شدة الضوء: من مرتبة الميجا أوم في الظلام إلى كيلو أومات قليلة في الإضاءة القوية.",capEn:"LDR resistance collapses with light intensity: from megaohms in darkness to a few kilohms in bright light."},
40:{x:"θ",y:"I",fn:t=>Math.pow(Math.cos(t*Math.PI/2),2),cap:"قانون مالوس: I = I₀cos²θ — عند 45° تنفذ نصف الشدة بالضبط، وعند 90° تنعدم تمامًا.",capEn:"Malus's law: I = I₀cos²θ — exactly half the intensity at 45°, and zero at 90°."},
42:{x:"t",y:"N",fn:t=>Math.exp(-2.2*t),hline:.5,cap:"الاضمحلال الإشعاعي أسي: N = N₀e^(−λt) — في كل عمر نصف يتنصف العدد المتبقي مهما كانت قيمته.",capEn:"Radioactive decay is exponential: N = N₀e^(−λt) — the remaining number halves in every half-life, whatever its value."},
43:{x:"A",y:"B/A",fn:t=>(1-Math.exp(-4.5*t))*(1-.28*t),cap:"طاقة الربط لكل نيوكليون تبلغ ذروتها الدقيقة عند النيكل-62 وبجواره الحديد-56 (~8.8 MeV): الأخف يكسب بالاندماج والأثقل بالانشطار، وكلاهما نحو منطقة الحديد.",capEn:"Binding energy per nucleon peaks strictly at nickel-62, with iron-56 just beside it (~8.8 MeV): lighter nuclei gain by fusion, heavier ones by fission, both toward the iron region."},
44:{kind:"bars",items:[["ألفا α",.05],["بيتا β",.35],["جاما γ",1]],cap:"قدرة الاختراق النسبية: ألفا توقفها ورقة، وبيتا يوقفها معدن رفيع، وجاما تخترق وتحتاج رصاصًا سميكًا لتوهينها.",capEn:"Relative penetrating power: alpha is stopped by paper, beta by thin metal, gamma penetrates and needs thick lead to attenuate."},
45:{x:"y",y:"I",fn:t=>Math.max(0,Math.pow(Math.cos((t-.5)*Math.PI*6),2)*(1-Math.pow(Math.abs(t-.5)*1.7,2))),cap:"نمط تداخل الشق المزدوج: هدب منتظمة العرض Δy = λL/d تحت غلاف الشق الواحد، وقمة مركزية هي الأعلى.",capEn:"Double-slit interference pattern: evenly spaced fringes Δy = λL/d under a single-slit envelope, with the central maximum highest."},
46:{kind:"lines",items:[[.1,"#7a4fd0","410"],[.26,"#1d6fd1","434"],[.48,"#3fae5a","546"],[.66,"#e0b400","578"],[.88,"#d3382c","656"]],cap:"خطوط طيف انبعاث نموذجية (نانومتر): لكل عنصر بصمة خطية عند أطوال موجية محددة يقيسها المطياف بدقة.",capEn:"Typical emission spectral lines (nm): every element has a line fingerprint at exact wavelengths that the spectrometer measures."},
51:{x:"2θ",y:"I",fn:t=>.9*Math.exp(-Math.pow((t-.24)/.022,2))+.55*Math.exp(-Math.pow((t-.5)/.022,2))+.35*Math.exp(-Math.pow((t-.77)/.022,2)),cap:"نمط حيود الأشعة السينية: قمم حادة عند زوايا براج فقط (2d sinθ = nλ) — بصمة مميزة لكل بنية بلورية.",capEn:"X-ray diffraction pattern: sharp peaks only at Bragg angles (2d sinθ = nλ) — a fingerprint of each crystal structure."},
52:{x:"t",y:"N",fn:t=>Math.exp(-2.2*t),hline:.5,cap:"اضمحلال الكربون-14 بعمر نصف 5730 سنة: من النسبة المتبقية يُقرأ عمر العينة — الربع يعني عمرين نصفيين (11460 سنة).",capEn:"Carbon-14 decay with a 5730-year half-life: the remaining fraction gives the sample's age — one quarter means two half-lives (11,460 years)."},
53:{x:"y",y:"N",fn:t=>Math.max(0,Math.pow(Math.cos((t-.5)*Math.PI*6),2)*(1-Math.pow(Math.abs(t-.5)*1.7,2))),cap:"تراكم فوتونات منفردة واحدًا بعد الآخر يبني نمط التداخل نفسه: كل فوتون نقطة، والمجموع موجة الاحتمالات.",capEn:"Accumulated single photons, one at a time, build the same interference pattern: each photon is a dot, the total is the probability wave."},
54:{kind:"rings",cap:"حلقات حيود الإلكترونات على بلورة متعددة التبلور: كل حلقة توافق عائلة مستويات ذرية، ونصف قطرها يقيس طول موجة دي برولي λ = h/p.",capEn:"Electron diffraction rings from a polycrystal: each ring matches a family of atomic planes, and its radius measures the de Broglie wavelength λ = h/p."},
55:{x:"θ",y:"Δλ",fn:t=>(1-Math.cos(t*Math.PI))/2,cap:"انزياح كومبتون Δλ = (h/mₑc)(1 − cosθ): صفر في التشتت الأمامي، ويساوي 2.43 pm عند 90°، ويتضاعف عند الارتداد الكامل.",capEn:"Compton shift Δλ = (h/mₑc)(1 − cosθ): zero in forward scattering, 2.43 pm at 90°, and double in full backscattering."},
57:{x:"x",y:"h",fn:t=>(t>.44&&t<.56)?.85:.14,cap:"خط مسح STM فوق ذرة واحدة: بروز بارتفاع 1–3 أنجستروم فقط، وتيار النفق الأسي يجعل هذا البروز الصغير قابلًا للرسم بدقة.",capEn:"STM line scan over a single atom: a bump only 1–3 Å high, yet the exponential tunnelling current makes it precisely mappable."},
58:{x:"λ",y:"A",fn:t=>Math.exp(-Math.pow((t-.42)/.13,2)),cap:"رنين البلازمون السطحي لجسيمات ذهب ~20 نانومتر يمتص الأخضر بقوة، فيظهر المحلول بالأحمر الياقوتي المتمم.",capEn:"Surface plasmon resonance of ~20 nm gold particles absorbs green strongly, so the solution appears in the complementary ruby red."},
59:{x:"p",y:"r",fn:t=>t,cap:"نصف قطر انحناء الجسيم في مجال مغناطيسي: r = p/(qB) — زخم أعلى يعني مسارًا أقرب للاستقامة ومسرّعًا أكبر.",capEn:"Radius of curvature in a magnetic field: r = p/(qB) — higher momentum means a straighter path and a larger accelerator."},
6:{kind:"bars",items:[["خشب 0.5",.5],["بلاستيك 0.8",.8],["ثلج 0.92",.92]],cap:"نسبة الغمر عند الطفو = كثافة الجسم ÷ كثافة الماء بالضبط (أرخميدس): الخشب نصفه غارق، والثلج 92٪ منه تحت السطح — وده سر الجبال الجليدية.",capEn:"The submerged fraction when floating equals body density ÷ water density exactly (Archimedes): wood sits half-submerged, ice 92% below the surface — the secret of icebergs."},
7:{x:"r",y:"h",fn:t=>Math.min(1,.18/(.18+t)),cap:"الارتفاع الشعري h = 2γ·cosθ/(ρgr) يتناسب عكسيًا مع نصف قطر الأنبوبة: أنبوبة أرفع بعشر مرات تعني ماءً أعلى بعشر مرات.",capEn:"Capillary rise h = 2γ·cosθ/(ρgr) is inversely proportional to the tube radius: a ten-times thinner tube lifts the water ten times higher."},
12:{kind:"sp",cap:"التوالي: المصباحان في مسار واحد — نفس التيار يمر فيهما، والجهد يتوزع، والمقاومة المكافئة R₁+R₂. التوازي: كل مصباح على فرع مستقل بجهد البطارية كاملًا، والتيار يتوزع، والمكافئة أصغر من أصغر مقاومة.",capEn:"Series: both lamps on one single path — the same current passes through both, the voltage is shared, and the equivalent resistance is R₁+R₂. Parallel: each lamp on its own branch with the full battery voltage, the current splits, and the equivalent is smaller than the smallest resistance."},
14:{x:"N",y:"B",fn:t=>t,cap:"شدة مجال المغناطيس الكهربائي تتناسب مع عدد اللفات × التيار (B ∝ NI) قبل تشبّع القلب الحديدي: مضاعفة اللفات تضاعف قوة الرفع تقريبًا.",capEn:"An electromagnet's field is proportional to turns × current (B ∝ NI) before the iron core saturates: doubling the turns roughly doubles the lifting force."},
15:{x:"dΦ/dt",y:"ε",fn:t=>t,cap:"قانون فاراداي: القوة الدافعة المستحثة ε تساوي معدل تغيّر الفيض المغناطيسي — مغناطيس أسرع يعني فيضًا يتغير أسرع وتيارًا أكبر، ومغناطيس ثابت يعني صفرًا.",capEn:"Faraday's law: the induced EMF ε equals the rate of change of magnetic flux — a faster magnet means faster flux change and a bigger current; a stationary magnet means zero."},
17:{kind:"bars",items:[["داخل 5A",1],["فرع ١ — 2A",.4],["فرع ٢ — 3A",.6]],cap:"قانون كيرشوف للعقدة: التيار الداخل (5A) يتوزع على الفروع بحيث يساوي مجموع الخارج بالضبط (2 + 3) — الشحنة لا تُخلق ولا تتراكم عند العقدة.",capEn:"Kirchhoff's junction rule: the incoming current (5 A) splits so that the outgoing sum matches exactly (2 + 3) — charge is neither created nor stored at a node."},
18:{x:"r",y:"E",fn:t=>Math.pow(1/(1+2.2*t),2),cap:"شدة المجال الكهربائي لشحنة نقطية تتناقص مع مربع البعد: E = kQ/r² — مضاعفة البعد تُنقص المجال لأربعة أضعاف، وده اللي بيحدد موضع نقطة التعادل قرب الشحنة الأضعف.",capEn:"The field of a point charge falls with the square of distance: E = kQ/r² — doubling the distance quarters the field, which is what places the neutral point near the weaker charge."},
19:{kind:"bars",items:[["سخان 2000W × ساعة",1],["لمبة 100W × 10 ساعات",.5]],cap:"الطاقة المستهلكة = القدرة × الزمن (E = P·t): السخان استهلك 2000 واط·ساعة واللمبة 1000 فقط، رغم أنها اشتغلت عشر مرات أطول — القدرة غلبت الزمن.",capEn:"Energy used = power × time (E = P·t): the heater used 2000 Wh and the lamp only 1000 Wh, although it ran ten times longer — power beat time."},
20:{x:"θ",y:"τ",fn:t=>Math.sin(t*Math.PI),cap:"عزم الدوران على ملف المحرك τ = NIAB·sinθ: أقصى قيمة عندما يكون مستوى الملف موازيًا للمجال، وصفر عندما يكون عموديًا عليه — والمبدّل يعكس التيار كل نصف لفة ليستمر الدوران.",capEn:"Torque on the motor coil τ = NIAB·sinθ: maximum when the coil plane is parallel to the field, zero when perpendicular — the commutator reverses the current every half-turn to keep it spinning."},
23:{kind:"bars",items:[["تلج",1],["خشب",.45],["سجادة خشنة",.12]],cap:"مسافة توقف الجسم المنزلق تتناسب عكسيًا مع معامل الاحتكاك μ: السجادة الخشنة توقف الصندوق في مسافة أقصر بكثير من التلج شبه العديم الاحتكاك.",capEn:"A sliding body's stopping distance is inversely proportional to the friction coefficient μ: the rough carpet stops the box in a far shorter distance than near-frictionless ice."},
24:{x:"ρ/ρماء",y:"٪ الغارق",fn:t=>t,cap:"عند الطفو المتزن: نسبة الجزء الغارق من الجسم تساوي نسبة كثافته لكثافة الماء خطيًا — جسم كثافته 60٪ من الماء يغوص 60٪ من ارتفاعه.",capEn:"In floating equilibrium, the submerged fraction equals the ratio of the body's density to water's, linearly — a body at 60% of water's density sinks 60% of its height."},
25:{x:"L",y:"f",fn:t=>Math.min(1,.3/(.3+t)),cap:"تردد النغمة الأساسية للوتر f = (1/2L)·√(T/μ) يتناسب عكسيًا مع طوله: وتر أقصر للنصف يعني ترددًا مضاعفًا (أوكتاف أعلى).",capEn:"A string's fundamental frequency f = (1/2L)·√(T/μ) is inversely proportional to its length: half the length means double the frequency (one octave up)."},
28:{x:"Ns/Np",y:"Vs",fn:t=>t,cap:"جهد خرج المحول يتناسب خطيًا مع نسبة اللفات: Vs = Vp × (Ns/Np) — خمسة أضعاف اللفات تعني خمسة أضعاف الجهد (محول رافع).",capEn:"A transformer's output voltage is linear in the turns ratio: Vs = Vp × (Ns/Np) — five times the turns means five times the voltage (a step-up transformer)."},
30:{kind:"logic",cap:"جداول الحقيقة للبوابات الأساسية: AND لا يخرج 1 إلا إذا كان المدخلان 1، وOR يخرج 1 إذا كان أي مدخل 1، وXOR يخرج 1 إذا اختلف المدخلان — ومن تركيبها تُبنى الدوائر الرقمية كلها.",capEn:"Truth tables of the basic gates: AND outputs 1 only when both inputs are 1, OR outputs 1 when any input is 1, and XOR outputs 1 when the inputs differ — every digital circuit is built from composing these."},
31:{x:"سمك الغشاء",y:"I المنعكسة",fn:t=>.5+.5*Math.cos(t*Math.PI*6),cap:"شدة الضوء المنعكس عن غشاء رقيق تتناوب مع سمكه: كلما زاد السمك بمقدار λ/(2n) تكرر اللون نفسه — ولهذا تتلون فقاعة الصابون وبقعة الزيت بألوان متتابعة.",capEn:"Light reflected from a thin film oscillates in intensity as the thickness grows: every extra λ/(2n) of thickness repeats the same colour — which is why soap bubbles and oil slicks show ordered colour bands."},
32:{x:"m",y:"r",fn:t=>Math.sqrt(t),cap:"نصف قطر حلقات نيوتن يكبر مع جذر رتبة الحلقة: r_m = √(mλR) — الحلقات تتقارب كلما ابتعدنا عن المركز لأن الجذر يتباطأ.",capEn:"Newton's rings grow with the square root of the ring order: r_m = √(mλR) — the rings crowd together away from the centre because the root slows down."},
34:{x:"v",y:"r",fn:t=>t,cap:"نصف قطر مسار الإلكترون في المجال المغناطيسي r = mv/(eB) يتناسب خطيًا مع سرعته عند ثبات المجال — ومن قياس r والجهد المسرّع تُستخرج نسبة e/m.",capEn:"The electron's path radius in a magnetic field r = mv/(eB) is linear in its speed at fixed field — measuring r and the accelerating voltage yields the ratio e/m."},
38:{x:"I_B",y:"I_C",fn:t=>t,cap:"في المنطقة النشطة للترانزستور: تيار المجمّع = معامل التكبير × تيار القاعدة (I_C = β·I_B) — خط مستقيم ميله β، فتيار قاعدة ضئيل يتحكم في تيار أكبر بمئات المرات.",capEn:"In the transistor's active region, collector current = gain × base current (I_C = β·I_B) — a straight line of slope β, so a tiny base current controls a current hundreds of times larger."},
41:{kind:"bars",items:[["العدّ ١",.72],["العدّ ٢",.95],["العدّ ٣",.58],["العدّ ٤",.84]],cap:"عدّات جايجر في فترات متساوية لا تتساوى أبدًا: الاضمحلال عشوائي بطبيعته، والعدّات تتذبذب حول متوسط ثابت (توزيع بواسون) — التذبذب نفسه دليل العشوائية الذرية.",capEn:"Geiger counts in equal intervals are never equal: decay is intrinsically random, and the counts fluctuate around a constant mean (Poisson distribution) — the fluctuation itself is evidence of atomic randomness."},
47:{fn:t=>.1,fn2:t=>.1+.85*t,l1:"ليزر",l2:"مصباح",x:"المسافة",y:"نصف قطر البقعة",cap:"بقعة الليزر تكبر ببطء شديد مع المسافة (شعاع شبه متوازٍ بفعل التماسك المكاني)، بينما بقعة المصباح العادي تتمدد بسرعة لأن أشعته تنطلق في كل الاتجاهات.",capEn:"A laser spot grows very slowly with distance (a near-parallel beam, thanks to spatial coherence), while an ordinary lamp's spot expands quickly because its rays leave in all directions."},
48:{x:"θ",y:"I المنعكسة",fn:t=>t<.55?.22+.25*t:1,cap:"تحت الزاوية الحرجة ينفذ جزء من الضوء من الليف، وفوقها (نحو 42° لزجاج/هواء) يصبح الانعكاس كليًا 100٪ — فيبقى الشعاع محبوسًا داخل القلب مهما طال الليف.",capEn:"Below the critical angle part of the light escapes the fibre; above it (about 42° for glass/air) reflection becomes totally 100% — the ray stays trapped inside the core however long the fibre."},
49:{x:"خط العرض",y:"زاوية الميل",fn:t=>Math.pow(t,1.3),cap:"زاوية ميل المجال الأرضي: صفر عند خط الاستواء المغناطيسي و90° عند القطبين، وتتدرج بينهما — في مصر (خط عرض متوسط شمالي) تميل الإبرة الحرة نحو 43° لأسفل.",capEn:"Earth's field dip angle: zero at the magnetic equator and 90° at the poles, grading between them — in Egypt (mid-northern latitude) a free needle dips about 43° downward."},
50:{x:"I",y:"الانحراف",fn:t=>t,cap:"انحراف مؤشر الجلفانومتر ذي الملف المتحرك يتناسب خطيًا مع التيار المار في ملفه في مداه المصمم — ولهذا يصلح تدريجه المنتظم لقياس التيارات الميكروية بدقة.",capEn:"A moving-coil galvanometer's deflection is linear in the current through its coil over its designed range — which is why its even scale can measure micro-currents accurately."},
56:{x:"T",y:"R",fn:t=>t<.45?.95:.02,cap:"مقاومة الموصل الفائق لا تتناقص تدريجيًا: عند درجة الحرارة الحرجة Tc تهبط فجأة إلى الصفر تمامًا وتبقى صفرًا تحتها — تيار يدور لسنوات بلا مصدر.",capEn:"A superconductor's resistance does not fade gradually: at the critical temperature Tc it drops suddenly to exactly zero and stays zero below it — a current circulates for years with no source."},
60:{x:"Δθ",y:"الارتباط",fn:t=>Math.pow(Math.cos(t*Math.PI/2),2),cap:"ارتباط نتائج قياس فوتونين متشابكين يتبع cos² لفرق زاويتي المحلّلين — أقوى مما تسمح به أي نظرية متغيرات خفية محلية (متباينات بل)، ومع ذلك لا يحمل أي رسالة قابلة للتحكم.",capEn:"The correlation of two entangled photons' measurements follows cos² of the angle between the analysers — stronger than any local hidden-variable theory allows (Bell's inequalities), yet it carries no controllable message."}
};
function figSVG(n){
  const f=FIG[n];if(!f)return "";
  const L=s=>LANG==="en"?String(s).replace("حديد","Iron").replace("ألومنيوم","Aluminium").replace("ماء","Water").replace("ألفا","Alpha").replace("بيتا","Beta").replace("جاما","Gamma").replace("ملف","inductor").replace("مكثف","capacitor").replace("شدة الضوء","Light intensity").replace("خط العرض","Latitude").replace("المعدل","Rate").replace("زاوية الميل","Dip angle").replace("نسبة الغارق","Submerged fraction").replace("سخان 2000W × ساعة","Heater 2000W × 1 hour").replace("لمبة 100W × 10 ساعات","Lamp 100W × 10 hours").replace("سجادة خشنة","Rough carpet").replace("خشب","Wood").replace("بلاستيك","Plastic").replace("ثلج","Ice").replace("تلج","Ice").replace("داخل","In").replace("فرع ١","Branch 1").replace("فرع ٢","Branch 2").replace("العدّ ١","Count 1").replace("العدّ ٢","Count 2").replace("العدّ ٣","Count 3").replace("العدّ ٤","Count 4").replace("ليزر","Laser").replace("مصباح","Lamp").replace("سمك الغشاء","Film thickness").replace("I المنعكسة","Reflected I").replace("٪ الغارق","% submerged").replace("ρ/ρماء","ρ/ρwater").replace("المسافة","Distance").replace("نصف قطر البقعة","Spot radius").replace("الانحراف","Deflection"):s;
  const W=330,H=196,x0=38,x1=316,y0=16,y1=158;
  const X=t=>x0+(x1-x0)*t,Y=v=>y1-(y1-y0)*Math.max(0,Math.min(1,v));
  let inner=(f.kind==="sp"||f.kind==="logic")?"":`<line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" stroke="var(--muted)" stroke-width="1.4"/><line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="var(--muted)" stroke-width="1.4"/>`;
  if(f.kind==="bars"){
    const bw=(x1-x0)/f.items.length;
    f.items.forEach((it,i)=>{const bx=x0+i*bw+bw*.22,bwid=bw*.56,by=Y(it[1]);
      inner+=`<rect x="${bx}" y="${by}" width="${bwid}" height="${y1-by}" fill="var(--teal)" opacity=".85" rx="3"/><text x="${bx+bwid/2}" y="${y1+16}" font-size="10.5" fill="var(--ink)" text-anchor="middle">${L(it[0])}</text>`;});
  }else if(f.kind==="levels"){
    [[1,.06],[2,.55],[3,.72],[4,.8],[5,.86]].forEach(L=>{const y=Y(L[1]);
      inner+=`<line x1="${x0+14}" y1="${y}" x2="${x1-30}" y2="${y}" stroke="var(--teal)" stroke-width="2.4"/><text x="${x1-24}" y="${y+3}" font-size="10" fill="var(--ink)">n=${L[0]===5?"∞":L[0]}</text>`;});
    inner+=`<line x1="${x0+90}" y1="${Y(.06)}" x2="${x0+90}" y2="${Y(.55)}" stroke="var(--amber)" stroke-width="1.6" stroke-dasharray="4 3"/><text x="${x0+96}" y="${Y(.33)}" font-size="10" fill="var(--amber)">hν</text>`;
  }else if(f.kind==="lines"){
    f.items.forEach(it=>{const x=X(it[0]);
      inner+=`<line x1="${x}" y1="${y0+16}" x2="${x}" y2="${y1}" stroke="${it[1]}" stroke-width="4"/><text x="${x}" y="${y1+16}" font-size="9.5" fill="var(--ink)" text-anchor="middle">${it[2]}</text>`;});
    inner+=`<text x="${(x0+x1)/2}" y="${y1+30}" font-size="10" fill="var(--muted)" text-anchor="middle">λ (nm)</text>`;
  }else if(f.kind==="rings"){
    const cx=(x0+x1)/2,cy=(y0+y1)/2;
    [.22,.42,.62,.84].forEach((r,i)=>{inner+=`<circle cx="${cx}" cy="${cy}" r="${(r*66).toFixed(1)}" fill="none" stroke="var(--teal)" stroke-width="${i===0?3:2}" opacity="${(.95-i*.16).toFixed(2)}"/>`;});
    inner+=`<circle cx="${cx}" cy="${cy}" r="3.4" fill="var(--amber)"/>`;
  }else if(f.kind==="sp"){
    const en=LANG==="en",ink="var(--ink)",mut="var(--muted)",teal="var(--teal)",red="var(--red)";
    const lamp=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="12" fill="var(--surface)" stroke="${ink}" stroke-width="1.8"/><path d="M${cx-8},${cy+8} L${cx+8},${cy-8} M${cx-8},${cy-8} L${cx+8},${cy+8}" stroke="${ink}" stroke-width="1.6"/>`;
    const batt=(x,y)=>`<line x1="${x-11}" y1="${y}" x2="${x+11}" y2="${y}" stroke="${ink}" stroke-width="3.4"/><line x1="${x-5}" y1="${y+8}" x2="${x+5}" y2="${y+8}" stroke="${ink}" stroke-width="1.8"/>`;
    /* SERIES (left): one single loop, battery + two lamps in line */
    inner+=`<text x="82" y="14" font-size="11.5" font-weight="700" fill="${teal}" text-anchor="middle">${en?"Series — one path":"التوالي — مسار واحد"}</text>`;
    inner+=`<path d="M30,44 L142,44 L142,140 L30,140 Z" fill="none" stroke="${ink}" stroke-width="1.8"/>`;
    inner+=batt(86,140);
    inner+=lamp(86,44)+lamp(142,92);
    inner+=`<text x="86" y="66" font-size="9.5" fill="${mut}" text-anchor="middle">R₁</text><text x="126" y="86" font-size="9.5" fill="${mut}" text-anchor="middle">R₂</text>`;
    inner+=`<text x="86" y="166" font-size="10" fill="${ink}" text-anchor="middle">${en?"Same current I everywhere":"نفس التيار I في الكل"}</text>`;
    inner+=`<text x="86" y="180" font-size="10" fill="${ink}" text-anchor="middle" style="direction:ltr;unicode-bidi:isolate">R = R₁ + R₂</text>`;
    /* PARALLEL (right): battery feeding two independent branches */
    inner+=`<text x="248" y="14" font-size="11.5" font-weight="700" fill="${red}" text-anchor="middle">${en?"Parallel — branches":"التوازي — فروع مستقلة"}</text>`;
    inner+=`<path d="M186,44 L310,44 M186,140 L310,140 M186,44 L186,140" fill="none" stroke="${ink}" stroke-width="1.8"/>`;
    inner+=batt(186,92);
    inner+=`<path d="M232,44 L232,140 M282,44 L282,140" fill="none" stroke="${ink}" stroke-width="1.8"/>`;
    inner+=lamp(232,92)+lamp(282,92);
    inner+=`<text x="232" y="122" font-size="9.5" fill="${mut}" text-anchor="middle">R₁</text><text x="282" y="122" font-size="9.5" fill="${mut}" text-anchor="middle">R₂</text>`;
    inner+=`<text x="248" y="166" font-size="10" fill="${ink}" text-anchor="middle">${en?"Full voltage V on each branch":"جهد البطارية كاملًا على كل فرع"}</text>`;
    inner+=`<text x="248" y="180" font-size="10" fill="${ink}" text-anchor="middle" style="direction:ltr;unicode-bidi:isolate">1/R = 1/R₁ + 1/R₂</text>`;
  }else if(f.kind==="logic"){
    const ink="var(--ink)",mut="var(--muted)",teal="var(--teal)";
    const rows=[["0","0","0","0","0"],["0","1","0","1","1"],["1","0","0","1","1"],["1","1","1","1","0"]];
    const cols=[62,104,168,222,276],heads=["A","B","AND","OR","XOR"];
    let g=`<line x1="40" y1="34" x2="300" y2="34" stroke="${mut}" stroke-width="1.2"/>`;
    heads.forEach((hd,i)=>{g+=`<text x="${cols[i]}" y="26" font-size="12" font-weight="700" fill="${i>=2?teal:ink}" text-anchor="middle">${hd}</text>`;});
    rows.forEach((r,ri)=>{const y=56+ri*30;
      g+=`<line x1="40" y1="${y+8}" x2="300" y2="${y+8}" stroke="var(--line)" stroke-width="1"/>`;
      r.forEach((v,ci)=>{g+=`<text x="${cols[ci]}" y="${y}" font-size="13" font-weight="${ci>=2&&v==="1"?"700":"400"}" fill="${ci>=2?(v==="1"?teal:mut):ink}" text-anchor="middle">${v}</text>`;});});
    inner+=g;
    inner+=`<text x="170" y="192" font-size="10" fill="${mut}" text-anchor="middle">${LANG==="en"?"Inputs A, B — outputs of the three basic gates":"المدخلان A وB — ومخرج كل بوابة أساسية"}</text>`;
  }else{
    let d="";for(let i=0;i<=72;i++){const t=i/72;d+=(i?"L":"M")+X(t).toFixed(1)+" "+Y(f.fn(t)).toFixed(1);}
    inner+=`<path d="${d}" fill="none" stroke="var(--teal)" stroke-width="2.4"/>`;
    if(f.fn2){let d2="";for(let i=0;i<=72;i++){const t=i/72;d2+=(i?"L":"M")+X(t).toFixed(1)+" "+Y(f.fn2(t)).toFixed(1);}inner+=`<path d="${d2}" fill="none" stroke="var(--amber)" stroke-width="2.2" stroke-dasharray="6 4"/>`;}
    if(f.hline)inner+=`<line x1="${x0}" y1="${Y(f.hline)}" x2="${x1}" y2="${Y(f.hline)}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4"/>`;
    if(f.vline)inner+=`<line x1="${X(f.vline)}" y1="${y0}" x2="${X(f.vline)}" y2="${y1}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4"/>`;
    if(f.x)inner+=`<text x="${x1}" y="${y1+16}" font-size="10.5" fill="var(--muted)" text-anchor="end" style="direction:ltr">${L(f.x)}</text>`;
    if(f.y)inner+=`<text x="${x0+4}" y="${y0-4}" font-size="10.5" fill="var(--muted)">${L(f.y)}</text>`;
    if(f.l1)inner+=`<text x="${x1-4}" y="${y0+12}" font-size="10" fill="var(--teal)" text-anchor="end" style="direction:ltr;paint-order:stroke;stroke:var(--surface2);stroke-width:3.5px;stroke-linejoin:round">${L(f.l1)}</text>`;
    if(f.l2)inner+=`<text x="${x1-4}" y="${y0+26}" font-size="10" fill="var(--amber)" text-anchor="end" style="direction:ltr;paint-order:stroke;stroke:var(--surface2);stroke-width:3.5px;stroke-linejoin:round">${L(f.l2)}</text>`;
  }
  return `<figure class="thfig"><svg viewBox="0 0 ${W} ${f.kind==="logic"?204:H}" role="img" aria-label="${LANG==="en"?"Illustrative chart":"رسم بياني توضيحي"}">${inner}</svg><figcaption>${LANG==="en"?(f.capEn||f.cap):f.cap}</figcaption></figure>`;
}
/* fmtP: wrap inline math runs in direction-isolated LTR spans so plain-text
   formulas inside RTL prose render in correct mathematical order and never
   split inside parentheses/fractions. */
function fmtP(t){
  if(typeof t!=="string"||!t)return t||"";
  const STRONG=/[0-9\u0370-\u03FF\u2070-\u209F\u00B2\u00B3\u00BD\u00BC\u00BE\u2150-\u215E=+*\u00D7\u00F7\/_%^~\u2248\u2260\u2264\u2265<>\u221A\u221E\u221D\u00B1\u2295\u2297\u00B0\u00B7\u22C5\u2212\u2013\u2202\u2207\u222B\u2211\u220F\u2032\u2033\u27E8\u27E9\u210F]/;
  const STOP=new Set(("the and for are was were has have had not but its it is in on of to an by at or as be so no do if up per two one all any can may out you now way law see set get put end too own old new far low sum with from that this than then when what each both same only over such most more less very just also").split(" "));
  const FUNC=new Set(("sin cos tan log ln exp lim min max mod sinh cosh tanh sec csc cot").split(" "));
  const PUN="()[]{},.;:!?\"";
  const bal=s=>{let b=0;for(const c of s){if(c==="("||c==="[")b++;else if(c===")"||c==="]")b--;}return b;};
  const parts=t.split(/(\s+)/);
  const cls=parts.map((tok,i)=>{
    if(i%2===1||!tok)return null; /* separator */
    if(/[\u0620-\u064A\u066E-\u06D3]/.test(tok))return ""; /* token with Arabic letters: prose (Arabic punctuation alone does not make it prose) */
    let core=tok;
    while(core&&PUN.includes(core[0]))core=core.slice(1);
    while(core&&PUN.includes(core[core.length-1]))core=core.slice(0,-1);
    if(STRONG.test(tok))return "S";
    if(/^[A-Za-z\u0370-\u03FF]$/.test(core))return "W"; /* single-letter variable */
    if(FUNC.has(core))return "W";
    if(/^[A-Za-z][A-Za-z0-9]{1,3}$/.test(core)&&!STOP.has(core.toLowerCase()))return "W"; /* short identifier/unit */
    if(core===""&&/^[()\[\]{}]+$/.test(tok))return "W"; /* bare brackets */
    return "";
  });
  let out="",i=0;
  while(i<parts.length){
    if(cls[i]==="S"||cls[i]==="W"){
      let j=i,hasS=false,depth=0,joined=0,runLen=0;const toks=[];
      while(j<parts.length){
        const c=cls[j];
        if(c==="S"||c==="W"){
          if(c==="S")hasS=true;toks.push(j);depth+=bal(parts[j]);runLen+=parts[j].length+1;j+=2;continue;
        }
        /* inside a bracket the run itself opened, following tokens — Arabic
           words included — belong to the same formula (e.g. a unit or a
           subscript word inside parentheses): keep them inside the isolate
           so the bracketed factor is never split across the RTL flow */
        if(depth>0&&joined<6&&runLen<=80&&parts[j]){
          toks.push(j);depth+=bal(parts[j]);runLen+=parts[j].length+1;joined++;j+=2;continue;
        }
        break;
      }
      if(hasS){
        /* trim weak edge tokens (stray prose words/units) while the remaining
           run keeps balanced brackets */
        while(toks.length>1&&cls[toks[0]]==="W"){
          const rest=parts.slice(toks[1],toks[toks.length-1]+1).join("");
          if(bal(rest)!==0)break;
          out+=parts[toks[0]]+parts[toks[0]+1];toks.shift();
        }
        while(toks.length>1&&cls[toks[toks.length-1]]==="W"){
          const rest=parts.slice(toks[0],toks[toks.length-2]+1).join("");
          if(bal(rest)!==0)break;
          toks.pop();
        }
        let run=parts.slice(toks[0],toks[toks.length-1]+1).join("");
        /* a closing bracket whose opener sits in the surrounding prose (an
           Arabic-led parenthesis) is not part of the formula: split the run
           where its bracket balance would go negative, so every emitted span
           is bracket-balanced */
        let tail="",bd=0,cut=-1;
        for(let k=0;k<run.length;k++){const ch=run[k];if(ch==="("||ch==="[")bd++;else if(ch===")"||ch==="]"){bd--;if(bd<0){cut=k;break;}}}
        if(cut>0){tail=run.slice(cut);run=run.slice(0,cut).replace(/\s+$/,"");}
        run=nbspParens(run);
        out+="<span class=\"im"+(run.length<=30?" nw":"")+"\" dir=\"ltr\">"+run+"</span>"+tail;
        i=toks[toks.length-1]+1;continue;
      }
      out+=parts[i];i++;continue;
    }
    out+=parts[i];i++;
  }
  return out;
}
function nbspParens(run){
  /* spaces inside a paren/bracket group become NBSP when the group is short
     (<=26 chars) so a formula never breaks mid-parenthesis; longer groups keep
     their breakable spaces */
  let out="",depth=0,groupStart=-1,spaces=[];
  const flush=(end)=>{
    if(groupStart>=0&&end-groupStart<=26){for(const p of spaces)out=out.slice(0,p)+"\u00A0"+out.slice(p+1);}
    spaces=[];groupStart=-1;
  };
  for(let k=0;k<run.length;k++){
    const c=run[k];
    if(c==="("||c==="["){if(depth===0){groupStart=out.length;}depth++;}
    else if(c===")"||c==="]"){depth--;if(depth===0){out+=c;flush(out.length);continue;}}
    if(c===" "&&depth>0)spaces.push(out.length);
    out+=c;
  }
  return out;
}
function fmtHTML(h){
  if(typeof h!=="string")return h||"";
  const fmtSeg=s=>s.split(/(<[^>]*>)/).map((seg,i)=>i%2===1?seg:fmtP(seg)).join("");
  let out="",rest=h;
  const re=/<svg\b[^>]*>[\s\S]*?<\/svg\s*>/i;
  let m;
  while((m=re.exec(rest))!==null){
    out+=fmtSeg(rest.slice(0,m.index))+m[0];
    rest=rest.slice(m.index+m[0].length);
  }
  const open=rest.search(/<svg\b/i);
  if(open>=0)out+=fmtSeg(rest.slice(0,open))+rest.slice(open);
  else out+=fmtSeg(rest);
  return out;
}
function theoryBlock(e,forPrint){
  const th=THEORY[e.n];if(!th)return "";
  if(forPrint)return `<p>${fmtP(th.s)}</p>${th.der?`<p><b>${T("اشتقاق القانون ومنطقه:","Derivation and logic of the law:")}</b> ${fmtP(th.der)}</p>`:""}<p><b>${T("القانون:","The law:")}</b> ${fmtP(th.fp)}</p>${figSVG(e.n)}<p>${fmtP(th.d)}</p>${th.exp?`<p><b>${T("المتوقع في التجربة:","Expected in the experiment:")}</b> ${fmtP(th.exp)}</p>`:""}`;
  return `<div class="thlaw" style="margin-top:0">${T("التعريف والفكرة بدقة:","Definition and core idea:")}</div><p class="thsum">${fmtP(th.s)}</p>${th.der?`<div class="thlaw">${T("من أين يأتي القانون؟ — الاشتقاق والمنطق:","Where does the law come from? — derivation and logic:")}</div><p class="thsum">${fmtP(th.der)}</p>`:""}<div class="thlaw">${T("القانون بصيغته الرياضية:","The law in mathematical form:")}</div><div class="formula" data-fx="${e.n}"></div>${figSVG(e.n)}<div class="thlaw">${T("الرموز والوحدات — وافتراضات القانون وحدود تطبيقه:","Symbols and units — assumptions and limits of the law:")}</div><p class="small" style="color:var(--ink)">${fmtP(th.d)}</p>${th.exp?`<div class="thlaw">${T("الربط بهذه التجربة — ماذا تتوقع ولماذا؟","Link to this experiment — what to expect, and why?")}</div><p class="thsum">${fmtP(th.exp)}</p>`:""}`;
}
const TOPICS_EN={
"القياس ولماذا نحتاج إلى الأدوات":"Measurement and why we need instruments",
"أصغر تدريج في الأداة (Least Count)":"The least count of an instrument",
"قراءة المسطرة المدرجة":"Reading a graduated ruler",
"الفرجار: الورنية وخط التطابق":"The caliper: vernier and coincidence line",
"الميكرومتر: الكم والجلبة الدوارة":"The micrometer: sleeve and rotating thimble",
"الميزان القرصي وقراءة الإبرة":"The dial balance and reading its needle",
"الترمومتر الزجاجي وعمود السائل":"The glass thermometer and its liquid column",
"الأسطوانة المدرجة والسطح الهلالي":"The graduated cylinder and the meniscus",
"ساعة الإيقاف وزمن رد الفعل":"The stopwatch and reaction time",
"نسبة الخطأ في القياس":"Percentage error in measurement",
"القياس وأدوات القياس":"Measurement and measuring instruments",
"تقدير الطول والكتلة والحجم":"Estimating length, mass and volume",
"تقدير الزمن ودرجة الحرارة":"Estimating time and temperature",
"النظام الدولي SI":"The SI system",
"نظام CGS (سم/جم/إرج)":"The CGS system (cm/g/erg)",
"الوحدات الإنجليزية (بوصة/رطل/جالون)":"Imperial units (inch/pound/gallon)",
"التحويل بين الأنظمة":"Converting between systems",
"الأبعاد الفيزيائية":"Physical dimensions",
"بادئات SI وسلّم القوى العشرية":"SI prefixes and the powers-of-ten ladder",
"الأرقام المعنوية وعدم اليقين":"Significant figures and uncertainty",
"رتب المقدار وتقدير فيرمي":"Orders of magnitude and Fermi estimation",
"ما هي الحرارة؟":"What is heat?",
"درجة الحرارة مقابل كمية الحرارة":"Temperature vs quantity of heat",
"التوصيل والحمل والإشعاع":"Conduction, convection and radiation",
"الاتزان الحراري":"Thermal equilibrium",
"توزيع الحرارة داخل الجسم":"Heat distribution inside a body",
"الحرارة النوعية":"Specific heat capacity",
"العلاقة Q = mcΔT":"The relation Q = mcΔT",
"السعة الحرارية":"Heat capacity",
"لماذا تسخن المعادن أسرع من الماء؟":"Why do metals heat faster than water?",
"معامل التوصيل الحراري":"Thermal conductivity coefficient",
"العوازل والموصلات الحرارية":"Thermal insulators and conductors",
"تدرّج درجة الحرارة":"Temperature gradient",
"قانون فورييه للتوصيل":"Fourier's law of conduction",
"التمدد الطولي":"Linear expansion",
"معامل التمدد α":"The expansion coefficient α",
"التمدد الحجمي":"Volumetric expansion",
"فواصل التمدد في الكباري والسكك":"Expansion gaps in bridges and railways",
"تعريف الكثافة ρ = m/V":"Definition of density ρ = m/V",
"كثافة الماء كمرجع":"Water density as a reference",
"الغوص الجزئي":"Partial sinking",
"قياس الحجم بالإزاحة":"Measuring volume by displacement",
"التوتر السطحي":"Surface tension",
"قوى التماسك والتلاصق":"Cohesion and adhesion forces",
"الخاصية الشعرية":"Capillarity",
"لماذا تمشي الحشرات على الماء؟":"Why do insects walk on water?",
"اللزوجة ومعاملها":"Viscosity and its coefficient",
"قانون ستوكس":"Stokes' law",
"السرعة الحدية":"Terminal velocity",
"تأثير الحرارة على اللزوجة":"The effect of temperature on viscosity",
"ضغط السائل P = ρgh":"Liquid pressure P = ρgh",
"الضغط في كل الاتجاهات":"Pressure in all directions",
"مبدأ باسكال":"Pascal's principle",
"لماذا تُبنى السدود سميكة من تحت؟":"Why are dams built thick at the bottom?",
"قانون بويل PV = ثابت":"Boyle's law PV = constant",
"الضغط والحجم عند ثبات الحرارة":"Pressure and volume at constant temperature",
"النموذج الحركي للغازات":"The kinetic model of gases",
"تطبيقات: المحقنة والرئة":"Applications: the syringe and the lung",
"قانون أوم V = IR":"Ohm's law V = IR",
"المقاومة":"Resistance",
"التيار والجهد":"Current and voltage",
"تأثير المقاومة على سطوع المصباح":"The effect of resistance on lamp brightness",
"المقاومة المكافئة على التوالي":"Equivalent resistance in series",
"المقاومة المكافئة على التوازي":"Equivalent resistance in parallel",
"توزع التيار والجهد":"Distribution of current and voltage",
"أيهما أسطع ولماذا؟":"Which is brighter, and why?",
"المجال المغناطيسي للتيار المستقيم":"The magnetic field of a straight current",
"قاعدة اليد اليمنى":"The right-hand rule",
"شدة المجال تقل مع البعد":"Field strength decreases with distance",
"تجربة أورستد":"Oersted's experiment",
"كيف يعمل المغناطيس الكهربائي":"How an electromagnet works",
"تأثير عدد اللفات":"The effect of the number of turns",
"تأثير التيار":"The effect of the current",
"القلب الحديدي":"The iron core",
"قانون فاراداي للحث":"Faraday's law of induction",
"التغير في الفيض المغناطيسي":"Change in magnetic flux",
"قانون لنز":"Lenz's law",
"المولد الكهربائي":"The electric generator",
"المكثف والسعة":"The capacitor and capacitance",
"منحنى الشحن الأسي":"The exponential charging curve",
"الثابت الزمني RC":"The time constant RC",
"التفريغ عبر مقاومة":"Discharging through a resistor",
"قانون العقدة: مجموع التيارات":"The node law: sum of currents",
"قانون الحلقة: مجموع الجهود":"The loop law: sum of voltages",
"حفظ الشحنة والطاقة في الدوائر":"Conservation of charge and energy in circuits",
"خطوط المجال الكهربائي":"Electric field lines",
"المجال بين شحنتين متساويتين ومتعاكستين":"The field between two equal and opposite charges",
"نقطة التعادل":"The neutral (zero-field) point",
"كثافة الخطوط وقوة المجال":"Line density and field strength",
"القدرة P = VI":"Power P = VI",
"الكيلوواط ساعة":"The kilowatt-hour",
"طاقة الأجهزة المنزلية":"Energy of household appliances",
"قراءة عداد الكهرباء":"Reading the electricity meter",
"قاعدة فليمنج لليد اليسرى":"Fleming's left-hand rule",
"عزم الدوران على ملف":"Torque on a coil",
"المبدّل (الكوميوتيتور)":"The commutator",
"كيف يعمل المحرك":"How the motor works",
"زمن الذبذبة T = 2π√(L/g)":"The period T = 2π√(L/g)",
"استقلال الزمن عن الكتلة":"Independence of the period from mass",
"تأثير طول الخيط":"The effect of string length",
"البندول والساعات القديمة":"The pendulum and old clocks",
"تسارع الجاذبية g":"Gravitational acceleration g",
"معادلات السقوط الحر":"Free-fall equations",
"استقلال زمن السقوط عن الكتلة":"Independence of fall time from mass",
"مقاومة الهواء متى تهم؟":"Air resistance: when does it matter?",
"الاحتكاك الساكن والحركي":"Static and kinetic friction",
"معامل الاحتكاك":"The friction coefficient",
"تأثير طبيعة السطحين":"The effect of the two surfaces' nature",
"الاحتكاك مفيد وضار":"Friction: useful and harmful",
"قاعدة أرخميدس":"Archimedes' principle",
"قوة الطفو = وزن السائل المزاح":"Buoyant force = weight of displaced liquid",
"الوزن الظاهري":"Apparent weight",
"لماذا تطفو السفن؟":"Why do ships float?",
"الموجة المستعرضة":"The transverse wave",
"التردد والطول الموجي":"Frequency and wavelength",
"سرعة الموجة في الوتر":"Wave speed on a string",
"النغمات والآلات الوترية":"Tones and string instruments",
"التيار المتردد":"Alternating current",
"الممانعة الحثية XL":"Inductive reactance XL",
"الممانعة السعوية XC":"Capacitive reactance XC",
"الطور بين الجهد والتيار":"Phase between voltage and current",
"الرنين الكهربائي":"Electrical resonance",
"تردد الرنين f₀":"Resonance frequency f₀",
"عامل الجودة Q":"The quality factor Q",
"تطبيقات: ضبط الراديو":"Applications: tuning the radio",
"مبدأ المحول":"The transformer principle",
"نسبة التحويل = نسبة اللفات":"Turns ratio = voltage ratio",
"المحول الرافع والخافض":"Step-up and step-down transformers",
"كفاءة المحول والمفاقيد":"Transformer efficiency and losses",
"الوصلة PN":"The PN junction",
"الانحياز الأمامي والعكسي":"Forward and reverse bias",
"جهد العتبة":"The threshold voltage",
"التقويم (تحويل AC إلى DC)":"Rectification (converting AC to DC)",
"البوابات المنطقية الأساسية":"Basic logic gates",
"جداول الحقيقة":"Truth tables",
"المعادلة البوليانية":"The Boolean equation",
"الـEncoder":"The encoder",
"النصف جامِع Half Adder":"The half adder",
"بناء تطبيق من دوائر بسيطة":"Building an application from simple circuits",
"تداخل الأغشية الرقيقة":"Thin-film interference",
"فرق المسار البصري":"Optical path difference",
"انعكاس بفرق طور نص طول موجي":"Reflection with a half-wavelength phase change",
"ألوان فقاعات الصابون":"Colours of soap bubbles",
"رتب التداخل":"Interference orders",
"حلقات نيوتن":"Newton's rings",
"قياس السمك بالتداخل":"Measuring thickness by interference",
"الطلاءات المضادة للانعكاس":"Anti-reflection coatings",
"معادلة أينشتاين hf = φ + KE":"Einstein's equation hf = φ + KE",
"دالة الشغل":"The work function",
"التردد الحدي":"The threshold frequency",
"لماذا لا تهم شدة الضوء في طاقة الإلكترون؟":"Why doesn't light intensity matter for electron energy?",
"قوة لورنتز":"The Lorentz force",
"الحركة الدائرية للإلكترون":"Circular motion of the electron",
"أنبوبة طومسون":"Thomson's tube",
"قياس e/m":"Measuring e/m",
"مستويات الطاقة المنفصلة":"Discrete energy levels",
"الإثارة والتصادم غير المرن":"Excitation and inelastic collisions",
"منحنى فرانك-هيرتز":"The Franck–Hertz curve",
"دليل تجريبي على تكميم الطاقة":"Experimental evidence for energy quantization",
"نموذج النواة":"The nuclear model",
"رقاقة الذهب الرقيقة":"The thin gold foil",
"التشتت بزوايا كبيرة":"Scattering at large angles",
"حجم النواة مقابل الذرة":"Size of the nucleus vs the atom",
"مستويات طاقة بور":"Bohr energy levels",
"سلسلة بالمر":"The Balmer series",
"الطيف الخطي كبصمة للعنصر":"The line spectrum as an element's fingerprint",
"الانتقالات الإلكترونية":"Electronic transitions",
"بنية الترانزستور":"Transistor structure",
"معامل التكبير β":"The gain factor β",
"الترانزستور كمفتاح":"The transistor as a switch",
"مناطق التشغيل":"Operating regions",
"المقاومة الضوئية LDR":"The light-dependent resistor (LDR)",
"تأثير الضوء على أشباه الموصلات":"The effect of light on semiconductors",
"مجزئ الجهد مع المستشعرات":"The voltage divider with sensors",
"تطبيقات: إنارة الشوارع التلقائية":"Applications: automatic street lighting",
"طبيعة الموجات الكهرومغناطيسية":"The nature of electromagnetic waves",
"الاستقطاب":"Polarization",
"قانون مالوس":"Malus's law",
"النظارات المستقطبة":"Polarized sunglasses",
"أنبوبة جايجر-مولر":"The Geiger–Müller tube",
"التأين داخل الأنبوبة":"Ionisation inside the tube",
"عشوائية الاضمحلال الإشعاعي":"Randomness of radioactive decay",
"إشعاع الخلفية":"Background radiation",
"قانون الاضمحلال الأسي":"The exponential decay law",
"عمر النصف":"Half-life",
"النشاط الإشعاعي":"Radioactivity (activity)",
"منحنيات الاضمحلال":"Decay curves",
"طاقة الربط لكل نيوكليون":"Binding energy per nucleon",
"منحنى طاقة الربط":"The binding-energy curve",
"الانشطار والاندماج":"Fission and fusion",
"لماذا الحديد أكثر النوويات استقرارًا؟":"Why is iron the most stable nucleus?",
"خواص ألفا وبيتا وجاما":"Properties of alpha, beta and gamma",
"قدرة الاختراق":"Penetrating power",
"التدريع المناسب لكل إشعاع":"The right shielding for each radiation",
"التأين مقابل الاختراق":"Ionisation vs penetration",
"تجربة يونج":"Young's experiment",
"التداخل البناء والهدام":"Constructive and destructive interference",
"عرض الهدبة":"Fringe width",
"طبيعة الضوء الموجية":"The wave nature of light",
"محزز الحيود":"The diffraction grating",
"معادلة المحزز":"The grating equation",
"تحليل الطيف":"Spectrum analysis",
"قياس الأطوال الموجية":"Measuring wavelengths",
"الانبعاث المستحث":"Stimulated emission",
"التماسك الزمني والمكاني":"Temporal and spatial coherence",
"أحادية اللون":"Monochromaticity",
"تطبيقات الليزر":"Laser applications",
"الانعكاس الداخلي الكلي":"Total internal reflection",
"الزاوية الحرجة":"The critical angle",
"بنية الليف الضوئي (قلب وغلاف)":"Optical fibre structure (core and cladding)",
"نقل البيانات بالضوء":"Data transfer by light",
"المجال المغناطيسي الأرضي":"The Earth's magnetic field",
"زاوية الميل المغناطيسي":"The magnetic dip angle",
"الانحراف المغناطيسي":"Magnetic declination",
"الغلاف المغناطيسي":"The magnetosphere",
"مبدأ الجلفانومتر ذي الملف المتحرك":"The moving-coil galvanometer principle",
"الحساسية":"Sensitivity",
"تحويل الجلفانومتر لأميتر وفولتميتر":"Converting a galvanometer to an ammeter and voltmeter",
"المقاومة التفرعية (الشنت)":"The shunt resistor",
"قانون براج 2d sinθ = nλ":"Bragg's law 2d sinθ = nλ",
"البنية البلورية":"Crystal structure",
"حيود الأشعة السينية":"X-ray diffraction",
"تحديد المواد من بصمة الحيود":"Identifying materials from their diffraction fingerprint",
"الكربون-14 وتكوّنه في الغلاف الجوي":"Carbon-14 and its formation in the atmosphere",
"عمر نصف الكربون-14 (5730 سنة)":"The half-life of carbon-14 (5730 years)",
"معايرة التأريخ":"Dating calibration",
"حدود طريقة الكربون المشع":"Limits of the radiocarbon method",
"ازدواجية الموجة والجسيم":"Wave–particle duality",
"احتمالات كمومية":"Quantum probabilities",
"مبدأ بورن الاحتمالي":"Born's probabilistic principle",
"التداخل الذاتي للفوتون":"Self-interference of the photon",
"فرضية دي برولي λ = h/p":"De Broglie's hypothesis λ = h/p",
"حيود الإلكترونات (دافيسون-جيرمر)":"Electron diffraction (Davisson–Germer)",
"المجهر الإلكتروني":"The electron microscope",
"الطبيعة الموجية للمادة":"The wave nature of matter",
"تشتت كومبتون":"Compton scattering",
"الطبيعة الجسيمية للضوء":"The particle nature of light",
"حفظ الطاقة والزخم في التصادم":"Conservation of energy and momentum in collisions",
"انزياح كومبتون":"The Compton shift",
"المقاومة الصفرية":"Zero resistance",
"تأثير مايسنر: طرد المجال":"The Meissner effect: field expulsion",
"درجة الحرارة الحرجة":"The critical temperature",
"الرفع المغناطيسي":"Magnetic levitation",
"النفق الكمومي":"Quantum tunnelling",
"تيار النفق وحساسيته للمسافة":"The tunnelling current and its sensitivity to distance",
"تصوير الذرات":"Imaging atoms",
"أدوات النانو":"Nanotechnology tools",
"تأثيرات الحجم على الخواص":"Size effects on properties",
"نسبة السطح للحجم":"The surface-to-volume ratio",
"البلازمونات السطحية":"Surface plasmons",
"تطبيقات النانو في الطب والإلكترونيات":"Nano applications in medicine and electronics",
"المسرعات الحلقية (السنكروترون)":"Ring accelerators (the synchrotron)",
"توجيه الحزم بالمغناطيسات":"Steering beams with magnets",
"طاقات الجسيمات GeV":"Particle energies in GeV",
"مصادم الهدرونات الكبير LHC":"The Large Hadron Collider (LHC)",
"التشابك الكمومي":"Quantum entanglement",
"مفارقة EPR":"The EPR paradox",
"متباينات بل":"Bell's inequalities",
"حدود نقل المعلومات أسرع من الضوء":"Limits on faster-than-light information transfer"};
function topicL(t){return LANG==="en"?(TOPICS_EN[t]||t):t;}
Object.assign(TOPICS_EN,{"المجال بين شحنتين موجبتين مختلفتين":"The field between two different positive charges","نقطة التعادل: تساوي المجالين":"The zero point: equality of the two fields","المجال يتناسب مع الشحنة ويتناقص مع مربع المسافة":"The field is proportional to the charge and decreases with the square of the distance"});
theoryHTML=function(list){
  return list.map(e=>`<details class="th"><summary><span>${T("تجربة ","Experiment ")}${AR(e.n)}: ${LANG==="en"?(EN_T[e.n]||e.t):e.t}</span><span class="chip l${e.lvl}">${LVL[e.lvl]}</span><svg class="thchev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>
    <div class="body">${theoryBlock(e,false)}<b>${T("مواضيع النظرية:","Theory topics:")}</b><ul>${e.theory.map(t=>`<li>${topicL(t)}</li>`).join("")}</ul>
    <button class="btn sm" data-print="${e.n}">${T("تنزيل PDF","Download PDF")}</button></div></details>`).join("");
};
renderTheory=function(q){
  /* LAZY THEORY LIST: the full 120-theory list is ~91k DOM nodes. Building it
     at boot (and rebuilding it in every appended layer) while its pane is
     hidden was the main boot cost. Build it only when the Theories pane is
     actually open; setExpsPane("th") calls renderTheory on open. */
  const _thPane=document.getElementById("thPane");
  if(_thPane&&_thPane.style.display==="none"){window.__theoryDirty=true;return;}
  window.__theoryDirty=false;
  const nq=normSearch(q);
  const list=CATALOG.filter(e=>isCoreExp(e.n)&&(!q||normSearch(e.t).includes(nq)||e.theory.some(t=>normSearch(t).includes(nq))||(THEORY[e.n]&&(normSearch(THEORY[e.n].s).includes(nq)||normSearch(THEORY[e.n].fp).includes(nq)))||normSearch(EN_T[e.n]||"").includes(nq)));
  $("#theoryList").innerHTML=list.length?theoryHTML(list):'<div class="card">'+T("مفيش مواضيع مطابقة.","No matching topics.")+'</div>';
  $$("#theoryList [data-print]").forEach(b=>b.onclick=()=>openPrint(CATALOG.filter(e=>e.n===+b.dataset.print)));
};
/* ---- THEORY ACCORDION: in any collapsible theory list, ONE theory open at a
   time. Opening a theory closes every other open theory in the same list,
   then smooth-scrolls the newly opened one to the top so the reader never
   loses their place. Pressing the open theory's own summary folds it as
   usual (the native toggle handles that — this listener only acts on open). */
document.addEventListener("toggle",e=>{
  const d=e.target;
  if(!d||!d.classList||!d.open)return;
  const list=d.parentElement;if(!list)return;
  if(d.classList.contains("th")){
    list.querySelectorAll("details.th[open]").forEach(o=>{if(o!==d)o.open=false;});
    requestAnimationFrame(()=>{try{d.scrollIntoView({behavior:"smooth",block:"start"});}catch(_){/* scroll is a courtesy, never an error */}});
    return;
  }
  /* theory SECTIONS (details.thsec — the accordion inside one theory, on the
     experiment entry screen and inside the catalog theory body): opening
     one section closes the other sections of the SAME theory, exactly like
     the experiment-level accordion above — no scroll, the tapped header
     stays under the reader's finger. */
  if(d.classList.contains("thsec")){
    list.querySelectorAll("details.thsec[open]").forEach(o=>{if(o!==d)o.open=false;});
  }
},true);
openPrint=function(list){
  const ps=$("#printSheet");
  ps.innerHTML=`<button class="btn noprint" onclick="document.getElementById('printSheet').style.display='none'">✕ ${T("إغلاق","Close")}</button>
  <div class="notice noprint" style="margin-top:10px">${T("دي نسخة الطباعة. من قائمة المتصفح أو زر المشاركة في جهازك اختر «طباعة» وبعدين «حفظ كـ PDF» عشان تقرأها في البيت من غير نت.","This is the print version. From your browser menu or your device share button choose Print, then Save as PDF, to read it at home offline.")}</div>
  <h1 style="margin-top:12px">${T("أوربيتا — النظرية والقوانين","Orbita — Theory & Laws")}</h1>`+
  list.map(e=>`<h2 style="margin-top:18px">${T("تجربة ","Experiment ")}${e.n}: ${LANG==="en"?(EN_T[e.n]||e.t):e.t} (${LVL[e.lvl]} — ${LANG==="en"?(LAB_EN[e.lab]||e.lab):e.lab})</h2><p><b>${T("الهدف:","Goal:")}</b> ${LANG==="en"?(EN_G[e.n]||e.goal):e.goal}</p>${theoryBlock(e,true)}<p><b>${T("المواضيع:","Topics:")}</b> ${e.theory.map(topicL).join(LANG==="en"?", ":"، ")}</p>`).join("");
  ps.style.display="block";ps.scrollIntoView();
};
/* شاشة التجربة: النظرية الكاملة تُعرض في خطوة «الهدف والنظرية» المنفصلة تمامًا عن المعمل */
const _origOpenExp=openExp;
openExp=function(n){
  _origOpenExp(n);
  try{
    const exp=CATALOG.find(e=>e.n===n);if(!exp||!THEORY[n])return;
    const body=document.getElementById("theoryBody");
    if(body)body.innerHTML=theoryBlock(exp,false);
  }catch(e){/* theory injection must never block opening the experiment screen */}
};
/* ===== تعميق أكاديمي لكل نظرية: اشتقاق/منطق القانون (der) + الربط بنتيجة التجربة (exp) ===== */
const DEEP={};
Object.assign(DEEP,{
1:{der:"القياس في جوهره نسبة: قيمة الكمية ÷ قيمة الوحدة المعيارية. ولأن الكمية الفيزيائية نفسها لا تتغير بتغيير الوحدة، فالتحويل بين نظامين هو ضرب في عامل يساوي نسبة الوحدتين — عمليًا ضرب في «كسر قيمته واحد» مثل (100 سم / 1 م) فتُلغى الوحدة القديمة جبريًا وتبقى الجديدة، وهي طريقة «إلغاء الوحدات» التي تكشف أي تحويلة مقلوبة فورًا. وهذا أساس التحليل البُعدي: أي معادلة صحيحة يجب أن تتطابق أبعاد طرفيها (طول، كتلة، زمن) وإلا فهي خاطئة حتمًا. تعريفات حديثة ربطت الوحدات بثوابت كونية: المتر بمسافة الضوء في زمن محدد، والكيلوجرام بثابت بلانك.",exp:"في الجولات الخمس ستقدّر أولًا ثم يُقاس أمامك — والمشاهد نضيفة من أي أداة قياس أو مرجع حجمي قبل تقديرك، فمرجعك الوحيد ذاكرتك البصرية: لاحظ أن خطأك النسبي يقل عندما تثبّت فيها مراجع تعرفها يقينًا (باب الأوضة ≈ 2 م، لتر الماء = 1 كجم)، وأن جولات التحويل تُحسم بعامل واحد ثابت: البوصة 2.54 سم بالتعريف، والرطل 0.454 كجم، والجالون الأمريكي 3.785 لتر."},
2:{der:"اشتقاق فورييه يأتي من موازنة الطاقة على شريحة رقيقة من القضيب: صافي الفيض الحراري الداخل إليها يساوي معدل تغيّر طاقتها الداخلية، فينتج قانون الانتشار ∂T/∂t = α ∂²T/∂x². وفي الحالة شبه المستقرة يتكامل القانون إلى أن الفيض يتناسب مع تدرّج درجة الحرارة، والإشارة السالبة تفرضها الديناميكا الحرارية: الحرارة لا تنتقل تلقائيًا من البارد إلى الساخن.",exp:"توقع توزيعًا تدريجيًا منحنيًا لا خطوة حادة: الجبهة الحرارية تتقدم مع جذر الزمن (√t) فتتباطأ كلما ابتعدت، وحرارة المنتصف قيمة وسيطة محسوبة من شكل التوزيع كله — لهذا توقعاك مرتبطان: من قدّر الجبهة صح قدّر المنتصف أقرب."},
3:{der:"الحرارة النوعية تُعرّف إجرائيًا من المسعرات: c هي كمية الحرارة اللازمة لرفع كتلة وحدة من المادة درجة واحدة، أي dQ = mc·dT عند ثبات الضغط تقريبًا. وبتكاملها مع افتراض ثبات c في المدى الحراري المعتاد نحصل على Q = mcΔT. وارتفاع c للماء سببه الروابط الهيدروجينية التي تمتص الطاقة في كسرها وإعادة تشكيلها قبل أن تظهر كحركة حرارية.",exp:"لنفس الطاقة والكتلة، ΔT تتناسب عكسيًا مع c: الحديد (450) سيسخن نحو 9 أضعاف الماء (4186). وفي سؤال المتابعة عن الزيت: نصف c يعني ضعف ΔT بالضبط — النسبة هي كل شيء هنا."},
4:{der:"الانتشارية الحرارية α = k/(ρc) تجمع ثلاث خصائص: سرعة التوصيل k، ومقاومة التخزين الحراري ρc. ومن معادلة الانتشار يتبين أن الزمن اللازم لاختراق الحرارة عمقًا x يتناسب مع x²/α — علاقة تربيعية تفسر لماذا تسخن الطبقات السطحية بسرعة بينما يتأخر العمق طويلًا. والنحاس يتفوق على الحديد في k بنحو خمسة أضعاف وفي α بنحو خمسة أضعاف أيضًا.",exp:"في المقارنة، جبهة النحاس ستبتعد بوضوح عن جبهة الحديد في نفس الزمن (بنسبة تقارب جذر نسبة الانتشاريتين)، وحرارة منتصف النحاس أعلى لأن التوزيع كله متقدم — لا تتوقع تساويًا لمجرد تساوي مصدر الحرارة."},
5:{der:"أصل التمدد هو لاتماثل منحنى الجهد بين الذرات: قاع الجهد ليس متناظرًا، فكلما زادت طاقة الاهتزاز ازداد متوسط المسافة بين الذرات. وعلى المدى الحراري المعتاد يكون هذا الأثر خطيًا فيعطي ΔL = αL₀ΔT كتقريب من الدرجة الأولى، حيث α خاصية للمادة تتناسب عكسيًا مع قوة روابطها — لهذا يتمدد الألومنيوم أكثر من الحديد، والإنفار بالكاد يتمدد.",exp:"الاستطالة المتوقعة صغيرة بمعايير العين (ملليمترات لقضيب قصير حتى مع تسخين قوي) لأن α بترتيب 10⁻⁵ لكل درجة — تقديرك يجب أن يقاوم المبالغة: التمدد حقيقي ومهم هندسيًا، لكنه ليس قفزة مرئية ضخمة."},
6:{der:"الكثافة تُعرّف ρ = m/V، وقاعدة الطفو تُشتق بتكامل ضغط السائل الهيدروستاتيكي (P = ρgh) على سطح الجسم المغمور: المحصلة الرأسية تساوي وزن السائل المزاح بالضبط. وعند الاتزان للجسم الطافي يتساوى وزنه مع وزن الجزء المزاح، فينتج أن نسبة الحجم الغارق تساوي نسبة كثافة الجسم إلى كثافة السائل — نتيجة مستقلة عن الشكل تمامًا.",exp:"عمق الغوص الذي تتوقعه هو نسبة مئوية مباشرة: جسم كثافته 60٪ من كثافة الماء يغوص 60٪ من ارتفاعه. وإن تجاوزت كثافته كثافة الماء فلن يوجد اتزان طافٍ وسيغرق بالكامل — راقب لمعة السطح والمادة المصنوع منها الجسم كقرينة على الكثافة."},
7:{der:"التوتر السطحي له تعريفان متكافئان: قوة لكل وحدة طول على خط التماس، أو طاقة لكل وحدة مساحة سطح. وأصله أن جزيء السطح يفقد نصف روابطه تقريبًا مقارنة بجزيء العمق، فيصبح السطح في حالة طاقة أعلى يقاوم التمدد. ومنه تُشتق معادلة يونج-لابلاس لفرق الضغط عبر سطح منحني، وهي ما يفسر كروية القطرات الصغيرة وقدرة الغشاء السطحي على حمل أوزان خفيفة.",exp:"توقع عدد قطرات أكبر بكثير من التقدير الأول: القبة المتكونة فوق العملة ترفع السطح فوق مستوى الحافة بفضل التوتر، فتستوعب العملة الكبيرة عادة 30–40 قطرة. والصابون يهدم هذا الأثر لأنه يخفض γ إلى نحو النصف."},
8:{der:"قانون ستوكس هو حل معادلات نافييه-ستوكس في نظام التدفق الزاحف (عدد رينولدز أقل بكثير من 1) حول كرة: تتوزع الإجهادات اللزجة والضغط على سطحها فتنتج مقاومة 6πηrv. والسرعة الحدية تأتي من موازنة ثلاث قوى: الوزن إلى أسفل، والطفو والمقاومة اللزجة إلى أعلى؛ وحين تتساوى تصبح السرعة ثابتة مهما طال النزول.",exp:"الكرة تصل سرعتها الحدية خلال لحظات ثم تنزل بسرعة ثابتة — فموضعها بعد زمن معين يتناسب خطيًا تقريبًا مع الزمن لا تربيعيًا كما في السقوط الحر. واللزوجة تنخفض بشدة مع الحرارة، لذا زيت ساخن يعني نزولًا أسرع بكثير."},
9:{der:"قانون الضغط الهيدروستاتيكي يأتي من توازن قوى عنصر سائل ساكن: dP/dz = ρg، وبتكامله من السطح P = ρgh مستقلًا عن شكل الوعاء. أما سرعة النفاث فيعطيها قانون توريشيلي من حفظ الطاقة الميكانيكية (أو معادلة برنولي بين السطح والثقب): mgh = ½mv² فتكون v = √(2gh) — أي إن سرعة خروج الماء من عمق h تساوي سرعة سقوط حر من نفس الارتفاع.",exp:"مدى النفاث الأفقي يجمع بين سرعة الخروج وزمن السقوط من ارتفاع الثقب عن الأرض؛ مضاعفة العمق تزيد السرعة بمعامل √2 فقط لا الضعف. وثقب قرب القاع في خزان ممتلئ يعطي مدى بمقياس عشرات السنتيمترات لا أمتار."},
10:{der:"قانون بويل ينتج من النظرية الحركية: الضغط هو متوسط زخم التصادمات مع الجدران، P = (1/3)ρ⟨v²⟩. وعند ثبات درجة الحرارة يثبت متوسط الطاقة الحركية للجزيئات، فيصبح الضغط متناسبًا مع عدد الجزيئات في وحدة الحجم أي عكسيًا مع الحجم — فيثبت حاصل PV. ويفترض القانون غازًا مثاليًا: جزيئات نقطية بلا قوى بينية إلا عند التصادم.",exp:"نصف الحجم يعني ضعف الضغط بالضبط عند ثبات الحرارة، وربع الحجم يعني أربعة أضعاف. انتبه لشرط التجربة: الضغط البطيء يحافظ على الحرارة ثابتة، أما الضغط المفاجئ فيسخّن الغاز مؤقتًا ويخرج عن القانون حتى يبرد."},
11:{der:"قانون أوم يُشتق من نموذج درود للإلكترونات في المعدن: بين تصادمين يتسارع الإلكترون بالمجال الكهربائي فيكتسب سرعة انجراف v = eEτ/m حيث τ زمن التصادم، فتكون كثافة التيار J = σE بمعامل توصيل ثابت للمادة. وبتكامله على موصل منتظم نحصل على V = IR. القانون إذن إحصائي تقريبي يصلح للمعادن عند حرارة ثابتة، وينهار في أشباه الموصلات والغازات والمصابيح المتوهجة حيث تتغير المقاومة مع الحرارة.",exp:"التيار يتناسب طرديًا مع الجهد وعكسيًا مع المقاومة، وسيرتبط في المحاكاة بأثرين مرئيين: سطوع المصباح وسرعة انجراف الشحنات. في الجولتين قارن النسب لا الأرقام المطلقة: مضاعفة الجهد مع ثبات المقاومة تعني ضعف التيار."},
12:{der:"قوانين التوصيل فرع مباشر من قانوني كيرشوف: على التوالي يمر التيار نفسه في العناصر كلها وتتجمع الجهود، فتتجمع المقاومات. وعلى التوازي يتساوى الجهد على الفروع وتتجمع التيارات، فتتجمع مقلوبات المقاومات (الموصلات). والنتيجة اللافتة أن المقاومة المكافئة على التوازي أصغر دائمًا من أصغر فرع، لأن إضافة فرع تعني إضافة مسار للتيار لا عائقًا في طريقه.",exp:"مصباحان متماثلان على التوازي: المكافئة نصف مقاومة الفرع، والتيار الكلي ضعف تيار التوالي لنفس البطارية، وكل مصباح يأخذ الجهد كاملًا فيسطع بكامل قوته — على عكس التوالي حيث يتقاسمان الجهد ويخفتان معًا."},
13:{der:"مجال السلك المستقيم ينتج من قانون أمبير في صورته التكاملية: ∮B·dl = μ₀I. وبالتماثل الأسطواني حول السلك يكون B ثابتًا على دائرة نصف قطرها r واتجاهه مماسي لها، فيخرج B = μ₀I/(2πr) مباشرة — ويؤكده قانون بيوت-سافار بالتكامل على عناصر السلك. الاتجاه تحدده قاعدة اليد اليمنى، والمجال يضعف مع البعد لا مع مربعه.",exp:"انحراف البوصلة محصلة مجالين متعامدين تقريبًا: مجال الأرض الثابت ومجال السلك؛ زاوية الانحراف تزيد مع التيار وتقل مع البعد عن السلك، وعكس التيار يعكس جهة الانحراف. لن تلف الإبرة دورة كاملة لأن مجال الأرض ما زال حاضرًا في المحصلة."},
14:{der:"داخل ملف لولبي طويل يعطي قانون أمبير B ≈ μ₀nI حيث n عدد اللفات لكل وحدة طول. وإدخال قلب حديدي يضيف استقطاب المادة المغناطيسي: B = μ₀(H + M) بنفاذية نسبية قد تبلغ آلافًا، حتى يتشبع القلب فتتوقف الزيادة. وقوة الرفع عند سطح القطب تتناسب مع B² مضروبة في المساحة، لذا تبدو الزيادة مع اللفات قريبة من الخطية في المدى العملي قبل التشبع.",exp:"مضاعفة اللفات مع ثبات التيار تضاعف قوة الجذب تقريبًا في المدى غير المشبع — توقع نحو 12 مشبكًا بدل 6. وإزالة القلب الحديدي تهبط بالقوة هبوطًا حادًا رغم بقاء اللفات والتيار، لأن معظم التضخيم كان من القلب لا من السلك."},
15:{der:"قانون فاراداي ε = −N·dΦ/dt يوحّد صورتين: قوة لورنتز على شحنات موصل يتحرك في مجال، وتولّد مجال كهربائي دوّار عند تغيّر مجال مغناطيسي (معادلات ماكسويل). والإشارة السالبة هي قانون لنز، وهو ليس إضافة مستقلة بل نتيجة لحفظ الطاقة: لو عاون التيار المستحث التغيّر الذي ولّده لحصلنا على طاقة من لا شيء وحركة دائمة.",exp:"الحاكم الوحيد هو سرعة تغيّر الفيض لا قيمته: مغناطيس قوي ساكن يعطي صفرًا تمامًا، وحركة سريعة ذهابًا وإيابًا تعطي أكبر انحراف، وعكس اتجاه الحركة يعكس اتجاه التيار لحظيًا. قارن دائمًا بمعدل التغيّر لا بحجم المغناطيس."},
16:{der:"شحن المكثف محكوم بمعادلة تفاضلية من الرتبة الأولى: من كيرشوف V₀ = IR + Q/C مع I = dQ/dt نحصل على RC·dQ/dt + Q = CV₀، وحلها أسي يقترب من الشحنة النهائية بثابت زمني τ = RC. وعند t = τ تكون النسبة 1 − e⁻¹ = 63.2٪ تحديدًا — الرقم ليس تقريبًا تجريبيًا بل ثابت رياضي من حل المعادلة. والتفريغ أسي متماثل نحو الصفر.",exp:"لا تتوقع 50٪ بعد ثابت زمني واحد — المنحنى الأسي سريع في بدايته فيصل 63٪، ثم يتباطأ: 86٪ بعد ثابتين، و99٪ بعد خمسة. هذا الشكل نفسه سيطاردك في الاضمحلال الإشعاعي وتبريد الأجسام: كلما رأيت ثابتًا زمنيًا فكّر أسيًا لا خطيًا."},
17:{der:"قانون العقدة تعبير عن حفظ الشحنة في الحالة المستقرة: الشحنة لا تتراكم عند نقطة تفرّع، فمجموع التيارات الداخلة يساوي الخارجة (وهو حالة خاصة من معادلة الاستمرارية ∇·J = −∂ρ/∂t). وقانون الحلقة تعبير عن حفظ الطاقة وكون المجال الكهروستاتيكي محافظًا: الشغل حول مسار مغلق صفر، فمجموع تغيرات الجهد حول أي حلقة صفر مهما تعقدت الدائرة.",exp:"عقدة دخلها 5 أمبير وخرج منها فرع بـ2 أمبير: الفرع الثاني 3 أمبير حتمًا — لا توجد درجة حرية. وفي أسئلة المتابعة تدرّب على الحالتين: تياران داخلان يجمعان أولًا، والمشي حول حلقة كاملة يجب أن يعيدك إلى جهدك الابتدائي بالضبط."},
18:{der:"المجال الكلي عند أي نقطة هو الجمع الاتجاهي لمجالات الشحنات (مبدأ التراكب)، وكل مجال يتبع كولوم E = kQ/r² متناسبًا عكسيًا مع مربع المسافة. نقطة الانعدام بين شحنتين موجبتين تتطلب تساوي المقدارين وتعاكس الاتجاهين، فينتج شرط Q₁/x² = Q₂/(d−x)² أي أن نسبة المسافتين تساوي جذر نسبة الشحنتين. وبين شحنتين مختلفتي الإشارة يكون المجالان بينهما في اتجاه واحد فلا انعدام بينهما إطلاقًا.",exp:"النقطة دائمًا أقرب إلى الشحنة الأضعف لأنها تحتاج قربًا أكبر لتعادل أثر الأقوى، وبنسبة جذرية لا خطية: شحنة أربعة أضعاف تبعد النقطة إلى ثلث المسافة من الضعيفة لا خُمسها. في مشهد التجربة الموجبة أكبر من السالبة، فتوقع النقطة في النصف الأقرب للسالبة."},
19:{der:"القدرة الكهربائية مشتقة من تعريف الجهد: نقل شحنة q عبر فرق جهد V يبذل شغلًا qV، وبقسمة الطرفين على الزمن نحصل على P = VI، ومع أوم تتفرع إلى P = I²R = V²/R. أما الطاقة المستهلكة فهي تكامل القدرة زمنيًا، ووحدة المحاسبة التجارية الكيلوواط·ساعة تساوي 3.6 ميجا جول. الخطأ الشائع هو مقارنة القدرات وحدها مع تجاهل الزمن.",exp:"احسب حاصل الضرب دائمًا: سخان 2000 واط لساعة واحدة = 2000 واط·ساعة، يتفوق على لمبة 100 واط لعشر ساعات = 1000. وفي المتابعة بنفس الزمن تنحسم المقارنة بنسبة القدرات مباشرة، والوحدة الواحدة هي كيلوواط واحد لمدة ساعة."},
20:{der:"قوة المجال على موصل حامل للتيار هي مجموع قوى لورنتز على شحناته المتحركة: F = BIL·sinθ، واتجاهها يعطيه حاصل الضرب الاتجاهي أي قاعدة فليمنج لليد اليسرى. وعلى ملف مستطيل في مجال منتظم تعمل القوة على ضلعيه المتقابلين في اتجاهين متعاكسين فتنشأ ازدواجية بعزم τ = NBIA·sinθ. والمبدّل الميكانيكي يقلب التيار كل نصف دورة ليبقى العزم في جهة الدوران نفسها.",exp:"عكس التيار وحده أو المجال وحده يعكس اتجاه الدوران، وعكسهما معًا يلغي الأثر فيستمر الدوران الأصلي — تتبّع عاملًا واحدًا في كل مرة. هذه الزوجية في الإشارات هي مفتاح كل أسئلة هذه التجربة ومتابعاتها."}
});
Object.assign(DEEP,{
21:{der:"معادلة حركة البندول تأتي من عزم وزن الكرة حول نقطة التعليق: لزاوية إزاحة θ يكون العزم −mgL·sinθ، فتصبح المعادلة θ'' = −(g/L)sinθ. وللزوايا الصغيرة sinθ ≈ θ فتتحول إلى معادلة مذبذب توافقي بسيط حلها جيبي وترددها √(g/L) — ولهذا يختفي أثر الكتلة (تقسم على العزم والقصور معًا) وتختفي السعة الصغيرة من الزمن.",exp:"بندول المتر يقارب ثانيتين للدورة الكاملة. والعلاقة جذرية: أربعة أضعاف الطول تعطي ضعف الزمن فقط. في المشهد قارن طول الخيط بعدد وحدات بصرية ثابتة، ولا تدع كتلة الكرة تخدعك فهي لا تدخل في النتيجة."},
22:{der:"السقوط الحر حركة بعجلة ثابتة g، وبتكاملها مرة نحصل على السرعة v = gt ومرتين على المسافة h = ½gt². واستقلال الزمن عن الكتلة نتيجة عميقة: قوة الجاذبية تتناسب مع الكتلة القصورية نفسها في قانون نيوتن الثاني فيلغي كل منهما الآخر — وهو مبدأ التكافؤ الذي بنى عليه أينشتاين النسبية العامة لاحقًا. مقاومة الهواء وحدها تكسر هذا الاستقلال للأجسام الخفيفة واسعة السطح.",exp:"الزمن يتناسب مع جذر الارتفاع: أربعة أدوار (12 مترًا) تحتاج نحو 1.6 ثانية، وتسعة أدوار لا تحتاج ثلاثة أضعاف بل 2.4 ثانية تقريبًا. كل جولة عمارة مختلفة الارتفاع — عدّ الأدوار وطبّق الجذر لا التناسب الخطي."},
23:{der:"الاحتكاك الحركي يُنمذج بقانون كولوم التجريبي f = μN، وأصله المجهري تشابك نتوءات السطحين والتصاقها وانكسارها المتكرر. ومسافة التوقف تأتي من نظرية الشغل والطاقة: شغل الاحتكاك على المسافة d يستنفد طاقة الحركة الابتدائية، ½mv² = μmg·d، فتكون d = v²/(2μg) — مستقلة عن الكتلة وتربيعية في السرعة.",exp:"السجادة الخشنة (μ أكبر بعدة أضعاف من التلج) توقف الصندوق في أقصر مسافة بفارق درامي، والطاقة لا تختفي بل تتحول إلى حرارة في السطحين. والعجلات تستبدل بالاحتكاك الانزلاقي احتكاك دحرجة أصغر بعشرات المرات فتطول المسافة كثيرًا."},
24:{der:"الوزن الظاهري في سائل ينتج من طرح قوة الطفو (تكامل الضغط الهيدروستاتيكي على سطح الجسم = ρf·V·g) من الوزن الحقيقي. وبقسمة المعادلة على الوزن نفسه نحصل على النسبة الأنيقة: الوزن الظاهري ÷ الوزن = 1 − ρf/ρbody، وهي تعتمد على نسبة الكثافتين فقط — لا على حجم الجسم ولا عمقه ما دام مغمورًا بالكامل.",exp:"حجر كثافته 2.5 ضعف الماء يحتفظ بـ 1 − 1/2.5 = 60٪ من وزنه مغمورًا. وكلما اقتربت كثافة الجسم من كثافة الماء ازداد فقدان الوزن حتى يكاد ينعدم عند التساوي — وهو أساس عمل مقاييس الكثافة بالغمر."},
25:{der:"سرعة الموجة في الوتر تأتي من تطبيق قانون نيوتن الثاني على عنصر وتر مشدود: القوة المحصلة من فرق اتجاهي الشد عند طرفي العنصر تعطي معادلة الموجة بسرعة v = √(T/μ). وشرط العقدتين عند الطرفين المثبتين يفرض أن يكون طول الوتر عددًا صحيحًا من أنصاف الأطوال الموجية، فالتردد الأساسي f₁ = v/(2L) — النمط الأبسط ببطن واحدة.",exp:"الوتر الأسمك (μ أكبر) يعطي ترددًا أقل بنسبة الجذر: أربعة أضعاف الكتلة الخطية تعني نصف التردد. وتر الجيتار الأسمك عند 82 هرتز تقريبًا مقابل 330 للأنحف — في المشهد قدّر من السمك والشد معًا لا من الطول وحده."},
26:{der:"الممانعة مفهوم يعمم المقاومة للتيار المتردد بأعداد مركبة: للملف V = L·dI/dt يعطي مع إشارة جيبية نسبة جهد إلى تيار تخيلية jωL، فالمقدار XL = 2πfL والتيار يتأخر ربع دورة. وللمكثف I = C·dV/dt يعطي XC = 1/(2πfC) والتيار يسبق ربع دورة. التضاد في اتجاه التغير مع التردد سببه أن أحدهما يقاوم تغيّر التيار والآخر يقاوم تراكم الشحنة.",exp:"مضاعفة التردد تضاعف XL وتنصّف XC في آن واحد. وعند الترددات المنخفضة جدًا يتصرف المكثف كدائرة مفتوحة والملف كسلك، وعند العالية يتبادلان الأدوار — احفظ هذين الحدين وستحل معظم الأسئلة بالاستبعاد."},
27:{der:"ممانعة دائرة RLC على التوالي Z = R + j(ωL − 1/(ωC)). والتيار يبلغ أقصاه عندما ينعدم الجزء التخيلي، أي ωL = 1/(ωC)، فتكون ω₀ = 1/√(LC) — عندها يلغي أثر الملف والمكثف أحدهما الآخر طوريًا رغم بقاء جهدهما الفردي كبيرًا أحيانًا. وعامل الجودة Q = ω₀L/R يقيس حدة القمة وانتقائية الدائرة.",exp:"القمة ليست عند منتصف محور التردد بالضرورة بل عند f₀ المحسوبة من L وC؛ وكلما صغرت R ازدادت القمة حدة وارتفاعًا. في المشهد اسحب علامتك حيث تتوقع انعدام صافي الممانعة التخيلية، وقارن حدة المنحنى بفكرة عامل الجودة."},
28:{der:"المحول تطبيق مباشر لقانون فاراداي على ملفين يشتركان في الفيض نفسه عبر قلب حديدي: الجهد لكل لفة (dΦ/dt) واحد للملفين، فتتناسب الجهود الكلية مع عدد اللفات. وحفظ الطاقة للمحول المثالي يفرض Vp·Ip = Vs·Is، أي إن رفع الجهد يكون على حساب التيار المتاح. والقلب يفشل مع التيار المستمر لأن الفيض الثابت لا يحث شيئًا بعد لحظة التوصيل.",exp:"نسبة 100 إلى 500 لفة مع دخل 220 فولت تعطي 1100 فولت خروجًا — محول رافع. وتذكّر الثمن: التيار الأقصى في الثانوي خُمس تيار الابتدائي تقريبًا، ومع بطارية مستمرة ينهار الخرج إلى الصفر مهما كانت نسبة اللفات."},
29:{der:"سلوك الوصلة PN تصفه معادلة شوكلي I = Is(e^(V/nVT) − 1) حيث VT = kT/e ≈ 26 مللي فولت عند حرارة الغرفة؛ الأُسّية تعني أن التيار يتضاعف مع كل زيادة جهد صغيرة بعد منطقة العتبة العملية (نحو 0.7 فولت للسيليكون المرتبطة بفجوة نطاقه 1.1 إلكترون فولت). وفي الانحياز العكسي يتوقف التيار عند تيار التشبع الضئيل حتى جهد الانهيار.",exp:"جهد أمامي 0.5 فولت دون العتبة يعني تيارًا مهملًا عمليًا رغم صحة الاتجاه — العتبة بوابة لا منحدر لطيف. ومع مصدر متردد يمر نصف الموجة الموجب فقط: تقويم نصف موجي تراه في نبض اللمبة."},
30:{der:"البوابات المنطقية دوال على متغيرات ثنائية يحكمها الجبر البولياني، وأي دالة منطقية مهما تعقدت يمكن تركيبها من بوابة شاملة واحدة (NAND أو NOR). وجدول الحقيقة هو التعداد الكامل لـ 2^n من تركيبات المداخل، وهو وصف مكتمل للدائرة لا يحتاج معه أي غموض. والنصف الجامع يأتي من تحليل الجمع الثنائي لخانتين: خانة الجمع هي XOR لأنها تساوي 1 عند اختلاف المدخلين، والحمل هو AND لأنه لا يحدث إلا باجتماعهما.",exp:"وأنت تبني في المختبر، راقب الصف المضيء في جدول الحقيقة وهو يطابق مداخلك لحظيًا — هذه هي طريقة المهندس للتحقق. وفي التحدي توقع Y بتتبع الإشارة ذهنيًا عبر البوابتين مرحلة مرحلة، ولا تنس أن مخرج الأولى X قد يكون مدخلًا للثانية."},
31:{der:"تداخل الغشاء الرقيق ينتج من انعكاسين: عن السطح الأمامي (ينعكس بقلب طور π لأنه عن وسط أكثف بصريًا) وعن الخلفي (بلا قلب). فرق المسار البصري ذهابًا وإيابًا 2nt، وباحتساب قلب الطور يصبح شرط البناء 2nt = (m + ½)λ وشرط الهدم 2nt = mλ. ولهذا تعتمد الألوان الظاهرة على السمك ومعامل الانكسار وزاوية النظر معًا.",exp:"غشاء بسمك يقارب الصفر يطفي كل الألوان تقريبًا (لهذا تسودّ قمة الفقاعة قبل انفجارها)، وزيادة السمك تمرر ألوان البناء لونًا بعد لون. من اللون الغالب في المشهد تستطيع تقدير السمك بترتيب مئات النانومترات لا الميكرومترات."},
32:{der:"في حلقات نيوتن يكون سمك طبقة الهواء بين العدسة والسطح المستوي دالة في نصف القطر: t ≈ r²/(2R) لهندسة الكرة المماسة. وبشرط التداخل الهدام للحلقات المعتمة 2t = mλ نحصل على r_m² = mλR — علاقة تربيعية تجعل الحلقات تتقارب كلما ابتعدنا عن المركز، وتحوّل قياس الأقطار إلى قياس دقيق للطول الموجي أو انحناء العدسة.",exp:"ترتيب الألوان عبر بقعة الزيت خريطة سمك: كل تكرار كامل لطيف الألوان يعني زيادة سمك بمقدار يقابل رتبة تداخل إضافية. موضع لون الرتبة الثانية إذن أبعد عن أنحف نقطة من لون الرتبة الأولى — فكّر بتدرج السمك من مركز البقعة إلى أطرافها."},
33:{der:"النظرية الكمومية للضوء تفترض أن طاقة الإشعاع محزومة في فوتونات E = hf. وفي التصادم الواحد يمتص إلكترون واحد فوتونًا واحدًا كاملًا، فمن حفظ الطاقة: hf = φ + KE_max حيث φ دالة الشغل اللازمة لانتزاع الإلكترون من سطح المعدن. وشدة الضوء تحدد عدد الفوتونات لا طاقة كل منها — وهذا يفسر وجود تردد حدي f₀ = φ/h لا انبعاث دونه مهما طال التعريض أو اشتد الضوء، ويفسر فورية الانبعاث.",exp:"قبل أن تتوقع طاقة، احسم سؤال العتبة أولًا: قارن طاقة الفوتون (نحو 0.414 إلكترون فولت لكل 10¹⁴ هرتز) بدالة الشغل. إن تجاوزها فالطاقة الحركية القصوى هي الفرق فقط، وزيادة الشدة تزيد عدد الإلكترونات لا سرعتها — وهذه هي النقطة التي يختبرها تقديرك الثاني."},
34:{der:"شعاع الإلكترونات في مجال مغناطيسي منتظم يخضع لقوة لورنتز F = evB العمودية على السرعة دائمًا، فتعمل كقوة جذب مركزي: evB = mv²/r ومنها r = mv/(eB). وبربط السرعة بجهد التعجيل من حفظ الطاقة ½mv² = eV نحصل على e/m = 2V/(B²r²) — قياس نصف القطر والمجال والجهد يكفي لاستخراج ثابت ذري أساسي بلغت قيمته 1.76×10¹¹ كولوم/كجم، أكبر بألفي مرة من نظيرها لأيون الهيدروجين.",exp:"نصف القطر يتناسب طرديًا مع السرعة وعكسيًا مع المجال: مجال أقوى يعني قوسًا أحدّ وأصغر. في المشهد قدّر من حدة الانحناء الظاهرة — إلكترونات أسرع تستقيم مساراتها أكثر وتحتاج مجالًا أقوى لثنيها بنفس القدر."},
35:{der:"فرانك-هيرتز تجربة تصادمات: الإلكترون المعجّل بجهد V يملك طاقة eV. ما دامت دون أول مستوى إثارة للذرة (4.9 إلكترون فولت للزئبق) كانت تصادماته مرنة لاختلاف الكتل الهائل فلا يفقد طاقة تذكر. وعند بلوغ العتبة يصبح التصادم غير مرن فيمتص فرق الطاقة كاملًا كمًا واحدًا، فيهبط التيار الواصل للمجمع. وتكرار الطاقة مرتين وثلاثًا يسمح بإثارتين وثلاث متتاليات فتتكرر الهبوطات دوريًا.",exp:"الهبوطات عند مضاعفات 4.9 فولت بالضبط: 4.9 ثم 9.8 ثم 14.7 — الانتظام نفسه هو الدليل على تكميم مستويات الطاقة. لا تتوقع هبوطًا عند قيم وسيطة عشوائية؛ الذرة لا تقبل كسورًا من كم الإثارة الأول."},
36:{der:"تشتت رذرفورد يُشتق من مدار جسيم مشحون في مجال كولوم لشحنة نقطية ثقيلة: العلاقة بين معامل التصادم وزاوية التشتت تعطي مقطعًا تفاضليًا يتناسب مع 1/sin⁴(θ/2) — ينهار احتمال الزوايا الكبيرة انهيارًا حادًا لأنها تتطلب مرورًا شبه مباشر عبر النواة متناهية الصغر. وملاحظة أن معظم الجسيمات عبرت دون انحراف يذكر فرضت أن الذرة فراغ في أغلبها وأن كتلتها وشحنتها مركزة في نواة بقطر نحو 10⁻¹⁵ متر.",exp:"النسبة التاريخية نحو 1 من كل 8000 جسيم انحرف أكثر من 90 درجة — أي نحو 0.0125٪ فقط، أصغر بكثير من الإحساس المعتاد بالنسب المئوية. تقديرك يجب أن يكون قريبًا من الصفر على السلايدر، والدرس العملي: الفراغ الذري أوسع مما تتصور بكثير."},
37:{der:"نموذج بور يفرض تكميم الزخم الزاوي mvr = nħ على مدارات دائرية توازن فيها قوة كولوم قوة الجذب المركزي، فينتج نصف قطر وطاقة منفصلان: E_n = −13.6/n² إلكترون فولت للهيدروجين. والانتقال بين مستويين يشع أو يمتص فوتونًا طاقته الفرق بالضبط hf = E_i − E_f — فينشأ الطيف الخطي، وتحدد سلسلة بالمر (الهبوط إلى n=2) خطوط الضوء المرئي وأشهرها H-alpha عند 656 نانومتر.",exp:"الهبوط من 3 إلى 2 فرق طاقته 1.89 إلكترون فولت يقابل الأحمر — احفظ هذا الخط مرجعًا. والهبوط إلى المستوى الأول فرقه أكبر (10.2) فيقع فوق البنفسجي، وإلى الثالث فرقه أصغر فيقع تحت الأحمر: كلما كبر الفرق قصر الطول الموجي."},
38:{der:"الترانزستور ثنائي الوصلة يعمل بحقن حاملات أقلية عبر قاعدة رفيعة جدًا: تيار القاعدة الصغير يتحكم في تدفق أكبر بكثير من الحاملات من الباعث إلى المجمع، ونسبتهما β تتحدد بكفاءة الحقن واحتمال عبور القاعدة دون اتحاد. وفي المنطقة النشطة (وصلة المجمع منحازة عكسيًا) تكون العلاقة I_C = β·I_B خطية تقريبًا، بينما ينهار التحكم في التشبع حيث يتحدد التيار بالدائرة الخارجية.",exp:"β = 100 مع قاعدة 0.2 مللي أمبير يعطي مجمعًا 20 مللي أمبير — ضرب بسيط لكنه قلب التضخيم كله. وقطع تيار القاعدة يقطع المجمع فورًا (المفتاح مغلق)، وتشبع التيار رغم زيادة القاعدة علامة خروجك من المنطقة النشطة لا عطلًا."},
39:{der:"المقاومة الضوئية تعتمد على التوصيل الضوئي في أشباه الموصلات: فوتون طاقته فوق فجوة النطاق يولّد زوج إلكترون-ثقب حرًا، فتزداد كثافة الحاملات وبالتالي التوصيلية σ = neμ مع شدة الضوء، وتنهار المقاومة من مرتبة الميجا أوم في الظلام إلى مرتبة الكيلو أوم أو أقل في الإضاءة. وعمليًا تُقرأ عبر مجزئ جهد يحوّل تغيّر المقاومة إلى تغيّر جهد قابل للقياس والتحكم.",exp:"إضاءة غرفة عادية حالة وسيطة: لا ظلام الميجا أوم ولا شمس المئات القليلة — توقع كيلو أومات في المدى الأوسط من السلايدر. والعلاقة شديدة اللاخطية: معظم الانهيار يحدث في أول زيادة إضاءة ثم يتشبع التغير."},
40:{der:"الاستقطاب خطوة تأتي من كون موجات الضوء مستعرضة: المجال الكهربائي يهتز عموديًا على الانتشار. ومرشح الاستقطاب يُسقط مركبة المجال على محور نفاذه E·cosθ، وبما أن الشدة تتناسب مع مربع سعة المجال ينتج قانون مالوس I = I₀cos²θ مباشرة. أما الضوء الطبيعي غير المستقطب فهو خليط عشوائي الاتجاهات متوسط cos² فيه يساوي النصف لأي زاوية مرشح.",exp:"عند 45 درجة: cos² يساوي 0.5 تمامًا فتنفذ نصف الشدة. وعند 90 درجة صفر كامل، ومرشحان متعامدان يحجبان كل شيء مهما كان الأول نافذًا — استخدم هاتين الحالتين الحديتين مرساة لأي زاوية بينهما."}
});
Object.assign(DEEP,{
41:{der:"عداد جايجر يعمل بالتأين والانهيار المضاعف: جسيم مشحون يعبر الغاز فيؤين ذرات على مساره، والإلكترونات الناتجة تتسارع في المجال العالي حول السلك المركزي فتؤين بدورها في انهيار تاونزند ينتج نبضة كهربائية موحدة الحجم تُعدّ. ولأن الاضمحلال نفسه عملية عشوائية باحتمال ثابت لكل نواة، تتبع العدّات توزيع بواسون: تباينها يساوي متوسطها، فالتذبذب حول المتوسط طبيعة إحصائية لا خطأ في الجهاز.",exp:"في 10 ثوانٍ من عينة نشطة توقع مئات العدّات بتوزيع غير منتظم ثانية بثانية — أعمدة قريبة الارتفاع بلا نمط. وتغيير الظرف في القياس الثاني يتبع قوانين صارمة: نصف المسافة يعني نحو أربعة أضعاف المعدل (تربيع عكسي)، والرصاص يوهن ولا يلغي."},
42:{der:"قانون الاضمحلال ينتج من فرضية واحدة: لكل نواة احتمال ثابت λ للاضمحلال في وحدة الزمن مستقل عن عمرها وتاريخها. فيكون معدل النقص dN/dt = −λN، وحله الأسي N = N₀e^(−λt). وعمر النصف T½ = ln2/λ هو الزمن الذي ينصف فيه العدد أيًا كانت قيمته الابتدائية — خاصية لا ذاكرة للعملية تجعل التنصف يتكرر بنفس الزمن إلى ما لا نهاية نظريًا.",exp:"بعد عمر نصف واحد 50٪، وبعد اثنين 25٪، وبعد ثلاثة 12.5٪ — النسب تتقارب إلى الصفر ولا تبلغه بخطوات متساوية. إن رأيت في المشهد زمنًا يعادل 1.5 عمر نصف فتوقع نحو 35٪ لا 25٪: الأسي أبطأ من حساب القسمة المباشرة بعد النصف الأول."},
43:{der:"طاقة الربط تُعرّف من عيب الكتلة: كتلة النواة أقل من مجموع كتل نيوكليوناتها منفردة بمقدار Δm، والفرق ظهر طاقة عند التكوين B = Δmc². ومنحنى B لكل نيوكليون يرتفع سريعًا ثم يبلغ ذروته عند النيكل-62 (نحو 8.795 ميجا إلكترون فولت، يليه الحديد-56 عند 8.790) ثم يهبط ببطء — نتيجة تنافس القوة النووية الجاذبة قصيرة المدى والتنافر الكولومبي طويل المدى الذي يتراكم مع عدد البروتونات.",exp:"الحديد هو الحكم: أي نواة أخف منه تكسب استقرارًا بالاندماج نحوه، وأي أثقل تكسب بالانشطار نحوه. قارن دائمًا طاقة الربط لكل نيوكليون لا الكلية — فاليورانيوم كليته أكبر لكن نصيب النيوكليون الواحد أقل، وهذا النصيب هو مقياس الاستقرار الحقيقي."},
44:{der:"اختلاف الاختراق يرجع لآلية فقد الطاقة: جسيم ألفا ثقيل ومضاعف الشحنة فيفقد طاقته بالتأين الكثيف على مسار قصير (تصفه معادلة بيته) فيتوقف في ورقة. والإلكترون (بيتا) أخف بكثير فيمتد مداه أمتار هواء ومليمترات معدن. أما فوتون جاما فلا مدى قاطع له: يتوهن إشعاعه أسيًا باحتمالات التفاعل (كهروضوئي وكومبتون وتكوين أزواج) فيعبر سماكات كبيرة بنسبة متناقصة.",exp:"بعد الورقة والرصاص الرفيع يبقى جاما وحده مؤثرًا — ولهذا هو الأخطر خارجيًا رغم أن ألفا أخطرها إن دخل الجسم. القاعدة العملية: الأكثر تأيينًا هو الأقصر مدى، والمدرع الصحيح يختار حسب النوع لا حسب قوة المصدر."},
45:{der:"تجربة يونج تُشتق من تراكب موجتين متماسكتين من شقين يفصلهما d: فرق المسار عند زاوية θ هو d·sinθ، والبناء عند مساواته مضاعفات صحيحة من λ والهدم عند أنصافها. وفي هندسة الشاشة البعيدة يتحول الشرط إلى مواضع خطية منتظمة بعرض هدبة Δy = λL/d — فكلما اتسع فصل الشقين ضاقت الهدب، وكلما طالت الموجة أو بعدت الشاشة اتسعت.",exp:"الهدبة المضيئة الثانية على بُعد عرضي هدبتين من المركز المضيء. ومضاعفة فصل الشقين تنصّف عرض الهدبة فتتقارب القمم — إن تغير المشهد بين جولة وأخرى أعد حساب العرض من النسبة لا من الذاكرة البصرية وحدها."},
46:{der:"المحزز يعمم الشقين إلى N شقًا منتظمًا: القمم الرئيسية عند d·sinθ = mλ نفسها، لكن تداخل N موجة يجعلها أحدّ بمعامل N وأسطع بمعامل N²، وقدرة الفصل الطيفي R = mN تحدد أقرب طولين موجيين قابلين للتمييز. وهذا هو مبدأ المطياف الحديث: زاوية كل لون تقاس فتُستخرج λ بدقة تتجاوز بكثير ما تتيحه المنشورات.",exp:"الخط الذي تتوقع موضعه على تدريج الأطوال الموجية يتبع لونه مباشرة: الأحمر نحو 650 نانومتر والأخضر نحو 530 والبنفسجي نحو 420. والخطوط أحدّ وأسطع من طيف الشقين — حدة القمة علامة المحزز المميزة في المشهد."},
47:{der:"الليزر يقوم على الانبعاث المستحث الذي وصفه أينشتاين بمعامل B: فوتون عابر يحفز ذرة مثارة على إصدار فوتون مطابق تمامًا في التردد والطور والاتجاه. وبانقلاب التعداد (مثارات أكثر من مستقرة) داخل مرنان بصري يختار أنماطًا طولية محددة، ينتج إشعاع ضيق النطاق الطيفي (تماسك زمني) وشبه متوازي الحزمة (تماسك مكاني) — خاصيتان غائبتان عن الانبعاث التلقائي العشوائي للمصابيح.",exp:"على بعد 100 متر يبقى شعاع الليزر بقعة مدمجة بينما يتناثر ضوء المصباح على مساحة هائلة وتنهار شدته مع مربع المسافة. الخاصية الحاسمة في الأسئلة هي التماسك باتجاهيه، لا اللون ولا القدرة."},
48:{der:"الانعكاس الكلي الداخلي نتيجة مباشرة لقانون سنل n₁sinθ₁ = n₂sinθ₂ عند الانتقال لوسط أقل انكسارًا: توجد زاوية حرجة sinθc = n₂/n₁ لا يوجد فوقها حل حقيقي لزاوية الانكسار، فينعكس الشعاع كليًا داخل الوسط الأكثف مصحوبًا بموجة زائلة تخترق السطح مسافة طول موجي تقريبًا دون نقل طاقة صافٍ. والليف الضوئي يستغل ذلك بقلب أعلى انكسارًا من غلافه فتبقى الإشارة محبوسة كيلومترات.",exp:"فوق الزاوية الحرجة لا تسرب إطلاقًا نظريًا — الشعاع يكمل داخل الليف من انعكاس لانعكاس. وتحت الحرجة يهرب جزء منكسِرًا في كل ارتطام فتضعف الإشارة بسرعة. الزاوية الحرجة للزجاج إلى الهواء نحو 42 درجة مرجعًا ذهنيًا."},
49:{der:"مجال الأرض يقرّب بثنائي قطب مغناطيسي في المركز مائل نحو 11 درجة عن محور الدوران: مركبته الأفقية توجه البوصلة، ومركبته الرأسية تسحب إبرة الميل. ولنموذج ثنائي القطب تربط زاوية الميل I بخط العرض المغناطيسي بالعلاقة tanI = 2tanλ — صفر عند الاستواء المغناطيسي و90 درجة عند القطبين المغناطيسيين، وتتوسط القيم عند خطوط العرض المتوسطة.",exp:"مصر عند خط عرض مغناطيسي متوسط شمالي: توقع ميلًا نحو 43 درجة إلى أسفل للطرف الشمالي من الإبرة الحرة رأسيًا. ليس صفرًا كما عند الاستواء ولا قائمًا كما قرب القطب — وضع وسيط يتبع خط العرض بعلاقة الظل المضاعفة."},
50:{der:"الجلفانومتر ذو الملف المتحرك يعمل بعزم مغناطيسي τ = NBIA على ملف في مجال شعاعي منتظم الشدة على كل المواضع، يقابله عزم إرجاع نابضي kθ، فعند الاتزان θ = (NBA/k)·I: انحراف خطي تمامًا في التيار وهذا سر دقته التناظرية. وتحويله إلى أميتر يتم بمقاومة شنت تفرعية تمرر معظم التيار، وإلى فولتميتر بمقاومة تسلسلية كبيرة.",exp:"الخطية تعني نسبة بسيطة: تيار 30 من تدريج كامل 50 ميكرو أمبير يعطي 60٪ من الانحراف الكامل. لا أقواس ولا تشبع في المدى الطبيعي — النسبة من التدريج هي النسبة من التيارات بالضبط، وتقديرك هنا لازم يشتغل بالنسب."},
51:{der:"قانون براج يأتي من فرق المسار بين انعكاسين عن مستويين بلوريين متجاورين يفصلهما d: الشعاع المنعكس عن المستوى الأعمق يقطع مسافة إضافية 2d·sinθ، فإذا ساوت مضاعفات الطول الموجي حدث بناء وقمة حيود. واختيار الأشعة السينية ليس اعتباطيًا: طولها الموجي بترتيب المسافات بين الذرات (أنجسترومات) فتكون زوايا الحيود قابلة للقياس، ولكل بنية بلورية بصمة قمم عند زوايا مميزة.",exp:"أول قمة عند أصغر زاوية موجبة تحقق الشرط للرتبة الأولى. وطول موجي أطول يزيح القمة لزاوية أكبر بنفس القانون (sinθ تتناسب مع λ) — وفي المشهد قارن مواضع القمم بنمط المسافات بين المستويات لا بمنطق الانعكاس المرآتي."},
52:{der:"التأريخ بالكربون المشع يقوم على توازن كوني: الأشعة الكونية تنتج الكربون-14 في الغلاف الجوي بمعدل شبه ثابت فيتوزع في الكائنات الحية بنسبة معروفة إلى الكربون-12. وعند موت الكائن ينقطع التبادل فيبدأ المخزون المشع بالاضمحلال الأسي بعمر نصف 5730 سنة، فيكون العمر t = (T½/ln2)·ln(N₀/N) من قياس النسبة المتبقية — مع معايرات تاريخية لتصحيح تذبذب الإنتاج الكوني عبر العصور.",exp:"ربع الكمية المتبقية يعني عمرين نصفيين كاملين: 11460 سنة لا 5730. وتوقع العينة في التجربة يقرأ من نسبة الشريط مباشرة بتحويلها إلى عدد أعمار نصف: كل تنصيف يقربك 5730 سنة. والطريقة تفقد دقتها بعد نحو 50 ألف سنة لضآلة المتبقي."},
53:{der:"تداخل الفوتون الواحد هو قلب ميكانيكا الكم: الفوتون الواحد يوصف بدالة موجة تعبر الشقين معًا كتراكب، واحتمال رصده عند نقطة يساوي مربع مجموع السعتين |ψ₁ + ψ₂|² الذي يحتوي حد تداخل صريحًا. والرصد الفردي يعطي نقطة موضعية عشوائية الظاهر، لكن تراكم آلاف الفوتونات المنفردة يبني توزيع الاحتمالات نفسه — هدب التداخل — فتتجلى الطبيعة الموجية في الإحصاء والجسيمية في كل رصد منفرد.",exp:"في بداية التراكم سترى نقاطًا متناثرة بلا معنى تقريبًا، ثم تنشأ القمة المركزية أولًا لأن احتمالاتها أعلى. إن أُغلق أحد الشقين اختفى حد التداخل وبقي توزيع الشق الواحد العريض — التراكم لا يكذب: النمط النهائي دالة احتمالية مرسومة بالنقاط."},
54:{der:"فرضية دي برولي تعمم ازدواجية الضوء إلى المادة: لكل جسيم زخمه p طول موجي λ = h/p. وبلورة النيكل في تجربة دافيسون-جيرمر عملت كمحزز انعكاسي لإلكترونات معجلة، فظهرت قمم حيود عند زوايا تحققها علاقة براج بنفس الطول الموجي المحسوب من الجهد المعجل — تأكيد تجريبي مباشر أن الإلكترون يتداخل كموجة رغم كونه جسيمًا عند الرصد.",exp:"زيادة تعجيل الإلكترونات ترفع الزخم فتقصّر λ فتنكمش حلقات الحيود نحو المركز. وطول موجة إلكترون معجل بمئة فولت نحو 1.2 أنجستروم — بترتيب المسافات الذرية، ولهذا تصلح البلورات محززات للإلكترونات كما للأشعة السينية."},
55:{der:"تشتت كومبتون يُشتق بمعاملة الفوتون كجسيم نسبي طاقته E = pc وزخمه p = h/λ يصطدم تصادمًا مرنًا بإلكترون شبه حر ساكن: حفظ الطاقة والزخم معًا يعطي Δλ = (h/mₑc)(1 − cosθ). والثابت h/mₑc = 2.43 بيكومتر يسمى طول موجة كومبتون للإلكترون — والانزياح يعتمد على زاوية التشتت فقط، لا على المادة ولا على الطول الموجي الابتدائي، وهو ما يستحيل تفسيره بموجية الضوء الكلاسيكية.",exp:"عند 90 درجة: (1 − cos90°) = 1 فيساوي الانزياح طول موجة كومبتون نفسه 2.43 بيكومتر — قيمة ضئيلة بمعايير السلايدر لكنها قاطعة الدلالة. وعند التشتت الأمامي يقترب الانزياح من الصفر، وفي الارتداد الكامل يتضاعف."},
56:{der:"الموصلية الفائقة حالة كمومية جماعية: تحت حرارة حرجة Tc تتزاوج الإلكترونات في أزواج كوبر مرتبطة بشبكة البلورة، فتتحرك دون تشتت (مقاومة صفرية بمعنى الكلمة) وتفتح فجوة طاقة في الطيف. وتأثير مايسنر أعمق من مجرد غياب المقاومة: تيارات سطحية عكسية تولّد مجالًا يلغي المجال الداخلي تمامًا حتى عمق اختراق لندن (عشرات النانومترات) — الموصل الفائق يطرد الفيض طردًا نشطًا، وهو ما يميزه عن موصل مثالي عادي.",exp:"المجال داخل الموصل الفائق صفر لا مخفّض — إجابة حدّية قاطعة. والطفو المستقر فوقه يحتاج تثبيت الفيض في عيوب المادة العملية وإلا انزلق المغناطيس جانبًا. ورفع الحرارة فوق Tc يعيد المقاومة فورًا فينهار التيار المستديم الذي دام بلا مصدر."},
57:{der:"مجهر المسح النفقي يعمل بظاهرة النفق الكمومي: إلكترون أمام حاجز فراغ بين إبرة وسطح له احتمال عبور يتناسب مع e^(−2κd) حيث κ يحدده دالة شغل السطح (نحو 1 لكل أنجستروم). هذا الاعتماد الأسي الحاد يجعل التيار يتغير بنحو مرتبة قدر كاملة مع كل أنجستروم مسافة — حساسية تسمح برسم تضاريس ذرية برفع الإبرة وخفضها بتغذية راجعة تثبت التيار أثناء المسح.",exp:"بروز ذرة واحدة يظهر بارتفاع 1–3 أنجستروم فقط — قطر الذرة نفسه. ضآلة الرقم هي النقطة: أدوات القياس العادية لا ترى هذا المقياس، والتيار النفقي يراه لأنه يتضخم أسيًا مع كل جزء أنجستروم. قدّر بأصغر وحدة على السلايدر بثقة."},
58:{der:"خصائص الجسيمات النانوية يحكمها عاملان: نسبة السطح إلى الحجم التي تنمو كـ 1/r فتجعل معظم الذرات سطحية عالية الطاقة والتفاعلية، والرنين البلازموني السطحي الموضعي: اهتزاز جماعي لإلكترونات التوصيل في جسيم الذهب يمتص بقوة عند تردد يعتمد على الحجم والشكل والوسط المحيط (نظرية مي لتشتت المجالات الكهرومغناطيسية عن الكرات). ولجسيمات ذهب نحو 20 نانومتر يقع الامتصاص في الأخضر فيظهر المحلول بالأحمر الياقوتي المتمم.",exp:"لا تتوقع أصفر الذهب الكتلي إطلاقًا: اللون هنا ظاهرة حجم لا مادة. وتغيير الحجم إلى 100 نانومتر يزيح الرنين فيتحرك اللون نحو البنفسجي — إن سُئلت عن لون ابدأ من حجم الجسيم لا من اسم المعدن."},
59:{der:"ديناميكا المسرعات نسبية: الجسيم في مجال مغناطيسي B ينحني بنصف قطر تحدده الصلابة المغناطيسية p = qB·r، أي r = p/(qB). وعند طاقات الجيجا إلكترون فولت تقترب السرعة من c فلا تزيد عمليًا، بل يزيد الزخم والطاقة مع بقاء الانحناء أصعب — لذلك تُبنى المصادمات حلقية بقطر كيلومترات ومغناطيسات فائقة التوصيل: مصادم الهدرونات الكبير يثني بروتونات 7 تيرا إلكترون فولت في حلقة نصف قطرها نحو 4.3 كيلومتر.",exp:"طاقة أعلى لنفس المجال تعني نصف قطر أكبر (مسار أقرب للاستقامة) لا أصغر — هذا عكس المعتاد من الانحناء اليومي. وفي المشهد المطلوب نصف قطر حلقة LHC نفسها: محيطها المشهور نحو 27 كم، ونصف القطر = المحيط ÷ 2π ≈ 4300 متر."},
60:{der:"التشابك يصف حالات مركبة لا تنفصل إلى حالات فردية: حالة بيل لزوج فوتونات تجعل نتائج القياس مترابطة بما يتجاوز أي نظرية متغيرات خفية محلية كما تثبت متباينات بل تجريبيًا. ومع ذلك تحمي نظرية عدم الإشارة النسبيةَ: الحالة الحدية لكل طرف وحده مختلطة تمامًا وإحصاءاتها لا تتغير بقياس الطرف الآخر، فالارتباط لا يظهر إلا بمقارنة القائمتين عبر قناة كلاسيكية أبطأ من الضوء.",exp:"في حالة الاستقطاب المستخدمة هنا الارتباط تام: قياسك رأسيًا يعني توأمه رأسيًا حتمًا عند قياسه بنفس الاتجاه — لكن نتيجتك أنت عشوائية 50/50 قبل القياس، فلا رسالة يمكن إرسالها. الترابط كامل والمعلومة القابلة للتحكم صفر: احفظ التوترين معًا."}
});
for(const k in DEEP){if(THEORY[k]){THEORY[k].der=DEEP[k].der;THEORY[k].exp=DEEP[k].exp;}}
renderTheory("");

/* ===== calm experiment page: goal, enter-lab, everything long
   folded behind its own arrow (Mohamed, 2026-12-13) ===== */
(function(){
  var CHEV='<svg class="thchev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function foldCard(card){
    if(!card)return;
    /* Already folded and still structured: nothing to do. A prep
       layer re-rendering its card rewrites innerHTML, which wipes
       the summary/body structure — that case falls through and
       rebuilds in place below. */
    if(card.tagName==='DETAILS'&&card.dataset.folded&&
       card.querySelector(':scope > summary')&&
       !card.querySelector(':scope > h2,:scope > h3'))return;
    var head=card.querySelector(':scope > h2,:scope > h3,:scope > h4')||
             card.querySelector('h2,h3,h4,b,strong');
    var title=head?head.textContent.trim():'';
    if(!title)return;
    var det=card.tagName==='DETAILS'?card:document.createElement('details');
    /* Preserve the card's id and classes: the prep layers hide and
       re-render their cards BY ID when the experiment changes.
       Dropping the id here left every previous experiment's
       accordions on screen, stacking experiment after experiment. */
    if(det!==card){
      det.id=card.id;
      det.className='card acc-card '+card.className.replace(/\bcard\b/g,'').trim();
      if(card.getAttribute('style'))det.setAttribute('style',card.getAttribute('style'));
    }
    det.dataset.folded='1';
    var sum=document.createElement('summary');
    sum.className='acc-head';
    sum.innerHTML='<span></span>'+CHEV;
    sum.querySelector('span').textContent=title;
    var body=document.createElement('div');
    body.className='acc-body';
    while(card.firstChild)body.appendChild(card.firstChild);
    if(head&&head.parentNode===body)head.remove();
    det.appendChild(sum);det.appendChild(body);
    /* the prediction is the gate action, not long text: open */
    if(/Predict$/.test(det.id||''))det.open=true;
    if(det!==card)card.replaceWith(det);
  }
  function accordionizeTheory(root){
    if(!root||root.dataset.accDone)return;
    var heads=root.querySelectorAll('h3.thsec-h,h3.thlaw');
    if(!heads.length)return;
    root.dataset.accDone='1';
    heads.forEach(function(h){
      var det=document.createElement('details');
      det.className='thsec';
      var sum=document.createElement('summary');
      sum.innerHTML='<span></span>'+CHEV;
      sum.querySelector('span').textContent=h.textContent.trim();
      var body=document.createElement('div');
      body.className='thsecbody';
      var n=h.nextSibling;
      while(n&&!(n.nodeType===1&&/^(H3)$/.test(n.tagName))){var nx=n.nextSibling;body.appendChild(n);n=nx;}
      det.appendChild(sum);det.appendChild(body);
      h.replaceWith(det);
    });
  }
  function splitGoal(){
    /* a strong aim is still a wall when it is one 800-character
       paragraph: same words, short paragraphs of two sentences */
    var g=document.getElementById('expGoal');if(!g)return;
    var txt=(g.textContent||'').replace(/\s+/g,' ').trim();
    if(!txt||g.dataset.goalSrc===txt)return;
    var parts=txt.split(/(?<=[.!؟])\s+(?=[A-Za-z\u0600-\u06FF])/).filter(Boolean);
    if(parts.length<3){g.dataset.goalSrc=txt;return;}
    g.dataset.goalSrc=txt;
    g.innerHTML='';
    for(var i=0;i<parts.length;i+=2){
      var p=document.createElement('p');
      p.textContent=parts.slice(i,i+2).join(' ');
      g.appendChild(p);
    }
  }
  function calmPrep(){
    var prep=document.getElementById('expPrep');if(!prep)return;
    splitGoal();
    prep.querySelectorAll('.c99-card,.dc-card,[id$="Method"],[id$="Objectives"],[id$="Principle"],[id$="Predict"]').forEach(function(c){
      if(!c.classList.contains('prep-goal')&&!c.closest('.acc-wrap'))foldCard(c);
    });
    var goal=prep.querySelector('.prep-goal'),cta=prep.querySelector('.prep-cta');
    /* only reorder at the prep root: when the goal sits inside the
       converted-experiments accordion wrap, goal.after(cta) would
       pull the enter-lab bar inside that wrap, and unwrapping it
       for the next experiment deleted the button for good */
    if(goal&&cta&&goal.parentElement===prep&&cta.parentElement===prep&&goal.nextElementSibling!==cta)goal.after(cta);
    accordionizeTheory(document.getElementById('theoryBody'));
  }
  window.__ORB_CALM_PREP=calmPrep;
  var prep=document.getElementById('expPrep');
  if(prep&&window.MutationObserver){
    var t=null;
    new MutationObserver(function(){clearTimeout(t);t=setTimeout(calmPrep,60);})
      .observe(prep,{childList:true,subtree:true});
  }
  calmPrep();
})();
