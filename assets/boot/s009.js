
"use strict";
/* ================= EXPERIMENT RUNNER ================= */
let C_TEAL="#0e9488",C_AMBER="#e08a00",C_RED="#d3382c",C_BLUE="#1d6fd1",C_INK="#7d939e",C_GOOD="#1d9e57";
/* Scene ink follows the app theme: every scene is painted on the theme's
   bench colour (--surface2), so a single mid-grey left the labels washed
   out on the light bench. Deep slate on light, pale slate on dark — axes,
   wires and on-scene labels keep real contrast in both themes. applyTheme
   (settings block) re-syncs this on every theme change. */
function syncSceneInk(){C_INK=(document.documentElement.dataset.theme==="dark")?"#9db3ba":"#48626e";}
syncSceneInk();
function setPhase(p){$$("#phaseBar div").forEach(d=>d.classList.toggle("on",d.dataset.ph===p));}
function scoreFromErr(errFrac){/* ONE scoring funnel for every estimation lab.
   The daily "precision" modifier halves the tolerance (2.4 → 4.8 slope)
   while its run is live — and only then. */
  const slope=(typeof ACTIVE_DAILY!=="undefined"&&ACTIVE_DAILY&&ACTIVE_DAILY.mod==="precision")?4.8:2.4;
  return clamp(Math.round(100*(1-errFrac*slope)),0,100);}
function resultButtons(exp){
  const nxt=nextVisibleExp(exp);
  return `<div class="ctlrow" style="margin-top:12px">
    <button class="btn" id="btnAgain">${T("جرّب تاني (معطيات جديدة)","Try again (new values)")}</button>
    ${nxt?`<button class="btn primary" id="btnNext">${T("التجربة التالية: ","Next experiment: ")}${LANG==="en"?(EN_T[nxt.n]||nxt.t):nxt.t}</button>`:`<span class="chip l0">${T("أنهيت كل التجارب الظاهرة لك. أحسنت! ارجع إلى القائمة أو أعد أي تجربة واكسر رقمك.","You have finished every experiment visible to you. Well done! Go back to the list or replay any experiment and beat your best.")}</span>`}
    ${(typeof S!=="undefined"&&S.reports&&S.reports[exp.n])?`<button class="btn" id="btnNotebook">${T("📓 دفتر المختبر PDF","📓 Lab notebook PDF")}</button>`:""}
    <button class="btn ghost" id="btnList">${T("المختبر الافتراضي","Virtual laboratory")}</button></div>`;
}
function completeExp(exp,score,explain){
  setPhase("result");
  const isReplay=S.done.has(exp.n);
  /* ONE scoring rule for every experiment: a completion entitles clamp(score/2, 20, 50).
     A replay always pays its 5 XP base — and, to reward free retrying, breaking your
     personal best in the experiment pays the improvement: the difference between the
     completion XP this score entitles and the best previous score's entitlement,
     once per new record. */
  const entitled=s=>Math.max(20,Math.min(50,Math.round(s/2)));
  if(!S.best||typeof S.best!=="object")S.best={};
  const prevBest=(typeof S.best[exp.n]==="number")?S.best[exp.n]:null;
  let improve=0;
  let gained;
  if(isReplay){gained=5;if(prevBest!=null&&score>prevBest)improve=Math.max(0,entitled(score)-entitled(prevBest));gained+=improve;}
  else gained=entitled(score);
  let completionGain=gained;
  const notes=[isReplay?(T("إعادة لعب: +","Replay: +")+AR(5)+" XP"+(improve?(T(" أساسية + مكافأة كسر رقمك القياسي ("," base + personal-best bonus (")+AR(prevBest)+T("٪ ← ","% → ")+AR(score)+T("٪): +","%): +")+AR(improve)+" XP"):"")):(T("إكمال التجربة (دقة ","Experiment completed (accuracy ")+AR(score)+T("٪): +","%): +")+AR(gained)+" XP")];
  if(prevBest==null||score>prevBest)S.best[exp.n]=score;
  if(!Array.isArray(S.hist))S.hist=[];
  S.hist.push({n:exp.n,sc:score});
  try{if(window.LAB_REPORT&&window.LAB_REPORT.n===exp.n){if(!S.reports||typeof S.reports!=="object")S.reports={};const lr=window.LAB_REPORT;S.reports[exp.n]={t:Date.now(),sc:score,rows:lr.rows||null,meta:lr.meta||null,cols:lr.cols||null,graph:lr.graph||null,result:lr.result||null};}window.LAB_REPORT=null;}catch(e){}
  /* hist is NEVER truncated: it is the single population behind the progress curve,
     the six skill averages and the overall accuracy — one definition, no divergence. */
  const dcToday=dailyChallenge();
  if(dcToday.exp.n===exp.n&&S.dailyDay!==localDayNum()){
    S.dailyDay=localDayNum();
    const db=100+(score>80?50:0);gained+=db;
    notes.push(T("تحدي اليوم: +","Daily challenge: +")+AR(db)+" XP"+(score>80?T(" (منها 50 مكافأة دقة فوق 80٪)"," (including 50 bonus for accuracy above 80%)"):"")+T(" — معدِّل اليوم كان: "," — today's modifier was: ")+dailyModName(dcToday.mod));
    if(!S.dailyBest||S.dailyBest.day!==localDayNum()||score>S.dailyBest.acc)S.dailyBest={day:localDayNum(),acc:score};
  }
  /* DAILY EXTRA run (the store's extra attempt): plays exactly like the
     daily challenge, but awards NO XP at all and never touches the first
     attempt's reward record (S.dailyDay was already set by it) — it only
     counts one extra attempt used today and may raise the day's displayed
     best accuracy */
  if(typeof DAILY_EXTRA_RUN!=="undefined"&&DAILY_EXTRA_RUN&&dcToday.exp.n===exp.n){
    DAILY_EXTRA_RUN=false;
    const usedT=(S.dailyExtra&&S.dailyExtra.day===localDayNum())?(S.dailyExtra.used||0):0;
    S.dailyExtra={day:localDayNum(),used:usedT+1};
    gained=0;completionGain=0;
    notes.length=0;notes.push(T("محاولة إضافية 🎯: لعبتها لتحسين نتيجتك، دون أي XP.","Extra attempt 🎯: played to improve your result, with no XP awarded."));
    if(!S.dailyBest||S.dailyBest.day!==localDayNum()||score>S.dailyBest.acc)S.dailyBest={day:localDayNum(),acc:score};
  }
  /* the daily run (and its modifier) ends with this completion */
  if(ACTIVE_DAILY){ACTIVE_DAILY=null;try{document.body.classList.remove("daily-nogivens");const bn=document.getElementById("dailyModBanner");if(bn)bn.style.display="none";}catch(e){}}
  if(S.days&&typeof S.days.add==="function")S.days.add(todayNum());
  /* the old flat "+25 XP per 7 consecutive play days" bonus is REMOVED: the
     daily LOGIN streak (checkLoginStreak) is the one streak system now —
     escalating XP on days 1–6 and 50 gems on day 7, no double-paying. */
  window.__gainParts={completion:completionGain,bonus:gained-completionGain,replay:isReplay,improve:improve,improveFrom:prevBest};
  window.__lastLabScore=score;window.__lastLabExp=exp.n;window.__lastLabExtra=Math.max(0,gained-completionGain);
  S.attempts++;S.accSum+=score;gainXP(gained,"lab");S.done.add(exp.n);S.lastExp=exp.n;
  /* an invited friend's FIRST completed experiment pays the inviter 100 gems, once */
  if(S.done.size===1&&typeof creditInviteReward==="function"){try{creditInviteReward();}catch(e){}}
  const fb=document.getElementById("expFeedback");
  fb.className="feedback show "+(score>=60?"good":"bad");
  fb.innerHTML=`<div class="scorebig">${T("نتيجتك: ","Your score: ")}${AR(score)} / 100 ${score>=85?T("— دقة قياس ممتازة","— outstanding measurement precision"):score>=60?T("— قريب جدًا","— very close"):score>=35?T("— في الطريق الصح","— on the right track"):T("— بعيد المرة دي، جرّب تاني","— far this time, try again")}</div>
  <div>${notes.join(" · ")} — ${T("رتبتك دلوقتي: ","Your tier now: ")}${rankOf(S.xp).cur[0]}</div><p style="margin-top:6px">${explain}</p>${resultButtons(exp)}`;
  document.getElementById("btnAgain").onclick=()=>startLab(exp);
  const bn=document.getElementById("btnNext");if(bn)bn.onclick=()=>{const nx=nextVisibleExp(exp);if(nx)openExp(nx.n);};
  document.getElementById("btnList").onclick=()=>showScreen("scr-exps");
  const bnb=document.getElementById("btnNotebook");if(bnb)bnb.onclick=()=>{if(typeof nbDownloadPdf==="function")nbDownloadPdf(exp.n);};
  fb.scrollIntoView({behavior:"smooth",block:"center"});
}
function feedbackBox(){return `<div class="feedback" id="expFeedback"></div>`;}
/* Shared bench helpers (tabs, power switch, dark panel) restored
   2026-12-12: a conversion cleanup removed them while mechanics
   and other benches still call them, which broke room entry. */
