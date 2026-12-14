/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 14 (the electromagnet,
   Magnetism Specialty Batch 1 conversion to the optics standard).
   A solenoid of stated length L = 0.20 m wound on an
   interchangeable core carries a current the student sets with a
   knob; coil taps choose the turns N (200 to 600) and a Hall
   probe at the pole face reads the field B in millitesla. In the
   stated linear range B = mu0 mu_r,eff (N/L) I, so B plotted
   against the ampere-turns NI is a line through the origin whose
   slope gives the effective relative permeability of the core.
   The student records at least six distinct ampere-turn values
   spanning 300 A-turns with one at 420 or more; rows beyond the
   stated saturation limit of 520 ampere-turns are excluded by
   name because the core no longer answers linearly. Three cores
   (iron, steel, ferrite) are the samples, each with its own
   hidden effective permeability and its own rows; completing one
   core is enough. Aim audit (2026-12-11): the shipped bench
   counted lifted clips against N I with a hidden constant, a
   demonstration more than a measurement; the redesign authorised
   for this batch measures the field itself with a Hall probe and
   extracts a material property from the slope, with saturation
   as a named honesty gate. Constants honest: mu0 = 4 pi x 10^-7,
   effective permeabilities are stated as effective (open core,
   leakage included), not bulk material values. Per-session
   seeded scatter at instrument granularity: the ammeter reading
   carries orbScatter amp 0.004 A on its 0.01 A grid and the Hall
   reading orbScatter amp 0.003 relative on its 0.1 mT grid, so no
   two students record identical stamped readings while the
   extraction stays inside tolerance (200-seed audit).
   Registration: LAB_BENCH_BUILDERS[14] = buildEm3Bench and
   window.ORB_LAB_14. Descriptor, theory and quiz stay in
   index.html; the fs14 shell reads this module at run time.
   Apparatus drawn with ORB_MAG_KIT; samples in the dock popover
   only, power, turns taps and current stations in the glass side
   menu, rocker, knob, pads and tap posts in the scene as the
   same hand controls. No in-scene panels or permanent text:
   values live on the instruments, the dock, the menu and the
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
/* ---------- Exp 14 constants and the electromagnet physics ---------- */
const LAB_EM3={
  MU0:4*Math.PI*1e-7,L:0.20,
  TAPS:[200,300,400,500,600],
  CURS:[0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.0,1.1,1.2],
  NEED:6,SPAN:300,HIGH:420,SAT:520,MAXROWS:24,
  SAMPLES:[
    {key:"iron",mu:65,nameAr:"قلب حديدي",nameEn:"Iron core"},
    {key:"steel",mu:45,nameAr:"قلب صلب",nameEn:"Steel core"},
    {key:"ferrite",mu:30,nameAr:"قلب فيرايت",nameEn:"Ferrite core"}
  ]
};
function em3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function em3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function em3GenSamples(){
  return LAB_EM3.SAMPLES.map((def,i)=>({key:def.key,ix0:i,mu:def.mu,rows:[]}));
}
function em3Smp(b){return b.samples[b.ix];}
function em3NI(b){return LAB_EM3.TAPS[b.tap]*LAB_EM3.CURS[b.cur];}
/* Standing instrument readings: ammeter on its 0.01 A grid and
   Hall field on its 0.1 mT grid, each with the seeded scatter of
   this core, tap and current station. Beyond the saturation
   limit the field bends over (tanh roll-off), which is exactly
   why those rows are excluded from the linear extraction. */
