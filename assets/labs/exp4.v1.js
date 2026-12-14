/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 4 (thermal
   conductivity by Searle's apparatus, Heat Specialty Batch 1
   conversion to the optics standard). A metal bar joins a
   steam generator to a water cooling jacket. The student sets
   six steam pressure stations by dragging the valve wheel,
   reads the two bar thermometers and the two water
   thermometers on their magnified scales, collects the cooling
   water in the graduated cylinder against the drawn stopwatch
   (experiment time runs at a stated x6 scale), and records a
   row per station. The heat rate from the water side,
   Q = m_dot c_w dT_w, is plotted against the bar temperature
   difference (T1 - T2); the through-origin slope with the
   stated bar length L and cross-section A gives the thermal
   conductivity k = slope x L / A. Four metal samples (copper,
   aluminium, iron, steel) keep their own geometry, rows and
   extraction; completing one metal is enough. Aim audit
   (2026-12-11): the shipped bench had three steam levels and
   a four-row gate, too few readings for a slope; the redesign
   authorised for this batch uses six stations, at least five
   counted rows including both extreme stations, and a 50 mL
   minimum collection, keeping the shipped generator physics
   (steady states where both sides agree, whole-degree water
   rise, cylinder least count 2 mL) and the true conductivities.
   Per-session seeded scatter at instrument granularity: the
   collection rate carries orbScatter amp 0.012 and the cold
   bar thermometer stands on a 0.5 degree grid offset by
   orbScatter amp 0.3 degree, so no two students record
   identical stamped readings while the extraction stays
   inside tolerance (200-seed audit at build time).
   Registration: LAB_BENCH_BUILDERS[4] = buildSea3Bench and
   window.ORB_LAB_4 for the loader and tests. The LAB_DEFS[4]
   descriptor, theory and quiz stay in index.html; the fs4
   workspace shell, prep contract, prediction, free play,
   sound and Orbi guidance read this module at run time. The
   apparatus is drawn with the shared ORB_HEAT_KIT. Sample
   selection lives in the dock sample popover only; steam
   switch and station live in the glass side menu, with the
   valve wheel and tap wheel in the scene as the same hand
   controls.
   ===================================================================== */
"use strict";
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
/* ---------- Exp 4 constants and the Searle physics ---------- */
const LAB_SEA3={
  CW:4186,           /* specific heat of water, J/(kg K), stated */
  TS:6,              /* experiment seconds per real second, stated */
  CYL_LC:2,          /* graduated cylinder least count, mL */
  MINVOL:50,         /* stated minimum collection, mL */
  NEED:6,            /* stated counted stations the extraction needs */
  MAXROWS:24,
  /* Six steam pressure stations: ratio scales the bar
     temperature difference and the hot point temperature. */
  STATIONS:[0.55,0.64,0.73,0.82,0.91,1.00],
  SAMPLES:[
    {key:"copper",k:401,nameAr:"نحاس",nameEn:"Copper"},
    {key:"aluminium",k:237,nameAr:"ألومنيوم",nameEn:"Aluminium"},
    {key:"iron",k:80,nameAr:"حديد",nameEn:"Iron"},
    {key:"steel",k:50,nameAr:"صلب",nameEn:"Steel"}
  ]
};
function sea3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function sea3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
/* One sample's generated geometry and steady states, drawn
   once per session exactly as the shipped generator drew them
   (bar length and diameter by metal class, inlet temperature,
   hot point and bar difference at full steam), extended from
   three levels to the six stations. Both sides agree at every
   station: Q = k A dT / L fixes the water flow through the
   whole-degree water rise. */
function sea3GenSample(def){
  const lowK=(def.key==="iron"||def.key==="steel");
  const L=lowK?[0.15,0.18,0.20][ri(0,2)]:[0.18,0.20,0.22,0.25][ri(0,3)];
  const dMm=lowK?[28,30,32][ri(0,2)]:[24,26,28,30][ri(0,3)];
  const A=Math.PI*Math.pow(dMm/2000,2);
  const Tin=ri(17,23),T1H=ri(88,96),dTH=lowK?ri(38,52):ri(26,38);
  const mdotT=lowK?0.0011:0.0014;
  const stations=LAB_SEA3.STATIONS.map((ratio,i)=>{
    const dT=Math.round(dTH*ratio);
    const T1=T1H-Math.round(20*(1-ratio));
    const Q=def.k*A*dT/L;
    let dTw=Math.round(Q/(LAB_SEA3.CW*mdotT));
    dTw=Math.max(2,Math.min(8,dTw));
    const rate=Q/(LAB_SEA3.CW*dTw)*1000
      *(1+((typeof orbScatter==="function")?orbScatter("sea4rate:"+def.key+":"+i,0.012):0));
    const t2off=(typeof orbScatter==="function")
      ?Math.round(orbScatter("sea4t2:"+def.key+":"+i,0.3)*2)/2:0;
    return {i:i,ratio:ratio,T1:T1,T2:T1-dT+t2off,dTbar:T1-(T1-dT+t2off),
      Tin:Tin,Tout:Tin+dTw,dTw:dTw,Q:Q,rate:rate};
  });
  return {key:def.key,ix0:LAB_SEA3.SAMPLES.indexOf(def),L:L,dMm:dMm,A:A,
    Tin:Tin,stations:stations,station:2,rows:[]};
}
function sea3Smp(b){return b.samples[b.ix];}
function sea3Station(sm){return sm.stations[sm.station];}
function sea3State(b,sm){
  const st=sea3Station(sm);
  return {on:!!b.steam,station:sm.station,
    T1:b.steam?st.T1:sm.Tin,T2:b.steam?st.T2:sm.Tin,
    Tin:sm.Tin,Tout:b.steam?st.Tout:sm.Tin,
    vol:b.vol||0,watchT:b.watchT||0,collecting:!!b.collecting,
    watchRun:!!b.watchRun,
    nextStation:sea3NextStation(sm)};
}
function sea3NextStation(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.station);
  for(let i=0;i<6;i++)if(counted.indexOf(i)<0)return i;
  return 5;
}
/* The shipped extraction, pure: counted rows at distinct
   stations, Q against (T1 - T2) through the origin (no
   temperature difference, no heat flow), k = slope x L / A.
   Opens with at least five counted stations including the
   lowest and the highest steam station. */
