"use strict";
/* Experiment 8 bench, split from s175.js for per-experiment lazy loading. */
/* ---------------- Experiment 8: Stokes falling ball ---------------- */
/* VISC2.GEO is this bench's single source of truth for every
   measurement-geometry value: the scene drawing, the pointer
   hit tests, the mark map, the micrometer map and the watch all
   read it, and every physical value is read from the shipped
   LAB_VISC, viscVel, viscEta and viscSlope, so a reading the
   learner takes by eye from the drawing is the value the record
   pad stamps (the standing displayed values: the micrometer's
   standing diameter, exact on its 0.01 mm graduations, and the
   drawn stopwatch's standing time truncated to centiseconds
   exactly as displayed). One time base governs the fall and the
   watch: the loop advances both from the same clock anchors, so
   the falling ball and the instrument that times it can never
   disagree. Physics stays at full internal precision; only the
   displays quantise, per the instruments' resolutions. */
const VISC2={
  GEO:{W:800,H:540,
    CX:215,CYL_L:152,CYL_R:278,Y0:64,PPM:700,END_M:0.56,
    BENCH_Y:500,
    TRAY:{x0:308,y:10,w:62,h:44,gap:8},
    CONSOLE:{x:452,y:64,w:332,h:436},
    MICRO:{ax:486,axisY:152,px:11},
    WATCH:{x:476,y:228,w:284,h:52},
    WPAD:{x:476,y:296,w:284,h:40},
    DPAD:{x:476,y:348,w:284,h:40},
    RPAD:{x:476,y:400,w:284,h:40}
  }
};
function visc2Y(m){return VISC2.GEO.Y0+m*VISC2.GEO.PPM;}
function visc2ClockTxt(s){
  const cs=Math.max(0,Math.floor(s*100));
  const m=Math.floor(cs/6000),ss=Math.floor(cs/100)%60,c=cs%100;
  return String(m).padStart(2,"0")+":"+String(ss).padStart(2,"0")+"."+String(c).padStart(2,"0");
}
function visc2WatchSec(b){return b.watchAcc+(b.watchOn?(performance.now()-b.watchT0)/1000:0);}
/* The drawn micrometer, reading the selected ball where it sits
   between the anvil and the spindle: sleeve millimetre marks
   above the datum line and half millimetre marks below it,
   thimble with 50 divisions (least count 0.01 mm). The thimble
   edge uncovers exactly the sleeve reading of the diameter, and
   the thimble division on the datum line is its hundredths part,
   all computed from the one stated diameter. */