function b15TabsHTML(pfx){
  return `<div class="b15-tabs"><button type="button" class="b15-tab" data-b15tab="t">${T("جدول القراءات","Readings table")}</button><button type="button" class="b15-tab" data-b15tab="g">${T("الرسم والاستخراج","Graph and extraction")}</button></div><div id="${pfx}PaneT"></div><div id="${pfx}PaneG"></div>`;
}
function b15WireTabs(stage,pfx,b){
  const sync=()=>{
    stage.querySelectorAll("[data-b15tab]").forEach(t=>t.classList.toggle("on",t.dataset.b15tab===b.tab));
    const pT=document.getElementById(pfx+"PaneT"),pG=document.getElementById(pfx+"PaneG");
    if(pT)pT.style.display=b.tab==="t"?"":"none";
    if(pG)pG.style.display=b.tab==="g"?"":"none";
  };
  stage.querySelectorAll("[data-b15tab]").forEach(t=>{t.onclick=()=>{b.tab=t.dataset.b15tab;sync();};});
  sync();
  return sync;
}
function b15PwrHTML(id,on){
  return `<button type="button" class="b15-pwr${on?" on":""}" id="${id}" aria-pressed="${on}"><span class="b15-track"><span class="b15-knob"></span></span><span>${on?T("الطاقة: تعمل","Power: ON"):T("الطاقة: مطفأة","Power: OFF")}</span></button>`;
}
function b15DarkPanel(label,lcTxt){
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة رقمية مطفأة لأن المصدر مطفأ","A digital panel dark because the source is off")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">${label}</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text x="180" y="97" text-anchor="middle" style="fill:#33503f;font-size:20px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">OFF</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">${lcTxt}</text>
  </svg>`;
}

/* ============ ONE MEASURED-WRAP RULE FOR EVERY SCENE CAPTION ============
   Every caption / givens / data string drawn on a scene — the in-scene
   data band, the scene painters' own top captions, the builders'
   lines, the choice diagrams — goes through wrapTextRows: rows are split
   by MEASURED pixel width against the scene width minus symmetric side
   padding (14px each side), never by character count, and a single word
   wider than a row is split letter by letter. No caption content is ever
   clipped, dropped, or shrunk below its set size. */
function wrapTextRows(ctx,text,maxW){
  const s=String(text);
  const fits=t=>ctx.measureText(t).width<=maxW;
  if(fits(s))return [s];
  const rows=[];let cur="";
  const addWord=wd=>{
    if(cur){const j=cur+" "+wd;if(fits(j)){cur=j;return;}rows.push(cur);cur="";}
    if(fits(wd)){cur=wd;return;}
    let ch="";for(const c of wd){if(ch&&!fits(ch+c)){rows.push(ch);ch=c;}else ch+=c;}
    cur=ch;
  };
  s.split(/\s+/).forEach(wd=>{if(wd)addWord(wd);});
  if(cur)rows.push(cur);
  return rows.length?rows:[s];
}
/* Draws a caption with the caller's current font/fillStyle, wrapped by
   wrapTextRows to the scene width minus padding, rows laid downward from
   the y of the old single line — the text stays fully inside the scene
   with padding on both edges and never spills off either side. */
function fillCap(ctx,text,x,y,align,lh,W){
  const rows=wrapTextRows(ctx,text,(W||640)-28);
  ctx.save();ctx.textAlign=align||"center";
  rows.forEach((r,i)=>{ctx.fillText(r,x,y+i*(lh||17));});
  ctx.restore();
  return rows.length;
}
function drawAxis(ctx,w,h,min,max,unit,guessPct,truePct){
  const y=h-34,x0=38,x1=w-38;
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke();
  ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
  for(let i=0;i<=4;i++){const x=x0+(x1-x0)*i/4;ctx.beginPath();ctx.moveTo(x,y-4);ctx.lineTo(x,y+4);ctx.stroke();
    ctx.fillText(fmtVal(min+(max-min)*i/4,unit),x,y+16);}
  if(guessPct!=null){const gx=x0+(x1-x0)*guessPct;
    ctx.fillStyle=C_BLUE;ctx.beginPath();ctx.moveTo(gx,y-16);ctx.lineTo(gx-7,y-28);ctx.lineTo(gx+7,y-28);ctx.fill();
    ctx.fillRect(gx-1,y-16,2,12);ctx.fillText(T("تقديرك","Your prediction"),gx,y-32);}
  if(truePct!=null){const tx=x0+(x1-x0)*truePct;
    ctx.fillStyle=C_GOOD;ctx.beginPath();ctx.moveTo(tx,y-16);ctx.lineTo(tx-7,y-28);ctx.lineTo(tx+7,y-28);ctx.fill();
    ctx.fillRect(tx-1,y-16,2,12);ctx.fillText(T("الحقيقة","The truth"),tx,y-32);}
}
function drawScene(exp,ctx,w,h,anim,guessPct,truePct,reveal){
  ctx.clearRect(0,0,w,h);
  const midX=w/2;
  if(exp.scene==="expand"){
    const y=110;ctx.fillStyle="#8a5a2b";ctx.fillRect(50,y,300,16);
    ctx.fillStyle="rgba(255,255,255,.22)";ctx.fillRect(50,y,300,5);
    ctx.fillStyle=C_AMBER;const ext= reveal? truePct*anim*160:0;ctx.fillRect(350,y,ext,16);
    ctx.fillStyle="#46525a";ctx.fillRect(38,y-6,14,28); // fixed clamp on the left
    ctx.fillStyle="#46525a";ctx.fillRect(50,y+22,70,10);ctx.fillRect(430,y+22,70,10); // plain supports, no scale
    ctx.strokeStyle=C_INK;ctx.beginPath();ctx.moveTo(350,y-8);ctx.lineTo(350,y+24);ctx.stroke(); // original end position marker
    if(!reveal&&guessPct!=null){const gx=350+guessPct*160; // the guess sits ON the rod's end itself
      ctx.strokeStyle=C_BLUE;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(gx,y-12);ctx.lineTo(gx,y+28);ctx.stroke();
      ctx.fillStyle=C_BLUE;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("طرف تقديرك","Your predicted end"),gx,y-18);}
    const fl=14+truePct*26;ctx.fillStyle="rgba(224,138,0,.75)";
    for(let i=0;i<6;i++){const fx=80+i*45;ctx.beginPath();ctx.moveTo(fx-8,y+34);ctx.quadraticCurveTo(fx,y+34-fl,fx+8,y+34);ctx.fill();}
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
    fillCap(ctx,reveal?"القضيب بيتمدّد مع السخونية…":"قضيب معدني بيتسخّن من تحت — النار أقوى = تمدد أكبر",w-16,30,"right",17,w);
  }else if(exp.scene==="liquid"){
    const tx=170,ty=26,tw=300,th=170;
    const wg=ctx.createLinearGradient(0,ty,0,ty+th);wg.addColorStop(0,"rgba(90,160,230,.30)");wg.addColorStop(1,"rgba(25,90,180,.5)");
    ctx.fillStyle=wg;ctx.fillRect(tx+3,ty+34,tw-6,th-37);
    ctx.fillStyle="rgba(255,255,255,.35)";
    for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(tx+40+i*38,ty+th-14-((i*29)%70),2.6,0,7);ctx.fill();}
    ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.strokeRect(tx,ty,tw,th);
    ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(tx+2,ty+34);ctx.lineTo(tx+tw-2,ty+34);ctx.stroke();
    /* ONE measurement rule per experiment — the drawn position IS the axis value:
       #6 density: the cube's submerged fraction of its own height == truePct exactly.
       #8 viscosity: the sinking body's top edge travels truePct of the water column.
       #24 buoyancy: the wood piece floats with a submerged fraction of its own
       height == truePct exactly (its relative density) — the waterline on the
       piece itself is the measurement, exactly as in #6. */
    const waterTop=ty+34,waterBot=ty+th-3;
    if(exp.n===9){
      /* WATER JET (#9): the estimated quantity is the jet's landing distance, so the
         scene IS a tank with a hole and a parabolic jet — the guess is a dotted jet
         landing on the ground axis, the reveal draws the real jet. */
      ctx.fillStyle="#8a5a2b";ctx.fillRect(52,196,170,10); // stand
      ctx.fillStyle="rgba(90,160,230,.45)";ctx.fillRect(66,66,120,130);
      ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.strokeRect(64,40,124,156);
      ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("خزان مية","Water tank"),126,32);
      ctx.fillStyle="#22303a";ctx.fillRect(184,138,10,10); // the hole, near the bottom
      ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(24,206);ctx.lineTo(w-24,206);ctx.stroke(); // ground
      const holeX=196,holeY=143,land0=250,land1=580;
      const jetTo=(pct,color,dash,prog)=>{const lx=land0+pct*(land1-land0);ctx.strokeStyle=color;ctx.lineWidth=3;ctx.setLineDash(dash||[]);ctx.beginPath();
        for(let i=0;i<=30;i++){const p=i/30*prog;const x=holeX+(lx-holeX)*p;const y=holeY+(206-holeY)*p*p+Math.sin(p*Math.PI)*-6;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();ctx.setLineDash([]);
        if(prog>=1){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(lx,206);ctx.lineTo(lx-7,192);ctx.lineTo(lx+7,192);ctx.fill();}};
      if(!reveal&&guessPct!=null)jetTo(guessPct,C_BLUE,[6,5],1);
      if(reveal)jetTo(truePct,C_TEAL,null,anim);
      ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
      fillCap(ctx,T("نفاث مية من ثقب قريب من قاع الخزان — هيوصل لفين على الأرض؟","A water jet from a hole near the tank's bottom — where will it land?"),w-16,20,"right",17,w);
    }else{
    let cy;
    if(exp.n===6){
      /* BUOYANCY (#6): the guess is drawn AS the waterline on the cube itself — the
         cube straddles the surface with exactly guessPct of its height submerged. */
      const f=reveal?anim*truePct:(guessPct!=null?guessPct:0);
      cy=waterTop-40+40*f;
      if(!reveal&&guessPct!=null){
        ctx.save();ctx.setLineDash([7,5]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2.5;
        ctx.beginPath();ctx.moveTo(tx+6,waterTop);ctx.lineTo(tx+tw-6,waterTop);ctx.stroke();ctx.restore();
        ctx.fillStyle=C_BLUE;ctx.font="bold 12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";
        ctx.fillText(T("خط الماء على المكعب = تقديرك","The waterline on the cube = your prediction"),tx+10,waterTop-10);
      }
    }
    else if(exp.n===24){
      /* BUOYANCY (#24): exactly like #6, the guess IS the waterline on the wood
         piece itself — the piece floats with guessPct of its height submerged,
         and the reveal settles it at the true submerged fraction (its relative
         density). No spring, no scale: the immersion depth is the measurement. */
      const f=reveal?anim*truePct:(guessPct!=null?guessPct:0);
      cy=waterTop-40+40*f;
      if(!reveal&&guessPct!=null){
        ctx.save();ctx.setLineDash([7,5]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2.5;
        ctx.beginPath();ctx.moveTo(tx+6,waterTop);ctx.lineTo(tx+tw-6,waterTop);ctx.stroke();ctx.restore();
        ctx.fillStyle=C_BLUE;ctx.font="bold 12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";
        ctx.fillText(T("خط الماء على الخشب = تقديرك","The waterline on the wood = your prediction"),tx+10,waterTop-10);
      }
    }
    else{
      /* VISCOSITY (#8): the guess is a ghost outline of the body at the guessed depth. */
      const f=reveal?anim*truePct:0;cy=waterTop+(waterBot-40-waterTop)*f;
      if(!reveal&&guessPct!=null){
        const gy=waterTop+(waterBot-40-waterTop)*guessPct;
        ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;
        ctx.strokeRect(midX-32,gy,64,40);
        ctx.beginPath();ctx.moveTo(tx+8,gy+20);ctx.lineTo(midX-40,gy+20);ctx.moveTo(midX+40,gy+20);ctx.lineTo(tx+tw-8,gy+20);ctx.stroke();ctx.restore();
        ctx.fillStyle=C_BLUE;ctx.font="bold 12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";
        ctx.fillText(T("العمق المتوقع","Predicted depth"),tx+10,gy+4);
      }
    }
    ctx.fillStyle="#9c6b34";ctx.fillRect(midX-32,cy,64,40);
    ctx.fillStyle="rgba(0,0,0,.18)";ctx.fillRect(midX-32,cy+26,64,14);
    ctx.strokeStyle="#5f3d17";ctx.lineWidth=2;ctx.strokeRect(midX-32,cy,64,40);
    ctx.beginPath();ctx.moveTo(midX-32,cy+13);ctx.lineTo(midX+32,cy+13);ctx.moveTo(midX-32,cy+27);ctx.lineTo(midX+32,cy+27);ctx.stroke();
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,exp.n===6?T("المكعب بيغوص لحد ما وزن المية المزاحة يساوي وزنه — النسبة الغارقة هي كثافته النسبية","The cube sinks until the displaced water's weight equals its own — the submerged fraction IS its relative density"):exp.n===24?T("قطعة الخشب بتطفو لحد ما وزن المية المزاحة يساوي وزنها — النسبة الغارقة من ارتفاعها هي كثافتها النسبية","The wood piece floats until the displaced water's weight equals its own — the submerged fraction of its height IS its relative density"):T("جسم بينزل ببطء في سائل لزج — سرعته بتثبت على السرعة الحدية","A body sinking slowly in a viscous liquid — its speed settles at the terminal velocity"),w-16,20,"right",17,w);
    }
  }else if(exp.scene==="drop"){
    // building height varies with the true fall time each round — window rows are a visual reference only, no numbers, no scale
    const hgt=112+truePct*72,topY=192-hgt;
    ctx.fillStyle="#7d8fa0";ctx.fillRect(36,topY,86,hgt);
    ctx.fillStyle="#aebfca";
    const rows=Math.max(3,Math.round(hgt/30));
    for(let r=0;r<rows;r++)for(let c=0;c<2;c++){const wy=topY+10+r*30;if(wy<176)ctx.fillRect(50+c*38,wy,24,18);}
    ctx.fillStyle="#5b6d77";ctx.fillRect(30,topY-6,98,8);
    const by=reveal? (topY+4)+(anim*anim)*(192-15-(topY+4)) : topY+4;
    if(!reveal&&guessPct!=null){ // ghost ball: where the ball would be at your guessed time (distance grows with t²)
      const gy=(topY+4)+(guessPct*guessPct)*(192-15-(topY+4));
      ctx.save();ctx.setLineDash([5,4]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(152,gy,11,0,7);ctx.stroke();
      ctx.beginPath();ctx.moveTo(120,gy);ctx.lineTo(184,gy);ctx.stroke();ctx.restore();
      ctx.fillStyle=C_BLUE;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("موضع الكرة عند زمن تقديرك","Ball's position at your guessed time"),192,gy+4);}
    ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(152,by,11,0,7);ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.5)";ctx.beginPath();ctx.arc(148,by-4,3.5,0,7);ctx.fill();
    ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(24,192);ctx.lineTo(w-24,192);ctx.stroke();
    ctx.fillStyle="#5f7a4a";ctx.fillRect(24,192,w-48,6);
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,T("كرة بتتساب من سطح عمارة — الشبابيك مرجع بصري لارتفاعها بس","A ball released from a building roof — the windows are only a visual reference for its height"),w-16,22,"right",17,w);
  }else if(exp.scene==="pendulum"){
    const L=46+truePct*truePct*104;const ang=Math.sin((reveal?anim*6:0.6))*0.5;
    ctx.strokeStyle=C_INK;ctx.beginPath();ctx.moveTo(midX-70,26);ctx.lineTo(midX+70,26);ctx.stroke();
    if(!reveal&&guessPct!=null){ // ghost pendulum: the string length your guessed period implies (T grows with √L)
      const Lg=46+guessPct*guessPct*104,gx2=midX+Math.sin(0.5)*Lg,gy2=30+Math.cos(0.5)*Lg;
      ctx.save();ctx.setLineDash([5,4]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(midX,28);ctx.lineTo(gx2,gy2);ctx.stroke();
      ctx.beginPath();ctx.arc(gx2,gy2,13,0,7);ctx.stroke();ctx.restore();
      ctx.fillStyle=C_BLUE;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("طول تقديرك","Your predicted length"),gx2+18,gy2+4);}
    const bx=midX+Math.sin(ang)*L,by=30+Math.cos(ang)*L;
    ctx.beginPath();ctx.moveTo(midX,28);ctx.lineTo(bx,by);ctx.stroke();
    ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(bx,by,13,0,7);ctx.fill();
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,"طول الخيط قدامك — زمن الذبذبة بيزيد مع الطول",w-16,20,"right",17,w);
  }else if(exp.scene==="wave"){
    ctx.strokeStyle=C_TEAL;ctx.lineWidth=2.5;ctx.beginPath();
    const f=2+truePct*9;
    for(let x=30;x<w-30;x++){const y=105+Math.sin((x-30)/(w-60)*Math.PI*2*f)*42;x===30?ctx.moveTo(x,y):ctx.lineTo(x,y);}
    ctx.stroke();ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
    fillCap(ctx,"شكل الموجة قدامك — عدّ القمم بعينك",w-16,24,"right",17,w);
    if(exp.n===25){ // the vibrating string itself: fixed at both ends, on its supports
      ctx.fillStyle="#46525a";ctx.fillRect(20,58,12,94);ctx.fillRect(w-32,58,12,94);
      ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(24,52,6,0,7);ctx.fill();
      ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";
      ctx.fillText(T("وتر مثبت من الطرفين — مفتاح الشد على الشمال","A string fixed at both ends — the tuning peg is on the left"),38,44);}
  }else if(exp.scene==="field"&&exp.n===49){
    /* EARTH'S MAGNETIC FIELD (#49): the planet, its dipole loops and a compass —
       the two-charges drawing belongs to #18, not to this experiment. */
    ctx.strokeStyle=C_TEAL;ctx.lineWidth=1.6;
    [56,78,100].forEach(r2=>{ctx.beginPath();ctx.ellipse(midX,100,r2*1.45,r2*.6,0,0,7);ctx.stroke();});
    ctx.fillStyle=C_BLUE;ctx.beginPath();ctx.arc(midX,100,34,0,7);ctx.fill();
    ctx.fillStyle="#7fae5a";ctx.beginPath();ctx.arc(midX-10,92,13,0,7);ctx.fill();ctx.beginPath();ctx.arc(midX+12,110,10,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.font="bold 12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText("N",midX,62);ctx.fillText("S",midX,146);
    if(!reveal&&guessPct!=null){const fx=120+guessPct*(w-240);
      ctx.strokeStyle=C_BLUE;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(fx,100);ctx.lineTo(fx,64);ctx.stroke();
      ctx.fillStyle=C_BLUE;ctx.beginPath();ctx.moveTo(fx,64);ctx.lineTo(fx+15,70);ctx.lineTo(fx,76);ctx.fill();
      ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(T("نقطة تقديرك","Your predicted point"),fx,54);}
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,T("الأرض ومجالها المغناطيسي — خطوط المجال من القطب للقطب","Earth and its magnetic field — field lines run from pole to pole"),w-16,22,"right",17,w);
  }else if(exp.scene==="field"){
    ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(120,95,24,0,7);ctx.fill();
    ctx.fillStyle=C_BLUE;ctx.beginPath();ctx.arc(w-120,95,15,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.font="bold 18px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText("+",120,102);ctx.fillText("−",w-120,102);
    if(!reveal&&guessPct!=null){ // the guess flag stands ON the line between the charges
      const fx=120+guessPct*(w-240);
      ctx.strokeStyle=C_BLUE;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(fx,95);ctx.lineTo(fx,58);ctx.stroke();
      ctx.fillStyle=C_BLUE;ctx.beginPath();ctx.moveTo(fx,58);ctx.lineTo(fx+16,64);ctx.lineTo(fx,70);ctx.fill();
      ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("نقطة تقديرك","Your predicted point"),fx,48);}
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText("شحنة موجبة كبيرة وسالبة أصغر",midX,30);
  }else if(exp.scene==="scatter"&&exp.n===55){
    /* COMPTON (#55): an X-ray photon hits a resting electron — photon scatters at an
       angle and loses energy, the electron recoils. NOT alpha particles on gold. */
    const zig=(x1,y1,x2,y2,col,dash)=>{ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.setLineDash(dash||[]);ctx.beginPath();const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,px=-uy,py=ux;for(let i=0;i<=20;i++){const p=i/20;const off=Math.sin(p*Math.PI*6)*5*(i===0||i===20?0:1);const X=x1+dx*p+px*off,Y=y1+dy*p+py*off;i===0?ctx.moveTo(X,Y):ctx.lineTo(X,Y);}ctx.stroke();ctx.setLineDash([]);};
    zig(36,120,268,120,C_AMBER);
    ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("فوتون أشعة سينية داخل","Incoming X-ray photon"),36,100);
    ctx.fillStyle=C_BLUE;ctx.beginPath();ctx.arc(292,120,15,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.font="bold 12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText("e⁻",292,124);
    ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(T("إلكترون ساكن","Resting electron"),292,152);
    if(!reveal&&guessPct!=null){const a=guessPct*1.2;zig(306,112,306+Math.cos(a)*170,112-Math.sin(a)*170,C_BLUE,[6,5]);
      ctx.fillStyle=C_BLUE;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("زاوية تقديرك","Your predicted angle"),316,84);}
    if(reveal){const a=truePct*1.2;zig(306,112,306+Math.cos(a)*170*anim,112-Math.sin(a)*170*anim,C_TEAL);
      ctx.strokeStyle=C_RED;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(306,132);ctx.lineTo(306+Math.cos(-.6)*90*anim,132-Math.sin(-.6)*90*anim);ctx.stroke();
      ctx.fillStyle=C_RED;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("الإلكترون المرتد","Recoiling electron"),380,168);}
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,T("فوتون بيتصادم مع إلكترون — بيتناثر بزاوية وبيفقد جزء من طاقته","A photon collides with an electron — it scatters at an angle and loses energy"),w-16,24,"right",17,w);
  }else if(exp.scene==="scatter"){
    /* RUTHERFORD APPARATUS (#36): alpha source on the left, the thin gold foil
       standing vertically (the nucleus drawn on it), and a detection screen arc
       on the right where the scattered particles land. */
    ctx.fillStyle="#37474f";ctx.fillRect(4,90,26,30);
    ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(30,105,4,0,7);ctx.fill();
    ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("مصدر ألفا","Alpha source"),17,80);
    ctx.fillStyle="rgba(232,185,60,.4)";ctx.fillRect(145,26,10,158);
    ctx.strokeStyle="#b8860b";ctx.lineWidth=1.5;ctx.strokeRect(145,26,10,158);
    ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(T("رقاقة ذهب رقيقة","Thin gold foil"),150,196);
    ctx.save();ctx.setLineDash([5,5]);ctx.strokeStyle=C_TEAL;ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(150,105,208,-0.62,0.62);ctx.stroke();ctx.restore();
    ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";ctx.fillText(T("شاشة الكشف","Detection screen"),w-30,52);
    ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(150,105,13,0,7);ctx.fill();
    ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText("نواة ذهب",150,140);
    ctx.strokeStyle=C_TEAL;ctx.lineWidth=2;
    for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(30,105+i*22);ctx.lineTo(138,105+i*22);
      if(reveal&&i===0){const a=truePct*1.2;ctx.lineTo(138+Math.cos(a)*180,105-Math.sin(a)*180*anim);}else ctx.lineTo(w-40,105+i*22);ctx.stroke();}
    if(!reveal&&guessPct!=null){ // the guessed scattered ray leaves the foil at the predicted angle
      const a=guessPct*1.2;ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(138,105);ctx.lineTo(138+Math.cos(a)*180,105-Math.sin(a)*180);ctx.stroke();ctx.restore();
      ctx.fillStyle=C_BLUE;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("زاوية تقديرك","Your predicted angle"),150,84);}
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,"جسيمات ألفا على رقاقة ذهب رقيقة",w-16,24,"right",17,w);
  }else if(exp.scene==="orbit"){
    const r=26+truePct*64;ctx.strokeStyle=C_INK;ctx.beginPath();ctx.arc(midX,105,r,0,7);ctx.stroke();
    if(!reveal&&guessPct!=null){ // ghost orbit: the radius your prediction implies, drawn on the path itself
      const rg2=26+guessPct*64;ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(midX,105,rg2,0,7);ctx.stroke();ctx.restore();
      ctx.fillStyle=C_BLUE;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("نصف قطر تقديرك","Your predicted radius"),midX,105+rg2+18);}
    ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(midX,105,7,0,7);ctx.fill();
    const a=reveal?anim*5:0.8;ctx.fillStyle=C_TEAL;ctx.beginPath();ctx.arc(midX+Math.cos(a)*r,105+Math.sin(a)*r,8,0,7);ctx.fill();
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,"مسار دائري في مجال مغناطيسي",w-16,22,"right",17,w);
  }else{
    /* Apparatus mini-schematic (top-left) for the gauge-readout experiments, so the
       student sees the actual setup whose quantity they are estimating. */
    if(exp.n===16){ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(36,52,180,52);
      ctx.fillStyle=C_INK;ctx.fillRect(44,70,6,16);ctx.fillRect(58,74,3,8);
      ctx.strokeStyle=C_RED;ctx.beginPath();let zx=96;ctx.moveTo(zx,52);for(let i=0;i<4;i++){ctx.lineTo(zx+8,52+(i%2?10:-10));zx+=16;}ctx.lineTo(zx,52);ctx.stroke();
      ctx.strokeStyle=C_TEAL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(178,64);ctx.lineTo(178,92);ctx.moveTo(188,64);ctx.lineTo(188,92);ctx.stroke();
      ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText("V",42,118);ctx.fillText("R",104,40);ctx.fillText("C",176,118);}
    else if(exp.n===39){ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(36,52,180,52);
      ctx.fillStyle=C_INK;ctx.fillRect(44,70,6,16);ctx.fillRect(58,74,3,8);
      ctx.strokeStyle=C_TEAL;ctx.beginPath();ctx.arc(130,52,13,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(117,52);ctx.lineTo(143,52);ctx.stroke();
      ctx.strokeStyle=C_AMBER;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(112+i*14,20);ctx.lineTo(124+i*14,34);ctx.stroke();ctx.beginPath();ctx.moveTo(124+i*14,34);ctx.lineTo(118+i*14,32);ctx.moveTo(124+i*14,34);ctx.lineTo(123+i*14,27);ctx.stroke();}
      ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(190,78,10,0,7);ctx.fill();
      ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("مقاومة ضوئية LDR","LDR"),104,124);}
    else if(exp.n===50){ctx.strokeStyle=C_RED;ctx.lineWidth=5;ctx.beginPath();ctx.arc(90,84,30,Math.PI*.75,Math.PI*1.6);ctx.stroke();
      ctx.strokeStyle=C_BLUE;ctx.beginPath();ctx.arc(90,84,30,Math.PI*-.6,Math.PI*.25);ctx.stroke();
      ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(74,62,32,30);
      ctx.strokeStyle=C_TEAL;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(90,84);ctx.lineTo(90+Math.sin(.5)*24,84-Math.cos(.5)*24);ctx.stroke();
      ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("ملف بين قطبي مغناطيس","Coil between magnet poles"),124,80);}
    else if(exp.n===57){ctx.fillStyle=C_INK;ctx.beginPath();ctx.moveTo(70,30);ctx.lineTo(94,30);ctx.lineTo(82,74);ctx.closePath();ctx.fill();
      ctx.fillStyle=C_TEAL;for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(44+i*26,104,10,0,7);ctx.fill();}
      ctx.strokeStyle=C_AMBER;ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(82,78);ctx.lineTo(82,92);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("سنّ المجهر فوق ذرات السطح — تيار النفق","The microscope tip over surface atoms — tunnelling current"),120,66);}
    ctx.strokeStyle=C_INK;ctx.lineWidth=3;ctx.beginPath();ctx.arc(midX,150,95,Math.PI,0);ctx.stroke();
    const v=reveal?truePct*anim:0;const a=Math.PI-v*Math.PI;
    if(!reveal&&guessPct!=null){ // ghost needle at your predicted deflection
      const ga=Math.PI-guessPct*Math.PI;ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(midX,150);ctx.lineTo(midX+Math.cos(ga)*82,150+Math.sin(ga)*82);ctx.stroke();ctx.restore();}
    ctx.strokeStyle=C_RED;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(midX,150);ctx.lineTo(midX+Math.cos(a)*82,150+Math.sin(a)*82);ctx.stroke();
    const bars=3+Math.round(truePct*7);ctx.fillStyle=C_TEAL;
    for(let i=0;i<bars;i++)ctx.fillRect(40+i*16,180-i*9,10,10+i*9);
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";fillCap(ctx,"قوة الإشارة على الشمال بتلمّح للمقدار",w-16,24,"right",17,w);
  }
  drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);
}
/* ---- On-scene relative drag for the slider engines: a press starts the value at
   the scale minimum (never at the pressed point); only the drag DISTANCE moves it,
   with fine control — the same rule as the marker engine. The slider below the
   scene remains as an equivalent alternative input. */
/* rAF coalescing for drag-driven redraws: pointermove can fire far more often
   than the display refreshes — collapse all moves inside one frame into a
   single update with the latest value. */
function rafCall(fn){let pend=false,last=null;return function(){last=arguments;if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;if(last)fn.apply(null,last);});};}
function sceneDrag(cv,cfg){
  if(!cv)return;
  let a=null;
  const setT=rafCall(v=>cfg.set(v));
  cv.addEventListener("pointerdown",e=>{if(cfg.off&&cfg.off())return;a={x:e.clientX,v:cfg.get()==null?cfg.min:cfg.get(),pid:e.pointerId};if(cfg.get()==null)cfg.set(cfg.min);});
  cv.addEventListener("pointermove",e=>{if(!a||(a.pid!=null&&e.pointerId!==a.pid)||(cfg.off&&cfg.off()))return;const r=cv.getBoundingClientRect();const dx=(e.clientX-a.x)/Math.max(r.width,1);setT(clamp(a.v+dx*(cfg.max-cfg.min),cfg.min,cfg.max));});
  /* The drag is relative by design (press position contributes
     nothing); the release point is run through the same clamped
     formula at pointerup so the final segment of the guess is
     never swallowed (Round 5 drag audit). */
  cv.addEventListener("pointerup",e=>{if(!a||(a.pid!=null&&e.pointerId!==a.pid))return;if(!(cfg.off&&cfg.off())){const r=cv.getBoundingClientRect();const dx=(e.clientX-a.x)/Math.max(r.width,1);setT(clamp(a.v+dx*(cfg.max-cfg.min),cfg.min,cfg.max));}a=null;});cv.addEventListener("pointercancel",()=>{a=null;});
}
/* ================= GIVEN DATA + "WHY?" EXPLANATIONS =================
   Every lab now shows the learner the KNOWN data the prediction is built on
   (densities, dimensions, initial values, relevant constants — with units),
   and every truth is COMPUTED from those displayed givens by the experiment's
   physical model: apply the law to the panel and you land exactly on the truth.
   After each reveal, a "why" paragraph generated from THAT round's own numbers
   walks the chain givens → law → result, and names the physical reason the
   estimate was right, or the direction and specific cause of its error. */
function NV(v,dec){const d=(dec==null?2:dec);let s=(+v).toFixed(d);if(s.indexOf(".")>=0)s=s.replace(/0+$/,"").replace(/\.$/,"");return s;}
function ND(v,dec){const s=NV(v,dec);return LANG==="en"?s:s.replace(/[0-9]/g,c=>"٠١٢٣٤٥٦٧٨٩"[+c]).replace(".","٫");}
function erfc(x){const t=1/(1+0.3275911*Math.abs(x));const erf=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return x<0?1+erf:1-erf;}
const pk=a=>a[Math.floor(Math.random()*a.length)];
function givensPanel(rows){
  if(!rows||!rows.length)return "";
  return `<div class="givens"><div class="givens-h">${T("المعطيات المعلومة — ابنِ تقديرك عليها بالقانون","Given data — build your prediction on it, through the law")}</div>${rows.map(r=>`<div class="givenrow"><span>${LANG==="en"?r[1]:r[0]}</span><b>${Array.isArray(r[2])?(LANG==="en"?r[2][1]:r[2][0]):r[2]}</b></div>`).join("")}</div>`;
}
/* Reference data panels for the CHOICE experiments: the constants and facts of
   each topic, displayed above every round's question so the choice is reasoned
   from data — never a bare guess. */
const CHOICE_DATA={
3:[["الحرارة النوعية للماء","Specific heat of water","4186 J/kg·K"],["الحرارة النوعية للحديد","Specific heat of iron","450 J/kg·K"],["الحرارة النوعية للزيت","Specific heat of oil","≈ 2000 J/kg·K"],["الكتلتان وكمية الحرارة","The two masses and the heat supplied",["متساويتان تمامًا في الجولتين","Exactly equal in both rounds"]]],
7:[["التوتر السطحي للماء (20°م)","Surface tension of water (20 °C)","0.072 N/m"],["قطر العملة المعدنية الكبيرة","Diameter of a large coin","≈ 25 mm"],["حجم القطرة الواحدة","Volume of one drop","≈ 0.05 mL"]],
10:[["القانون الحاكم","The governing law",["قانون بويل: P·V = ثابت عند ثبوت الحرارة","Boyle's law: P·V = constant at fixed temperature"]],["الضغط الابتدائي","Initial pressure","1 atm"]],
13:[["المجال حول سلك مستقيم","Field around a straight wire","B = μ₀I / 2πr"],["المكوّن الأفقي لمجال الأرض","Earth's horizontal field component","≈ 20 µT"],["اتجاه المجال","Field direction",["قاعدة اليد اليمنى حول اتجاه التيار","Right-hand rule around the current"]]],
14:[["قوة المغناطيس الكهربائي","Electromagnet strength",["∝ عدد اللفات × التيار","∝ number of turns × current"]],["القلب الحديدي","The iron core",["بيضخّم المجال مئات المرات","Multiplies the field hundreds of times"]],["الوضع الابتدائي","Initial setup",["100 لفة شالت 6 مشابك","100 turns lifted 6 clips"]]],
15:[["قانون فاراداي","Faraday's law",["القوة الدافعة المستحثة ∝ سرعة تغيّر الفيض المغناطيسي","Induced EMF ∝ rate of change of magnetic flux"]],["الفيض المغناطيسي","Magnetic flux",["بيتغيّر بحركة المغناطيس أو تغيّر التيار بس","Changes only by moving the magnet or changing the current"]]],
17:[["قانون كيرشوف للعقدة","Kirchhoff's node law",["مجموع التيارات الداخلة = مجموع الخارجة","Sum of currents in = sum of currents out"]],["قانون كيرشوف للحلقة","Kirchhoff's loop law",["المجموع الجبري للجهود حول أي حلقة = صفر","Algebraic sum of voltages around any loop = zero"]]],
19:[["الطاقة المستهلكة","Energy consumed",["القدرة (W) × الزمن (h) = الطاقة (Wh)","Power (W) × time (h) = energy (Wh)"]],["وحدة الفاتورة","The billing unit",["1 كيلوواط·ساعة = 1 وحدة","1 kilowatt-hour = 1 unit"]]],
20:[["قاعدة فليمنج لليد اليسرى","Fleming's left-hand rule",["اتجاه القوة على موصّل بيتبع اتجاهَي التيار والمجال معًا","The force on a conductor follows BOTH the current and the field directions"]],["المبدّل (الكوميوتيتور)","The commutator",["بيعكس التيار كل نص لفة عشان الدوران يكمل","Reverses the current every half turn so rotation continues"]]],
23:[["معامل الاحتكاك: تلج","Friction coefficient: ice","≈ 0.03"],["معامل الاحتكاك: خشب","Friction coefficient: wood","≈ 0.30"],["معامل الاحتكاك: سجادة خشنة","Friction coefficient: rough carpet","≈ 0.70"],["السرعة الابتدائية","Initial speed",["واحدة على الأسطح التلاتة","The same on all three surfaces"]]],
26:[["الممانعة الحثية","Inductive reactance","X_L = 2πfL"],["الممانعة السعوية","Capacitive reactance","X_C = 1 / 2πfC"]],
28:[["قانون المحوّل","The transformer law","V_s / V_p = N_s / N_p"],["القدرة عبر المحوّل","Power across the transformer",["شبه ثابتة (كفاءة عالية)","Almost conserved (high efficiency)"]]],
29:[["جهد عتبة السيليكون","Silicon threshold voltage","≈ 0.7 V"],["جهد عتبة الجرمانيوم","Germanium threshold voltage","≈ 0.3 V"]],
35:[["أول مستوى إثارة للزئبق","Mercury's first excitation level","4.9 eV"],["الهبوطات التالية","The following drops",["عند مضاعفات 4.9 V: ‏9.8 ثم 14.7","At multiples of 4.9 V: 9.8, then 14.7"]]],
37:[["مستويات طاقة الهيدروجين","Hydrogen energy levels","E_n = −13.6 / n² eV"],["خط H-alpha (من 3 إلى 2)","The H-alpha line (3 → 2)","656 nm"],["مدى الضوء المرئي","Visible light range","380–700 nm"]],
38:[["قانون الترانزستور (المنطقة النشطة)","Transistor law (active region)","I_C = β × I_B"]],
40:[["قانون مالوس","Malus's law","I = I₀ · cos²θ"],["cos(45°)","cos(45°)","≈ 0.707"],["عند θ = 90°","At θ = 90°",["الشدة النافذة = صفر","Transmitted intensity = zero"]]],
43:[["طاقة الربط لكل نيوكليون: هيليوم","Binding energy per nucleon: helium","≈ 7.0 MeV"],["طاقة الربط لكل نيوكليون: حديد-56","Binding energy per nucleon: iron-56","≈ 8.8 MeV (القمة)"],["طاقة الربط لكل نيوكليون: يورانيوم","Binding energy per nucleon: uranium","≈ 7.6 MeV"]],
44:[["ألفا α","Alpha α",["توقفها ورقة — مداها في الهوا سنتيمترات","Stopped by paper — its range in air is centimetres"]],["بيتا β","Beta β",["يوقفها معدن رفيع (ألومنيوم/رصاص رفيع)","Stopped by thin metal (aluminium/thin lead)"]],["جاما γ","Gamma γ",["شديدة الاختراق — الرصاص السميك بيوهنها بس","Highly penetrating — thick lead only attenuates it"]]],
47:[["شعاع الليزر","The laser beam",["أحادي اللون + متماسك + شبه متوازٍ","Monochromatic + coherent + almost parallel"]],["ضوء المصباح","Lamp light",["طيف واسع + اتجاهات عشوائية","Broad spectrum + random directions"]]],
48:[["الزاوية الحرجة (زجاج/هواء)","Critical angle (glass/air)","≈ 42°"],["شرط الانعكاس الكلي","Condition for total internal reflection",["من وسط أكثف لوسط أخف وبزاوية أكبر من الحرجة","From a denser to a rarer medium, above the critical angle"]]],
56:[["تأثير مايسنر","The Meissner effect",["المجال داخل الموصل الفائق = صفر","The field inside a superconductor = zero"]],["الحرارة الحرجة للنيوبيوم","Critical temperature of niobium","9.2 K"],["المقاومة تحت الحرارة الحرجة","Resistance below the critical temperature",["صفر تمامًا","Exactly zero"]]],
58:[["قطر جسيمات الذهب هنا","Diameter of the gold particles here","≈ 20 nm"],["رنين البلازمون السطحي","Surface plasmon resonance",["بيمتص الأخضر (~520 nm) بقوة","Absorbs green (~520 nm) strongly"]],["لون الذهب الكتلي","Colour of bulk gold",["أصفر معدني","Metallic yellow"]]],
60:[["الحالة المتشابكة هنا","The entangled state here",["ارتباط تام عند تساوي اتجاهَي القياس","Perfect correlation when the measurement directions match"]],["نتيجة كل قياس منفرد","Each single measurement result",["عشوائية 50/50","Random, 50/50"]]]
};
/* Estimation anchors for the UNITS lab (#1): the reference facts each quantity
   is judged against — shown before predicting, explained after the reveal. */
const UNITS_GIVENS={
"الطول":[["المطلوب","The task",["تقدير طول القلم بالسنتيمتر بالعين المجرّدة فقط","Estimate the pencil's length in centimetres by the naked eye alone"]],["في المشهد","In the scene",["قلم رصاص على مكتب — من غير أي أداة قياس أو مرجع حجمي جنبه","A pencil on a desk — with no measuring tool or size reference beside it"]],["مدى شريط التقدير","Range of the estimation strip","0–30 cm"]],
"الكتلة":[["كثافة البطيخ ≈ كثافة الماء","A watermelon's density ≈ water's density","1 kg/L"],["بطيخة سوق متوسطة الحجم","A medium market watermelon","4–6 kg"]],
"الحجم":[["السعة القصوى للدورق","The jug's maximum capacity","3 L"]],
"درجة الحرارة":[["نقطة غليان الماء","Boiling point of water","100 °C"],["حرارة جسم الإنسان","Human body temperature","37 °C"]],
"الزمن":[["حركة الكرة على المنحدر","The ball's motion on the ramp",["تسارع ثابت — والمسافة ∝ مربع الزمن","Constant acceleration — and distance ∝ time²"]]]};
function unitsWhy(r,g){
  const tv=r.trueVal;
  /* every number below is computed from THIS round's own drawn truth and the
     learner's actual guess: guess vs truth vs absolute and relative error —
     and any everyday comparison appears only here, AFTER the reveal */
  const ae=Math.abs(g-tv),re=tv?Math.round(ae/tv*100):0;
  const un=LANG==="en"?(UNIT_EN[r.unit]||r.unit):r.unit;
  const nums=T(`تقديرك ${NV(g,r.dec)} ${un} والحقيقة ${NV(tv,r.dec)} ${un} — خطؤك المطلق ${NV(ae,r.dec)} ${un} (خطأ نسبي ≈ ${re}٪).`,`Your estimate was ${NV(g,r.dec)} ${un} and the truth is ${NV(tv,r.dec)} ${un} — your absolute error is ${NV(ae,r.dec)} ${un} (a relative error of ≈ ${re}%).`);
  const dir=g>tv*1.12?T("تقديرك أكبر من الحقيقة.","Your estimate was higher than the truth."):g<tv*0.88?T("تقديرك أصغر من الحقيقة.","Your estimate was lower than the truth."):T("تقديرك قريب جدًا من الحقيقة.","Your estimate was very close to the truth.");
  let core="";
  if(r.name==="الطول")core=T(`القلم طوله الحقيقي ${NV(tv)} سم. للمقارنة بعد القياس: القلم الجديد غير المبري طوله ≈ 17.5 سم، فالقلم ده ${tv>=17?`قريب من قلم جديد كامل الطول`:`أقصر من القلم الجديد بمقدار ${NV(17.5-tv,1)} سم — قلم مستخدم ومبري`}. قاعدة العين هنا: من غير مرجع في المشهد، مرجعك هو ذاكرتك البصرية وحدها — ثبّت فيها صورة قلم حقيقي تعرفه وقارن بيها دايمًا.`,`The pencil's true length is ${NV(tv)} cm. A comparison for after the measurement: a new, unsharpened pencil is ≈ 17.5 cm long, so this pencil is ${tv>=17?`close to a full new pencil`:`${NV(17.5-tv,1)} cm shorter than a new one — a used, sharpened pencil`}. The eye's rule here: with no reference in the scene, your reference is your visual memory alone — fix in it the image of a real pencil you know, and always compare against it.`);
  else if(r.name==="الكتلة")core=T(`البطيخة كتلتها ${NV(tv,1)} كجم. البطيخ معظمه مية (كثافته ≈ 1 كجم/لتر)، فكتلته بالكيلوجرام ≈ حجمه باللتر — وحجمها هنا ≈ ${NV(tv,1)} لتر. قدّر الحجم من المشهد الأول، والكتلة تيجي وراه.`,`The watermelon's mass is ${NV(tv,1)} kg. A watermelon is mostly water (its density ≈ 1 kg/L), so its mass in kilograms ≈ its volume in litres — and its volume here is ≈ ${NV(tv,1)} L. Judge the volume with your eye first, and the mass follows.`);
  else if(r.name==="الحجم")core=T(`حجم المية ${NV(tv,1)} لتر من دورق سعته القصوى 3 لتر — يعني المية واخدة ${NV(tv/3*100)}٪ من ارتفاع الدورق المفيد. قدّر الكسر من الارتفاع الأول، وبعدين اضربه في السعة الكلية.`,`The water volume is ${NV(tv,1)} L in a jug whose full capacity is 3 L — the water fills ${NV(tv/3*100)}% of the jug's useful height. Judge the fraction of the height first, then multiply by the total capacity.`);
  else if(r.name==="درجة الحرارة")core=T(`حرارة الشاي ${NV(tv)} °م — يعني تحت نقطة الغليان (100 °م) بمقدار ${NV(100-tv)} درجة. الشاي الطازة بيبدأ من قريب الغليان وبيبرد بسرعة في الكوباية — كثافة البخار اللي شفتها هي مقياس عينك: بخار كثيف متواصل يعني حرارة عالية قريبة من الغليان.`,`The tea's temperature is ${NV(tv)} °C — that is ${NV(100-tv)} degrees below the boiling point (100 °C). Fresh tea starts near boiling and cools quickly in the mug — the steam density you saw is your eye's gauge: dense, continuous steam means a high temperature close to boiling.`);
  else if(r.name==="الزمن")core=T(`زمن الرحلة ${NV(tv,1)} ثانية. الكرة بتتسارع على المنحدر، فالمسافة بتكبر مع مربع الزمن — النص الأول من الرحلة بياخد وقت أطول بكتير من النص التاني، وده اللي بيخدع التفكير الخطي.`,`The trip took ${NV(tv,1)} seconds. The ball accelerates on the ramp, so distance grows with the square of time — the first half of the trip takes much longer than the second half, which is exactly what deceives linear thinking.`);
  return nums+" "+core+" "+dir;
}
/* ================= MARKER MODELS =================
   One physical model per marker experiment. Each call draws FRESH givens,
   computes the truth FROM those givens by the governing law, and returns a
   why(guess) that rebuilds the chain from the round's own numbers. */