function sea3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={station:r.station,T1:r.T1,T2:r.T2,Tin:r.Tin,Tout:r.Tout,
      dTw:r.dTw,V:r.V,t:r.t,Q:r.Q,dTbar:r.dTbar,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.station]=map[r.station]||[]).push(r);});
  const pts=Object.keys(map).map(Number).sort((x,y)=>x-y).map(i=>{
    const rs=map[i];
    return {station:i,
      dTbar:rs.reduce((s,r)=>s+r.dTbar,0)/rs.length,
      Q:rs.reduce((s,r)=>s+r.Q,0)/rs.length};
  });
  const gates={counted:counted.length,distinct:pts.length,need:LAB_SEA3.NEED,
    hasLow:pts.some(p=>p.station===0),hasHigh:pts.some(p=>p.station===5),
    repeat:excluded.some(r=>r.cause==="repeat")};
  if(pts.length<LAB_SEA3.NEED||!gates.hasLow||!gates.hasHigh)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  let sxx=0,sxy=0,sx=0,sy=0;
  pts.forEach(p=>{sxx+=p.dTbar*p.dTbar;sxy+=p.dTbar*p.Q;sx+=p.dTbar;sy+=p.Q;});
  const slope=sxy/sxx;
  const def=LAB_SEA3.SAMPLES[sm.ix0];
  const kVal=slope*sm.L/sm.A;
  const err=Math.abs(kVal-def.k)/def.k*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    n:pts.length,sumX:sx,sumY:sy,sumXX:sxx,sumXY:sxy,
    slope:slope,kVal:kVal,err:err};
}
function sea3StateOf(b,sm){return sea3State(b,sm);}
/* ---------- Exp 4 flagship scene: Searle's apparatus in a
   720 x 500 room, drawn with ORB_HEAT_KIT. Steam generator
   with valve wheel, bar with two thermometers and magnified
   strips, cooling jacket, inlet and outlet water
   thermometers, collection tap over the graduated cylinder
   with its magnified strip, and the stopwatch unit. */
const SEA3G={valve:{cx:73,cy:146,r:27},tap:{cx:534,cy:366,r:16},
  watch:{x:250,y:356,w:230,h:128},cyl:{x:500,y:386,w:68,h:104}};
