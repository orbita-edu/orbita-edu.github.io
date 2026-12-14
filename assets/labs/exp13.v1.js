/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 13 (the magnetic field
   around a straight wire, Magnetism Specialty Batch 1 conversion
   to the optics standard). A compass stands beside a long vertical
   wire at a stated distance r where the wire's field is horizontal
   and perpendicular to the horizontal component Bh of the Earth's
   field, so tan(theta) = mu0 I / (2 pi r Bh). The student sets the
   current at eight rheostat detents (0.4 to 3.2 A), reads the
   ammeter (0.02 A) and the compass protractor (1 degree), records
   at least six distinct currents spanning 2.0 A with at least one
   reversed-current row, and extracts Bh from the slope of tan(theta)
   against I through the origin. Three compass distances (1.0, 1.5,
   2.0 cm) are the samples; each keeps its own rows and extraction,
   completing one is enough, and Bh (drawn 24.0 to 30.0 uT per
   session, the same for every distance) stays hidden until the
   extraction. Aim audit (2026-12-11): the shipped bench already
   asked six currents plus a reversed row at one fixed distance;
   the redesign authorised for this batch makes the distance a
   sample axis so the 1/r factor is tested, not just stated, and
   widens the current span to eight detents. Constants honest:
   mu0 = 4 pi x 10^-7. Per-session seeded scatter at instrument
   granularity: the ammeter reading carries orbScatter amp 0.008 A
   on its 0.02 A grid and the needle angle orbScatter amp 0.35
   degrees on its 1 degree grid, so no two students record
   identical stamped readings while the extraction stays inside
   tolerance (200-seed audit). Registration:
   LAB_BENCH_BUILDERS[13] = buildWf3Bench and window.ORB_LAB_13.
   Descriptor, theory and quiz stay in index.html; the fs13 shell
   reads this module at run time. Apparatus drawn with
   ORB_MAG_KIT; samples in the dock popover only, power, direction
   and current stations in the glass side menu, rocker, rheostat
   wiper, bridge switch and step pads in the scene as the same
   hand controls. No in-scene panels or permanent text: values
   live on the instruments, the dock, the menu and the drawers.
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
/* ---------- Exp 13 constants and the tangent physics ---------- */
const LAB_WF3={
  MU0:4*Math.PI*1e-7,
  DETENTS:[0.4,0.8,1.2,1.6,2.0,2.4,2.8,3.2],
  NEED:6,SPAN:2.0,MAXROWS:24,
  SAMPLES:[
    {key:"r10",r:0.010,nameAr:"بعد البوصلة 1.0 cm",nameEn:"Compass distance 1.0 cm"},
    {key:"r15",r:0.015,nameAr:"بعد البوصلة 1.5 cm",nameEn:"Compass distance 1.5 cm"},
    {key:"r20",r:0.020,nameAr:"بعد البوصلة 2.0 cm",nameEn:"Compass distance 2.0 cm"}
  ]
};
function wf3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function wf3Fmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
function wf3GenSamples(){
  const Bh=ri(240,300)/10;
  return LAB_WF3.SAMPLES.map((def,i)=>({key:def.key,ix0:i,r:def.r,Bh:Bh,rows:[]}));
}
function wf3Smp(b){return b.samples[b.ix];}
/* Standing instrument readings: ammeter on its 0.02 A grid and
   needle magnitude on its 1 degree grid, each with the seeded
   scatter of this sample, detent and direction. */