const MARKER_MODELS={
/* 5 — thermal expansion: ΔL = α·L₀·ΔT (mm) */
5(){const M=pk([[17,"نحاس","Copper"],[23,"ألومنيوم","Aluminium"],[12,"حديد","Iron"],[19,"نحاس أصفر (براس)","Brass"]]);
  let L=1,dT=100,dL=0,tries=0;
  do{L=pk([1,1.5,2,2.5]);dT=pk([80,100,120,150,180,200]);dL=M[0]*L*dT/1000;tries++;}while((dL<1.2||dL>11.4)&&tries<60);
  const tv=Math.round(dL*10)/10;
  return {givens:[["مادة القضيب","Rod material",[M[1],M[2]]],["معامل التمدد الطولي α","Linear expansion coefficient α",NV(M[0])+"×10⁻⁶ /K"],["الطول الأصلي L₀","Original length L₀",ND(L,1)+" m"],["الارتفاع في الحرارة ΔT","Temperature rise ΔT",ND(dT)+" K"]],
   trueVal:tv,
   why(g){const core=T(`بالقانون ΔL = α·L₀·ΔT = ${M[0]}×10⁻⁶ × ${NV(L)} × ${dT} = ${NV(tv,1)} مم — دي هي الحقيقة، وتقديرك كان ${NV(g,1)} مم.`,`By the law ΔL = α·L₀·ΔT = ${M[0]}×10⁻⁶ × ${NV(L)} × ${dT} = ${NV(tv,1)} mm — that is the truth, and your prediction was ${NV(g,1)} mm.`);
    const dir=g>tv*1.3?T("تقديرك أكبر من الحقيقة: التمدد الحراري مقدار صغير دايمًا — كل متر من المعدن وكل 100 درجة لا يعطيان إلا نحو 1–2 مم، فلا تتوقع قفزات كبيرة مهما اشتدت النار.","Your estimate was too large: thermal expansion is always a small quantity — each metre of metal and each 100 degrees give only about 1–2 mm, so never expect a big jump however fierce the flame."):g<tv*0.7?T("تقديرك أصغر من الحقيقة: التمدد بيتراكم على الطول الأصلي كله وفرق الحرارة كله معًا — طول أكبر وحرارة أعلى يعني تمددًا أكبر بنفس النسبة بالظبط.","Your estimate was too small: the expansion accumulates over the whole original length and the whole temperature rise together — a longer rod and a bigger rise mean proportionally more expansion, exactly."):T("تقديرك قريب جدًا — قدّرت حاصل α·L₀·ΔT صح.","Your estimate was very close — you sized up the product α·L₀·ΔT correctly.");
    return core+" "+dir;}}},
/* 6 — density: submerged fraction = ρ_cube / ρ_water, with ρ = m/V from the givens */
6(){const s=pk([8,10,12]);const rhoT=pk([0.35,0.45,0.55,0.65,0.75,0.85]);const V=s*s*s;const m=Math.round(rhoT*V);const rho=m/V;const tv=Math.round(rho*1000)/10;
  return {task:T("مكعب مجهول المادة هيتحط في حوض مية ويتسيب يطفو. من كتلته وطول ضلعه في المعطيات احسب كثافته الأول، وبعدين قدّر هيغوص قد إيه من ارتفاعه.","A cube of unknown material will be placed in a water tank and left to float. From its mass and side length in the givens, work out its density first, then predict how much of its height will sink."),
   givens:[["كتلة المكعب","Cube mass",ND(m)+" g"],["طول ضلع المكعب","Cube side length",ND(s)+" cm"],["حجم المكعب","Cube volume",ND(V)+" cm³"],["كثافة الماء","Density of water","1.00 g/cm³"]],
   trueVal:tv,
   why(g){const core=T(`كثافة المكعب ρ = m/V = ${m} ÷ ${V} = ${NV(rho)} جم/سم³. والجسم الطافي بيغوص بنسبة من ارتفاعه = كثافته ÷ كثافة الماء = ${NV(tv,1)}٪ — دي الحقيقة، وتقديرك كان ${NV(g,1)}٪.`,`The cube's density ρ = m/V = ${m} ÷ ${V} = ${NV(rho)} g/cm³. A floating body sinks by a fraction of its height = its density ÷ the density of water = ${NV(tv,1)}% — that is the truth, and your prediction was ${NV(g,1)}%.`);
    const dir=g>tv+8?T("قدّرت الغوص أكبر من الحقيقة: القطعة بتغوص بس لحد ما وزن المية المزاحة يساوي وزنها، وكثافتها أقل من المية بفرق واضح، فبتتزن قبل ما تغوص أكتر من النسبة دي.","You overestimated the sinking: the piece sinks only until the displaced water's weight equals its own weight, and its density is clearly below water's, so it settles before sinking beyond this fraction."):g<tv-8?T("قدّرت الغوص أقل من الحقيقة: كثافة المكعب هنا قريبة نسبيًا من كثافة الماء، فأغلب ارتفاعه لازم ينزل تحت السطح عشان يزيح مية بوزنه كله.","You underestimated the sinking: this cube's density is relatively close to water's, so most of its height must go below the surface to displace its full weight in water."):T("تقديرك قريب — ربطت الكثافة بنسبة الغوص ربطًا صحيحًا.","Your estimate was close — you linked density to the submerged fraction correctly.");
    return core+" "+dir;}}},
/* 8 — viscosity: Stokes terminal velocity v = 2r²g(ρ_b − ρ_f)/(9η); position after 4 s */
8(){const C=pk([
   {r:1.0,b:["فولاذ","Steel",7800],f:["جلسرين","Glycerol",1.41,1260],H:20},
   {r:1.5,b:["فولاذ","Steel",7800],f:["جلسرين","Glycerol",1.41,1260],H:20},
   {r:2.0,b:["فولاذ","Steel",7800],f:["جلسرين","Glycerol",1.41,1260],H:25},
   {r:2.0,b:["زجاج","Glass",2500],f:["زيت خروع","Castor oil",0.65,960],H:20},
   {r:2.5,b:["ألومنيوم","Aluminium",2700],f:["زيت خروع","Castor oil",0.65,960],H:20},
   {r:1.2,b:["فولاذ","Steel",7800],f:["زيت خروع","Castor oil",0.65,960],H:25},
   {r:3.0,b:["زجاج","Glass",2500],f:["جلسرين","Glycerol",1.41,1260],H:25}]);
  const v=2*Math.pow(C.r/1000,2)*9.8*(C.b[2]-C.f[3])/(9*C.f[2]);
  const distCm=v*4*100;const tv=Math.min(100,Math.round(distCm/C.H*1000)/10);
  return {givens:[["نصف قطر الكرة","Sphere radius",ND(C.r,1)+" mm"],["مادة الكرة وكثافتها","Sphere material and density",[C.b[0]+" — "+C.b[2]+" kg/m³",C.b[1]+" — "+C.b[2]+" kg/m³"]],["السائل ولزوجته η","Liquid and its viscosity η",[C.f[0]+" — η = "+NV(C.f[2])+" Pa·s",C.f[1]+" — η = "+NV(C.f[2])+" Pa·s"]],["كثافة السائل","Liquid density",NV(C.f[3])+" kg/m³"],["عمق السائل في الأنبوبة","Liquid depth in the tube",ND(C.H)+" cm"],["زمن النزول","Descent time","4 s"]],
   trueVal:tv,
   why(g){const core=T(`بقانون ستوكس السرعة الحدية v = 2r²g(ρ_b − ρ_f)/(9η) = ${NV(v*1000,1)} مم/ث. في 4 ثوانٍ بتنزل ${NV(distCm,1)} سم من عمق ${C.H} سم = ${NV(tv,1)}٪ — دي الحقيقة، وتقديرك ${NV(g,1)}٪.`,`By Stokes' law the terminal velocity v = 2r²g(ρ_b − ρ_f)/(9η) = ${NV(v*1000,1)} mm/s. In 4 seconds it descends ${NV(distCm,1)} cm of the ${C.H} cm depth = ${NV(tv,1)}% — that is the truth, and your prediction was ${NV(g,1)}%.`);
    const dir=g>tv+10?T("قدّرت النزول أكبر: اللزوجة بتكبّل الكرة من أول لحظة تقريبًا، فهي بتتحرك بسرعتها الحدية الصغيرة طول الوقت — مفيش تسارع مستمر زي السقوط الحر.","You overestimated the descent: viscosity restrains the sphere almost from the first instant, so it moves at its small terminal velocity the whole time — there is no continuous acceleration like free fall."):g<tv-10?T("قدّرت النزول أقل: الكرة هنا كبيرة نسبيًا وكثيفة، والسرعة الحدية بتتناسب مع مربع نصف القطر — كرة أكبر شوية بتنزل أسرع بكتير.","You underestimated the descent: this sphere is relatively large and dense, and the terminal velocity is proportional to the square of the radius — a slightly larger sphere sinks much faster."):T("تقديرك قريب — قدّرت أثر اللزوجة على السرعة الحدية صح.","Your estimate was close — you judged viscosity's grip on the terminal velocity correctly.");
    return core+" "+dir;}}},
/* 9 — liquid pressure: Torricelli jet range x = 2√(h·y) */
9(){let h=40,y=50,tries=0;do{h=pk([25,30,35,40,45,50,55,60]);y=pk([30,35,40,45,50,55,60,65,70]);tries++;}while(h*y>3300&&tries<60);
  const tv=Math.round(2*Math.sqrt(h*y)*10)/10;const v=Math.sqrt(2*9.8*h/100);
  return {givens:[["عمق الثقب تحت سطح الماء h","Depth of the hole below the water surface h",ND(h)+" cm"],["ارتفاع الثقب عن الأرض y","Height of the hole above the ground y",ND(y)+" cm"],["تسارع الجاذبية g","Gravitational acceleration g","9.8 m/s²"]],
   trueVal:tv,
   why(g){const core=T(`سرعة خروج المية من توريشيلي v = √(2gh) = ${NV(v)} م/ث، وبتسقط من ارتفاع y = ${y} سم في زمن √(2y/g)، فمسافة الاندفاع = v × الزمن = 2√(h·y) = ${NV(tv,1)} سم — دي الحقيقة، وتقديرك ${NV(g,1)} سم.`,`The water's exit speed from Torricelli is v = √(2gh) = ${NV(v)} m/s, and it falls from a height y = ${y} cm in a time √(2y/g), so the jet's range = v × time = 2√(h·y) = ${NV(tv,1)} cm — that is the truth, and your prediction was ${NV(g,1)} cm.`);
    const dir=g>tv*1.25?T("قدّرت المسافة أكبر: المسافة بتتبع جذر حاصل ضرب العمقين، مش العمق نفسه — مضاعفة عمق الثقب بتزوّد المسافة ×1.41 بس، مش للضعف.","You overestimated the range: the range follows the square root of the product of the two depths, not the depth itself — doubling the hole's depth raises the range only ×1.41, not twofold."):g<tv*0.75?T("قدّرت المسافة أقل: اندفاع المية بيستفيد من العمقين معًا — سرعة الخروج من عمق الثقب، وزمن السقوط من ارتفاعه عن الأرض.","You underestimated the range: the jet benefits from both depths together — the exit speed comes from the hole's depth, and the fall time from its height above the ground."):T("تقديرك قريب — ربطت العمق والارتفاع بمسافة الاندفاع صح.","Your estimate was close — you linked depth and height to the jet's range correctly.");
    return core+" "+dir;}}},
/* 16 — capacitor charging: V% = 100(1 − e^(−t/RC)) from the displayed R, C, t */
16(){const R=pk([5,10,20,47]),C=pk([47,100,220,470]);const tau=R*1000*C*1e-6;const k=pk([0.5,0.8,1,1.5,2,3]);const t=Math.round(k*tau*100)/100;const tv=Math.round(100*(1-Math.exp(-t/tau))*10)/10;
  return {task:T("مكثّف بيتشحن من بطارية عبر مقاومة. احسب الثابت الزمني τ = RC من المعطيات وقارن زمن الشحن بيه، وبعدين قدّر جهد المكثّف كنسبة من جهد البطارية.","A capacitor is charging from a battery through a resistor. Work out the time constant τ = RC from the givens and compare the charging time with it, then predict the capacitor's voltage as a percentage of the battery's."),
   givens:[["المقاومة R","Resistance R",ND(R)+" kΩ"],["السعة C","Capacitance C",ND(C)+" µF"],["زمن الشحن t","Charging time t",ND(t)+" s"],["جهد البطارية (المرجع)","Battery voltage (the reference)",["١٠٠٪","100%"]]],
   trueVal:tv,paint:{tauK:k},
   why(g){const core=T(`الثابت الزمني τ = RC = ${NV(tau)} ثانية، فالزمن المعطى = ${NV(t/tau)} × τ. والجهد V = V₀(1 − e^(−t/τ)) = ${NV(tv,1)}٪ من البطارية — دي الحقيقة، وتقديرك ${NV(g,1)}٪.`,`The time constant τ = RC = ${NV(tau)} s, so the given time = ${NV(t/tau)} × τ. The voltage V = V₀(1 − e^(−t/τ)) = ${NV(tv,1)}% of the battery — that is the truth, and your prediction was ${NV(g,1)}%.`);
    const dir=g>tv+10?T("قدّرت الجهد أكبر: الشحن أسي بيتباطأ — أول ثابت زمني بيوصّل لـ63٪ بس، وكل ثابت زمني بعده بيقرّبك من الكامل بنص المسافة المتبقية تقريبًا، فالكمال بييجي ببطء.","You overestimated the voltage: charging is a slowing exponential — the first time constant reaches only 63%, and each further one closes roughly half the remaining gap, so full charge comes slowly."):g<tv-10?T("قدّرت الجهد أقل: الشحن بيبدأ سريعًا جدًا — أغلب الجهد بييجي في أول ثابت زمني أو اتنين، مش بيتوزع بالتساوي على الزمن.","You underestimated the voltage: charging starts very fast — most of the voltage arrives within the first time constant or two, not spread evenly over time."):T("تقديرك قريب — قرأت منحنى الشحن الأسي قراءة صحيحة.","Your estimate was close — you read the exponential charging curve correctly.");
    return core+" "+dir;}}},
/* 18 — zero-field point between two positive charges: x/d = √q₁/(√q₁+√q₂) */
18(){const q=pk([[4,1],[6,2],[8,2],[9,1],[9,4],[6,3],[8,4]]);const q1=q[0],q2=q[1];const tv=Math.round(100*Math.sqrt(q1)/(Math.sqrt(q1)+Math.sqrt(q2))*10)/10;
  return {givens:[["الشحنة اليسرى q₁ (موجبة)","Left charge q₁ (positive)",ND(q1)+" µC"],["الشحنة اليمنى q₂ (موجبة)","Right charge q₂ (positive)",ND(q2)+" µC"],["المسافة بين الشحنتين","Distance between the charges","40 cm"]],
   trueVal:tv,
   why(g){const core=T(`عند نقطة التعادل بيتساوى المجالان: q₁/x² = q₂/(d−x)². بأخذ الجذر التربيعي: x/d = √q₁/(√q₁+√q₂) = ${NV(tv,1)}٪ من المسافة من الشحنة الكبيرة — دي الحقيقة، وتقديرك ${NV(g,1)}٪.`,`At the zero point the two fields are equal: q₁/x² = q₂/(d−x)². Taking square roots: x/d = √q₁/(√q₁+√q₂) = ${NV(tv,1)}% of the distance from the larger charge — that is the truth, and your prediction was ${NV(g,1)}%.`);
    const dir=g<tv-8?T("حطّيت النقطة أقرب للشحنة الكبيرة مما يجب: النقطة دايمًا أقرب للشحنة الأضعف، لأنها محتاجة القرب عشان مجالها الضعيف يعادل مجال القوية.","You placed the point closer to the large charge than it should be: the point is always closer to the weaker charge, because it needs the closeness for its weak field to match the stronger one's."):g>tv+8?T("حطّيت النقطة أقرب للشحنة الصغيرة أكتر من اللازم: التعادل بيتحقق لما نسبة البعدين تساوي نسبة جذري الشحنتين — مش عند أضعف نقطة ممكنة.","You placed the point too close to the small charge: balance happens when the ratio of the distances equals the ratio of the square roots of the charges — not at the weakest possible spot."):T("تقديرك قريب — حطيت النقطة ناحية الأضعف بالمقدار الصح.","Your estimate was close — you placed the point towards the weaker charge by the right amount.");
    return core+" "+dir;}}},
/* 21 — pendulum: T = 2π√(L/g) */
21(){const L=pk([0.25,0.36,0.49,0.64,0.81,1.0,1.21]);const tv=Math.round(2*Math.PI*Math.sqrt(L/9.8)*100)/100;
  return {task:T("بندول بسيط طول خيطه في المعطيات — قدّر زمن الذبذبة الكاملة (رايح جاي) بالثواني.","A simple pendulum whose string length is in the givens — predict the period of one complete oscillation (there and back) in seconds."),
   givens:[["طول الخيط L","String length L",ND(L)+" m"],["كتلة الكرة","Bob mass","200 g"],["تسارع الجاذبية g","Gravitational acceleration g","9.8 m/s²"]],
   trueVal:tv,
   why(g){const core=T(`بالقانون T = 2π√(L/g) = 2π√(${NV(L)} ÷ 9.8) = ${NV(tv)} ثانية — دي الحقيقة، وتقديرك ${NV(g)} ثانية. ولاحظ: كتلة الكرة لا تدخل في القانون أصلًا.`,`By the law T = 2π√(L/g) = 2π√(${NV(L)} ÷ 9.8) = ${NV(tv)} s — that is the truth, and your prediction was ${NV(g)} s. Note: the bob's mass does not enter the law at all.`);
    const dir=g>tv*1.2?T("تقديرك أكبر: الزمن بيتبع جذر الطول مش الطول نفسه — أربعة أضعاف الطول تعني ضعف الزمن بس.","Your estimate was too large: the period follows the square root of the length, not the length itself — four times the length means only twice the period."):g<tv*0.8?T("تقديرك أصغر: حتى البندول القصير نسبيًا بياخد نحو ثانية كاملة للذبذبة — الجذر التربيعي بيخلي الزمن أكبر مما يوحي به الطول خطيًا.","Your estimate was too small: even a fairly short pendulum takes about a full second per oscillation — the square root makes the period larger than linear thinking suggests."):T("تقديرك قريب — فهمك لجذر الطول مظبوط.","Your estimate was close — your feel for the square root of length is sound.");
    return core+" "+dir;}}},
/* 22 — free fall: t = √(2h/g), h = floors × 3 m */
22(){const fl=pk([3,4,5,6,7,8,9,10,11,12]);const h=3*fl;const tv=Math.round(Math.sqrt(2*h/9.8)*100)/100;
  return {givens:[["عدد أدوار العمارة","Number of storeys",ND(fl)],["ارتفاع الدور الواحد","Height of one storey","3 m"],["ارتفاع السطح عن الأرض h","Roof height above the ground h",ND(h)+" m"],["تسارع الجاذبية g","Gravitational acceleration g","9.8 m/s²"]],
   trueVal:tv,
   why(g){const core=T(`من h = ½gt²: زمن السقوط t = √(2h/g) = √(${2*h} ÷ 9.8) = ${NV(tv)} ثانية — دي الحقيقة، وتقديرك ${NV(g)} ثانية.`,`From h = ½gt²: the fall time t = √(2h/g) = √(${2*h} ÷ 9.8) = ${NV(tv)} s — that is the truth, and your prediction was ${NV(g)} s.`);
    const dir=g>tv*1.2?T("تقديرك أكبر: الزمن بيتبع جذر الارتفاع — مضاعفة الارتفاع بتزوّد الزمن ×1.41 بس، لأن الكرة بتتسارع وبتقطع الارتفاع الإضافي بسرعة أكبر.","Your estimate was too large: the time follows the square root of the height — doubling the height raises the time only ×1.41, because the ball accelerates and covers the extra height faster."):g<tv*0.8?T("تقديرك أصغر: الكرة بتبدأ من السكون وبتقضي جزءًا كبيرًا من الزمن في أول أمتار بطيئة — عشان كده الزمن الكلي أطول من منطق «السرعة المتوسطة العالية».","Your estimate was too small: the ball starts from rest and spends a large part of the time in the first, slow metres — so the total time is longer than 'high average speed' thinking suggests."):T("تقديرك قريب — فهمك لجذر الارتفاع مظبوط.","Your estimate was close — your feel for the square root of height is sound.");
    return core+" "+dir;}}},
/* 24 — buoyancy: submerged fraction = ρ_wood / ρ_water (the user's own example) */
24(){const W=pk([[0.45,"خشب أبيض","Whitewood"],[0.52,"صنوبر","Pine"],[0.58,"سدر","Sidr wood"],[0.68,"زان","Beech"],[0.72,"بلوط (أرو)","Oak"],[0.80,"خشب ورد","Rosewood"]]);const tv=Math.round(W[0]*100);
  return {givens:[["نوع الخشب","Type of wood",[W[1],W[2]]],["كثافة الخشب","Density of the wood",NV(W[0])+" g/cm³"],["كثافة الماء","Density of water","1.00 g/cm³"],["ارتفاع قطعة الخشب","Height of the wood piece","12 cm"]],
   trueVal:tv,
   why(g){const core=T(`عند الاتزان قوة الطفو = وزن القطعة، فالنسبة الغارقة من ارتفاعها = كثافة الخشب ÷ كثافة الماء = ${NV(W[0])} ÷ 1.00 = ${tv}٪ — دي الحقيقة، وتقديرك ${NV(g)}٪.`,`At equilibrium the buoyancy force = the piece's weight, so the submerged fraction of its height = density of wood ÷ density of water = ${NV(W[0])} ÷ 1.00 = ${tv}% — that is the truth, and your prediction was ${NV(g)}%.`);
    const dir=g>tv+8?T("قدّرت الغمر أكبر من الحقيقة: القطعة بتغوص بس لحد ما وزن المية اللي أزاحتها يبقى قد وزنها، وده بيتحقق عند نسبة قد كثافتها النسبية بالظبط — كثافتها "+NV(W[0])+" بس من المية، فمفيش سبب تغوص أكتر من كده.","You overestimated the immersion: the piece sinks only until the displaced water's weight equals its own, and that happens at exactly its relative density — its density is only "+NV(W[0])+" of water's, so there is no reason for it to sink any deeper."):g<tv-8?T("قدّرت الغمر أقل من الحقيقة: كثافة الخشب ده قريبة نسبيًا من كثافة الماء، فلازم أغلب ارتفاع القطعة ينزل تحت السطح عشان المية المزاحة توزن قدّها.","You underestimated the immersion: this wood's density is relatively close to water's, so most of the piece's height must go below the surface for the displaced water to weigh as much as it does."):T("تقديرك قريب — طبّقت قاعدة أرخميدس صح: النسبة الغارقة هي الكثافة النسبية نفسها.","Your estimate was close — you applied Archimedes' principle correctly: the submerged fraction IS the relative density itself.");
    return core+" "+dir;}}},
/* 25 — string: f₁ = (1/2L)·√(T/μ) */
25(){let L=0.65,Tn=80,mu=6,f=0,tries=0;do{L=pk([0.6,0.65,0.7,0.75,0.8]);Tn=pk([40,60,80,100,120,150,180]);mu=pk([3,5,6,8,10]);f=Math.sqrt(Tn/(mu/1000))/(2*L);tries++;}while((f<45||f>260)&&tries<60);
  const tv=Math.round(f);const v=Math.sqrt(Tn/(mu/1000));
  return {task:T("وتر مشدود بالبيانات اللي في المعطيات — احسب سرعة الموجة فيه v = √(T/μ) وبعدين قدّر تردد نغمته الأساسية.","A string stretched as in the givens — work out the wave speed in it, v = √(T/μ), then predict the frequency of its fundamental note."),
   givens:[["طول الوتر L","String length L",ND(L)+" m"],["شد الوتر T","String tension T",ND(Tn)+" N"],["الكتلة لكل وحدة طول μ","Mass per unit length μ",ND(mu)+" g/m"]],
   trueVal:tv,
   why(g){const core=T(`سرعة الموجة في الوتر v = √(T/μ) = ${NV(v)} م/ث، وتردد النغمة الأساسية f = v/(2L) = ${tv} هرتز — دي الحقيقة، وتقديرك ${NV(g)} هرتز.`,`The wave speed in the string v = √(T/μ) = ${NV(v)} m/s, and the fundamental frequency f = v/(2L) = ${tv} Hz — that is the truth, and your prediction was ${NV(g)} Hz.`);
    const dir=g>tv*1.3?T("تقديرك أكبر: التردد بينزل مع طول الوتر وكتلته لكل وحدة طول، وبيعَلى مع جذر الشد بس — وتر أسمك أو أطول يعني نغمة أعمق بكتير مما يوحي به الشد.","Your estimate was too large: the frequency falls with the string's length and mass per unit length, and rises only with the square root of the tension — a thicker or longer string means a much deeper note than the tension suggests."):g<tv*0.7?T("تقديرك أصغر: الشد هنا عالٍ والوتر خفيف نسبيًا، فسرعة الموجة فيه كبيرة وتردده أعلى مما توحي به سماكته.","Your estimate was too small: the tension here is high and the string relatively light, so the wave speed in it is large and its frequency higher than its thickness suggests."):T("تقديرك قريب — وازنت الشد والكتلة والطول موازنة صحيحة.","Your estimate was close — you balanced tension, mass and length correctly.");
    return core+" "+dir;}}},
/* 27 — RLC resonance: f₀ = 1/(2π√(LC)) */
27(){let Lm=1,Cn=10,f0=0,tries=0;do{Lm=pk([0.5,1,2,5,10]);Cn=pk([5,10,22,47,100]);f0=1/(2*Math.PI*Math.sqrt(Lm*1e-3*Cn*1e-9))/1000;tries++;}while((f0<6||f0>95)&&tries<60);
  const tv=Math.round(f0*10)/10;
  return {givens:[["حث الملف L","Inductance L",ND(Lm,1)+" mH"],["سعة المكثّف C","Capacitance C",ND(Cn)+" nF"],["مقاومة الدايرة","Circuit resistance",["صغيرة جدًا — مهملة","Very small — negligible"]]],
   trueVal:tv,
   why(g){const core=T(`تردد الرنين f₀ = 1/(2π√(LC)) — بحاصل LC = ${NV(Lm*Cn)}×10⁻¹² (بوحدات هنري×فاراد) بيطلع f₀ = ${NV(tv,1)} كيلوهرتز — دي الحقيقة، وتقديرك ${NV(g,1)} كيلوهرتز.`,`The resonance frequency f₀ = 1/(2π√(LC)) — with the product LC = ${NV(Lm*Cn)}×10⁻¹² (in henry×farad) this gives f₀ = ${NV(tv,1)} kHz — that is the truth, and your prediction was ${NV(g,1)} kHz.`);
    const dir=g>tv*1.3?T("تقديرك أكبر: f₀ بيتناسب عكسيًا مع جذر حاصل LC — حاصل أكبر يعني رنين أبطأ، ومضاعفة التردد محتاجة تقسيم LC على أربعة مش على اتنين.","Your estimate was too large: f₀ is inversely proportional to the square root of the LC product — a larger product means a slower resonance, and doubling the frequency requires dividing LC by four, not by two."):g<tv*0.7?T("تقديرك أصغر: قيم L وC هنا صغيرة، فجذر حاصلها صغير جدًا والرنين سريع — الدوائر الراديوية بتشتغل بعشرات الكيلوهرتز بسهولة.","Your estimate was too small: the L and C values here are small, so the square root of their product is tiny and the resonance is fast — radio circuits easily work at tens of kilohertz."):T("تقديرك قريب — فهمك لجذر LC مظبوط.","Your estimate was close — your feel for the square root of LC is sound.");
    return core+" "+dir;}}},
/* 34 — e/m tube: r = v/((e/m)·B), v = √((e/m)·2V)... v = √(2·(e/m)·V) */
34(){const V=pk([100,150,200,250,300,400]);const B=pk([0.6,0.8,1.0,1.2,1.5]);const v=Math.sqrt(2*1.759e11*V);const rCm=v/(1.759e11*B*1e-3)*100;const tv=Math.round(rCm*10)/10;
  return {givens:[["جهد تعجيل الإلكترونات V","Electron accelerating voltage V",ND(V)+" V"],["المجال المغناطيسي B","Magnetic field B",ND(B,1)+" mT"],["نسبة الشحنة للكتلة e/m","Charge-to-mass ratio e/m","1.76×10¹¹ C/kg"]],
   trueVal:tv,
   why(g){const core=T(`سرعة الإلكترونات من جهد التعجيل v = √(2(e/m)V) = ${NV(v/1e6)}×10⁶ م/ث، ونصف قطر المسار r = v/((e/m)·B) = ${NV(tv,1)} سم — دي الحقيقة، وتقديرك ${NV(g,1)} سم.`,`The electrons' speed from the accelerating voltage v = √(2(e/m)V) = ${NV(v/1e6)}×10⁶ m/s, and the path radius r = v/((e/m)·B) = ${NV(tv,1)} cm — that is the truth, and your prediction was ${NV(g,1)} cm.`);
    const dir=g>tv*1.3?T("تقديرك أكبر: المجال المغناطيسي هنا قوي بما يكفي يثني الشعاع بحدّة — نصف القطر بيتناسب عكسيًا مع B، فمجال أقوى يعني مسارًا أضيق.","Your estimate was too large: the magnetic field here is strong enough to bend the beam sharply — the radius is inversely proportional to B, so a stronger field means a tighter path."):g<tv*0.7?T("تقديرك أصغر: جهد التعجيل عالٍ فالإلكترونات سريعة جدًا، والجسيم الأسرع أصعب ثنيه — نصف القطر بيكبر مع جذر الجهد.","Your estimate was too small: the accelerating voltage is high, so the electrons are very fast, and a faster particle is harder to bend — the radius grows with the square root of the voltage."):T("تقديرك قريب — وازنت السرعة وقوة المجال موازنة صحيحة.","Your estimate was close — you balanced speed and field strength correctly.");
    return core+" "+dir;}}},
/* 36 — Rutherford: f = n·t·π·(Z₁Z₂ke²/4E)²  (fraction scattered beyond 90°) */
36(){const E=pk([4,5]);const t=pk([3,4,5]);const sigma=Math.PI*Math.pow(158*1.44e-9/(4*E*1e6),2);const frac=5.9e28*(t*1e-6)*sigma;const tv=Math.round(frac*100*10000)/10000;const oneIn=Math.round(1/frac);
  return {givens:[["طاقة جسيمات ألفا","Alpha-particle energy",ND(E)+" MeV"],["سُمك رقاقة الذهب","Gold foil thickness",ND(t)+" µm"],["العدد الذري للذهب Z","Gold's atomic number Z","79"],["كثافة ذرات الذهب","Gold atom number density","5.9×10²⁸ atoms/m³"],["ثابت كولوم ke²","Coulomb constant ke²","1.44 eV·nm"]],
   trueVal:tv,
   why(g){const core=T(`بصيغة رذرفورد للتشتت فوق 90°: النسبة = n·t·π(Z₁Z₂ke²/4E)² ≈ ${NV(tv,4)}٪ — يعني حوالي 1 من كل ${oneIn} جسيم بس. دي الحقيقة، وتقديرك ${NV(g,4)}٪.`,`By Rutherford's formula for scattering beyond 90°: the fraction = n·t·π(Z₁Z₂ke²/4E)² ≈ ${NV(tv,4)}% — that is, only about 1 in every ${oneIn} particles. That is the truth, and your prediction was ${NV(g,4)}%.`);
    const dir=g>tv*2?T("تقديرك أكبر بكتير: الذرة فراغ ساحق — النواة قطرها ~10⁻¹⁴ م جوه ذرة قطرها ~10⁻¹⁰ م، فاحتمال الاقتراب الكافي للارتداد الكبير ضئيل جدًا، وده بالظبط اللي صدم رذرفورد نفسه.","Your estimate was far too large: the atom is overwhelmingly empty — the nucleus is ~10⁻¹⁴ m across inside an atom ~10⁻¹⁰ m across, so the chance of a close enough approach for a large rebound is tiny; that is exactly what shocked Rutherford himself."):g<tv*0.5?T("تقديرك أصغر: الرقاقة فيها آلاف الطبقات الذرية، وكل طبقة بتضيف احتمالها الصغير — فالنسبة الكلية أعلى من احتمال الطبقة الواحدة.","Your estimate was too small: the foil holds thousands of atomic layers, and each layer adds its small probability — so the total fraction is higher than one layer's chance."):T("تقديرك قريب — وده إنجاز: النسبة دي من أصعب المقادير تقديرًا في الفيزياء كلها.","Your estimate was close — a real achievement: this fraction is among the hardest quantities to estimate in all of physics.");
    return core+" "+dir;}}},
/* 39 — LDR: R = 10 kΩ × (lux/100)^(−0.8) */
39(){const lux=pk([20,50,100,200,400,800]);const R=10*Math.pow(lux/100,-0.8);const tv=Math.round(R*10)/10;
  return {task:T("مقاومة ضوئية LDR معرّضة لإضاءة شدتها في المعطيات، وخاصيتها معروفة — قدّر مقاومتها بالكيلو أوم.","A light-dependent resistor (LDR) exposed to the illumination in the givens, with its characteristic known — predict its resistance in kiloohms."),
   givens:[["شدة الإضاءة","Illumination",ND(lux)+" lux"],["مقاومتها عند 100 لوكس","Its resistance at 100 lux","10 kΩ"],["معامل جاما γ للمادة","The material's gamma coefficient γ","0.8 — R ∝ (illumination)^(−γ)"]],
   trueVal:tv,
   why(g){const core=T(`بخاصية الـLDR: R = 10 × (${lux}/100)^(−0.8) = ${NV(tv,1)} كيلو أوم — دي الحقيقة، وتقديرك ${NV(g,1)} كيلو أوم.`,`By the LDR's characteristic: R = 10 × (${lux}/100)^(−0.8) = ${NV(tv,1)} kΩ — that is the truth, and your prediction was ${NV(g,1)} kΩ.`);
    const dir=g>tv*1.4?T("تقديرك أكبر: مقاومة الـLDR بتنهار بسرعة مع الضوء — العلاقة عكسية أُسية، فإضاءة أقوى شوية بتنزّل المقاومة كتير.","Your estimate was too large: an LDR's resistance collapses quickly with light — the relation is an inverse power law, so a little more light drops the resistance a lot."):g<tv*0.6?T("تقديرك أصغر: الإضاءة هنا مش قوية، والـLDR في الإضاءة الضعيفة والمتوسطة بيحتفظ بمقاومة عالية بعشرات الكيلو أوم — انهياره الكامل محتاج نورًا قويًا.","Your estimate was too small: the illumination here is not strong, and in weak-to-medium light an LDR keeps a high resistance of tens of kiloohms — its full collapse needs strong light."):T("تقديرك قريب — قرأت منحنى الـLDR الأسي قراءة صحيحة.","Your estimate was close — you read the LDR's exponential curve correctly.");
    return core+" "+dir;}}},
/* 49 — Earth field dip: tan δ = 2·tan λ (dipole model, magnetic latitude) */
49(){const C=pk([["القاهرة","Cairo",26.5],["الإسكندرية","Alexandria",28],["أسوان","Aswan",21.5],["الخرطوم","Khartoum",13],["لندن","London",52],["كيتو (عند خط الاستواء)","Quito (at the Equator)",3]]);
  const tv=Math.round(Math.atan(2*Math.tan(C[2]*Math.PI/180))*180/Math.PI*10)/10;
  return {task:T("إبرة مغناطيسية حرة الحركة رأسيًا في المدينة اللي في المعطيات — قدّر زاوية ميلها عن الأفقي بالدرجات.","A magnetic needle free to move vertically, in the city given in the data — predict its dip angle from the horizontal, in degrees."),
   givens:[["المدينة","City",[C[0],C[1]]],["خط العرض المغناطيسي λ","Magnetic latitude λ",ND(C[2],1)+"°"],["نموذج المجال الأرضي","Earth-field model",["ثنائي قطب: tan(زاوية الميل) = 2·tan(λ)","Dipole: tan(dip angle) = 2·tan(λ)"]]],
   trueVal:tv,
   why(g){const core=T(`بنموذج ثنائي القطب: tan(زاوية الميل) = 2·tan(${NV(C[2],1)}°) = ${NV(2*Math.tan(C[2]*Math.PI/180))}، فزاوية الميل = ${NV(tv,1)}° — دي الحقيقة، وتقديرك ${NV(g,1)}°.`,`By the dipole model: tan(dip angle) = 2·tan(${NV(C[2],1)}°) = ${NV(2*Math.tan(C[2]*Math.PI/180))}, so the dip angle = ${NV(tv,1)}° — that is the truth, and your prediction was ${NV(g,1)}°.`);
    const dir=g>tv+8?T("تقديرك أكبر: زاوية الميل أقل من ضعف خط العرض — العلاقة بأركتان ضعف التانجنت، فبتكبر ببطء عند خطوط العرض المتوسطة.","Your estimate was too large: the dip angle is less than twice the latitude — the relation is the arctangent of twice the tangent, so it grows slowly at middle latitudes."):g<tv-8?T("تقديرك أصغر: عامل الـ2 في النموذج بيخلي الميل أكبر من خط العرض نفسه دايمًا (إلا عند الاستواء والقطب) — الإبرة بتميل لتحت بوضوح عند خطوط العرض المتوسطة الشمالية.","Your estimate was too small: the factor of 2 in the model makes the dip always larger than the latitude itself (except at the equator and the pole) — the needle dips clearly downward at northern middle latitudes."):T("تقديرك قريب — ربطت الميل بخط العرض ربطًا صحيحًا.","Your estimate was close — you linked dip to latitude correctly.");
    return core+" "+dir;}}},
/* 50 — galvanometer: deflection % = I / I_full-scale × 100 (linear) */
50(){const I=pk([8,12,18,24,30,36,44]);const tv=I/50*100;
  return {task:T("تيار صغير دخل جلفانومترًا حساسًا — قدّر انحراف مؤشره كنسبة من التدريج الكامل.","A small current entered a sensitive galvanometer — predict its pointer deflection as a percentage of full scale."),
   givens:[["التيار الداخل","The entering current",ND(I)+" µA"],["تيار الانحراف الكامل","Full-scale deflection current","50 µA"],["علاقة الانحراف بالتيار","Deflection vs current",["تناسب خطي مباشر","Direct linear proportionality"]]],
   trueVal:tv,
   why(g){const core=T(`الانحراف بيتناسب خطيًا مع التيار: النسبة = ${I} ÷ 50 × 100 = ${tv}٪ من التدريج — دي الحقيقة، وتقديرك ${NV(g)}٪.`,`The deflection is linearly proportional to the current: the percentage = ${I} ÷ 50 × 100 = ${tv}% of the scale — that is the truth, and your prediction was ${NV(g)}%.`);
    const dir=g>tv+10?T("تقديرك أكبر: المؤشر بيقف عند كسر التيار من الانحراف الكامل بالظبط — "+I+" من 50 ميكرو أمبير هي "+tv+"٪ لا أكتر.","Your estimate was too large: the pointer stands at exactly the current's fraction of full scale — "+I+" out of 50 microamperes is "+tv+"%, no more."):g<tv-10?T("تقديرك أصغر: الجلفانومتر خطي تمامًا، فالتيار اللي قيمته "+tv+"٪ من الانحراف الكامل لازم يحرّك المؤشر لنفس النسبة من التدريج.","Your estimate was too small: the galvanometer is perfectly linear, so a current worth "+tv+"% of full scale must move the pointer to the same percentage of the scale."):T("تقديرك قريب — التناسب الخطي هنا مباشر وطبّقته صح.","Your estimate was close — the proportionality here is direct, and you applied it correctly.");
    return core+" "+dir;}}},
/* 55 — Compton shift: Δλ = λ_c(1 − cosθ), λ_c = 2.426 pm */
55(){const th=pk([30,60,90,120,150,180]);const tv=Math.round(2.426*(1-Math.cos(th*Math.PI/180))*100)/100;
  return {task:T("فوتون أشعة سينية اصطدم بإلكترون شبه حر واتشتت بالزاوية اللي في المعطيات — قدّر الزيادة في طوله الموجي (انزياح كومبتون) بالبيكومتر.","An X-ray photon collided with a nearly free electron and scattered at the angle in the givens — predict the increase in its wavelength (the Compton shift) in picometres."),
   givens:[["زاوية التشتت θ","Scattering angle θ",ND(th)+"°"],["طول موجة كومبتون h/(mₑc)","The Compton wavelength h/(mₑc)","2.426 pm"],["الإلكترون","The electron",["شبه حر — ساكن تقريبًا قبل التصادم","Nearly free — almost at rest before the collision"]]],
   trueVal:tv,
   why(g){const core=T(`بانزياح كومبتون Δλ = 2.426 × (1 − cos ${th}°) = ${NV(tv)} بيكومتر — دي الحقيقة، وتقديرك ${NV(g)} بيكومتر. ولاحظ: الانزياح لا يعتمد على المادة ولا على الطول الموجي الأصلي، على الزاوية بس.`,`By the Compton shift Δλ = 2.426 × (1 − cos ${th}°) = ${NV(tv)} pm — that is the truth, and your prediction was ${NV(g)} pm. Note: the shift depends neither on the material nor on the original wavelength — on the angle only.`);
    const dir=g>tv*1.4?T("تقديرك أكبر: الانزياح كله من مرتبة طول موجة كومبتون (2.43 pm) — حتى الارتداد الكامل 180° لا يعطي إلا ضعفها، فهي مقدار ذري ضئيل دايمًا.","Your estimate was too large: the whole shift is of the order of the Compton wavelength (2.43 pm) — even full 180° backscattering gives only twice that, so it is always a tiny atomic-scale quantity."):g<tv*0.6?T("تقديرك أصغر: عند الزوايا الكبيرة الانزياح بيقرب من طول موجة كومبتون أو يفوقه — عند 90° يساويه بالظبط، وده مقدار ثابت مشهور مش قيمة مهملة.","Your estimate was too small: at large angles the shift approaches the Compton wavelength or exceeds it — at 90° it equals it exactly; it is a famous constant, not a negligible quantity."):T("تقديرك قريب — فهمك لمقياس كومبتون الذري مظبوط.","Your estimate was close — your feel for the atomic Compton scale is sound.");
    return core+" "+dir;}}},
/* 57 — STM: the bump height = the atom's diameter = 2r */
57(){const A=pk([["نحاس","Copper","Cu",1.28],["ذهب","Gold","Au",1.44],["سيليكون","Silicon","Si",1.11],["حديد","Iron","Fe",1.26],["ألومنيوم","Aluminium","Al",1.43],["نيكل","Nickel","Ni",1.24]]);
  const tv=Math.round(2*A[3]*100)/100;
  return {givens:[["الذرة على السطح","The atom on the surface",[A[0]+" ("+A[2]+")",A[1]+" ("+A[2]+")"]],["نصف قطرها الذري r","Its atomic radius r",NV(A[3])+" Å"],["السطح حوالين الذرة","The surface around the atom",["مستوٍ تمامًا","Perfectly flat"]]],
   trueVal:tv,
   why(g){const core=T(`البروز اللي بيرسمه خط المسح ارتفاعه = قطر الذرة نفسها = 2 × ${NV(A[3])} = ${NV(tv)} أنجستروم — دي الحقيقة، وتقديرك ${NV(g)} أنجستروم.`,`The bump the scan line draws has a height = the atom's own diameter = 2 × ${NV(A[3])} = ${NV(tv)} ångströms — that is the truth, and your prediction was ${NV(g)} ångströms.`);
    const dir=g>tv*1.4?T("تقديرك أكبر: الذرات كلها في مدى 1–3 أنجستروم قطرًا — مفيش ذرة مفردة بتعمل بروز 4 أو 5 أنجستروم على سطح مستوٍ.","Your estimate was too large: all atoms are within 1–3 ångströms in diameter — no single atom makes a 4–5 ångström bump on a flat surface."):g<tv*0.6?T("تقديرك أصغر: اللي اتقاس هو القطر الكامل للذرة مش نصف قطرها — الإبرة بتطلع فوق الذرة كلها وبتنزل بعدها.","Your estimate was too small: what is measured is the atom's full diameter, not its radius — the tip rises over the whole atom and comes back down after it."):T("تقديرك قريب — مقياس الذرة الواحدة بقى عندك.","Your estimate was close — the scale of a single atom is now in your grasp.");
    return core+" "+dir;}}},
/* 59 — accelerator ring: r = C/(2π) from the ring's circumference */
59(){const R=pk([["مصادم الهدرونات الكبير LHC — سيرن","The Large Hadron Collider (LHC) — CERN",26.7],["المسرّع الفائق SPS — سيرن","The Super Proton Synchrotron (SPS) — CERN",6.9],["تيفاترون — فيرميلاب","The Tevatron — Fermilab",6.28],["RHIC — بروكهيفن","RHIC — Brookhaven",3.83]]);
  const tv=Math.round(R[2]*1000/(2*Math.PI));
  return {task:T("مسرّع جسيمات حلقي محيط حلقته في المعطيات — قدّر نصف قطر الحلقة بالمتر.","A ring particle accelerator whose circumference is in the givens — predict the radius of its ring, in metres."),
   givens:[["المسرّع","The accelerator",[R[0],R[1]]],["محيط الحلقة C","Ring circumference C",ND(R[2],2)+" km"]],
   trueVal:tv,
   why(g){const core=T(`نصف القطر r = C ÷ 2π = ${NV(R[2]*1000)} ÷ 6.28 ≈ ${tv} متر — دي الحقيقة، وتقديرك ${NV(g)} متر.`,`The radius r = C ÷ 2π = ${NV(R[2]*1000)} ÷ 6.28 ≈ ${tv} metres — that is the truth, and your prediction was ${NV(g)} metres.`);
    const dir=g>tv*1.3?T("تقديرك أكبر: نصف القطر أصغر من المحيط بـ2π مرة (حوالي 6.3) — لو قدّرت برقم قريب من المحيط نفسه فأنت نسيت القسمة على 2π.","Your estimate was too large: the radius is smaller than the circumference by a factor of 2π (about 6.3) — if you estimated a number close to the circumference itself, you forgot the division by 2π."):g<tv*0.7?T("تقديرك أصغر: الحلقات العملاقة دي محيطها بالكيلومترات، فنصف قطرها بآلاف الأمتار — اقسم المحيط بالمتر على 6.28 بس.","Your estimate was too small: these giant rings have circumferences in kilometres, so their radii are in thousands of metres — just divide the circumference in metres by 6.28."):T("تقديرك قريب — علاقتك بين المحيط ونصف القطر سليمة.","Your estimate was close — your grip on circumference versus radius is sound.");
    return core+" "+dir;}}}
};
/* ---- MARKER engine: 3 rounds, fresh randomized parameters each round ---- */
function startMarker(exp){
  const MODEL=((typeof MARKER_MODELS!=="undefined")?MARKER_MODELS[exp.n]:null)||((typeof CONV_LAB_MODELS!=="undefined")?CONV_LAB_MODELS[exp.n]:null)||null;
  const bias={16:rnd(.55,.72),36:rnd(.06,.3),50:rnd(.5,.7),6:rnd(.25,.9),24:rnd(.45,.7),57:rnd(.2,.6),18:rnd(.55,.78),49:rnd(.42,.54),55:rnd(.44,.53),59:rnd(.8,.9)};
  /* The anchor is re-drawn on EVERY start (bias band ± fresh jitter), so even
     round 1 of a retry has genuinely new data — not just rounds 2–3. */
  const baseTrue=clamp((bias[exp.n]!==undefined?bias[exp.n]:(exp.b!==undefined?exp.b:rnd(.3,.7)))+rnd(-.08,.08),.06,.94);
  /* the daily "decisive rounds" modifier cuts the run to 2 rounds — each
     one then weighs half the final average instead of a third */
  const ROUNDS=(ACTIVE_DAILY&&ACTIVE_DAILY.mod==="decisive")?2:3;let round=0;const scores=[],log=[];let comboStreak=0;
  function playRound(){
    round++;
    /* With a physical model, EVERY round draws fresh givens and the truth is
       computed from them by the law — the panel, the scene and the truth agree. */
    const M=MODEL?MODEL():null;
    const truePct=M?clamp((M.trueVal-exp.min)/(exp.max-exp.min),.02,.98):clamp(baseTrue+(round===1?0:rnd(-.17,.17)),.06,.94);
    const trueVal=M?M.trueVal:exp.min+truePct*(exp.max-exp.min);
    let guessPct=null,running=false; // NO preset mark: the round starts with nothing placed
    $("#expStage").innerHTML=`
    <div class="row between"><span class="chip">${LANG==="en"?("Round "+AR(round)+" of "+AR(ROUNDS)):("الجولة "+AR(round)+" من "+AR(ROUNDS))}</span>${scores.length?`<span class="small">${T("متوسطك:","Your average:")} <b>${AR(Math.round(scores.reduce((a,b)=>a+b,0)/scores.length))} / 100</b></span>`:`<span class="small">${LANG==="en"?(ROUNDS+" rounds — each with different data"):(AR(ROUNDS)+" جولات — كل جولة بمعطيات مختلفة")}</span>`}</div>
    <p class="small" style="margin-top:8px">${M&&M.task?M.task:((LANG==="en"&&CUE_EN[exp.n])||exp.cue)}</p>
    ${M?givensPanel(M.givens):""}
    ${((!M&&typeof CONV_MARKER!=="undefined"&&CONV_MARKER[exp.n])||exp.n===27)?'<canvas class="sim" id="dgCv" width="640" height="210"></canvas>':""}
    <canvas class="sim" id="cv" width="640" height="250"></canvas>
    <label class="lbl" for="rg">${T("اسحب على الرسم أو هنا لوضع علامة تقديرك:","Drag on the scene or here to place your estimate mark:")} <b id="gv"></b></label>
    <input type="range" id="rg" class="unplaced" min="0" max="1000" value="0">
    <button class="btn primary block" id="cf" disabled>${T("أكّد الإجابة وشغّل المحاكاة","Confirm answer and run the simulation")}</button>
    <div class="feedback" id="roundFb"></div>${feedbackBox()}`;
    const _dg=document.getElementById("dgCv");if(_dg){try{drawChoiceDiagram(_dg.getContext("2d"),exp.n);}catch(e){}}
    const [cv,ctx]=[ $("#cv"), $("#cv").getContext("2d") ];
    const draw=(anim,rev)=>drawScene(exp,ctx,640,250,anim,guessPct,truePct,rev);
    const drawT=rafCall(()=>draw(0,false)); // drag/slider redraws coalesce to one per frame
    const upd=()=>{$("#gv").textContent=guessPct==null?T("لسه مفيش علامة","No marker yet"):fmtVal(exp.min+guessPct*(exp.max-exp.min),exp.unit);if(guessPct!=null){$("#rg").classList.remove("unplaced");$("#cf").disabled=false;}drawT();};
    $("#rg").addEventListener("input",e=>{guessPct=e.target.value/1000;upd();});
    // RELATIVE drag on the scene: a press places the mark at ZERO (or keeps the current
    // value) — it never jumps to the pressed position. Only the drag DISTANCE changes the
    // value: drag right to grow it, left to shrink it, with fine control.
    let dragA=null;
    cv.addEventListener("pointerdown",e=>{if(running)return;dragA={x:e.clientX,v:guessPct==null?0:guessPct,pid:e.pointerId};if(guessPct==null){guessPct=0;$("#rg").value=0;upd();}});
    cv.addEventListener("pointermove",e=>{if(running||!dragA||(dragA.pid!=null&&e.pointerId!==dragA.pid))return;const r=cv.getBoundingClientRect();const dx=(e.clientX-dragA.x)/r.width*640;guessPct=clamp(dragA.v+dx/(640-76),0,1);$("#rg").value=Math.round(guessPct*1000);upd();});
    /* The release point is run through the same computation at
       pointerup (Round 5 drag audit): the drag is relative by
       design, but the final segment of the guess was swallowed. */
    cv.addEventListener("pointerup",e=>{if(!dragA||(dragA.pid!=null&&e.pointerId!==dragA.pid))return;if(!running){const r=cv.getBoundingClientRect();const dx=(e.clientX-dragA.x)/r.width*640;guessPct=clamp(dragA.v+dx/(640-76),0,1);$("#rg").value=Math.round(guessPct*1000);upd();}dragA=null;});cv.addEventListener("pointercancel",()=>{dragA=null;});
    draw(0,false);upd();
    $("#cf").onclick=()=>{
      if(running)return;running=true;setPhase("run");$("#cf").disabled=true;$("#rg").disabled=true;
      const t0=performance.now();
      const step=t=>{const a=clamp((t-t0)/runMs(1500),0,1);draw(a,true);if(a<1)window.__raf=requestAnimationFrame(step);
        else{const guessVal=qVal(exp.min+guessPct*(exp.max-exp.min),exp.unit);
          let sc=scoreFromErr(Math.abs(guessVal-trueVal)/(exp.max-exp.min));
          /* daily "combo" modifier: a close guess (80+) that follows
             another close guess multiplies this round's points */
          let comboNote="";
          if(ACTIVE_DAILY&&ACTIVE_DAILY.mod==="combo"){
            if(sc>=80){comboStreak++;if(comboStreak>1){const mult=1+0.25*(comboStreak-1);sc=Math.min(100,Math.round(sc*mult));comboNote=`<div style="margin-top:4px"><b>${T("كومبو القرب ×","Closeness combo ×")}${mult}</b> — ${T("تقديرات قريبة متتالية ضاعفت نقاط الجولة دي.","consecutive close guesses multiplied this round's points.")}</div>`;}}
            else comboStreak=0;
          }
          scores.push(sc);
          const whyTxt=M?M.why(guessVal):((typeof CONV_WHY!=="undefined"&&CONV_WHY[exp.n])?CONV_WHY[exp.n](guessVal,trueVal):"");
          const whyP=whyTxt?`<p style="margin-top:6px"><b>${LANG==="en"?"Why?":"ليه؟"}</b> ${whyTxt}</p>`:"";
          log.push("• "+(LANG==="en"?("Round "+AR(round)+": your prediction "+fmtVal(guessVal,exp.unit)+" — the truth "+fmtVal(trueVal,exp.unit)+" ("+AR(sc)+"/100)"):("الجولة "+AR(round)+": تقديرك "+fmtVal(guessVal,exp.unit)+" — الحقيقة "+fmtVal(trueVal,exp.unit)+" ("+AR(sc)+"/100)"))+(whyTxt?("<br>↳ "+(LANG==="en"?"Why? ":"ليه؟ ")+whyTxt):""));
          if(round<ROUNDS){
            const fb=$("#roundFb");fb.className="feedback show "+(sc>=60?"good":"bad");
            fb.innerHTML=LANG==="en"
            ?`<b>Round result: ${AR(sc)} / 100</b> — your prediction ${fmtVal(guessVal,exp.unit)} and the truth <b>${fmtVal(trueVal,exp.unit)}</b>. The next round has different data — sharpen your eye and continue.${whyP}${comboNote}
            <button class="btn primary block" id="nxBtn" style="margin-top:10px">Round ${AR(round+1)} of ${AR(ROUNDS)}</button>`
            :`<b>نتيجة الجولة: ${AR(sc)} / 100</b> — تقديرك ${fmtVal(guessVal,exp.unit)} والحقيقة <b>${fmtVal(trueVal,exp.unit)}</b>. الجولة الجاية بمعطيات مختلفة — ظبّط عينك وكمّل.${whyP}${comboNote}
            <button class="btn primary block" id="nxBtn" style="margin-top:10px">الجولة ${AR(round+1)} من ${AR(ROUNDS)}</button>`;
            $("#nxBtn").onclick=playRound;
            fb.scrollIntoView({behavior:"smooth",block:"center"});
          }else{
            const avg=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length);
            completeExp(exp,avg,T("<b>تفصيل جولاتك:</b><br>","<b>Details of your rounds:</b><br>")+log.join("<br>")+"<br>"+(LANG==="en"?("Your average <b>"+AR(avg)+" / 100</b>. Note: every round had different data, so what improves here is your feel for the quantity itself, not memorising one number."):("متوسطك <b>"+AR(avg)+" / 100</b>. خد بالك: كل جولة كانت بمعطيات مختلفة، فاللي بيتحسّن هنا هو إحساسك بالمقدار نفسه مش حفظ رقم واحد.")));
          }}};
      window.__raf=requestAnimationFrame(step);
    };
  }
  playRound();
}

