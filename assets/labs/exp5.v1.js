/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 5 (linear thermal
   expansion, Heat Specialty Batch 1 conversion to the optics
   standard). A metal rod of stated length L0 = 1.000 m lies in
   a steam jacket, clamped at one end, its free end against the
   plunger of a dial gauge (least count 0.01 mm). The student
   opens the steam valve, sets a target temperature rise on the
   drawn knob, heats the rod, reads the final temperature on
   the thermometer's magnified scale and the expansion on the
   dial gauge, and records a row per rise. The graph of the
   expansion against the temperature rise is a straight line
   whose slope is alpha x L0, so alpha = slope / L0. Four metal
   samples (aluminium, copper, iron, brass) keep their own
   initial temperature, rows and extraction; completing one
   metal is enough. Aim audit (2026-12-11): the shipped bench
   asked five rows at different rises; the redesign authorised
   for this batch asks six counted rises spanning at least
   45 K with one rise of 65 K or more, so the slope is pinned
   by a wide, honest spread. Per-session seeded scatter at
   instrument granularity: the settled final temperature stands
   on the thermometer's whole-degree grid offset by orbScatter
   amp 0.3 degree and the expansion carries orbScatter amp
   0.008 relative on the dial gauge's 0.01 mm grid, so no two
   students record identical stamped readings while the
   extraction stays inside tolerance (200-seed audit).
   Registration: LAB_BENCH_BUILDERS[5] = buildRod3Bench and
   window.ORB_LAB_5. Descriptor, theory and quiz stay in
   index.html; the fs5 shell reads this module at run time.
   Apparatus drawn with ORB_HEAT_KIT; samples in the dock
   popover only, steam switch and rise stations in the glass
   side menu, valve wheel, knob and heat pad in the scene as
   the same hand controls.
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
/* ---------- Exp 5 constants and the expansion physics ---------- */
const LAB_ROD3={
  L0:1.000,          /* stated rod length, m */
  RMIN:15,RMAX:85,RSTEP:5,  /* target rise knob range and step, K */
  NEED:6,            /* stated counted rises the extraction needs */
  SPAN:45,           /* stated minimum rise span, K */
  HIGH:65,           /* stated high rise required, K */
  MAXROWS:24,
  SAMPLES:[
    {key:"aluminium",alpha:23,nameAr:"ألومنيوم",nameEn:"Aluminium"},
    {key:"copper",alpha:17,nameAr:"نحاس",nameEn:"Copper"},
    {key:"iron",alpha:12,nameAr:"حديد",nameEn:"Iron"},
    {key:"brass",alpha:19,nameAr:"نحاس أصفر",nameEn:"Brass"}
  ]
};
function rod3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function rod3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function rod3Fmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
function rod3Fmt4(v){return (Math.round(v*10000)/10000).toFixed(4);}
/* The settled readings for one sample at one target rise: the
   final temperature on the whole-degree grid and the expansion
   on the 0.01 mm grid, each carrying its seeded scatter. */
function rod3Settled(sm,rise){
  const def=LAB_ROD3.SAMPLES[sm.ix0];
  const tOff=(typeof orbScatter==="function")
    ?orbScatter("rod5t:"+def.key+":"+rise,0.3):0;
  const T2=Math.round(sm.T0+rise+tOff);
  const dLtrue=def.alpha*1e-6*LAB_ROD3.L0*1000*rise; /* mm */
  const dL=Math.round(dLtrue
    *(1+((typeof orbScatter==="function")?orbScatter("rod5dl:"+def.key+":"+rise,0.008):0))
    *100)/100;
  return {T2:T2,dT:T2-sm.T0,dL:dL};
}
function rod3Smp(b){return b.samples[b.ix];}
function rod3NextRise(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.rise);
  for(const rise of [20,35,50,65,80,25,45,70,85,15,30,55,75,40,60])
    if(counted.indexOf(rise)<0)return rise;
  return 80;
}
function rod3State(b,sm){
  return {on:!!b.steam,rise:b.rise,heated:!!b.heated,heating:!!b.heating,
    T0:sm.T0,dispT:b.dispT,dispL:b.dispL,nextRise:rod3NextRise(sm)};
}
/* The extraction, pure: counted rows at distinct rises, free
   least squares fit of expansion against rise (the shipped
   fit), alpha = slope / L0. Opens with six counted rises
   spanning 45 K including one of 65 K or more. */