function sea3WatchText(t){
  const c=Math.max(0,Math.floor(t*100)),m=Math.floor(c/6000),
    s=Math.floor((c-m*6000)/100),cc=c%100;
  return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")+"."+String(cc).padStart(2,"0");
}
function sea3SceneInner(b){
  const HK=ORB_HEAT_KIT,P="sea3";
  const sm=sea3Smp(b),def=LAB_SEA3.SAMPLES[sm.ix0],st=sea3State(b,sm);
  const ph=performance.now()/1000;
  const barMat=def.key==="aluminium"?"iron":def.key;
  return `
   ${HK.defs(P)}
   ${HK.room({p:P,benchY:448})}
   ${st.on?HK.steam({xs:[52,96],y:118,phase:ph,strength:.55,h:40}):""}
   ${HK.steamGenerator({p:P,x:14,y:190,w:118,h:230,pressureF:st.on?0.25+0.7*LAB_SEA3.STATIONS[sm.station]:0.04,
     label:T("مولّد بخار","STEAM GENERATOR"),labelW:118})}
   <rect x="68" y="160" width="10" height="34" fill="url(#${P}-steel)" stroke="#0e1114" stroke-width=".9"/>
   ${HK.valveWheel({p:P,cx:SEA3G.valve.cx,cy:SEA3G.valve.cy,r:SEA3G.valve.r,
     angle:st.on?-120+sm.station*48:0,on:st.on})}
   <text x="73" y="104" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("عجلة صمام البخار: اسحبها","Steam valve wheel: drag it")}</text>
   <path d="M 132 286 L 150 286" stroke="url(#${P}-steel)" stroke-width="12"/>
   ${HK.metalBar({p:P,x:140,y:272,len:440,th:28,mat:barMat,hotF:st.on?.8:0})}
   <rect x="196" y="300" width="14" height="148" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   <rect x="452" y="300" width="14" height="148" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   ${HK.coolingJacket({p:P,x:494,y:252,w:94,h:96})}
   <path d="M 588 268 L 628 268 L 628 226" fill="none" stroke="url(#${P}-steel)" stroke-width="7"/>
   <path d="M 541 348 L 541 392 L 620 392" fill="none" stroke="url(#${P}-steel)" stroke-width="7"/>
   ${HK.thermometer({p:P,x:232,top:76,bot:216,tMin:-10,tMax:110,value:st.T1,
     label:"T1 °C",strip:{x:270,w:40,win:6,label:T("مكبّر T1","T1 ×")}})}
   ${HK.thermometer({p:P,x:402,top:76,bot:216,tMin:-10,tMax:110,value:st.T2,
     label:"T2 °C",strip:{x:440,w:40,win:6,label:T("مكبّر T2","T2 ×")}})}
   <line x1="232" y1="330" x2="402" y2="330" stroke="#9fb0bd" stroke-width="1.2"/>
   <line x1="232" y1="323" x2="232" y2="337" stroke="#9fb0bd" stroke-width="1.2"/>
   <line x1="402" y1="323" x2="402" y2="337" stroke="#9fb0bd" stroke-width="1.2"/>
   ${HK.plate({x:317,y:330,w:196,h:18,label:"L = "+sea3Fmt2(sm.L)+" m · d = "+sm.dMm+" mm",fs:9.5})}
   ${HK.thermometer({p:P,x:640,top:76,bot:216,tMin:-5,tMax:45,value:st.Tout,
     label:T("خروج °C","Out °C"),step:1,numEvery:10})}
   ${HK.thermometer({p:P,x:640,top:252,bot:392,tMin:-5,tMax:45,value:st.Tin,
     label:T("دخول °C","In °C"),step:1,numEvery:10})}
   <rect x="529" y="348" width="10" height="22" fill="url(#${P}-steel)" stroke="#0e1114" stroke-width=".9"/>
   ${HK.valveWheel({p:P,cx:SEA3G.tap.cx,cy:SEA3G.tap.cy,r:SEA3G.tap.r,
     angle:st.collecting?90:0,on:st.collecting})}
   ${st.collecting&&st.on?`<line x1="534" y1="384" x2="534" y2="${Math.max(388,SEA3G.cyl.y+SEA3G.cyl.h-8-(st.vol/100)*(SEA3G.cyl.h-26)-4).toFixed(1)}" stroke="#7fc4e8" stroke-width="3" opacity=".75" stroke-linecap="round"/>`:""}
   ${HK.cylinder({p:P,x:SEA3G.cyl.x,y:SEA3G.cyl.y,w:SEA3G.cyl.w,h:SEA3G.cyl.h,
     vol:st.vol,max:100,lc:LAB_SEA3.CYL_LC,
     strip:{x:576,w:38,win:6,label:T("مكبّر","Magnified")}})}
   ${HK.stopwatch({p:P,x:SEA3G.watch.x,y:SEA3G.watch.y,w:SEA3G.watch.w,h:SEA3G.watch.h,
     text:sea3WatchText(st.watchT),running:st.watchRun,
     state:st.watchRun?T("زمن الجمع يمرّ (×٦)","COLLECTION TIME RUNNING (x6)"):T("زمن الجمع متوقف (×٦)","COLLECTION TIME HELD (x6)"),
     startLabel:st.watchRun?T("إيقاف","Stop"):(st.watchT>0?T("استئناف","Resume"):T("بدء","Start")),
     resetLabel:T("تصفير","Reset")})}
   ${HK.plate({x:130,y:478,w:230,h:19,
     label:T(def.nameAr+" · محطة بخار "+(sm.station+1)+" من 6",def.nameEn.toUpperCase()+" BAR · STEAM STATION "+(sm.station+1)+" OF 6"),fs:9.5})}
   <text x="317" y="478" text-anchor="middle" font-size="10.5" fill="#d7dee6">T1 · T2 · Tin · Tout — read the magnified strips</text>`;
}
/* ---------- Exp 4 bench builder ---------- */
function buildSea3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=LAB_SEA3.SAMPLES.map(d=>sea3GenSample(d));
    b.ix=0;b.steam=false;b.vol=0;b.collecting=false;
    b.watchT=0;b.watchRun=false;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="sea3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="sea3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل جهاز سيرل: اسحب عجلة صمام البخار بيدك بين محطات الضغط الست، والمس مولّد البخار لتشغيل البخار أو إغلاقه، والمس عجلة الصنبور فوق الأسطوانة لجمع ماء التبريد، وشغّل ساعة الإيقاف المرسومة وأوقفها بيدك، وبدّل المعادن من قائمة العينات في الدوك، والأسهم تبدّل محطة البخار","The Searle apparatus workspace: drag the steam valve wheel by hand between the six pressure stations, tap the steam generator to switch the steam on or off, tap the tap wheel above the cylinder to collect the cooling water, start and stop the drawn stopwatch by hand, switch metals from the dock sample popover, and the arrow keys change the steam station")}"><svg id="sea3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("جهاز سيرل واقعي: مولّد بخار بعجلة صمام وعداد ضغط، وقضيب معدني بترمومترين وشريطين مكبرين، وغلاف تبريد مائي وترمومترا دخول وخروج، وصنبور فوق أسطوانة مدرجة بشريط مكبر، وساعة إيقاف مرسومة","A realistic Searle apparatus: a steam generator with valve wheel and pressure gauge, a metal bar with two thermometers and magnified strips, a water cooling jacket with inlet and outlet thermometers, a tap over a graduated cylinder with magnified strip, and a drawn stopwatch")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="sea3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="sea3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs4-ctl" id="sea3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="sea3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="sea3Hint"></p>
   <div id="sea3TblPanel" style="display:none"></div>
   <div id="sea3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#sea3Hint"),svg=q("#sea3Svg");
  const smp=()=>sea3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=sea3SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_SEA3.SAMPLES[sm.ix0],ex=sea3Extract(sm.rows,sm),st=sea3State(b,sm);
    const done=b.samples.filter(s2=>sea3Extract(s2.rows,s2).ok).length;
    const tb=q("#sea3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#sea3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل قياس محطة البخار "+(sm.station+1),"Record the steam station "+(sm.station+1)+" run");
    const ro=q("#sea3Readout");
    if(ro)ro.textContent="station "+(sm.station+1)+" · "+T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#sea3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id4=T(sd.nameAr,sd.nameEn)+" · L = "+sea3Fmt2(sm.L)+" m · d = "+sm.dMm+" mm ("+(b.ix+1)+"/4)";
        const rec4=T("اتسجل: ","Recorded: ")+sm.rows.length+T(" قياسات · محطات محسوبة "," runs · counted stations ")
          +ex.gates.distinct+T(" من "," of ")+LAB_SEA3.NEED
          +(ex.gates.hasLow?T(" · أدنى محطة محسوبة"," · the lowest station is counted"):T(" · أدنى محطة لم تُحسب بعد"," · the lowest station is not counted yet"))
          +(ex.gates.hasHigh?T(" · أعلى محطة محسوبة"," · the highest station is counted"):T(" · أعلى محطة لم تُحسب بعد"," · the highest station is not counted yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · معادن مكتملة "," · completed metals ")+done+"/4.";
        let step4,nxt4;
        if(!st.on){
          step4=T("الخطوة: ","Step: ")+id4+T(": صمام البخار مغلق فالقضيب بارد وكل الترمومترات عند حرارة الدخول.",": the steam valve is closed, so the bar is cold and every thermometer stands at the inlet temperature.");
          nxt4=T("شغّل البخار من مفاتيح المنصة في القائمة الجانبية أو بلمس مولّد البخار، ثم اسحب عجلة الصمام إلى محطة الضغط التالية المقترحة.","Switch the steam on at the bench switches in the side menu or by tapping the steam generator, then drag the valve wheel to the next suggested pressure station.");
        }else if(ex.ok){
          step4=T("الخطوة: ","Step: ")+id4+T(": ست محطات محسوبة منها الطرفان والاستخراج مفتوح.",": six counted stations including both extremes, and the extraction is open.");
          nxt4=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس محطة أخرى لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another station to strengthen the slope.");
        }else if(st.collecting){
          step4=T("الخطوة: ","Step: ")+id4+T(": الصنبور مفتوح والماء يُجمع في الأسطوانة عند محطة البخار "+(sm.station+1)+".",": the tap is open and water is collecting in the cylinder at steam station "+(sm.station+1)+".");
          nxt4=T("اجمع "+LAB_SEA3.MINVOL+" مل على الأقل، ثم أغلق الصنبور بلمس عجلته وأوقف ساعة الإيقاف واقرأ الحجم عند أسفل المنحنى الهلالي وسجّل.","Collect at least "+LAB_SEA3.MINVOL+" mL, then close the tap by tapping its wheel, stop the stopwatch, read the volume at the bottom of the meniscus, and record.");
        }else{
          step4=T("الخطوة: ","Step: ")+id4+T(": البخار يعمل عند محطة الضغط "+(sm.station+1)+" من 6 والمحطة التالية المقترحة "+(st.nextStation+1)+".",": the steam is on at pressure station "+(sm.station+1)+" of 6 and the next station suggested is "+(st.nextStation+1)+".");
          nxt4=T("اقرأ T1 وT2 وحرارتي الماء على الشرائط المكبرة، ثم افتح الصنبور وشغّل ساعة الإيقاف في اللحظة نفسها واجمع "+LAB_SEA3.MINVOL+" مل على الأقل، وأغلق وأوقف وسجّل. زمن التجربة يمرّ بمقياس ×٦ المعلن.","Read T1, T2 and the two water temperatures on the magnified strips, then open the tap and start the stopwatch at the same instant, collect at least "+LAB_SEA3.MINVOL+" mL, close, stop, and record. Experiment time runs at the stated x6 scale.");
        }
        stx.textContent=step4+"\n"+rec4+"\n"+T("اللي جاي: ","Next: ")+nxt4;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintSea3Data(session);};
  session._sea3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix||b.collecting)return;
    b.ix=ix;b.vol=0;b.watchT=0;b.watchRun=false;
    paintAll();
    const sm=smp(),sd=LAB_SEA3.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت قضيب "+sd.nameAr+" (L = "+sea3Fmt2(sm.L)+" m، d = "+sm.dMm+" mm): قياساته ومحطته محفوظة كما تركتها، وبيانات المعادن الأخرى محفوظة ولا تتداخل أبدًا.",
      "You fitted the "+sd.nameEn+" bar (L = "+sea3Fmt2(sm.L)+" m, d = "+sm.dMm+" mm): its runs and its station are preserved exactly as you left them, and the data of the other metals are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const setStation=i=>{
    const sm=smp();
    if(sm.station===i)return;
    sm.station=i;b.vol=0;b.collecting=false;b.watchT=0;b.watchRun=false;
    hint.textContent=T("محطة بخار "+(i+1)+" من 6: استقرت حرارتا القضيب وحرارتا الماء عند حالتها المستقرة. اقرأ الترمومترات ثم اجمع الماء بالصنبور وساعة الإيقاف وسجّل.",
      "Steam station "+(i+1)+" of 6: the bar temperatures and the water temperatures have settled at its steady state. Read the thermometers, then collect the water with the tap and stopwatch and record.");
    paintAll();
  };
  const toggleSteam=()=>{
    b.steam=!b.steam;
    if(!b.steam)b.collecting=false;
    hint.textContent=b.steam
      ?T("يعمل البخار: استقرت الحالات عند محطة الضغط الحالية. اسحب عجلة الصمام بين المحطات الست واجمع ماء التبريد عند كل محطة وسجّل.","The steam is on: the steady state stands at the current pressure station. Drag the valve wheel between the six stations, collect the cooling water at each station, and record.")
      :T("أُغلق صمام البخار: القضيب يبرد وكل الترمومترات عند حرارة الدخول ولا تسجيل حتى تشغّله.","The steam valve is closed: the bar cools, every thermometer stands at the inlet temperature, and there is no recording until you switch it on.");
    paintAll();
  };
  const toggleTap=()=>{
    if(!b.steam){hint.textContent=T("صمام البخار مغلق: شغّل البخار أولًا، فبلا بخار لا ماء تبريد يُجمع ولا حالة مستقرة تُقاس.","The steam valve is closed: switch the steam on first, for with no steam there is no cooling water to collect and no steady state to measure.");return;}
    if(b.collecting){b.collecting=false;paintAll();
      hint.textContent=T("أغلقت الصنبور: أوقف ساعة الإيقاف واقرأ الحجم عند أسفل المنحنى الهلالي على تدريج الأسطوانة وشريطها المكبر ثم سجّل.","You closed the tap: stop the stopwatch, read the volume at the bottom of the meniscus on the cylinder scale and its magnified strip, then record.");
      return;}
    if(b.vol>=100){hint.textContent=T("الأسطوانة ممتلئة: سجّل القياس الحالي أولًا.","The cylinder is full: record the current run first.");return;}
    b.collecting=true;paintAll();
    hint.textContent=T("الصنبور مفتوح والماء يُجمع: شغّل ساعة الإيقاف المرسومة في اللحظة نفسها واجمع "+LAB_SEA3.MINVOL+" مل على الأقل.","The tap is open and the water is collecting: start the drawn stopwatch at the same instant and collect at least "+LAB_SEA3.MINVOL+" mL.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_SEA3.SAMPLES[sm.ix0],ex=sea3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[{label:T("صمام البخار","Steam valve"),sub:b.steam?T("يعمل","ON"):T("مغلق","OFF"),on:b.steam}],
       pick:()=>{if(!session.finished)toggleSteam();}},
      {title:T("محطة ضغط البخار","Steam pressure station"),
       options:LAB_SEA3.STATIONS.map((r,i)=>({label:T("محطة ","Station ")+(i+1),
         sub:i===sm.station?T("هنا الآن","Here now"):(ex.pts.some(p=>p.station===i)?T("محسوبة في جدولك","Counted in your table"):T("لم تُقَس بعد","Not measured yet")),
         on:i===sm.station})),
       pick:i=>{if(!session.finished)setStation(i);}},
      {title:T("القضيب قيد القياس","Bar in use"),
       lines:[T(sd.nameAr,sd.nameEn)+" · L = "+sea3Fmt2(sm.L)+" m · d = "+sm.dMm+" mm",
         T("محطات محسوبة ","Counted stations ")+ex.gates.distinct+"/"+LAB_SEA3.NEED,
         T("زمن التجربة بمقياس ×٦ المعلن","Experiment time at the stated x6 scale")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#sea3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#sea3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers on the
     persistent SVG root, letterbox-aware hit testing, drag
     tracked by pointerId and cleared on that pointer's up or
     cancel. The collection loop advances experiment time at
     the stated x6 scale from the wall clock. */
  let drag=null,rafPend=false,lastT=performance.now();
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const loop=now=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    const dt=Math.min(.1,(now-lastT)/1000);lastT=now;
    let dirty=false;
    if(b.watchRun){b.watchT=(b.watchT||0)+dt*LAB_SEA3.TS;dirty=true;}
    if(b.collecting&&b.steam){
      b.vol=Math.min(100,(b.vol||0)+sea3Station(smp()).rate*LAB_SEA3.TS*dt);dirty=true;
      if(b.vol>=100){b.collecting=false;
        hint.textContent=T("امتلأت الأسطوانة: أوقف ساعة الإيقاف واقرأ الحجم وسجّل.","The cylinder is full: stop the stopwatch, read the volume, and record.");}
    }
    if(dirty)paintSoon();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),W=SEA3G.watch;
    if(Math.hypot(p.x-SEA3G.valve.cx,p.y-SEA3G.valve.cy)<44){
      drag={role:"valve",pid:e.pointerId,y0:p.y,st0:smp().station,moved:false};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(Math.hypot(p.x-SEA3G.tap.cx,p.y-SEA3G.tap.cy)<34){toggleTap();e.preventDefault();return;}
    const bw=W.w/2-20,by=W.y+W.h-52;
    if(p.y>=by&&p.y<=by+38&&p.x>=W.x+14&&p.x<=W.x+14+bw){
      b.watchRun=!b.watchRun;paintAll();e.preventDefault();return;
    }
    if(p.y>=by&&p.y<=by+38&&p.x>=W.x+W.w/2+6&&p.x<=W.x+W.w/2+6+bw){
      b.watchRun=false;b.watchT=0;paintAll();e.preventDefault();return;
    }
    if(p.x>=14&&p.x<=132&&p.y>=190&&p.y<=420){toggleSteam();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.pid)return;
    const p=svgPt(e);
    const i=Math.max(0,Math.min(5,drag.st0+Math.round((drag.y0-p.y)/26)));
    if(i!==smp().station){drag.moved=true;setStation(i);}
  });
  const endDrag=e=>{
    if(!drag||e.pointerId!==drag.pid)return;
    if(e.type==="pointerup"&&!drag.moved)toggleSteam();
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#sea3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setStation(Math.min(5,smp().station+1));}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setStation(Math.max(0,smp().station-1));}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleSteam();}
  });
  q("#sea3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),sd=LAB_SEA3.SAMPLES[sm.ix0],st=sea3State(b,sm),sta=sea3Station(sm);
    if(!st.on){
      hint.textContent=T("التسجيل مرفوض الآن: صمام البخار مغلق فالقضيب بارد وكل الترمومترات عند حرارة الدخول ولا فرق حرارة يُقاس. شغّل البخار من مفاتيح المنصة في القائمة الجانبية أو بلمس مولّد البخار، وانتظر استقرار الحالة ثم اجمع وسجّل.",
        "Recording is refused now: the steam valve is closed, so the bar is cold, every thermometer stands at the inlet temperature, and there is no temperature difference to measure. Switch the steam on at the bench switches in the side menu or by tapping the steam generator, wait for the steady state, then collect and record.");
      return;
    }
    if(st.collecting){hint.textContent=T("التسجيل مرفوض الآن: الصنبور ما زال مفتوحًا والماء يُجمع فلا حجم واقف يُختم. أغلق الصنبور بلمس عجلته وأوقف ساعة الإيقاف ثم سجّل.","Recording is refused now: the tap is still open and the water is collecting, so there is no standing volume to stamp. Close the tap by tapping its wheel, stop the stopwatch, then record.");return;}
    if(st.watchRun){hint.textContent=T("التسجيل مرفوض الآن: ساعة الإيقاف ما زالت تعمل فلا زمن واقف يُختم. أوقفها بلمس وسادتها المرسومة ثم سجّل.","Recording is refused now: the stopwatch is still running, so there is no standing time to stamp. Stop it by tapping its drawn pad, then record.");return;}
    const Vtrue=Math.round(st.vol/LAB_SEA3.CYL_LC)*LAB_SEA3.CYL_LC;
    if(Vtrue<LAB_SEA3.MINVOL){
      hint.textContent=T("التسجيل مرفوض الآن: الحجم المجموع أصغر من الحد المعلن "+LAB_SEA3.MINVOL+" مل، فأصغر تدريج فأصغر تدريج في الأسطوانة 2 مل يجعل معدل التدفق غير موثوق عند حجم صغير. افتح الصنبور واجمع مزيدًا من الماء مع تشغيل ساعة الإيقاف ثم سجّل.",
        "Recording is refused now: the collected volume is below the stated minimum of "+LAB_SEA3.MINVOL+" mL, for the cylinder least count of 2 mL makes the flow rate unreliable at a small volume. Open the tap, collect more water with the stopwatch running, then record.");
      return;
    }
    const t=Math.floor(st.watchT*100)/100;
    if(!(t>0)){hint.textContent=T("التسجيل مرفوض الآن: ساعة الإيقاف عند الصفر فلا زمن جمع. شغّلها مع فتح الصنبور وأوقفها مع إغلاقه ثم سجّل.","Recording is refused now: the stopwatch stands at zero, so there is no collection time. Start it as you open the tap and stop it as you close the tap, then record.");return;}
    if(sm.rows.length>=LAB_SEA3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذا القضيب: أكمل من الرسم والاستخراج أو احذف قياسًا من جدوله.","You reached the maximum number of rows for this bar: continue from the graph and extraction, or delete a row from its table.");return;}
    typeRec([
      {title:"Bar temperature T1",unit:"°C",min:0,max:110,_true:sta.T1,
       hint:T("اقرأ ترمومتر القضيب الأول على شريطه المكبر لأقرب درجة واحدة واكتبه بنفسك.","Read the first bar thermometer on its magnified strip to the nearest one degree and type it yourself.")},
      {title:"Bar temperature T2",unit:"°C",min:0,max:110,_true:sta.T2,
       hint:T("اقرأ ترمومتر القضيب الثاني على شريطه المكبر لأقرب نصف درجة واكتبه بنفسك.","Read the second bar thermometer on its magnified strip to the nearest half degree and type it yourself.")},
      {title:"Water inlet Tin",unit:"°C",min:0,max:45,_true:sta.Tin,
       hint:T("اقرأ ترمومتر دخول الماء لأقرب درجة واحدة واكتبه بنفسك.","Read the water inlet thermometer to the nearest one degree and type it yourself.")},
      {title:"Water outlet Tout",unit:"°C",min:0,max:45,_true:sta.Tout,
       hint:T("اقرأ ترمومتر خروج الماء لأقرب درجة واحدة واكتبه بنفسك؛ تتسجل كلها كما كتبتها.","Read the water outlet thermometer to the nearest one degree and type it yourself; all are recorded as typed.")},
      {title:"Collected volume V",unit:"mL",min:0,max:100,_true:Vtrue,
       hint:T("اقرأ مستوى الماء في الأسطوانة المدرجة عند أسفل الهلال لأقرب 2 mL واكتب الحجم بنفسك؛ زمن الجمع يُلتقط من ساعة الإيقاف.","Read the water level in the graduated cylinder at the bottom of the meniscus to the nearest 2 mL and type the volume yourself; the collection time is captured from the stopwatch.")}],
    function(vals){
    const T1=vals[0],T2=vals[1],Tin=vals[2],Tout=vals[3],V=vals[4];
    if(V<LAB_SEA3.MINVOL){hint.textContent=T("حجم مستحيل لهذا القياس: كتبت حجمًا أصغر من الحد المعلن "+LAB_SEA3.MINVOL+" mL فمعدل التدفق غير موثوق. اقرأ الأسطوانة واكتب الحجم الحقيقي.","Impossible volume for this measurement: you typed below the stated minimum of "+LAB_SEA3.MINVOL+" mL, so the flow rate is unreliable. Read the cylinder and type the true volume.");return;}
    const dTw=Tout-Tin,dTbar=T1-T2;
    const mdot=V/t/1000; /* kg/s, water density 1 g/mL stated */
    const Q=mdot*LAB_SEA3.CW*dTw;
    const cause=sm.rows.some(r=>r.counted&&r.station===sm.station)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({station:sm.station,T1:T1,T2:T2,Tin:Tin,
      Tout:Tout,dTw:dTw,V:V,t:t,Q:Math.round(Q*100)/100,
      dTbar:Math.round(dTbar*10)/10,counted:!cause,cause:cause});
    b.vol=0;b.watchT=0;b.watchRun=false;
    if(cause)hint.textContent=T("سجّلت القياس "+rowN+" لهذا القضيب، لكنه مستبعد من الاستخراج: محطة البخار "+(sm.station+1)+" محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: اسحب عجلة الصمام إلى محطة أخرى، والمحطة التالية المقترحة "+(sea3NextStation(sm)+1)+"، واجمع عندها وسجّل.",
      "You recorded row "+rowN+" for this bar, but it is excluded from the extraction: steam station "+(sm.station+1)+" is already counted in your table, and repeating it adds no new point to the line. What is required: drag the valve wheel to another station, the next suggested being "+(sea3NextStation(sm)+1)+", collect there, and record.");
    else hint.textContent=T("سجّلت القياس "+rowN+" لهذا القضيب عند محطة البخار "+(sm.station+1)+": فرق حرارة القضيب "+sea3Fmt1(dTbar)+" K ومعدل الحرارة من جهة الماء Q = "+sea3Fmt1(Q)+" W من حجمك "+V+" مل في زمنك "+sea3Fmt1(t)+" s وارتفاع حرارة الماء "+dTw+" K، وهو محسوب في الاستخراج. المحطة التالية المقترحة "+(sea3NextStation(sm)+1)+".",
      "You recorded row "+rowN+" for this bar at steam station "+(sm.station+1)+": the bar temperature difference is "+sea3Fmt1(dTbar)+" K and the heat rate from the water side is Q = "+sea3Fmt1(Q)+" W from your volume of "+V+" mL in your time of "+sea3Fmt1(t)+" s and the water rise of "+dTw+" K, and it counts in the extraction. The next station suggested is "+(sea3NextStation(sm)+1)+".");
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 4 readings table, graph and extraction ---------- */
function paintSea3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#sea3TblPanel"),pD=stage.querySelector("#sea3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=sea3Smp(b),sd=LAB_SEA3.SAMPLES[smp.ix0];
  const ex=sea3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="repeat"
    ?T("مستبعد: محطة بخار محسوبة من قبل","Excluded: a steam station already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T("قضيب "+sd.nameAr,"the "+sd.nameEn+" bar")}</b>${T(" · الطول بين نقطتي القياس "," · length between the measuring points ")}<b dir="ltr">L = ${sea3Fmt2(smp.L)} m</b>${T(" · القطر "," · diameter ")}<b dir="ltr">d = ${smp.dMm} mm</b>${T(" · مساحة المقطع "," · cross-section ")}<b dir="ltr">A = ${(smp.A*1e4).toFixed(2)} cm²</b>${T(" · الحرارة النوعية للماء "," · specific heat of water ")}<b dir="ltr">cw = ${LAB_SEA3.CW} J/(kg·K)</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("محطة البخار","Steam station")}</th><th>T1 (°C)</th><th>T2 (°C)</th><th>T1 − T2 (K)</th><th>${T("ارتفاع حرارة الماء ΔTw (K)","Water rise ΔTw (K)")}</th><th>${T("الحجم V (mL)","Volume V (mL)")}</th><th>${T("الزمن t (s)","Time t (s)")}</th><th>Q (W)</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.station+1}</td><td dir="ltr">${sea3Fmt1(r.T1)}</td><td dir="ltr">${sea3Fmt1(r.T2)}</td><td dir="ltr">${sea3Fmt1(r.dTbar)}</td><td dir="ltr">${r.dTw}</td><td dir="ltr">${r.V}</td><td dir="ltr">${sea3Fmt1(r.t)}</td><td dir="ltr">${sea3Fmt1(r.Q)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delsea3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if((smp.rows.length)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="sea3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذا القضيب والبدء من جديد","Clear all rows of this bar and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delsea3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delsea3,1);if(session._sea3Paint)session._sea3Paint();});
  const clr=pT.querySelector("#sea3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];b.vol=0;b.watchT=0;b.watchRun=false;b.collecting=false;if(session._sea3Paint)session._sea3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : معدل الحرارة Q ضد فرق حرارة القضيب، ومعامل التوصيل من ميل الخط"," : the heat rate Q against the bar temperature difference, and the conductivity from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.dTbar,y:p.Q})),{prefix:"sea3G",
    aria:T("رسم معدل الحرارة ضد فرق حرارة القضيب من قياساتك","Graph of the heat rate against the bar temperature difference from your rows"),
    xTitle:T("فرق حرارة القضيب T1 − T2 (K)","Bar temperature difference T1 − T2 (K)"),
    yTitle:"Q (W)",xMin:0,yMin:0,xMax:60,yMax:70,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ست محطات بخار محسوبة منها أدنى محطة وأعلاها: محطاتك المحسوبة الآن ","The extraction opens after six counted steam stations including the lowest and the highest: your counted stations now are ")}${AR(g.distinct)}${g.hasLow?T(" والأدنى محسوبة"," and the lowest is counted"):T(" والأدنى لم تُحسب بعد"," and the lowest is not counted yet")}${g.hasHigh?T(" والأعلى محسوبة"," and the highest is counted"):T(" والأعلى لم تُحسب بعد"," and the highest is not counted yet")}${T(". أكمل الجمع عند المحطات الناقصة حتى يثبت ميل الخط.",". Complete the collection at the missing stations so the slope of the line is pinned down.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد لتكرار محطته، فالمحطة الواحدة تعطي نقطة واحدة على الخط وتكرارها لا يوسّع مدى فرق الحرارة. المطلوب: محطات مختلفة من أدنى ضغط إلى أعلاه.","The honesty gate: your table holds a row excluded for repeating its station, for one station gives one point on the line and repeating it does not widen the temperature difference range. What is required: different stations from the lowest pressure to the highest.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": محطة البخار "," : steam station ")}${p.station+1}${T("، فرق حرارة القضيب "," , bar difference ")}${sea3Fmt1(p.dTbar)} K${T(" ومعدل الحرارة من مائك "," and heat rate from your water ")}${sea3Fmt1(p.Q)} W</span><b dir="ltr">ΔT·Q = ${sea3Fmt1(p.dTbar*p.Q)}, ΔT² = ${sea3Fmt1(p.dTbar*p.dTbar)}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">n = ${ex.n}, ΣΔT = ${sea3Fmt1(ex.sumX)} K, ΣQ = ${sea3Fmt1(ex.sumY)} W, ΣΔT² = ${sea3Fmt1(ex.sumXX)} K², Σ(ΔT·Q) = ${sea3Fmt1(ex.sumXY)} K·W</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة مار بالأصل، وهو kA على L لأن Q تساوي kA(T1 − T2) على L","The slope of the best fit line through the origin, which is kA over L because Q equals kA(T1 − T2) over L")}</span><b dir="ltr">slope = Σ(ΔT·Q) / ΣΔT² = ${sea3Fmt1(ex.sumXY)} / ${sea3Fmt1(ex.sumXX)} = ${ex.slope.toFixed(4)} W/K</b></div>
   <div class="lab-xrow"><span>${T("التعويض: معامل التوصيل هو الميل في الطول على مساحة المقطع","Substituting: the conductivity is the slope times the length over the cross-section")}</span><b dir="ltr">k = slope × L / A = ${ex.slope.toFixed(4)} × ${sea3Fmt2(smp.L)} / ${smp.A.toExponential(3)} = ${sea3Fmt1(ex.kVal)} W/(m·K)</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لهذا المعدن ونسبة خطأ مستخرجك عنها","The accepted value for this metal and the percentage error of your extraction against it")}</span><b dir="ltr">k accepted = ${sd.k} W/(m·K) (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="sea3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=sea3Extract(s2.rows,s2);
    return T("القضيب ","Bar ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه k = ","complete, its extraction k = ")+sea3Fmt1(e2.kVal)+" W/(m·K)"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("محطات محسوبة ","counted stations ")+e2.gates.distinct+"/"+LAB_SEA3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#sea3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:4,rows:smp.rows.filter(r=>r.counted).map(r=>[r.station+1,r.dTbar,r.Q]),
      cols:{station:["محطة البخار","Steam station"],dT:["فرق حرارة القضيب (K)","Bar difference (K)"],Q:["معدل الحرارة Q (W)","Heat rate Q (W)"]},
      meta:{mat:sd.key,runs:ex.n,slope:+ex.slope.toFixed(4),L:smp.L,A:+smp.A.toExponential(3),kExt:+ex.kVal.toFixed(1)},
      graph:{pts:ex.pts.map(p=>[p.dTbar,p.Q])},
      result:{sym:"k",value:+ex.kVal.toFixed(1),unit:"W/(m·K)",accepted:sd.k,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست معامل التوصيل الحراري لقضيب "+sd.nameAr+" بجهاز سيرل: شغّلت البخار وسحبت عجلة الصمام بين محطات الضغط الست، وعند كل محطة قرأت حرارتي القضيب T1 وT2 وحرارتي ماء التبريد على الشرائط المكبرة، وجمعت الماء في الأسطوانة المدرجة ضد ساعة الإيقاف فحسبت معدل الحرارة من جهة الماء Q = m_dot cw ΔTw من أرقامك أنت. رسمت Q ضد فرق حرارة القضيب فجاءت نقاطك على خط مستقيم مار بالأصل ميله "+ex.slope.toFixed(4)+" W/K، وعوّضت k = slope × L / A بطول قضيبك "+sea3Fmt2(smp.L)+" m ومساحة مقطعه فخرج مستخرجك "+sea3Fmt1(ex.kVal)+" W/(m·K) ضد المقبول "+sd.k+" بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: جانبا الجهاز يقيسان معدل الحرارة نفسه بوسيلتين مستقلتين، فميل خط الماء ضد تدرج القضيب يكشف خاصية المادة نفسها.",
      "You measured the thermal conductivity of the "+sd.nameEn+" bar with Searle's apparatus: you switched the steam on, dragged the valve wheel between the six pressure stations, and at each station read the bar temperatures T1 and T2 and the two cooling water temperatures on the magnified strips, collecting the water in the graduated cylinder against the stopwatch and computing the heat rate from the water side, Q = m_dot cw dTw, from your own numbers. You plotted Q against the bar temperature difference and your points fell on a straight line through the origin whose slope is "+ex.slope.toFixed(4)+" W/K, and substituting k = slope x L / A with your bar length of "+sea3Fmt2(smp.L)+" m and its cross-section gave your extracted "+sea3Fmt1(ex.kVal)+" W/(m K) against the accepted "+sd.k+", an error of "+ex.err.toFixed(2)+" percent. The lesson: the two sides of the apparatus measure the same heat rate by independent means, so the slope of the water line against the bar gradient reveals a property of the material itself.");
    completeExp(session.exp,score,explain);
    if(session._sea3Paint)session._sea3Paint();
  };
}
/* ---------- Exp 4 registration glue ---------- */
LAB_BENCH_BUILDERS[4]=buildSea3Bench;
window.ORB_LAB_4={meta:{id:4,engine:"1.0"},
  mount:function(session){return buildSea3Bench(session);},
  paintData:function(session){return paintSea3Data(session);},
  extract:sea3Extract,scene:sea3SceneInner,smp:sea3Smp,
  state:sea3StateOf,SEA:LAB_SEA3,gen:sea3GenSample};