/* ---- CHOICE engine: 3 graded rounds per experiment ----
   Round 1 is the experiment's headline question; rounds 2-3 are deeper follow-ups
   on the same concept (bank below). Options are shuffled every round. */
const CHOICE_EXTRA={
3:[{q:"نفس الكتلة من المية والزيت اتسخّنوا بنفس الطاقة. الحرارة النوعية للزيت حوالي نص المية. زيادة حرارة الزيت هتبقى قد زيادة حرارة المية كام مرة؟",opts:["نفس الزيادة","ضعف الزيادة","ربع الزيادة"],ans:1,ex:"من Q = mcΔT: الطاقة والكتلة ثابتين، فكل ما c تقلّ ΔT تكبر. c بقت النص، فالزيادة بقت الضعف."},
{q:"ليه جو المدن الساحلية ألطف من الصحرا بالليل رغم إن الشمس واحدة على الاتنين؟",opts:["المية حرارتها النوعية كبيرة فبتبرد ببطء وبتدفّي الجو","الرمل بيعكس حرارة الشمس فمش بيخزنها","الهوا الساحلي أخف فبيتحرك أسرع"],ans:0,ex:"المية بتخزّن حرارة النهار بكفاءة عالية (حرارة نوعية ضخمة) وبتطلقها ببطء بالليل فبتثبّت حرارة الجو. الرمل حرارته النوعية صغيرة فبيسخن بسرعة وبيبرد بسرعة."}],
7:[{q:"حشرة المية ماشية على سطح بركة من غير ما تغرق ولا تبلّ رجلها. السبب المباشر؟",opts:["التوتر السطحي بيشد السطح زي غشاء مرن شايلها","المية كثافتها قليلة عند السطح","الحشرة أخف من الهوا"],ans:0,ex:"جزيئات السطح بتشد بعضها بقوة فالسطح بيتصرف زي غشاء مشدود — وزن الحشرة الخفيف بيوزّع على الغشاء ده من غير ما يقطعه."},
{q:"رشّينا فلفل مطحون على سطح مية ساكنة، وبعدين لمسنا النص بنقطة صابون — الفلفل هرب للأطراف فورًا. ليه؟",opts:["الصابون قلّل التوتر السطحي في النص، فالسطح الأقوى عند الأطراف شدّ الفلفل لبره","الصابون سخّن المية فاتمددت","الفلفل ذاب في الصابون"],ans:0,ex:"التوتر السطحي بيقلّ مكان الصابون، فبيحصل فرق شدّ على السطح: المناطق الأقوى بتشد السطح (ومعه الفلفل) ناحيتها."}],
10:[{q:"فقاعة هوا تحت المية على عمق ضغطه ٢ جو، طلعت للسطح (١ جو) وحرارتها ثابتة. حجمها عند السطح هيبقى؟",opts:["النص","الضعف","أربعة أضعاف"],ans:1,ex:"قانون بويل: الضغط بقى النص، فالحجم يتضاعف عشان حاصل الضرب يفضل ثابت — عشان كده فقاعات الغواصين بتكبر وهي طالعة."},
{q:"ضغطنا غازًا لربع حجمه بسرعة، وبعدين سيبناه وهو مضغوط لحد ما رجع لحرارته الأصلية. ضغطه النهائي بقى؟",opts:["٤ أضعاف الأصلي","ضعف الأصلي","نفس الأصلي"],ans:0,ex:"بعد ما الحرارة رجعت لأصلها، بويل بيحكم: الحجم ربع، فالضغط لازم يبقى ٤ أضعاف عشان PV يفضل ثابت."}],
13:[{q:"ضاعفنا التيار اللي ماشي في السلك وسيبنا البوصلة مكانها. انحراف الإبرة هيحصل له إيه؟",opts:["هيزيد","هيقلّ","هيفضل ثابت"],ans:0,ex:"المجال المغناطيسي حوالين السلك بيتناسب طرديًا مع التيار — تيار أكبر = مجال أقوى = انحراف أكبر للإبرة."},
{q:"عكسنا اتجاه التيار في السلك من غير ما نحرّك أي حاجة. الإبرة هتنحرف؟",opts:["لنفس الجهة وبنفس المقدار","للجهة العكسية","مش هتنحرف خالص"],ans:1,ex:"اتجاه المجال حوالين السلك بيتبع قاعدة اليد اليمنى — عكس التيار بيعكس المجال، فالإبرة تلف للجهة التانية."}],
14:[{q:"شيلنا القلب الحديدي من قلب الملف وسيبنا اللفات والتيار زي ما هما. قوة المغناطيس الكهربائي؟",opts:["هتزيد","هتقلّ جامد","هتفضل زي ما هي"],ans:1,ex:"القلب الحديدي بيضخّم المجال مئات المرات لأنه بيوجّه خطوط الفيض وبيتمغنط هو نفسه. من غيره المغناطيس بيضعف جدًا."},
{q:"عايزين مغناطيسًا كهربائيًا أقوى من غير ما نزود التيار (عشان السلك ما يسخنش). أنهي اختيار ينفع؟",opts:["نزود عدد لفات الملف","نطوّل السلك بره الملف","نصغّر قطر القلب الحديدي"],ans:0,ex:"قوة المغناطيس بتتناسب مع (عدد اللفات × التيار). التيار ثابت، فالحل هو لفات أكتر حوالين القلب."}],
15:[{q:"المغناطيس ساكن جوه الملف بقاله دقيقة كاملة. الجلفانومتر بيقرأ كام؟",opts:["قراءة ثابتة كبيرة","صفر","قراءة بتتذبذب"],ans:1,ex:"الحث محتاج تغيّر في الفيض. مغناطيس ساكن = فيض ثابت = مفيش قوة دافعة مستحثة مهما كان المغناطيس قوي."},
{q:"كنا بنسحب المغناطيس بره الملف فانحرف المؤشر يمين، وبعدين فجأة دفعناه لجوه بسرعة. المؤشر هيعمل إيه؟",opts:["هيعكس اتجاه انحرافه","هيكبر ويثبت يمين","هيرجع صفر ويثبت"],ans:0,ex:"اتجاه التيار المستحث بيتبع اتجاه تغيّر الفيض (قانون لنز): السحب بيقلل الفيض والدفع بيزيده، فالتيار بيعكس اتجاهه والمؤشر بيعكس انحرافه."}],
17:[{q:"عقدة دخلها تياران ٢ أ و٣ أ، وخرج منها فرع خد ٤ أ. الفرع الخارج التاني خد كام؟",opts:["١ أمبير","٥ أمبير","٩ أمبير"],ans:0,ex:"الداخل كله ٥ أ لازم يساوي الخارج كله: ٤ + المجهول = ٥، فالمجهول ١ أمبير."},
{q:"مشينا حوالين حلقة مقفولة في دايرة وجمعنا كل فروق الجهد (بطاريات ومقاومات بإشاراتها). الناتج لازم يساوي؟",opts:["جهد أكبر بطارية","صفر","مجموع التيارات"],ans:1,ex:"قانون كيرشوف للحلقة: الطاقة اللي بيكسبها الشحنة من البطاريات بتفقدها كلها على المقاومات، فالمجموع الجبري حوالين أي حلقة مقفولة = صفر."}],
19:[{q:"لمبة ٦٠ واط وتلفزيون ١٥٠ واط اشتغلوا نفس عدد الساعات بالظبط. التلفزيون استهلك طاقة قد اللمبة كام مرة؟",opts:["٢٫٥ مرة","نفس الطاقة","٠٫٤ مرة"],ans:0,ex:"الطاقة = القدرة × الزمن. الزمن واحد، فالنسبة هي نسبة القدرات: ١٥٠ ÷ ٦٠ = ٢٫٥ مرة."},
{q:"جهاز قدرته ١ كيلوواط اشتغل ٣ ساعات متواصلة. استهلك كام «وحدة» كهربا (كيلوواط·ساعة)؟",opts:["١ وحدة","٣ وحدات","٣٠ وحدة"],ans:1,ex:"الوحدات = الكيلوواط × الساعات = ١ × ٣ = ٣ وحدات — كده بتتحاسب فاتورة الكهربا بالظبط."}],
20:[{q:"عكسنا أقطاب المغناطيس الدائم اللي حوالين الملف بس، وسيبنا البطارية زي ما هي. دوران المحرك؟",opts:["هيعكس اتجاهه","هيكمل زي ما هو","هيقف"],ans:0,ex:"اتجاه القوة على الملف بيتبع اتجاه المجال واتجاه التيار معًا. عكس أي واحد فيهم لوحده بيعكس القوة والدوران."},
{q:"عكسنا البطارية والمغناطيس مع بعض في نفس اللحظة. الدوران هيبقى؟",opts:["هيعكس","هيكمل في نفس الاتجاه الأصلي","هيقف"],ans:1,ex:"عكس التيار بيعكس القوة، وعكس المجال بيعكسها تاني — العكسان بيلغوا بعض، فالمحرك بيكمل في نفس اتجاهه."}],
23:[{q:"الصندوق المنزلق وقف أخيرًا. طاقة حركته الأصلية راحت فين أساسًا؟",opts:["اتحولت لحرارة عند سطحي الاحتكاك","اختفت من الكون","اتخزنت جوه الصندوق"],ans:0,ex:"الاحتكاك بيحوّل الطاقة الميكانيكية لطاقة حرارية — عشان كده الأسطح المحتكة بتسخن، والطاقة محفوظة بس غيّرت صورتها."},
{q:"حطينا نفس الصندوق على عجلات صغيرة ناعمة (رولمان بلي) ودفعناه بنفس السرعة. مسافة التوقف هتبقى؟",opts:["أقصر","أطول بكتير","نفس المسافة"],ans:1,ex:"العجلات بتحوّل الاحتكاك الانزلاقي الكبير لاحتكاك دحرجة ضعيف جدًا، فالصندوق بيكمل مسافة أطول بكتير قبل ما يقف."}],
26:[{q:"عند تردد واطي جدًا (قريب من التيار المستمر الثابت)، المكثف في دايرة AC بيتصرف تقريبًا زي؟",opts:["سلك عادي","دايرة مفتوحة (مفتاح مقفول)","مقاومة ثابتة صغيرة"],ans:1,ex:"الممانعة السعوية XC = 1/(2πfC) بتطير لقيم ضخمة عند الترددات الواطية، فالمكثف بيحجب التيار تقريبًا — وبيحجب الـDC تمامًا."},
{q:"الملف الحثي عند تردد عالٍ جدًا، ممانعته بتبقى؟",opts:["كبيرة جدًا","صفر","ثابتة لا تتغير"],ans:0,ex:"الممانعة الحثية XL = 2πfL بتكبر خطيًا مع التردد — عشان كده الملفات بتستخدم كخانق (Choke) لحجب الترددات العالية."}],
28:[{q:"محول خافض (الثانوي لفاته أقل) وكفاءته عالية. تيار الثانوي مقارنة بتيار الابتدائي؟",opts:["أكبر","أصغر","مساوي"],ans:0,ex:"القدرة شبه ثابتة عبر المحول (جهد × تيار). الجهد نزل، فالتيار لازم يعلى بنفس النسبة تقريبًا — عشان كده أسلاك الثانوي في المحولات الخافضة بتكون أسمك."},
{q:"وصلنا محولًا عاديًا ببطارية DC ثابتة وسيبناه. جهد الخرج بعد ما يستقر هيبقى؟",opts:["حسب نسبة اللفات عادي","صفر تقريبًا","عالي جدًا"],ans:1,ex:"المحول بيشتغل بتغيّر الفيض بس. تيار DC ثابت = فيض ثابت = مفيش حث في الثانوي (غير لحظة التوصيل والفصل بس) — وعشان كده شبكات الكهربا AC مش DC."}],
29:[{q:"دايود موصّل بالعكس (انحياز عكسي) بجهد صغير أقل من جهد الانهيار. التيار العكسي بيبقى؟",opts:["كبير زي الأمامي","ضئيل جدًا (تيار تسريب)","صفر مطلقًا فيزيائيًا"],ans:1,ex:"في الانحياز العكسي حاملات الأغلبية بتتبعد عن الوصلة، وبيفضل تيار تسريب متناهي الصغر من حاملات الأقلية — عمليًا الدايرة مفتوحة."},
{q:"وصلنا دايودًا ولمبة على التوالي بمصدر AC. اللمبة هتشتغل إزاي؟",opts:["بنص موجات التيار بس (تقويم نص موجي)","بكامل الموجات عادي","مش هتشتغل خالص"],ans:0,ex:"الدايود بيعدّي التيار في اتجاه واحد بس، فبيقطع نص الموجة السالب ويعدّي النص الموجب — اللمبة بتنبض بنص الطاقة وده أساس التقويم."}],
35:[{q:"كملنا رفع الجهد بعد أول هبوط في التيار (٤٫٩ فولت)، فالتيار رجع يزيد وبعدين هبط تاني. الهبوط التاني بيحصل عند حوالي؟",opts:["٧٫٤ فولت","٩٫٨ فولت","١٤٫٧ فولت"],ans:1,ex:"الهبوطات بتيجي عند مضاعفات ٤٫٩ فولت: ٤٫٩، ٩٫٨، ١٤٫٧ — لأن الإلكترون بيقدر يثير ذرتين على التوالي لما طاقته تتضاعف."},
{q:"انتظام الهبوطات دي على مسافات جهد متساوية بيثبت إيه عن ذرات الزئبق؟",opts:["إنها بتمتص الطاقة بكميات محددة بس (مستويات طاقة مكماة)","إنها بتفقد طاقتها بأي مقدار عشوائي","إنها بتشع ضوءًا مرئيًا"],ans:1,ex:"لو الذرة تقدر تمتص أي طاقة، التيار كان هيهبط تدريجيًا من غير نمط. الهبوطات الحادة المنتظمة دليل أن الامتصاص بيحصل بحزم طاقة ثابتة بس."}],
37:[{q:"إلكترون نزل من المستوى التاني للأول في الهيدروجين (سلسلة ليمان). الفوتون المنبعث بيقع في منطقة؟",opts:["فوق البنفسجية","الأحمر المرئي","تحت الحمراء"],ans:0,ex:"النزول للمستوى الأول فرق طاقته كبير (١٠٫٢ eV)، فالفوتون طاقته عالية وطوله الموجي قصير — فوق بنفسجي، مش مرئي."},
{q:"ليه كل عنصر كيميائي له طيف خطي مختلف عن غيره تمامًا؟",opts:["لأن مستويات طاقته مختلفة، فانتقالاته وفوتوناته مختلفة","لأن ذراته أثقل","لأن لون المادة نفسها مختلف"],ans:0,ex:"مستويات الطاقة بصمة خاصة بكل عنصر (بتتبع عدد البروتونات وترتيب الإلكترونات)، فخطوط الطيف بتبقى توقيعًا يمكن التعرف به على العنصر حتى في النجوم البعيدة."}],
38:[{q:"تيار القاعدة بقى صفر فجأة (فصلنا دايرة القاعدة). تيار المجمّع هيعمل إيه؟",opts:["هيفضل شغال زي ما هو","هيقف تقريبًا — الترانزستور اتقفل","هيتضاعف"],ans:1,ex:"تيار المجمع بيتناسب مع تيار القاعدة. قاعدة من غير تيار = مفيش حقن حاملات = الترانزستور في حالة قطع، وده استخدامه كمفتاح مقفول."},
{q:"زوّدنا تيار القاعدة تدريجيًا لحد ما تيار المجمّع وصل لسقفه ومبقاش يزيد مهما زوّدنا. المنطقة دي اسمها؟",opts:["التشبّع","القطع","الانهيار"],ans:0,ex:"في التشبع الوصلة التانية كمان بتنحاز أماميًا والتيار بيتحدد بالدايرة الخارجية مش بالترانزستور — وهي حالة «المفتاح المفتوح» في الدوائر الرقمية."}],
40:[{q:"حطينا مرشح استقطاب تاني متعامد تمامًا (٩٠°) ورا المرشح الأول. الضوء اللي هيعدي من الاتنين؟",opts:["نص الشدة","ربع الشدة","صفر تقريبًا"],ans:2,ex:"قانون مالوس عند ٩٠°: cos²(٩٠°) = صفر. المرشح التاني بيحجب كل اللي عدّاه الأول لأنه متعامد مع اتجاه استقطابه."},
{q:"ضوء طبيعي (غير مستقطب) عدى من مرشح استقطاب واحد مثالي. الشدة النافذة قد الأصلية كام؟",opts:["كلها","نصها","ربعها"],ans:1,ex:"الضوء الطبيعي موزّع على كل اتجاهات الاستقطاب بالتساوي، والمرشح بيعدّي مكوّنًا واحدًا بس — المتوسط بيطلع النص دايمًا مهما كانت زاوية المرشح."}],
43:[{q:"اندماج نواتين خفيفتين جدًا (زي نظائر الهيدروجين) بيطلّع طاقة ضخمة. السبب؟",opts:["الناتج طاقة ربطه لكل نيوكليون أعلى، والفرق بيطلع طاقة","الناتج دايمًا أثقل من الشمس","النيوترونات بتختفي"],ans:0,ex:"النواة الناتجة أشد ارتباطًا، فمجموع كتل أجزائها أكبر من كتلتها — فرق الكتلة بيتحول لطاقة حسب E = mc²."},
{q:"انشطار نواة يورانيوم واحدة بيحرّر حوالي ٢٠٠ MeV. الطاقة دي أصلها المباشر؟",opts:["فرق الكتلة بين اليورانيوم ونواتج الانشطار","احتكاك النيوترون المقذوف","حرارة إشعال خارجية"],ans:0,ex:"كتلة النواتج + النيوترونات أقل من كتلة اليورانيوم الأصلية، والفرق الصغير ده مضروبًا في c² بيدي الـ٢٠٠ MeV."}],
44:[{q:"واحد واقف بره غرفة فيها مصادر ألفا وبيتا وجاما من غير ما يدخل. أنهي إشعاع الأخطر عليه وهو بره؟",opts:["ألفا","بيتا","جاما"],ans:2,ex:"ألفا وبيتا بيقفوا في الجدران والهدوم والجلد، أما جاما فبتخترق وبتوصل للجسم كله — عشان كده التدريع من جاما بيحتاج رصاصًا أو خرسانة سميكة."},
{q:"الورقة العادية وقفت ألفا تمامًا. ده لأن جسيمات ألفا؟",opts:["كبيرة ومضاعفة الشحنة فبتأيّن المادة وتفقد طاقتها بسرعة","أسرع من الضوء","عديمة الكتلة"],ans:0,ex:"جسيم ألفا (نواة هيليوم) تقيل ومشحون بشحنتين، فبيتفاعل بقوة مع كل ذرة يعدي عليها وبيفرّغ طاقته في مسافة قصيرة جدًا."}],
47:[{q:"«أحادي اللون» في وصف شعاع الليزر معناها؟",opts:["تردد واحد تقريبًا (مدى ترددي ضيق جدًا)","لونه أحمر دايمًا","بيطلع من جهاز واحد بس"],ans:0,ex:"ضوء الليزر بيتركز في مدى ترددي ضيق جدًا حوالين تردد الانتقال الذري — عكس المصباح اللي طيفه ممتد على كل الألوان."},
{q:"الانبعاث المستحثّ بيخلي فوتونات الليزر مميزة بإيه؟",opts:["كلها في نفس الطور والاتجاه (تماسك عالٍ)","كل واحدة بلون مختلف","أبطأ من فوتونات المصباح"],ans:0,ex:"كل فوتون مستحثّ نسخة من الفوتون المحفّز: نفس التردد والطور والاتجاه — التماسك ده هو اللي بيخلي الشعاع مركّزًا وقابلًا للتداخل الدقيق."}],
48:[{q:"عشان الانعكاس الكلي يحصل جوه الليف، معامل انكسار القلب لازم يكون بالنسبة للغلاف؟",opts:["أكبر منه","أصغر منه","مساوي له بالظبط"],ans:0,ex:"الانعكاس الكلي بيحصل بس عند الانتقال من وسط أعلى انكسارًا لأقل انكسارًا وبزاوية فوق الحرجة — عشان كده القلب أعلى انكسارًا من الغلاف."},
{q:"شعاع جوه القلب ضرب السطح الفاصل بزاوية أصغر من الزاوية الحرجة. هيحصل إيه؟",opts:["هينكسر ويهرب بره الليف","هينعكس انعكاسًا كليًا","هيقف مكانه"],ans:0,ex:"تحت الزاوية الحرجة مفيش انعكاس كلي: جزء بينعكس وجزء بينكسر خارجًا، فالإشارة بتتسرب وبتضعف — الزاوية الحرجة حد فاصل حقيقي."}],
56:[{q:"سخّنا الموصل الفائق فوق حرارته الحرجة وهو شايل تيار مستمر بقاله ساعات. التيار هيعمل إيه؟",opts:["هيكمل للأبد من غير مقاومة","هيختفي بسرعة لأن المقاومة رجعت","هيتضاعف"],ans:1,ex:"فوق الحرارة الحرجة بتنهار حالة الموصلية الفائقة وبترجع المقاومة العادية، فالتيار بيتبدد حراريًا بسرعة."},
{q:"المغناطيس الطافي فوق موصل فائق عملي بيقف ثابت في مكانه ومش بيتزحلق على الجنب. ده راجع لإيه؟",opts:["تثبيت الفيض (Flux Pinning) جوه الموصل الفائق","الجاذبية بتقل فوق الموصل","ضغط الهوا شايله"],ans:0,ex:"في الموصلات الفائقة العملية، خطوط المجال بتتثبت في عيوب المادة (Pinning)، فالمغناطيس بيبقى «متعلّق» في مكانه أفقيًا ورأسيًا — وده أساس قطارات الرفع المغناطيسي المستقرة."}],
58:[{q:"كبّرنا جسيمات الذهب النانوية من ٢٠ نانومتر لـ١٠٠ نانومتر في نفس المحلول. لون المحلول؟",opts:["هيتغير لأن رنين البلازمون بيعتمد على حجم الجسيم","هيفضل أحمر زي ما هو بالظبط","هيبقى شفاف"],ans:0,ex:"تردد رنين البلازمون السطحي حساس لحجم الجسيم وشكله — تغيير الحجم بيزيح الامتصاص، فاللون بيتحرك من الأحمر ناحية البنفسجي والأزرق."},
{q:"ليه المواد النانوية أنشط كيميائيًا بكتير من نفس المادة في صورة كتلة كبيرة؟",opts:["نسبة مساحة سطحها لحجمها ضخمة فأغلب ذراتها على السطح جاهزة للتفاعل","لأن حرارتها أعلى دايمًا","لأنها أنقى كيميائيًا"],ans:0,ex:"في جسيم ٥ نانومتر، نسبة كبيرة من الذرات قاعدة على السطح بطاقة أعلى وروابط ناقصة — فالتفاعلية والتأثير الحفزي بيطيروا مقارنة بالكتلة."}],
60:[{q:"هل التشابك الكمومي يسمح بإرسال رسالة أسرع من الضوء؟",opts:["أيوه، فورًا لأي مسافة","لا، لأن نتيجة كل قياس عشوائية ولا يمكن التحكم فيها","أيوه بس لمسافات قصيرة"],ans:1,ex:"الارتباط بيبان بس لما الطرفان يقارنوا نتائجهم بقناة عادية أبطأ من الضوء. كل طرف لوحده شايف عشوائية كاملة، فمفيش معلومة قابلة للتحكم بتسافر."},
{q:"قستَ فوتونك هنا ولقيته رأسيًا. لو حد رصد الفوتون التوأم البعيد لوحده من غير ما يقارن بنتيجتك، هيلاحظ أي تغيير لحظة قياسك؟",opts:["أيوه، إحصائيات التوأم هتتغير فورًا","لا، إحصائيات التوأم لوحدها ما بتتغيرش — الارتباط بيظهر بس عند مقارنة القائمتين","أيوه بس بعد زمن طويل"],ans:1,ex:"دي مبرهنة عدم الإشارة: قياسك لا يغيّر أي إحصائية محلية عند الطرف التاني. «الفعل الشبحي» موجود في الارتباطات، مش في أي تأثير قابل للرصد المنفرد."}]
};