function em3Idisp(b,sm){
  if(!b.power)return 0;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("em14i:"+sm.key+":"+b.cur,0.004):0;
  return Math.round((LAB_EM3.CURS[b.cur]+sc)*100)/100;
}
function em3Btrue(NI,sm){
  const lin=LAB_EM3.MU0*sm.mu*NI/LAB_EM3.L*1000; /* mT */
  const satB=LAB_EM3.MU0*sm.mu*LAB_EM3.SAT/LAB_EM3.L*1000;
  return NI<=LAB_EM3.SAT?lin:satB+ (lin-satB)*0.25;
}
function em3Bdisp(b,sm){
  if(!b.power)return 0;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("em14b:"+sm.key+":"+b.tap+":"+b.cur,0.003):0;
  return Math.max(0.1,Math.round(em3Btrue(em3NI(b),sm)*(1+sc)*10)/10);
}
function em3NextCombo(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.NI);
  const combos=[[0,2],[1,4],[2,5],[3,6],[4,5],[2,9],[0,9],[3,8],[4,3],[1,8]];
  for(const c of combos){
    const ni=LAB_EM3.TAPS[c[0]]*LAB_EM3.CURS[c[1]];
    if(ni<=LAB_EM3.SAT&&counted.indexOf(ni)<0)return c;
  }
  return [4,5];
}
function em3State(b,sm){
  const nc=em3NextCombo(sm);
  return {power:!!b.power,tap:b.tap,cur:b.cur,
    N:LAB_EM3.TAPS[b.tap],I:em3Idisp(b,sm),NI:em3NI(b),
    B:em3Bdisp(b,sm),nextTap:nc[0],nextCur:nc[1],
    nextNI:LAB_EM3.TAPS[nc[0]]*LAB_EM3.CURS[nc[1]]};
}
/* The extraction, pure: counted rows, fit of B (mT) against NI
   through the origin, mu_r,eff = slope(mT) x L / (mu0 x 1000).
   Opens with six distinct counted ampere-turn values spanning
   300 with one at 420 or more. */
function em3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={N:r.N,I:r.I,NI:r.NI,B:r.B,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const pts=counted.slice().sort((a,b2)=>a.NI-b2.NI);
  const distinct=new Set(pts.map(p=>p.NI)).size;
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.NI))
    -Math.min.apply(null,pts.map(p=>p.NI)):0;
  const gates={counted:counted.length,distinct:distinct,need:LAB_EM3.NEED,
    span:span,hasHigh:pts.some(p=>p.NI>=LAB_EM3.HIGH),
    repeat:excluded.some(r=>r.cause==="repeat"),
    sat:excluded.some(r=>r.cause==="saturation")};
  if(distinct<LAB_EM3.NEED||span<LAB_EM3.SPAN||!gates.hasHigh)
    return {ok:false,pts:pts,excluded:excluded,gates:gates};
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=p.NI*p.NI;sxy+=p.NI*p.B;});
  const slope=sxy/sxx; /* mT per ampere-turn */
  const mu=slope*LAB_EM3.L/(LAB_EM3.MU0*1000);
  const err=Math.abs(mu-sm.mu)/sm.mu*100;
  return {ok:true,pts:pts,excluded:excluded,gates:gates,n:pts.length,
    sumXX:sxx,sumXY:sxy,slope:slope,mu:mu,err:err};
}
function em3StateOf(b,sm){return em3State(b,sm);}
/* ---------- Exp 14 scene geometry (720 x 500) ---------- */
const EM3G={sol:{x:196,y:196,w:216,h:104},psu:{x:20,y:262,w:178,h:140},
  hall:{x:476,y:196},hallMeter:{x:528,y:96,w:172,h:96},
  ammeter:{cx:614,cy:288,r:56},knob:{cx:330,cy:352,r:30},
  pads:{y:426,h:40,minus:{x:252,w:46},plus:{x:362,w:46}},
  taps:{x:452,y:446,spacing:56}};
