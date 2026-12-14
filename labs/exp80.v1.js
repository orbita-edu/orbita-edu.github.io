/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 80 (the search coil,
   Magnetism Specialty Batch 2 conversion to the optics standard).
   A small search coil of stated turns and area sits inside a long
   solenoid and is wired to a ballistic galvanometer. Flipping it
   through 180 degrees changes its flux linkage by 2NAB and
   withdrawing it by NAB; the charge that passes is the change
   over the total resistance, and the galvanometer throw reads
   that charge through its stated calibration. The student sets
   the solenoid current with a knob, performs the movement by
   dragging the coil itself in one quick decisive motion, reads
   the ammeter and the throw, and records at least six distinct
   currents spanning 2.0 A with one at 2.5 A or more and at least
   one counted flip and one counted withdrawal. Plotting the
   measured flux density against the current gives a line through
   the origin whose slope is mu0 n. A tilted coil measures only
   the cosine share of the flux and a slow movement lets the
   charge leak during the motion; both rows are excluded by
   name, and recording with the supply off or before any
   movement is refused by name. Three solenoids are the samples
   (n = 900, 1000 and 1100 turns per metre, stated on the bench),
   each with its own rows; completing one is enough. Aim audit
   (2026-12-11): the shipped bench already extracted the slope
   over four currents; the redesign authorised for this batch
   makes the solenoid the sample axis, raises the count to six
   well-spread currents with both movements required, and names
   the tilt and slow-movement gates. Constants honest: mu0 =
   4 pi x 10^-7, search coil 200 turns of 2.5 cm2, total
   resistance 120 ohm, calibration 8 x 10^-8 C per division.
   Per-session seeded scatter at instrument granularity: the
   ammeter carries orbScatter amp 0.003 relative on its 0.01 A
   grid and the throw amp 0.004 relative on its quarter-division
   grid, so no two students record identical stamped readings
   while the extraction stays inside tolerance (200-seed audit,
   worst slope error 1.37 percent).
   Registration: LAB_BENCH_BUILDERS[80] = buildSc3Bench and
   window.ORB_LAB_80. Descriptor, theory and quiz stay in
   index.html; the fs80 shell reads this module at run time.
   Apparatus drawn with ORB_MAG_KIT; samples in the dock popover
   only, power, movement, tilt and current stations in the glass
   side menu, rocker, bridge, tilt knob, current knob, pads and
   the coil itself in the scene as the same hand controls. No
   in-scene panels or permanent text: values live on the
   instruments, the dock, the menu and the drawers.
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
/* ---------- Exp 80 constants and the search-coil physics ---------- */
const LAB_SC3={
  MU0:4*Math.PI*1e-7,
  CURR:[0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3],
  NEED:6,SPAN:2.0,HIGH:2.5,MAXROWS:24,
  NC:200,AC:2.5e-4,RTOT:120,KCAL:8e-8,DIVMAX:50,
  SLOW_T:0.8,LEAK_TAU:1.0,TILTS:[0,30,45],
  SAMPLES:[
    {key:"n900",n:900,nameAr:"ملف لولبي أ · n = 900 /m",nameEn:"Solenoid A · n = 900 /m"},
    {key:"n1000",n:1000,nameAr:"ملف لولبي ب · n = 1000 /m",nameEn:"Solenoid B · n = 1000 /m"},
    {key:"n1100",n:1100,nameAr:"ملف لولبي ج · n = 1100 /m",nameEn:"Solenoid C · n = 1100 /m"}
  ]
};
function sc3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function sc3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function sc3GenSamples(){
  return LAB_SC3.SAMPLES.map((def,i)=>({key:def.key,ix0:i,n:def.n,rows:[]}));
}
function sc3Smp(b){return b.samples[b.ix];}
function sc3Factor(mode){return mode==="flip"?2:1;}
/* Standing instrument readings: the ammeter on its 0.01 A grid
   with seeded scatter; the throw stands only after a movement
   performed at the current settings (changing any setting
   clears it, because it belonged to another movement). */
function sc3Idisp(b,sm){
  if(!b.power)return 0;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("sc80I:"+sm.key+":"+b.ist,0.003):0;
  return Math.round(LAB_SC3.CURR[b.ist]*(1+sc)*100)/100;
}
function sc3ThrowTrue(b,sm,leak){
  const B=LAB_SC3.MU0*sm.n*LAB_SC3.CURR[b.ist];
  const lam=sc3Factor(b.mode)*LAB_SC3.NC*LAB_SC3.AC*B
    *Math.cos(LAB_SC3.TILTS[b.tilt]*Math.PI/180);
  return lam*(leak==null?1:leak)/(LAB_SC3.RTOT*LAB_SC3.KCAL);
}
function sc3ThrowDisp(b,sm,leak){
  let th=sc3ThrowTrue(b,sm,leak);
  const sc=(typeof orbScatter==="function")
    ?orbScatter("sc80T:"+sm.key+":"+b.ist+":"+b.mode+":"+b.tilt,0.004):0;
  th*=1+sc;
  return Math.max(0,Math.min(LAB_SC3.DIVMAX,Math.round(th*4)/4));
}
function sc3Bof(theta,mode){
  return LAB_SC3.KCAL*theta*LAB_SC3.RTOT
    /(sc3Factor(mode)*LAB_SC3.NC*LAB_SC3.AC)*1000; /* mT */
}
function sc3NextIst(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.ist);
  for(const v of [2,6,10,4,8,0,5,9,3,7,1])if(counted.indexOf(v)<0)return v;
  return 10;
}
function sc3State(b,sm){
  return {power:!!b.power,mode:b.mode,tilt:LAB_SC3.TILTS[b.tilt],ist:b.ist,
    I:sc3Idisp(b,sm),theta:b.thrown,nextIst:sc3NextIst(sm)};
}
/* The extraction, pure: counted rows, fit of B against I
   through the origin, slope = mu0 n. Opens with six distinct
   counted currents spanning 2.0 A with one at 2.5 A or more
   and at least one counted flip and one counted withdrawal. */