function rod3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={rise:r.rise,T2:r.T2,dT:r.dT,dL:r.dL,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.rise]=map[r.rise]||[]).push(r);});
  const pts=Object.keys(map).map(Number).sort((x,y)=>x-y).map(rise=>{
    const rs=map[rise];
    return {rise:rise,
      dT:rs.reduce((s,r)=>s+r.dT,0)/rs.length,
      dL:rs.reduce((s,r)=>s+r.dL,0)/rs.length};
  });
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.dT))
    -Math.min.apply(null,pts.map(p=>p.dT)):0;
  const gates={counted:counted.length,distinct:pts.length,need:LAB_ROD3.NEED,
    span:span,hasHigh:pts.some(p=>p.dT>=LAB_ROD3.HIGH),
    repeat:excluded.some(r=>r.cause==="repeat")};
  if(pts.length<LAB_ROD3.NEED||span<LAB_ROD3.SPAN||!gates.hasHigh)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  const n=pts.length;
  let sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(p=>{sx+=p.dT;sy+=p.dL;sxx+=p.dT*p.dT;sxy+=p.dT*p.dL;});
  const slope=(n*sxy-sx*sy)/(n*sxx-sx*sx);      /* mm/K = alpha x L0 */
  const inter=(sy-slope*sx)/n;
  const alphaU=slope*1000;                       /* 1e-6/K, L0 = 1000 mm */
  const def=LAB_ROD3.SAMPLES[sm.ix0];
  const err=Math.abs(alphaU-def.alpha)/def.alpha*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    n:n,sumX:sx,sumY:sy,sumXX:sxx,sumXY:sxy,
    slope:slope,inter:inter,alphaU:alphaU,err:err};
}
function rod3StateOf(b,sm){return rod3State(b,sm);}
/* ---------- Exp 5 flagship scene: expansion rod in its steam
   jacket, thermometer with magnified strip, dial gauge at the
   free end, steam generator and regulator unit with rise knob
   and heat pad. 720 x 500, ORB_HEAT_KIT. */
const ROD3G={valve:{cx:73,cy:146,r:27},knob:{cx:104,cy:392,r:28},
  pads:{y:368,h:40,minus:{x:158,w:42},plus:{x:208,w:42}},
  heat:{x:262,y:368,w:72,h:40},cool:{x:262,y:414,w:72,h:30}};
