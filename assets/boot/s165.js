
"use strict";
/* ================= EXP 41: GEIGER COUNTER (gm2) =================
   (Nuclear Round N1 rebuild; the shared paradigm comment, the
   registration proof and the declared changes stand at the head
   of the Exp 36 block above. The shipped model helpers gmRate,
   gmCountAt, gmShutTarget and gmShutPos and the constants
   LAB_GM are reused unchanged; b.B, b.K and b.bg are always
   synced to the source in use, so the one shipped gmRate source
   serves the scene, the counter and every row.) */
/* The ONE reading geometry of the rebuilt Exp 41 bench: the
   rail origin (the tube window, d = 0), the pixels per
   centimetre and the rail height in the 720x640 workspace,
   plus the enlarged strip's pixels per centimetre. The scene
   drawing (rail, carriage, strip), the drag pointer
   conversion and the distance window all read these same
   numbers, so the distance the hand draws is the distance
   the window shows and the record stamps. */
const GM2_GEO={x0:150,pxPerCm:10.4,y:330,stripPx:30,W:720,H:640};
function gm2Sample(b){return b.samples[b.ix||0];}
function gm2WatchT(session){return session.sw?Math.round(session.sw.value()*10)/10:0;}
function gm2Count(session){
  const b=session.bench;
  if(!b.power||b.shutMove)return 0;
  return gmCountAt(b,gm2WatchT(session));
}
function gm2Extract(smp){
  const rows=smp.rows;
  const distinct=new Set(rows.map(r=>r.d)).size;
  const r15=rows.find(r=>r.d===15),r30=rows.find(r=>r.d===30);
  const hasFar=rows.some(r=>r.d>=35);
  const miss=[];
  if(!smp.bg)miss.push({k:"bg"});
  if(distinct<5)miss.push({k:"n",v:distinct});
  if(!r15)miss.push({k:"d15"});
  if(!r30)miss.push({k:"d30"});
  if(!hasFar)miss.push({k:"far"});
  if(miss.length)return {ok:false,miss:miss,distinct:distinct};
  const pts=rows.map(r=>({x:1000/(r.d*r.d),y:r.rate}));
  const fit=labFit(pts,"x","y");
  if(!fit)return {ok:false,miss:[{k:"fit"}],distinct:distinct};
  const kHat=fit.slope*1000;
  const errS=Math.abs(kHat-smp.K)/smp.K*100;
  const ratioHat=r15.rate/r30.rate;
  const errR=Math.abs(ratioHat-LAB_GM.RATIO)/LAB_GM.RATIO*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(errS+errR)/2)));
  return {ok:true,distinct:distinct,pts:pts,fit:fit,kHat:kHat,errS:errS,ratioHat:ratioHat,errR:errR,score:score};
}
function gm2SceneInner(b){
  const G=GM2_GEO;
  const sx=G.x0+G.pxPerCm*b.d,pos=gmShutPos(b);
  const names=["A","B","C"];
  /* ----- sources tray (top left) ----- */
  let tray=`<rect x="14" y="14" width="300" height="118" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="36">${T("مصادر كوبالت 60 (المس مصدرًا لتركيبه)","COBALT-60 SOURCES (tap a source to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const y=44+i*28,sel=i===(b.ix||0),ex=gm2Extract(ss);
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="var(--amber)" opacity="${sel?0.22:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
    if(b.kbd==="s"+i)tray+=`<rect x="19" y="${y-3}" width="290" height="31" rx="9" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    tray+=`<circle cx="38" cy="${y+12.5}" r="6" fill="#f59e0b" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="50" y="${y+17}">Source ${names[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="298" y="${y+17}" text-anchor="end">${sel?T("قيد القياس الآن","IN USE NOW"):ex.ok?T("مكتملة ✓","COMPLETE ✓"):ss.bg?T("صفوف ","ROWS ")+ss.rows.length:T("لا خلفية بعد","NO BACKGROUND YET")}</text>`;
  });
  /* ----- counter unit (top right) with its power rocker ----- */
  const lamp=!b.power?"#475569":"#57e389";
  const shutTxt=b.shutMove?T("المصراع يتحرك","SHUTTER MOVING"):(gmShutTarget(b)===1?T("المصراع مفتوح","SHUTTER OPEN"):T("المصراع مغلق","SHUTTER CLOSED"));
  let unit=`<rect class="b13-body" x="330" y="14" width="376" height="118" rx="10"/>
   <rect class="b13-shade" x="330" y="14" width="376" height="16" rx="10"/>
   ${b14Screw(342,26)}${b14Screw(694,26)}
   <text class="ins-num-sm" x="518" y="27" text-anchor="middle">GEIGER COUNTER</text>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="#0b1a21"/>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text x="455" y="76" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:24px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?(b.shutMove?"---":GM2_COUNT_TXT):"---"}</text>
   <text x="556" y="76" text-anchor="end" style="fill:#9fd8bb;font-size:9px;font-weight:700">cts</text>
   <circle cx="360" cy="108" r="5" fill="${lamp}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="372" y="112">${!b.power?"OFF":"READY"}</text>
   <text class="ins-num" x="486" y="112" text-anchor="middle">${shutTxt}</text>
   <rect x="580" y="44" width="112" height="62" rx="8" fill="var(--surface)" stroke="${b.kbd==="pwr"?"#0d9488":"var(--line)"}" stroke-width="${b.kbd==="pwr"?2:1.2}" ${b.kbd==="pwr"?"stroke-dasharray=\"5 4\"":""}/>
   <rect x="592" y="54" width="88" height="26" rx="6" fill="${b.power?"#57e389":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="636" y="71" text-anchor="middle">${b.power?"ON":"OFF"}</text>
   <text class="ins-num-sm" x="636" y="98" text-anchor="middle">${T("مفتاح الطاقة (المسه)","POWER (tap it)")}</text>`;
  /* ----- GM tube ----- */
  let tube=`<rect class="ins-metal" x="30" y="392" width="96" height="8" rx="2"/>
   ${b14Screw(38,396)}${b14Screw(118,396)}
   <rect class="ins-metal" x="52" y="330" width="6" height="62"/>
   <rect class="ins-metal" x="98" y="330" width="6" height="62"/>
   <rect class="b13-body" x="34" y="282" width="76" height="50" rx="16"/>
   <rect class="b13-shade" x="34" y="282" width="76" height="14" rx="7"/>
   ${b14Screw(44,292)}${b14Screw(100,292)}
   <rect class="ins-metal" x="48" y="296" width="48" height="22" rx="8"/>
   <rect x="50" y="300" width="44" height="14" rx="7" fill="#fbbf24" opacity="${b.power?0.5:0.14}"/>
   <rect class="ins-metal" x="108" y="292" width="8" height="30" rx="2"/>
   <rect x="114" y="295" width="6" height="24" rx="3" fill="#fbbf24" opacity="${b.power?(0.3+0.45*pos).toFixed(2):0.12}"/>
   <path d="M72 332 C 72 380, 130 372, 170 396 C 200 414, 260 420, 320 420" fill="none" stroke="var(--ink)" stroke-width="1.8" opacity="0.45"/>
   <text class="ins-num-sm" x="72" y="270" text-anchor="middle">${T("أنبوبة جايجر مولر","GM tube")}</text>
   <text class="ins-num-sm" x="150" y="300" text-anchor="middle">${T("النافذة: صفر المسافة","window: distance zero")}</text>`;
  /* ----- rail with centimetre scale ----- */
  let ticks="";
  for(let cm=0;cm<=50;cm+=1){
    const x=G.x0+cm*G.pxPerCm;
    if(cm%5===0){
      ticks+=`<line x1="${x.toFixed(1)}" y1="${G.y}" x2="${x.toFixed(1)}" y2="${G.y+(cm%10===0?13:9)}" class="${cm%10===0?"ins-tick-l":"ins-tick"}"/>`;
      if(cm%10===0)ticks+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="${G.y+30}" text-anchor="middle">${cm}</text>`;
    }
  }
  let rail=`<rect class="ins-metal" x="${G.x0-6}" y="${G.y}" width="${(50*G.pxPerCm+12).toFixed(1)}" height="8" rx="2"/>
   ${ticks}
   <text class="ins-num-sm" x="410" y="${G.y+52}" text-anchor="middle">${T("قضيب مدرج (سم) من نافذة الأنبوبة","Graduated rail (cm) from the tube window")}</text>`;
  /* ----- rays, carriage, source and shutter ----- */
  let rays="";
  if(b.power&&pos>0.03){
    for(let i=0;i<5;i++){
      const y1=292+i*6,y2=298+i*4.5;
      rays+=`<line x1="${(sx-14).toFixed(1)}" y1="${y1.toFixed(1)}" x2="122" y2="${y2.toFixed(1)}" stroke="#fbbf24" stroke-width="1.7" opacity="${(0.55*pos).toFixed(2)}" stroke-dasharray="3 4"/>`;
    }
  }
  const covTop=238-52*pos;
  let car=`${rays}
   <rect class="ins-metal" x="${(sx-26).toFixed(1)}" y="196" width="4" height="128"/>
   <rect class="ins-metal" x="${(sx+22).toFixed(1)}" y="196" width="4" height="128"/>
   <rect class="ins-metal" x="${(sx-30).toFixed(1)}" y="192" width="60" height="6" rx="2"/>
   <rect class="ins-metal" x="${(sx-24).toFixed(1)}" y="318" width="48" height="10" rx="3"/>
   <circle cx="${(sx-15).toFixed(1)}" cy="${G.y+4}" r="4" class="ins-hub"/>
   <circle cx="${(sx+15).toFixed(1)}" cy="${G.y+4}" r="4" class="ins-hub"/>
   <line x1="${sx.toFixed(1)}" y1="318" x2="${sx.toFixed(1)}" y2="${G.y+2}" stroke="var(--amber)" stroke-width="2.4"/>
   <rect class="ins-metal" x="${(sx-3.5).toFixed(1)}" y="290" width="7" height="30"/>
   <rect x="${(sx-11).toFixed(1)}" y="268" width="22" height="25" rx="4" fill="#f59e0b" stroke="var(--ink)" stroke-width="1.4"/>
   <circle cx="${sx.toFixed(1)}" cy="280.5" r="5" fill="#b45309"/>
   <text x="${sx.toFixed(1)}" y="262" text-anchor="middle" font-size="9" fill="var(--ink)">Co-60</text>
   ${b.kbd==="carriage"?`<rect x="${(sx-36).toFixed(1)}" y="188" width="72" height="146" rx="8" fill="none" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="6 4"/>`:""}
   <g>
     <rect x="${(sx-9).toFixed(1)}" y="${(covTop-8).toFixed(1)}" width="18" height="8" rx="3" class="ins-metal"/>
     <rect x="${(sx-23).toFixed(1)}" y="${covTop.toFixed(1)}" width="46" height="56" rx="3" fill="#6b7280" stroke="${b.kbd==="shutter"?"#0d9488":"var(--ink)"}" stroke-width="${b.kbd==="shutter"?2.2:1.4}" ${b.kbd==="shutter"?"stroke-dasharray=\"6 4\"":""}/>
     <rect x="${(sx-23).toFixed(1)}" y="${covTop.toFixed(1)}" width="46" height="10" rx="3" fill="#4b5563" opacity="0.65"/>
     <text x="${sx.toFixed(1)}" y="${(covTop+36).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#f3f4f6">Pb</text>
   </g>
   <text class="ins-num-sm" x="${sx.toFixed(1)}" y="182" text-anchor="middle">${T("العربة والمصراع: اسحب العربة، والمس غطاء الرصاص","carriage and shutter: drag the carriage, tap the lead cover")}</text>`;
  /* ----- enlarged strip, distance window and fine pads ----- */
  let strip="";
  const d0=Math.max(0,Math.min(50,b.d-10)),d1=Math.min(50,b.d+10);
  for(let cm=d0;cm<=d1;cm++){
    const x=360+(cm-b.d)*G.stripPx;
    strip+=`<line x1="${x}" y1="452" x2="${x}" y2="${cm%5===0?474:466}" class="${cm%5===0?"ins-tick-l":"ins-tick"}"/>`;
    if(cm%5===0)strip+=`<text class="ins-num-sm" x="${x}" y="490" text-anchor="middle">${cm}</text>`;
  }
  let pads=`<text class="ins-num-sm" x="40" y="444">${T("شريط مكبر حول المسافة الواقفة (سم)","Enlarged strip around the standing distance (cm)")}</text>
   <rect x="52" y="446" width="616" height="52" rx="6" fill="var(--surface)" stroke="var(--line)"/>
   ${strip}
   <polygon points="352,446 368,446 360,438" fill="var(--amber)"/>
   <line x1="360" y1="446" x2="360" y2="498" stroke="var(--amber)" stroke-width="1.8"/>
   <rect x="330" y="512" width="200" height="60" rx="8" fill="#0b1a21"/>
   <rect x="330" y="512" width="200" height="60" rx="8" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text x="430" y="536" text-anchor="middle" style="fill:#9fd8bb;font-size:9px;font-weight:700">DISTANCE · d</text>
   <text x="430" y="562" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:19px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">d = ${b.d} cm</text>
   <rect x="544" y="512" width="76" height="60" rx="8" fill="var(--surface)" stroke="${b.kbd==="padM"?"#0d9488":"var(--line)"}" stroke-width="${b.kbd==="padM"?2:1.2}" ${b.kbd==="padM"?"stroke-dasharray=\"5 4\"":""}/>
   <text class="ins-num" x="582" y="549" text-anchor="middle" dir="ltr">− 1 cm</text>
   <rect x="628" y="512" width="76" height="60" rx="8" fill="var(--surface)" stroke="${b.kbd==="padP"?"#0d9488":"var(--line)"}" stroke-width="${b.kbd==="padP"?2:1.2}" ${b.kbd==="padP"?"stroke-dasharray=\"5 4\"":""}/>
   <text class="ins-num" x="666" y="549" text-anchor="middle" dir="ltr">+ 1 cm</text>
   <text class="ins-num-sm" x="624" y="590" text-anchor="middle">${T("وسادتا خطوة السنتيمتر: كل ضغطة 1 سم عند الضغط نفسه","Centimetre step pads: one tap is 1 cm, at the press itself")}</text>
   <text class="ins-lc" x="165" y="544" text-anchor="middle">${T("المسافة الواقفة على القضيب لأقرب سنتيمتر واحد","The standing distance on the rail, to the nearest 1 cm")}</text>
   <text class="ins-lc" x="165" y="564" text-anchor="middle">${T("وهي المسافة التي تُختم على كل صف","is the distance stamped on every row")}</text>
   <rect class="b13-bench" x="0" y="634" width="720" height="6"/>`;
  return tray+unit+tube+rail+car+pads;
}
/* The counter screen text is a module level slot the builder
   refreshes before each scene paint, so the scene drawing and
   the record path read the one gm2Count value. */
let GM2_COUNT_TXT="0";
function buildGm2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  /* Migrate a bench saved by the previous build (one source,
     slider control) into the samples shape: the saved source
     becomes sample 1 with its rows and its measured
     background, and the other two samples carry the remaining
     distinct backgrounds and constants of the generator sets
     paired in set order. */
  if(!Array.isArray(b.samples)){
    const B1=b.B!=null?b.B:LAB_GM.Bset[0],K1=b.K!=null?b.K:LAB_GM.Kset[0];
    const restB=LAB_GM.Bset.filter(v=>v!==B1),restK=LAB_GM.Kset.filter(v=>v!==K1);
    b.samples=[{B:B1,K:K1,bg:b.bg||null,rows:(session.rows||[]).slice()},
      {B:restB[0],K:restK[0],bg:null,rows:[]},
      {B:restB[1],K:restK[1],bg:null,rows:[]}];
    b.ix=0;b.tblOpen=false;b.kbd="carriage";
    if(b.d===undefined)b.d=20;
    if(b.stage===undefined)b.stage=b.samples[0].bg?2:1;
    if(b.shutTo===undefined){b.shutTo=0;b.shutFrom=0;b.shutT0=0;b.shutDur=LAB_GM.SHUT;b.shutMove=false;}
    delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.kbd)b.kbd="carriage";
  if(b.d===undefined)b.d=20;
  const smp0=gm2Sample(b);
  b.B=smp0.B;b.K=smp0.K;b.bg=smp0.bg;
  session.rows=smp0.rows;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_GM.SCALE);
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="gm2State" style="margin:0 0 8px"></p>
   <div class="lab-matrow" style="align-items:center">
     <button type="button" class="lab-chip" id="gm2Stage1"></button>
     <button type="button" class="lab-chip" id="gm2Stage2"></button>
   </div>
   <div class="lab-scene" id="gm2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل عدّاد جايجر: المس مصدرًا على الصينية لتركيبه، والمس مفتاح الطاقة على وحدة العدّاد، واسحب عربة المصدر بيدك على امتداد القضيب المدرج لضبط المسافة بسنتيمترات كاملة أو اضبطها بوسادتي خطوة السنتيمتر بجانب الشريط المكبر، والمس غطاء مصراع الرصاص لفتحه أو إغلاقه على المصدر، واقرأ المسافة الواقفة في نافذة المسافة والعدد على شاشة العدّاد، واستخدم الأسهم الأفقية لاختيار العنصر والرأسية لضبطه والإدخال لتشغيله","The Geiger counter workspace: tap a source on the tray to fit it, tap the power rocker on the counter unit, drag the source carriage by hand along the graduated rail to set the distance in whole centimetres or refine it with the centimetre step pads beside the enlarged strip, tap the lead shutter cover to open or close it over the source, read the standing distance in the distance window and the count on the counter screen, and use the horizontal arrow keys to choose a control, the vertical arrows to adjust it, and Enter to operate it")}"><svg id="gm2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة عدّاد جايجر واقعية: صينية عليها ثلاثة مصادر كوبالت 60، ووحدة عدّاد رقمية بمفتاح طاقة، وأنبوبة جايجر مولر عند صفر قضيب مدرج بالسنتيمتر، وعربة مصدر تُسحب باليد عليها مصراع رصاصي يُلمس، وشريط تدريج مكبر ونافذة مسافة ووسادتا خطوة ±1 سم","A realistic Geiger counter bench: a tray with three cobalt-60 sources, a digital counter unit with a power rocker, a Geiger-Muller tube at the zero of a centimetre graduated rail, a hand dragged source carriage with a tappable lead shutter, an enlarged scale strip, a distance window and ±1 cm step pads")}"></svg></div>
   <div id="gm2Sw" style="margin-top:10px"></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="gm2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="gm2Rec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="gm2Hint"></p>
   <div id="gm2TblPanel" style="display:none"></div>
   <div id="gm2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#gm2Hint");
  const svg=q("#gm2Svg");
  if(session.sw)q("#gm2Sw").appendChild(session.sw.el);
  const names=["A","B","C"];
  const paintScene=()=>{GM2_COUNT_TXT=""+gm2Count(session);if(svg)svg.innerHTML=gm2SceneInner(b);};
  const paintState=()=>{
    const smp=gm2Sample(b),ex=gm2Extract(smp);
    const done=b.samples.filter(ss=>gm2Extract(ss).ok).length;
    const tb=q("#gm2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+smp.rows.length+")";
    const rb=q("#gm2Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :(b.stage===1?T("تسجيل عدّ الخلفية (العدد والزمن)","Record the background count (count and time)")
        :T("تسجيل هذا العدّ (المسافة والعدد الكلي والمعدّل المصحح)","Record this count (distance, total count and corrected rate)"));
    const s1=q("#gm2Stage1"),s2=q("#gm2Stage2");
    if(s1){s1.textContent=T("المرحلة ١: الخلفية (المصراع مغلق)","Stage 1: background (shutter closed)")+(smp.bg?T("، سُجّلت "," , recorded ")+AR(smp.bg.rate.toFixed(1))+T(" عدّ/دقيقة"," counts/min"):"");s1.classList.toggle("on",b.stage===1);s1.classList.toggle("done",!!smp.bg);}
    if(s2){s2.textContent=T("المرحلة ٢: قانون التربيع العكسي (المصراع مفتوح)","Stage 2: the inverse square law (shutter open)");s2.classList.toggle("on",b.stage===2);}
    const stx=q("#gm2State");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("المصدر قيد القياس: ","The source in use: ")+names[b.ix||0]+T(" من 3 على الصينية، خلفيته وثابته مخفيان حتى استخراجه. العربة الآن عند "," of 3 on the tray, its background and constant hidden until its extraction. The carriage now stands at ")+b.d+T(" سم على القضيب، والمصراع "," cm on the rail, and the shutter is ")+(b.shutMove?T("يتحرك","MOVING"):(gmShutTarget(b)===1?T("مفتوح","OPEN"):T("مغلق على المصدر","CLOSED over the source")))+T("، والطاقة "," , and the power is ")+(b.power?T("مشغّلة","ON"):T("مطفأة","OFF"))+T(". فترة العدّ المعلنة 60 ثانية من زمن التجربة بمقياس مضغوط معلن: كل ثانية حقيقية تساوي 10 ثوانٍ من زمن التجربة. مسافات هذا المصدر المسجلة ",". The stated counting interval is 60 seconds of experiment time on a declared compressed scale: one real second equals 10 experiment seconds. Recorded distances of this source are ")+ex.distinct+T(" من 5 على الأقل وبينها 15 و30 سم ومسافة عند 35 سم أو أبعد للاستخراج، والمصادر المكتملة "," of at least 5, necessarily including 15 and 30 cm and one distance at 35 cm or further for the extraction, and completed sources are ")+done+T(" من 3، والمصدر المعتمد عند الإنهاء هو قيد القياس الآن."," of 3, and the source adopted at the finish is the one in use now.");
  };
  const paintAll=()=>{paintScene();paintState();paintGm2Data(session);};
  session._gm2Paint=paintAll;
  const syncSample=()=>{
    const sm=gm2Sample(b);
    b.B=sm.B;b.K=sm.K;b.bg=sm.bg;
    session.rows=sm.rows;
  };
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    syncSample();
    b.stage=gm2Sample(b).bg?2:1;
    if(session.sw)session.sw.reset();
    paintAll();
    hint.textContent=T("ركّبت مصدر ","You fitted source ")+names[ix]+T(": صفوفه المسجلة "," : its recorded rows are ")+gm2Sample(b).rows.length+T(" محفوظة كما تركتها، وخلفيته المقاسة "," preserved exactly as you left them, and its measured background is ")+(gm2Sample(b).bg?T("محفوظة معه","preserved with it"):T("غير مقاسة بعد، فابدأ بالمرحلة الأولى","not measured yet, so begin with stage one"))+T(". بيانات المصادر الأخرى محفوظة كما هي ولا تتداخل أبدًا. صُفّرت الساعة لعدّ جديد بهذا المصدر.",". The data of the other sources are preserved exactly as they are and never mix. The watch was reset for a fresh count with this source.");
  };
  const setD=(v,quiet)=>{
    const nv=Math.max(10,Math.min(50,Math.round(v)));
    if(nv===b.d)return;
    b.d=nv;
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){
      session.sw.reset();
      if(!quiet)hint.textContent=T("غيّرت المسافة فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا عند المسافة الواقفة الآن.","You changed the distance, so the counter and the watch were reset: start a fresh count at the distance now standing.");
    }
  };
  const togglePower=()=>{
    b.power=!b.power;
    b.kbd="pwr";
    paintAll();
    hint.textContent=b.power
      ?T("الطاقة مشغّلة: شاشة العدّاد مضيئة وتجمع حين تدور الساعة.","The power is on: the counter screen is lit and accumulates while the watch runs.")
      :T("الطاقة مطفأة: العدّاد مظلم ولا تسجيل حتى تشغّلها من مفتاحها على وحدة العدّاد.","The power is off: the counter is dark and recording is disabled until you switch it on at its rocker on the counter unit.");
  };
  const toggleShut=()=>{
    if(b.shutMove)return;
    const cur=gmShutTarget(b);
    b.shutFrom=gmShutPos(b);b.shutTo=cur===1?0:1;b.shutT0=performance.now();b.shutDur=LAB_GM.SHUT;b.shutMove=true;
    b.kbd="shutter";
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){
      session.sw.reset();
      hint.textContent=b.shutTo===1
        ?T("فتحت المصراع فصُفّر العدّاد والساعة: انتظر حتى يستقر مفتوحًا فوق المصدر ثم ابدأ عدًّا جديدًا.","You opened the shutter, so the counter and the watch were reset: wait until it settles open above the source, then start a fresh count.")
        :T("أغلقت المصراع فصُفّر العدّاد والساعة: انتظر حتى يستقر مغلقًا على المصدر ثم ابدأ عدًّا جديدًا.","You closed the shutter, so the counter and the watch were reset: wait until it settles closed over the source, then start a fresh count.");
    }
    paintAll();
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#gm2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#gm2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#gm2Stage1").onclick=()=>{
    if(b.stage===1)return;
    b.stage=1;
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0))session.sw.reset();
    paintAll();
    hint.textContent=gmShutTarget(b)===1
      ?T("رجعت إلى مرحلة الخلفية فصُفّر العدّاد والساعة: المصراع مفتوح على المصدر، فالمسه على غطائه الرصاصي حتى يغلق عليه قبل أن تعدّ الخلفية.","You returned to the background stage, so the counter and the watch were reset: the shutter is open over the source, so tap it on its lead cover until it closes over the source before you count the background.")
      :T("رجعت إلى مرحلة الخلفية فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا بالمصراع مغلقًا.","You returned to the background stage, so the counter and the watch were reset: start a fresh count with the shutter closed.");
  };
  q("#gm2Stage2").onclick=()=>{
    if(!gm2Sample(b).bg){hint.textContent=T("المرحلة الثانية مقفلة حتى تقيس خلفية هذا المصدر: الخلفية تُقاس أولًا دائمًا، لأن كل عدّ لاحق يشملها ويجب طرحها منه.","Stage two stays locked until you measure the background of this source: the background is always measured first, because every later count includes it and it must be subtracted.");return;}
    if(b.stage===2)return;
    b.stage=2;
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0))session.sw.reset();
    paintAll();
    hint.textContent=gmShutTarget(b)===1
      ?T("انتقلت إلى المرحلة الثانية والمصراع مفتوح فصُفّر العدّاد والساعة: ابدأ عدّ المسافة الأولى.","You moved to stage two with the shutter open, so the counter and the watch were reset: start the count at your first distance.")
      :T("انتقلت إلى المرحلة الثانية فصُفّر العدّاد والساعة، والمصراع ما زال مغلقًا على المصدر: المسه على غطائه حتى يرتفع عنه تمامًا ويستقر، ثم ابدأ عدّ المسافة الأولى.","You moved to stage two, so the counter and the watch were reset, and the shutter is still closed over the source: tap it on its cover until it rises fully clear of the source and settles, then start the count at your first distance.");
  };
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a drag or its pointer capture. Taps act at
     pointerdown themselves. Drag state carries its pointer
     id, ends at pointerup or pointercancel, is never
     cancelled by a pointermove that reports no button held,
     and a stale drag is dropped at the next pointerdown. */
  let drag=null,rafPend=false,lastCountKey="";
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/GM2_GEO.W,r.height/GM2_GEO.H);
    const ox=(r.width-GM2_GEO.W*sc)/2,oy=(r.height-GM2_GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const carX=()=>GM2_GEO.x0+GM2_GEO.pxPerCm*b.d;
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e);
    if(p.x>=14&&p.x<=314&&p.y>=44&&p.y<=125){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-44)/28)));
      b.kbd="s"+row;
      if(row!==(b.ix||0))fitSample(row);else paintAll();
      return;
    }
    if(p.x>=580&&p.x<=692&&p.y>=44&&p.y<=106){togglePower();return;}
    if(p.x>=544&&p.x<=620&&p.y>=512&&p.y<=572){b.kbd="padM";setD(b.d-1);paintAll();return;}
    if(p.x>=628&&p.x<=704&&p.y>=512&&p.y<=572){b.kbd="padP";setD(b.d+1);paintAll();return;}
    const sx=carX(),covTop=238-52*gmShutPos(b);
    if(p.x>=sx-23&&p.x<=sx+23&&p.y>=covTop-8&&p.y<=covTop+56){toggleShut();return;}
    if(p.x>=sx-38&&p.x<=sx+38&&p.y>=186&&p.y<=344){
      drag={pid:e.pointerId,grabDx:p.x-sx};
      b.kbd="carriage";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    /* The drag ends at pointerup or pointercancel, never at
       a move: a held move is not trusted to carry the
       buttons bitfield, because some input pipelines
       deliver held moves with buttons unset. A stale drag
       is cleared at the next pointerdown instead. */
    const p=svgPt(e);
    applyDrag(p);
    paintSoon();
  });
  /* The carriage drag is relative already (grabDx); the release
     point is run through the same math at pointerup so the final
     segment is never swallowed (Round 5 drag audit). */
  const applyDrag=p=>{
    setD((p.x-drag.grabDx-GM2_GEO.x0)/GM2_GEO.pxPerCm,true);
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#gm2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       horizontal arrows move the selection between the tray
       sources, the power rocker, the carriage, the shutter
       and the two fine pads (the selected control carries
       the dashed teal frame), the vertical arrows step the
       selected carriage by one centimetre, and Enter or
       Space operates the selected source, rocker, shutter
       or pad. */
    const order=["s0","s1","s2","pwr","carriage","shutter","padM","padP"];
    let ix=order.indexOf(b.kbd||"carriage");if(ix<0)ix=4;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      ix=(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length;
      b.kbd=order[ix];
      paintAll();return;
    }
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){
      e.preventDefault();
      const d=e.key==="ArrowUp"?1:-1;
      if(b.kbd==="carriage"||b.kbd==="padM"||b.kbd==="padP"){setD(b.d+d);paintAll();}
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.kbd==="pwr")togglePower();
      else if(b.kbd==="shutter")toggleShut();
      else if(b.kbd==="padM"){setD(b.d-1);paintAll();}
      else if(b.kbd==="padP"){setD(b.d+1);paintAll();}
      else if(b.kbd&&b.kbd.charAt(0)==="s")fitSample(+b.kbd.charAt(1));
    }
  });
  q("#gm2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها من مفتاحها على وحدة العدّاد أولًا، فمن غير طاقة العدّاد مظلم ولا تسجيل.","The power is off: switch it on at its rocker on the counter unit first; with no power the counter is dark and recording is disabled.");return;}
    if(b.shutMove){hint.textContent=T("المصراع ما زال يتحرك: انتظر حتى يستقر مغلقًا على المصدر أو مفتوحًا فوقه تمامًا، ثم سجّل.","The shutter is still moving: wait until it settles fully closed over the source or fully open above it, then record.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة العدّ، ثم سجّل.","Stop the stopwatch first at the end of the counting interval, then record.");return;}
    const tq=gm2WatchT(session);
    if(!(tq>=LAB_GM.TMIN)){hint.textContent=T("العدّ لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(tq.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. عند المسافات البعيدة يجمع العدّاد أعدادًا صغيرة والخلفية جزء كبير منها، وتقريب العدد الصحيح وحده يشوّه المعدّل المصحح، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The count has not completed the stated counting interval: the stopwatch reads "+tq.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. At large distances the counter collects only small numbers and the background is a large share of them, and integer rounding alone would distort the corrected rate, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.");return;}
    if(b.stage===1&&gmShutTarget(b)!==0){hint.textContent=T("المصراع مفتوح على المصدر، فالعدّاد الآن يعدّ المصدر والخلفية معًا، وقياس الخلفية يشترط مصدرًا محجوبًا تمامًا: المس غطاء المصراع حتى يغلق على المصدر ويستقر، ثم عُدّ الفترة الكاملة وسجّل.","The shutter is open over the source, so the counter is now counting the source and the background together, and a background measurement needs the source fully shielded: tap the shutter cover until it closes over the source and settles, then count the full interval and record.");return;}
    if(b.stage===2&&gmShutTarget(b)!==1){hint.textContent=T("المصراع مغلق على المصدر، فلا يبلغ الأنبوبة إلا إشعاع الخلفية، وصف المرحلة الثانية يجب أن يقيس المصدر عند هذه المسافة: المس غطاء المصراع حتى يرتفع عن المصدر تمامًا ويستقر، ثم عُدّ الفترة الكاملة وسجّل.","The shutter is closed over the source, so only background radiation reaches the tube, and a stage two row must measure the source at this distance: tap the shutter cover until it rises fully clear of the source and settles, then count the full interval and record.");return;}
    const N=gm2Count(session);
    if(!(N>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
    const smp=gm2Sample(b);
    if(b.stage===1){
      smp.bg={N:N,t:tq,rate:N*60/tq,shut:"closed"};
      b.bg=smp.bg;
      session.sw.reset();
      paintAll();
      hint.textContent=T("سُجّلت خلفية هذا المصدر: معدّلها "+smp.bg.rate.toFixed(1)+" عدّ/دقيقة من عدّك وزمنك، وستطرحه المنصة من كل عدّ في مرحلته الثانية. افتح المرحلة الثانية من شريحة المرحلة بالأعلى، والمس غطاء المصراع لفتحه.","Background of this source recorded: its rate is "+smp.bg.rate.toFixed(1)+" counts per minute from your count and your time, and the bench will subtract it from every count of its stage two. Open stage two from the stage chip above, and tap the shutter cover to open it.");
      return;
    }
    const tot=N*60/tq;
    const row={d:b.d,N:N,t:tq,tot:tot,rate:tot-smp.bg.rate,shut:"open"};
    const ix=smp.rows.findIndex(r=>r.d===row.d);
    if(ix>=0)smp.rows.splice(ix,1,row);else smp.rows.push(row);
    smp.rows.sort((x,y)=>x.d-y.d);
    session.rows=smp.rows;
    session.sw.reset();
    paintAll();
    hint.textContent=T("سُجّل العدّ في جدول هذا المصدر وصُفّرت الساعة: المسافة "+row.d+" سم والعدد الكلي "+row.N+" والمعدّل المصحح "+row.rate.toFixed(1)+" عدّ/دقيقة، وهي القيم الواقفة نفسها على القضيب والساعة والشاشة. اسحب العربة إلى المسافة التالية وكرر العدّ الكامل بالفترة نفسها.","The count is recorded in the table of this source and the watch reset: distance "+row.d+" cm, total count "+row.N+" and corrected rate "+row.rate.toFixed(1)+" counts per minute, being the standing values themselves on the rail, the watch and the screen. Drag the carriage to the next distance and repeat the full count over the same interval.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: it
     keeps the stopwatch display and the accumulating counter
     honest to the same experiment clock, and it advances the
     lead shutter while a slide is in progress, repainting the
     scene so the travel the bench state describes is the
     travel on screen. While the shutter travels the watch
     cannot run: a count belongs to one settled shutter
     state, never to a moving cover. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(b.shutMove){
      const p=Math.min(1,(performance.now()-b.shutT0)/Math.max(1,b.shutDur||LAB_GM.SHUT));
      if(session.sw&&session.sw.isRunning()){
        session.sw.reset();
        hint.textContent=T("المصراع يتحرك فلا يبدأ العدّ: انتظر حتى يستقر المصراع ثم شغّل ساعة الإيقاف.","The shutter is moving, so counting cannot start: wait until the shutter settles, then start the stopwatch.");
      }
      if(p>=1)b.shutMove=false;
      paintScene();
    }
    if(session.sw)session.sw.update();
    const key=(b.power?1:0)+"|"+gm2Count(session)+"|"+b.d+"|"+gmShutTarget(b);
    if(key!==lastCountKey){lastCountKey=key;paintScene();}
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintGm2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#gm2TblPanel"),pD=stage.querySelector("#gm2Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=gm2Sample(b),ex=gm2Extract(smp),rows=smp.rows;
  const names=["A","B","C"];
  const bgLine=smp.bg?`<p class="small" style="margin:8px 0 0">${T("الخلفية التي قستها لهذا المصدر: ","Your measured background for this source: ")}<b dir="ltr">${smp.bg.N} cts / ${smp.bg.t.toFixed(1)} s = ${smp.bg.rate.toFixed(1)} counts/min</b>${T("، سُجّلت والمصراع مغلق على المصدر، ومطروحة من كل صف بالأسفل."," , recorded with the shutter closed over the source, and subtracted from every row below.")}</p>`
    :`<p class="small" style="margin:8px 0 0">${T("خلفية هذا المصدر غير مقاسة بعد: قِسها في المرحلة الأولى بالمصراع مغلقًا قبل أي صف.","The background of this source is not measured yet: measure it in stage one with the shutter closed before any row.")}</p>`;
  let th=bgLine+`<p class="small" style="margin:8px 0 0">${T("جدول مصدر ","Table of source ")}<b>Source ${names[b.ix||0]}</b>${T(". كل صف يُختم بالمسافة الواقفة نفسها على القضيب بسنتيمترات كاملة، وبالعدد الكلي الصحيح نفسه على شاشة العدّاد، وبزمن عدّك على الساعة، وبالمعدّل المصحح بخلفية هذا المصدر نفسه."," . Every row is stamped with the standing distance itself on the rail in whole centimetres, with the integer total count itself on the counter screen, with your counting time on the watch, and with the rate corrected by the background of this very source.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد في المرحلة الثانية لهذا المصدر: قِس الخلفية أولًا، ثم افتح المصراع وعدّ عند مسافة وسجّلها.","No stage two rows yet for this source: measure the background first, then open the shutter, count at a distance, and record it.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.d}</td><td dir="ltr">${r.N}</td><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.tot.toFixed(1)}</td><td dir="ltr">${r.rate.toFixed(1)}</td><td>${r.shut==="closed"?T("مغلق","Closed"):T("مفتوح","Open")}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-gm2del="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("المسافة d (سم)","Distance d (cm)")}</th><th>${T("العدد الكلي N","Total count N")}</th><th>${T("زمن العدّ t (ث)","Counting time t (s)")}</th><th>${T("المعدّل الكلي (عدّ/دقيقة)","Total rate (counts/min)")}</th><th>${T("المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)")}</th><th>${T("المصراع","Shutter")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="gm2ClearSrc" style="margin-top:8px;min-height:44px">${T("مسح صفوف هذا المصدر والبدء من جديد (تبقى خلفيته المقاسة)","Clear the rows of this source and start afresh (its measured background stays)")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-gm2del]").forEach(x=>{x.onclick=()=>{smp.rows.splice(+x.dataset.gm2del,1);session.rows=smp.rows;if(session._gm2Paint)session._gm2Paint();};});
  const clrS=pT.querySelector("#gm2ClearSrc");
  if(clrS)clrS.onclick=()=>{smp.rows.length=0;session.rows=smp.rows;if(session._gm2Paint)session._gm2Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Source ${names[b.ix||0]}</h3>`;
  if(rows.length){
    out+=labPlot12(rows.map(r=>({x:r.d,y:r.rate})),{prefix:"gm2G0",aria:T("رسم المعدّل المصحح مقابل المسافة من قراءاتك","Graph of corrected rate against distance from your readings"),xTitle:T("المسافة d (سم)","Distance d (cm)"),yTitle:T("المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)"),zeroX:true,zeroY:true,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  }
  if(!ex.ok){
    const miss=ex.miss.map(m=>{
      if(m.k==="bg")return T("قياس الخلفية في المرحلة الأولى لهذا المصدر","the background measurement of stage one for this source");
      if(m.k==="n")return T("مسافات مختلفة مسجلة: "+AR(m.v)+" من "+AR(5),"distinct recorded distances: "+m.v+" of 5");
      if(m.k==="d15")return T("صف عند المسافة المعلنة 15 سم","a row at the stated distance of 15 cm");
      if(m.k==="d30")return T("صف عند المسافة المعلنة 30 سم","a row at the stated distance of 30 cm");
      if(m.k==="far")return T("صف عند مسافة 35 سم أو أبعد","a row at a distance of 35 cm or more");
      return T("خط استخراج صالح من الصفوف الحالية","a usable extraction line from the current rows");
    });
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل بيانات هذا المصدر. الناقص الآن: ","The graph and extraction unlock when the data of this source is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  out+=labPlot12(ex.pts,{prefix:"gm2G",aria:T("رسم المعدّل المصحح مقابل 1000 على مربع المسافة من قراءاتك مع خط أفضل مطابقة","Graph of corrected rate against 1000 over distance squared from your readings with the best fit line"),xTitle:"1000/d² (cm⁻²)",yTitle:T("المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)"),zeroX:true,zeroY:true,fit:ex.fit,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
  out+=`<p class="lab-eq" dir="ltr">rate = ${ex.fit.slope.toFixed(1)} · (1000/d²) ${ex.fit.inter<0?"-":"+"} ${Math.abs(ex.fit.inter).toFixed(1)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خطك (عدّ/دقيقة لكل وحدة من 1000/d²)","Slope of your line (counts/min per unit of 1000/d²)")}</span><b dir="ltr">${ex.fit.slope.toFixed(1)}</b></div>
     <div class="lab-xrow"><span>${T("ثابت مصدرك K يساوي الميل في 1000","Your source constant K, the slope times 1000")}</span><b dir="ltr">${Math.round(ex.kHat)} counts/min·cm²</b></div>
     <div class="lab-xrow"><span>${T("ثابت هذا المصدر الحقيقي","True constant of this source")}</span><b dir="ltr">${smp.K} counts/min·cm²</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق في الثابت","Percentage difference of the constant")}</span><b dir="ltr">${ex.errS.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("نسبة معدّليك المصححين عند 15 سم إلى 30 سم","Ratio of your corrected rates at 15 cm over 30 cm")}</span><b dir="ltr">${ex.ratioHat.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("تنبؤ التربيع العكسي عند مضاعفة المسافة","Inverse square prediction when the distance doubles")}</span><b dir="ltr">4.00</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق في النسبة","Percentage difference of the ratio")}</span><b dir="ltr">${ex.errR.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="gm2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const e2=gm2Extract(ss);
    return "Source "+names[i2]+": "+(e2.ok?T("مكتملة، ثابتها ","complete, its constant is ")+Math.round(e2.kHat)+T(" بخطأ "," with an error of ")+e2.errS.toFixed(2)+"%":T("مسافات ","distances ")+e2.distinct+"/5");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم المصادر: ","Sources progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#gm2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست إشعاع مصدر كوبالت 60 بعدّاد جايجر بنفسك بالمصدر "+names[b.ix||0]+": بدأت بخلفيته وحده والمصراع مغلق فوجدت معدّلها "+AR(smp.bg.rate.toFixed(1))+" عدّ/دقيقة من عدّك أنت، ثم فتحت المصراع وسحبت العربة بيدك وعدّت عند "+AR(ex.distinct)+" مسافات مختلفة، مصححًا كل معدّل بخلفيته المقاسة. ورسم المعدّل المصحح مقابل 1000 على مربع المسافة استقام على خط ميله يعطي ثابت مصدر "+AR(Math.round(ex.kHat))+" مقابل الثابت الحقيقي "+AR(smp.K)+"، بنسبة فرق "+AR(ex.errS.toFixed(1))+"٪. ونسبة معدّليك عند 15 و30 سم جاءت "+AR(ex.ratioHat.toFixed(2))+" مقابل تنبؤ التربيع العكسي 4.00، بنسبة فرق "+AR(ex.errR.toFixed(1))+"٪. الدرس: شدة إشعاع مصدر نقطي تنتشر على سطح كرة يكبر بمربع المسافة، فمضاعفة المسافة تربّع المقام وتُربّع المعدّل، ولا يصح أي عدّ من غير طرح الخلفية أولًا.",
      "You measured the radiation of a cobalt-60 source with a Geiger counter yourself, with source "+names[b.ix||0]+": you began with its background alone, shutter closed, and found its rate to be "+smp.bg.rate.toFixed(1)+" counts per minute from your own count, then you opened the shutter, dragged the carriage by hand and counted at "+ex.distinct+" different distances, correcting every rate by its measured background. Your graph of corrected rate against 1000 over distance squared straightened onto a line whose slope gives a source constant of "+Math.round(ex.kHat)+" against the true constant of "+smp.K+", a percentage difference of "+ex.errS.toFixed(1)+"%. And your rate ratio at 15 and 30 cm came out as "+ex.ratioHat.toFixed(2)+" against the inverse square prediction of 4.00, a percentage difference of "+ex.errR.toFixed(1)+"%. The lesson: the intensity of a point source spreads over a sphere whose area grows with the square of the distance, so doubling the distance quarters the rate, and no count means anything until the background is subtracted first.");
    completeExp(session.exp,ex.score,explain);
  };
}