function sc3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={ist:r.ist,I:r.I,theta:r.theta,mode:r.mode,B:r.B,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const pts=counted.slice().sort((a,b2)=>a.I-b2.I);
  const distinct=new Set(pts.map(p=>p.ist)).size;
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.I))
    -Math.min.apply(null,pts.map(p=>p.I)):0;
  const gates={counted:counted.length,distinct:distinct,need:LAB_SC3.NEED,
    span:span,hasHigh:pts.some(p=>p.I>=LAB_SC3.HIGH),
    hasFlip:pts.some(p=>p.mode==="flip"),
    hasWith:pts.some(p=>p.mode==="withdraw"),
    repeat:excluded.some(r=>r.cause==="repeat"),
    tilted:excluded.some(r=>r.cause==="tilted"),
    slow:excluded.some(r=>r.cause==="slow")};
  if(distinct<LAB_SC3.NEED||span<LAB_SC3.SPAN||!gates.hasHigh
    ||!gates.hasFlip||!gates.hasWith)
    return {ok:false,pts:pts,excluded:excluded,gates:gates};
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=p.I*p.I;sxy+=p.I*p.B;});
  const slope=sxy/sxx,acc=LAB_SC3.MU0*sm.n*1000;
  const err=Math.abs(slope-acc)/acc*100;
  return {ok:true,pts:pts,excluded:excluded,gates:gates,n:pts.length,
    sumXX:sxx,sumXY:sxy,slope:slope,acc:acc,err:err};
}
function sc3StateOf(b,sm){return sc3State(b,sm);}
/* ---------- Exp 80 scene geometry (720 x 500) ---------- */
const SC3G={sol:{x:196,y:196,w:330,h:118},coil:{cx:361,cy:196},
  psu:{x:20,y:286,w:168,h:128},amm:{x:36,y:66,w:150,h:88},
  galv:{cx:612,cy:128,r:64},knob:{cx:112,cy:238,r:27},
  bridge:{cx:612,cy:262},tilt:{cx:612,cy:352},
  pads:{y:432,h:40,minus:{x:252,w:46},plus:{x:362,w:46}}};