/* ---- CHOICE diagrams: every choice experiment gets its own schematic INSIDE the
   lab scene (circuit diagrams with values, ray diagrams, apparatus drawings), so
   the student sees the setup they are reasoning about — not just a question. ---- */
function drawChoiceDiagram(ctx,n){
  const W=640,H=210;ctx.clearRect(0,0,W,H);
  const L=(x1,y1,x2,y2,c,w2)=>{ctx.strokeStyle=c||C_INK;ctx.lineWidth=w2||2;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();};
  const TX=(t,x,y,a,sz,b)=>{ctx.fillStyle=C_INK;ctx.font=(b?"bold ":"")+(sz||13)+"px sans-serif";ctx.textAlign=a||"center";
    if(ctx.measureText(t).width>612){const rows=wrapTextRows(ctx,t,612),lh=(sz||13)+4;let y0=y;if(y0+(rows.length-1)*lh>224)y0=y-(rows.length-1)*lh;rows.forEach((r,i)=>ctx.fillText(r,x,y0+i*lh));return;}
    ctx.fillText(t,x,y);};
  const BX=(x,y,w,h,c)=>{ctx.strokeStyle=c||C_INK;ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);};
  const CI=(x,y,r,c,f)=>{ctx.strokeStyle=c||C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,7);if(f){ctx.fillStyle=c||C_INK;ctx.fill();}else ctx.stroke();};
  const AR=(x1,y1,x2,y2,c)=>{L(x1,y1,x2,y2,c,2.5);const a=Math.atan2(y2-y1,x2-x1);L(x2,y2,x2-Math.cos(a-.45)*10,y2-Math.sin(a-.45)*10,c,2.5);L(x2,y2,x2-Math.cos(a+.45)*10,y2-Math.sin(a+.45)*10,c,2.5);};
  const COIL=(x,y,n2,vert)=>{ctx.strokeStyle=C_RED;ctx.lineWidth=2.5;ctx.beginPath();if(vert){ctx.moveTo(x,y);for(let i=0;i<n2;i++){ctx.arc(x,y+8+i*13,7,-Math.PI/2,Math.PI/2);}ctx.lineTo(x,y+n2*13+4);}else{ctx.moveTo(x,y);for(let i=0;i<n2;i++){ctx.arc(x+8+i*13,y,7,Math.PI,0);}ctx.lineTo(x+n2*13+4,y);}ctx.stroke();};
  const FLAME=(x,y)=>{ctx.fillStyle="rgba(224,138,0,.8)";ctx.beginPath();ctx.moveTo(x-9,y);ctx.quadraticCurveTo(x,y-22,x+9,y);ctx.fill();};
  const D={
  3(){BX(120,70,110,60,"#8a5a2b");TX(T("حديد","Iron"),175,105);BX(390,60,120,80);ctx.fillStyle="rgba(90,160,230,.4)";ctx.fillRect(393,84,114,53);TX(T("ماء","Water"),450,50);FLAME(175,150);FLAME(450,160);TX(T("نفس كمية الحرارة Q للاتنين","The same heat Q to both"),320,196,"center",13,1);L(175,130,175,150,C_INK);L(450,140,450,160,C_INK);},
  7(){ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.ellipse(320,130,120,26,0,0,7);ctx.fill();ctx.strokeStyle=C_INK;ctx.stroke();
     ctx.fillStyle="rgba(90,160,230,.55)";ctx.beginPath();ctx.ellipse(320,112,74,26,0,Math.PI,0);ctx.fill();
     ctx.fillStyle="rgba(90,160,230,.9)";ctx.beginPath();ctx.arc(320,52,9,0,7);ctx.fill();AR(320,64,320,84,C_BLUE);
     TX(T("قطرات مية بتتكوّم على عملة — التوتر السطحي بيشدّ السطح","Water drops dome up on a coin — surface tension pulls the surface"),320,196,"center",13,1);},
  10(){BX(180,80,300,44);ctx.fillStyle="rgba(90,160,230,.35)";ctx.fillRect(184,84,140,36);
      ctx.fillStyle="#46525a";ctx.fillRect(330,72,20,60);ctx.fillRect(350,96,90,10);
      for(let i=0;i<14;i++){ctx.fillStyle=C_BLUE;ctx.beginPath();ctx.arc(200+(i*37)%120,92+(i*53)%22,3,0,7);ctx.fill();}
      AR(470,101,400,101,C_RED);TX("P",500,105,"center",15,1);
      TX(T("غاز محبوس في محقنة — بنضغط المكبس فالحجم بيقل","Gas trapped in a syringe — push the piston and the volume shrinks"),320,170,"center",13,1);TX("V",250,70);},
  13(){L(70,70,570,70,C_INK,4);AR(500,70,560,70,C_RED);TX("I",520,58,"center",14,1);
      CI(320,140,30);ctx.strokeStyle=C_RED;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(320,140);ctx.lineTo(320+Math.cos(-2.2)*24,140+Math.sin(-2.2)*24);ctx.stroke();
      TX("N",320,105);TX(T("سلك مستقيم فيه تيار + إبرة بوصلة تحته","A straight wire carrying current + a compass needle below it"),320,196,"center",13,1);},
  14(){L(320,40,320,150,C_INK,5);COIL(300,60,6,1);BX(120,80,60,34);TX(T("بطارية","Battery"),150,72);L(180,97,306,97);L(338,97,320,97);
      [0,1,2].forEach(i=>{ctx.save();ctx.translate(286+i*26,168);ctx.rotate(.5);ctx.strokeStyle=C_INK;ctx.strokeRect(-4,-14,8,28);ctx.restore();});
      TX(T("ملف حوالين مسمار حديد + بطارية — مغناطيس كهربائي بيشيل مشابك","A coil around an iron nail + battery — an electromagnet lifting paper clips"),320,30,"center",13,1);},
  15(){ctx.fillStyle=C_RED;ctx.fillRect(110,80,26,50);ctx.fillStyle=C_BLUE;ctx.fillRect(136,80,26,50);TX("N",123,72);TX("S",149,72);
      AR(190,92,240,92,C_TEAL);AR(240,118,190,118,C_TEAL);COIL(300,70,7);CI(500,105,26);TX("G",500,110,"center",15,1);
      TX(T("مغناطيس بيتحرك رايح جاي عند ملف موصّل بجلفانومتر","A magnet moving back and forth by a coil wired to a galvanometer"),320,180,"center",13,1);},
  17(){L(60,60,580,60,C_INK,3);CI(320,60,10,C_TEAL,1);
      L(320,60,320,110);BX(250,110,140,34);TX("R₂",320,132);
      L(150,60,150,110);BX(95,110,110,34);TX("R₁",150,132);
      TX("I = 5 A",110,44,"center",13,1);TX("2 A",150,168);TX(T("؟ A","? A"),320,168);
      TX(T("تيار داخل لعقدة وبيتفرع لفرعين — قانون كيرشوف للعقدة","Current enters a junction and splits into two branches — Kirchhoff's junction rule"),320,196,"center",13,1);},
  19(){BX(230,50,180,110);ctx.strokeStyle=C_RED;ctx.lineWidth=3;ctx.beginPath();let zx=260;ctx.moveTo(zx,130);for(let i=0;i<6;i++){ctx.lineTo(zx+10,130+(i%2?12:-12));zx+=20;}ctx.lineTo(zx,130);ctx.stroke();
      TX(T("سخّان","Heater"),320,40);TX("P × t = E",320,190,"center",14,1);
      TX(T("الطاقة المستهلكة = القدرة × الزمن","Energy used = power × time"),320,90);},
  20(){ctx.fillStyle=C_RED;ctx.fillRect(90,60,34,90);ctx.fillStyle=C_BLUE;ctx.fillRect(516,60,34,90);TX("N",107,50);TX("S",533,50);
      BX(270,70,100,70);ctx.strokeStyle=C_TEAL;ctx.lineWidth=3;ctx.beginPath();ctx.arc(320,105,58,.5,2.4);ctx.stroke();AR(320+Math.cos(2.4)*58,105+Math.sin(2.4)*58,320+Math.cos(2.9)*58,105+Math.sin(2.9)*58,C_TEAL);
      TX(T("ملف بين قطبي مغناطيس — التيار بيلفّ بيه (محرك بسيط)","A coil between magnet poles — the current spins it (a simple motor)"),320,190,"center",13,1);},
  23(){["#bfe0ea","#b08954","#d8c690"].forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(60+i*190,140,170,18);});
      [0,1,2].forEach(i=>{ctx.fillStyle="#8a5a2b";ctx.fillRect(70+i*190,106,54,34);AR(140+i*190,96,190+i*190,96,i===0?C_TEAL:C_INK);});
      TX(T("تلج","Ice"),145,182);TX(T("خشب","Wood"),335,182);TX(T("رمل","Sand"),525,182);
      TX(T("نفس الصندوق ونفس الدفعة على ٣ أسطح — مين يمشي أبعد؟","The same box, the same push, on 3 surfaces — which goes farthest?"),320,40,"center",13,1);},
  26(){ctx.strokeStyle=C_TEAL;ctx.lineWidth=2.5;ctx.beginPath();for(let x=60;x<200;x++){const y=80+Math.sin((x-60)/140*Math.PI*2)*22;x===60?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();TX("~ AC",130,130);
      L(200,80,300,80);COIL(300,73,6);TX("L",350,120);L(300,80,300,140);L(300,140,430,140);
      L(430,128,430,152,C_RED,4);L(446,128,446,152,C_RED,4);TX("C",438,120);
      TX(T("مصدر متردد + ملف ومكثف — الممانعة بتتغير مع التردد","An AC source + coil and capacitor — reactance changes with frequency"),320,190,"center",13,1);},
  28(){BX(250,45,140,120);COIL(196,60,8,1);COIL(404,60,4,1);
      TX("220 V",150,105,"center",14,1);TX("N₁ = 100",210,190);TX("N₂ = 500",430,190);TX(T("؟ V","? V"),520,105,"center",14,1);
      TX(T("محوّل: ملف ابتدائي وملف ثانوي على قلب حديدي واحد","A transformer: primary and secondary coils on one iron core"),320,25,"center",13,1);},
  29(){L(70,170,330,170,C_INK,2);L(70,170,70,40,C_INK,2);TX("V",60,36);TX("I",336,174);
      ctx.strokeStyle=C_TEAL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(70,168);ctx.lineTo(185,166);ctx.quadraticCurveTo(235,160,290,70);ctx.lineTo(322,48);ctx.stroke();
      L(207,170,207,70,C_RED,1.5);TX("0.7 V",207,190,"center",12,1);
      TX(T("منحنى I–V للدايود","The diode I–V curve"),185,22,"center",12,1);
      /* the diode IN a circuit, with its values — battery, resistor, diode symbol, ammeter */
      ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(390,60,200,95);
      ctx.fillStyle=C_INK;ctx.fillRect(386,96,5,22);ctx.fillRect(398,102,3,10);TX(T("مصدر","Source"),393,140,"center",11);
      ctx.strokeStyle=C_RED;ctx.lineWidth=2.5;ctx.beginPath();let dzx=440;ctx.moveTo(dzx,60);for(let i=0;i<4;i++){ctx.lineTo(dzx+8,60+(i%2?10:-10));dzx+=16;}ctx.lineTo(dzx,60);ctx.stroke();TX("R",472,44,"center",12,1);
      ctx.fillStyle=C_TEAL;ctx.beginPath();ctx.moveTo(590,88);ctx.lineTo(590,128);ctx.lineTo(572,108);ctx.closePath();ctx.fill();
      ctx.strokeStyle=C_TEAL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(572,88);ctx.lineTo(572,128);ctx.stroke();
      TX(T("دايود","Diode"),548,80,"center",11);TX("0.7 V",548,146,"center",11,1);
      CI(490,155,13);TX("A",490,159,"center",11,1);
      TX(T("الدايود في دايرة: بيوصّل في اتجاه واحد بس، بعد عتبة 0.7 V","The diode in a circuit: it conducts in one direction only, past the 0.7 V threshold"),320,202,"center",12,1);},
  27(){ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.strokeRect(180,55,280,100);
      CI(180,105,17);TX("~",180,111,"center",15,1);TX("AC",180,140,"center",11);
      ctx.strokeStyle=C_RED;ctx.lineWidth=2.5;ctx.beginPath();let rzx=225;ctx.moveTo(rzx,55);for(let i=0;i<5;i++){ctx.lineTo(rzx+9,55+(i%2?11:-11));rzx+=18;}ctx.lineTo(rzx,55);ctx.stroke();TX("R",268,36,"center",13,1);
      COIL(345,48,5);TX("L",382,36,"center",13,1);
      L(446,55,446,155,C_INK,2);L(460,84,460,126,C_RED,4);L(474,84,474,126,C_RED,4);TX("C",460,36,"center",13,1);
      CI(320,155,14);TX("A",320,159,"center",12,1);
      TX(T("دايرة RLC على التوالي: مصدر متردد + مقاومة + ملف + مكثّف + أميتر","A series RLC circuit: AC source + resistor + coil + capacitor + ammeter"),320,24,"center",13,1);
      TX(T("عند الرنين X_L = X_C فالتيار بيبلغ قمته — f₀ = 1/(2π√(LC))","At resonance X_L = X_C and the current peaks — f₀ = 1/(2π√(LC))"),320,196,"center",12,1);},
  35(){BX(150,45,340,120);L(200,165,200,60,C_RED,4);for(let x=270;x<450;x+=16)L(x,60,x,150,C_TEAL,2);L(470,60,470,165,C_BLUE,4);
      BX(90,180,120,20);TX("+ V −",150,194,"center",12,1);L(150,180,150,165);
      [0,1,2,3].forEach(i=>{ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(230+i*30,105+(i%2)*14,4,0,7);ctx.fill();});
      TX(T("فتيلة","Cathode"),200,36);TX(T("شبكة","Grid"),360,36);TX(T("مصعد","Anode"),478,36);
      TX(T("أنبوبة فرانك–هيرتز: إلكترونات بتتسارع ناحية الشبكة","The Franck–Hertz tube: electrons accelerate toward the grid"),320,14,"center",12,1);},
  37(){BX(90,85,120,40);TX(T("أنبوبة تفريغ","Discharge tube"),150,72);
      ctx.fillStyle="rgba(224,138,0,.25)";ctx.beginPath();ctx.moveTo(210,95);ctx.lineTo(330,80);ctx.lineTo(330,130);ctx.lineTo(210,115);ctx.fill();
      ctx.fillStyle="rgba(125,147,158,.5)";ctx.beginPath();ctx.moveTo(330,70);ctx.lineTo(380,105);ctx.lineTo(330,140);ctx.closePath();ctx.fill();
      [[470,C_RED,26],[500,C_TEAL,14],[530,C_BLUE,10]].forEach(a=>{L(a[0],60,a[0],150,a[1],4);});
      TX(T("خطوط طيف ذرة الهيدروجين — الأحمر H-α أبرزها","Hydrogen spectral lines — the red H-α line is the most prominent"),320,190,"center",13,1);},
  38(){L(320,30,320,80);CI(320,105,34);
      L(180,105,286,105);AR(250,105,282,105,C_TEAL);L(354,105,470,105);AR(400,105,466,105,C_RED);
      TX("I_B",215,94,"center",12,1);TX("I_C = 100 × I_B",420,94,"center",12,1);TX("B",180,128);TX("C",470,128);
      TX(T("تيار قاعدة صغير بيتحكم في تيار مجمّع أكبر بكتير","A small base current controls a much larger collector current"),320,190,"center",13,1);},
  40(){ctx.strokeStyle=C_TEAL;ctx.lineWidth=2.5;ctx.beginPath();for(let x=50;x<170;x++){const y=105+Math.sin((x-50)/120*Math.PI*4)*20;x===50?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();
      BX(205,55,20,100,"#46525a");
      ctx.strokeStyle=C_TEAL;ctx.beginPath();for(let x=250;x<380;x++){const y=105+Math.sin((x-250)/130*Math.PI*4)*20;x===250?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();
      BX(430,55,20,100,"#46525a");L(440,60,440,150,C_RED,2);
      TX(T("ضوء غير مستقطب ← مرشّح استقطاب ← ضوء مستقطب","Unpolarized light → polarizer → polarized light"),320,190,"center",13,1);},
  43(){L(90,180,580,180,C_INK,2);L(90,180,90,30,C_INK,2);TX("A",586,184);TX(T("طاقة الربط لكل نوية","Binding energy / nucleon"),150,22,"left",12,1);
      ctx.strokeStyle=C_TEAL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(95,176);ctx.quadraticCurveTo(200,60,300,52);ctx.quadraticCurveTo(430,58,570,120);ctx.stroke();
      L(300,52,300,180,C_RED,1.5);TX(T("حديد Fe","Iron Fe"),300,196,"center",12,1);
      TX(T("القمة عند الحديد — أثبت نواة","The peak is at iron — the most stable nucleus"),430,40,"center",12,1);},
  44(){CI(80,105,16,C_RED,0);TX("α β γ",80,80,"center",12,1);
      BX(180,55,14,100,"#e8e2d2");BX(300,55,14,100,"#b9c2c9");BX(430,55,20,100,"#5b6d77");
      TX(T("ورقة","Paper"),187,180);TX(T("ألومنيوم","Aluminium"),307,180);TX(T("رصاص","Lead"),440,180);
      L(96,90,180,90,C_RED,3);L(96,105,300,105,C_TEAL,3);L(96,120,560,120,C_AMBER,3);CI(565,105,14);TX("G",565,109,"center",12,1);
      TX(T("ألفا بتوقفها ورقة، بيتا ألومنيوم، جاما بتعدّي وتحتاج رصاصًا سميكًا","Alpha is stopped by paper, beta by aluminium, gamma passes and needs thick lead"),320,26,"center",12,1);},
  47(){ctx.fillStyle=C_RED;ctx.fillRect(80,60,10,90);L(90,80,520,80,C_RED,3);L(90,105,520,105,C_RED,3);L(90,130,520,130,C_RED,3);TX(T("ليزر: حزمة متوازية متماسكة","Laser: a parallel, coherent beam"),300,44,"center",13,1);
      ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(105,168,9,0,7);ctx.fill();[-.5,-.25,0,.25,.5].forEach(a=>{L(114,168,114+Math.cos(a)*180,168+Math.sin(a)*180,C_AMBER,1.5);});
      TX(T("مصباح: ضوء بينتشر في كل اتجاه","A lamp: light spreads in every direction"),330,196,"center",12,1);},
  48(){BX(90,80,460,50,"#9fc6d8");ctx.fillStyle="rgba(159,198,216,.35)";ctx.fillRect(92,82,456,46);
      ctx.strokeStyle=C_RED;ctx.lineWidth=2.5;ctx.beginPath();let x=100,y=105,dir=-1;ctx.moveTo(x,y);while(x<530){x+=54;y=dir<0?84:126;ctx.lineTo(x,y);dir*=-1;}ctx.stroke();
      TX(T("ليف ضوئي: الضوء محبوس بانعكاسات كلية داخلية","An optical fibre: light is trapped by total internal reflections"),320,50,"center",13,1);
      TX(T("قلب الليف","Fibre core"),320,160);},
  56(){ctx.fillStyle=C_RED;ctx.fillRect(270,52,100,30);TX("N",320,44);TX(T("مغناطيس بيطفو","A floating magnet"),320,100);
      ctx.fillStyle="#33424c";ctx.beginPath();ctx.ellipse(320,140,110,22,0,0,7);ctx.fill();ctx.fillStyle="#9fd8e8";ctx.beginPath();ctx.ellipse(320,136,110,20,0,0,Math.PI);ctx.fill();
      ctx.strokeStyle=C_TEAL;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.ellipse(320,132,60+Math.abs(i)*22,16+Math.abs(i)*5,0,.15*Math.PI,.85*Math.PI);ctx.stroke();}
      TX(T("مايسنر: الموصل الفائق بيطرد المجال من داخله فالمغناطيس يطفو فوقه","Meissner: the superconductor expels the field from inside, so the magnet floats above it"),320,190,"center",12,1);},
  58(){ctx.fillStyle="#e8b93c";ctx.fillRect(120,70,80,80);TX(T("ذهب كتلي: أصفر","Bulk gold: yellow"),160,180);
      ctx.fillStyle="#c0392b";[[360,80],[400,70],[440,84],[380,110],[420,112],[460,104],[400,140],[450,138]].forEach(p=>{ctx.beginPath();ctx.arc(p[0],p[1],11,0,7);ctx.fill();});
      TX(T("جسيمات نانو: حمراء ياقوتية","Nanoparticles: ruby red"),410,180);
      TX(T("نفس المادة — اللون بيتغير مع الحجم على مقياس النانو","The same material — colour changes with size at the nanoscale"),320,34,"center",13,1);},
  60(){CI(320,105,14,C_AMBER,0);AR(306,105,180,80,C_TEAL);AR(306,105,180,130,C_TEAL);AR(334,105,460,80,C_RED);AR(334,105,460,130,C_RED);
      BX(120,60,44,90);BX(476,60,44,90);TX("A",142,52);TX("B",498,52);
      TX(T("زوج فوتونات متشابك طالع من مصدر واحد لكاشفين بعيدين","An entangled photon pair from one source to two distant detectors"),320,180,"center",13,1);}
  };
  (D[n]||D[17])();
}