function visc2MicroSVG(d){
  const M=VISC2.GEO.MICRO,px=M.px,axY=M.axisY;
  const exposed=Math.floor(d*2)/2,cur=Math.round((d-exposed)*100);
  const tipX=M.ax+d*px,edgeX=tipX+40,zeroX=edgeX-exposed*px;
  let sl="",th="";
  for(let m=0;m<=6;m++){
    const x=zeroX+m*px;
    if(x<=edgeX+0.5)sl+=`<line class="ins-tick-l" x1="${x.toFixed(1)}" y1="${axY}" x2="${x.toFixed(1)}" y2="${axY-12}"/><text class="ins-num-sm" x="${x.toFixed(1)}" y="${axY-17}" text-anchor="middle">${m}</text>`;
    const xh=zeroX+(m+0.5)*px;
    if(m<6&&xh<=edgeX+0.5)sl+=`<line class="ins-tick" x1="${xh.toFixed(1)}" y1="${axY}" x2="${xh.toFixed(1)}" y2="${axY+10}"/>`;
  }
  for(let o=-6;o<=6;o++){
    const dv=((cur+o)%50+50)%50,y=axY+o*5.6,len=dv%5===0?20:12;
    th+=`<line class="ins-tick" x1="${(edgeX+3).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(edgeX+3+len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(dv%5===0)th+=`<text class="ins-num-sm" x="${(edgeX+27).toFixed(1)}" y="${(y+3.5).toFixed(1)}">${dv}</text>`;
  }
  const br=d*px/2;
  return `<text class="ins-num-sm" x="618" y="102" text-anchor="middle">${T("الميكرومتر","MICROMETER")}</text>
   <rect class="ins-metal" x="${M.ax-16}" y="${axY-24}" width="16" height="48"/>
   <circle cx="${(M.ax+tipX)/2}" cy="${axY}" r="${br.toFixed(1)}" fill="url(#visc2BallG)" stroke="#3c4349" stroke-width="1.1"/>
   <circle cx="${((M.ax+tipX)/2-br*0.34).toFixed(1)}" cy="${(axY-br*0.38).toFixed(1)}" r="${(br*0.30).toFixed(1)}" fill="#ffffff" opacity=".85"/>
   <rect class="ins-metal" x="${tipX.toFixed(1)}" y="${axY-6}" width="${(edgeX+4-tipX).toFixed(1)}" height="12"/>
   <rect class="ins-plate" x="${(zeroX-14).toFixed(1)}" y="${axY-13}" width="${(edgeX-zeroX+18).toFixed(1)}" height="26"/>
   <line class="ins-datum" x1="${(zeroX-8).toFixed(1)}" y1="${axY}" x2="${edgeX.toFixed(1)}" y2="${axY}"/>
   ${sl}
   <rect class="ins-thimble" x="${edgeX.toFixed(1)}" y="${axY-38}" width="118" height="76"/>
   <rect class="pp-shade" x="${edgeX.toFixed(1)}" y="${axY-38}" width="118" height="8"/>
   <line class="ins-datum" x1="${edgeX.toFixed(1)}" y1="${axY-38}" x2="${edgeX.toFixed(1)}" y2="${axY+38}"/>
   ${th}
   <rect class="ins-metal" x="${(edgeX+118).toFixed(1)}" y="${axY-12}" width="16" height="24" rx="3"/>
   <text class="ins-lc" x="618" y="204" text-anchor="middle">LC = 0.01 mm</text>`;
}
function visc2SelRect(session){
  const b=session.bench;if(session.finished)return "";
  const G=VISC2.GEO,dash=`fill="none" stroke="var(--teal-d)" stroke-width="2.2" stroke-dasharray="7 5" rx="8"`;
  if(b.sel==="ball"){const T2=G.TRAY;return `<rect x="${T2.x0+b.ball*(T2.w+T2.gap)-3}" y="${T2.y-3}" width="${T2.w+6}" height="${T2.h+6}" ${dash}/>`;}
  if(b.sel==="cap"){return b.capped?`<rect x="132" y="6" width="166" height="56" ${dash}/>`:`<rect x="4" y="444" width="124" height="48" ${dash}/>`;}
  if(b.sel==="watch"){const P=G.WPAD;return `<rect x="${P.x-3}" y="${P.y-3}" width="${P.w+6}" height="${P.h+6}" ${dash}/>`;}
  if(b.sel==="drop"){const P=G.DPAD;return `<rect x="${P.x-3}" y="${P.y-3}" width="${P.w+6}" height="${P.h+6}" ${dash}/>`;}
  if(b.sel==="rec"){const P=G.RPAD;return `<rect x="${P.x-3}" y="${P.y-3}" width="${P.w+6}" height="${P.h+6}" ${dash}/>`;}
  return "";
}
function visc2SceneInner(session){
  const b=session.bench,G=VISC2.GEO;
  const yTop=visc2Y(LAB_VISC.entryM),yBot=visc2Y(LAB_VISC.entryM+LAB_VISC.fallM),yEnd=visc2Y(0.58);
  const d=LAB_VISC.ballsD[b.ball],br=Math.max(4,d*1.7);
  const by=visc2Y(b.ballPos||0);
  const showBall=!b.capped||b.falling||(b.ballPos||0)>0;
  let inner=`<defs>
    <linearGradient id="visc2OilG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2d47e"/><stop offset=".45" stop-color="#e7b84e"/><stop offset="1" stop-color="#cf8f22"/></linearGradient>
    <radialGradient id="visc2BallG" cx=".35" cy=".3" r=".95"><stop offset="0" stop-color="#f7f9fa"/><stop offset=".35" stop-color="#c3cbd1"/><stop offset=".72" stop-color="#79838b"/><stop offset="1" stop-color="#454d53"/></radialGradient>
    <linearGradient id="visc2SteelG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9cfd4"/><stop offset="1" stop-color="#78828a"/></linearGradient>
   </defs>`;
  inner+=`<text class="ins-num-sm" x="20" y="24">${T("لزوجة زيت الخروع بطريقة ستوكس","Viscosity of castor oil by Stokes' method")}</text>`;
  /* ball tray: the four stated balls, tap one to select it */
  const TR=G.TRAY;
  LAB_VISC.ballsD.forEach((dd,i)=>{
    const cx0=TR.x0+i*(TR.w+TR.gap),on=i===b.ball,bcx=cx0+17,bcr=4+dd*1.1;
    inner+=`<g><rect x="${cx0}" y="${TR.y}" width="${TR.w}" height="${TR.h}" rx="10" fill="var(--surface)" stroke="${on?"var(--amber)":"var(--line)"}" stroke-width="${on?2.4:1.2}"/>
     <circle cx="${bcx}" cy="${TR.y+TR.h/2}" r="${bcr.toFixed(1)}" fill="url(#visc2BallG)" stroke="#3c4349" stroke-width="1"/>
     <circle cx="${(bcx-bcr*0.34).toFixed(1)}" cy="${(TR.y+TR.h/2-bcr*0.38).toFixed(1)}" r="${(bcr*0.30).toFixed(1)}" fill="#ffffff" opacity=".85"/>
     <text class="ins-num-sm" x="${cx0+42}" y="${TR.y+TR.h/2+3.5}" text-anchor="middle" ${on?`style="fill:var(--amber);font-weight:700"`:""}>${dd.toFixed(1)}</text></g>`;
  });
  inner+=`<text class="ins-lc" x="${TR.x0}" y="${TR.y+TR.h+13}">${T("صينية الكرات (القطر المعلن mm): المس كرة لاختيارها","Ball tray (stated diameter, mm): tap a ball to select it")}</text>`;
  /* bench and stand */
  inner+=`<ellipse cx="215" cy="${G.BENCH_Y+3}" rx="120" ry="4.5" fill="#000" opacity=".10"/>`;
  inner+=`<rect class="pp-bench" x="8" y="${G.BENCH_Y}" width="424" height="7"/><rect class="pp-benchfront" x="8" y="${G.BENCH_Y+7}" width="424" height="9"/>`;
  inner+=`<rect x="115" y="30" width="6" height="456" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1"/>`;
  inner+=`<rect x="115" y="47" width="42" height="7" rx="3" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1"/>`;
  inner+=`<circle cx="118" cy="50.5" r="3.6" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>`;
  inner+=`<rect x="143" y="486" width="144" height="10" rx="3" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>`;
  /* oil and cylinder */
  inner+=`<path d="M${G.CYL_L} ${G.Y0} L${G.CYL_L} ${(yEnd-2).toFixed(0)} Q${G.CYL_L} ${(yEnd+8).toFixed(0)} 166 ${(yEnd+8).toFixed(0)} L264 ${(yEnd+8).toFixed(0)} Q${G.CYL_R} ${(yEnd+8).toFixed(0)} ${G.CYL_R} ${(yEnd-2).toFixed(0)} L${G.CYL_R} ${G.Y0} Z" fill="url(#visc2OilG)" opacity=".52"/>`;
  inner+=`<ellipse cx="${G.CX}" cy="${G.Y0}" rx="59" ry="4.5" fill="#f8e3a1" opacity=".75"/>`;
  inner+=`<path d="M156 ${G.Y0} Q${G.CX} ${(G.Y0+5).toFixed(0)} 274 ${G.Y0}" fill="none" stroke="#b97e14" stroke-width="1.2" opacity=".7"/>`;
  if(showBall)inner+=`<g id="visc2Ball" transform="translate(${G.CX} ${by.toFixed(1)})"><circle r="${br.toFixed(1)}" fill="url(#visc2BallG)" stroke="#3c4349" stroke-width="1.1"/><circle cx="${(-br*0.34).toFixed(1)}" cy="${(-br*0.38).toFixed(1)}" r="${(br*0.30).toFixed(1)}" fill="#ffffff" opacity=".85"/><circle cx="${(br*0.30).toFixed(1)}" cy="${(br*0.34).toFixed(1)}" r="${(br*0.16).toFixed(1)}" fill="#ffffff" opacity=".18"/></g>`;
  inner+=`<path d="M${G.CYL_L} ${G.Y0} L${G.CYL_L} ${(yEnd-2).toFixed(0)} Q${G.CYL_L} ${(yEnd+8).toFixed(0)} 166 ${(yEnd+8).toFixed(0)} L264 ${(yEnd+8).toFixed(0)} Q${G.CYL_R} ${(yEnd+8).toFixed(0)} ${G.CYL_R} ${(yEnd-2).toFixed(0)} L${G.CYL_R} ${G.Y0} Z" fill="url(#visc2OilG)" opacity=".16"/>`;
  inner+=`<rect x="140" y="${(yTop-3).toFixed(0)}" width="150" height="6" fill="var(--red)" opacity=".55"/>`;
  inner+=`<rect x="140" y="${(yBot-3).toFixed(0)}" width="150" height="6" fill="var(--red)" opacity=".55"/>`;
  inner+=`<path class="ins-glass" d="M${G.CYL_L-4} ${G.Y0-14} L${G.CYL_L-4} ${yEnd.toFixed(0)} Q${G.CYL_L-4} ${(yEnd+12).toFixed(0)} 166 ${(yEnd+12).toFixed(0)} L264 ${(yEnd+12).toFixed(0)} Q${G.CYL_R+4} ${(yEnd+12).toFixed(0)} ${G.CYL_R+4} ${yEnd.toFixed(0)} L${G.CYL_R+4} ${G.Y0-14}"/>`;
  inner+=`<ellipse cx="${G.CX}" cy="${G.Y0-14}" rx="66" ry="5.5" fill="var(--surface)" fill-opacity=".35" stroke="var(--muted)" stroke-width="1.6"/>`;
  inner+=`<rect class="pp-glass" x="158" y="70" width="7" height="${(yEnd-104).toFixed(0)}" rx="3.5"/>`;
  inner+=`<line class="ins-datum" x1="118" y1="${yTop.toFixed(0)}" x2="296" y2="${yTop.toFixed(0)}" style="stroke:var(--red);stroke-width:2"/>`;
  inner+=`<line class="ins-datum" x1="118" y1="${yBot.toFixed(0)}" x2="296" y2="${yBot.toFixed(0)}" style="stroke:var(--red);stroke-width:2"/>`;
  inner+=`<text class="ins-num-sm" x="302" y="${(yTop+3).toFixed(0)}">${T("العلامة العليا","Upper mark")}</text>`;
  inner+=`<text class="ins-num-sm" x="302" y="${(yBot+3).toFixed(0)}">${T("العلامة السفلى","Lower mark")}</text>`;
  inner+=`<line class="ins-datum" x1="136" y1="${yTop.toFixed(0)}" x2="136" y2="${yBot.toFixed(0)}" opacity=".6"/>`;
  inner+=`<line class="ins-datum" x1="131" y1="${yTop.toFixed(0)}" x2="141" y2="${yTop.toFixed(0)}" opacity=".6"/>`;
  inner+=`<line class="ins-datum" x1="131" y1="${yBot.toFixed(0)}" x2="141" y2="${yBot.toFixed(0)}" opacity=".6"/>`;
  inner+=`<text class="ins-num-sm" transform="rotate(-90 128 ${(((yTop+yBot)/2)).toFixed(0)})" x="128" y="${(((yTop+yBot)/2)).toFixed(0)}" text-anchor="middle">0.40 m</text>`;
  inner+=`<g><circle cx="330" cy="492" r="7" fill="url(#visc2BallG)" stroke="#3c4349" stroke-width="1"/><circle cx="327.6" cy="489.4" r="2.1" fill="#ffffff" opacity=".85"/><circle cx="352" cy="495" r="5" fill="url(#visc2BallG)" stroke="#3c4349" stroke-width="1"/><circle cx="350.3" cy="493.1" r="1.5" fill="#ffffff" opacity=".85"/></g>`;
  /* the cap: on the rim, or resting on the bench */
  if(b.capped){
    inner+=`<g><rect x="146" y="36" width="138" height="15" rx="3" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <ellipse cx="${G.CX}" cy="36" rx="69" ry="6" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <rect x="207" y="23" width="16" height="7" rx="2.5" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1"/>
    <circle cx="${G.CX}" cy="19" r="6.5" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <circle cx="212.8" cy="16.8" r="1.9" fill="#ffffff" opacity=".8"/>
    <line x1="152" y1="44" x2="278" y2="44" stroke="#ffffff" stroke-width="1.4" opacity=".35"/></g>`;
  }else{
    inner+=`<g><rect x="16" y="472" width="100" height="14" rx="3" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <ellipse cx="66" cy="472" rx="50" ry="6" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <rect x="58" y="459" width="16" height="7" rx="2.5" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1"/>
    <circle cx="66" cy="455" r="6" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <circle cx="63.8" cy="452.8" r="1.8" fill="#ffffff" opacity=".8"/>
    <line x1="22" y1="479" x2="110" y2="479" stroke="#ffffff" stroke-width="1.4" opacity=".35"/></g>`;
  }
  /* console: micrometer, drawn stopwatch and the pads */
  const C=G.CONSOLE,W=G.WATCH,WP=G.WPAD,DP=G.DPAD,RP=G.RPAD;
  inner+=`<rect x="${C.x}" y="${C.y}" width="${C.w}" height="${C.h}" rx="12" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.4"/>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${C.y+24}" text-anchor="middle">${T("وحدة القياس والتحكم","Measurement and control unit")}</text>`;
  inner+=visc2MicroSVG(d);
  inner+=`<rect class="dig-body" x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="8"/>`;
  inner+=`<text class="dig-num" id="visc2WatchT" x="${W.x+W.w/2}" y="${W.y+35}" text-anchor="middle" style="font-size:25px">${visc2ClockTxt(visc2WatchSec(b))}</text>`;
  inner+=`<text class="ins-lc" x="${W.x+W.w/2}" y="${W.y-4}" text-anchor="middle">STOPWATCH</text>`;
  inner+=`<g><rect x="${WP.x}" y="${WP.y}" width="${WP.w}" height="${WP.h}" rx="8" fill="${b.watchOn?"var(--amber)":"var(--surface)"}" fill-opacity="${b.watchOn?0.3:1}" stroke="${b.watchOn?"var(--amber)":"var(--ink)"}" stroke-width="1.6"/>
   <text x="${WP.x+WP.w/2}" y="${WP.y+25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${b.watchOn?T("إيقاف ساعة الإيقاف","Stop the stopwatch"):T("بدء ساعة الإيقاف","Start the stopwatch")}</text></g>`;
  inner+=`<g opacity="${!b.capped&&!b.falling?1:0.5}"><rect x="${DP.x}" y="${DP.y}" width="${DP.w}" height="${DP.h}" rx="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>
   <text x="${DP.x+DP.w/2}" y="${DP.y+25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${T("إسقاط الكرة","Drop the ball")}</text></g>`;
  inner+=`<g opacity="${b.dropped&&!b.watchOn?1:0.5}"><rect x="${RP.x}" y="${RP.y}" width="${RP.w}" height="${RP.h}" rx="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>
   <text x="${RP.x+RP.w/2}" y="${RP.y+25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${T("تسجيل الصف","Record row")}</text></g>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${RP.y+RP.h+26}" text-anchor="middle">${T("الغطاء: ","Cap: ")}${b.capped?T("على حافة الأسطوانة، المسه لرفعه","on the cylinder rim, tap it to lift it off"):T("على المنصة بجانب الأسطوانة","on the bench beside the cylinder")}</text>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${RP.y+RP.h+46}" text-anchor="middle">${T("الكرات المسجلة: ","Balls recorded: ")}${session.rows.length} / 4</text>`;
  inner+=visc2SelRect(session);
  return inner;
}
/* ---------- F1 descriptor: Experiment 8, paradigm interaction ---------- */
Object.assign(LAB_DEFS,{
  8:{
    n:8,kind:"bench",
    formula:"\\eta = \\frac{2\\,r^{2}\\,g\\,(\\rho_{s}-\\rho_{o})}{9\\,v}",
    init(session){
      session.bench={ball:1,falling:false,fallT0:0,ballPos:0,xBall:null,capped:true,watchOn:false,watchAcc:0,watchT0:0,dropped:false,sel:"ball",tblOpen:false,lastMs:0};
    },
    instructions:{
      ar:{
        aim:"قياس لزوجة زيت الخروع η بطريقة ستوكس بالكرة الساقطة: كرة صلب قطرها المعلن d تختارها من صينية الكرات الأربع أعلى المشهد (2.5 و3.0 و4.0 و5.0 mm) وتقرأ قطرها بنفسك على الميكرومتر المرسوم في وحدة القياس، ثم تسقطها في أسطوانة الزيت الطويلة وتوقّت بضغطاتك على وسادة ساعة الإيقاف المرسومة عبورَها بين العلامتين اللتين بينهما مسافة السقوط المعلنة L تساوي 0.40 m، فتحسب سرعتها الحدية v من L على زمنك، وتكرر مع الكرات الأربع، ثم ترسم v مقابل مربع نصف القطر r² فيخرج خط مستقيم يمر بنقطة الأصل ميله يساوي 2g في فرق كثافتي الصلب والزيت المعلنتين (ρs تساوي 7800 وρo تساوي 961 kg/m³) مقسومًا على 9η، فتستخرج η من الميل وتقارنها بالقيمة المقبولة لزيت الخروع التي تبقى مخفية حتى الاستخراج.",
        idea:"الفكرة أن كرة صغيرة تسقط في سائل لزج تؤثر فيها ثلاث قوى: وزنها إلى أسفل، ودفع السائل عليها إلى أعلى، ومقاومة لزجة إلى أعلى وصفها ستوكس بأنها 6π في η في r في v. في البداية تتسارع الكرة، لكن المقاومة تكبر مع السرعة حتى تتعادل القوى الثلاث تمامًا، ومن تلك اللحظة تسقط الكرة بسرعة ثابتة هي السرعة الحدية، ولهذا توجد منطقة دخول فوق العلامة العليا طولها 0.10 m تصل فيها الكرة إلى سرعتها الحدية قبل أن يبدأ التوقيت. ومن توازن القوى تأتي العلاقة: η تساوي ضعف r² في g في فرق الكثافتين مقسومًا على 9 في v، ولأن v نفسها تتناسب مع r² فالخط المستقيم المار بالأصل في رسم v ضد r² يجمع قياساتك الأربع في ميل واحد، وزمن رد فعلك عند العلامتين جزء حقيقي من كل قياس يقسمه الميل على الكرات الأربع.",
        steps:[
          "اختر الكرة بلمسها في صينية الكرات أعلى المشهد، ولاحظ قطرها المعلن، ثم قسه بنفسك على الميكرومتر المرسوم في وحدة القياس: الكرة المختارة تجلس بين السندان والمغزل، فاقرأ ملليمترات الكمّ فوق خط الأساس وعلامة النصف ملليمتر تحته إن ظهرت وتدريج الجلبة الذي يقابل خط الأساس، وأصغر تدريج الميكرومتر 0.01 mm، ونصف القطر r هو نصف القطر الذي قرأته.",
          "المس غطاء الأسطوانة على حافتها لرفعه ووضعه على المنصة بجانبها: المنصة تبدأ والغطاء في مكانه، وما دام في مكانه يُرفض إسقاط الكرة ولا يبدأ أي سقوط، ولمس الغطاء حيث يستقر على المنصة يعيده إلى الحافة ويوقف الإسقاط من جديد، أما كرة تسقط بالفعل فتكمل سقوطها.",
          "المس وسادة «إسقاط الكرة» على وحدة القياس: تُفلت الكرة من سطح الزيت وتهبط بسرعتها الحدية على قاعدة زمن واحدة مع ساعة الإيقاف، وتصفّر الساعة مع كل إسقاط جديد. راقب الكرة وهي تعبر منطقة الدخول فوق العلامة العليا فلا توقّت فيها.",
          "المس وسادة ساعة الإيقاف لحظة عبور مركز الكرة العلامة العليا لبدء التوقيت، والمسها مرة أخرى لحظة عبور مركزها العلامة السفلى لإيقافه: الزمن الواقف على شاشة الساعة هو زمنك أنت برد فعلك الحقيقي، وهو ما سيُختم في الصف مقصوصًا إلى أجزاء المئة من الثانية كما يعرض بالضبط.",
          "سجّل الصف بلمس وسادة «تسجيل الصف» (أو زر التسجيل أسفل مساحة العمل) بعد أن تصل الكرة إلى القاع وتقف الساعة: تختم المنصة قطر الميكرومتر الواقف وزمن الساعة الواقف كما هما، وتحسب نصف القطر ومربعه والسرعة الحدية من L المعلنة وزمنك ولزوجة الصف من علاقة ستوكس، بلا كتابة في أي خانة.",
          "كرر القياس مع الكرات الأربع كلها بأحجامها المختلفة حتى تكتمل صفوفك الأربعة، ثم افتح جدول القراءات من زره داخل مساحة العمل للمراجعة، وانزل إلى قسم الرسم والاستخراج أسفل مساحة العمل واقرأ خطوات الاستخراج بأرقامك (مدى مربعات أنصاف الأقطار وتغيّر سرعة الخط والميل ثم η من ضعف g في فرق الكثافتين على 9 في الميل) وقارن لزوجتك المستخرجة بالقيمة المقبولة التي تُكشف هناك، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: لكل صف تحسب المنصة السرعة الحدية v من مسافة السقوط المعلنة L تساوي 0.40 m على زمن ساعتك الواقف، ونصف القطر من قطر الميكرومتر الواقف، ثم ترسم نقاط v مقابل r² لكراتك الأربع وتلائمها بخط أفضل مطابقة يمر بنقطة الأصل حتمًا لأن كرة نصف قطرها صفر سرعتها الحدية صفر، والميل يساوي تغيّر سرعة الخط Δv عبر مدى مربعات أنصاف أقطارك Δ(r²) مقسومًا عليه، ولأن الميل يساوي 2g في (ρs ناقص ρo) مقسومًا على 9η فاللزوجة المستخرجة هي η تساوي ضعف g في فرق الكثافتين المعلنين مقسومًا على 9 في الميل، بعد تحويل الميل إلى وحدات SI بضربه في 10 أس 6. تُقارن η المستخرجة بالقيمة المقبولة لزيت الخروع وتُحسب نتيجتك 100 ناقص نسبة الخطأ. والبوابات معلنة وصادقة: لا إسقاط والغطاء على الحافة لأن الكرة لا تصل إلى الزيت أصلًا؛ ولا تسجيل وكرة تهبط أو ساعة تعمل لأن الصف يحتاج سقوطًا مكتملًا وزمنًا واقفًا نهائيًا؛ ولا يقبل زمن واقف لا يتجاوز نصف ثانية لأنه لا يمكن أن يكون زمن عبور حقيقيًا بين العلامتين في هذا الزيت؛ ولا استخراج قبل أربعة صفوف بأحجام كرات مختلفة لأن الميل يحتاج مدى مربعات الأنصاف كلها.",
        watch:"أخطاء شائعة: بدء التوقيت لحظة الإسقاط بدل لحظة عبور العلامة العليا، فمنطقة الدخول فوقها ليست من مسافة السقوط المعلنة. وإيقاف الساعة عند وصول الكرة إلى القاع بدل عبور العلامة السفلى. والضغط على وسادة الساعة متأخرًا عند علامة وأبكر عند الأخرى بلا اتساق، فالرد المتسق عند العلامتين يلغي أثره بنفسه تقريبًا بينما الرد المتذبذب يدخل كاملًا في الزمن. وقراءة قطر الكرة من شريحة الصينية بدل الميكرومتر، فالقطر الذي يدخل الصف هو قطر الميكرومتر الواقف. وتبديل الكرة في منتصف توقيت لم يُسجل، فالتبديل يصفّر الساعة والسقوط المعلّق. والظن أن خط الرسم قد يقطع محور السرعة عند قيمة موجبة، والحقيقة أنه يمر بالأصل حتمًا لأن السرعة الحدية تصفر مع نصف القطر، وأي إزاحة في خطك دليل خطأ ثابت في توقيتك أو قراءتك."
      },
      en:{
        aim:"To measure the viscosity eta of castor oil by Stokes' falling ball method: a steel ball of stated diameter d, chosen from the tray of four balls at the top of the scene (2.5, 3.0, 4.0 and 5.0 mm), whose diameter you read yourself on the drawn micrometer in the measurement unit, is dropped into the tall cylinder of oil and timed, by your own taps on the pad of the drawn stopwatch, as it crosses between the two marks with the stated fall distance L equal to 0.40 m between them, giving its terminal velocity v from L over your time; you repeat with all four balls, then plot v against the square of the radius, r squared, obtaining a straight line through the origin whose slope equals 2 g times the difference of the stated steel and oil densities (rho s equal to 7800 and rho o equal to 961 kg/m3) divided by 9 eta, extract eta from the slope, and compare it with the accepted value for castor oil, which stays hidden until the extraction.",
        idea:"The idea is that a small ball falling through a viscous liquid is acted on by three forces: its weight downward, the buoyancy of the liquid upward, and a viscous drag upward that Stokes described as 6 pi times eta times r times v. At first the ball accelerates, but the drag grows with the speed until the three forces balance exactly, and from that moment the ball falls at a constant speed, its terminal velocity, which is why there is an entry zone of 0.10 m above the upper mark where the ball reaches its terminal velocity before the timing begins. From the force balance comes the relation: eta equals twice r squared times g times the density difference, divided by 9 times v, and because v itself is proportional to r squared, the straight line through the origin in the plot of v against r squared gathers your four measurements into one slope, and your reaction time at the two marks is a genuine part of every measurement that the slope divides over the four balls.",
        steps:[
          "Choose a ball by touching it in the ball tray at the top of the scene, note its stated diameter, then measure it yourself on the drawn micrometer in the measurement unit: the selected ball sits between the anvil and the spindle, so read the sleeve millimetres above the datum line, the half millimetre mark below it if one shows, and the thimble division that meets the datum line; the least count of the micrometer is 0.01 mm, and the radius r is half the diameter you read.",
          "Touch the cap on the rim of the cylinder to lift it off and set it down on the bench beside the cylinder: the bench starts with the cap on, and while it is on, dropping the ball is refused and no fall can start, and touching the cap where it rests on the bench puts it back on the rim and pauses dropping again, while a ball that is already falling finishes its fall.",
          "Touch the drop the ball pad on the measurement unit: the ball is released from the oil surface and sinks at its terminal velocity on one time base with the stopwatch, and the watch is zeroed with every new drop. Watch the ball cross the entry zone above the upper mark, and do not time there.",
          "Touch the stopwatch pad at the instant the centre of the ball crosses the upper mark to start the timing, and touch it again at the instant its centre crosses the lower mark to stop it: the time standing on the display of the watch is your own time, with your real reaction time, and it is what will be stamped into the row, truncated to centiseconds exactly as displayed.",
          "Record the row by touching the record row pad (or the record button below the workspace) after the ball has reached the bottom and the watch stands stopped: the bench stamps the standing micrometer diameter and the standing watch time exactly as they are, and computes the radius and its square, the terminal velocity from the stated L and your time, and the viscosity of the row from the Stokes relation, with no typing in any box.",
          "Repeat the measurement with all four balls of different sizes until your four rows are complete, then open the readings table from its button inside the workspace to review, and go down to the graph and extraction section below the workspace and read the extraction steps with your own numbers (the span of your squared radii, the change of the line's velocity, the slope, then eta from twice g times the density difference over 9 times the slope), compare your extracted viscosity with the accepted value revealed there, then press the finish the experiment and save my result button."
        ],
        extract:"From your own numbers: for every row the bench computes the terminal velocity v from the stated fall distance L equal to 0.40 m over your standing watch time, and the radius from the standing micrometer diameter, then plots your points of v against r squared for your four balls and fits them with a best fit line through the origin, necessarily, because a ball of zero radius has zero terminal velocity, and the slope is the change of the line's velocity, delta v, across the span of your squared radii, delta (r squared), divided by that span, and because the slope equals 2 g times (rho s minus rho o) divided by 9 eta, the extracted viscosity is eta equal to twice g times the difference of the two stated densities, divided by 9 times the slope, after converting the slope to SI units by multiplying by ten to the sixth. Your extracted eta is compared with the accepted value for castor oil, and your score is 100 minus the percentage error. The gates are stated and honest: no dropping while the cap is on the rim, because the ball cannot reach the oil at all; no recording while a ball is falling or the watch is running, because a row needs a completed fall and a final standing time; no standing time of half a second or less is accepted, because it cannot be a real crossing time between the marks in this oil; and no extraction before four rows at different ball sizes, because the slope needs the span of all the squared radii.",
        watch:"Common mistakes: starting the timing at the moment of the drop instead of the moment of crossing the upper mark, for the entry zone above it is not part of the stated fall distance. Stopping the watch when the ball reaches the bottom instead of when it crosses the lower mark. Pressing the watch pad late at one mark and early at the other without consistency, for a consistent reaction at the two marks cancels itself almost completely, while a wavering reaction enters the time in full. Reading the diameter of the ball from the tray chip instead of the micrometer, for the diameter that enters the row is the standing micrometer diameter. Switching the ball in the middle of a timing you have not recorded, for switching zeroes the watch and the pending fall. And thinking the graph line may cut the velocity axis at a positive value, when in truth it must pass through the origin, because the terminal velocity vanishes with the radius, and any offset in your line is evidence of a fixed error in your timing or your reading."
      }
    }
  }
});

/* ---------- Exp 8 F1 bench builder ---------- */
function buildVisc2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.capped===undefined)b.capped=true;
  if(b.watchOn===undefined){b.watchOn=false;b.watchAcc=0;b.watchT0=0;}
  if(b.dropped===undefined)b.dropped=false;
  if(b.sel===undefined)b.sel="ball";
  if(b.tblOpen===undefined)b.tblOpen=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="visc2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="visc2Scene" dir="ltr" tabindex="0" style="margin-top:6px" aria-label="${T("مساحة عمل تجربة اللزوجة: المس كرة في الصينية لاختيارها وقطرها على الميكرومتر المرسوم، والمس غطاء الأسطوانة لرفعه أو إعادته، والمس وسادات وحدة القياس لإسقاط الكرة وتشغيل ساعة الإيقاف وإيقافها وتسجيل الصف، والأسهم تنقّل الاختيار بين التحكمات","The viscosity workspace: touch a ball in the tray to select it, with its diameter on the drawn micrometer, touch the cylinder cap to lift it off or put it back, touch the pads of the measurement unit to drop the ball, start and stop the stopwatch and record the row, and the arrow keys move the selection between the controls")}"><svg id="visc2Svg" viewBox="0 0 ${VISC2.GEO.W} ${VISC2.GEO.H}" style="touch-action:none" role="img" aria-label="${T("منصة لزوجة واقعية: أسطوانة زيت خروع طويلة بعلامتين وغطاء، وصينية أربع كرات صلب، ووحدة قياس مرسومة فيها ميكرومتر وساعة إيقاف ووسادات إسقاط وتسجيل","A realistic viscosity bench: a tall castor oil cylinder with two marks and a cap, a tray of four steel balls, and a drawn measurement unit with a micrometer, a stopwatch and drop and record pads")}"></svg></div>
   <div id="visc2Read" style="margin-top:6px"></div>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn ghost" id="visc2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="visc2RecBtn" style="flex:1;min-height:52px;min-width:150px">${T("تسجيل الصف","Record row")}</button>
   </div>
   <p class="small lab-hint" id="visc2Hint"></p>
   <div id="visc2TblPanel" style="display:none"></div>
   <div id="visc2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#visc2Hint");
  const svg=q("#visc2Svg");
  const paintScene=()=>{
    if(svg)svg.innerHTML=visc2SceneInner(session);
    const st=q("#visc2State");
    if(st)st.textContent=session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("زيت الخروع: كثافته المعلنة ","Castor oil: its stated density ")+"ρo = "+LAB_VISC.rhoOil+" kg/m³"+T(" · كثافة الصلب المعلنة "," · stated steel density ")+"ρs = "+LAB_VISC.rhoSteel+" kg/m³"+T(" · مسافة السقوط بين العلامتين "," · fall distance between the marks ")+"L = "+LAB_VISC.fallM.toFixed(2)+" m"+T(" · الكرة المختارة قطرها على الميكرومتر "," · the selected ball's diameter on the micrometer ")+"d = "+LAB_VISC.ballsD[b.ball].toFixed(1)+" mm"+T(" · الكرات المسجلة: "," · balls recorded: ")+session.rows.length+" / 4";
    const rd=q("#visc2Read");
    if(rd){
      rd.innerHTML=session.finished?`<p class="small" style="text-align:center;margin:0">${T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")}</p>`
      :b.capped?`<p class="small" style="text-align:center;margin:0">${T("الغطاء على حافة الأسطوانة: المسه لرفعه ووضعه على المنصة بجانبها، فما دام في مكانه لا يمكن إسقاط الكرة.","The cap is on the rim of the cylinder: touch it to lift it off and set it on the bench beside the cylinder, for while it is on, the ball cannot be dropped.")}</p>`
      :b.falling?`<p class="small" style="text-align:center;margin:0">${T("الكرة تهبط بسرعتها الحدية: شغّل ساعة الإيقاف بوسادتها لحظة عبور مركز الكرة العلامة العليا، وأوقفها لحظة عبورها العلامة السفلى.","The ball is sinking at its terminal velocity: start the stopwatch with its pad at the instant the centre of the ball crosses the upper mark, and stop it at the instant it crosses the lower mark.")}</p>`
      :b.dropped?`<p class="small" style="text-align:center;margin:0">${T("وصلت الكرة إلى القاع وساعتك واقفة على زمنك: سجّل الصف من وسادة التسجيل فيُختم قطر الميكرومتر وزمن الساعة كما يقفان، أو أسقط الكرة من جديد لإعادة التوقيت.","The ball has reached the bottom and your watch stands at your time: record the row from the record pad and the micrometer diameter and the watch time are stamped as they stand, or drop the ball again to time it afresh.")}</p>`
      :`<p class="small" style="text-align:center;margin:0">${T("اختر كرة من الصينية واقرأ قطرها على الميكرومتر، ثم أسقطها من وسادة الإسقاط ووقّت عبورها بين العلامتين بساعة الإيقاف وبضغطاتك.","Choose a ball from the tray and read its diameter on the micrometer, then drop it from the drop pad and time its crossing between the marks with the stopwatch, with your own taps.")}</p>`;
    }
    const tb=q("#visc2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
  };
  const paint=()=>{paintScene();paintVisc2Data(session);};
  session._visc2Paint=paint;
  const resetWatch=()=>{b.watchOn=false;b.watchAcc=0;b.watchT0=0;};
  const selectBall=i=>{
    if(session.finished||b.falling||i===b.ball)return;
    b.ball=i;b.ballPos=0;b.dropped=false;resetWatch();
    hint.textContent=T("اخترت الكرة ذات القطر ","You chose the ball of diameter ")+LAB_VISC.ballsD[i].toFixed(1)+" mm"+T(": قطرها يقف الآن على الميكرومتر في وحدة القياس، اقرأه بعينك ثم أسقطها ووقّتها.",": its diameter now stands on the micrometer in the measurement unit, read it with your eye, then drop it and time it.");
    paint();
  };
  const toggleCap=()=>{
    if(session.finished)return;
    b.capped=!b.capped;
    hint.textContent=b.capped?T("أُعيد الغطاء إلى حافة الأسطوانة: إسقاط الكرة متوقف حتى ترفعه من جديد بلمسه.","The cap is back on the cylinder rim: dropping the ball is paused until you lift it off again by tapping it."):T("رُفع الغطاء عن الأسطوانة ووُضع على المنصة بجانبها: يمكنك الآن إسقاط الكرة والتوقيت والتسجيل كالمعتاد.","The cap is lifted off the cylinder and set on the bench beside it: you can now drop the ball, time it and record as usual.");
    paintScene();
  };
  const drop=()=>{
    if(session.finished)return;
    if(b.capped){hint.textContent=T("الأسطوانة مغطاة: ارفع الغطاء أولًا بلمسه على حافة الأسطوانة وضعه على المنصة، فما دام الغطاء في مكانه لا يمكن إسقاط الكرة ولا يبدأ أي سقوط أو توقيت.","The cylinder is capped: lift the cap off first by tapping it on the cylinder rim and set it on the bench, because while the cap is on, the ball cannot be dropped and no fall or timing can start.");return;}
    if(b.falling){hint.textContent=T("الكرة تهبط بالفعل: انتظر حتى تصل إلى القاع قبل إسقاطها من جديد، حتى لا يضيع توقيتك الحالي.","The ball is already falling: wait until it reaches the bottom before dropping it again, so your current timing is not lost.");return;}
    b.ballPos=0;b.falling=true;b.fallT0=performance.now();b.dropped=false;
    resetWatch();
    paintScene();
    hint.textContent=T("سقطت الكرة: راقب العلامة العليا وشغّل الساعة عند عبور مركز الكرة لها.","The ball is dropped: watch the upper mark and start the watch as the centre of the ball crosses it.");
  };
  const toggleWatch=()=>{
    if(session.finished)return;
    if(b.watchOn){b.watchAcc+=(performance.now()-b.watchT0)/1000;b.watchOn=false;}
    else{b.watchT0=performance.now();b.watchOn=true;}
    paintScene();
  };
  const record=()=>{
    if(session.finished)return;
    if(b.falling){hint.textContent=T("الكرة ما تزال تهبط: انتظر حتى تصل إلى القاع ويكتمل السقوط، ثم أوقف الساعة وسجّل الصف.","The ball is still falling: wait until it reaches the bottom and the fall is complete, then stop the watch and record the row.");return;}
    if(!b.dropped){hint.textContent=T("أسقط الكرة أولًا من وسادة الإسقاط ووقّت سقوطها بين العلامتين، فالصف يُختم من سقوط مكتمل وزمن ساعة واقف.","Drop the ball first from the drop pad and time its fall between the marks, for a row is stamped from a completed fall and a standing watch time.");return;}
    if(b.watchOn){hint.textContent=T("ساعة الإيقاف ما تزال تعمل: أوقفها بلمس وسادتها عند عبور الكرة العلامة السفلى (أو الآن إن فاتك العبور) حتى يقف زمنها، ثم سجّل الصف.","The stopwatch is still running: stop it by touching its pad at the crossing of the lower mark (or now, if you missed the crossing) so its time stands still, then record the row.");return;}
    const tRec=Math.floor(visc2WatchSec(b)*100)/100;
    if(!(tRec>0.5)){hint.textContent=T("الزمن الواقف على الساعة "+visc2ClockTxt(visc2WatchSec(b))+" لا يمكن أن يكون زمن عبور حقيقيًا بين العلامتين في هذا الزيت: شغّل الساعة عند عبور العلامة العليا وأوقفها عند عبور السفلى، فكل سقوط هنا يستغرق ثواني حقيقية عدة.","The time standing on the watch, "+visc2ClockTxt(visc2WatchSec(b))+", cannot be a real crossing time between the marks in this oil: start the watch at the crossing of the upper mark and stop it at the crossing of the lower one, for every fall here takes several real seconds.");return;}
    const d=LAB_VISC.ballsD[b.ball],rMm=d/2,v=LAB_VISC.fallM/tRec,eta=viscEta(rMm,v);
    const row={ball:b.ball,d:d,r:rMm,L:LAB_VISC.fallM,t:tRec,v:v,eta:eta};
    const ix=session.rows.findIndex(rw=>rw.ball===row.ball);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    hint.textContent=T("سُجل الصف في الجدول: ","The row is recorded in the table: ")+"d = "+d.toFixed(1)+" mm, t = "+tRec.toFixed(2)+" s, v = "+v.toFixed(3)+" m/s"+T(" كما وقفت أدواتك. اختر كرة أخرى بحجم مختلف وكرر القياس.",", exactly as your instruments stood. Choose another ball of a different size and repeat the measurement.");
    paint();
  };
  session._visc2Record=record;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#visc2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#visc2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#visc2RecBtn").onclick=()=>{b.sel="rec";record();};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through the
     letterbox aware transform. Every tap acts at pointerdown
     itself: a tray ball selects itself, the cap toggles, the
     watch pad starts and stops the watch, the drop pad releases
     the ball and the record pad stamps the standing values. Hit
     areas cover the whole drawing of each control. */
  const G=VISC2.GEO;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/G.W,r.height/G.H);
    const ox=(r.width-G.W*sc)/2,oy=(r.height-G.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,R)=>p.x>=R.x&&p.x<=R.x+R.w&&p.y>=R.y&&p.y<=R.y+R.h;
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      const p=svgPt(e);
      if(inRect(p,G.RPAD)){b.sel="rec";record();e.preventDefault();return;}
      if(inRect(p,G.DPAD)){b.sel="drop";drop();e.preventDefault();return;}
      if(inRect(p,G.WPAD)){b.sel="watch";toggleWatch();e.preventDefault();return;}
      if(b.capped){if(p.x>=132&&p.x<=298&&p.y>=6&&p.y<=62){b.sel="cap";toggleCap();e.preventDefault();return;}}
      else if(p.x>=4&&p.x<=128&&p.y>=444&&p.y<=492){b.sel="cap";toggleCap();e.preventDefault();return;}
      const TR=G.TRAY;
      for(let i=0;i<LAB_VISC.ballsD.length;i++){
        const cx0=TR.x0+i*(TR.w+TR.gap);
        if(p.x>=cx0&&p.x<=cx0+TR.w&&p.y>=TR.y&&p.y<=TR.y+TR.h){b.sel="ball";selectBall(i);e.preventDefault();paintScene();return;}
      }
    });
  }
  const sceneBox=q("#visc2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const order=["ball","cap","watch","drop","rec"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=0;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      const d=e.key==="ArrowRight"?1:-1;
      if(b.sel==="ball")selectBall((b.ball+d+LAB_VISC.ballsD.length)%LAB_VISC.ballsD.length);
      else{b.sel=order[(ix+d+order.length)%order.length];paintScene();}
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.sel==="cap")toggleCap();
      else if(b.sel==="watch")toggleWatch();
      else if(b.sel==="drop")drop();
      else if(b.sel==="rec")record();
      paintScene();
    }
  });
  paint();
  /* One time base: the loop advances the fall from its drop
     anchor and the drawn stopwatch from its own start anchor on
     the same performance clock, and both render from that
     standing state, so the ball and the watch can never
     disagree. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(!document.getElementById("visc2Scene"))return;
    if(b.falling){
      const v=viscVel(LAB_VISC.ballsD[b.ball]/2);
      b.ballPos=v*(performance.now()-b.fallT0)/1000;
      if(b.ballPos>=G.END_M){
        b.ballPos=G.END_M;b.falling=false;b.dropped=true;
        hint.textContent=T("وصلت الكرة إلى قاع الأسطوانة: أوقف ساعة الإيقاف إن كانت تعمل، ثم سجّل الصف من وسادة التسجيل فيُختم زمنك الواقف وقطر الميكرومتر.","The ball has reached the bottom of the cylinder: stop the stopwatch if it is running, then record the row from the record pad and your standing time and the micrometer diameter are stamped.");
        paint();
        window.__raf=requestAnimationFrame(loop);
        return;
      }
      const ball=svg?svg.querySelector("#visc2Ball"):null;
      if(ball)ball.setAttribute("transform","translate("+G.CX+" "+visc2Y(b.ballPos).toFixed(1)+")");
    }
    if(b.watchOn&&svg){
      const wt=svg.querySelector("#visc2WatchT");
      if(wt){const s=visc2ClockTxt(visc2WatchSec(b));if(wt.textContent!==s)wt.textContent=s;}
    }
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}

/* ---------- Exp 8 F1 readings table, graph and extraction ---------- */
function paintVisc2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#visc2TblPanel"),pG=stage.querySelector("#visc2Data");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: كثافة زيت الخروع ","The stated bench constants: the density of the castor oil is ")}<b dir="ltr">ρo = ${LAB_VISC.rhoOil} kg/m³</b>${T(" وكثافة الصلب "," and the density of the steel is ")}<b dir="ltr">ρs = ${LAB_VISC.rhoSteel} kg/m³</b>${T("، ومسافة السقوط بين العلامتين "," , the fall distance between the marks is ")}<b dir="ltr">L = ${LAB_VISC.fallM.toFixed(2)} m</b>${T(" ومنطقة الدخول فوق العلامة العليا "," and the entry zone above the upper mark is ")}<b dir="ltr">${LAB_VISC.entryM.toFixed(2)} m</b>${T("، وميكرومتر أصغر تدريج فيه "," , a micrometer of least count ")}<b dir="ltr">0.01 mm</b>${T(" وساعة إيقاف تُختم أزمنتها مقصوصة إلى أجزاء المئة من الثانية كما تعرض، وg تساوي "," and a stopwatch whose times are stamped truncated to centiseconds exactly as displayed, and g equal to ")}<b dir="ltr">9.81 m/s²</b>${T(". كل قطر في الجدول هو قطر الميكرومتر الواقف وكل زمن هو زمن ساعتك الواقف بضغطاتك أنت."," . Every diameter in the table is the standing micrometer diameter and every time is your standing watch time, from your own taps.")}</p>`;
  if(rows.length){
    const body=rows.slice().sort((a,c)=>a.ball-c.ball).map(r=>{const i=rows.indexOf(r);return `<tr><td dir="ltr">${(+r.d).toFixed(1)}</td><td dir="ltr">${(+r.r).toFixed(2)}</td><td dir="ltr">${(r.r*r.r).toFixed(3)}</td><td dir="ltr">${(+r.L).toFixed(2)}</td><td dir="ltr">${(+r.t).toFixed(2)}</td><td dir="ltr">${(+r.v).toFixed(3)}</td><td dir="ltr">${(+r.eta).toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dvisc2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("");
    th+=`<table class="tt"><thead><tr><th>${T("القطر d (مم)","Diameter d (mm)")}</th><th>${T("نصف القطر r (مم)","Radius r (mm)")}</th><th dir="ltr">r² (mm²)</th><th>${T("المسافة L (م)","Distance L (m)")}</th><th>${T("الزمن t (ث)","Time t (s)")}</th><th>${T("السرعة v (م/ث)","Velocity v (m/s)")}</th><th>${T("لزوجة الصف η (Pa·s)","Row viscosity η (Pa·s)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد: اختر كرة من الصينية، وارفع الغطاء بلمسه، واقرأ قطر الكرة على الميكرومتر، وأسقطها ووقّت عبورها بين العلامتين بساعة الإيقاف وبضغطاتك، ثم سجّل صفّها، وكرر مع الكرات الأربع.","No rows yet: choose a ball from the tray, lift the cap off by touching it, read the ball's diameter on the micrometer, drop it and time its crossing between the marks with the stopwatch and your own taps, then record its row, and repeat with the four balls.")}</p>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-dvisc2]").forEach(bt=>bt.onclick=()=>{session.rows.splice(+bt.dataset.dvisc2,1);if(session._visc2Paint)session._visc2Paint();else paintVisc2Data(session);});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("اللزوجة هي ضعف g في فرق الكثافتين على 9 في ميل خط السرعة ضد مربع نصف القطر","The viscosity is twice g times the density difference over 9 times the slope of the line of velocity against squared radius")}</h3>`;
  const distinct=new Set(rows.map(r=>r.ball)).size;
  if(rows.length<4||distinct<4){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل ","Record ")}${AR(4)}${T(" صفوف على الأقل بأحجام كرات مختلفة لفتح الرسم والاستخراج: سرعتك الحدية مقابل مربع نصف القطر، ولزوجتك من ميل خطها. عندك الآن "," rows at least, at different ball sizes, to unlock the graph and extraction: your terminal velocity against the squared radius, and your viscosity from the slope of its line. You currently have ")}${AR(rows.length)}${T(" صفوف عند "," rows at ")}${AR(distinct)}${T(" من "," of ")}${AR(4)}${T(" أحجام مختلفة."," different sizes.")}</p>`;
    pG.innerHTML=out;
    return;
  }
  const rs=rows.slice().sort((a,c)=>(a.r*a.r)-(c.r*c.r));
  const slope=viscSlope(rs);
  if(!(slope>0)){
    out+=`<p class="small" style="margin:6px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    pG.innerHTML=out;
    return;
  }
  const slopeSI=slope*1e6;
  const eta=2*9.81*(LAB_VISC.rhoSteel-LAB_VISC.rhoOil)/(9*slopeSI),acc=LAB_VISC.eta;
  const pctErr=Math.abs(eta-acc)/acc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  const xLo=rs[0].r*rs[0].r,xHi=rs[rs.length-1].r*rs[rs.length-1].r;
  const dR2=xHi-xLo,dV=slope*dR2;
  out+=`<p class="small" style="margin:6px 0 0">${T("رسمك من قراءاتك أنت: سرعتك الحدية v مقابل مربع نصف القطر r² لكراتك الأربع، مع خط أفضل مطابقة يمر بنقطة الأصل، لأن كرة نصف قطرها صفر سرعتها الحدية صفر.","Your graph, from your own readings: your terminal velocity v against the squared radius r² for your four balls, with a best fit line through the origin, because a ball of zero radius has zero terminal velocity.")}</p>`;
  out+=labPlot12(rs.map(r=>({x:r.r*r.r,y:r.v})),{prefix:"visc2G",aria:T("رسم السرعة الحدية مقابل مربع نصف القطر مع خط أفضل مطابقة يمر بنقطة الأصل","Scatter graph of terminal velocity against squared radius with a best fit line through the origin"),xTitle:"r² (mm²)",yTitle:T("السرعة الحدية v (م/ث)","Terminal velocity v (m/s)"),fit:{slope:slope,inter:0},zeroX:true,zeroY:true,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(2)});
  out+=`<p class="lab-eq" dir="ltr">v = ${slope.toFixed(5)} · r²</p>`;
  out+=`<div class="lab-extract">
   <div class="lab-xrow"><span>${T("تغيّر سرعة خطك على مدى مربعات أنصاف أقطارك Δv","Change of your line's velocity across your squared radii, Δv")}</span><b dir="ltr">${dV.toFixed(3)} m/s</b></div>
   <div class="lab-xrow"><span>${T("مدى مربعات أنصاف أقطارك Δ(r²)","Span of your squared radii, Δ(r²)")}</span><b dir="ltr">${dR2.toFixed(3)} mm²</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δv ÷ Δ(r²)","Slope of the best fit line = Δv ÷ Δ(r²)")}</span><b dir="ltr">${dV.toFixed(3)} ÷ ${dR2.toFixed(3)} = ${slope.toFixed(5)} (m/s)/mm²</b></div>
   <div class="lab-xrow"><span>${T("اللزوجة η التي استخرجتها من ميل خطك","Your viscosity η, extracted from your line's slope")}</span><b dir="ltr">${eta.toFixed(3)} Pa·s</b></div>
   <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">η = 2 g (ρs − ρo) / (9 × slope) = 2 × 9.81 × (${LAB_VISC.rhoSteel} − ${LAB_VISC.rhoOil}) / (9 × ${slopeSI.toFixed(0)})</p>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لزيت الخروع","Accepted value for castor oil")}</span><b dir="ltr">${acc.toFixed(2)} Pa·s</b></div>
   <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="visc2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#visc2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    b.falling=false;b.watchOn=false;
    try{window.LAB_REPORT={n:8,rows:rs.map(r=>[+r.d,+r.r,+r.t.toFixed(2),+r.v.toFixed(4),+r.eta.toFixed(3)]),cols:{a:["القطر d (mm)","Diameter d (mm)"],b:["نصف القطر r (mm)","Radius r (mm)"],c:["الزمن t (s)","Time t (s)"],d:["السرعة v (m/s)","Velocity v (m/s)"],e:["لزوجة الصف η (Pa·s)","Row viscosity η (Pa·s)"]},meta:{slope:+slope.toFixed(5),slopeSI:+slopeSI.toFixed(0)},graph:{pts:rs.map(r=>[+(r.r*r.r).toFixed(3),+r.v.toFixed(4)])},result:{sym:"η",value:+eta.toFixed(3),unit:"Pa·s",accepted:acc,errPct:pctErr}};}catch(e){}
    const explain=T(
      "قست لزوجة زيت الخروع بطريقة ستوكس بنفسك: قرأت قطر كل كرة على الميكرومتر المرسوم، ورفعت غطاء الأسطوانة بلمسه، وأسقطت كل كرة من وسادة الإسقاط ووقّتّ سقوطها على مسافة 0.40 م بين العلامتين بساعة الإيقاف المرسومة وبضغطاتك، فسُجلت أزمنتها كما وقفت على شاشة الساعة، وحسبت سرعتها الحدية من قراءاتك، ثم رسمت السرعة الحدية مقابل مربع نصف القطر من صفوفك أنت فجاء ميل خط أفضل مطابقة المار بنقطة الأصل مساويًا "+slope.toFixed(5)+" (م/ث)/مم². ولأن الميل يساوي 2g في فرق الكثافتين مقسومًا على 9η، وكثافة الصلب المعلنة "+LAB_VISC.rhoSteel+" كجم/م³ وكثافة الزيت المعلنة "+LAB_VISC.rhoOil+" كجم/م³، استخرجت اللزوجة مساوية "+eta.toFixed(3)+" Pa·s، مقابل القيمة المقبولة "+acc.toFixed(2)+" Pa·s، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. أكبر مصادر الخطأ هنا هما زمن رد فعلك عند العلامتين، ودقة قراءة القطر لأن السرعة تعتمد على مربع نصف القطر، ولهذا تحسّن الكرات الأبطأ سقوطًا الميل لأن توقيتها أصدق.",
      "You measured the viscosity of castor oil by Stokes' method yourself: you read the diameter of every ball on the drawn micrometer, lifted the cylinder cap off by touching it, dropped every ball from the drop pad and timed its fall over the 0.40 m between the marks with the drawn stopwatch and your own taps, and its times were recorded exactly as they stood on the display of the watch, and you computed its terminal velocity from your readings, then plotted the terminal velocity against the squared radius from your own rows, and the slope of the best fit line through the origin came out as "+slope.toFixed(5)+" (m/s)/mm². Because the slope equals 2 g times the density difference divided by 9 eta, and the stated steel density is "+LAB_VISC.rhoSteel+" kg/m3 and the stated oil density is "+LAB_VISC.rhoOil+" kg/m3, you extracted the viscosity as "+eta.toFixed(3)+" Pa·s, against the accepted value of "+acc.toFixed(2)+" Pa·s, a percentage error of "+pctErr.toFixed(1)+"%. The largest error sources here are your reaction time at the two marks and the precision of the diameter reading, because the velocity depends on the square of the radius, which is why the slower falling balls improve the slope: their timing is more honest.");
    completeExp(session.exp,score,explain);
    if(session._visc2Paint)session._visc2Paint();
  };
}
LAB_BENCH_BUILDERS[8]=buildVisc2Bench;