function wf3Idisp(b,sm){
  if(!b.power)return 0;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("wf13i:"+sm.key+":"+b.det,0.008):0;
  return Math.round((LAB_WF3.DETENTS[b.det]+sc)*50)/50;
}
function wf3ThetaTrue(I,sm){
  return Math.atan(LAB_WF3.MU0*I/(2*Math.PI*sm.r*sm.Bh*1e-6))*180/Math.PI;
}
function wf3ThetaDisp(b,sm){
  if(!b.power)return 0;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("wf13t:"+sm.key+":"+b.det+":"+(b.rev?1:0),0.35):0;
  return Math.max(1,Math.round(wf3ThetaTrue(LAB_WF3.DETENTS[b.det],sm)+sc));
}
function wf3NextDet(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.det);
  for(const d of [0,2,4,6,7,1,3,5])if(counted.indexOf(d)<0)return d;
  return 7;
}
function wf3State(b,sm){
  return {power:!!b.power,rev:!!b.rev,det:b.det,
    I:wf3Idisp(b,sm),theta:wf3ThetaDisp(b,sm),
    nextDet:wf3NextDet(sm)};
}
/* The extraction, pure: counted rows, fit of tan(theta) against I
   through the origin, Bh = mu0 / (2 pi r slope). Opens with six
   distinct counted currents spanning 2.0 A and one reversed row. */
function wf3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={det:r.det,I:r.I,th:r.th,rev:r.rev,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const pts=counted.map(r=>({det:r.det,I:r.I,th:r.th,rev:r.rev,
    tan:Math.tan(r.th*Math.PI/180)})).sort((a,b2)=>a.I-b2.I);
  const distinct=new Set(pts.map(p=>p.det)).size;
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.I))
    -Math.min.apply(null,pts.map(p=>p.I)):0;
  const gates={counted:counted.length,distinct:distinct,need:LAB_WF3.NEED,
    span:span,hasRev:pts.some(p=>p.rev),
    repeat:excluded.some(r=>r.cause==="repeat")};
  if(distinct<LAB_WF3.NEED||span<LAB_WF3.SPAN||!gates.hasRev)
    return {ok:false,pts:pts,excluded:excluded,gates:gates};
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=p.I*p.I;sxy+=p.I*p.tan;});
  const slope=sxy/sxx;
  const Bh=LAB_WF3.MU0/(2*Math.PI*sm.r*slope)*1e6;
  const err=Math.abs(Bh-sm.Bh)/sm.Bh*100;
  return {ok:true,pts:pts,excluded:excluded,gates:gates,n:pts.length,
    sumXX:sxx,sumXY:sxy,slope:slope,Bh:Bh,err:err};
}
function wf3StateOf(b,sm){return wf3State(b,sm);}
/* ---------- Exp 13 scene geometry (720 x 500) ---------- */
const WF3G={compass:{cx:248,cy:208,r:80},wire:{x:438,y1:92,y2:336},
  psu:{x:22,y:248,w:182,h:142},ammeter:{cx:622,cy:142,r:60},
  bridge:{cx:622,cy:298},rheo:{x:212,y:428,w:296},
  pads:{y:426,h:40,minus:{x:146,w:46},plus:{x:528,w:46}}};