function startChoice(exp){
  const enC=LANG==="en"&&CHOICE_EN[exp.n];
  const rounds=[enC?{q:enC.q,opts:enC.opts.slice(),ans:enC.ans,ex:enC.ex}:{q:exp.q,opts:exp.opts.slice(),ans:exp.ans,ex:exp.ex}]
    .concat(((LANG==="en"&&CHOICE_EXTRA_EN[exp.n])?CHOICE_EXTRA_EN[exp.n]:(CHOICE_EXTRA[exp.n]||[])).map(r=>({q:r.q,opts:r.opts.slice(),ans:r.ans,ex:r.ex})));
  /* the daily "decisive rounds" modifier trims the run to its first 2
     rounds — each weighs half the final average instead of a third */
  if(ACTIVE_DAILY&&ACTIVE_DAILY.mod==="decisive"&&rounds.length>2)rounds.splice(2);
  const scores=[],log=[];let idx=0;
  function shuffled(r){
    const order=r.opts.map((_,i)=>i).sort(()=>Math.random()-.5);
    return {q:r.q,ex:r.ex,opts:order.map(i=>r.opts[i]),ans:order.indexOf(r.ans)};
  }
  function renderRound(){
    const r=shuffled(rounds[idx]);let sel=null;
    $("#expStage").innerHTML=`
    <div class="row between"><span class="chip">${LANG==="en"?("Round "+AR(idx+1)+" of "+AR(rounds.length)):("الجولة "+AR(idx+1)+" من "+AR(rounds.length))}</span>${scores.length?`<span class="small">${T("متوسطك لحد دلوقتي:","Your average so far:")} <b>${AR(Math.round(scores.reduce((a,b)=>a+b,0)/scores.length))} / 100</b></span>`:`<span class="small">${LANG==="en"?(rounds.length+" graded rounds on the same idea"):(AR(rounds.length)+" جولات متدرجة في نفس الفكرة")}</span>`}</div>
    ${(typeof CHOICE_DATA!=="undefined"&&CHOICE_DATA[exp.n])?givensPanel(CHOICE_DATA[exp.n]):""}
    <canvas class="sim" id="chCv" width="640" height="210"></canvas>
    <h3 style="margin:10px 0">${r.q}</h3>
    <div class="opts">${r.opts.map((o,i)=>`<button class="opt" data-i="${i}"><span>${(LANG==="en"?["A","B","C"]:["أ","ب","ج"])[i]} —</span> ${o}</button>`).join("")}</div>
    <button class="btn primary block" id="cf" style="margin-top:12px" disabled>${T("أكّد اختيارك","Confirm your choice")}</button>
    <div class="feedback" id="roundFb"></div>${feedbackBox()}`;
    const _chc=document.getElementById("chCv");if(_chc){try{drawChoiceDiagram(_chc.getContext("2d"),exp.n);}catch(e){}}
    $$("#expStage .opt").forEach(b=>b.onclick=()=>{sel=+b.dataset.i;$$("#expStage .opt").forEach(x=>x.classList.toggle("sel",+x.dataset.i===sel));$("#cf").disabled=false;});
    $("#cf").onclick=()=>{
      $("#cf").disabled=true;setPhase("run");
      $$("#expStage .opt").forEach(x=>{const i=+x.dataset.i;if(i===r.ans)x.classList.add("right");else if(i===sel)x.classList.add("wrong");x.disabled=true;});
      const ok=sel===r.ans,sc=ok?100:15;scores.push(sc);
      log.push("• "+(LANG==="en"?("Round "+AR(idx+1)+": "+(ok?"correct":"wrong")+" — "+r.ex):("الجولة "+AR(idx+1)+": "+(ok?"صح":"غلط")+" — "+r.ex)));
      if(idx<rounds.length-1){
        const fb=$("#roundFb");fb.className="feedback show "+(ok?"good":"bad");
        fb.innerHTML=`<b>${ok?T("إجابة صحيحة","Correct answer"):T("مش دي الإجابة الصح","Not the right answer")}</b> — ${r.ex}<button class="btn primary block" id="nxBtn" style="margin-top:10px">${T("الجولة التالية","Next round")}</button>`;
        $("#nxBtn").onclick=()=>{idx++;renderRound();};
        fb.scrollIntoView({behavior:"smooth",block:"center"});
      }else{
        const avg=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length);
        later(()=>completeExp(exp,avg,T("<b>تفصيل جولاتك:</b><br>","<b>Details of your rounds:</b><br>")+log.join("<br>")+"<br>"+(LANG==="en"?("Your average <b>"+AR(avg)+" / 100</b>. Note that the rounds are different angles on the same law — real mastery is applying it in a situation you have never seen before."):("متوسطك <b>"+AR(avg)+" / 100</b>. لاحظ إن الجولات زوايا مختلفة لنفس القانون — الإتقان الحقيقي هو إنك تطبّقه في موقف ما شفتوش قبل كده."))),500);
      }
    };
  }
  renderRound();
}
/* ---- UNITS engine (#1): multi-quantity estimation lab ----
   5 rounds: length / mass / volume / temperature / time estimations + unit-system conversions.
   KEY RULE: during prediction NO measuring instrument or scale is drawn — the ruler,
   the scale readout, the graduations and the thermometer appear ONLY in the reveal. */
