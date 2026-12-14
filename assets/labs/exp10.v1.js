/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 10 (Boyle's law,
   Heat Specialty Batch 1 conversion to the optics standard).
   A horizontal glass syringe of trapped air feeds a pressure
   gauge (full scale 150 kPa, least count 1 kPa) through a tap
   wheel. The student drags the piston handle along the barrel
   to the scale marks, reads the volume and the pressure, and
   records a row per volume. The graph of the pressure against
   1000/V is a straight line through the origin whose slope
   times 1000 is Boyle's constant k = P x V, and from the
   stated temperature the amount of trapped gas follows as
   n = k / (R T). Three charges of air keep their own constant,
   rows and extraction; completing one charge is enough. Aim
   audit (2026-12-11): the shipped bench already asked six
   distinct volumes spanning the barrel with a graph and slope,
   so the procedure stands and gains the second respectable
   result n. Per-session seeded scatter at instrument
   granularity: the standing pressure is the true constant
   over the volume carrying orbScatter amp 0.006 relative on
   the gauge's 1 kPa grid, so no two students record identical
   stamped readings while the extraction stays inside
   tolerance (200-seed audit).
   Registration: LAB_BENCH_BUILDERS[10] = buildBoy3Bench and
   window.ORB_LAB_10. Descriptor, theory and quiz stay in
   index.html; the fs10 shell reads this module at run time.
   Apparatus drawn with ORB_HEAT_KIT; charges in the dock
   popover only, tap switch and volume stations in the glass
   side menu, piston handle and tap wheel in the scene as the
   same hand controls. Heat Batch 2: the in-scene charge and
   readout plate is removed; the scene shows apparatus only
   and values live on the gauge, the dock, the menu and the
   drawers.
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
/* ---------- Exp 10 constants and the gas law ---------- */
const LAB_BOY3={
  TEMP:298,          /* stated gas temperature, K */
  R:8.314,           /* J/(mol K) */
  PATM:101,          /* stated atmospheric pressure, kPa */
  VMIN:40,VMAX:120,VSTEP:5,  /* barrel marks, mL */
  NEED:6,            /* stated counted volumes the extraction needs */
  LOWV:60,HIGHV:100, /* stated span requirements, mL */
  MAXROWS:24,
  CHARGES:3
};
function boy3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function boy3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function boy3Fmt4(v){return (Math.round(v*10000)/10000).toFixed(4);}
/* Three charges whose constants differ by at least 200 kPa mL
   (the shipped generator, kept exactly). */
function boy3GenCharges(){
  const out=[];let guard=0;
  while(out.length<LAB_BOY3.CHARGES&&guard++<500){
    const C=ri(54,59)*100;
    if(out.every(x=>Math.abs(x.C-C)>=200))out.push({C:C,rows:[]});
  }
  while(out.length<LAB_BOY3.CHARGES)
    out.push({C:5400+300*out.length,rows:[]});
  return out;
}
function boy3Smp(b){return b.samples[b.ix];}
/* The standing gauge reading for a charge at a volume with the
   tap closed, on the 1 kPa grid with its seeded scatter. */
function boy3Pressure(b,ix,V){
  const C=b.samples[ix].C;
  return Math.round(C/V
    *(1+((typeof orbScatter==="function")?orbScatter("boy10p:"+C+":"+V,0.006):0)));
}
function boy3NextV(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.V);
  for(const V of [120,100,80,60,40,110,90,70,50])
    if(counted.indexOf(V)<0)return V;
  return 120;
}
function boy3State(b,sm){
  return {tapOpen:!!b.tapOpen,V:b.V,
    P:b.tapOpen?LAB_BOY3.PATM:boy3Pressure(b,b.ix,b.V),
    nextV:boy3NextV(sm)};
}
/* The extraction, pure: counted rows at distinct volumes, fit
   of the pressure against 1000/V through the origin (the
   shipped fit), k = slope x 1000, n = k / (R T). Opens with
   six counted volumes including one at 60 mL or below and one
   at 100 mL or above. */