function em3KnobAngle(c){return -135+270*c/(LAB_EM3.CURS.length-1);}
function em3SceneInner(b){
  const MK=window.ORB_MAG_KIT,sm=em3Smp(b),sd=LAB_EM3.SAMPLES[sm.ix0];
  const st=em3State(b,sm);
  return MK.defs("em3")+MK.room({p:"em3"})
   +MK.cable({pts:[[EM3G.psu.x+34,EM3G.psu.y+EM3G.psu.h-36],[EM3G.knob.cx-60,EM3G.knob.cy+52],[EM3G.knob.cx-34,EM3G.knob.cy+18]]})
   +MK.cable({pts:[[EM3G.knob.cx+34,EM3G.knob.cy+18],[EM3G.sol.x+30,EM3G.sol.y+EM3G.sol.h/2+24],[EM3G.sol.x+30,EM3G.sol.y+EM3G.sol.h/2+8]]})
   +MK.cable({pts:[[EM3G.sol.x+EM3G.sol.w-40,EM3G.sol.y+EM3G.sol.h/2+8],[EM3G.sol.x+EM3G.sol.w-40,EM3G.ammeter.cy+40],[EM3G.ammeter.cx-EM3G.ammeter.r-8,EM3G.ammeter.cy+40]]})
   +MK.cable({pts:[[EM3G.ammeter.cx,EM3G.ammeter.cy+EM3G.ammeter.r+8],[EM3G.ammeter.cx,470],[EM3G.psu.x+74,470],[EM3G.psu.x+74,EM3G.psu.y+EM3G.psu.h-36]]})
   +MK.cable({pts:[[EM3G.hall.x+83,EM3G.hall.y-72],[EM3G.hallMeter.x+40,EM3G.hallMeter.y+EM3G.hallMeter.h]]})
   +MK.solenoid({p:"em3",x:EM3G.sol.x,y:EM3G.sol.y,w:EM3G.sol.w,h:EM3G.sol.h,
      turnsVis:6+b.tap*3,on:b.power,
      label:"N = "+st.N+" · L = 0.20 m",labelW:150,
      coreLabel:T(sd.nameAr,sd.nameEn),coreLabelW:104})
   +MK.hallProbe({p:"em3",x:EM3G.hall.x,y:EM3G.hall.y,label:"HALL"})
   +MK.digitalMeter({p:"em3",x:EM3G.hallMeter.x,y:EM3G.hallMeter.y,
      w:EM3G.hallMeter.w,h:EM3G.hallMeter.h,valueText:em3Fmt1(st.B),
      label:T("مجس هول: المجال","HALL PROBE: FIELD"),unit:"mT"})
   +MK.psu({p:"em3",x:EM3G.psu.x,y:EM3G.psu.y,w:EM3G.psu.w,h:EM3G.psu.h,
      on:b.power,label:T("مصدر التيار","DC SUPPLY")})
   +MK.knob({p:"em3",cx:EM3G.knob.cx,cy:EM3G.knob.cy,r:EM3G.knob.r,
      angle:em3KnobAngle(b.cur),label:T("مقبض التيار","CURRENT KNOB"),labelW:116})
   +MK.dialMeter({p:"em3",cx:EM3G.ammeter.cx,cy:EM3G.ammeter.cy,r:EM3G.ammeter.r,
      value:st.I,min:0,max:1.5,major:5,fmt:v=>v.toFixed(1),
      label:T("الأميتر","AMMETER"),unit:"A"})
   +MK.pads({p:"em3",minus:{x:EM3G.pads.minus.x,y:EM3G.pads.y,w:EM3G.pads.minus.w,h:EM3G.pads.h},
      plus:{x:EM3G.pads.plus.x,y:EM3G.pads.y,w:EM3G.pads.plus.w,h:EM3G.pads.h}})
   +MK.tapRow({p:"em3",x:EM3G.taps.x,y:EM3G.taps.y,spacing:EM3G.taps.spacing,
      options:LAB_EM3.TAPS.map(String),sel:b.tap,
      label:T("مسامير اللفات N","TURNS TAPS N"),labelW:150});
}
function buildEm3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=em3GenSamples();
    b.ix=0;b.power=true;b.tap=2;b.cur=4;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="em3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="em3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل المغناطيس الكهربائي: أدر مقبض التيار بسحبه دائريًا أو وسادتي الخطوة، والمس مسامير اللفات ومفتاح طاقة المصدر، وبدّل القلوب من قائمة العينات في الدوك، والأسهم تضبط التيار","The electromagnet workspace: turn the current knob by dragging it round or with its step pads, tap the turns posts and the supply rocker, switch cores from the dock sample popover, and the arrow keys set the current")}"><svg id="em3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة واقعية: ملف لولبي على قلب قابل للتبديل ومجس هول عند وجه القطب ومصدر تيار ومقبض تيار وأميتر ومسامير لفات","A realistic bench: a solenoid on an interchangeable core, a Hall probe at the pole face, a DC supply, a current knob, an ammeter and turns taps")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="em3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="em3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs14-ctl" id="em3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="em3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="em3Hint"></p>
   <div id="em3TblPanel" style="display:none"></div>
   <div id="em3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#em3Hint"),svg=q("#em3Svg");
  const smp=()=>em3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=em3SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_EM3.SAMPLES[sm.ix0],ex=em3Extract(sm.rows,sm),st=em3State(b,sm);
    const done=b.samples.filter(s2=>em3Extract(s2.rows,s2).ok).length;
    const tb=q("#em3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#em3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل الصف","Record the row");
    const ro=q("#em3Readout");
    if(ro)ro.textContent="N = "+st.N+" · "+T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#em3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id14=T(sd.nameAr,sd.nameEn)+" ("+(b.ix+1)+"/3)";
        const rec14=T("اتسجل: ","Recorded: ")+sm.rows.length
          +T(" صفوف · قيم NI محسوبة "," rows · counted NI values ")
          +ex.gates.distinct+T(" من "," of ")+LAB_EM3.NEED
          +T(" · مدى NI "," · NI span ")+Math.round(ex.gates.span)+" / "+LAB_EM3.SPAN
          +(ex.gates.hasHigh?T(" · صف عالٍ محسوب"," · a high row is counted"):T(" · لا صف عالٍ بعد"," · no high row yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · قلوب مكتملة "," · completed cores ")+done+"/3.";
        let step14,nxt14;
        if(!b.power){
          step14=T("الخطوة: ","Step: ")+id14+T(": المصدر مطفأ فلا تيار في الملف والمجال صفر عند وجه القطب، والتسجيل مرفوض الآن.",": the supply is off, so there is no current in the coil and the field at the pole face is zero, and recording is refused now.");
          nxt14=T("شغّل المصدر من مفاتيح المنصة في القائمة الجانبية أو مفتاحه في المشهد، ثم اقرأ وسجّل.","Switch the supply on at the bench switches in the side menu or its rocker in the scene, then read and record.");
        }else if(st.NI>LAB_EM3.SAT){
          step14=T("الخطوة: ","Step: ")+id14+T(": NI فوق حد التشبع المعلن "+LAB_EM3.SAT+"، فالقلب لم يعد يجيب خطيًا والمجال على مجس هول أقل مما يعد به الخط.",": NI is beyond the stated saturation limit "+LAB_EM3.SAT+", so the core no longer answers linearly and the field on the Hall probe falls short of the line's promise.");
          nxt14=T("اخفض التيار أو اللفات حتى NI عند "+LAB_EM3.SAT+" أو أقل، فصفوف التشبع مستبعدة من الاستخراج وسببها مسمّى.","Lower the current or the turns until NI is "+LAB_EM3.SAT+" or less, for saturation rows are excluded from the extraction with their cause named.");
        }else if(ex.ok){
          step14=T("الخطوة: ","Step: ")+id14+T(": ست قيم NI محسوبة بمدى واسع والاستخراج مفتوح.",": six counted NI values over a wide span, and the extraction is open.");
          nxt14=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس قيمة أخرى لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another value to strengthen the slope.");
        }else{
          step14=T("الخطوة: ","Step: ")+id14+T(": اللفات "+st.N+" والتيار على الأميتر والمجال عند القطب على مجس هول.",": the turns are "+st.N+" and the current on the ammeter, and the field at the pole on the Hall probe.");
          nxt14=T("اقرأ الأميتر ومجس هول وسجّل الصف، ثم انتقل إلى التركيبة التالية المقترحة N = "+LAB_EM3.TAPS[st.nextTap]+" وI = "+em3Fmt2(LAB_EM3.CURS[st.nextCur])+" A.","Read the ammeter and the Hall probe and record the row, then move to the next suggested combination N = "+LAB_EM3.TAPS[st.nextTap]+" and I = "+em3Fmt2(LAB_EM3.CURS[st.nextCur])+" A.");
        }
        stx.textContent=step14+"\n"+rec14+"\n"+T("اللي جاي: ","Next: ")+nxt14;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintEm3Data(session);};
  session._em3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sd=LAB_EM3.SAMPLES[smp().ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+" داخل الملف: صفوفه محفوظة كما تركتها، وبيانات القلوب الأخرى محفوظة ولا تتداخل أبدًا.",
      "You fitted the "+sd.nameEn.toLowerCase()+" inside the coil: its rows are preserved exactly as you left them, and the data of the other cores are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const announce=()=>{
    const st=em3State(b,smp());
    hint.textContent=b.power
      ?T("اللفات "+st.N+" والتيار على الأميتر والمجال على مجس هول عند وجه القطب"+(st.NI>LAB_EM3.SAT?"، فوق حد التشبع المعلن فأي صف الآن مستبعد وسببه مسمّى.":". اقرأ الأميتر ومجس هول وسجّل الصف."),
        "The turns are "+st.N+" and the current stands on the ammeter, with the field on the Hall probe at the pole face"+(st.NI>LAB_EM3.SAT?", beyond the stated saturation limit, so any row now is excluded with its cause named.":". Read the ammeter and the Hall probe and record the row."))
      :T("المصدر مطفأ فلا مجال عند القطب بعد. شغّل المصدر لتقرأ التيار والمجال.","The supply is off, so there is no field at the pole yet. Switch the supply on to read the current and the field.");
  };
  const setCur=c=>{
    const nc=Math.max(0,Math.min(LAB_EM3.CURS.length-1,Math.round(c)));
    if(nc===b.cur){paintAll();return;}
    b.cur=nc;paintAll();announce();
  };
  const setTap=t=>{
    const nt=Math.max(0,Math.min(LAB_EM3.TAPS.length-1,Math.round(t)));
    if(nt===b.tap){paintAll();return;}
    b.tap=nt;paintAll();announce();
  };
  const togglePower=()=>{
    b.power=!b.power;paintAll();
    const st=em3State(b,smp());
    hint.textContent=b.power
      ?T("يعمل المصدر: تيار على الأميتر في "+st.N+" لفة فالمجال على مجس هول عند وجه القطب. اقرأ الأميتر ومجس هول وسجّل.","The supply is on: the current on the ammeter in "+st.N+" turns gives a field on the Hall probe at the pole face. Read the ammeter and the Hall probe and record.")
      :T("أطفأت المصدر: انقطع التيار فانهار المجال إلى الصفر، ولا تسجيل والمصدر مطفأ.","You switched the supply off: the current stopped and the field collapsed to zero, and there is no recording with the supply off.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_EM3.SAMPLES[sm.ix0],ex=em3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[{label:T("طاقة المصدر","Supply power"),sub:b.power?T("يعمل","ON"):T("مطفأ","OFF"),on:b.power}],
       pick:i=>{if(!session.finished)togglePower();}},
      {title:T("لفات الملف N","Coil turns N"),
       options:LAB_EM3.TAPS.map((t,i)=>({label:"N = "+t,
         sub:i===b.tap?T("اللفات الآن","Turns now"):T("مسمر لفات","Turns tap"),on:i===b.tap})),
       pick:i=>{if(!session.finished)setTap(i);}},
      {title:T("تيار الملف","Coil current"),
       options:LAB_EM3.CURS.map((c,i)=>({label:em3Fmt2(c)+" A",
         sub:i===b.cur?T("التيار الآن","Current now"):"NI = "+Math.round(LAB_EM3.TAPS[b.tap]*c),
         on:i===b.cur})),
       pick:i=>{if(!session.finished)setCur(i);}},
      {title:T("القلب قيد القياس","Core in use"),
       lines:[T(sd.nameAr,sd.nameEn)+" · L = 0.20 m",
         T("قيم NI محسوبة ","Counted NI values ")+ex.gates.distinct+"/"+LAB_EM3.NEED,
         T("حد التشبع المعلن NI = ","Stated saturation limit NI = ")+LAB_EM3.SAT]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#em3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#em3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),KB=EM3G.knob,PD=EM3G.pads,TP=EM3G.taps;
    if(Math.hypot(p.x-KB.cx,p.y-KB.cy)<=KB.r+16){
      drag={id:e.pointerId,last:Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI,acc:0,start:b.cur};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    for(let i=0;i<LAB_EM3.TAPS.length;i++){
      if(Math.hypot(p.x-(TP.x+i*TP.spacing),p.y-TP.y)<=30){setTap(i);return;}
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){setCur(b.cur-1);return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){setCur(b.cur+1);return;}
    if(Math.hypot(p.x-(EM3G.psu.x+EM3G.psu.w-38),p.y-(EM3G.psu.y+EM3G.psu.h-36))<40){togglePower();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e),KB=EM3G.knob;
    const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
    let d=a-drag.last;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.last=a;drag.acc+=d;
    const c=Math.max(0,Math.min(LAB_EM3.CURS.length-1,
      Math.round(drag.start+drag.acc*(LAB_EM3.CURS.length-1)/270)));
    if(c!==b.cur){b.cur=c;paintScene();paintState();}
  });
  const endDrag=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    drag=null;paintAll();announce();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#em3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setCur(b.cur+1);}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setCur(b.cur-1);}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();setTap((b.tap+1)%LAB_EM3.TAPS.length);}
  });
  q("#em3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=em3State(b,sm);
    if(!b.power){
      hint.textContent=T("التسجيل مرفوض الآن: المصدر مطفأ فلا تيار في الملف ولا مجال عند القطب، وأي صف الآن بلا مغناطيس كهربائي ويُفسد خطك. شغّل المصدر بمفتاحه أو من القائمة الجانبية ثم اقرأ وسجّل.",
        "Recording is refused now: the supply is off, so there is no current in the coil and no field at the pole, and any row now carries no electromagnet and would spoil your line. Switch the supply on with its rocker or from the side menu, then read and record.");
      return;
    }
    if(sm.rows.length>=LAB_EM3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف هذا القلب: أكمل من الرسم والاستخراج أو احذف صفًا من جدوله.","You reached the maximum number of rows for this core: continue from the graph and extraction, or delete a row from its table.");return;}
    typeRec([
      {title:"Current I",unit:"A",min:0,max:1.5,_true:st.I,
       hint:T("اقرأ الأميتر لأقرب 0.01 A واكتب التيار بنفسك.","Read the ammeter to the nearest 0.01 A and type the current yourself.")},
      {title:"Field B",unit:"mT",min:0,max:300,_true:st.B,
       hint:T("اقرأ مجس هول عند وجه القطب لأقرب 0.1 mT واكتب المجال بنفسك؛ يتسجل كما كتبته.","Read the Hall probe at the pole face to the nearest 0.1 mT and type the field yourself; recorded as typed.")}],
    function(vals){
    const Iv=vals[0],Bv=vals[1],NIv=st.N*Iv;
    const cause=NIv>LAB_EM3.SAT?"saturation"
      :sm.rows.some(r=>r.counted&&r.NI===NIv)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({N:st.N,I:Iv,NI:NIv,B:Bv,counted:!cause,cause:cause});
    if(cause==="saturation")hint.textContent=T("سجّلت الصف "+rowN+" لهذا القلب، لكنه مستبعد من الاستخراج: NI = "+Math.round(NIv)+" فوق حد التشبع المعلن "+LAB_EM3.SAT+" فالقلب مشبع ومجاله "+em3Fmt1(Bv)+" mT دون خط التناسب. المطلوب: قيم NI عند الحد أو أقل، والتركيبة التالية المقترحة N = "+LAB_EM3.TAPS[em3NextCombo(sm)[0]]+" وI = "+em3Fmt2(LAB_EM3.CURS[em3NextCombo(sm)[1]])+" A.",
      "You recorded row "+rowN+" for this core, but it is excluded from the extraction: NI = "+Math.round(NIv)+" is beyond the stated saturation limit "+LAB_EM3.SAT+", so the core is saturated and its field "+em3Fmt1(Bv)+" mT falls below the proportionality line. What is required: NI values at the limit or below, the next suggested combination being N = "+LAB_EM3.TAPS[em3NextCombo(sm)[0]]+" and I = "+em3Fmt2(LAB_EM3.CURS[em3NextCombo(sm)[1]])+" A.");
    else if(cause)hint.textContent=T("سجّلت الصف "+rowN+" لهذا القلب، لكنه مستبعد من الاستخراج: قيمة NI = "+Math.round(NIv)+" محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: قيم NI مختلفة بمدى واسع، والتركيبة التالية المقترحة N = "+LAB_EM3.TAPS[em3NextCombo(sm)[0]]+" وI = "+em3Fmt2(LAB_EM3.CURS[em3NextCombo(sm)[1]])+" A.",
      "You recorded row "+rowN+" for this core, but it is excluded from the extraction: the value NI = "+Math.round(NIv)+" is already counted in your table, and repeating it adds no new point to the line. What is required: different NI values over a wide span, the next suggested combination being N = "+LAB_EM3.TAPS[em3NextCombo(sm)[0]]+" and I = "+em3Fmt2(LAB_EM3.CURS[em3NextCombo(sm)[1]])+" A.");
    else hint.textContent=T("سجّلت الصف "+rowN+" لهذا القلب: اللفات "+st.N+" والتيار "+em3Fmt2(Iv)+" A فحاصل NI = "+Math.round(NIv)+" والمجال "+em3Fmt1(Bv)+" mT، وهو محسوب في الاستخراج. التركيبة التالية المقترحة N = "+LAB_EM3.TAPS[em3NextCombo(sm)[0]]+" وI = "+em3Fmt2(LAB_EM3.CURS[em3NextCombo(sm)[1]])+" A.",
      "You recorded row "+rowN+" for this core: turns "+st.N+" and current "+em3Fmt2(Iv)+" A, so NI = "+Math.round(NIv)+" and the field is "+em3Fmt1(Bv)+" mT, and it counts in the extraction. The next combination suggested is N = "+LAB_EM3.TAPS[em3NextCombo(sm)[0]]+" and I = "+em3Fmt2(LAB_EM3.CURS[em3NextCombo(sm)[1]])+" A.");
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 14 readings table, graph and extraction ---------- */
function paintEm3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#em3TblPanel"),pD=stage.querySelector("#em3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=em3Smp(b),sd=LAB_EM3.SAMPLES[smp.ix0];
  const ex=em3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="saturation"
    ?T("مستبعد: فوق حد التشبع المعلن","Excluded: beyond the stated saturation limit")
    :c==="repeat"?T("مستبعد: قيمة NI محسوبة من قبل","Excluded: an NI value already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,"the "+sd.nameEn.toLowerCase())}</b>${T(" · طول الملف "," · coil length ")}<b dir="ltr">L = 0.20 m</b>${T(" · حد التشبع المعلن "," · stated saturation limit ")}<b dir="ltr">NI = ${LAB_EM3.SAT}</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("اللفات N","Turns N")}</th><th>${T("التيار I (A)","Current I (A)")}</th><th>NI</th><th>${T("المجال B (mT)","Field B (mT)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.N}</td><td dir="ltr">${em3Fmt2(r.I)}</td><td dir="ltr">${Math.round(r.NI)}</td><td dir="ltr">${em3Fmt1(r.B)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delem3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="em3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذا القلب والبدء من جديد","Clear all rows of this core and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delem3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delem3,1);if(session._em3Paint)session._em3Paint();});
  const clr=pT.querySelector("#em3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];if(session._em3Paint)session._em3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : المجال ضد الأمبير-لفات، والنفاذية النسبية الفعالة للقلب من ميل الخط"," : the field against the ampere-turns, and the effective relative permeability of the core from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.NI,y:p.B})),{prefix:"em3G",
    aria:T("رسم المجال ضد الأمبير-لفات من صفوفك","Graph of the field against the ampere-turns from your rows"),
    xTitle:T("الأمبير-لفات NI","Ampere-turns NI"),
    yTitle:T("المجال B (mT)","Field B (mT)"),
    xMin:0,yMin:0,xMax:560,yMax:240,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ست قيم NI محسوبة مختلفة بمدى 300 على الأقل وبينها قيمة عند 420 أو أكثر: قيمك المحسوبة الآن ","The extraction opens after six different counted NI values spanning at least 300 with a value at 420 or more among them: your counted values now are ")}${AR(g.distinct)}${T(" ومداها "," with a span of ")}${Math.round(g.span)}${g.hasHigh?T(" وبينها قيمة عالية"," and a high value among them"):T(" ولا قيمة عالية بينها بعد"," and no high value among them yet")}${T(". أكمل القياس عند تركيبات ناقصة موزعة على المدى كله حتى يثبت ميل الخط.",". Complete the measurement at the missing combinations, spread over the whole range, so the slope of the line is pinned down.")}</p>`;
    if(g.sat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد للتشبع، ففوق حد NI المعلن لا يعود المجال متناسبًا مع الأمبير-لفات ونقطته تهبط دون الخط. المطلوب: قيم عند الحد أو أقل.","The honesty gate: your table holds a row excluded for saturation, for beyond the stated NI limit the field is no longer proportional to the ampere-turns and its point falls below the line. What is required: values at the limit or below.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لتكرار قيمته، فقيمة NI الواحدة تعطي نقطة واحدة على الخط وتكرارها لا يوسّع المدى. المطلوب: قيم مختلفة من الواطية إلى العالية.","The honesty gate: your table holds a row excluded for repeating its value, for one NI value gives one point on the line and repeating it does not widen the span. What is required: different values from low to high.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("النقطة ","Point ")}${AR(pi+1)}${T(": أمبير-لفات "," : ampere-turns ")}${Math.round(p.NI)}${T(" ومجال "," and field ")}${em3Fmt1(p.B)} mT</span><b dir="ltr">NI·B = ${Math.round(p.NI*p.B)}, (NI)² = ${Math.round(p.NI*p.NI)}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">n = ${ex.n}, Σ(NI)² = ${Math.round(ex.sumXX)}, Σ(NI·B) = ${Math.round(ex.sumXY)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("ميل خط أفضل مطابقة من نقطة الأصل","The slope of the best fit line through the origin")}</span><b dir="ltr">slope = Σ(NI·B) / Σ(NI)² = ${ex.slope.toFixed(4)} mT per ampere-turn</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض: النفاذية الفعالة من الميل وطول الملف المعلن","Substituting: the effective permeability from the slope and the stated coil length")}</span><b dir="ltr">μr,eff = slope × L / (μ₀ × 1000) = ${ex.slope.toFixed(4)} × 0.20 / (4π×10⁻⁴) = ${ex.mu.toFixed(1)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("القيمة الحقيقية لنفاذية هذا القلب الفعالة ونسبة خطأ مستخرجك عنها","The true effective permeability of this core and the percentage error of your extraction against it")}</span><b dir="ltr">μr,eff true = ${smp.mu} (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="em3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=em3Extract(s2.rows,s2);
    return T("القلب ","Core ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه μr,eff = ","complete, its extraction mu_r,eff = ")+e2.mu.toFixed(1)+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("قيم NI محسوبة ","counted NI values ")+e2.gates.distinct+"/"+LAB_EM3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#em3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:14,rows:smp.rows.filter(r=>r.counted).map(r=>[r.N,r.I,Math.round(r.NI),r.B]),
      cols:{N:["اللفات N","Turns N"],I:["التيار I (A)","Current I (A)"],NI:["الأمبير-لفات NI","Ampere-turns NI"],B:["المجال B (mT)","Field B (mT)"]},
      meta:{core:smp.key,runs:ex.n,slope:+ex.slope.toFixed(4),muExt:+ex.mu.toFixed(1)},
      graph:{pts:ex.pts.map(p=>[Math.round(p.NI),p.B])},
      result:{sym:"μr,eff",value:+ex.mu.toFixed(1),unit:"",accepted:smp.mu,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست النفاذية النسبية الفعالة ل"+sd.nameAr+": بدّلت لفات الملف بمساميرها وتياره بمقبضه وقرأت التيار على الأميتر والمجال عند وجه القطب على مجس هول. رسمت B ضد NI فجاءت نقاطك على خط من نقطة الأصل ميله "+ex.slope.toFixed(4)+" mT لكل أمبير-لفة، وعوّضت μr,eff = slope × L/(μ₀ × 1000) فخرج مستخرجك "+ex.mu.toFixed(1)+" ضد الحقيقي "+smp.mu+" بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: قوة المغناطيس الكهربائي تحكمها الأمبير-لفات والقلب معًا، وحين يتشبع القلب تنكسر الخطية مهما زدت التيار.",
      "You measured the effective relative permeability of the "+sd.nameEn.toLowerCase()+": you changed the coil turns at their taps and its current with the knob and read the current on the ammeter and the field at the pole face on the Hall probe. You plotted B against NI and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+" mT per ampere-turn, and substituting mu_r,eff = slope x L/(mu0 x 1000) gave your extracted "+ex.mu.toFixed(1)+" against the true "+smp.mu+", an error of "+ex.err.toFixed(2)+" percent. The lesson: an electromagnet's strength is governed by the ampere-turns and the core together, and when the core saturates the linearity breaks however much current you add.");
    completeExp(session.exp,score,explain);
    if(session._em3Paint)session._em3Paint();
  };
}
/* ---------- Exp 14 registration glue ---------- */
LAB_BENCH_BUILDERS[14]=buildEm3Bench;
window.ORB_LAB_14={meta:{id:14,engine:"1.0"},
  mount:function(session){return buildEm3Bench(session);},
  paintData:function(session){return paintEm3Data(session);},
  extract:em3Extract,scene:em3SceneInner,smp:em3Smp,
  state:em3StateOf,EM:LAB_EM3,genSamples:em3GenSamples,
  idisp:em3Idisp,bdisp:em3Bdisp};