function startUnits(exp){
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  function makeLength(){
    /* a real pencil: a new unsharpened one is ≈17.5–19 cm and a well-used stub
       can be ≈9 cm — the drawn truth is drawn INSIDE that real band, never
       outside it (no 26 cm fantasy pencils) */
    const tv=ri(9,20);
    const SC=12.2,PX=150,PY=196; // px per cm — the scene's one drawing scale
    const OX=PX-13; // TRUE zero of the pencil: its far-left edge (the eraser end) — marker, tap and ruler all share it
    return {est:true,name:"الطول",unit:"سم",min:0,max:30,step:.5,dec:0,trueVal:tv,revDur:1400,
      tapX(x){return Math.round(clamp((x-OX)/SC,0,30)*2)/2;},
      prompt:"قلم رصاص على مكتب — والمشهد نضيف تمامًا: مفيش جنبه أي أداة قياس ولا مرجع حجمي ولا أي حاجة تقارن بيها. قدّر طوله من المشهد وذاكرتك البصرية بس. مفيش علامة جاهزة: اسحب على الرسم نفسه أو على شريط التقدير الفاضي تحت — أول لمسة بتبدأ من الصفر، والسحب بيحرّك علامتك على قد مسافة سحبك بالظبط — لحد ما توصل للطرف اللي تتوقعه، وبعد ما تأكّد هنقيسه بالمسطرة قدامك.",
      draw(ctx,rev,guess){
        ctx.clearRect(0,0,640,260);
        ctx.fillStyle="rgba(125,147,158,.16)";ctx.fillRect(0,0,640,214);
        ctx.fillStyle="#8a5a2b";ctx.fillRect(0,214,640,46);
        ctx.strokeStyle=C_INK;ctx.beginPath();ctx.moveTo(0,214);ctx.lineTo(640,214);ctx.stroke();
        /* a clean everyday desk scene: the pencil alone on the desk — NO phone,
           NO ruler, NO object of known size beside it. The eye estimates alone,
           from visual memory; the only drawn extras are light and shadow. */
        ctx.fillStyle="rgba(255,255,255,.20)";ctx.beginPath();ctx.moveTo(430,0);ctx.lineTo(640,0);ctx.lineTo(640,120);ctx.lineTo(520,214);ctx.lineTo(430,214);ctx.closePath();ctx.fill();
        ctx.fillStyle="rgba(0,0,0,.18)";ctx.beginPath();ctx.ellipse(PX+(tv*SC)/2-6,PY+24,tv*SC/2,5,0,0,7);ctx.fill();
        ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
        fillCap(ctx,T("قلم رصاص على مكتب — من غير أي مرجع جنبه: عينك وذاكرتك البصرية بس","A pencil on a desk — with nothing beside it to compare with: your eye and your visual memory only"),330,64,"center",15,640);
        // pencil — MEASUREMENT RULE: the pencil's TOTAL drawn length (eraser edge to
        // tip point) is exactly tv cm at SC px/cm, so the ruler revealed below measures
        // precisely what the eye saw: wood = total − eraser assembly (13px) − tip (22px)
        const plen=tv*SC-35;
        ctx.fillStyle="#c9ccd1";ctx.fillRect(PX-13,PY,5,17);
        ctx.fillStyle="#d9779a";ctx.fillRect(PX-8,PY,8,17);
        ctx.fillStyle="#e8a13a";ctx.fillRect(PX,PY,plen,17);
        ctx.fillStyle="rgba(0,0,0,.15)";ctx.fillRect(PX,PY+12,plen,5);
        ctx.fillStyle="#f2d5a0";ctx.beginPath();ctx.moveTo(PX+plen,PY);ctx.lineTo(PX+plen+22,PY+8.5);ctx.lineTo(PX+plen,PY+17);ctx.fill();
        ctx.fillStyle="#333";ctx.beginPath();ctx.moveTo(PX+plen+13,PY+5);ctx.lineTo(PX+plen+22,PY+8.5);ctx.lineTo(PX+plen+13,PY+12);ctx.fill();
        // guess marker — drawn ONLY after the learner places it (guess starts null: nothing pre-placed)
        if(guess!=null){const gx=OX+guess*SC;
        ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(gx,96);ctx.lineTo(gx,212);ctx.stroke();
        ctx.fillStyle=C_BLUE;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("تقديرك","Your prediction"),gx,88);}
        else if(rev<=0){ctx.fillStyle=C_BLUE;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("لسه ما حطّيتش علامتك — المس الرسم عند طرف القلم اللي تتوقعه","You have not placed your mark yet — tap the scene at the tip you expect"),330,88);}
        if(rev>0){ // the ruler appears ONLY now, for measuring — zeroed exactly at the pencil's start
          ctx.save();ctx.globalAlpha=rev;
          const ry=222;
          ctx.fillStyle="#ece5cf";ctx.fillRect(OX-4,ry,tv*SC+44,20);ctx.strokeStyle=C_INK;ctx.lineWidth=1;ctx.strokeRect(OX-4,ry,tv*SC+44,20);
          for(let cm=0;cm<=Math.ceil(tv)+2;cm++){const x=OX+cm*SC;const tall=cm%5===0?12:7;
            ctx.beginPath();ctx.moveTo(x,ry+20);ctx.lineTo(x,ry+20-tall);ctx.stroke();
            if(cm%5===0){ctx.fillStyle=C_INK;ctx.font="10px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(cm,x,ry+32);}}
          ctx.restore();
          ctx.fillStyle=C_GOOD;ctx.font="bold 15px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("الطول الحقيقي: ","True length: ")+tv+T(" سم"," cm"),OX+tv*SC/2,44);
        }
      }};
  }
  function makeMass(){
    /* the givens state a medium market watermelon weighs 4–6 kg, so the drawn
       truth is drawn INSIDE that stated range — never outside it */
    const tv=Math.round(rnd(4,6)*10)/10;
    return {est:true,name:"الكتلة",unit:"كجم",min:.5,max:8,step:.1,dec:1,trueVal:tv,revDur:1300,
      prompt:"بطيخة على طاولة المطبخ — مفيش ميزان باين. الإطار المتقطع الأزرق هو حجم تقديرك: كبّره وصغّره من السلايدر لحد ما يطابق إحساسك بكتلتها، وقدّر كام كيلوجرام.",
      draw(ctx,rev,guess){
        ctx.clearRect(0,0,640,260);
        ctx.fillStyle="rgba(125,147,158,.16)";ctx.fillRect(0,0,640,200);
        ctx.fillStyle="#8a5a2b";ctx.fillRect(0,200,640,60);
        const cx=320,rxT=44+tv*10.5,ryT=rxT*.76,cy=200-ryT;
        // guessed size (dashed) — only after the learner places a guess (guess starts null)
        if(guess!=null){const rxG=44+guess*10.5,ryG=rxG*.76;
        ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;
        ctx.beginPath();ctx.ellipse(cx,200-ryG,rxG,ryG,0,0,7);ctx.stroke();ctx.restore();
        ctx.fillStyle=C_BLUE;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("حجم تقديرك","Your guessed size"),cx,Math.max(14,200-ryG*2-8));}
        // watermelon
        ctx.fillStyle="#2e8b57";ctx.beginPath();ctx.ellipse(cx,cy,rxT,ryT,0,0,7);ctx.fill();
        ctx.save();ctx.beginPath();ctx.ellipse(cx,cy,rxT,ryT,0,0,7);ctx.clip();
        ctx.fillStyle="rgba(20,80,45,.55)";
        for(let i=-3;i<=3;i++)ctx.fillRect(cx+i*rxT/2.6-rxT/9,cy-ryT,rxT/4.5,ryT*2);
        ctx.fillStyle="rgba(255,255,255,.18)";ctx.beginPath();ctx.ellipse(cx-rxT*.35,cy-ryT*.4,rxT*.22,ryT*.16,-.5,0,7);ctx.fill();
        ctx.restore();
        ctx.strokeStyle="#1d5c38";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,cy,rxT,ryT,0,0,7);ctx.stroke();
        ctx.fillStyle="#5b4632";ctx.fillRect(cx-3,cy-ryT-8,6,9);
        if(rev>0){ // scale readout appears ONLY now
          ctx.save();ctx.globalAlpha=rev;
          ctx.fillStyle="#22303a";rr(ctx,cx-95,216,190,32,6);ctx.fill();
          ctx.fillStyle="#7fd4ff";ctx.font="bold 19px monospace";ctx.textAlign="center";
          ctx.fillText(tv.toFixed(1)+" kg",cx,239);
          ctx.restore();
          ctx.fillStyle=C_GOOD;ctx.font="bold 15px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(T("الكتلة الحقيقية: ","True mass: ")+tv.toFixed(1)+T(" كجم"," kg"),cx,26);
        } else {
          ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
          ctx.fillText(T("بطيخة كاملة — قارن حجمها بمعرفتك ببطيخة السوق","A whole watermelon — compare its size with a market watermelon you know"),cx,26);
        }
      }};
  }
  function makeVolume(){
    const tv=Math.round(rnd(.4,2.6)*10)/10;
    return {est:true,name:"الحجم",unit:"لتر",min:0,max:3,step:.1,dec:1,trueVal:tv,revDur:1300,tapY(y){return Math.round(clamp((222-y)/168*3,0,3)*10)/10;},
      prompt:"دورق زجاجي سعته القصوى ٣ لتر وفيه كمية مية مجهولة — مفيش تدريج على الزجاج. الخط المتقطع هو مستوى تقديرك. قدّر حجم المية باللتر.",
      draw(ctx,rev,guess){
        ctx.clearRect(0,0,640,260);
        ctx.fillStyle="rgba(125,147,158,.16)";ctx.fillRect(0,0,640,222);
        ctx.fillStyle="#8a5a2b";ctx.fillRect(0,222,640,38);
        const top=34,bot=222,hMax=168;
        function jugPath(){ctx.beginPath();ctx.moveTo(238,top);ctx.lineTo(402,top);ctx.lineTo(388,bot);ctx.lineTo(252,bot);ctx.closePath();}
        // water
        ctx.save();jugPath();ctx.clip();
        const fh=tv/3*hMax;
        ctx.fillStyle="rgba(29,111,209,.55)";ctx.fillRect(230,bot-fh,180,fh);
        ctx.fillStyle="rgba(29,111,209,.8)";ctx.fillRect(230,bot-fh,180,3);
        ctx.restore();
        jugPath();ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.stroke();
        ctx.beginPath();ctx.moveTo(402,top+16);ctx.quadraticCurveTo(448,top+50,402,top+90);ctx.stroke(); // handle
        // guess level — only after the learner places a guess (guess starts null)
        if(guess!=null){const gy=bot-guess/3*hMax;
        ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(214,gy);ctx.lineTo(426,gy);ctx.stroke();ctx.restore();
        ctx.fillStyle=C_BLUE;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(T("تقديرك","Your prediction"),430,gy+4);}
        ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
        fillCap(ctx,T("دورق ٣ لتر — المية اللي فيه قد إيه؟","A 3-litre jug — how much water is in it?"),320,20,"center",17,640);
        if(rev>0){ // graduations appear ONLY now
          ctx.save();ctx.globalAlpha=rev;ctx.strokeStyle=C_GOOD;ctx.fillStyle=C_GOOD;ctx.lineWidth=2;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";
          for(let l=.5;l<=3;l+=.5){const y=bot-l/3*hMax;ctx.beginPath();ctx.moveTo(404,y);ctx.lineTo(420,y);ctx.stroke();ctx.fillText(l.toFixed(1),424,y+4);}
          ctx.restore();
          ctx.fillStyle=C_GOOD;ctx.font="bold 15px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
          ctx.fillText(T("الحجم الحقيقي: ","True volume: ")+tv.toFixed(1)+T(" لتر"," L"),320,252);
        }
      }};
  }
  function makeTemp(){
    /* fresh tea is served near boiling and cools through the drinking band —
       the drawn truth stays inside the realistic 50–95 °C band for a cup that
       was just made (never lukewarm 35 °C "fresh" tea) */
    const tv=ri(50,95);
    return {est:true,name:"درجة الحرارة",unit:"°م",min:10,max:100,step:1,dec:0,trueVal:tv,revDur:1300,
      prompt:"كوباية شاي لسه معمولة، والبخار طالع منها — مفيش ترمومتر باين. قدّر حرارة الشاي بدرجات مئوية من كثافة البخار وشكل المشهد.",
      draw(ctx,rev,guess){
        ctx.clearRect(0,0,640,260);
        ctx.fillStyle="rgba(125,147,158,.16)";ctx.fillRect(0,0,640,214);
        ctx.fillStyle="#8a5a2b";ctx.fillRect(0,214,640,46);
        // mug
        ctx.fillStyle="#b03a2e";rr(ctx,262,128,116,86,10);ctx.fill();
        ctx.strokeStyle="#b03a2e";ctx.lineWidth=9;ctx.beginPath();ctx.arc(392,168,24,0,7);ctx.stroke();
        ctx.fillStyle="#8a4b12";ctx.beginPath();ctx.ellipse(320,130,54,10,0,0,7);ctx.fill();
        ctx.fillStyle="rgba(255,200,120,.5)";ctx.beginPath();ctx.ellipse(320,130,40,6,0,0,7);ctx.fill();
        // saucer
        ctx.fillStyle="#d8e0dc";ctx.beginPath();ctx.ellipse(320,218,86,10,0,0,7);ctx.fill();
        // steam: amount follows the TRUE temperature (a fair visual cue, not a scale)
        const n=clamp(Math.round(tv/18),1,5);
        ctx.strokeStyle="rgba(160,180,190,.75)";ctx.lineWidth=3;
        for(let i=0;i<n;i++){const sx=320+(i-(n-1)/2)*36;
          ctx.beginPath();for(let y=0;y<58;y+=6){const xx=sx+Math.sin(y/11+i*1.7)*6;y===0?ctx.moveTo(xx,116):ctx.lineTo(xx,116-y);}ctx.stroke();}
        ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
        fillCap(ctx,T("بخار أكتر وكثيف = شاي أسخن","More, denser steam = hotter tea"),320,24,"center",17,640);
        if(guess!=null&&rev<=0){ // your prediction as a gauge beside the mug: height = guessed temperature
          const gy=196-(guess-10)/90*128;
          ctx.save();ctx.setLineDash([5,4]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;
          ctx.beginPath();ctx.moveTo(120,196);ctx.lineTo(120,68);ctx.stroke();
          ctx.beginPath();ctx.moveTo(108,gy);ctx.lineTo(132,gy);ctx.stroke();ctx.restore();
          ctx.fillStyle=C_BLUE;ctx.font="bold 12px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(T("تقديرك","Your prediction"),120,Math.max(14,gy-8));
          ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText("100°",120,60);ctx.fillText("10°",120,210);}
        if(rev>0){ // thermometer appears ONLY now
          ctx.save();ctx.globalAlpha=rev;
          const tx=486;ctx.strokeStyle=C_INK;ctx.lineWidth=2;
          rr(ctx,tx-8,58,16,132,8);ctx.stroke();
          ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(tx,206,17,0,7);ctx.fill();ctx.stroke();
          const colH=(tv/110)*126*rev;
          ctx.fillRect(tx-4,190-colH,8,colH);
          ctx.fillStyle=C_GOOD;ctx.font="bold 16px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
          ctx.fillText(T("الحرارة الحقيقية: ","True temperature: ")+tv+" °C",tx,34);
          ctx.restore();
        }
      }};
  }
  function makeTime(){
    const tv=Math.round(rnd(.9,3.1)*10)/10;
    return {est:true,name:"الزمن",unit:"ثانية",min:.2,max:4,step:.1,dec:1,trueVal:tv,revDur:tv*1000,
      prompt:"كرة على قمة منحدر طويل هتتدحرج لحد العلم اللي تحت — مفيش ساعة ولا عدّاد باين. قدّر الرحلة هتاخد كام ثانية، وبعد التأكيد هنشغّلها بالزمن الحقيقي.",
      draw(ctx,rev,guess){
        ctx.clearRect(0,0,640,260);
        ctx.fillStyle="rgba(125,147,158,.16)";ctx.fillRect(0,0,640,260);
        const x0=84,y0=58,x1=520,y1=204;
        ctx.strokeStyle=C_INK;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
        ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0,214);ctx.lineTo(x1,214);ctx.stroke();
        ctx.fillStyle="#5b6d77";ctx.fillRect(40,214,560,8);
        // flag at the end
        ctx.strokeStyle=C_GOOD;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x1+16,y1-44);ctx.lineTo(x1+16,y1+8);ctx.stroke();
        ctx.fillStyle=C_GOOD;ctx.beginPath();ctx.moveTo(x1+16,y1-44);ctx.lineTo(x1+40,y1-36);ctx.lineTo(x1+16,y1-28);ctx.fill();
        // ball
        const p=rev<=0?0:rev*rev;
        const bx=x0+(x1-x0)*p,by=y0+(y1-y0)*p-14;
        ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(bx,by,13,0,7);ctx.fill();
        ctx.fillStyle="rgba(255,255,255,.5)";ctx.beginPath();ctx.arc(bx-4,by-4,4,0,7);ctx.fill();
        ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
        ctx.fillText(T("منحدر طويل وناعم — الكرة بتسرع وهي نازلة","A long, smooth ramp — the ball speeds up as it descends"),632,26);
        ctx.fillStyle=C_BLUE;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";
        ctx.fillText(guess!=null?T("تقديرك: ","Your prediction: ")+guess.toFixed(1)+T(" ث"," s"):T("لسه ما حطّيتش تقديرك","You have not placed your prediction yet"),16,26);
        if(rev>0){ // stopwatch appears ONLY during the run
          ctx.fillStyle="#22303a";rr(ctx,486,36,138,40,8);ctx.fill();
          ctx.fillStyle="#7fd4ff";ctx.font="bold 20px monospace";ctx.textAlign="center";
          ctx.fillText((rev*tv).toFixed(1)+" s",555,63);
          if(rev>=1){ctx.fillStyle=C_GOOD;ctx.font="bold 15px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(T("الزمن الحقيقي: ","True time: ")+tv.toFixed(1)+T(" ث"," s"),320,246);}
        }
      }};
  }
  // Five ESTIMATION rounds only (length first, the rest shuffled) — no multiple-choice
  // inside the lab: unit-system conversions live in this experiment's separate Test.
  const makersAll=[makeLength(),makeMass(),makeVolume(),makeTemp(),makeTime()];
  const rounds=[makersAll[0]].concat(makersAll.slice(1).sort(()=>Math.random()-.5));
  rounds.forEach(r=>{if(LANG==="en"&&UNITS_PROMPT_EN[r.name])r.prompt=UNITS_PROMPT_EN[r.name];});
  let idx=0;const scores=[],log=[];
  let _upH=null; // ONE window pointerup handler at a time — replaced every round, never accumulated
  function fmtR(v,r){return (r.dec?v.toFixed(r.dec):Math.round(v))+" "+(LANG==="en"?(UNIT_EN[r.unit]||r.unit):r.unit);}
  function avgSoFar(){return scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;}
  function finish(){
    const avg=avgSoFar();
    completeExp(exp,avg,T("<b>تفصيل جولاتك الخمس:</b><br>","<b>Details of your five rounds:</b><br>")+log.join("<br>")+"<br>"+(LANG==="en"?"Units are not just length: length, mass, volume, time and temperature — each quantity has a different 'eye', and converting between SI, CGS and imperial is a skill of its own. And remember the rule: we guess first, and measurement comes afterwards.":"الوحدات مش طول وبس: الطول والكتلة والحجم والزمن والحرارة — كل كمية ليها «عين» مختلفة، والتحويل بين SI وCGS والإنجليزي مهارة لوحدها. ولاحظ القاعدة: بنقدّر الأول، والقياس بييجي بعدين."));
  }
  function nextBtn(label){
    return `<button class="btn primary block" id="nxBtn" style="margin-top:10px">${label}</button>`;
  }
  function renderRound(){
    const r=rounds[idx];
    const head=`<div class="row between"><span class="chip">${LANG==="en"?("Round "+AR(idx+1)+" of "+AR(5)):("الجولة "+AR(idx+1)+" من "+AR(5))}</span>${scores.length?`<span class="small">${T("متوسطك لحد دلوقتي:","Your average so far:")} <b>${AR(avgSoFar())} / 100</b></span>`:`<span class="small">${T("معمل التقدير: ٥ جولات، كميات مختلفة","The estimation lab: 5 rounds, different quantities")}</span>`}</div>`;
    if(r.conv){renderConv(r,head);return;}
    let guess=null,running=false; // NO preset mark: every estimation round starts unplaced
    $("#expStage").innerHTML=`${head}
     <p class="small" style="margin-top:8px"><b>${T("الكمية:","Quantity:")} ${(LANG==="en"&&UNITS_NAME_EN[r.name])||r.name}.</b> ${(LANG==="en"&&UNITS_PROMPT_EN[r.name])||r.prompt}</p>
     ${(typeof UNITS_GIVENS!=="undefined"&&UNITS_GIVENS[r.name])?givensPanel(UNITS_GIVENS[r.name]):""}
     <canvas class="sim" id="cv" width="640" height="260"></canvas>
     <label class="lbl">${T("تقديرك:","Your prediction:")} <b id="gv"></b></label>
     <div class="estctl" id="rg" role="slider" tabindex="0" aria-label="${T("شريط التقدير — اسحب لتحريك تقديرك","Estimation strip — drag to move your estimate")}"><span class="esthint">${T("شريط التقدير فاضي — اسحب هنا أو على الرسم، وأول لمسة تبدأ من الصفر","The estimation strip is empty — drag here or on the scene; the first touch starts from zero")}</span></div>
     <button class="btn primary block" id="cf" disabled>${T("أكّد الإجابة — وقِس دلوقتي","Confirm answer — and measure now")}</button>
     <div class="feedback" id="roundFb"></div>${feedbackBox()}`;
    const ctx=$("#cv").getContext("2d");
    const drawT=rafCall(()=>r.draw(ctx,0,guess));
    /* ===== THE ESTIMATION STRIP — rebuilt from scratch =====
       Before the first touch the strip is VISUALLY EMPTY: its DOM holds only
       the hint line — no thumb node, no track, no fill, no value anywhere,
       in the strip, in the readout, or in the scene. The first pointerdown
       (on the strip OR on the scene) CREATES the thumb at the scale ZERO
       (the round's minimum); from then on the value moves by drag DISTANCE
       only — value = base + (drag px ÷ strip width) × range — so pressing
       anywhere, the far-left edge included, never jumps the value to the
       press point, and a small drag changes the value a little, both ways. */
    const ctl=$("#rg");let ctlParts=null,ctlDrag=null;
    const quant=v=>{v=clamp(v,r.min,r.max);return Math.round(Math.round(v/r.step)*r.step*1e6)/1e6;};
    function ctlBuild(){ // runs on the FIRST touch only — before it, nothing exists to see
      ctl.classList.add("placed");
      ctl.innerHTML=`<div class="esttrack"><div class="estfill"></div></div><div class="estthumb"></div>`;
      ctlParts={fill:ctl.querySelector(".estfill"),thumb:ctl.querySelector(".estthumb")};
      ctlSync();
    }
    function ctlSync(){
      if(!ctlParts||guess==null)return;
      const p=(guess-r.min)/(r.max-r.min),w=ctl.clientWidth||300;
      ctlParts.fill.style.width=(p*100)+"%";
      ctlParts.thumb.style.left=(14+p*Math.max(w-28,0))+"px";
    }
    const upd=()=>{$("#gv").textContent=guess==null?T("اسحب على الرسم أو على الشريط لوضع علامتك","Drag on the scene or on the strip to place your mark"):fmtR(guess,r);if(guess!=null){$("#cf").disabled=false;ctlSync();}drawT();};
    function setGuess(v){guess=quant(v);upd();}
    ctl.addEventListener("pointerdown",e=>{
      if(running)return;
      e.preventDefault();
      if(guess==null){guess=r.min;ctlBuild();} // first touch: the value begins at the scale ZERO
      ctlDrag={x:e.clientX,v:guess};
      try{ctl.setPointerCapture(e.pointerId);}catch(_){}
      upd();
    });
    ctl.addEventListener("pointermove",e=>{
      if(!ctlDrag||running)return;
      const w=Math.max(ctl.getBoundingClientRect().width,1);
      setGuess(ctlDrag.v+(e.clientX-ctlDrag.x)/w*(r.max-r.min)); // drag distance only — never the press position
    });
    const ctlEnd=()=>{ctlDrag=null;};
    /* The release point is run through the same computation at
       pointerup (Round 5 drag audit): the drag is relative by
       design, but the final segment of the estimate was swallowed. */
    ctl.addEventListener("pointerup",e=>{
      if(ctlDrag&&!running){
        const w=Math.max(ctl.getBoundingClientRect().width,1);
        setGuess(ctlDrag.v+(e.clientX-ctlDrag.x)/w*(r.max-r.min));
      }
      ctlDrag=null;
    });ctl.addEventListener("pointercancel",ctlEnd);
    ctl.addEventListener("keydown",e=>{
      if(running)return;
      if(e.key==="ArrowRight"||e.key==="ArrowUp"||e.key==="ArrowLeft"||e.key==="ArrowDown"){
        e.preventDefault();
        if(guess==null){guess=r.min;ctlBuild();}
        setGuess(guess+((e.key==="ArrowRight"||e.key==="ArrowUp")?r.step:-r.step)*(e.shiftKey?10:1));
      }
    });
    if(r.tapX||r.tapY){const cvEl=$("#cv");
      // RELATIVE drag on the scene: the press starts the value at the scale minimum (zero) —
      // never at the pressed point. Dragging changes the value by the drag distance only,
      // converted through the round's own tap mapping at the anchor point.
      let dragA=null;
      cvEl.addEventListener("pointerdown",e=>{if(running)return;const b=cvEl.getBoundingClientRect();dragA={cx:(e.clientX-b.left)/b.width*640,cy:(e.clientY-b.top)/b.height*260,v:guess==null?r.min:guess};if(guess==null){guess=r.min;ctlBuild();upd();}});
      cvEl.addEventListener("pointermove",e=>{if(!dragA||running)return;const b=cvEl.getBoundingClientRect();const cx=(e.clientX-b.left)/b.width*640,cy=(e.clientY-b.top)/b.height*260;let dv=0;if(r.tapX)dv=r.tapX(cx)-r.tapX(dragA.cx);if(r.tapY)dv=r.tapY(cy)-r.tapY(dragA.cy);guess=clamp(dragA.v+dv,r.min,r.max);upd();});
      if(_upH)window.removeEventListener("pointerup",_upH);
      /* The release point is run through the same tap-mapping
         computation (Round 5 drag audit): the drag is relative by
         design, but the final segment of the estimate was
         swallowed. */
      _upH=e=>{if(dragA&&!running){const b=cvEl.getBoundingClientRect();const cx=(e.clientX-b.left)/b.width*640,cy=(e.clientY-b.top)/b.height*260;let dv=0;if(r.tapX)dv=r.tapX(cx)-r.tapX(dragA.cx);if(r.tapY)dv=r.tapY(cy)-r.tapY(dragA.cy);guess=clamp(dragA.v+dv,r.min,r.max);upd();}dragA=null;};window.addEventListener("pointerup",_upH);}
    else{const cvEl=$("#cv");
      // Rounds without a geometric tap mapping (mass / temperature / time) still get an
      // ON-SCENE relative drag: horizontal drag distance maps onto the value range,
      // starting from the minimum — the scene itself is an input, like the strip.
      let dragA=null;
      cvEl.addEventListener("pointerdown",e=>{if(running)return;dragA={x:e.clientX,v:guess==null?r.min:guess,pid:e.pointerId};if(guess==null){guess=r.min;ctlBuild();upd();}});
      cvEl.addEventListener("pointermove",e=>{if(!dragA||running||(dragA.pid!=null&&e.pointerId!==dragA.pid))return;const b=cvEl.getBoundingClientRect();let v=dragA.v+(e.clientX-dragA.x)/Math.max(b.width,1)*(r.max-r.min);guess=quant(v);upd();});
      /* The release point is run through the same computation at
         pointerup (Round 5 drag audit): the drag is relative by
         design, but the final segment of the estimate was
         swallowed. */
      cvEl.addEventListener("pointerup",e=>{if(dragA&&(dragA.pid!=null&&e.pointerId!==dragA.pid))return;if(dragA&&!running){const b=cvEl.getBoundingClientRect();let v=dragA.v+(e.clientX-dragA.x)/Math.max(b.width,1)*(r.max-r.min);guess=quant(v);upd();}dragA=null;});cvEl.addEventListener("pointercancel",()=>{dragA=null;});}
    upd();
    $("#cf").onclick=()=>{
      if(running)return;running=true;setPhase("run");
      $("#cf").disabled=true;ctl.classList.add("locked");
      /* the value shown is the value scored: the readout prints fmtR(guess) —
         rounded to this round's display precision (e.g. 24.5 shows as 25) —
         so the guess is quantized to that exact precision BEFORE the reveal
         draw, the scoring and the «ليه؟» explanation all use it */
      guess=r.dec?(+guess.toFixed(r.dec)):Math.round(guess);ctlSync();
      const t0=performance.now();
      const step=t=>{const a=clamp((t-t0)/(r.revDur||1300),0,1);r.draw(ctx,a,guess);
        if(a<1)window.__raf=requestAnimationFrame(step);
        else{
          const sc=scoreFromErr(Math.abs(guess-r.trueVal)/(r.max-r.min));
          scores.push(sc);
          log.push("• "+((LANG==="en"&&UNITS_NAME_EN[r.name])||r.name)+": "+T("تقديرك","your prediction")+" "+fmtR(guess,r)+" — "+T("الحقيقة","the truth")+" "+fmtR(r.trueVal,r)+" ("+AR(sc)+"/100)");
          const fb=$("#roundFb");fb.className="feedback show "+(sc>=60?"good":"bad");
          fb.innerHTML=(LANG==="en"?`<b>Round result: ${AR(sc)} / 100</b> — your prediction ${fmtR(guess,r)} and the truth <b>${fmtR(r.trueVal,r)}</b>.`:`<b>نتيجة الجولة: ${AR(sc)} / 100</b> — تقديرك ${fmtR(guess,r)} والحقيقة <b>${fmtR(r.trueVal,r)}</b>.`)+`<p style="margin-top:6px"><b>${LANG==="en"?"Why?":"ليه؟"}</b> ${unitsWhy(r,guess)}</p>`+(idx<4?nextBtn(T("الجولة التالية","Next round")):nextBtn(T("شوف النتيجة النهائية","See the final result")));
          $("#nxBtn").onclick=()=>{idx++;if(idx<5)renderRound();else finish();};
          fb.scrollIntoView({behavior:"smooth",block:"center"});
        }};
      window.__raf=requestAnimationFrame(step);
    };
  }
  function renderConv(r,head){
    const c=r.conv;let sel=null;
    $("#expStage").innerHTML=`${head}
     <p class="small" style="margin-top:8px"><b>${T("جولة أنظمة الوحدات:","Unit-systems round:")}</b> ${T("SI ضد CGS ضد الإنجليزي — اختر التحويل الصحيح.","SI vs CGS vs imperial — choose the correct conversion.")}</p>
     <h3 style="margin:8px 0 10px">${(LANG==="en"&&c.qEn)||c.q}</h3>
     <div class="opts">${((LANG==="en"&&c.optsEn)||c.opts).map((o,i)=>`<button class="opt" data-i="${i}"><span>${(LANG==="en"?["A","B","C"]:["أ","ب","ج"])[i]} —</span> ${o}</button>`).join("")}</div>
     <button class="btn primary block" id="cf" style="margin-top:12px" disabled>${T("أكّد التحويل","Confirm conversion")}</button>
     <div class="feedback" id="roundFb"></div>${feedbackBox()}`;
    $$("#expStage .opt").forEach(b=>b.onclick=()=>{sel=+b.dataset.i;$$("#expStage .opt").forEach(x=>x.classList.toggle("sel",+x.dataset.i===sel));$("#cf").disabled=false;});
    $("#cf").onclick=()=>{
      $("#cf").disabled=true;setPhase("run");
      $$("#expStage .opt").forEach(x=>{const i=+x.dataset.i;if(i===c.ans)x.classList.add("right");else if(i===sel)x.classList.add("wrong");x.disabled=true;});
      const sc=sel===c.ans?100:10;scores.push(sc);
      const cEx=(LANG==="en"&&c.exEn)||c.ex;
      log.push(`• ${T("تحويل وحدات:","Unit conversion:")} ${sel===c.ans?T("صح","correct"):T("غلط","wrong")} — ${cEx} (${AR(sc)}/100)`);
      const fb=$("#roundFb");fb.className="feedback show "+(sel===c.ans?"good":"bad");
      fb.innerHTML=`<b>${sel===c.ans?T("تحويل صحيح","Correct conversion"):T("مش ده التحويل الصح","That is not the right conversion")}</b> — ${cEx}`+(idx<4?nextBtn(T("الجولة التالية","Next round")):nextBtn(T("شوف النتيجة النهائية","See the final result")));
      $("#nxBtn").onclick=()=>{idx++;if(idx<5)renderRound();else finish();};
    };
  }
  renderRound();
}