function boy3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={V:r.V,P:r.P,inv:r.inv,PV:r.PV,counted:r.counted,
      cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.V]=map[r.V]||[]).push(r);});
  const pts=Object.keys(map).map(Number).sort((x,y)=>x-y).map(V=>{
    const rs=map[V];
    const P=rs.reduce((s,r)=>s+r.P,0)/rs.length;
    return {V:V,P:P,inv:1000/V,PV:P*V};
  });
  const gates={counted:counted.length,distinct:pts.length,need:LAB_BOY3.NEED,
    hasLow:pts.some(p=>p.V<=LAB_BOY3.LOWV),
    hasHigh:pts.some(p=>p.V>=LAB_BOY3.HIGHV),
    repeat:excluded.some(r=>r.cause==="repeat")};
  if(pts.length<LAB_BOY3.NEED||!gates.hasLow||!gates.hasHigh)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  const n=pts.length;
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=p.inv*p.inv;sxy+=p.inv*p.P;});
  const slope=sxy/sxx;                 /* kPa per (1/L) */
  const k=slope*1000;                  /* kPa mL */
  const nMol=k/(LAB_BOY3.R*LAB_BOY3.TEMP*1000); /* mol: k kPa mL = mJ */
  const err=Math.abs(k-sm.C)/sm.C*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    n:n,sumXX:sxx,sumXY:sxy,slope:slope,k:k,nMol:nMol,err:err};
}
function boy3StateOf(b,sm){return boy3State(b,sm);}
/* ---------- Exp 10 flagship scene: glass syringe with piston
   handle on a stand, tap wheel, pressure gauge. 720 x 500,
   ORB_HEAT_KIT. */
const BOY3G={syr:{x:120,y:232,w:420,h:56,vMin:LAB_BOY3.VMIN,vMax:LAB_BOY3.VMAX},
  tap:{cx:592,cy:330,r:24},pads:{y:386,h:42,minus:{x:470,w:44},plus:{x:522,w:44}}};