function sc3KnobAngle(v){return -135+270*v/(LAB_SC3.CURR.length-1);}
function sc3SceneInner(b){
  const MK=window.ORB_MAG_KIT,sm=sc3Smp(b),sd=LAB_SC3.SAMPLES[sm.ix0];
  const st=sc3State(b,sm);
  const coilCx=b.mode==="withdraw"
    ?SC3G.coil.cx+b.dragP*150:SC3G.coil.cx;
  return MK.defs("sc3")+MK.room({p:"sc3"})
   +MK.cable({pts:[[SC3G.psu.x+34,SC3G.psu.y+SC3G.psu.h-36],[SC3G.knob.cx-30,SC3G.knob.cy+40]]})
   +MK.cable({pts:[[SC3G.knob.cx+26,SC3G.knob.cy+14],[SC3G.sol.x+26,SC3G.sol.y+52]]})
   +MK.cable({pts:[[SC3G.sol.x+26,SC3G.sol.y-52],[SC3G.amm.x+56,SC3G.amm.y+SC3G.amm.h]]})
   +MK.cable({pts:[[coilCx+30,SC3G.coil.cy+52],[SC3G.galv.cx-40,SC3G.galv.cy+58]]})
   +MK.cable({pts:[[SC3G.psu.x+74,SC3G.psu.y+SC3G.psu.h-36],[SC3G.psu.x+74,472],[SC3G.sol.x+26,472],[SC3G.sol.x+26,SC3G.sol.y+SC3G.sol.h/2+16]]})
   +MK.longSolenoid({p:"sc3",x:SC3G.sol.x,y:SC3G.sol.y,w:SC3G.sol.w,h:SC3G.sol.h,
      turnsVis:26,on:b.power,
      label:T(sd.nameAr,sd.nameEn),labelW:190})
   +MK.searchCoil({p:"sc3",cx:coilCx,cy:SC3G.coil.cy,
      flipDeg:b.mode==="flip"?b.dragP*180:0,
      tiltDeg:LAB_SC3.TILTS[b.tilt],rodX:560,
      label:T("ملف البحث 200 لفة","SEARCH COIL 200 TURNS"),labelW:170})
   +MK.digitalMeter({p:"sc3",x:SC3G.amm.x,y:SC3G.amm.y,
      w:SC3G.amm.w,h:SC3G.amm.h,valueText:sc3Fmt2(st.I),
      label:T("أميتر الملف اللولبي","SOLENOID AMMETER"),unit:"A"})
   +MK.dialMeter({p:"sc3",cx:SC3G.galv.cx,cy:SC3G.galv.cy,r:SC3G.galv.r,
      min:0,max:50,major:10,value:b.thrown==null?0:b.thrown,
      peak:b.thrown==null?null:b.thrown,
      label:T("جلفانومتر باليستي","BALLISTIC"),unit:"div"})
   +MK.psu({p:"sc3",x:SC3G.psu.x,y:SC3G.psu.y,w:SC3G.psu.w,h:SC3G.psu.h,
      on:b.power,label:T("مصدر مستمر","DC SUPPLY")})
   +MK.knob({p:"sc3",cx:SC3G.knob.cx,cy:SC3G.knob.cy,r:SC3G.knob.r,
      angle:sc3KnobAngle(b.ist),label:T("مقبض التيار","CURRENT KNOB"),labelW:116})
   +MK.bridgeSwitch({p:"sc3",cx:SC3G.bridge.cx,cy:SC3G.bridge.cy,
      rev:b.mode==="withdraw",
      labelF:T("قلب","FLIP"),labelR:T("سحب","OUT")})
   +MK.knob({p:"sc3",cx:SC3G.tilt.cx,cy:SC3G.tilt.cy,r:24,
      angle:-60+b.tilt*60,
      label:T("ميل الملف "+LAB_SC3.TILTS[b.tilt]+"°","COIL TILT "+LAB_SC3.TILTS[b.tilt]+"°"),labelW:120})
   +MK.pads({p:"sc3",minus:{x:SC3G.pads.minus.x,y:SC3G.pads.y,w:SC3G.pads.minus.w,h:SC3G.pads.h},
      plus:{x:SC3G.pads.plus.x,y:SC3G.pads.y,w:SC3G.pads.plus.w,h:SC3G.pads.h}});
}
function buildSc3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=sc3GenSamples();
    b.ix=1;b.power=true;b.mode="flip";b.tilt=0;b.ist=4;
    b.dragP=0;b.thrown=null;b.thrownSlow=false;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="sc3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="sc3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل ملف البحث: اسحب ملف البحث نفسه بيدك في حركة واحدة سريعة لقلبه أو سحبه، وأدر مقبض التيار بسحبه دائريًا أو وسادتي الخطوة، والمس مفتاح طاقة المصدر وجسر الحركة ومقبض الميل، وبدّل الملفات اللولبية من قائمة العينات في الدوك","The search-coil workspace: drag the search coil itself by hand in one quick movement to flip or withdraw it, turn the current knob by dragging it round or with its step pads, tap the supply rocker, the movement bridge and the tilt knob, and switch solenoids from the dock sample popover")}"><svg id="sc3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة واقعية: ملف لولبي طويل وبداخله ملف بحث على قضيب منزلق ومصدر ومقبض تيار وأميتر رقمي وجلفانومتر باليستي","A realistic bench: a long solenoid with a search coil on a sliding rod inside it, a supply, a current knob, a digital ammeter and a ballistic galvanometer")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="sc3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="sc3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs80-ctl" id="sc3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="sc3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="sc3Hint"></p>
   <div id="sc3TblPanel" style="display:none"></div>
   <div id="sc3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#sc3Hint"),svg=q("#sc3Svg");
  const smp=()=>sc3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=sc3SceneInner(b);};
  const clearThrow=()=>{b.thrown=null;b.thrownSlow=false;b.dragP=0;};
  const paintState=()=>{
    const sm=smp(),sd=LAB_SC3.SAMPLES[sm.ix0],ex=sc3Extract(sm.rows,sm),st=sc3State(b,sm);
    const done=b.samples.filter(s2=>sc3Extract(s2.rows,s2).ok).length;
    const tb=q("#sc3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#sc3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل قياس I = "+sc3Fmt2(st.I)+" A","Record the I = "+sc3Fmt2(st.I)+" A run");
    const ro=q("#sc3Readout");
    if(ro)ro.textContent=T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#sc3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id80=T(sd.nameAr,sd.nameEn)+" ("+(b.ix+1)+"/3)";
        const rec80=T("اتسجل: ","Recorded: ")+sm.rows.length
          +T(" صفوف · تيارات محسوبة "," rows · counted currents ")
          +ex.gates.distinct+T(" من "," of ")+LAB_SC3.NEED
          +T(" · مدى I "," · I span ")+sc3Fmt2(ex.gates.span)+" A / "+sc3Fmt1(LAB_SC3.SPAN)+" A"
          +(ex.gates.hasHigh?T(" · تيار عالٍ محسوب"," · a high current is counted"):T(" · لا تيار عالٍ بعد"," · no high current yet"))
          +(ex.gates.hasFlip&&ex.gates.hasWith?T(" · قلب وسحب محسوبان"," · a flip and a withdrawal are counted")
            :ex.gates.hasFlip?T(" · لا سحب محسوب بعد"," · no counted withdrawal yet")
            :ex.gates.hasWith?T(" · لا قلب محسوب بعد"," · no counted flip yet")
            :T(" · لا قلب ولا سحب بعد"," · no flip or withdrawal yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · ملفات مكتملة "," · completed solenoids ")+done+"/3.";
        let step80,nxt80;
        if(!b.power){
          step80=T("الخطوة: ","Step: ")+id80+T(": المصدر مطفأ فلا مجال داخل الملف اللولبي ولا فيض يرتبط بملف البحث، والتسجيل مرفوض الآن.",": the supply is off, so there is no field inside the solenoid and no flux linked with the search coil, and recording is refused now.");
          nxt80=T("شغّل المصدر من مفاتيح المنصة في القائمة الجانبية أو مفتاحه في المشهد، ثم نفّذ الحركة وسجّل.","Switch the supply on at the bench switches in the side menu or its rocker in the scene, then perform the movement and record.");
        }else if(LAB_SC3.TILTS[b.tilt]>0){
          step80=T("الخطوة: ","Step: ")+id80+T(": ملف البحث مائل "+LAB_SC3.TILTS[b.tilt]+"° عن محور المجال، فأي صف الآن مستبعد وسببه مسمّى لأن الفيض الفعال يقل بجيب تمام الميل.",": the search coil is tilted "+LAB_SC3.TILTS[b.tilt]+"° off the field axis, so any row now is excluded with its cause named because the effective flux falls by the cosine of the tilt.");
          nxt80=T("أعد مقبض الميل إلى صفر بلمسه أو من القائمة الجانبية، ثم نفّذ الحركة وسجّل.","Return the tilt knob to zero by tapping it or from the side menu, then perform the movement and record.");
        }else if(b.thrown==null){
          step80=T("الخطوة: ","Step: ")+id80+T(": التيار على الأميتر والحركة المختارة "+(b.mode==="flip"?"قلب الملف 180°":"سحب الملف خارجًا")+"، والجلفانومتر لم يقفز بعد.",": the current on the ammeter and the chosen movement is "+(b.mode==="flip"?"flipping the coil 180°":"withdrawing the coil")+", and the galvanometer has not thrown yet.");
          nxt80=T("اسحب ملف البحث نفسه بيدك في حركة واحدة سريعة حاسمة، وراقب قفزة الجلفانومتر، ثم سجّل قبل تغيير أي إعداد.","Drag the search coil itself by hand in one quick decisive movement, watch the galvanometer throw, then record before changing any setting.");
        }else if(ex.ok){
          step80=T("الخطوة: ","Step: ")+id80+T(": ستة تيارات محسوبة بمدى واسع وقلب وسحب، والاستخراج مفتوح.",": six counted currents over a wide span with a flip and a withdrawal, and the extraction is open.");
          nxt80=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس تيارًا آخر لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another current to strengthen the slope.");
        }else{
          step80=T("الخطوة: ","Step: ")+id80+T(": قفزة الجلفانومتر واقفة على تدريجها عند تيار على الأميتر.",": the galvanometer throw stands on its scale at the current on the ammeter.");
          nxt80=T("اقرأ الأميتر والقفزة وسجّل الصف، ثم انتقل إلى التيار التالي المقترح "+LAB_SC3.CURR[st.nextIst]+" A.","Read the ammeter and the throw and record the row, then move to the next suggested current "+LAB_SC3.CURR[st.nextIst]+" A.");
        }
        stx.textContent=step80+"\n"+rec80+"\n"+T("اللي جاي: ","Next: ")+nxt80;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintSc3Data(session);};
  session._sc3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;clearThrow();
    paintAll();
    const sd=LAB_SC3.SAMPLES[smp().ix0];
    hint.textContent=T("بدّلت الملف اللولبي إلى "+sd.nameAr+": صفوفه محفوظة كما تركتها، وبيانات الملفات الأخرى محفوظة ولا تتداخل أبدًا.",
      "You switched the solenoid to "+sd.nameEn+": its rows are preserved exactly as you left them, and the data of the other solenoids are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const announce=()=>{
    const st=sc3State(b,smp());
    hint.textContent=!b.power
      ?T("المصدر مطفأ فلا مجال داخل الملف اللولبي بعد. شغّل المصدر لتقيس الفيض.","The supply is off, so there is no field inside the solenoid yet. Switch the supply on to measure the flux.")
      :T("التيار "+sc3Fmt2(st.I)+" A والحركة "+(b.mode==="flip"?"قلب 180°":"سحب خارجًا")+" وميل الملف "+LAB_SC3.TILTS[b.tilt]+"°. اسحب ملف البحث بيدك في حركة واحدة سريعة ثم سجّل القفزة.",
        "The current is "+sc3Fmt2(st.I)+" A, the movement "+(b.mode==="flip"?"a 180° flip":"a withdrawal")+" and the coil tilt "+LAB_SC3.TILTS[b.tilt]+"°. Drag the search coil by hand in one quick movement, then record the throw.");
  };
  const setIst=v=>{
    const nv=Math.max(0,Math.min(LAB_SC3.CURR.length-1,Math.round(v)));
    if(nv===b.ist){paintAll();return;}
    b.ist=nv;clearThrow();paintAll();announce();
  };
  const togglePower=()=>{
    b.power=!b.power;clearThrow();paintAll();
    const st=sc3State(b,smp());
    hint.textContent=b.power
      ?T("يعمل المصدر: التيار على الأميتر والمجال قائم داخل الملف اللولبي. اسحب ملف البحث بيدك وسجّل القفزة.","The supply is on: the current on the ammeter and the field stands inside the solenoid. Drag the search coil by hand and record the throw.")
      :T("أطفأت المصدر: انهار المجال داخل الملف اللولبي، ولا تسجيل والمصدر مطفأ.","You switched the supply off: the field inside the solenoid collapsed, and there is no recording with the supply off.");
  };
  const toggleMode=()=>{
    b.mode=b.mode==="flip"?"withdraw":"flip";clearThrow();paintAll();
    hint.textContent=b.mode==="flip"
      ?T("اخترت حركة القلب بجسر الحركة: قلب ملف البحث 180° يعكس الفيض المرتبط به فيكون تغيره 2NAB، ضعف تغير السحب. اسحب الملف بيدك لقلبه.","You chose the flip movement at the bridge: flipping the search coil 180° reverses its linked flux, so the change is 2NAB, twice the withdrawal change. Drag the coil by hand to flip it.")
      :T("اخترت حركة السحب بجسر الحركة: سحب ملف البحث خارج المجال يلغي فيضه المرتبط فيكون تغيره NAB. اسحب الملف بيدك إلى الخارج في حركة واحدة سريعة.","You chose the withdrawal movement at the bridge: withdrawing the search coil out of the field removes its linked flux, so the change is NAB. Drag the coil by hand outward in one quick movement.");
  };
  const cycleTilt=()=>{
    b.tilt=(b.tilt+1)%LAB_SC3.TILTS.length;clearThrow();paintAll();
    hint.textContent=LAB_SC3.TILTS[b.tilt]===0
      ?T("أعدت ميل ملف البحث إلى صفر: محوره على محور المجال تمامًا والفيض المرتبط كامل. اسحب الملف بيدك وسجّل.","You returned the search-coil tilt to zero: its axis lies exactly on the field axis and the linked flux is whole. Drag the coil by hand and record.")
      :T("أملت ملف البحث "+LAB_SC3.TILTS[b.tilt]+"° بمقبض الميل: الفيض الفعال صار مضروبًا في جيب تمام "+LAB_SC3.TILTS[b.tilt]+"°، فأي صف الآن مستبعد وسببه مسمّى. أعد الميل إلى صفر قبل القياس.","You tilted the search coil "+LAB_SC3.TILTS[b.tilt]+"° with the tilt knob: the effective flux is now multiplied by the cosine of "+LAB_SC3.TILTS[b.tilt]+"°, so any row now is excluded with its cause named. Return the tilt to zero before measuring.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_SC3.SAMPLES[sm.ix0],ex=sc3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة المصدر","Supply power"),sub:b.power?T("يعمل","ON"):T("مطفأ","OFF"),on:b.power},
         {label:T("حركة القياس","Measurement movement"),sub:b.mode==="flip"?T("قلب 180°","Flip 180°"):T("سحب خارجًا","Withdraw"),on:b.mode==="withdraw"},
         {label:T("ميل ملف البحث","Search-coil tilt"),sub:LAB_SC3.TILTS[b.tilt]+"°",on:b.tilt>0}],
       pick:i=>{if(session.finished)return;if(i===0)togglePower();else if(i===1)toggleMode();else cycleTilt();}},
      {title:T("تيار الملف اللولبي","Solenoid current"),
       options:LAB_SC3.CURR.map((v,i)=>({label:v+" A",
         sub:i===b.ist?T("التيار الآن","Current now"):(ex.pts.some(p=>p.ist===i)?T("محسوب في جدولك","Counted in your table"):T("لم يُقَس بعد","Not measured yet")),
         on:i===b.ist})),
       pick:i=>{if(!session.finished)setIst(i);}},
      {title:T("الملف اللولبي قيد القياس","Solenoid in use"),
       lines:[T(sd.nameAr,sd.nameEn),
         T("تيارات محسوبة ","Counted currents ")+ex.gates.distinct+"/"+LAB_SC3.NEED,
         T("الحركة بيدك: اسحب ملف البحث نفسه","The movement is by hand: drag the search coil itself")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#sc3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#sc3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const finishMovement=dt=>{
    const sm=smp();
    const slow=dt>LAB_SC3.SLOW_T;
    const leak=slow?Math.exp(-(dt-LAB_SC3.SLOW_T)/LAB_SC3.LEAK_TAU):1;
    b.thrown=sc3ThrowDisp(b,sm,leak);
    b.thrownSlow=slow;
    paintAll();
    hint.textContent=!b.power
      ?T("حرّكت ملف البحث والمصدر مطفأ: لا مجال فلا فيض يتغير والقفزة صفر. شغّل المصدر أولًا.","You moved the search coil with the supply off: no field, so no flux changes and the throw is zero. Switch the supply on first.")
      :slow
      ?T("حركتك أخذت "+sc3Fmt1(dt)+" ثانية، أبطأ من حد الحركة الحاسمة المعلن 0.8 ثانية: تسرّب جزء من الشحنة أثناء الحركة فجاءت القفزة دون قيمتها، وأي صف الآن مستبعد وسببه مسمّى. أعد الحركة بضربة واحدة سريعة.","Your movement took "+sc3Fmt1(dt)+" seconds, slower than the stated decisive limit of 0.8 seconds: part of the charge leaked during the motion, so the throw fell short of its true value, and any row now is excluded with its cause named. Repeat the movement in one quick stroke.")
      :T("قفز الجلفانومتر الباليستي إلى "+sc3Fmt2(b.thrown)+" تدريجًا ووقف عندها. اقرأ الأميتر والقفزة وسجّل الصف قبل تغيير أي إعداد.","The ballistic galvanometer threw to "+sc3Fmt2(b.thrown)+" divisions and stands there. Read the ammeter and the throw and record the row before changing any setting.");
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),KB=SC3G.knob,PD=SC3G.pads,CO=SC3G.coil;
    const coilCx=b.mode==="withdraw"?CO.cx+b.dragP*150:CO.cx;
    if(Math.abs(p.x-coilCx)<=64&&Math.abs(p.y-CO.cy)<=64){
      drag={kind:"coil",id:e.pointerId,x0:p.x,t0:performance.now(),p0:b.dragP};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(Math.hypot(p.x-KB.cx,p.y-KB.cy)<=KB.r+16){
      drag={kind:"knob",id:e.pointerId,last:Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI,acc:0,start:b.ist};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){setIst(b.ist-1);return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){setIst(b.ist+1);return;}
    if(Math.hypot(p.x-(SC3G.psu.x+SC3G.psu.w-38),p.y-(SC3G.psu.y+SC3G.psu.h-36))<40){togglePower();e.preventDefault();return;}
    if(Math.abs(p.x-SC3G.bridge.cx)<=60&&Math.abs(p.y-SC3G.bridge.cy)<=44){toggleMode();e.preventDefault();return;}
    if(Math.hypot(p.x-SC3G.tilt.cx,p.y-SC3G.tilt.cy)<=44){cycleTilt();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e);
    if(drag.kind==="coil"){
      const dx=p.x-drag.x0;
      b.dragP=Math.max(0,Math.min(1,drag.p0+Math.abs(dx)/150));
      paintScene();
      return;
    }
    const KB=SC3G.knob;
    const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
    let d=a-drag.last;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.last=a;drag.acc+=d;
    const v=Math.max(0,Math.min(LAB_SC3.CURR.length-1,
      Math.round(drag.start+drag.acc*(LAB_SC3.CURR.length-1)/270)));
    if(v!==b.ist){b.ist=v;clearThrow();paintScene();paintState();}
  });
  const endDrag=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const d0=drag;drag=null;
    if(d0.kind==="coil"){
      if(b.dragP>=0.85){
        b.dragP=1;
        finishMovement((performance.now()-d0.t0)/1000);
      }else{
        b.dragP=0;paintAll();
        hint.textContent=T("لم تكمل الحركة: ملف البحث رجع كما كان والجلفانومتر لم يقفز. اسحب الملف بيدك حتى نهاية الحركة في ضربة واحدة سريعة.","You did not complete the movement: the search coil returned as it was and the galvanometer did not throw. Drag the coil by hand to the end of the movement in one quick stroke.");
      }
      return;
    }
    paintAll();announce();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#sc3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setIst(b.ist+1);}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setIst(b.ist-1);}
    else if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.thrown==null){b.dragP=1;finishMovement(0.3);}
      else toggleMode();
    }
  });
  q("#sc3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=sc3State(b,sm);
    if(!b.power){
      hint.textContent=T("التسجيل مرفوض الآن: المصدر مطفأ فلا مجال داخل الملف اللولبي ولا فيض يرتبط بملف البحث، وأي صف الآن بلا قياس ويُفسد خطك. شغّل المصدر بمفتاحه أو من القائمة الجانبية ثم نفّذ الحركة وسجّل.",
        "Recording is refused now: the supply is off, so there is no field inside the solenoid and no flux linked with the search coil, and any row now carries no measurement and would spoil your line. Switch the supply on with its rocker or from the side menu, then perform the movement and record.");
      return;
    }
    if(b.thrown==null){
      hint.textContent=T("التسجيل مرفوض الآن: لم تنفّذ الحركة بعد فلا قفزة على الجلفانومتر تقرؤها. اسحب ملف البحث نفسه بيدك في حركة واحدة سريعة، ثم اقرأ القفزة وسجّل.",
        "Recording is refused now: you have not performed the movement yet, so there is no throw on the galvanometer to read. Drag the search coil itself by hand in one quick movement, then read the throw and record.");
      return;
    }
    if(sm.rows.length>=LAB_SC3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف هذا الملف: أكمل من الرسم والاستخراج أو احذف صفًا من جدوله.","You reached the maximum number of rows for this solenoid: continue from the graph and extraction, or delete a row from its table.");return;}
    typeRec([
      {title:"Current I",unit:"A",min:0,max:3,_true:st.I,
       hint:T("اقرأ الأميتر واكتب التيار بنفسك.","Read the ammeter and type the current yourself.")},
      {title:"Throw θ",unit:"div",min:0,max:50,_true:b.thrown,
       hint:T("اقرأ قفزة الجلفانومتر على تدريجه واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the galvanometer throw on its scale and type it yourself; recorded as typed.")}],
    function(vals){
    const Iv=vals[0],thv=vals[1];
    const cause=LAB_SC3.TILTS[b.tilt]>0?"tilted"
      :b.thrownSlow?"slow"
      :sm.rows.some(r=>r.counted&&r.ist===b.ist&&r.mode===b.mode)?"repeat":null;
    const rowN=sm.rows.length+1;
    const Bm=sc3Bof(thv,b.mode);
    sm.rows.push({ist:b.ist,I:Iv,theta:thv,mode:b.mode,B:Bm,
      counted:!cause,cause:cause});
    const moveAr=b.mode==="flip"?"قلب":"سحب",moveEn=b.mode==="flip"?"flip":"withdrawal";
    if(cause==="tilted")hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف، لكنه مستبعد من الاستخراج: ملف البحث مائل "+LAB_SC3.TILTS[b.tilt]+"° فالفيض الفعال مضروب في جيب تمام الميل وقفزتك "+sc3Fmt1(thv)+" تدريجًا دون قيمة المحور. المطلوب: ميل صفر، والتيار التالي المقترح "+LAB_SC3.CURR[sc3NextIst(sm)]+" A.",
      "You recorded row "+rowN+" for this solenoid, but it is excluded from the extraction: the search coil is tilted "+LAB_SC3.TILTS[b.tilt]+"°, so the effective flux is multiplied by the cosine of the tilt and your throw "+sc3Fmt1(thv)+" divisions falls below the axial value. What is required: zero tilt, the next suggested current being "+LAB_SC3.CURR[sc3NextIst(sm)]+" A.");
    else if(cause==="slow")hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف، لكنه مستبعد من الاستخراج: حركتك كانت بطيئة فتسرّبت الشحنة أثناءها وقفزتك "+sc3Fmt1(thv)+" تدريجًا دون قيمتها الحقيقية. المطلوب: حركة واحدة حاسمة أسرع من 0.8 ثانية، والتيار التالي المقترح "+LAB_SC3.CURR[sc3NextIst(sm)]+" A.",
      "You recorded row "+rowN+" for this solenoid, but it is excluded from the extraction: your movement was slow, so the charge leaked during it and your throw "+sc3Fmt1(thv)+" divisions fell short of its true value. What is required: one decisive movement faster than 0.8 seconds, the next suggested current being "+LAB_SC3.CURR[sc3NextIst(sm)]+" A.");
    else if(cause)hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف، لكنه مستبعد من الاستخراج: التيار "+sc3Fmt2(Iv)+" A بحركة ال"+moveAr+" محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: تيارات مختلفة بمدى واسع وبالحركتين، والتيار التالي المقترح "+LAB_SC3.CURR[sc3NextIst(sm)]+" A.",
      "You recorded row "+rowN+" for this solenoid, but it is excluded from the extraction: the current "+sc3Fmt2(Iv)+" A with a "+moveEn+" is already counted in your table, and repeating it adds no new point to the line. What is required: different currents over a wide span with both movements, the next suggested being "+LAB_SC3.CURR[sc3NextIst(sm)]+" A.");
    else hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف: تيار "+sc3Fmt2(Iv)+" A وحركة "+moveAr+" وقفزة "+sc3Fmt1(thv)+" تدريجًا تعطي B = "+sc3Fmt2(Bm)+" mT، وهو محسوب في الاستخراج. التيار التالي المقترح "+LAB_SC3.CURR[sc3NextIst(sm)]+" A.",
      "You recorded row "+rowN+" for this solenoid: current "+sc3Fmt2(Iv)+" A, a "+moveEn+" and a throw of "+sc3Fmt1(thv)+" divisions giving B = "+sc3Fmt2(Bm)+" mT, and it counts in the extraction. The next current suggested is "+LAB_SC3.CURR[sc3NextIst(sm)]+" A.");
    clearThrow();
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 80 readings table, graph and extraction ---------- */
function paintSc3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#sc3TblPanel"),pD=stage.querySelector("#sc3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=sc3Smp(b),sd=LAB_SC3.SAMPLES[smp.ix0];
  const ex=sc3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="tilted"
    ?T("مستبعد: الملف مائل فالفيض بجيب التمام","Excluded: coil tilted, flux by the cosine")
    :c==="slow"?T("مستبعد: حركة بطيئة تسرّبت شحنتها","Excluded: slow movement, charge leaked")
    :c==="repeat"?T("مستبعد: تيار وحركة محسوبان من قبل","Excluded: a current and movement already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,"the "+sd.nameEn.toLowerCase())}</b>${T(" · ملف البحث 200 لفة × 2.5 cm² · المقاومة الكلية 120 Ω · المعايرة 8×10⁻⁸ C/div"," · search coil 200 turns × 2.5 cm² · total resistance 120 Ω · calibration 8×10⁻⁸ C/div")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("التيار I (A)","Current I (A)")}</th><th>${T("الحركة","Movement")}</th><th>${T("القفزة θ (div)","Throw θ (div)")}</th><th>B (mT)</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${sc3Fmt2(r.I)}</td><td>${r.mode==="flip"?T("قلب","Flip"):T("سحب","Withdraw")}</td><td dir="ltr">${sc3Fmt2(r.theta)}</td><td dir="ltr">${sc3Fmt2(r.B)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delsc3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="sc3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذا الملف والبدء من جديد","Clear all rows of this solenoid and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delsc3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delsc3,1);if(session._sc3Paint)session._sc3Paint();});
  const clr=pT.querySelector("#sc3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];if(session._sc3Paint)session._sc3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : كثافة الفيض المقاسة ضد التيار، وμ₀n من ميل الخط"," : the measured flux density against the current, and mu0 n from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.I,y:p.B})),{prefix:"sc3G",
    aria:T("رسم كثافة الفيض المقاسة ضد تيار الملف اللولبي من صفوفك","Graph of the measured flux density against the solenoid current from your rows"),
    xTitle:T("التيار I (A)","Current I (A)"),
    yTitle:T("كثافة الفيض B (mT)","Flux density B (mT)"),
    xMin:0,yMin:0,xMax:3.5,yMax:4.5,fit:fit,
    xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ستة تيارات محسوبة مختلفة بمدى 2.0 A على الأقل وبينها تيار عند 2.5 A أو أكثر وقلب وسحب محسوبان، كلها بميل صفر وحركة حاسمة: تياراتك المحسوبة الآن ","The extraction opens after six different counted currents spanning at least 2.0 A with a current at 2.5 A or more among them and a counted flip and withdrawal, all at zero tilt with a decisive movement: your counted currents now are ")}${AR(g.distinct)}${T(" ومداها "," with a span of ")}${sc3Fmt2(g.span)} A${g.hasHigh?T(" وبينها تيار عالٍ"," and a high current among them"):T(" ولا تيار عالٍ بينها بعد"," and no high current among them yet")}${g.hasFlip&&g.hasWith?T(" وقلب وسحب محسوبان"," and a flip and a withdrawal counted"):T(" والحركتان لم تكتملا بعد"," and the two movements are not both counted yet")}${T(". أكمل القياس عند تيارات ناقصة موزعة على المدى كله حتى يثبت ميل الخط.",". Complete the measurement at the missing currents, spread over the whole range, so the slope of the line is pinned down.")}</p>`;
    if(g.tilted)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد للميل، فالملف المائل يرتبط به فيض مضروب في جيب تمام ميله ونقطته تهبط دون الخط. المطلوب: ميل صفر.","The honesty gate: your table holds a row excluded for tilt, for a tilted coil links flux multiplied by the cosine of its tilt and its point falls below the line. What is required: zero tilt.")}</p>`;
    if(g.slow)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لحركة بطيئة، فالشحنة تتسرب أثناء الحركة البطيئة والقفزة تقصر عن قيمتها. المطلوب: حركة واحدة حاسمة.","The honesty gate: your table holds a row excluded for a slow movement, for the charge leaks during a slow movement and the throw falls short of its value. What is required: one decisive movement.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لتكرار تياره وحركته، فالنقطة الواحدة لا تتكرر على الخط. المطلوب: تيارات مختلفة من الواطي إلى العالي.","The honesty gate: your table holds a row excluded for repeating its current and movement, for one point does not repeat on the line. What is required: different currents from low to high.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("النقطة ","Point ")}${AR(pi+1)}${T(": تيار "," : current ")}${sc3Fmt2(p.I)} A${T(" وقفزة "," and throw ")}${sc3Fmt2(p.theta)} div (${p.mode==="flip"?T("قلب","flip"):T("سحب","withdrawal")})</span><b dir="ltr">B = kθR/(${sc3Factor(p.mode)}NA) = ${sc3Fmt2(p.B)} mT</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">points n = ${ex.n}, ΣI² = ${sc3Fmt2(ex.sumXX)}, Σ(I·B) = ${sc3Fmt2(ex.sumXY)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("ميل خط أفضل مطابقة من نقطة الأصل","The slope of the best fit line through the origin")}</span><b dir="ltr">slope = Σ(I·B) / ΣI² = ${ex.slope.toFixed(4)} mT/A</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض: الميل = μ₀n ومنه μ₀ = الميل ÷ (1000n) بعدد اللفات المعلن","Substituting: slope = mu0 n, so mu0 = slope/(1000 n) with the stated turns density")}</span><b dir="ltr">μ₀ = ${(ex.slope*10000/sd.n).toFixed(3)} ×10⁻⁷ H/m</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("القيمة المقبولة لثابت النفاذية ونسبة خطأ مستخرجك عنها","The accepted permeability constant and the percentage error of your extraction against it")}</span><b dir="ltr">μ₀ accepted = 12.566 ×10⁻⁷ H/m (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="sc3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=sc3Extract(s2.rows,s2);
    return T("الملف ","Solenoid ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه μ₀n = ","complete, its extraction mu0 n = ")+e2.slope.toFixed(3)+T(" mT/A بخطأ "," mT/A with an error of ")+e2.err.toFixed(2)+"%":T("تيارات محسوبة ","counted currents ")+e2.gates.distinct+"/"+LAB_SC3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#sc3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:80,rows:smp.rows.filter(r=>r.counted).map(r=>[r.I,r.B]),
      cols:{I:["التيار I (A)","Current I (A)"],B:["كثافة الفيض B (mT)","Flux density B (mT)"]},
      meta:{solenoid:smp.key,runs:ex.n,slope:+ex.slope.toFixed(4),mu0nExt:+ex.slope.toFixed(4)},
      graph:{pts:ex.pts.map(p=>[+p.I.toFixed(2),+p.B.toFixed(2)])},
      result:{sym:"μ₀",value:+(ex.slope*10000/sd.n).toFixed(3),unit:"×10⁻⁷ H/m",accepted:12.566,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست كثافة الفيض داخل "+sd.nameAr+" بملف بحث: ضبطت التيار بمقبضه وقلبت الملف وسحبته بيدك في حركات حاسمة وقرأت قفزة الجلفانومتر الباليستي، فكل قفزة شحنة هي تغير الفيض المرتبط على المقاومة الكلية. رسمت B ضد I فجاءت نقاطك على خط من نقطة الأصل ميله "+ex.slope.toFixed(4)+" mT/A، وهو μ₀n نفسه، ضد النظري "+ex.acc.toFixed(4)+" mT/A بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: الفيض المرتبط يتغير بمقدار معلوم في الحركة المعلومة، فالشحنة العابرة تقيس المجال نفسه، والقلب ضعف السحب لأنه يعكس الفيض لا يلغيه فقط.",
      "You measured the flux density inside the "+sd.nameEn.toLowerCase()+" solenoid with a search coil: you set the current with its knob, flipped and withdrew the coil by hand in decisive movements and read the ballistic galvanometer throw, each throw being a charge equal to the change of flux linkage over the total resistance. You plotted B against I and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+" mT/A, mu0 n itself, against the theoretical "+ex.acc.toFixed(4)+" mT/A, an error of "+ex.err.toFixed(2)+" percent. The lesson: the flux linkage changes by a known amount in a known movement, so the charge that passes measures the field itself, and flipping is twice withdrawing because it reverses the flux rather than merely removing it.");
    completeExp(session.exp,score,explain);
    if(session._sc3Paint)session._sc3Paint();
  };
}
/* ---------- Exp 80 registration glue ---------- */
LAB_BENCH_BUILDERS[80]=buildSc3Bench;
window.ORB_LAB_80={meta:{id:80,engine:"1.0"},
  mount:function(session){return buildSc3Bench(session);},
  paintData:function(session){return paintSc3Data(session);},
  extract:sc3Extract,scene:sc3SceneInner,smp:sc3Smp,
  state:sc3StateOf,SC:LAB_SC3,genSamples:sc3GenSamples,
  iDisp:sc3Idisp,throwDisp:sc3ThrowDisp};