function wf3SceneInner(b){
  const MK=window.ORB_MAG_KIT,sm=wf3Smp(b),sd=LAB_WF3.SAMPLES[sm.ix0];
  const st=wf3State(b,sm);
  const frac=b.det/(LAB_WF3.DETENTS.length-1);
  const detFracs=LAB_WF3.DETENTS.map((d,i)=>i/(LAB_WF3.DETENTS.length-1));
  return MK.defs("wf3")+MK.room({p:"wf3"})
   +MK.cable({pts:[[WF3G.psu.x+34,WF3G.psu.y+WF3G.psu.h-36],[56,446],[WF3G.rheo.x-14,446]]})
   +MK.cable({pts:[[WF3G.rheo.x+WF3G.rheo.w+14,446],[WF3G.wire.x,446],[WF3G.wire.x,WF3G.wire.y2+26]]})
   +MK.cable({pts:[[WF3G.wire.x,WF3G.wire.y1-26],[WF3G.wire.x,64],[WF3G.ammeter.cx,64],[WF3G.ammeter.cx,WF3G.ammeter.cy-WF3G.ammeter.r-8]]})
   +MK.cable({pts:[[WF3G.ammeter.cx,WF3G.ammeter.cy+WF3G.ammeter.r+8],[WF3G.bridge.cx,WF3G.bridge.cy-30]]})
   +MK.cable({pts:[[WF3G.bridge.cx-56,WF3G.bridge.cy+8],[WF3G.psu.x+WF3G.psu.w+18,WF3G.bridge.cy+8],[WF3G.psu.x+WF3G.psu.w+18,WF3G.psu.y+WF3G.psu.h-36],[WF3G.psu.x+74,WF3G.psu.y+WF3G.psu.h-36]]})
   +MK.compass({p:"wf3",cx:WF3G.compass.cx,cy:WF3G.compass.cy,r:WF3G.compass.r,
      angleDeg:b.power?(b.rev?st.theta:-st.theta):0})
   +MK.plate({x:WF3G.compass.cx,y:WF3G.compass.cy+WF3G.compass.r+30,w:128,
      label:"r = "+(sm.r*100).toFixed(1)+" cm"})
   +MK.straightWire({p:"wf3",x:WF3G.wire.x,y1:WF3G.wire.y1,y2:WF3G.wire.y2,
      on:b.power,dir:b.rev?-1:1,label:T("السلك المستقيم","STRAIGHT WIRE"),labelW:118})
   +MK.psu({p:"wf3",x:WF3G.psu.x,y:WF3G.psu.y,w:WF3G.psu.w,h:WF3G.psu.h,
      on:b.power,label:T("مصدر التيار","DC SUPPLY")})
   +MK.dialMeter({p:"wf3",cx:WF3G.ammeter.cx,cy:WF3G.ammeter.cy,r:WF3G.ammeter.r,
      value:st.I,min:0,max:4,major:8,fmt:v=>v.toFixed(1),
      label:T("الأميتر","AMMETER"),unit:"A"})
   +MK.bridgeSwitch({p:"wf3",cx:WF3G.bridge.cx,cy:WF3G.bridge.cy,rev:b.rev,
      labelF:T("أمامي","FWD"),labelR:T("عكسي","REV")})
   +MK.rheostat({p:"wf3",x:WF3G.rheo.x,y:WF3G.rheo.y,w:WF3G.rheo.w,frac:frac,
      detents:detFracs,label:T("الريوستات: اسحب الممسحة","RHEOSTAT: DRAG WIPER"),labelW:170})
   +MK.pads({p:"wf3",minus:{x:WF3G.pads.minus.x,y:WF3G.pads.y,w:WF3G.pads.minus.w,h:WF3G.pads.h},
      plus:{x:WF3G.pads.plus.x,y:WF3G.pads.y,w:WF3G.pads.plus.w,h:WF3G.pads.h}});
}
function buildWf3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=wf3GenSamples();
    b.ix=1;b.power=true;b.det=3;b.rev=false;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="wf3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="wf3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مجال السلك: اسحب ممسحة الريوستات بين مواضعها الثمانية أو وسادتي الخطوة، والمس مفتاح طاقة المصدر وجسر عكس التيار، وبدّل أبعاد البوصلة من قائمة العينات في الدوك، والأسهم تضبط التيار","The wire-field workspace: drag the rheostat wiper between its eight detents or use its step pads, tap the supply rocker and the reversing bridge, switch compass distances from the dock sample popover, and the arrow keys set the current")}"><svg id="wf3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة واقعية: بوصلة بمنقلة درجات بجانب سلك مستقيم عمودي ومصدر تيار وريوستات وأميتر ومفتاح عكس تيار","A realistic bench: a compass with a degree protractor beside a vertical straight wire, a DC supply, a rheostat, an ammeter and a reversing switch")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="wf3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="wf3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs13-ctl" id="wf3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="wf3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="wf3Hint"></p>
   <div id="wf3TblPanel" style="display:none"></div>
   <div id="wf3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#wf3Hint"),svg=q("#wf3Svg");
  const smp=()=>wf3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=wf3SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_WF3.SAMPLES[sm.ix0],ex=wf3Extract(sm.rows,sm),st=wf3State(b,sm);
    const done=b.samples.filter(s2=>wf3Extract(s2.rows,s2).ok).length;
    const tb=q("#wf3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#wf3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل القراءة","Record the reading");
    const ro=q("#wf3Readout");
    if(ro)ro.textContent="r = "+(sm.r*100).toFixed(1)+" cm · "+T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#wf3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id13=T(sd.nameAr,sd.nameEn)+" ("+(b.ix+1)+"/3)";
        const rec13=T("اتسجل: ","Recorded: ")+sm.rows.length
          +T(" صفوف · تيارات محسوبة "," rows · counted currents ")
          +ex.gates.distinct+T(" من "," of ")+LAB_WF3.NEED
          +T(" · مدى التيار "," · current span ")+wf3Fmt2(ex.gates.span)+" A / "+wf3Fmt2(LAB_WF3.SPAN)+" A"
          +(ex.gates.hasRev?T(" · صف عكسي محسوب"," · a reversed row is counted"):T(" · لا صف عكسي بعد"," · no reversed row yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · أبعاد مكتملة "," · completed distances ")+done+"/3.";
        let step13,nxt13;
        if(!b.power){
          step13=T("الخطوة: ","Step: ")+id13+T(": المصدر مطفأ فلا تيار في السلك والإبرة على الشمال والأميتر على الصفر، والتسجيل مرفوض الآن.",": the supply is off, so there is no current in the wire, the needle stands at north and the ammeter at zero, and recording is refused now.");
          nxt13=T("شغّل المصدر من مفاتيح المنصة في القائمة الجانبية أو مفتاحه في المشهد، ثم اقرأ وسجّل.","Switch the supply on at the bench switches in the side menu or its rocker in the scene, then read and record.");
        }else if(ex.ok){
          step13=T("الخطوة: ","Step: ")+id13+T(": ستة تيارات محسوبة بمدى واسع وصف عكسي والاستخراج مفتوح.",": six counted currents over a wide span with a reversed row, and the extraction is open.");
          nxt13=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس تيارًا آخر لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another current to strengthen the slope.");
        }else{
          step13=T("الخطوة: ","Step: ")+id13+T(": التيار على الأميتر "+(b.rev?"عكسي":"أمامي")+" والإبرة منحرفة على المنقلة عن الشمال نحو "+(b.rev?"الشرق":"الغرب")+".",": the current on the ammeter "+(b.rev?"reversed":"forward")+" and the needle deflects on the protractor from north toward the "+(b.rev?"east":"west")+".");
          nxt13=T("اقرأ الأميتر ومنقلة البوصلة وسجّل الصف، ثم انتقل إلى التيار التالي المقترح "+wf3Fmt2(LAB_WF3.DETENTS[st.nextDet])+" A"+(ex.gates.hasRev?".":" واقلب جسر العكس لصف عكسي واحد على الأقل."),"Read the ammeter and the compass protractor and record the row, then move to the next suggested current "+wf3Fmt2(LAB_WF3.DETENTS[st.nextDet])+" A"+(ex.gates.hasRev?".":" and flip the reversing bridge for at least one reversed row."));
        }
        stx.textContent=step13+"\n"+rec13+"\n"+T("اللي جاي: ","Next: ")+nxt13;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintWf3Data(session);};
  session._wf3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sd=LAB_WF3.SAMPLES[smp().ix0];
    hint.textContent=T("حرّكت البوصلة إلى "+sd.nameAr+": صفوفها محفوظة كما تركتها، وبيانات الأبعاد الأخرى محفوظة ولا تتداخل أبدًا.",
      "You moved the compass to "+sd.nameEn+": its rows are preserved exactly as you left them, and the data of the other distances are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const setDet=d=>{
    const nd=Math.max(0,Math.min(LAB_WF3.DETENTS.length-1,Math.round(d)));
    if(nd===b.det){paintAll();return;}
    b.det=nd;paintAll();
    const st=wf3State(b,smp());
    hint.textContent=b.power
      ?T("حرّكت ممسحة الريوستات بيدك: التيار على الأميتر والإبرة منحرفة على المنقلة. اقرأ الأداتين وسجّل الصف.","You moved the rheostat wiper by hand: the current on the ammeter and the needle deflects on the protractor. Read the two instruments and record the row.")
      :T("حرّكت ممسحة الريوستات والمصدر مطفأ: لا تيار في السلك بعد. شغّل المصدر لتقرأ التيار والانحراف.","You moved the rheostat wiper with the supply off: there is no current in the wire yet. Switch the supply on to read the current and the deflection.");
  };
  const togglePower=()=>{
    b.power=!b.power;paintAll();
    const st=wf3State(b,smp());
    hint.textContent=b.power
      ?T("يعمل المصدر: تيار على الأميتر في السلك فانحرفت الإبرة على التدريج عن الشمال. اقرأ الأميتر والمنقلة وسجّل.","The supply is on: the current on the ammeter deflects the needle on the protractor from north. Read the ammeter and protractor and record.")
      :T("أطفأت المصدر: انقطع التيار فعادت الإبرة إلى الشمال والأميتر إلى الصفر، ولا تسجيل والمصدر مطفأ.","You switched the supply off: the current stopped, the needle returned to north and the ammeter to zero, and there is no recording with the supply off.");
  };
  const toggleRev=()=>{
    b.rev=!b.rev;paintAll();
    const st=wf3State(b,smp());
    hint.textContent=b.power
      ?T("قلبت جسر عكس التيار بيدك: انعكس التيار في السلك فانحرفت الإبرة إلى الجانب المقابل بالزاوية نفسها على التدريج وبقيت قراءة الأميتر كما هي. سجّل صفًا عكسيًا يتحقق من التماثل: الزاوية نفسها على الجانب المقابل.","You flipped the reversing bridge by hand: the current in the wire reversed, the needle deflects to the opposite side by the same angle on the protractor and the ammeter reading unchanged. Record a reversed row to check the symmetry: the same angle on the opposite side.")
      :T("قلبت جسر عكس التيار والمصدر مطفأ: سيجري التيار عكسيًا عند التشغيل وتنحرف الإبرة إلى الجانب المقابل.","You flipped the reversing bridge with the supply off: the current will run reversed when you switch on and the needle will deflect to the opposite side.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_WF3.SAMPLES[sm.ix0],ex=wf3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة المصدر","Supply power"),sub:b.power?T("يعمل","ON"):T("مطفأ","OFF"),on:b.power},
         {label:T("اتجاه التيار","Current direction"),sub:b.rev?T("عكسي","Reverse"):T("أمامي","Forward"),on:b.rev}],
       pick:i=>{if(session.finished)return;if(i===0)togglePower();else toggleRev();}},
      {title:T("تيار الريوستات","Rheostat current"),
       options:LAB_WF3.DETENTS.map((d,i)=>({label:wf3Fmt2(d)+" A",
         sub:i===b.det?T("التيار الآن","Current now"):(ex.pts.some(p=>p.det===i)?T("محسوب في جدولك","Counted in your table"):T("لم يُقَس بعد","Not measured yet")),
         on:i===b.det})),
       pick:i=>{if(!session.finished)setDet(i);}},
      {title:T("البعد قيد القياس","Distance in use"),
       lines:[T(sd.nameAr,sd.nameEn),
         T("تيارات محسوبة ","Counted currents ")+ex.gates.distinct+"/"+LAB_WF3.NEED,
         ex.gates.hasRev?T("صف عكسي محسوب","A reversed row is counted"):T("لا صف عكسي بعد","No reversed row yet")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#wf3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#wf3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),RH=WF3G.rheo,PD=WF3G.pads;
    if(p.y>=RH.y-46&&p.y<=RH.y+34&&p.x>=RH.x-20&&p.x<=RH.x+RH.w+20){
      drag={id:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      setDet(Math.round((p.x-RH.x)/RH.w*(LAB_WF3.DETENTS.length-1)));
      e.preventDefault();return;
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){setDet(b.det-1);return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){setDet(b.det+1);return;}
    if(Math.hypot(p.x-(WF3G.psu.x+WF3G.psu.w-38),p.y-(WF3G.psu.y+WF3G.psu.h-36))<40){togglePower();e.preventDefault();return;}
    if(Math.abs(p.x-WF3G.bridge.cx)<=60&&Math.abs(p.y-WF3G.bridge.cy)<=44){toggleRev();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e),RH=WF3G.rheo;
    setDet(Math.round((p.x-RH.x)/RH.w*(LAB_WF3.DETENTS.length-1)));
  });
  const endDrag=e=>{if(drag&&e.pointerId===drag.id)drag=null;};
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#wf3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setDet(b.det+1);}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setDet(b.det-1);}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleRev();}
  });
  q("#wf3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=wf3State(b,sm);
    if(!b.power){
      hint.textContent=T("التسجيل مرفوض الآن: المصدر مطفأ فلا تيار في السلك ولا انحراف يُقاس، وأي صف الآن بلا مجال سلك ويُفسد خطك. شغّل المصدر بمفتاحه أو من القائمة الجانبية ثم اقرأ وسجّل.",
        "Recording is refused now: the supply is off, so there is no current in the wire and no deflection to measure, and any row now carries no wire field and would spoil your line. Switch the supply on with its rocker or from the side menu, then read and record.");
      return;
    }
    if(sm.rows.length>=LAB_WF3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف هذا البعد: أكمل من الرسم والاستخراج أو احذف صفًا من جدوله.","You reached the maximum number of rows for this distance: continue from the graph and extraction, or delete a row from its table.");return;}
    typeRec([
      {title:"Current I",unit:"A",min:0,max:4,_true:st.I,
       hint:T("اقرأ الأميتر واكتب التيار بنفسك.","Read the ammeter and type the current yourself.")},
      {title:"Deflection θ",unit:"°",min:0,max:89,_true:st.theta,
       hint:T("اقرأ انحراف الإبرة على منقلة البوصلة واكتبه بنفسك؛ يتسجل كما كتبته.","Read the needle deflection on the compass protractor and type it yourself; recorded as typed.")}],
    function(vals){
    const Iv=vals[0],thv=vals[1];
    const cause=sm.rows.some(r=>r.counted&&r.det===b.det&&r.rev===b.rev)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({det:b.det,I:Iv,th:thv,rev:b.rev,counted:!cause,cause:cause});
    if(cause)hint.textContent=T("سجّلت الصف "+rowN+" لهذا البعد، لكنه مستبعد من الاستخراج: التيار "+wf3Fmt2(Iv)+" A في الاتجاه نفسه محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: تيارات مختلفة بمدى واسع، والتيار التالي المقترح "+wf3Fmt2(LAB_WF3.DETENTS[wf3NextDet(sm)])+" A.",
      "You recorded row "+rowN+" for this distance, but it is excluded from the extraction: the current "+wf3Fmt2(Iv)+" A in the same direction is already counted in your table, and repeating it adds no new point to the line. What is required: different currents over a wide span, the next suggested being "+wf3Fmt2(LAB_WF3.DETENTS[wf3NextDet(sm)])+" A.");
    else hint.textContent=T("سجّلت الصف "+rowN+" لهذا البعد: التيار "+wf3Fmt2(Iv)+" A "+(b.rev?"عكسي":"أمامي")+" وانحراف الإبرة "+thv+"° فظلّها "+wf3Fmt3(Math.tan(thv*Math.PI/180))+"، وهو محسوب في الاستخراج. التيار التالي المقترح "+wf3Fmt2(LAB_WF3.DETENTS[wf3NextDet(sm)])+" A.",
      "You recorded row "+rowN+" for this distance: current "+wf3Fmt2(Iv)+" A "+(b.rev?"reversed":"forward")+" and needle deflection "+thv+"°, whose tangent is "+wf3Fmt3(Math.tan(thv*Math.PI/180))+", and it counts in the extraction. The next current suggested is "+wf3Fmt2(LAB_WF3.DETENTS[wf3NextDet(sm)])+" A.");
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 13 readings table, graph and extraction ---------- */
function paintWf3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#wf3TblPanel"),pD=stage.querySelector("#wf3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=wf3Smp(b),sd=LAB_WF3.SAMPLES[smp.ix0];
  const ex=wf3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="repeat"
    ?T("مستبعد: تيار واتجاه محسوبان من قبل","Excluded: a current and direction already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,"the "+sd.nameEn.toLowerCase())}</b>${T(" · ظل الانحراف يتناسب مع التيار عند بعد ثابت"," · the tangent of the deflection is proportional to the current at a fixed distance")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("التيار I (A)","Current I (A)")}</th><th>${T("الانحراف θ (°)","Deflection θ (°)")}</th><th>tan θ</th><th>${T("الاتجاه","Direction")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${wf3Fmt2(r.I)}</td><td dir="ltr">${r.th}</td><td dir="ltr">${wf3Fmt3(Math.tan(r.th*Math.PI/180))}</td><td>${r.rev?T("عكسي","Reverse"):T("أمامي","Forward")}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delwf3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="wf3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذا البعد والبدء من جديد","Clear all rows of this distance and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delwf3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delwf3,1);if(session._wf3Paint)session._wf3Paint();});
  const clr=pT.querySelector("#wf3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];if(session._wf3Paint)session._wf3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : ظل الانحراف ضد التيار، والمركبة الأفقية لمجال الأرض من ميل الخط"," : the tangent of the deflection against the current, and the horizontal component of the Earth's field from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.I,y:p.tan})),{prefix:"wf3G",
    aria:T("رسم ظل الانحراف ضد التيار من صفوفك","Graph of the tangent of the deflection against the current from your rows"),
    xTitle:T("التيار I (A)","Current I (A)"),
    yTitle:"tan θ",
    xMin:0,yMin:0,xMax:3.5,yMax:3,fit:fit,
    xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ستة تيارات محسوبة مختلفة بمدى 2.0 A على الأقل وبينها صف عكسي: تياراتك المحسوبة الآن ","The extraction opens after six different counted currents spanning at least 2.0 A with a reversed row among them: your counted currents now are ")}${AR(g.distinct)}${T(" ومداها "," with a span of ")}${wf3Fmt2(g.span)} A${g.hasRev?T(" وبينها صف عكسي"," and a reversed row among them"):T(" ولا صف عكسي بينها بعد"," and no reversed row among them yet")}${T(". أكمل القياس عند تيارات ناقصة موزعة على المدى كله حتى يثبت ميل الخط.",". Complete the measurement at the missing currents, spread over the whole range, so the slope of the line is pinned down.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لتكرار تياره واتجاهه، فالتيار الواحد يعطي نقطة واحدة على الخط وتكراره لا يوسّع المدى. المطلوب: تيارات مختلفة من الواطي إلى العالي.","The honesty gate: your table holds a row excluded for repeating its current and direction, for one current gives one point on the line and repeating it does not widen the span. What is required: different currents from low to high.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("النقطة ","Point ")}${AR(pi+1)}${T(": تيار "," : current ")}${wf3Fmt2(p.I)} A${T(" وانحراف "," and deflection ")}${p.th}°</span><b dir="ltr">I·tanθ = ${wf3Fmt3(p.I*p.tan)}, I² = ${wf3Fmt3(p.I*p.I)}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">n = ${ex.n}, ΣI² = ${wf3Fmt3(ex.sumXX)}, Σ(I·tanθ) = ${wf3Fmt3(ex.sumXY)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("ميل خط أفضل مطابقة من نقطة الأصل","The slope of the best fit line through the origin")}</span><b dir="ltr">slope = Σ(I·tanθ) / ΣI² = ${ex.slope.toFixed(4)} /A</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض: المركبة الأفقية من الميل والبعد المعلن","Substituting: the horizontal component from the slope and the stated distance")}</span><b dir="ltr">Bh = μ₀/(2π r · slope) = 2×10⁻⁷ / (${smp.r.toFixed(3)} × ${ex.slope.toFixed(4)}) = ${ex.Bh.toFixed(2)} µT</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("القيمة الحقيقية لمركبة الأرض الأفقية في جلستك ونسبة خطأ مستخرجك عنها","The true horizontal component in your session and the percentage error of your extraction against it")}</span><b dir="ltr">Bh true = ${smp.Bh.toFixed(1)} µT (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="wf3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=wf3Extract(s2.rows,s2);
    return T("البعد ","Distance ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه Bh = ","complete, its extraction Bh = ")+e2.Bh.toFixed(2)+" µT"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("تيارات محسوبة ","counted currents ")+e2.gates.distinct+"/"+LAB_WF3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#wf3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:13,rows:smp.rows.filter(r=>r.counted).map(r=>[r.I,r.th,r.rev?1:0]),
      cols:{I:["التيار I (A)","Current I (A)"],th:["الانحراف θ (°)","Deflection θ (°)"],rev:["عكسي","Reversed"]},
      meta:{r:smp.r,runs:ex.n,slope:+ex.slope.toFixed(4),bhExt:+ex.Bh.toFixed(2)},
      graph:{pts:ex.pts.map(p=>[+p.I.toFixed(2),+p.tan.toFixed(3)])},
      result:{sym:"Bh",value:+ex.Bh.toFixed(2),unit:"µT",accepted:smp.Bh,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست المركبة الأفقية لمجال الأرض على "+sd.nameAr+": مرّرت تيارات متباعدة في السلك المستقيم وقرأت التيار على الأميتر وانحراف الإبرة على منقلة البوصلة، وقلبت التيار لصف عكسي يتحقق من التماثل، الزاوية نفسها على الجانب المقابل. رسمت tan θ ضد I فجاءت نقاطك على خط من نقطة الأصل ميله "+ex.slope.toFixed(4)+" لكل أمبير، وعوّضت Bh = μ₀/(2π r · slope) فخرج مستخرجك "+ex.Bh.toFixed(2)+" µT ضد الحقيقي "+smp.Bh.toFixed(1)+" µT بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: إبرة البوصلة تقرأ محصلة مجالين متعامدين، فظل انحرافها ميزان دقيق لنسبة مجال السلك إلى مجال الأرض.",
      "You measured the horizontal component of the Earth's field at "+sd.nameEn+": you passed well-spread currents through the straight wire and read the current on the ammeter and the needle deflection on the compass protractor, reversing the current for a reversed row that checks the symmetry, the same angle on the opposite side. You plotted tan theta against I and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+" per ampere, and substituting Bh = mu0/(2 pi r slope) gave your extracted "+ex.Bh.toFixed(2)+" uT against the true "+smp.Bh.toFixed(1)+" uT, an error of "+ex.err.toFixed(2)+" percent. The lesson: the compass needle reads the resultant of two perpendicular fields, so the tangent of its deflection is a precise balance of the wire's field against the Earth's.");
    completeExp(session.exp,score,explain);
    if(session._wf3Paint)session._wf3Paint();
  };
}
/* ---------- Exp 13 registration glue ---------- */
LAB_BENCH_BUILDERS[13]=buildWf3Bench;
window.ORB_LAB_13={meta:{id:13,engine:"1.0"},
  mount:function(session){return buildWf3Bench(session);},
  paintData:function(session){return paintWf3Data(session);},
  extract:wf3Extract,scene:wf3SceneInner,smp:wf3Smp,
  state:wf3StateOf,WF:LAB_WF3,genSamples:wf3GenSamples,
  idisp:wf3Idisp,thetaDisp:wf3ThetaDisp};