/* ---- HEAT engine (#2,#4): predict the heat front AND the midpoint temperature ---- */
function startHeat(exp){
  const compare=exp.variant==="compare";
  /* ONE physical model for the givens, the drawn scene and both truths: a rod of
     length L = 20 cm whose hot end is held at the source temperature. The profile
     is the diffusion solution T(x,t)/T₀ = erfc( x / (2√(αt)) ). The "front" is
     where the profile falls to 20% of the source temperature:
     x_f = 2·erfc⁻¹(0.20)·√(αt) ≈ 1.813·√(αt), and the midpoint temperature is the
     same erfc at x = L/2 — applying the model to the displayed givens (material
     α, heating time, length) reproduces both truths exactly. */
  const HL=20; // rod length, cm
  const METALS={cu:[1.11,"نحاس","Copper",400],al:[0.97,"ألومنيوم","Aluminium",237],br:[0.37,"نحاس أصفر","Brass",120],fe:[0.23,"حديد","Iron",80],st:[0.13,"صلب","Steel",50]};
  const mA=compare?METALS.cu:pk([METALS.cu,METALS.al,METALS.br,METALS.fe]);
  const mB=METALS.fe;
  const hTime=compare?pk([40,50,60,80]):pk([30,40,50,60,75,90]);
  const sA=Math.sqrt(mA[0]*hTime),sB=Math.sqrt(mB[0]*hTime); // diffusion lengths √(αt), in cm
  const FRONT_K=1.813; // 2·erfc⁻¹(0.20)
  const trueFront=Math.min(.97,FRONT_K*sA/HL);
  const trueFrontB=Math.min(.97,FRONT_K*sB/HL);
  const tempAt=x=>Math.round(100*erfc((x*HL)/(2*sA)));
  const trueMid=tempAt(.5);
  let guess=null,guessMid=null,running=false; // NO preset marks — both predictions start unplaced
  $("#expStage").innerHTML=`
   <p class="small">${compare?T(`قضيبان طول كل واحد ${HL} سم: نحاس فوق وحديد تحت، بيستخنوا من نفس المصدر في نفس اللحظة لمدة ${hTime} ثانية. توقّعين: جبهة حرارة النحاس هتوصل لفين، وحرارة منتصف قضيب النحاس هتبقى كام.`,`Two rods, each ${HL} cm long: copper on top and iron below, heated from the same source at the same moment for ${hTime} seconds. Two predictions: how far the copper's heat front will reach, and what the midpoint temperature of the copper rod will be.`):T(`قضيب من ${mA[1]} طوله ${HL} سم، طرفه الشمال على مصدر حرارة ثابت والباقي بارد. بعد ${hTime} ثانية: توقّعين — الحرارة هتكون سرحت لحد فين، وحرارة نقطة المنتصف بالظبط هتبقى كام في المية من حرارة المصدر؟ التوزيع تدريجي على شكل erfc، مش خطوة حادة.`,`A rod of ${mA[2]} ${HL} cm long, its left end on a steady heat source while the rest is cold. After ${hTime} seconds, two predictions: how far the heat will have travelled, and exactly what percentage of the source's heat the midpoint temperature will be. The distribution is a gradual erfc profile, not a sharp step.`)}</p>
   ${givensPanel(compare?[["المادتان","The two materials",["نحاس فوق وحديد تحت","Copper on top, iron below"]],["الانتشارية الحرارية للنحاس α","Thermal diffusivity of copper α","1.11 cm²/s"],["الانتشارية الحرارية للحديد α","Thermal diffusivity of iron α","0.23 cm²/s"],["الموصلية الحرارية k","Thermal conductivity k",["نحاس 400 — حديد 80 W/m·K","Copper 400 — iron 80 W/m·K"]],["طول كل قضيب","Each rod's length",HL+" cm"],["زمن التسخين","Heating time",hTime+" s"],["تعريف «الجبهة»","Definition of the 'front'",["النقطة اللي الحرارة عندها ٢٠٪ من حرارة المصدر","The point where the temperature is 20% of the source's"]]]:[["مادة القضيب","Rod material",[mA[1],mA[2]]],["الانتشارية الحرارية α للمادة","Thermal diffusivity α of the material",NV(mA[0])+" cm²/s"],["الموصلية الحرارية k","Thermal conductivity k",mA[3]+" W/m·K"],["طول القضيب","Rod length",HL+" cm"],["زمن التسخين","Heating time",hTime+" s"],["حرارة الطرف المسخّن","Hot-end temperature",["ثابتة = ١٠٠٪ (المرجع)","Constant = 100% (the reference)"]],["تعريف «الجبهة»","Definition of the 'front'",["النقطة اللي الحرارة عندها ٢٠٪ من حرارة المصدر","The point where the temperature is 20% of the source's"]]])}
   <canvas class="sim" id="cv" width="640" height="${compare?300:230}"></canvas>
   <label class="lbl" for="rg">${compare?T("تقديرك ١: جبهة الحرارة في النحاس هتوصل لفين؟","Prediction 1: how far will the heat front in the copper reach?"):T("تقديرك ١: جبهة الحرارة هتوصل لفين؟","Prediction 1: how far will the heat front reach?")} <b id="gv"></b></label>
   <input type="range" id="rg" class="unplaced" min="0" max="100" value="0">
   <label class="lbl" for="rg2">${T("تقديرك ٢: حرارة منتصف القضيب","Prediction 2: the rod's midpoint temperature")}${compare?T(" (النحاس)"," (copper)"):""}${T(" كنسبة من حرارة النار:"," as a percentage of the flame's heat:")} <b id="gv2"></b></label>
   <input type="range" id="rg2" class="unplaced" min="0" max="100" value="0">
   <button class="btn primary block" id="cf" style="margin-top:12px" disabled>${T("أكّد وشغّل التسخين","Confirm and start heating")}</button>${feedbackBox()}`;
  const ctx=$("#cv").getContext("2d"),H=compare?300:230;
  function rod(y,sCm,label,revealTemp){
    const x0=70,x1=600;
    for(let x=x0;x<x1;x+=6){const p=(x-x0)/(x1-x0);
      const t=erfc((p*HL)/(2*Math.max(sCm,.35))); // the diffusion profile itself — the same erfc the truths are computed from
      ctx.fillStyle=t<=0.05?"#5b6d77":`rgb(${200+Math.round(55*t)},${Math.round(160*(1-t))},40)`;
      ctx.fillRect(x,y,6,26);}
    ctx.strokeStyle=C_INK;ctx.strokeRect(x0,y,x1-x0,26);
    /* the material label sits ABOVE the rod's hot end — beside the rod
       it would be painted over by the flame block at the rod's start */
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="left";ctx.fillText(label,x0-26,y-10);
    ctx.fillStyle="rgba(224,60,0,.9)";ctx.fillRect(x0-26,y-2,16,30);
    // midpoint tick
    const mx=x0+(x1-x0)*.5;
    ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(mx,y-6);ctx.lineTo(mx,y+32);ctx.stroke();
    ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("المنتصف","Midpoint"),mx,y+48);
    if(revealTemp!=null){ctx.fillStyle=C_GOOD;ctx.font="bold 12px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(T("حرارته: ","Its temperature: ")+revealTemp+T("٪","%"),mx,y-12);}
  }
  function draw(frontC,frontI,reveal){
    ctx.clearRect(0,0,640,H);
    if(compare){rod(70,frontC,T("نحاس","Copper"),reveal?trueMid:null);rod(180,frontI,T("حديد","Iron"),null);
      ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";ctx.fillText(T("نفس النار، نفس الزمن — مين يسرّب الحرارة أبعد، والمنتصف سخن قد إيه؟","Same flame, same time — who leaks heat farther, and how hot did the midpoint get?"),632,34);}
    else{rod(96,frontC,T("معدن","Metal"),reveal?trueMid:null);
      ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
      ctx.fillText(T("الأحمر = سخن جدًا، والرمادي = لسه بارد. الحرارة بتسرح تدريجيًا مش بتقفز.","Red = very hot, grey = still cold. Heat creeps gradually — it does not jump."),632,40);
      ctx.fillText(T("والخط الأبيض عند المنتصف — حرارته هي تقديرك التاني.","The white line at the midpoint — its temperature is your second prediction."),632,62);}
    if(!running&&guess!=null){ctx.fillStyle=C_BLUE;ctx.fillRect(70+530*guess/100-2,compare?44:70,4,compare?196:110);ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("توقع الجبهة","Front prediction"),70+530*guess/100,compare?38:64);}
    if(!running&&guessMid!=null){ctx.fillStyle=C_BLUE;ctx.font="bold 12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("توقع حرارة المنتصف: ","Midpoint prediction: ")+AR(guessMid)+"٪",335,compare?58:84);}
  }
  function heatReady(){const ok=guess!=null&&guessMid!=null;const b=$("#cf");if(b&&!running)b.disabled=!ok;}
  const drawT=rafCall(()=>draw(1.1,1.1,false));
  const upd=()=>{$("#gv").textContent=guess==null?T("اسحب على الرسم أو هنا لوضع علامتك","Drag on the scene or here to place your mark"):AR(guess)+T("٪ من طول القضيب","% of the rod's length");$("#gv2").textContent=guessMid==null?T("اسحب على الرسم أو هنا لوضع علامتك","Drag on the scene or here to place your mark"):AR(guessMid)+"٪";if(guess!=null)$("#rg").classList.remove("unplaced");if(guessMid!=null)$("#rg2").classList.remove("unplaced");drawT();heatReady();};
  $("#rg").addEventListener("input",e=>{guess=+e.target.value;upd();});
  $("#rg2").addEventListener("input",e=>{guessMid=+e.target.value;upd();});
  upd();
  sceneDrag($("#cv"),{get:()=>guess,set:v=>{guess=Math.round(v);$("#rg").value=guess;upd();},min:0,max:100,off:()=>running});
  $("#cf").onclick=()=>{
    if(running)return;
    running=true;setPhase("run");$("#cf").disabled=true;$("#rg").disabled=true;$("#rg2").disabled=true;
    const t0=performance.now();
    const step=t=>{const a=clamp((t-t0)/runMs(2000),0,1);draw(sA*Math.sqrt(a),sB*Math.sqrt(a),a>=1); // the profile grows with √(αt): each rod's diffusion length scales with √time, so the iron/copper front ratio √(α_Fe/α_Cu) ≈ 0.46 emerges from the model itself
      if(a<1)window.__raf=requestAnimationFrame(step);
      else{const frontSc=scoreFromErr(Math.abs(guess/100-trueFront));
        const midSc=scoreFromErr(Math.abs(guessMid-trueMid)/100);
        let sc=Math.round(frontSc*.6+midSc*.4);
        const fPct=Math.round(trueFront*100),fErr=guess-fPct,mErr=guessMid-trueMid;
        const dirH=(fErr>10?T("قدّرت الجبهة أبعد من الحقيقة: الحرارة بتنتشر بجذر الزمن والمسافة (√(αt))، وكل ما بعُدت عن المصدر انحدر التوزيع أسرع — الجبهة بتتباطأ وهي ماشية.","You placed the front farther than the truth: heat spreads with the square root of time and distance (√(αt)), and the farther from the source, the steeper the profile falls — the front keeps slowing as it goes."):fErr<-10?T("قدّرت الجبهة أقرب من الحقيقة: الانتشارية الحرارية للمادة دي عالية، فطول الانتشار √(αt) كبير والجبهة وصلت أبعد مما يوحي به الزمن القصير نسبيًا.","You placed the front closer than the truth: this material's thermal diffusivity is high, so the diffusion length √(αt) is large and the front reached farther than the relatively short time suggests."):"")+(mErr>10?T(" وقدّرت حرارة المنتصف أعلى من الحقيقة: المنتصف بعيد عن المصدر بما يكفي إن توزيع erfc يكون نزل عنده جامد — قرب الجبهة لا يعني إن المنتصف سخن بنفس القدر."," And you overestimated the midpoint temperature: the midpoint is far enough from the source that the erfc profile has fallen steeply there — a near front does not mean the midpoint heated up as much."):mErr<-10?T(" وقدّرت حرارة المنتصف أقل من الحقيقة: التوزيع تدريجي، فالمنتصف بياخد نصيبًا حقيقيًا من الحرارة قبل ما الجبهة تعدّيه."," And you underestimated the midpoint temperature: the profile is gradual, so the midpoint receives a real share of the heat before the front passes it."):"")+((Math.abs(fErr)<=10&&Math.abs(mErr)<=10)?T("تقديراك قريبان لأنك ربطت موضع الجبهة بحرارة المنتصف من نفس التوزيع — ده هو الفهم الحراري الصح.","Both estimates were close because you linked the front's position and the midpoint's temperature through the same profile — that is sound thermal judgment."):"");
        let ex=T(`<b>ليه؟</b> طول الانتشار الحراري √(αt) = √(${NV(mA[0])} × ${hTime}) ≈ ${NV(sA,1)} سم. الجبهة (النقطة اللي الحرارة عندها ٢٠٪ من المصدر) بتقف عند 1.81 × طول الانتشار ≈ ${NV(trueFront*HL,1)} سم = <b>${fPct}٪</b> من القضيب (تقديرك ${guess}٪)، وحرارة المنتصف من نفس التوزيع: erfc(${NV(HL/2,0)} ÷ (2 × ${NV(sA,1)})) ≈ <b>${trueMid}٪</b> (تقديرك ${guessMid}٪). ${dirH}`,`<b>Why?</b> The thermal diffusion length √(αt) = √(${NV(mA[0])} × ${hTime}) ≈ ${NV(sA,1)} cm. The front (the point where the temperature is 20% of the source's) stands at 1.81 × the diffusion length ≈ ${NV(trueFront*HL,1)} cm = <b>${fPct}%</b> of the rod (your prediction ${guess}%), and the midpoint temperature from the same profile: erfc(${NV(HL/2,0)} ÷ (2 × ${NV(sA,1)})) ≈ <b>${trueMid}%</b> (your prediction ${guessMid}%). ${dirH}`);
        if(compare){
          ex=T(`<b>ليه؟</b> بنفس الزمن ${hTime} ثانية: طول انتشار النحاس √(${NV(mA[0])} × ${hTime}) ≈ ${NV(sA,1)} سم فجبهته عند <b>${fPct}٪</b> (تقديرك ${guess}٪)، أما الحديد فانتشاريته 0.23 بس فطول انتشاره ${NV(sB,1)} سم وجبهته عند ${Math.round(trueFrontB*100)}٪ — النسبة بين الجبهتين = √(α_حديد/α_نحاس) ≈ 0.46، لأن الجبهة بتتقدم مع جذر الانتشارية. وحرارة منتصف النحاس من توزيع erfc ≈ <b>${trueMid}٪</b> (تقديرك ${guessMid}٪). ${dirH}`,`<b>Why?</b> In the same ${hTime} seconds: copper's diffusion length √(${NV(mA[0])} × ${hTime}) ≈ ${NV(sA,1)} cm, so its front is at <b>${fPct}%</b> (your prediction ${guess}%), while iron's diffusivity is only 0.23, so its diffusion length is ${NV(sB,1)} cm and its front is at ${Math.round(trueFrontB*100)}% — the ratio of the fronts = √(α_iron/α_copper) ≈ 0.46, because the front advances with the square root of the diffusivity. And copper's midpoint temperature from the erfc profile ≈ <b>${trueMid}%</b> (your prediction ${guessMid}%). ${dirH}`);}
        completeExp(exp,sc,ex);}};
    window.__raf=requestAnimationFrame(step);};
}

/* ---- CIRCUIT engine (#11,#12): two rounds with different values ---- */
function startCircuit(exp){
  const parallel=!!exp.parallel;
  function pickCfg(){for(let k=0;k<60;k++){const V=[6,9,12][ri(0,2)],R=[3,4,6,8,12][ri(0,4)];const I=V/(parallel?R/2:R);if(I>=0.75&&I<=4.2)return{V,R};}return{V:9,R:6};}
  const cfgs=[pickCfg(),pickCfg()];
  if(cfgs[1].V===cfgs[0].V&&cfgs[1].R===cfgs[0].R)cfgs[1]=pickCfg();
  const scores=[],log=[];let idx=0;
  function renderRound(){
    const V=cfgs[idx].V,R=cfgs[idx].R;
    const Req=parallel?R/2:R,I=V/Req;
    let guess=null,running=false; // NO preset mark
    $("#expStage").innerHTML=`
     <div class="row between"><span class="chip">${LANG==="en"?("Round "+AR(idx+1)+" of 2"):("الجولة "+AR(idx+1)+" من ٢")}</span>${scores.length?`<span class="small">${T("نتيجة الجولة الأولى:","First round result:")} <b>${AR(scores[0])} / 100</b></span>`:`<span class="small">${T("جولتين بقيم مختلفة لنفس الدايرة","Two rounds with different values for the same circuit")}</span>`}</div>
     <p class="small" style="margin-top:8px">${LANG==="en"?`A battery of <b>${AR(V)} volts</b> and a resistance of <b>${AR(R)} ohms</b>${parallel?" — the two lamps are connected in parallel (the second branch is drawn in the middle), so the equivalent resistance is half of one branch's":""}. The ammeter is covered — guess the total current before we reveal it, and use the lamp's brightness and the electrons' speed as your eye's reference after the reveal.`:`بطارية <b>${AR(V)} فولت</b> ومقاومة <b>${AR(R)} أوم</b>${parallel?" — والمصباحان متصلان على التوازي (الفرع التاني مرسوم في النص)، فالمقاومة المكافئة نصّ مقاومة الفرع الواحد":""}. الأميتر متغطي — قدّر التيار الكلي قبل ما نكشفه، وخد سطوع المصباح وسرعة الإلكترونات مرجعًا لعينك بعد الكشف.`}</p>
     ${givensPanel([["جهد البطارية","Battery voltage",ND(V)+" V"],["المقاومة","Resistance",ND(R)+" Ω"+(parallel?T(" — لكل فرع"," — per branch"):"")],["التوصيل","Connection",parallel?["مصباحان على التوازي","Two lamps in parallel"]:["مصباح واحد","One lamp"]],["القانون الحاكم","The governing law","I = V ÷ R_eq"]])}
     <canvas class="sim" id="cv" width="640" height="250"></canvas>
     <label class="lbl" for="rg">${T("تقديرك للتيار الكلي:","Your prediction of the total current:")} <b id="gv"></b></label>
     <input type="range" id="rg" class="unplaced" min="0" max="5" step="0.05" value="0">
     <div class="rangescale"><b>0</b><span class="du">${T("أمبير (A) — مدى الأميتر في هذه التجربة","amperes (A) — the ammeter's range in this experiment")}</span><b>5</b></div>
     <button class="btn primary block" id="cf" disabled>${T("أكّد ووصّل الدايرة","Confirm and connect the circuit")}</button>
     <div class="feedback" id="roundFb"></div>${feedbackBox()}`;
    const ctx=$("#cv").getContext("2d");
    function lamp(x,y,r,bright){
      ctx.fillStyle=`rgba(245,197,66,${bright})`;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
      ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();
      ctx.beginPath();ctx.moveTo(x-r*.6,y+r*.6);ctx.lineTo(x+r*.6,y-r*.6);ctx.moveTo(x-r*.6,y-r*.6);ctx.lineTo(x+r*.6,y+r*.6);ctx.stroke();
    }
    function draw(t,on){
      ctx.clearRect(0,0,640,250);
      /* component values as bold dark tags ON the devices themselves — the eye
         reads the battery's voltage and the resistor's value off the drawing,
         so the estimate is Ohm's-law reasoning, not a blind drag */
      const tag=(cx,cy,txt)=>{ctx.font="bold 14px 'IBM Plex Sans Arabic',sans-serif";const tw=ctx.measureText(txt).width+20,hh=25,x=cx-tw/2,y=cy-hh/2,r=12;ctx.fillStyle="#22303a";ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+tw,y,x+tw,y+hh,r);ctx.arcTo(x+tw,y+hh,x,y+hh,r);ctx.arcTo(x,y+hh,x,y,r);ctx.arcTo(x,y,x+tw,y,r);ctx.closePath();ctx.fill();ctx.fillStyle="#fff";ctx.textAlign="center";ctx.fillText(txt,cx,cy+5);ctx.fillStyle=C_INK;};
      ctx.strokeStyle=C_INK;ctx.lineWidth=3;ctx.strokeRect(70,45,500,150);
      if(parallel){ctx.beginPath();ctx.moveTo(430,45);ctx.lineTo(430,195);ctx.stroke();}
      ctx.fillStyle=C_INK;ctx.fillRect(60,100,8,50);ctx.fillRect(82,112,5,26);
      ctx.font="bold 15px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText("+",52,112);
      tag(74,212,V+" V");
      ctx.strokeStyle=C_RED;ctx.lineWidth=3;ctx.beginPath();
      let zx=250;ctx.moveTo(zx,45);for(let i=0;i<6;i++){ctx.lineTo(zx+12,45+(i%2?14:-14));zx+=24;}ctx.lineTo(zx,45);ctx.stroke();
      tag(322,20,"R = "+R+" Ω");
      ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
      const bright=on?clamp(I/4,0.1,1):0.06;
      lamp(570,120,24,bright);
      if(parallel)lamp(430,120,20,bright);
      ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(parallel?T("مصباحان على التوازي","Two lamps in parallel"):T("مصباح","Lamp"),parallel?500:570,215);
      ctx.fillStyle="#fff";ctx.strokeStyle=C_INK;ctx.lineWidth=3;ctx.beginPath();ctx.arc(150,195,24,0,7);ctx.fill();ctx.stroke();
      ctx.fillStyle=C_INK;ctx.font="bold 15px 'IBM Plex Sans Arabic',sans-serif";
      ctx.fillText(on?I.toFixed(2)+" A":(LANG==="en"?"?":"؟"),150,200);ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(T("أميتر — التيار الكلي","Ammeter — total current"),150,232);
      if(on){ctx.fillStyle=C_TEAL;const sp=I*30;
        for(let i=0;i<10;i++){const p=((t*sp+i*64)%500);ctx.beginPath();ctx.arc(70+p,45,3.5,0,7);ctx.fill();}}
    }
    const drawT=rafCall(()=>draw(0,false));
    const upd=()=>{$("#gv").textContent=guess==null?T("اسحب على الرسم أو هنا لوضع علامتك","Drag on the scene or here to place your mark"):guess.toFixed(2)+T(" أمبير"," A");if(guess!=null){$("#rg").classList.remove("unplaced");$("#cf").disabled=false;}drawT();};
    $("#rg").addEventListener("input",e=>{guess=+e.target.value;upd();});
    upd();
    sceneDrag($("#cv"),{get:()=>guess,set:v=>{guess=Math.round(v/0.05)*0.05;$("#rg").value=guess;upd();},min:0,max:5,off:()=>running});
    $("#cf").onclick=()=>{
      if(running)return;running=true;setPhase("run");$("#cf").disabled=true;$("#rg").disabled=true;
      guess=+guess.toFixed(2); /* the value shown is the value scored: the readout prints toFixed(2) */
      const t0=performance.now();
      const step=t=>{draw((t-t0)/1000,true);if(t-t0<1600)window.__raf=requestAnimationFrame(step);
        else{const sc=scoreFromErr(Math.abs(guess-I)/5);scores.push(sc);
          const whyC=(parallel&&Math.abs(guess-V/R)<Math.abs(guess-I)*0.7)?T("يبدو إنك استخدمت مقاومة فرع واحد ("+R+" Ω) — لكن على التوازي المقاومة المكافئة بتنقص للنص ("+NV(Req)+" Ω) لأن التيار بيلاقي طريقين، فالتيار الكلي أكبر من حساب الفرع الواحد.","It looks like you used one branch's resistance ("+R+" Ω) — but in parallel the equivalent resistance halves ("+NV(Req)+" Ω) because the current finds two paths, so the total current is larger than the single-branch calculation."):guess>I*1.2?T("تقديرك أكبر من الحقيقة: التيار = الجهد ÷ المقاومة المكافئة بالظبط — جهد "+V+" V على "+NV(Req)+" Ω لا يمكن يعطي أكتر من "+I.toFixed(2)+" A.","Your estimate was higher than the truth: the current = voltage ÷ equivalent resistance exactly — "+V+" V across "+NV(Req)+" Ω can never give more than "+I.toFixed(2)+" A."):guess<I*0.8?T("تقديرك أصغر من الحقيقة: المقاومة المكافئة هنا "+NV(Req)+" Ω بس، فالتيار "+I.toFixed(2)+" A — أكبر مما يوحي به جهد البطارية وحده.","Your estimate was lower than the truth: the equivalent resistance here is only "+NV(Req)+" Ω, so the current is "+I.toFixed(2)+" A — larger than the battery voltage alone suggests."):T("تقديرك قريب — طبّقت قانون أوم على المقاومة المكافئة صح.","Your estimate was close — you applied Ohm's law to the equivalent resistance correctly.");
          log.push("• "+(LANG==="en"?("Round "+AR(idx+1)+": "+AR(V)+" volts ÷ "+AR(Req)+" ohms = <b>"+I.toFixed(2)+" A</b> — your prediction was "+guess.toFixed(2)+" A ("+AR(sc)+"/100)"):("الجولة "+AR(idx+1)+": "+AR(V)+" فولت ÷ "+AR(Req)+" أوم = <b>"+I.toFixed(2)+" أمبير</b> — تقديرك كان "+guess.toFixed(2)+" أمبير ("+AR(sc)+"/100)"))+"<br>↳ "+(LANG==="en"?"Why? ":"ليه؟ ")+whyC);
          if(idx<1){
            const fb=$("#roundFb");fb.className="feedback show "+(sc>=60?"good":"bad");
            fb.innerHTML=LANG==="en"?`<b>Round result: ${AR(sc)} / 100</b> — the true current is <b>${I.toFixed(2)} A</b> (Ohm's law: ${AR(V)} ÷ ${AR(Req)}). Look at the brightness and the electrons' speed and connect them to the number — the next round has different values.<p style="margin-top:6px"><b>Why?</b> ${whyC}</p><button class="btn primary block" id="nxBtn" style="margin-top:10px">Second round</button>`:`<b>نتيجة الجولة: ${AR(sc)} / 100</b> — التيار الحقيقي <b>${I.toFixed(2)} أمبير</b> (قانون أوم: ${AR(V)} ÷ ${AR(Req)}). بص على السطوع وسرعة الإلكترونات واربطهم بالرقم — الجولة الجاية بقيم مختلفة.<p style="margin-top:6px"><b>ليه؟</b> ${whyC}</p><button class="btn primary block" id="nxBtn" style="margin-top:10px">الجولة التانية</button>`;
            $("#nxBtn").onclick=()=>{idx++;renderRound();};
            fb.scrollIntoView({behavior:"smooth",block:"center"});
          }else{
            const avg=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length);
            completeExp(exp,avg,log.join("<br>")+"<br>"+(LANG==="en"?("Your average <b>"+AR(avg)+" / 100</b>. One Ohm's law — but what was trained here is connecting your eye between the current's value and its visible effect — brightness and drift speed — without calculating from zero every time."):("متوسطك <b>"+AR(avg)+" / 100</b>. قانون أوم واحد، لكن اللي اتدرّب هنا هو ربط عينك بين قيمة التيار وأثره المرئي — سطوع وسرعة حركة — من غير ما تحسب كل مرة من الصفر.")));
          }}};
      window.__raf=requestAnimationFrame(step);};
  }
  renderRound();
}