function boy3SceneInner(b){
  const HK=ORB_HEAT_KIT,P="boy3";
  const sm=boy3Smp(b),st=boy3State(b,sm);
  const pistonX=BOY3G.syr.x+BOY3G.syr.w*(b.V-LAB_BOY3.VMIN)/(LAB_BOY3.VMAX-LAB_BOY3.VMIN);
  return `
   ${HK.defs(P)}
   ${HK.room({p:P,benchY:448})}
   <rect x="150" y="288" width="16" height="160" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   <rect x="430" y="288" width="16" height="160" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   <path d="M 540 260 L 592 260 L 592 306" stroke="url(#${P}-steel)" stroke-width="11" fill="none"/>
   <path d="M 592 354 L 592 380 L 606 380" stroke="url(#${P}-steel)" stroke-width="11" fill="none"/>
   ${HK.syringeH({p:P,x:BOY3G.syr.x,y:BOY3G.syr.y,w:BOY3G.syr.w,h:BOY3G.syr.h,
     vMin:BOY3G.syr.vMin,vMax:BOY3G.syr.vMax,V:b.V,unit:"mL"})}
   <text x="${Math.min(pistonX,505).toFixed(1)}" y="188" text-anchor="middle" font-size="10.5" fill="#d7dee6">${T("مقبض المكبس · اسحبه","Piston handle · drag it")}</text>
   ${HK.valveWheel({p:P,cx:BOY3G.tap.cx,cy:BOY3G.tap.cy,r:BOY3G.tap.r,
     angle:b.tapOpen?80:0,on:b.tapOpen})}
   <text x="592" y="290" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T(b.tapOpen?"المحبس مفتوح على الهواء":"المحبس مغلق","Tap "+(b.tapOpen?"open to air":"closed"))}</text>
   <rect x="690" y="330" width="14" height="118" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   ${HK.pressureGauge({p:P,cx:620,cy:170,R:80,value:st.P,fs:150,label:"kPa"})}
   <text x="620" y="70" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("مقياس الضغط · 1 kPa","Pressure gauge · 1 kPa")}</text>
   ${HK.pad({x:BOY3G.pads.minus.x,y:BOY3G.pads.y,w:BOY3G.pads.minus.w,h:BOY3G.pads.h,label:"−",fs:20})}
   ${HK.pad({x:BOY3G.pads.plus.x,y:BOY3G.pads.y,w:BOY3G.pads.plus.w,h:BOY3G.pads.h,label:"+",fs:20})}
   <text x="518" y="452" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("وسادتا خطوة الحجم · 5 mL","Volume step pads · 5 mL")}</text>`;
}
/* ---------- Exp 10 bench builder ---------- */
function buildBoy3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=boy3GenCharges();
    b.ix=0;b.V=120;b.tapOpen=false;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="boy3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="boy3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل قانون بويل: اسحب مقبض المكبس على طول الحقنة إلى علامات الحجم، والمس عجلة المحبس لفتحه على الهواء أو إغلاقه على الشحنة، وبدّل شحنات الهواء من قائمة العينات في الدوك، والأسهم تحرك المكبس خطوة 5 ملليمترات","The Boyle's law workspace: drag the piston handle along the syringe to the volume marks, tap the tap wheel to open it to the air or close it on the charge, switch air charges from the dock sample popover, and the arrow keys move the piston by 5 millilitre steps")}"><svg id="boy3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة قانون بويل واقعية: حقنة إزازية بمقبض مكبس وعجلة محبس ومقياس ضغط دائري","A realistic Boyle's law bench: a glass syringe with a piston handle, a tap wheel, and a round pressure gauge")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="boy3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="boy3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا الحجم","Record this volume")}</button>
   </div>
   <div class="fs10-ctl" id="boy3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="boy3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="boy3Hint"></p>
   <div id="boy3TblPanel" style="display:none"></div>
   <div id="boy3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#boy3Hint"),svg=q("#boy3Svg");
  const smp=()=>boy3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=boy3SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),ex=boy3Extract(sm.rows,sm),st=boy3State(b,sm);
    const done=b.samples.filter(s2=>boy3Extract(s2.rows,s2).ok).length;
    const tb=q("#boy3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#boy3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل حجم "+b.V+" mL","Record the "+b.V+" mL volume");
    const ro=q("#boy3Readout");
    if(ro)ro.textContent="V = "+b.V+" mL · "+T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#boy3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id10=T("شحنة الهواء ","Air charge ")+(b.ix+1)+T(" من ثلاث · حرارة الغاز المعلنة 298 K"," of three · stated gas temperature 298 K");
        const rec10=T("اتسجل: ","Recorded: ")+sm.rows.length+T(" قياسات · أحجام محسوبة "," rows · counted volumes ")
          +ex.gates.distinct+T(" من "," of ")+LAB_BOY3.NEED
          +(ex.gates.hasLow?T(" · حجم صغير محسوب"," · a small volume is counted"):T(" · لا حجم صغير بعد"," · no small volume yet"))
          +(ex.gates.hasHigh?T(" · حجم كبير محسوب"," · a large volume is counted"):T(" · لا حجم كبير بعد"," · no large volume yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · شحنات مكتملة "," · completed charges ")+done+"/3.";
        let step10,nxt10;
        if(st.tapOpen){
          step10=T("الخطوة: ","Step: ")+id10+T(": المحبس مفتوح على الهواء فمقياس الضغط يقرأ الضغط الجوي "+LAB_BOY3.PATM+" kPa مهما كان موضع المكبس.",": the tap is open to the air, so the pressure gauge reads atmospheric pressure "+LAB_BOY3.PATM+" kPa whatever the piston position.");
          nxt10=T("أغلق المحبس من مفاتيح المنصة في القائمة الجانبية أو بلمس عجلة المحبس، ثم اسحب المكبس إلى حجم وسجّل.","Close the tap at the bench switches in the side menu or by tapping the tap wheel, then drag the piston to a volume and record.");
        }else if(ex.ok){
          step10=T("الخطوة: ","Step: ")+id10+T(": ستة أحجام محسوبة بمدى واسع والاستخراج مفتوح.",": six counted volumes over a wide span, and the extraction is open.");
          nxt10=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس حجمًا آخر لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another volume to strengthen the slope.");
        }else{
          step10=T("الخطوة: ","Step: ")+id10+T(": المحبس مغلق والمكبس عند "+b.V+" mL: اقرأ مقياس الضغط واكتب قراءته عند التسجيل، والحجم التالي المقترح "+st.nextV+" mL.",": the tap is closed and the piston stands at "+b.V+" mL: read the pressure gauge and type its reading on Record; the next volume suggested is "+st.nextV+" mL.");
          nxt10=T("اسحب مقبض المكبس بيدك إلى "+st.nextV+" mL أو اختره من القائمة الجانبية، واقرأ الضغط على المقياس وسجّل.","Drag the piston handle by hand to "+st.nextV+" mL or choose it in the side menu, read the pressure on the gauge, and record.");
        }
        stx.textContent=step10+"\n"+rec10+"\n"+T("اللي جاي: ","Next: ")+nxt10;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintBoy3Data(session);};
  session._boy3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;paintAll();
    hint.textContent=T("أوصلت شحنة الهواء "+(ix+1)+": قياساتها محفوظة كما تركتها، وبيانات الشحنات الأخرى محفوظة ولا تتداخل أبدًا.",
      "You connected air charge "+(ix+1)+": its rows are preserved exactly as you left them, and the data of the other charges are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const setV=v=>{
    b.V=Math.max(LAB_BOY3.VMIN,Math.min(LAB_BOY3.VMAX,
      Math.round(v/LAB_BOY3.VSTEP)*LAB_BOY3.VSTEP));
    paintAll();
  };
  const toggleTap=()=>{
    b.tapOpen=!b.tapOpen;paintAll();
    hint.textContent=b.tapOpen
      ?T("فتحت المحبس على الهواء: يقرأ مقياس الضغط الآن الضغط الجوي "+LAB_BOY3.PATM+" kPa مهما كان موضع المكبس، ولا تسجيل حتى تغلقه على الشحنة.","You opened the tap to the air: the pressure gauge now reads atmospheric pressure "+LAB_BOY3.PATM+" kPa whatever the piston position, and there is no recording until you close it on the charge.")
      :T("أغلقت المحبس على الشحنة: يقرأ مقياس الضغط ضغط الهواء المحبوس نفسه، فاسحب المكبس واقرأ الضغط عند كل حجم وسجّل.","You closed the tap on the charge: the pressure gauge reads the trapped air's own pressure, so drag the piston, read the pressure at each volume, and record.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),ex=boy3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[{label:T("المحبس","Tap"),sub:b.tapOpen?T("مفتوح على الهواء","Open to air"):T("مغلق على الشحنة","Closed on charge"),on:b.tapOpen}],
       pick:()=>{if(!session.finished)toggleTap();}},
      {title:T("محطات الحجم","Volume stations"),
       options:[120,100,80,60,40].map(v=>({label:"V = "+v+" mL",
         sub:v===b.V?T("المكبس هنا الآن","Piston here now"):(ex.pts.some(p=>p.V===v)?T("محسوب في جدولك","Counted in your table"):T("لم يُقَس بعد","Not measured yet")),
         on:v===b.V})),
       pick:i=>{if(!session.finished)setV([120,100,80,60,40][i]);}},
      {title:T("الشحنة قيد القياس","Charge in use"),
       lines:[T("شحنة الهواء ","Air charge ")+(b.ix+1)+" / 3 · T = 298 K",
         T("أحجام محسوبة ","Counted volumes ")+ex.gates.distinct+"/"+LAB_BOY3.NEED]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#boy3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#boy3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),PD=BOY3G.pads;
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){setV(b.V-LAB_BOY3.VSTEP);return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){setV(b.V+LAB_BOY3.VSTEP);return;}
    if(Math.hypot(p.x-BOY3G.tap.cx,p.y-BOY3G.tap.cy)<44){toggleTap();e.preventDefault();return;}
    if(p.x>=BOY3G.syr.x-20&&p.x<=BOY3G.syr.x+BOY3G.syr.w+76
      &&p.y>=BOY3G.syr.y-34&&p.y<=BOY3G.syr.y+BOY3G.syr.h+34){
      drag={id:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      setV(LAB_BOY3.VMIN+(p.x-BOY3G.syr.x)/BOY3G.syr.w*(LAB_BOY3.VMAX-LAB_BOY3.VMIN));
      e.preventDefault();return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e);
    setV(LAB_BOY3.VMIN+(p.x-BOY3G.syr.x)/BOY3G.syr.w*(LAB_BOY3.VMAX-LAB_BOY3.VMIN));
  });
  const endDrag=e=>{if(drag&&e.pointerId===drag.id){drag=null;paintAll();}};
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#boy3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setV(b.V+LAB_BOY3.VSTEP);}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setV(b.V-LAB_BOY3.VSTEP);}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleTap();}
  });
  q("#boy3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp();
    if(b.tapOpen){
      hint.textContent=T("التسجيل مرفوض الآن: المحبس مفتوح على الهواء فمقياس الضغط يقرأ الضغط الجوي "+LAB_BOY3.PATM+" kPa مهما كان موضع المكبس، وهي ليست ضغط شحنتك. أغلق المحبس من مفاتيح المنصة في القائمة الجانبية أو بلمس عجلة المحبس، ثم اقرأ الضغط وسجّل.",
        "Recording is refused now: the tap is open to the air, so the pressure gauge reads atmospheric pressure "+LAB_BOY3.PATM+" kPa whatever the piston position, and that is not your charge's pressure. Close the tap at the bench switches in the side menu or by tapping the tap wheel, then read the pressure and record.");
      return;
    }
    if(sm.rows.length>=LAB_BOY3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذه الشحنة: أكمل من الرسم والاستخراج أو احذف قياسًا من جدولها.","You reached the maximum number of rows for this charge: continue from the graph and extraction, or delete a row from its table.");return;}
    const Ptrue=boy3Pressure(b,b.ix,b.V);
    typeRec([{title:"Pressure P",unit:"kPa",min:0,max:150,_true:Ptrue,
      hint:T("اقرأ إبرة مقياس الضغط على تدريجه لأقرب 1 kPa واكتب الضغط بنفسك؛ يتسجل كما كتبته.","Read the pressure gauge needle on its scale to the nearest 1 kPa and type the pressure yourself; recorded as typed.")}],
    function(vals){
    const P=vals[0];
    const cause=sm.rows.some(r=>r.counted&&r.V===b.V)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({V:b.V,P:P,inv:+(1000/b.V).toFixed(3),PV:P*b.V,
      counted:!cause,cause:cause});
    if(cause)hint.textContent=T("سجّلت القياس "+rowN+" لهذه الشحنة، لكنه مستبعد من الاستخراج: حجم "+b.V+" mL محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: أحجام مختلفة من الصغير إلى الكبير، والحجم التالي المقترح "+boy3NextV(sm)+" mL، اسحب المكبس إليه وسجّل.",
      "You recorded row "+rowN+" for this charge, but it is excluded from the extraction: the "+b.V+" mL volume is already counted in your table, and repeating it adds no new point to the line. What is required: different volumes from small to large, the next suggested being "+boy3NextV(sm)+" mL; drag the piston there and record.");
    else hint.textContent=T("سجّلت القياس "+rowN+" لهذه الشحنة: الحجم "+b.V+" mL وضغطك المقروء "+P+" kPa وحاصل ضربهما "+(P*b.V)+" kPa·mL، وهو محسوب في الاستخراج. الحجم التالي المقترح "+boy3NextV(sm)+" mL.",
      "You recorded row "+rowN+" for this charge: the volume is "+b.V+" mL, your read pressure "+P+" kPa, and their product "+(P*b.V)+" kPa·mL, and it counts in the extraction. The next volume suggested is "+boy3NextV(sm)+" mL.");
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 10 readings table, graph and extraction ---------- */
function paintBoy3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#boy3TblPanel"),pD=stage.querySelector("#boy3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=boy3Smp(b);
  const ex=boy3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="repeat"
    ?T("مستبعد: حجم محسوب من قبل","Excluded: a volume already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T("شحنة الهواء "+AR(b.ix+1),"air charge "+(b.ix+1))}</b>${T(" · حرارة الغاز المعلنة "," · stated gas temperature ")}<b dir="ltr">T = 298 K</b>${T(" · أصغر تدريج في مقياس الضغط "," · pressure gauge least count ")}<b dir="ltr">1 kPa</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("الحجم V (mL)","Volume V (mL)")}</th><th>${T("الضغط P (kPa)","Pressure P (kPa)")}</th><th>${T("مقلوب الحجم 1000/V (1/L)","1000/V (1/L)")}</th><th>${T("حاصل الضرب P·V (kPa·mL)","Product P·V (kPa·mL)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.V}</td><td dir="ltr">${r.P}</td><td dir="ltr">${boy3Fmt2(r.inv)}</td><td dir="ltr">${r.PV}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delboy3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="boy3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذه الشحنة والبدء من جديد","Clear all rows of this charge and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delboy3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delboy3,1);if(session._boy3Paint)session._boy3Paint();});
  const clr=pT.querySelector("#boy3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];if(session._boy3Paint)session._boy3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("شحنة الهواء "+AR(b.ix+1),"air charge "+(b.ix+1))}${T(" : الضغط P ضد مقلوب الحجم 1000/V، وثابت بويل من ميل الخط"," : the pressure against 1000/V, and Boyle's constant from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.inv,y:p.P})),{prefix:"boy3G",
    aria:T("رسم الضغط ضد مقلوب الحجم من قياساتك","Graph of the pressure against 1000/V from your rows"),
    xTitle:T("مقلوب الحجم 1000/V (1/L)","1000/V (1/L)"),
    yTitle:T("الضغط P (kPa)","Pressure P (kPa)"),
    xMin:0,yMin:0,xMax:26,yMax:160,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ستة أحجام محسوبة بينها حجم 60 mL أو أقل وحجم 100 mL أو أكثر: أحجامك المحسوبة الآن ","The extraction opens after six counted volumes with one of 60 mL or below and one of 100 mL or above among them: your counted volumes now are ")}${AR(g.distinct)}${g.hasLow?T(" وبينها حجم صغير"," with a small volume among them"):T(" ولا حجم صغير بينها بعد"," and no small volume among them yet")}${g.hasHigh?T(" وبينها حجم كبير"," and a large volume among them"):T(" ولا حجم كبير بينها بعد"," and no large volume among them yet")}${T(". أكمل القياس عند أحجام ناقصة موزعة على الأسطوانة كلها حتى يثبت ميل الخط.",". Complete the measurement at the missing volumes, spread over the whole barrel, so the slope of the line is pinned down.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد لتكرار حجمه، فالحجم الواحد يعطي نقطة واحدة على الخط وتكراره لا يوسّع المدى. المطلوب: أحجام مختلفة من الصغير إلى الكبير.","The honesty gate: your table holds a row excluded for repeating its volume, for one volume gives one point on the line and repeating it does not widen the span. What is required: different volumes from small to large.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": حجم "," : volume ")}${p.V} mL${T(" وضغطك المقروء "," and your read pressure ")}${boy3Fmt1(p.P)} kPa${T(" وحاصل ضربهما "," and their product ")}${Math.round(p.PV)} kPa·mL</span><b dir="ltr">(1000/V)·P = ${boy3Fmt2(p.inv*p.P)}, (1000/V)² = ${boy3Fmt2(p.inv*p.inv)}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">n = ${ex.n}, Σ(1000/V)² = ${boy3Fmt2(ex.sumXX)} 1/L², Σ(1000/V · P) = ${boy3Fmt2(ex.sumXY)} kPa/L</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة من نقطة الأصل، وهو ثابت بويل بالألف","The slope of the best fit line through the origin, which is Boyle's constant in thousands")}</span><b dir="ltr">slope = Σ(1000/V · P) / Σ(1000/V)² = ${boy3Fmt4(ex.slope)} kPa·L</b></div>
   <div class="lab-xrow"><span>${T("التعويض: ثابت بويل هو الميل في ألف","Substituting: Boyle's constant is the slope times one thousand")}</span><b dir="ltr">k = slope × 1000 = ${boy3Fmt4(ex.slope)} × 1000 = ${Math.round(ex.k)} kPa·mL</b></div>
   <div class="lab-xrow"><span>${T("التعويض الثاني: كمية الغاز المحبوس من ثابت بويل وحرارته المعلنة","The second substitution: the amount of trapped gas from Boyle's constant and its stated temperature")}</span><b dir="ltr">n = k / (R T) = ${Math.round(ex.k)} mJ / (8.314 × 298) = ${(ex.nMol*1000).toFixed(2)} ×10⁻³ mol</b></div>
   <div class="lab-xrow"><span>${T("ثابت هذه الشحنة الحقيقي ونسبة خطأ مستخرجك عنه","The true constant of this charge and the percentage error of your extraction against it")}</span><b dir="ltr">k true = ${smp.C} kPa·mL (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="boy3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=boy3Extract(s2.rows,s2);
    return T("الشحنة ","Charge ")+(i2+1)+": "+(e2.ok?T("مكتملة، مستخرجها k = ","complete, its extraction k = ")+Math.round(e2.k)+" kPa·mL"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("أحجام محسوبة ","counted volumes ")+e2.gates.distinct+"/"+LAB_BOY3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#boy3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:10,rows:smp.rows.filter(r=>r.counted).map(r=>[r.V,r.P]),
      cols:{V:["الحجم V (mL)","Volume V (mL)"],P:["الضغط P (kPa)","Pressure P (kPa)"]},
      meta:{charge:b.ix+1,runs:ex.n,slope:+ex.slope.toFixed(4),kExt:Math.round(ex.k)},
      graph:{pts:ex.pts.map(p=>[+p.inv.toFixed(3),p.P])},
      result:{sym:"k",value:Math.round(ex.k),unit:"kPa·mL",accepted:smp.C,errPct:ex.err}};}catch(e){}
    const explain=T(
      "تحققت من قانون بويل على شحنة الهواء "+AR(b.ix+1)+" عند حرارة الغاز المعلنة 298 K: أغلقت المحبس على الشحنة وسحبت مقبض المكبس بيدك إلى أحجام مختلفة على تدريج الحقنة وقرأت الضغط على المقياس ذي أصغر تدريج 1 kPa. رسمت الضغط ضد مقلوب الحجم فجاءت نقاطك على خط مستقيم من نقطة الأصل ميله "+boy3Fmt4(ex.slope)+" kPa·L، وعوّضت k = slope × 1000 فخرج ثابت بويل لشحنتك "+Math.round(ex.k)+" kPa·mL ضد الحقيقي "+smp.C+" بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة، ومنه كمية الغاز المحبوس n = k/(RT) = "+(ex.nMol*1000).toFixed(2)+" ×10⁻³ mol. الدرس: عند ثبات الحرارة يتناسب الضغط عكسيًا مع الحجم فيبقى حاصل ضربهما ثابتًا يكشف كمية الغاز نفسها.",
      "You verified Boyle's law on air charge "+(b.ix+1)+" at the stated gas temperature of 298 K: you closed the tap on the charge, dragged the piston handle by hand to different volumes on the syringe scale, and read the pressure on the gauge of least count 1 kPa. You plotted the pressure against 1000/V and your points fell on a straight line through the origin whose slope is "+boy3Fmt4(ex.slope)+" kPa·L, and substituting k = slope x 1000 gave your charge's Boyle constant "+Math.round(ex.k)+" kPa·mL against the true "+smp.C+", an error of "+ex.err.toFixed(2)+" percent, and from it the amount of trapped gas n = k/(RT) = "+(ex.nMol*1000).toFixed(2)+" x10^-3 mol. The lesson: at constant temperature the pressure is inversely proportional to the volume, so their product stays constant and reveals the amount of gas itself.");
    completeExp(session.exp,score,explain);
    if(session._boy3Paint)session._boy3Paint();
  };
}
/* ---------- Exp 10 registration glue ---------- */
LAB_BENCH_BUILDERS[10]=buildBoy3Bench;
window.ORB_LAB_10={meta:{id:10,engine:"1.0"},
  mount:function(session){return buildBoy3Bench(session);},
  paintData:function(session){return paintBoy3Data(session);},
  extract:boy3Extract,scene:boy3SceneInner,smp:boy3Smp,
  state:boy3StateOf,BOY:LAB_BOY3,genCharges:boy3GenCharges,
  pressure:boy3Pressure};
