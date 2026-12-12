/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 2 (Newton's law of
   cooling, the heat specialty opener. A vessel of hot liquid of
   stated initial temperature T0 cools in surroundings of stated
   ambient temperature Ta, and the temperature excess decays
   exponentially. The three vessels on the drawn sample shelf
   (bare metal, insulated, double-walled) are the samples: each
   keeps its own rows, clock and extraction, its cooling
   constant k stays hidden until the extraction, and completing
   one vessel is enough. The learner lowers the drawn
   thermometer into the liquid, runs the drawn stopwatch (the
   stated x8 experiment-time scale), records rows stamped from
   the standing watch time and thermometer reading, and extracts
   k from the slope of the ln(T minus Ta) against time line).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 2; it is cached by the
   browser after that first load. The one deliberate difference
   from the inline original is text composition only: the bench
   state line (#cl2State) is composed as the batch standard
   three short lines (Step / Recorded / Next) by the new
   cl2StageText, every value still read from the same bench
   Heat Batch 1 retrofit (2026-12-11): the in-scene vessel
   shelf is removed (samples live in the dock popover and
   glass menu only), the sensed temperature carries
   per-session seeded scatter at instrument granularity, both
   graph axes and the table headers stand from empty, and
   menu controls mirror the thermometer and stopwatch. The
   superseded first-generation cooling bench
   (coolTempAt, coolSceneSVG, resetCoolRun, buildCoolBench,
   paintCoolData), which the shipped registration had already
   replaced with this bench, was removed from index.html in the
   same conversion: grep proof at build time, zero references
   to any of those names outside their own span and the initial
   LAB_BENCH_BUILDERS entry, which no longer names buildCoolBench.
   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[2] = buildCool2Bench) and publishes
   window.ORB_LAB_2 = { meta: { id: 2, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.
   What stays in index.html on purpose, mirroring the Exp 60
   split: the LAB_DEFS[2] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built),
   the theory, quiz and numeric content for experiment 2, the
   vessel table LAB_COOL_VESSELS (shared shell data named
   below), and the fs2 workspace shell, prep contract and
   prediction, free play, sound and Orbi guidance blocks, which
   read this module's functions at run time behind their
   existing typeof guards. Shared primitives that stay in the
   shell and are named here: the platform helpers T, LANG,
   feedbackBox, typesetInlineTex, renderLabInstructions and
   completeExp, the vessel table LAB_COOL_VESSELS and the kit
   helpers labFit and labPlot12. No cl2 helper is called
   directly by any other experiment's bench (grep proof at
   build time: zero references to CL2, buildCool2Bench,
   paintCool2Data or any cl2 function outside this module
   across index.html and labs/*.js).
   ===================================================================== */
/* Typed readings (keypad campaign, heat and magnetism batch):
   Record opens the Orbita keypad; the student reads the scale,
   thermometer, meter or display and types the value, recorded
   exactly as typed into table, graph, extraction and the
   score out of 100 by deviation bands. Only impossible
   entries outside the instrument range are rejected, named
   by the pad. _true is only the no-keypad fallback. Timer
   marks and set stations remain instrument capture, named. */
var orbGradeB=function(e){e=Math.abs(+e||0);
  return typeof orbGrade==="function"?orbGrade(e):
    e<=1.5?100:e<=2.5?95:e<=3.5?90:e<=5?80:e<=7.5?65:
    e<=10?50:e<=15?35:e<=25?20:10;};
var orbGradeTextB=function(e){
  return typeof orbGradeText==="function"?orbGradeText(e):
    "Deviation "+Math.abs(+e||0).toFixed(2)+"% · Marks "+
    orbGradeB(e)+"/100";};
var typeRec=function(fields,fn){
  if(typeof orbKeypad==="function")
    orbKeypad({fields:fields,onDone:fn});
  else fn(fields.map(function(f){return f._true;}));};
/* ---------------- Experiment 2: Newton's law of cooling ---------------- */
const CL2={
  TS:8, /* experiment seconds per real second (def.model.timeScale) */
  GEO:{W:720,H:470,
    THX_IN:150,THX_OUT:300, /* thermometer tube centre, immersed / in stand */
    TH_TOP:56,TH_BOT:296,TH_TMIN:-10,TH_TMAX:110, /* scale plate: y of TMAX / TMIN */
    STRIP:{x:384,y:56,w:44,h:240,win:6}, /* magnified scale strip, +-win deg */
    WATCH:{x:444,y:64,w:264,h:150}, /* drawn stopwatch unit */
    WBTN:{x:460,y:158,w:118,h:40}, /* start / pause drawn button */
    RBTN:{x:590,y:158,w:102,h:40}, /* reset drawn button */
    SHELF:{x:16,y:372,w:216,h:64,gap:12} /* vessel sample shelf cells */
  }
};
function cl2YOfT(t){const G=CL2.GEO;return G.TH_BOT-(t-G.TH_TMIN)*(G.TH_BOT-G.TH_TOP)/(G.TH_TMAX-G.TH_TMIN);}
function cl2TempAt(b,tExp){return b.Tamb+(b.T0-b.Tamb)*Math.exp(-LAB_COOL_VESSELS[b.vessel].k*tExp);}
function cl2DispT(b){
  const t=b.tExp||0;
  const off=(typeof orbScatter==="function")
    ?orbScatter("cl2:"+b.vessel+":"+Math.round(t/5),0.25):0;
  return cl2TempAt(b,t)+off;
}
function cl2Sensed(b){return b.immersed?cl2DispT(b):b.Tamb;}
function cl2WatchText(tExp){
  const t10=Math.max(0,Math.round(tExp*10)),m=Math.floor(t10/600),st=t10-m*600;
  return String(m).padStart(2,"0")+":"+String(Math.floor(st/10)).padStart(2,"0")+"."+(st%10);
}
function cl2Rows(b){return b.rowsBy[b.vessel];}
function cl2Extract(rows){
  if(!rows||rows.length<6)return {ok:false};
  const fit=labFit(rows,"t","lnV");
  if(!fit||!(fit.slope<0))return {ok:false,fit:fit};
  return {ok:true,fit:fit,slope:fit.slope,inter:fit.inter,k:-fit.slope};
}
function cl2Gate(b,rows){
  let mxT=-Infinity,mnT=Infinity;rows.forEach(r=>{mxT=Math.max(mxT,r.T);mnT=Math.min(mnT,r.T);});
  const range=rows.length?mxT-mnT:0;
  const firstOk=rows.length?rows[0].T>=b.T0-4:false;
  const minDiff=rows.length?mnT-b.Tamb:0;
  return {n:rows.length,range:range,firstOk:firstOk,minDiff:minDiff,
    ok:rows.length>=6&&range>=40&&firstOk&&minDiff>=12};
}
function cl2SceneInner(b){
  const G=CL2.GEO,dispT=cl2DispT(b),sensed=cl2Sensed(b);
  const f=Math.max(0,Math.min(1,(dispT-b.Tamb)/Math.max(1,(b.T0-b.Tamb))));
  const r=Math.round(80+140*f),g=Math.round(130-45*f),bl=Math.round(205-150*f);
  const rt=Math.min(255,r+34),gt=Math.min(255,g+28),bt=Math.min(255,bl+24);
  const ph=performance.now()/1000;
  let steam="";
  if(f>0.22){
    const base=0.25+0.5*f;
    steam=[86,140,194].map((x,i)=>{
      const oy=(Math.sin(ph*1.3+i*2.1)*3.5).toFixed(1);
      const op=(base*(0.65+0.35*Math.sin(ph*1.3+i*2.1))).toFixed(2);
      return `<path d="M${x} 84 q9 -15 0 -30 q-9 -15 0 -28" fill="none" stroke="var(--muted)" stroke-width="3.5" stroke-linecap="round" opacity="${op}" transform="translate(0 ${oy})"/>`;
    }).join("");
  }
  const liq=`<rect x="62" y="146" width="156" height="178" rx="8" fill="url(#cl2LiqG)"/>
   <ellipse cx="140" cy="146" rx="78" ry="6" fill="rgb(${rt},${gt},${bt})" opacity=".85"/>`;
  let body="";
  if(b.vessel==="insulated"){
    body=`<rect x="48" y="96" width="184" height="238" rx="14" fill="url(#cl2JacketG)" stroke="var(--ink)" stroke-width="1.5"/>
   <rect x="62" y="112" width="156" height="212" rx="9" fill="var(--surface)" opacity=".92"/>${liq}
   <rect x="48" y="92" width="184" height="13" rx="6" fill="url(#cl2RimG)" stroke="var(--ink)" stroke-width="1.2"/>`;
  }else if(b.vessel==="double"){
    body=`<rect x="48" y="94" width="184" height="240" rx="13" fill="url(#cl2GlassG)" stroke="var(--muted)" stroke-width="2"/>
   <rect x="62" y="106" width="156" height="216" rx="10" fill="var(--surface)" opacity=".55" stroke="var(--muted)" stroke-width="1.5"/>${liq}
   <rect x="48" y="90" width="184" height="13" rx="6" fill="url(#cl2RimG)" stroke="var(--ink)" stroke-width="1.2"/>`;
  }else{
    body=`<rect x="56" y="100" width="168" height="232" rx="10" fill="url(#cl2MetalG)" stroke="var(--ink)" stroke-width="1.5"/>${liq}
   <rect x="48" y="92" width="184" height="14" rx="7" fill="url(#cl2RimG)" stroke="var(--ink)" stroke-width="1.2"/>`;
  }
  /* thermometer: one drawn instrument, two standing places */
  const tx=b.immersed?G.THX_IN:G.THX_OUT;
  let ticks="";
  for(let t=G.TH_TMIN;t<=G.TH_TMAX;t++){
    const y=cl2YOfT(t),len=t%10===0?12:(t%5===0?9:6);
    ticks+=`<line class="${t%10===0?"ins-tick-l":"ins-tick"}" x1="${tx+11}" y1="${y.toFixed(1)}" x2="${tx+11+len}" y2="${y.toFixed(1)}"/>`;
    if(t%10===0)ticks+=`<text class="ins-num" x="${tx+27}" y="${(y+3.5).toFixed(1)}">${t}</text>`;
  }
  const cTop=cl2YOfT(sensed);
  const bulbY=G.TH_BOT+16;
  const thermo=`<g id="cl2Thermo">
   <rect x="${tx-22}" y="30" width="56" height="300" fill="#ffffff" opacity="0"/>
   <rect x="${tx-16}" y="36" width="70" height="${G.TH_BOT-G.TH_TOP+34}" rx="8" class="ins-plate"/>
   <rect x="${tx-6}" y="42" width="12" height="${G.TH_BOT-42+8}" rx="6" class="ins-glass"/>
   <rect x="${tx-2.6}" y="${cTop.toFixed(1)}" width="5.2" height="${(bulbY-cTop).toFixed(1)}" class="ins-liquid"/>
   <circle cx="${tx}" cy="${bulbY}" r="11" class="ins-glass"/><circle cx="${tx}" cy="${bulbY}" r="6.5" class="ins-liquid"/>
   ${ticks}
   <text class="ins-unit" x="${tx+6}" y="28" text-anchor="middle">°C</text>
  </g>
  ${b.immersed?"":`<rect x="${G.THX_OUT-26}" y="330" width="52" height="10" rx="3" fill="url(#cl2MetalG)" stroke="var(--ink)" stroke-width="1.2"/><rect x="${G.THX_OUT-3}" y="300" width="6" height="32" fill="url(#cl2MetalG)" stroke="var(--ink)" stroke-width="1"/>`}`;
  /* magnified scale strip: the +-win degrees around the sensed value */
  const S=G.STRIP,sY=v=>S.y+S.h/2-(v-sensed)*(S.h/(2*S.win));
  let stripTicks="";
  for(let d=-S.win;d<=S.win;d++){
    const v=Math.round(sensed)+d,y=sY(v);if(y<S.y+2||y>S.y+S.h-2)continue;
    stripTicks+=`<line class="ins-tick-l" x1="${S.x+S.w-14}" y1="${y.toFixed(1)}" x2="${S.x+S.w-2}" y2="${y.toFixed(1)}"/><text class="ins-num" x="${S.x+3}" y="${(y+3.5).toFixed(1)}" style="paint-order:stroke;stroke:var(--surface);stroke-width:3.5">${v}</text>`;
  }
  const strip=`<g id="cl2Strip">
   <rect x="${S.x}" y="${S.y}" width="${S.w}" height="${S.h}" rx="6" class="ins-plate"/>
   ${stripTicks}
   <line x1="${S.x+2}" y1="${sY(sensed).toFixed(1)}" x2="${S.x+S.w-2}" y2="${sY(sensed).toFixed(1)}" stroke="#d43a2f" stroke-width="2.4"/>
   <text class="ins-lc" x="${S.x+S.w/2}" y="${S.y+S.h+16}" text-anchor="middle">${T("مقياس مكبّر","Magnified")}</text>
  </g>`;
  /* drawn stopwatch unit: one clock for the model and the display */
  const W=G.WATCH,wb=G.WBTN,rb=G.RBTN;
  const watch=`<g id="cl2Watch">
   <rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="12" fill="url(#cl2PsuG)" stroke="var(--ink)" stroke-width="1.5"/>
   <rect x="${W.x+16}" y="${W.y+14}" width="${W.w-32}" height="52" rx="6" fill="#171f24"/>
   <text x="${W.x+W.w/2}" y="${W.y+52}" text-anchor="middle" fill="#dfe7ea" font-size="30" font-weight="700" font-family="monospace" dir="ltr">${cl2WatchText(b.tExp||0)}</text>
   <text x="${W.x+W.w/2}" y="${W.y+82}" text-anchor="middle" fill="${b.running?"#7fb069":"#9fb2ba"}" font-size="11" font-weight="700">${b.running?T("يمرّ زمن التجربة","EXPERIMENT TIME RUNNING"):T("زمن التجربة متوقف","EXPERIMENT TIME HELD")}</text>
   <rect x="${wb.x}" y="${wb.y}" width="${wb.w}" height="${wb.h}" fill="#ffffff" opacity="0"/>
   <rect x="${wb.x}" y="${wb.y}" width="${wb.w}" height="${wb.h}" rx="8" fill="${b.running?"#8a5f06":"var(--teal)"}"/>
   <text x="${wb.x+wb.w/2}" y="${wb.y+26}" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">${b.running?T("إيقاف مؤقت","Pause"):((b.tExp||0)>0?T("استئناف","Resume"):T("بدء التشغيل","Start"))}</text>
   <rect x="${rb.x}" y="${rb.y}" width="${rb.w}" height="${rb.h}" fill="#ffffff" opacity="0"/>
   <rect x="${rb.x}" y="${rb.y}" width="${rb.w}" height="${rb.h}" rx="8" fill="#46525b"/>
   <text x="${rb.x+rb.w/2}" y="${rb.y+26}" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">${T("تصفير","Reset")}</text>
   <text class="ins-lc" x="${W.x+W.w/2}" y="${W.y+W.h+18}" text-anchor="middle">${T("ساعة إيقاف زمن التجربة (×٨)","Experiment-time stopwatch (x8)")}</text>
  </g>`;
  const selFrame=(()=> {
    if(b.sel==="W")return `<rect x="${W.x-5}" y="${W.y-5}" width="${W.w+10}" height="${W.h+10}" rx="14" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="6 4"/>`;
    if(b.sel==="H")return `<rect x="${(b.immersed?G.THX_IN:G.THX_OUT)-20}" y="26" width="64" height="308" rx="10" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="6 4"/>`;
    return `<rect x="${W.x-5}" y="${W.y-5}" width="${W.w+10}" height="${W.h+10}" rx="14" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="6 4"/>`;
  })();
  return `
   <defs>
    <linearGradient id="cl2LiqG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(${rt},${gt},${bt})"/><stop offset="1" stop-color="rgb(${r},${g},${bl})"/></linearGradient>
    <linearGradient id="cl2MetalG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa7ad"/><stop offset=".28" stop-color="#d7dee2"/><stop offset=".55" stop-color="#aeb9bf"/><stop offset="1" stop-color="#828f96"/></linearGradient>
    <linearGradient id="cl2JacketG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d5a56"/><stop offset=".3" stop-color="#5d7d77"/><stop offset=".6" stop-color="#46655f"/><stop offset="1" stop-color="#2f4742"/></linearGradient>
    <linearGradient id="cl2GlassG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe4ea" stop-opacity=".55"/><stop offset=".5" stop-color="#eef7fa" stop-opacity=".30"/><stop offset="1" stop-color="#b9d2dc" stop-opacity=".55"/></linearGradient>
    <linearGradient id="cl2RimG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8edef"/><stop offset="1" stop-color="#98a4aa"/></linearGradient>
    <linearGradient id="cl2PsuG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4850"/><stop offset="1" stop-color="#232d34"/></linearGradient>
   </defs>
   <ellipse cx="180" cy="352" rx="130" ry="7" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="16" y="346" width="688" height="9"/>
   <rect class="pp-benchfront" x="16" y="355" width="688" height="11"/>
   ${steam}${body}
   <rect x="64" y="334" width="152" height="10" rx="3" fill="url(#cl2MetalG)" stroke="var(--ink)" stroke-width="1.2"/>
   ${thermo}${strip}${watch}
   ${selFrame}`;
}

/* cl2StageText: the batch standard stage card, exactly three
   short lines (Step / Recorded / Next), composed from the
   same bench state the builder paints. It names procedure and
   the learner's own rows only: the stated Ta and T0 and the
   vessel name are stated on the bench, and no cooling
   constant is ever stated before the extraction. */
function cl2StageText(session,b){
  const rows=cl2Rows(b),gate=cl2Gate(b,rows);
  const vn=LANG==="en"?LAB_COOL_VESSELS[b.vessel].en:LAB_COOL_VESSELS[b.vessel].ar;
  const miss=[];
  if(gate.n<6)miss.push(T("صفوف ","rows ")+gate.n+T(" من 6"," of 6"));
  if(gate.n&&!gate.firstOk)miss.push(T("صف أول خلال 4 درجات من T0","a first row within 4 degrees of T0"));
  if(gate.range<40)miss.push(T("مدى حرارة ","a temperature range of ")+Math.round(gate.range)+T(" من 40 درجة"," of 40 degrees"));
  if(gate.n&&gate.minDiff<12)miss.push(T("حذف أي صف أقرب إلى الوسط من 12 درجة","deleting any row closer than 12 degrees to ambient"));
  const step=session.finished?T("انتهت التجربة وحُفظت نتيجتها","the experiment is finished and its result is saved")
    :gate.ok?T("اكتملت بوابات وعاء ","the gates are complete for the ")+vn+T(" والاستخراج والإنهاء من لوحتهما"," vessel, the extraction and finishing are in their panel")
    :!b.immersed?T("الترمومتر في حامله خارج السائل وإنزاله بلمسه","the thermometer stands out of the liquid, lower it by tapping it")
    :!(b.tExp>0.05)?T("تشغيل ساعة الإيقاف المرسومة لبدء التبريد","starting the drawn stopwatch to begin the cooling")
    :T("تبريد وعاء ","cooling the ")+vn+T(" وتسجيل صفوف متباعدة على مدى واسع"," vessel and recording well separated rows over a wide range");
  const rec=T("سجّلت: صفوف هذا الوعاء ","Recorded: rows of this vessel ")+rows.length
    +T(" · مدى الحرارة "," · temperature range ")+Math.round(gate.range)+" °C"
    +T(" · زمن التجربة الواقف "," · standing experiment time ")+cl2WatchText(b.tExp||0)
    +T(" · Ta = "," · Ta = ")+b.Tamb+" °C · T0 = "+b.T0+" °C";
  const next=session.finished?T("راجع جدولك ورسمك واستخراجك من لوحتيهما","review your table, graph and extraction from their panels")
    :gate.ok?T("افتح لوحة الرسم والاستخراج واقرأ ثابت التبريد k من ميل خطك واضغط زر الإنهاء فيها","open the graph and extraction panel, read the cooling constant k from the slope of your line, and press the finish button in it")
    :!b.immersed?T("المس الترمومتر لإنزاله في السائل، فما دام خارجًا يقرأ حرارة الوسط والتسجيل مرفوض","tap the thermometer to lower it into the liquid, for while it is out it reads the ambient temperature and recording is refused")
    :T("اترك السائل يبرد وسجّل صفًا آخر في لحظة متباعدة. الناقص: ","let the liquid cool and record another row at a well separated moment. Still missing: ")+miss.join(T(" · "," · "));
  return T("الخطوة: ","Step: ")+step+"\n"+rec+"\n"+T("التالي: ","Next: ")+next;
}

function buildCool2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!b.rowsBy)b.rowsBy={bare:[],insulated:[],double:[]};
  if(!b.tExpBy)b.tExpBy={bare:0,insulated:0,double:0};
  if(b.tExp==null)b.tExp=b.tExpBy[b.vessel]||0;
  if(b.running===undefined)b.running=false;
  if(b.immersed===undefined)b.immersed=false;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="W";
  session.rows=b.rowsBy[b.vessel];
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="cl2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="cl2Scene" dir="ltr" tabindex="0" style="margin-top:6px" aria-label="${T("مساحة عمل تجربة التبريد: بدّل الأوعية من قائمة العينات في الدوك، والمس الترمومتر لإنزاله في السائل أو رفعه، والمس زر بدء أو إيقاف أو تصفير ساعة الإيقاف المرسومة، والأسهم تنقّل الاختيار بين التحكمات","The cooling workspace: switch vessels from the dock sample popover, tap the thermometer to lower it into the liquid or lift it out, tap the Start, Pause or Reset button of the drawn stopwatch, and the arrow keys move the selection between the controls")}"><svg id="cl2Svg" viewBox="0 0 ${CL2.GEO.W} ${CL2.GEO.H}" role="img" aria-label="${T("منصة تبريد واقعية: وعاء سائل ساخن وترمومتر مرسوم بمقياس مكبر وساعة إيقاف مرسومة تعرض زمن التجربة ","A realistic cooling bench: a vessel of hot liquid, a drawn thermometer with a magnified scale, a drawn stopwatch displaying experiment time")}"></svg></div>
   <div id="cl2Read" style="margin-top:6px"></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="cl2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="cl2Rec" style="flex:1;min-height:52px">${T("تسجيل الصف","Record row")}</button>
     <button type="button" class="btn ghost" id="cl2New" style="min-height:52px">${T("تشغيل جديد","New run")}</button>
   </div>
   <p class="small lab-hint" id="cl2Hint"></p>
   <div id="cl2TblPanel" style="display:none"></div>
   <div id="cl2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#cl2Hint");
  const svg=q("#cl2Svg");
  const paintScene=()=>{
    if(svg)svg.innerHTML=cl2SceneInner(b);
    const rows=cl2Rows(b),gate=cl2Gate(b,rows);
    const st=q("#cl2State");
    if(st)st.textContent=cl2StageText(session,b);
    const rd=q("#cl2Read");
    if(rd){
      if(!b.immersed)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("الترمومتر في حامله خارج السائل: عموده يقرأ حرارة الوسط على مقياسه المرسوم وعلى شريطه المكبر، والتسجيل مرفوض ما دام خارجًا. المس الترمومتر نفسه لإنزاله في السائل عبر الغطاء.","The thermometer stands out of the liquid in its stand: its column reads the ambient temperature on its drawn scale and on its magnified strip, and recording is refused while it is out. Tap the thermometer itself to lower it into the liquid through the lid.")}</p>`;
      else rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("الترمومتر مغمور: اقرأ قمة عموده الأحمر على مقياسه المرسوم، ودقّق في الشريط المكبر بجانبه (تدريجه درجة واحدة)، ثم اضغط «تسجيل الصف» فتكتب قراءتك بنفسك على لوحة مفاتيح أوربيتا وتتسجل كما كتبتها.","The thermometer is immersed: read the top of its red column on its drawn scale, checking on the magnified strip beside it (its graduations are one degree), then press Record row and type your reading yourself on the Orbita keypad, recorded exactly as typed.")}</p>`;
    }
    const tb=q("#cl2TblBtn");if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+rows.length+")";
  };
  const paint=()=>{paintScene();paintCool2Data(session);};
  session._cl2Paint=paint;
  const setVessel=k=>{
    if(k===b.vessel)return;
    b.tExpBy[b.vessel]=b.tExp;b.vessel=k;b.tExp=b.tExpBy[k]||0;b.running=false;
    session.rows=b.rowsBy[k];
    paint();
    hint.textContent=T("انتقلت إلى عينة الوعاء «","You moved to the vessel sample «")+(LANG==="en"?LAB_COOL_VESSELS[k].en:LAB_COOL_VESSELS[k].ar)+T("»: صفوفه وساعته واستخراجه محفوظة كما تركتها، وصفوف كل وعاء تبقى في جدوله.","»: its rows, its clock and its extraction are kept exactly as you left them, and every vessel's rows stay in its own table.");
  };
  session._orbFitSample=ix=>{
    const keys=Object.keys(LAB_COOL_VESSELS);
    if(keys[ix])setVessel(keys[ix]);
  };
  session._orbMenuControls=()=>{
    const rows=cl2Rows(b),gate=cl2Gate(b,rows);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("الترمومتر في السائل","Thermometer immersed"),
          sub:b.immersed?T("مغمور","Immersed"):T("في حامله","In its stand"),on:!!b.immersed},
         {label:T("ساعة الإيقاف","Stopwatch"),
          sub:b.running?T("تعمل","Running"):T("متوقفة","Held"),on:!!b.running}],
       pick:i=>{
         if(session.finished)return;
         if(i===0){b.immersed=!b.immersed;paintScene();}
         else toggleWatch();
       }},
      {title:T("الوعاء قيد القياس","Vessel in use"),
       lines:[(LANG==="en"?LAB_COOL_VESSELS[b.vessel].en:LAB_COOL_VESSELS[b.vessel].ar),
         "Ta = "+b.Tamb+" °C · T0 = "+b.T0+" °C",
         T("صفوف ","Rows ")+rows.length+"/6 · "+T("مدى ","range ")+Math.round(gate.range)+" °C"]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#cl2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#cl2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through the
     letterbox aware transform. Every tap acts at pointerdown
     itself. Hit areas cover the whole drawing of each control:
     the whole thermometer with its scale plate, the whole drawn
     start and reset buttons of the stopwatch, and each whole
     shelf cell. There is no drag control on this bench, so no
     drag can be cancelled here; taps are tracked per pointer
     down and never depend on a later pointerup. */
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/CL2.GEO.W,r.height/CL2.GEO.H);
    const ox=(r.width-CL2.GEO.W*sc)/2,oy=(r.height-CL2.GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const toggleWatch=()=>{b.running=!b.running;b._lastTs=null;paintScene();};
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      const p=svgPt(e),G=CL2.GEO;
      const wb=G.WBTN,rb=G.RBTN;
      if(p.x>=wb.x&&p.x<=wb.x+wb.w&&p.y>=wb.y&&p.y<=wb.y+wb.h){b.sel="W";toggleWatch();return;}
      if(p.x>=rb.x&&p.x<=rb.x+rb.w&&p.y>=rb.y&&p.y<=rb.y+rb.h){b.sel="W";b.running=false;b.tExp=0;b._lastTs=null;paintScene();hint.textContent=T("صُفّرت ساعة الإيقاف: زمن التجربة عاد إلى الصفر والتبريد عاد إلى بدايته لهذا الوعاء، وصفوفه المسجلة باقية في جدوله.","The stopwatch is reset: experiment time is back to zero and the cooling is back at its start for this vessel, and its recorded rows stay in its table.");return;}
      const tx=b.immersed?G.THX_IN:G.THX_OUT;
      if(p.x>=tx-22&&p.x<=tx+34&&p.y>=30&&p.y<=330){
        b.sel="H";b.immersed=!b.immersed;paintScene();
        hint.textContent=b.immersed?T("أُنزل الترمومتر في السائل: عموده يعرض الآن حرارة السائل الحقيقية، ويمكنك تسجيل الصفوف.","The thermometer is lowered into the liquid: its column now shows the true liquid temperature, and you can record rows."):T("رُفع الترمومتر إلى حامله: عموده يعرض الآن حرارة الوسط، والتسجيل متوقف حتى تغمره من جديد.","The thermometer is lifted back into its stand: its column now shows the ambient temperature, and recording is paused until you immerse it again.");
        return;
      }
    });
  }
  const sceneBox=q("#cl2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const order=["W","H"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=1;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.sel==="W")toggleWatch();
      else if(b.sel==="H"){b.immersed=!b.immersed;paintScene();}
      else toggleWatch();
      return;
    }
  });
  q("#cl2New").onclick=()=>{
    if(session.finished)return;
    b.rowsBy[b.vessel]=[];session.rows=b.rowsBy[b.vessel];
    b.tExpBy[b.vessel]=0;b.tExp=0;b.running=false;b._lastTs=null;
    paint();
    hint.textContent=T("بدأ تشغيل جديد لوعاء «","A new run has started for the vessel «")+(LANG==="en"?LAB_COOL_VESSELS[b.vessel].en:LAB_COOL_VESSELS[b.vessel].ar)+T("» ومُسحت صفوفه وحدها؛ صفوف الوعاءين الآخرين محفوظة.","» and its rows alone were cleared; the other two vessels' rows are kept.");
  };
  q("#cl2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.immersed){hint.textContent=T("الترمومتر خارج السائل: أنزله بلمسه أولًا، فما دام في حامله فهو يقرأ حرارة الهواء لا حرارة السائل، ولا يمكن تسجيل أي صف.","The thermometer is out of the liquid: lower it by tapping it first, because while it rests in its stand it reads the air temperature, not the liquid, and no row can be recorded.");return;}
    const t=Math.round((b.tExp||0)*10)/10;
    if(!(t>0.05)){hint.textContent=T("ابدأ التشغيل أولًا من زر ساعة الإيقاف المرسوم واترك السائل يبرد قليلًا، ثم سجّل الصف.","Start the run first from the drawn stopwatch button and let the liquid cool a little, then record the row.");return;}
    const rows=cl2Rows(b);
    if(rows.length&&t<=rows[rows.length-1].t+0.05){hint.textContent=T("زمن هذا الصف يجب أن يكون بعد زمن الصف السابق: اترك التبريد يتقدم ثم سجّل.","This row's time must be later than the previous row's time: let the cooling advance, then record.");return;}
    const TvTrue=Math.round(cl2DispT(b));
    if(TvTrue<=b.Tamb+0.5){hint.textContent=T("حرارة السائل وصلت إلى حرارة الوسط: لا صفوف جديدة ممكنة في هذا التشغيل.","The liquid has reached the ambient temperature: no new rows are possible in this run.");return;}
    typeRec([{title:"Temperature T",unit:"°C",min:0,max:110,_true:TvTrue,
      hint:T("اقرأ قمة عمود الترمومتر على الشريط المكبر واكتب الحرارة بنفسك؛ تتسجل كما كتبتها، وزمن ساعة الإيقاف يُلتقط من الساعة.","Read the top of the thermometer column on the magnified strip and type the temperature yourself; it is recorded as typed, and the stopwatch time is captured from the watch.")}],
    function(vals){
    const Tv=vals[0];
    if(Tv<=b.Tamb){hint.textContent=T("قراءة مستحيلة لهذا السائل: كتبت حرارة عند حرارة الوسط أو دونها والسائل ما زال أسخن منها، فلا لوغاريتم لفرق صفر أو سالب. اقرأ الترمومتر واكتب قيمته الحقيقية.","Impossible reading for this liquid: you typed a temperature at or below ambient while the liquid is still hotter, and the logarithm of a zero or negative excess does not exist. Read the thermometer and type its true value.");return;}
    rows.push({t:t,T:Tv,lnV:Math.log(Tv-b.Tamb)});
    paint();
    hint.textContent=T("سُجّل الصف في جدول وعاء «","Row recorded in the table of the vessel «")+(LANG==="en"?LAB_COOL_VESSELS[b.vessel].en:LAB_COOL_VESSELS[b.vessel].ar)+T("»: الزمن ","»: time ")+t.toFixed(1)+" s"+T(" والحرارة "," and temperature ")+Tv+" °C"+T(" كما وقفا على الساعة والترمومتر لحظة التسجيل. اترك السائل يبرد أكثر ثم سجّل صفًا آخر."," as you typed it from the thermometer. Let the liquid cool further, then record another row.");
    });
  };
  paint();
  /* One time base: this loop advances the bench clock, and the
     cooling model and the drawn stopwatch display both read that
     same clock, so what the learner reads is always the model. */
  const loop=now=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(b.running){
      if(b._lastTs==null)b._lastTs=now;
      const dt=Math.min(0.1,(now-b._lastTs)/1000);b._lastTs=now;
      b.tExp=(b.tExp||0)+dt*CL2.TS;b.tExpBy[b.vessel]=b.tExp;
      paintScene();
    }else b._lastTs=null;
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintCool2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#cl2TblPanel"),pD=stage.querySelector("#cl2Data");
  if(!pT||!pD)return;
  const b=session.bench,rows=cl2Rows(b);
  const vn=LANG==="en"?LAB_COOL_VESSELS[b.vessel].en:LAB_COOL_VESSELS[b.vessel].ar;
  const gate=cl2Gate(b,rows);
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة الوعاء «","Table of the vessel sample «")}${vn}${T("» وحدها: لكل وعاء جدوله وساعته واستخراجه المحفوظة، وإكمال وعاء واحد يكفي لإنهاء التجربة. كل صف يختم زمن ساعة الإيقاف المرسومة وقراءة الترمومتر المرسوم كما وقفا لحظة التسجيل، وln(T ناقص Ta) محسوب من قراءتك أنت. بوابات الاستخراج المعلنة: ٦ صفوف على الأقل، وصف أول خلال ٤ درجات من T0، ومدى حرارة ٤٠ درجة على الأقل، ولا صف أقرب إلى حرارة الوسط من ١٢ درجة.","» alone: every vessel keeps its own table, clock and extraction, and completing one vessel is enough to finish the experiment. Every row stamps the drawn stopwatch time and the drawn thermometer reading exactly as they stood at the moment of recording, and ln(T minus Ta) is computed from your own reading. The stated extraction gates: at least 6 rows, a first row within 4 degrees of T0, a temperature range of at least 40 degrees, and no row closer than 12 degrees to the ambient temperature.")}</p>`;
  {
    th+=`<table class="tt"><thead><tr><th>${T("زمن التجربة t (ث)","Experiment time t (s)")}</th><th>${T("الحرارة T (°م)","Temperature T (°C)")}</th><th>${T("فرق الحرارة T − Ta (°م)","Temperature excess T − Ta (°C)")}</th><th dir="ltr">ln(T − Ta)</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td dir="ltr">${(+r.t).toFixed(1)}</td><td dir="ltr">${(+r.T).toFixed(1)}</td><td dir="ltr">${(r.T-b.Tamb).toFixed(1)}</td><td dir="ltr">${(+r.lnV).toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delcl2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delcl2]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.delcl2,1);if(session._cl2Paint)session._cl2Paint();});
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج: ثابت التبريد من ميل خط اللوغاريتم","Graph and extraction: the cooling constant from the slope of the logarithm line")}</h3>`;
  out+=labPlot12(rows.map(r=>({x:r.t,y:r.T-b.Tamb})),{prefix:"cl2C",aria:T("منحنى التبريد من قراءاتك: فرق الحرارة مقابل زمن التجربة","Your cooling curve from your readings: temperature excess against experiment time"),xTitle:T("زمن التجربة t (ث)","Experiment time t (s)"),yTitle:"T − Ta (°C)",xMin:0,yMin:0,xMax:750,yMax:70,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  out+=`<p class="small" style="margin:6px 0 0">${T("منحنى التبريد من قراءاتك أنت: فرق الحرارة ينخفض أسيًا، سريعًا في البداية ثم أبطأ كلما اقترب السائل من حرارة الوسط.","Your cooling curve, from your own readings: the temperature excess falls exponentially, fast at first, then more slowly as the liquid nears the ambient temperature.")}</p>`;
  out+=labPlot12(rows.map(r=>({x:r.t,y:r.lnV})),{prefix:"cl2G",aria:T("رسم لوغاريتم فرق الحرارة مقابل زمن التجربة","Graph of the logarithm of the temperature excess against experiment time"),xTitle:T("زمن التجربة t (ث)","Experiment time t (s)"),yTitle:"ln(T − Ta)",xMin:0,xMax:750,yMin:2.4,yMax:4.3,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  if(!gate.ok){
    const needAr=[],needEn=[];
    if(gate.n<6){needAr.push("صفوف لا تقل عن ٦ (عندك "+gate.n+")");needEn.push("at least 6 rows (you have "+gate.n+")");}
    if(!gate.firstOk&&gate.n){needAr.push("صف أول قريب من البداية، خلال ٤ درجات من الحرارة الابتدائية");needEn.push("a first row near the start, within 4 degrees of the initial temperature");}
    if(gate.range<40){needAr.push("مدى حرارة لا يقل عن ٤٠ درجة (عندك "+Math.round(gate.range)+")");needEn.push("a temperature range of at least 40 degrees (yours is "+Math.round(gate.range)+")");}
    if(gate.n&&gate.minDiff<12){needAr.push("ألا يقترب أي صف من حرارة الوسط بأقل من ١٢ درجة، فاحذف أي صف أقرب من ذلك");needEn.push("no row closer than 12 degrees to the ambient temperature, so delete any row closer than that");}
    out+=`<p class="small" style="margin:8px 0 0">${T("لفتح الاستخراج لوعاء «","To unlock the extraction for the vessel «")}${vn}${T("» تحتاج: ","» you need: ")}${LANG==="en"?needEn.join(", "):needAr.join("، ")}.</p>`;
    pD.innerHTML=out;return;
  }
  const ex=cl2Extract(rows);
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    pD.innerHTML=out;return;
  }
  const kAcc=LAB_COOL_VESSELS[b.vessel].k;
  const pctErr=Math.abs(ex.k-kAcc)/kAcc*100;
  const score=orbGradeB(pctErr);
  out+=labPlot12(rows.map(r=>({x:r.t,y:r.lnV})),{prefix:"cl2G",aria:T("رسم لوغاريتم فرق الحرارة مقابل زمن التجربة مع خط أفضل مطابقة","Scatter graph of the logarithm of the temperature excess against experiment time with the best fit line"),xTitle:T("زمن التجربة t (ث)","Experiment time t (s)"),yTitle:"ln(T − Ta)",xMin:0,xMax:750,yMin:2.4,yMax:4.3,fit:{slope:ex.slope,inter:ex.inter},xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  out+=`<p class="lab-eq" dir="ltr">ln(T − Ta) = ${ex.inter.toFixed(3)} − ${ex.k.toFixed(4)} · t</p>`;
  const tSpan=rows[rows.length-1].t-rows[0].t,dLn=ex.slope*tSpan;
  out+=`<div class="lab-extract">
   <div class="lab-xrow"><span>${T("تغيّر اللوغاريتم على مدى قراءاتك Δln(T − Ta)","Change of the logarithm across your readings, Δln(T − Ta)")}</span><b dir="ltr">${dLn.toFixed(3)}</b></div>
   <div class="lab-xrow"><span>${T("المدى الزمني لقراءاتك Δt","Time span of your readings, Δt")}</span><b dir="ltr">${tSpan.toFixed(1)} s</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δln ÷ Δt","Slope of the best fit line = Δln ÷ Δt")}</span><b dir="ltr">slope = ${dLn.toFixed(3)} ÷ ${tSpan.toFixed(1)} = ${ex.slope.toFixed(4)} /s</b></div>
   <div class="lab-xrow"><span>${T("ثابت التبريد k الذي استخرجته","Your extracted cooling constant k")}</span><b dir="ltr">${ex.k.toFixed(4)} /s</b></div>
   <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">k = −slope</p>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لوعاء ","Accepted value for the ")}${vn}</span><b dir="ltr">${kAcc.toFixed(4)} /s</b></div>
   <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
  </div>
  <button class="btn primary block" id="cl2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#cl2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:2,rows:rows.map(r=>[+r.t.toFixed(1),r.T,+(r.T-b.Tamb).toFixed(1),+r.lnV.toFixed(3)]),meta:{vessel:b.vessel,Tamb:b.Tamb,T0:b.T0,slope:+ex.slope.toFixed(4),kExt:+ex.k.toFixed(4),kAcc:kAcc},result:{sym:"k",value:+ex.k.toFixed(4),unit:"/s",accepted:kAcc,errPct:pctErr}};}catch(e){}
    const explain=T(
      "رسمت اللوغاريتم الطبيعي لفرق الحرارة ln(T ناقص Ta) مقابل زمن التجربة t من قراءاتك أنت على الترمومتر المرسوم وساعة الإيقاف المرسومة، فجاء ميل خط أفضل مطابقة "+ex.slope.toFixed(4)+" لكل ثانية. ولأن الميل يساوي سالب ثابت التبريد، استخرجت k لوعاء "+vn+" مساويًا "+ex.k.toFixed(4)+" لكل ثانية، مقابل القيمة المقبولة "+kAcc.toFixed(4)+" لكل ثانية، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. اللوغاريتم هو ما حوّل منحنى التبريد الأسي إلى خط مستقيم يمكن قياس ميله، وتوزيع قراءاتك على مدى واسع من الحرارة هو ما جعل هذا الميل دقيقًا.",
      "You plotted the natural logarithm of the temperature difference, ln(T minus Ta), against experiment time t from your own readings on the drawn thermometer and the drawn stopwatch, and the slope of the best fit line came out as "+ex.slope.toFixed(4)+" per second. Because the slope equals minus the cooling constant, you extracted k for the "+vn+" vessel as "+ex.k.toFixed(4)+" per second, against the accepted value of "+kAcc.toFixed(4)+" per second, a percentage error of "+pctErr.toFixed(1)+"%. The logarithm is what turned the exponential cooling curve into a straight line whose slope can be measured, and spreading your readings over a wide temperature range is what made that slope accurate.");
    completeExp(session.exp,score,explain);
    if(session._cl2Paint)session._cl2Paint();
  };
}

/* ---------- Exp 2 extraction, calc and gate mirrors ----------
   Pure views over the bench state, mirroring paintCool2Data
   and the shipped record handler exactly (same rows of the
   current vessel, same gate arithmetic, same logarithm fit,
   same accepted value, error and score arithmetic, same gate
   order in the record handler), for the workspace rail, the
   Orbi guidance strip, the sound block and tests. They name
   gates and state only: the cooling constant of a vessel
   appears only inside extract once that vessel's gates are
   open, where the bench's own extraction already reveals it,
   and calc carries only the stated Ta and T0, the vessel
   names, the learner's own row counts and gate booleans,
   mirroring the missing list the bench itself prints. */
function cl2ExtractBench(b){
  const rows=cl2Rows(b),gate=cl2Gate(b,rows);
  const base={ok:false,vessel:b.vessel,n:rows.length,gate:gate};
  if(!gate.ok)return base;
  const ex=cl2Extract(rows);
  if(!ex.ok)return base;
  const kAcc=LAB_COOL_VESSELS[b.vessel].k;
  const pctErr=Math.abs(ex.k-kAcc)/kAcc*100;
  const score=orbGradeB(pctErr);
  return {ok:true,vessel:b.vessel,n:rows.length,gate:gate,
    slope:ex.slope,inter:ex.inter,k:ex.k,kAcc:kAcc,pctErr:pctErr,score:score};
}
function cl2CalcOf(b){
  const rows=cl2Rows(b),gate=cl2Gate(b,rows);
  const ex=cl2ExtractBench(b);
  return {vessel:b.vessel,Tamb:b.Tamb,T0:b.T0,immersed:!!b.immersed,
    running:!!b.running,tExp:b.tExp||0,n:rows.length,gate:gate,
    perVessel:Object.keys(LAB_COOL_VESSELS).map(function(k){
      const r=b.rowsBy[k]||[],g=cl2Gate(b,r);
      return {key:k,ar:LAB_COOL_VESSELS[k].ar,en:LAB_COOL_VESSELS[k].en,
        n:r.length,gateOk:g.ok,current:k===b.vessel};
    }),
    complete:ex.ok,ok:ex.ok,k:ex.ok?ex.k:null,score:ex.ok?ex.score:null};
}
/* The shipped record gate, pure: it mirrors what a press of
   the record button does at the bench's current state, in the
   handler's own order, and returns the name of the gate that
   would refuse it (or null when the press lands). */
function cl2GateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.immersed)return "thermoOut";
  const t=Math.round((b.tExp||0)*10)/10;
  if(!(t>0.05))return "notStarted";
  const rows=cl2Rows(b);
  if(rows.length&&t<=rows[rows.length-1].t+0.05)return "timeOrder";
  const Tv=Math.round(cl2DispT(b));
  if(Tv<=b.Tamb+0.5)return "reachedAmbient";
  if(Tv>b.T0+0.5)return "aboveInitial";
  return null;
}

/* ---------- Exp 2 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[2]=buildCool2Bench;
window.ORB_LAB_2={meta:{id:2,engine:"1.0"},
  mount:function(session){return buildCool2Bench(session);},
  paintData:function(session){return paintCool2Data(session);},
  extract:cl2ExtractBench,calc:cl2CalcOf,gateKey:cl2GateKey};