function rod3KnobAngle(rise){
  return -135+270*(rise-LAB_ROD3.RMIN)/(LAB_ROD3.RMAX-LAB_ROD3.RMIN);
}
function rod3SceneInner(b){
  const HK=ORB_HEAT_KIT,P="rod3";
  const sm=rod3Smp(b),def=LAB_ROD3.SAMPLES[sm.ix0],st=rod3State(b,sm);
  const ph=performance.now()/1000;
  const barMat=def.key==="aluminium"?"iron":def.key;
  const knobTicks=[];
  for(let tv=LAB_ROD3.RMIN;tv<=LAB_ROD3.RMAX;tv+=10)
    knobTicks.push({a:rod3KnobAngle(tv),label:tv});
  return `
   ${HK.defs(P)}
   ${HK.room({p:P,benchY:448})}
   ${st.on?HK.steam({xs:[52,96],y:118,phase:ph,strength:.5,h:40}):""}
   ${HK.steamGenerator({p:P,x:14,y:190,w:118,h:230,pressureF:st.on?.8:.04,
     label:T("مولّد بخار","STEAM GENERATOR"),labelW:118})}
   <rect x="68" y="160" width="10" height="34" fill="url(#${P}-steel)" stroke="#0e1114" stroke-width=".9"/>
   ${HK.valveWheel({p:P,cx:ROD3G.valve.cx,cy:ROD3G.valve.cy,r:ROD3G.valve.r,
     angle:st.on?90:0,on:st.on})}
   <text x="73" y="104" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("عجلة صمام البخار","Steam valve wheel")}</text>
   <path d="M 132 262 L 158 262" stroke="url(#${P}-steel)" stroke-width="12"/>
   <rect x="158" y="228" width="348" height="68" rx="14" fill="url(#${P}-glass)" stroke="#5d6b78" stroke-width="1.8"/>
   ${st.on?`<rect x="158" y="228" width="348" height="68" rx="14" fill="#f2e2cf" opacity=".18"/>`:""}
   ${HK.metalBar({p:P,x:166,y:253,len:352,th:18,mat:barMat,hotF:st.heated||st.heating?.7:0})}
   <rect x="158" y="240" width="20" height="44" rx="4" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.1"/>
   <rect x="214" y="296" width="14" height="152" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   <rect x="430" y="296" width="14" height="152" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   <rect x="518" y="258" width="26" height="9" fill="url(#${P}-steel)" stroke="#0e1114" stroke-width=".9"/>
   <rect x="588" y="328" width="16" height="120" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   ${HK.dialGauge({p:P,cx:596,cy:250,R:78,valueMm:st.on?st.dispL:0})}
   <text x="596" y="152" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("المقياس القرصي · 0.01 mm","Dial gauge · 0.01 mm")}</text>
   ${HK.thermometer({p:P,x:292,top:60,bot:200,tMin:-10,tMax:110,
     value:st.on?st.dispT:sm.T0,label:"T °C",
     strip:{x:330,w:40,win:6,label:T("مكبّر","Magnified")}})}
   <rect x="16" y="330" width="330" height="122" rx="12" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="16" y="330" width="330" height="4" rx="2" fill="#ffffff" opacity=".16"/>
   ${HK.plate({x:104,y:348,w:190,h:17,label:T("ارتفاع الحرارة المستهدف (K)","TARGET RISE (K)"),fs:9})}
   ${HK.knob({p:P,cx:ROD3G.knob.cx,cy:ROD3G.knob.cy,r:ROD3G.knob.r,
     angle:rod3KnobAngle(b.rise),ticks:knobTicks})}
   ${HK.pad({x:ROD3G.pads.minus.x,y:ROD3G.pads.y,w:ROD3G.pads.minus.w,h:ROD3G.pads.h,label:"−",fs:20})}
   ${HK.pad({x:ROD3G.pads.plus.x,y:ROD3G.pads.y,w:ROD3G.pads.plus.w,h:ROD3G.pads.h,label:"+",fs:20})}
   ${HK.pad({x:ROD3G.heat.x,y:ROD3G.heat.y,w:ROD3G.heat.w,h:ROD3G.heat.h,
     fill:b.heating?"#8a5f06":(st.on&&!b.heated?"#c2501e":"#5d6b78"),
     label:b.heating?T("يسخّن...","Heating..."):(b.heated?T("تم","Done"):T("تسخين","HEAT")),fs:12.5})}
   ${HK.pad({x:ROD3G.cool.x,y:ROD3G.cool.y,w:ROD3G.cool.w,h:ROD3G.cool.h,
     fill:"#46525b",label:T("تبريد","Cool"),fs:11.5})}
   ${HK.plate({x:520,y:392,w:330,h:19,
     label:T(def.nameAr+" · L0 = 1.000 m · T0 = "+sm.T0+" °C",
       def.nameEn.toUpperCase()+" ROD · L0 = 1.000 m · T0 = "+sm.T0+" °C"),fs:9.5})}
   <text x="520" y="424" text-anchor="middle" font-size="11" fill="#d7dee6">ΔT target = ${b.rise} K · read the thermometer and dial gauge</text>`;
}
/* ---------- Exp 5 bench builder ---------- */
function buildRod3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=LAB_ROD3.SAMPLES.map((d,i)=>({key:d.key,ix0:i,T0:ri(18,24),rows:[]}));
    b.ix=0;b.steam=false;b.rise=40;b.heated=false;b.heating=false;
    b.dispT=b.samples[0].T0;b.dispL=0;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="rod3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="rod3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل التمدد الحراري: المس مولّد البخار أو عجلة صمامه لتشغيل البخار، وأدر قرص ارتفاع الحرارة المستهدف بسحبه دائريًا أو بوسادتي الخطوة، والمس وسادة التسخين وانتظر استقرار الترمومتر والمقياس القرصي، وبدّل المعادن من قائمة العينات في الدوك، والأسهم تضبط الارتفاع","The thermal expansion workspace: tap the steam generator or its valve wheel to switch the steam on, turn the target rise knob by dragging it round or with its step pads, tap the heat pad and wait for the thermometer and dial gauge to settle, switch metals from the dock sample popover, and the arrow keys set the rise")}"><svg id="rod3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة تمدد حراري واقعية: مولّد بخار وقضيب معدني في غلاف بخار إزازي وترمومتر بشريط مكبر ومقياس قرصي عند الطرف الحر ووحدة تنظيم بقرص ارتفاع ووسادة تسخين","A realistic thermal expansion bench: a steam generator, a metal rod in a glass steam jacket, a thermometer with magnified strip, a dial gauge at the free end, and a regulator unit with rise knob and heat pad")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="rod3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="rod3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs5-ctl" id="rod3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="rod3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="rod3Hint"></p>
   <div id="rod3TblPanel" style="display:none"></div>
   <div id="rod3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#rod3Hint"),svg=q("#rod3Svg");
  const smp=()=>rod3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=rod3SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_ROD3.SAMPLES[sm.ix0],ex=rod3Extract(sm.rows,sm),st=rod3State(b,sm);
    const done=b.samples.filter(s2=>rod3Extract(s2.rows,s2).ok).length;
    const tb=q("#rod3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#rod3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل قياس ارتفاع "+b.rise+" K","Record the "+b.rise+" K rise run");
    const ro=q("#rod3Readout");
    if(ro)ro.textContent="ΔT target = "+b.rise+" K · "+T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#rod3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id5=T(sd.nameAr,sd.nameEn)+" · L0 = 1.000 m · T0 = "+sm.T0+" °C ("+(b.ix+1)+"/4)";
        const rec5=T("اتسجل: ","Recorded: ")+sm.rows.length+T(" قياسات · ارتفاعات محسوبة "," runs · counted rises ")
          +ex.gates.distinct+T(" من "," of ")+LAB_ROD3.NEED
          +T(" · مدى الارتفاع "," · rise span ")+Math.round(ex.gates.span)+" K / "+LAB_ROD3.SPAN+" K"
          +(ex.gates.hasHigh?T(" · ارتفاع عالٍ محسوب"," · a high rise is counted"):T(" · لا ارتفاع عالٍ بعد"," · no high rise yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · معادن مكتملة "," · completed metals ")+done+"/4.";
        let step5,nxt5;
        if(!st.on){
          step5=T("الخطوة: ","Step: ")+id5+T(": صمام البخار مغلق فالقضيب عند حرارته الابتدائية والمقياس القرصي عند الصفر.",": the steam valve is closed, so the rod stands at its initial temperature and the dial gauge at zero.");
          nxt5=T("شغّل البخار من مفاتيح المنصة في القائمة الجانبية أو بلمس مولّد البخار، ثم اختر ارتفاعًا مستهدفًا بالقرص وسخّن.","Switch the steam on at the bench switches in the side menu or by tapping the steam generator, then choose a target rise with the knob and heat.");
        }else if(ex.ok){
          step5=T("الخطوة: ","Step: ")+id5+T(": ستة ارتفاعات محسوبة بمدى واسع والاستخراج مفتوح.",": six counted rises over a wide span, and the extraction is open.");
          nxt5=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس ارتفاعًا آخر لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another rise to strengthen the slope.");
        }else if(st.heating){
          step5=T("الخطوة: ","Step: ")+id5+T(": القضيب يسخّن نحو ارتفاع "+b.rise+" K وعمود الترمومتر وإبرة المقياس يتحركان.",": the rod is heating toward a rise of "+b.rise+" K and the thermometer column and gauge needle are moving.");
          nxt5=T("انتظر حتى يستقر الترمومتر والمقياس القرصي، ثم اقرأ الحرارة النهائية والاستطالة وسجّل.","Wait until the thermometer and dial gauge settle, then read the final temperature and the expansion and record.");
        }else if(st.heated){
          step5=T("الخطوة: ","Step: ")+id5+T(": استقر القضيب عند ارتفاع "+b.rise+" K والحرارة النهائية والاستطالة واقفتان على أداتيهما.",": the rod has settled at a rise of "+b.rise+" K and the final temperature and expansion stand on their instruments.");
          nxt5=T("اقرأ الحرارة النهائية على الشريط المكبر والاستطالة على المقياس القرصي (الملليمترات من القرص الصغير وأقسام الإبرة الكبيرة في 0.01 mm) ثم سجّل.","Read the final temperature on the magnified strip and the expansion on the dial gauge (whole millimetres from the small dial plus the large needle divisions times 0.01 mm), then record.");
        }else{
          step5=T("الخطوة: ","Step: ")+id5+T(": البخار يعمل والقضيب بارد عند T0 والارتفاع التالي المقترح "+st.nextRise+" K.",": the steam is on, the rod is cold at T0, and the next rise suggested is "+st.nextRise+" K.");
          nxt5=T("أدر قرص الارتفاع بيدك إلى "+st.nextRise+" K أو اختره من القائمة الجانبية، ثم المس وسادة التسخين وانتظر الاستقرار وسجّل.","Turn the rise knob by hand to "+st.nextRise+" K or choose it in the side menu, then tap the heat pad, wait for settling, and record.");
        }
        stx.textContent=step5+"\n"+rec5+"\n"+T("اللي جاي: ","Next: ")+nxt5;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintRod3Data(session);};
  session._rod3Paint=paintAll;
  const coolRod=()=>{
    const sm=smp();
    b.heated=false;b.heating=false;b.dispT=sm.T0;b.dispL=0;
  };
  const fitSample=ix=>{
    if(ix===b.ix||b.heating)return;
    b.ix=ix;coolRod();paintAll();
    const sm=smp(),sd=LAB_ROD3.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت قضيب "+sd.nameAr+" (T0 = "+sm.T0+" °C): قياساته محفوظة كما تركتها، وبيانات المعادن الأخرى محفوظة ولا تتداخل أبدًا.",
      "You fitted the "+sd.nameEn+" rod (T0 = "+sm.T0+" °C): its runs are preserved exactly as you left them, and the data of the other metals are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const setRise=v=>{
    b.rise=Math.max(LAB_ROD3.RMIN,Math.min(LAB_ROD3.RMAX,
      Math.round(v/LAB_ROD3.RSTEP)*LAB_ROD3.RSTEP));
    if(b.heated)coolRod();
    paintAll();
  };
  const toggleSteam=()=>{
    b.steam=!b.steam;
    if(!b.steam)coolRod();
    hint.textContent=b.steam
      ?T("يعمل البخار في الغلاف: اختر ارتفاعًا مستهدفًا بقرص الارتفاع والمس وسادة التسخين وانتظر استقرار الترمومتر والمقياس القرصي.","Steam fills the jacket: choose a target rise with the rise knob, tap the heat pad, and wait for the thermometer and dial gauge to settle.")
      :T("أُغلق صمام البخار: برد القضيب إلى حرارته الابتدائية وعاد المقياس القرصي إلى الصفر ولا تسجيل حتى تشغّله.","The steam valve is closed: the rod has cooled to its initial temperature, the dial gauge is back at zero, and there is no recording until you switch it on.");
    paintAll();
  };
  const startHeat=()=>{
    if(!b.steam){hint.textContent=T("صمام البخار مغلق: شغّله أولًا من مفاتيح المنصة في القائمة الجانبية أو بلمس مولّد البخار، فبلا بخار لا يسخّن القضيب.","The steam valve is closed: switch it on first at the bench switches in the side menu or by tapping the steam generator, for with no steam the rod does not heat.");return;}
    if(b.heated||b.heating)return;
    const sm=smp(),set=rod3Settled(sm,b.rise);
    b.heating=true;paintAll();
    const t0=performance.now(),fromT=b.dispT,fromL=b.dispL;
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      if(!b.steam){coolRod();paintAll();return;}
      const p=Math.min(1,(now-t0)/1100);
      b.dispT=fromT+(set.T2-fromT)*p;
      b.dispL=fromL+(set.dL-fromL)*p;
      paintScene();paintState();
      if(p<1)window.__raf=requestAnimationFrame(stepFn);
      else{b.heating=false;b.heated=true;b.dispT=set.T2;b.dispL=set.dL;paintAll();
        hint.textContent=T("استقر القضيب: اقرأ الحرارة النهائية على الشريط المكبر والاستطالة على المقياس القرصي ثم سجّل القياس.","The rod has settled: read the final temperature on the magnified strip and the expansion on the dial gauge, then record the run.");}
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_ROD3.SAMPLES[sm.ix0],ex=rod3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[{label:T("صمام البخار","Steam valve"),sub:b.steam?T("يعمل","ON"):T("مغلق","OFF"),on:b.steam}],
       pick:()=>{if(!session.finished)toggleSteam();}},
      {title:T("ارتفاع الحرارة المستهدف","Target temperature rise"),
       options:[20,35,50,65,80].map(r=>({label:"ΔT = "+r+" K",
         sub:r===b.rise?T("المستهدف الآن","Target now"):(ex.pts.some(p=>p.rise===r)?T("محسوب في جدولك","Counted in your table"):T("لم يُقَس بعد","Not measured yet")),
         on:r===b.rise})),
       pick:i=>{if(!session.finished)setRise([20,35,50,65,80][i]);}},
      {title:T("القضيب قيد القياس","Rod in use"),
       lines:[T(sd.nameAr,sd.nameEn)+" · L0 = 1.000 m · T0 = "+sm.T0+" °C",
         T("ارتفاعات محسوبة ","Counted rises ")+ex.gates.distinct+"/"+LAB_ROD3.NEED,
         T("مدى الارتفاع ","Rise span ")+Math.round(ex.gates.span)+" K / "+LAB_ROD3.SPAN+" K"]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#rod3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#rod3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),KB=ROD3G.knob,PD=ROD3G.pads,HT=ROD3G.heat,CL=ROD3G.cool;
    if(Math.hypot(p.x-KB.cx,p.y-KB.cy)<=KB.r+14){
      drag={id:e.pointerId,last:Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI,
        acc:0,startRise:b.rise};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){setRise(b.rise-LAB_ROD3.RSTEP);return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){setRise(b.rise+LAB_ROD3.RSTEP);return;}
    if(p.x>=HT.x&&p.x<=HT.x+HT.w&&p.y>=HT.y&&p.y<=HT.y+HT.h){startHeat();return;}
    if(p.x>=CL.x&&p.x<=CL.x+CL.w&&p.y>=CL.y&&p.y<=CL.y+CL.h){
      if(!b.heating){coolRod();paintAll();
        hint.textContent=T("برد القضيب إلى حرارته الابتدائية وعاد المقياس القرصي إلى الصفر: اختر ارتفاعًا آخر وسخّن.","The rod has cooled to its initial temperature and the dial gauge is back at zero: choose another rise and heat.");}
      return;
    }
    if(Math.hypot(p.x-ROD3G.valve.cx,p.y-ROD3G.valve.cy)<44
      ||(p.x>=14&&p.x<=132&&p.y>=190&&p.y<=420)){toggleSteam();e.preventDefault();return;}
  });
  const applyKnob=p=>{
    const KB=ROD3G.knob;
    const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
    let d=a-drag.last;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.last=a;drag.acc+=d;
    setRise(drag.startRise+drag.acc*(LAB_ROD3.RMAX-LAB_ROD3.RMIN)/270);
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    applyKnob(svgPt(e));
  });
  const endDrag=e=>{
    if(drag&&e.pointerId===drag.id){
      if(e.type==="pointerup")applyKnob(svgPt(e));
      drag=null;paintAll();
    }
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#rod3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setRise(b.rise+LAB_ROD3.RSTEP);}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setRise(b.rise-LAB_ROD3.RSTEP);}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();startHeat();}
  });
  q("#rod3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),sd=LAB_ROD3.SAMPLES[sm.ix0];
    if(!b.steam){
      hint.textContent=T("التسجيل مرفوض الآن: صمام البخار مغلق فالقضيب عند حرارته الابتدائية والمقياس القرصي عند الصفر ولا استطالة تُقاس. شغّل البخار من مفاتيح المنصة في القائمة الجانبية أو بلمس مولّد البخار، واختر ارتفاعًا وسخّن وانتظر الاستقرار ثم سجّل.",
        "Recording is refused now: the steam valve is closed, so the rod stands at its initial temperature, the dial gauge at zero, and there is no expansion to measure. Switch the steam on at the bench switches in the side menu or by tapping the steam generator, choose a rise, heat, wait for settling, then record.");
      return;
    }
    if(b.heating){hint.textContent=T("التسجيل مرفوض الآن: القضيب ما زال يسخّن والترمومتر والمقياس يتحركان فلا قراءة واقفة تُختم. انتظر الاستقرار ثم سجّل.","Recording is refused now: the rod is still heating and the thermometer and gauge are moving, so there is no standing reading to stamp. Wait for settling, then record.");return;}
    if(!b.heated){hint.textContent=T("التسجيل مرفوض الآن: لم تسخّن القضيب بعد عند هذا الارتفاع. المس وسادة التسخين وانتظر استقرار الترمومتر والمقياس القرصي ثم سجّل.","Recording is refused now: you have not heated the rod at this rise yet. Tap the heat pad, wait for the thermometer and dial gauge to settle, then record.");return;}
    if(sm.rows.length>=LAB_ROD3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذا القضيب: أكمل من الرسم والاستخراج أو احذف قياسًا من جدوله.","You reached the maximum number of rows for this rod: continue from the graph and extraction, or delete a row from its table.");return;}
    const T2true=Math.round(b.dispT),dLtrue=Math.round(b.dispL*100)/100;
    typeRec([
      {title:"Final temperature T",unit:"°C",min:0,max:110,_true:T2true,
       hint:T("اقرأ الحرارة النهائية على الشريط المكبر للترمومتر واكتبها بنفسك.","Read the final temperature on the thermometer magnified strip and type it yourself.")},
      {title:"Expansion ΔL",unit:"mm",min:0,max:3,_true:dLtrue,
       hint:T("اقرأ الاستطالة على المقياس القرصي واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the expansion on the dial gauge and type it yourself; recorded as typed.")}],
    function(vals){
    const T2=vals[0],dL=vals[1];
    const cause=sm.rows.some(r=>r.counted&&r.rise===b.rise)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({rise:b.rise,T2:T2,dT:T2-sm.T0,dL:dL,
      counted:!cause,cause:cause});
    coolRod();
    if(cause)hint.textContent=T("سجّلت القياس "+rowN+" لهذا القضيب، لكنه مستبعد من الاستخراج: ارتفاع "+b.rise+" K محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: ارتفاعات مختلفة بمدى واسع، والارتفاع التالي المقترح "+rod3NextRise(sm)+" K، سخّن عنده وسجّل.",
      "You recorded row "+rowN+" for this rod, but it is excluded from the extraction: the "+b.rise+" K rise is already counted in your table, and repeating it adds no new point to the line. What is required: different rises over a wide span, the next suggested being "+rod3NextRise(sm)+" K; heat there and record.");
    else hint.textContent=T("سجّلت القياس "+rowN+" لهذا القضيب: ارتفاع الحرارة "+(T2-sm.T0)+" K من حرارتك النهائية "+T2+" °C ناقص T0، والاستطالة "+rod3Fmt2(dL)+" mm من المقياس القرصي، وهو محسوب في الاستخراج. برد القضيب جاهزًا للارتفاع التالي المقترح "+rod3NextRise(sm)+" K.",
      "You recorded row "+rowN+" for this rod: the temperature rise is "+(T2-sm.T0)+" K from your final temperature of "+T2+" °C minus T0, and the expansion is "+rod3Fmt2(dL)+" mm from the dial gauge, and it counts in the extraction. The rod has cooled, ready for the next suggested rise of "+rod3NextRise(sm)+" K.");
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 5 readings table, graph and extraction ---------- */
function paintRod3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#rod3TblPanel"),pD=stage.querySelector("#rod3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=rod3Smp(b),sd=LAB_ROD3.SAMPLES[smp.ix0];
  const ex=rod3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="repeat"
    ?T("مستبعد: ارتفاع محسوب من قبل","Excluded: a rise already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T("قضيب "+sd.nameAr,"the "+sd.nameEn+" rod")}</b>${T(" · الطول المعلن "," · stated length ")}<b dir="ltr">L0 = 1.000 m</b>${T(" · الحرارة الابتدائية "," · initial temperature ")}<b dir="ltr">T0 = ${smp.T0} °C</b>${T(" · أصغر تدريج في المقياس القرصي "," · dial gauge least count ")}<b dir="ltr">0.01 mm</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("الارتفاع المستهدف (K)","Target rise (K)")}</th><th>${T("الحرارة النهائية T (°C)","Final temperature T (°C)")}</th><th>${T("ارتفاع الحرارة ΔT (K)","Rise ΔT (K)")}</th><th>${T("الاستطالة ΔL (mm)","Expansion ΔL (mm)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.rise}</td><td dir="ltr">${r.T2}</td><td dir="ltr">${r.dT}</td><td dir="ltr">${rod3Fmt2(r.dL)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delrod3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="rod3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذا القضيب والبدء من جديد","Clear all rows of this rod and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delrod3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delrod3,1);if(session._rod3Paint)session._rod3Paint();});
  const clr=pT.querySelector("#rod3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];if(session._rod3Paint)session._rod3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : الاستطالة ΔL ضد ارتفاع الحرارة ΔT، ومعامل التمدد من ميل الخط"," : the expansion against the temperature rise, and the expansion coefficient from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:ex.inter}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.dT,y:p.dL})),{prefix:"rod3G",
    aria:T("رسم الاستطالة ضد ارتفاع الحرارة من قياساتك","Graph of the expansion against the temperature rise from your rows"),
    xTitle:T("ارتفاع الحرارة ΔT (K)","Temperature rise ΔT (K)"),
    yTitle:T("الاستطالة ΔL (mm)","Expansion ΔL (mm)"),
    xMin:0,yMin:0,xMax:90,yMax:2.2,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ستة ارتفاعات محسوبة بمدى 45 K على الأقل وبينها ارتفاع 65 K أو أكثر: ارتفاعاتك المحسوبة الآن ","The extraction opens after six counted rises spanning at least 45 K with one rise of 65 K or more among them: your counted rises now are ")}${AR(g.distinct)}${T(" ومداها "," with a span of ")}${Math.round(g.span)} K${g.hasHigh?T(" وبينها ارتفاع عالٍ"," and a high rise among them"):T(" ولا ارتفاع عالٍ بينها بعد"," and no high rise among them yet")}${T(". أكمل التسخين عند ارتفاعات ناقصة موزعة على المدى كله حتى يثبت ميل الخط.",". Complete the heating at the missing rises, spread over the whole range, so the slope of the line is pinned down.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد لتكرار ارتفاعه، فالارتفاع الواحد يعطي نقطة واحدة على الخط وتكراره لا يوسّع المدى. المطلوب: ارتفاعات مختلفة من الصغير إلى الكبير.","The honesty gate: your table holds a row excluded for repeating its rise, for one rise gives one point on the line and repeating it does not widen the span. What is required: different rises from small to large.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": ارتفاع "," : rise ")}${rod3Fmt1(p.dT)} K${T(" واستطالة من مقياسك "," and expansion from your gauge ")}${rod3Fmt2(p.dL)} mm</span><b dir="ltr">ΔT·ΔL = ${rod3Fmt2(p.dT*p.dL)}, ΔT² = ${rod3Fmt1(p.dT*p.dT)}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">n = ${ex.n}, ΣΔT = ${rod3Fmt1(ex.sumX)} K, ΣΔL = ${rod3Fmt2(ex.sumY)} mm, ΣΔT² = ${rod3Fmt1(ex.sumXX)} K², Σ(ΔT·ΔL) = ${rod3Fmt2(ex.sumXY)} K·mm</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة، وهو α في L0 لأن الاستطالة تساوي αL0ΔT","The slope of the best fit line, which is alpha times L0 because the expansion equals alpha L0 dT")}</span><b dir="ltr">slope = (nΣΔTΔL − ΣΔTΣΔL) / (nΣΔT² − (ΣΔT)²) = ${ex.slope.toFixed(4)} mm/K</b></div>
   <div class="lab-xrow"><span>${T("التعويض: معامل التمدد هو الميل على الطول الأصلي","Substituting: the expansion coefficient is the slope over the original length")}</span><b dir="ltr">α = slope / L0 = ${ex.slope.toFixed(4)} mm/K / 1000 mm = ${rod3Fmt1(ex.alphaU)} ×10⁻⁶/K</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لهذا المعدن ونسبة خطأ مستخرجك عنها","The accepted value for this metal and the percentage error of your extraction against it")}</span><b dir="ltr">α accepted = ${sd.alpha} ×10⁻⁶/K (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="rod3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=rod3Extract(s2.rows,s2);
    return T("القضيب ","Rod ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه α = ","complete, its extraction alpha = ")+rod3Fmt1(e2.alphaU)+" ×10⁻⁶/K"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("ارتفاعات محسوبة ","counted rises ")+e2.gates.distinct+"/"+LAB_ROD3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#rod3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:5,rows:smp.rows.filter(r=>r.counted).map(r=>[r.dT,r.dL]),
      cols:{dT:["ارتفاع الحرارة ΔT (K)","Temperature rise ΔT (K)"],dL:["الاستطالة ΔL (mm)","Expansion ΔL (mm)"]},
      meta:{mat:sd.key,runs:ex.n,slope:+ex.slope.toFixed(4),alphaExt:+ex.alphaU.toFixed(1)},
      graph:{pts:ex.pts.map(p=>[p.dT,p.dL])},
      result:{sym:"α",value:+ex.alphaU.toFixed(1),unit:"×10⁻⁶/K",accepted:sd.alpha,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست معامل التمدد الطولي لقضيب "+sd.nameAr+" طوله المعلن 1.000 m: فتحت صمام البخار وأدرت قرص الارتفاع المستهدف بيدك وسخّنت القضيب في غلافه عند ارتفاعات مختلفة، وقرأت الحرارة النهائية على الشريط المكبر والاستطالة على المقياس القرصي ذي أصغر تدريج 0.01 mm. رسمت الاستطالة ضد ارتفاع الحرارة فجاءت نقاطك على خط مستقيم ميله "+ex.slope.toFixed(4)+" mm/K، وعوّضت α = slope / L0 فخرج مستخرجك "+rod3Fmt1(ex.alphaU)+" ×10⁻⁶/K ضد المقبول "+sd.alpha+" بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: الاستطالة تتناسب مع الطول الأصلي وارتفاع الحرارة معًا، فميل خطك على طول قضيبك يكشف ثابت المادة نفسها من استطالات بكسور الملليمتر.",
      "You measured the linear expansion coefficient of the "+sd.nameEn+" rod of stated length 1.000 m: you opened the steam valve, turned the target rise knob by hand, heated the rod in its jacket at different rises, and read the final temperature on the magnified strip and the expansion on the dial gauge of least count 0.01 mm. You plotted the expansion against the temperature rise and your points fell on a straight line whose slope is "+ex.slope.toFixed(4)+" mm/K, and substituting alpha = slope / L0 gave your extracted "+rod3Fmt1(ex.alphaU)+" x10^-6/K against the accepted "+sd.alpha+", an error of "+ex.err.toFixed(2)+" percent. The lesson: the expansion is proportional to the original length and the temperature rise together, so the slope of your line over your rod length reveals a constant of the material itself from expansions of fractions of a millimetre.");
    completeExp(session.exp,score,explain);
    if(session._rod3Paint)session._rod3Paint();
  };
}
/* ---------- Exp 5 registration glue ---------- */
LAB_BENCH_BUILDERS[5]=buildRod3Bench;
window.ORB_LAB_5={meta:{id:5,engine:"1.0"},
  mount:function(session){return buildRod3Bench(session);},
  paintData:function(session){return paintRod3Data(session);},
  extract:rod3Extract,scene:rod3SceneInner,smp:rod3Smp,
  state:rod3StateOf,ROD:LAB_ROD3,settled:rod3Settled};
