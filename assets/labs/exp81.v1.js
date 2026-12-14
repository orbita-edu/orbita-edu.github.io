/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 81 (mapping the field
   of a solenoid along its axis, Magnetism Specialty Batch 2
   conversion to the optics standard). A Hall probe on a carriage
   slides by hand along the axis of a finite solenoid of stated
   length 50 cm and radius 4 cm, inside and beyond both end
   faces, on a centimetre ruler whose zero is the centre. The
   axial factor of the finite solenoid,
   f(x) = [ (h-x)/sqrt(R^2+(h-x)^2) + (h+x)/sqrt(R^2+(h+x)^2) ] / 2
   with h = 25 cm, carries the whole shape: B(x) = mu0 n I f(x),
   nearly flat at the centre, about half at the end faces, and
   falling away outside. The student records at least eight
   distinct positions including the centre, both end faces and
   a position outside, plots B/I against f(x) and extracts
   mu0 n from the slope of the line through the origin, then
   reads the end-to-centre ratio from their own normalised rows
   against the theoretical 0.505. Tilting the probe measures
   only the cosine share of the field, and measuring before the
   current has settled after a change reads the ramping current;
   both rows are excluded by name, and recording with the supply
   off is refused by name. Three solenoids are the samples
   (n = 800, 1000 and 1200 turns per metre, stated on the
   bench), each with its own rows; completing one is enough.
   Aim audit (2026-12-11): the shipped bench already mapped the
   axis and compared centre and end values; the redesign
   authorised for this batch makes the solenoid the sample
   axis, extracts mu0 n from a slope over the whole map instead
   of single readings, and names the tilt and settling gates.
   Constants honest: mu0 = 4 pi x 10^-7, length 0.50 m, radius
   0.04 m, end ratio 0.5047 from the full formula. Per-session
   seeded scatter at instrument granularity: the Hall meter
   carries orbScatter amp 0.004 relative on its 0.001 mT grid,
   so no two students record identical stamped readings while
   the extraction stays inside tolerance (200-seed audit, worst
   slope error 0.33 percent).
   Registration: LAB_BENCH_BUILDERS[81] = buildSm3Bench and
   window.ORB_LAB_81. Descriptor, theory and quiz stay in
   index.html; the fs81 shell reads this module at run time.
   Apparatus drawn with ORB_MAG_KIT; samples in the dock popover
   only, power, tilt and current stations in the glass side
   menu, rocker, tilt knob, current knob, pads and the probe
   carriage itself in the scene as the same hand controls. No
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
/* ---------- Exp 81 constants and the finite-solenoid physics ---------- */
const LAB_SM3={
  MU0:4*Math.PI*1e-7,
  CURR:[1,1.5,2,2.5,3],
  NEED:8,SPAN:55,MAXROWS:28,
  LEN:50,RAD:4,XMAX:35,XEND:25,
  SETTLE_MS:2500,TAU_MS:500,TILTS:[0,30,45],
  SAMPLES:[
    {key:"n800",n:800,nameAr:"ملف لولبي أ · n = 800 /m",nameEn:"Solenoid A · n = 800 /m"},
    {key:"n1000",n:1000,nameAr:"ملف لولبي ب · n = 1000 /m",nameEn:"Solenoid B · n = 1000 /m"},
    {key:"n1200",n:1200,nameAr:"ملف لولبي ج · n = 1200 /m",nameEn:"Solenoid C · n = 1200 /m"}
  ]
};
function sm3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function sm3Fmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
function sm3GenSamples(){
  return LAB_SM3.SAMPLES.map((def,i)=>({key:def.key,ix0:i,n:def.n,rows:[]}));
}
function sm3Smp(b){return b.samples[b.ix];}
/* Axial factor of the finite solenoid, x in cm from the centre. */
function sm3Factor(x){
  const h=LAB_SM3.LEN/2,R=LAB_SM3.RAD,a=h-x,b2=h+x;
  return (a/Math.sqrt(R*R+a*a)+b2/Math.sqrt(R*R+b2*b2))/2;
}
function sm3EndRatio(){return sm3Factor(LAB_SM3.XEND)/sm3Factor(0);}
function sm3Ieff(b,now){
  if(!b.power)return 0;
  if(!b.changeT)return LAB_SM3.CURR[b.ist];
  const dt=now-b.changeT;
  if(dt>=LAB_SM3.SETTLE_MS)return LAB_SM3.CURR[b.ist];
  return b.Iprev+(LAB_SM3.CURR[b.ist]-b.Iprev)
    *(1-Math.exp(-dt/LAB_SM3.TAU_MS));
}
function sm3Unsettled(b,now){
  return !!b.power&&!!b.changeT&&(now-b.changeT)<LAB_SM3.SETTLE_MS;
}
/* Standing Hall-meter reading on its 0.001 mT grid with seeded
   scatter; the current ramps after a change until it settles. */
function sm3Bdisp(b,sm,now){
  if(!b.power)return 0;
  const I=sm3Ieff(b,now==null?Date.now():now);
  let mT=LAB_SM3.MU0*sm.n*I*sm3Factor(b.x)
    *Math.cos(LAB_SM3.TILTS[b.tilt]*Math.PI/180)*1000;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("sm81:"+sm.key+":"+b.x+":"+b.ist+":"+b.tilt,0.004):0;
  mT*=1+sc;
  return Math.round(Math.max(0,mT)*1000)/1000;
}
function sm3NextX(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.x);
  for(const v of [0,-25,25,-35,35,-15,15,-5,5,-30,30,-10,10])
    if(counted.indexOf(v)<0)return v;
  return 0;
}
function sm3State(b,sm){
  const now=Date.now();
  return {power:!!b.power,tilt:LAB_SM3.TILTS[b.tilt],ist:b.ist,
    I:b.power?LAB_SM3.CURR[b.ist]:0,x:b.x,
    B:sm3Bdisp(b,sm,now),settled:!sm3Unsettled(b,now),
    nextX:sm3NextX(sm)};
}
/* The extraction, pure: counted rows, fit of B/I against the
   axial factor f(x) through the origin, slope = mu0 n, plus
   the end-to-centre ratio from the normalised rows. Opens
   with eight distinct counted positions spanning 55 cm,
   including the centre, both end faces exactly at x = -25 cm
    and x = +25 cm (the ratio is taken at the faces themselves,
    where the axial factor falls steeply) and a
   position outside the solenoid. */
function sm3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={x:r.x,ist:r.ist,I:r.I,B:r.B,f:r.f,boI:r.boI,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const pts=counted.slice().sort((a,b2)=>a.x-b2.x);
  const distinct=new Set(pts.map(p=>p.x)).size;
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.x))
    -Math.min.apply(null,pts.map(p=>p.x)):0;
  const near=(v,tol)=>pts.some(p=>Math.abs(p.x-v)<=tol);
  const gates={counted:counted.length,distinct:distinct,need:LAB_SM3.NEED,
    span:span,hasCentre:near(0,1),hasLeftEnd:near(-LAB_SM3.XEND,0),
    hasRightEnd:near(LAB_SM3.XEND,0),
    hasOutside:pts.some(p=>Math.abs(p.x)>LAB_SM3.XEND),
    repeat:excluded.some(r=>r.cause==="repeat"),
    tilted:excluded.some(r=>r.cause==="tilted"),
    unsettled:excluded.some(r=>r.cause==="unsettled")};
  if(distinct<LAB_SM3.NEED||span<LAB_SM3.SPAN||!gates.hasCentre
    ||!gates.hasLeftEnd||!gates.hasRightEnd||!gates.hasOutside)
    return {ok:false,pts:pts,excluded:excluded,gates:gates};
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=p.f*p.f;sxy+=p.f*p.boI;});
  const slope=sxy/sxx,acc=LAB_SM3.MU0*sm.n*1000;
  const err=Math.abs(slope-acc)/acc*100;
  const centre=pts.filter(p=>Math.abs(p.x)<=1);
  const ends=pts.filter(p=>Math.abs(p.x)===LAB_SM3.XEND);
  const mean=a=>a.reduce((s,p)=>s+p.boI,0)/a.length;
  const ratio=ends.length&&centre.length?mean(ends)/mean(centre):null;
  const ratioAcc=sm3EndRatio();
  const ratioErr=ratio==null?null:Math.abs(ratio-ratioAcc)/ratioAcc*100;
  return {ok:true,pts:pts,excluded:excluded,gates:gates,n:pts.length,
    sumXX:sxx,sumXY:sxy,slope:slope,acc:acc,err:err,
    ratio:ratio,ratioAcc:ratioAcc,ratioErr:ratioErr};
}
function sm3StateOf(b,sm){return sm3State(b,sm);}
/* ---------- Exp 81 scene geometry (720 x 500) ---------- */
const SM3G={sol:{x:170,y:178,w:380,h:112},axisY:178,
  psu:{x:20,y:300,w:168,h:128},hall:{x:516,y:56,w:168,h:92},
  amm:{x:36,y:66,w:150,h:88},knob:{cx:112,cy:252,r:27},
  tilt:{cx:612,cy:262},ruler:{x1:60,x2:660,y:330,zeroX:360,pxPerCm:600/70},
  pads:{y:432,h:40,minus:{x:252,w:46},plus:{x:362,w:46}}};
function sm3KnobAngle(v){return -135+270*v/(LAB_SM3.CURR.length-1);}
function sm3ProbeX(b){return SM3G.ruler.zeroX+b.x*SM3G.ruler.pxPerCm;}
function sm3SceneInner(b){
  const MK=window.ORB_MAG_KIT,sm=sm3Smp(b),sd=LAB_SM3.SAMPLES[sm.ix0];
  const st=sm3State(b,sm);
  const px=sm3ProbeX(b);
  const labels=[];
  for(let x=-35;x<=35;x+=5)
    labels.push([x*SM3G.ruler.pxPerCm,String(x),x%10===0]);
  return MK.defs("sm3")+MK.room({p:"sm3"})
   +MK.cable({pts:[[SM3G.psu.x+34,SM3G.psu.y+SM3G.psu.h-36],[SM3G.knob.cx-30,SM3G.knob.cy+40]]})
   +MK.cable({pts:[[SM3G.knob.cx+26,SM3G.knob.cy+14],[SM3G.sol.x+26,SM3G.sol.y+48]]})
   +MK.cable({pts:[[SM3G.sol.x+26,SM3G.sol.y-48],[SM3G.amm.x+56,SM3G.amm.y+SM3G.amm.h]]})
   +MK.cable({pts:[[px+40,SM3G.axisY-40],[SM3G.hall.x+60,SM3G.hall.y+SM3G.hall.h]]})
   +MK.cable({pts:[[SM3G.psu.x+74,SM3G.psu.y+SM3G.psu.h-36],[SM3G.psu.x+74,472],[SM3G.sol.x+26,472],[SM3G.sol.x+26,SM3G.sol.y+SM3G.sol.h/2+16]]})
   +MK.longSolenoid({p:"sm3",x:SM3G.sol.x,y:SM3G.sol.y,w:SM3G.sol.w,h:SM3G.sol.h,
      turnsVis:30,on:b.power,
      label:T(sd.nameAr+" · الطول 50 cm","Solenoid "+["A","B","C"][sm.ix0]+" · n = "+sm.n+" /m · L = 50 cm"),labelW:220})
   +`<line x1="52" y1="${SM3G.axisY}" x2="668" y2="${SM3G.axisY}" stroke="#5ee0b8" stroke-opacity=".4" stroke-width="1.4" stroke-dasharray="6 5"/>`
   +MK.axisRuler({p:"sm3",x1:SM3G.ruler.x1,x2:SM3G.ruler.x2,y:SM3G.ruler.y,
      zeroX:SM3G.ruler.zeroX,labels:labels,
      label:T("موضع المجس x من المركز (cm)","PROBE POSITION x FROM CENTRE (cm)"),labelW:200})
   +MK.rail({p:"sm3",x1:60,x2:660,y:SM3G.ruler.y+58})
   +MK.carriage({p:"sm3",cx:px,y:SM3G.ruler.y+58,w:120})
   +`<line x1="${px}" y1="${SM3G.ruler.y+42}" x2="${px}" y2="${SM3G.axisY+16}" stroke="url(#sm3-steel)" stroke-width="7" stroke-linecap="round"/>
     <polygon points="${px},${SM3G.ruler.y+16} ${px-8},${SM3G.ruler.y+2} ${px+8},${SM3G.ruler.y+2}" fill="#f0b93e" stroke="#7c5510"/>`
   +MK.hallProbe({p:"sm3",x:px-4,y:SM3G.axisY,
      label:T("مجس هول","HALL")})
   +(LAB_SM3.TILTS[b.tilt]>0
     ?`<text x="${px}" y="${SM3G.axisY-64}" text-anchor="middle" font-size="13" font-weight="800" fill="#ffb3a7">tilt ${LAB_SM3.TILTS[b.tilt]}°</text>`:"")
   +(!st.settled&&b.power
     ?`<circle cx="${SM3G.hall.x+22}" cy="${SM3G.hall.y+22}" r="8" fill="#f0b93e"/><text x="${SM3G.hall.x+38}" y="${SM3G.hall.y+27}" font-size="11" font-weight="800" fill="#f0b93e">${T("يستقر التيار…","SETTLING…")}</text>`:"")
   +MK.digitalMeter({p:"sm3",x:SM3G.amm.x,y:SM3G.amm.y,
      w:SM3G.amm.w,h:SM3G.amm.h,valueText:sm3Fmt2(st.I),
      label:T("أميتر الملف اللولبي","SOLENOID AMMETER"),unit:"A"})
   +MK.digitalMeter({p:"sm3",x:SM3G.hall.x,y:SM3G.hall.y,
      w:SM3G.hall.w,h:SM3G.hall.h,valueText:sm3Fmt3(st.B),
      label:T("مجال المجس B","PROBE FIELD B"),unit:"mT"})
   +MK.psu({p:"sm3",x:SM3G.psu.x,y:SM3G.psu.y,w:SM3G.psu.w,h:SM3G.psu.h,
      on:b.power,label:T("مصدر مستمر","DC SUPPLY")})
   +MK.knob({p:"sm3",cx:SM3G.knob.cx,cy:SM3G.knob.cy,r:SM3G.knob.r,
      angle:sm3KnobAngle(b.ist),label:T("مقبض التيار","CURRENT KNOB"),labelW:116})
   +MK.knob({p:"sm3",cx:SM3G.tilt.cx,cy:SM3G.tilt.cy,r:24,
      angle:-60+b.tilt*60,
      label:T("ميل المجس "+LAB_SM3.TILTS[b.tilt]+"°","PROBE TILT "+LAB_SM3.TILTS[b.tilt]+"°"),labelW:124})
   +MK.pads({p:"sm3",minus:{x:SM3G.pads.minus.x,y:SM3G.pads.y,w:SM3G.pads.minus.w,h:SM3G.pads.h},
      plus:{x:SM3G.pads.plus.x,y:SM3G.pads.y,w:SM3G.pads.plus.w,h:SM3G.pads.h}});
}
function buildSm3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=sm3GenSamples();
    b.ix=1;b.power=true;b.tilt=0;b.ist=2;b.x=0;
    b.changeT=0;b.Iprev=LAB_SM3.CURR[b.ist];b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="sm3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="sm3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل خريطة محور الملف اللولبي: اسحب عربة مجس هول بيدك على المسطرة داخل الملف وخارجه، وأدر مقبض التيار بسحبه دائريًا أو وسادتي الخطوة، والمس مفتاح طاقة المصدر ومقبض الميل، وبدّل الملفات اللولبية من قائمة العينات في الدوك","The solenoid-axis mapping workspace: drag the Hall-probe carriage by hand along the ruler inside and outside the solenoid, turn the current knob by dragging it round or with its step pads, tap the supply rocker and the tilt knob, and switch solenoids from the dock sample popover")}"><svg id="sm3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة واقعية: ملف لولبي طويل ومجس هول على عربة تنزلق على مسطرة محور ومصدر ومقبض تيار وأميتر ومقياس مجال رقمي","A realistic bench: a long solenoid, a Hall probe on a carriage sliding on an axis ruler, a supply, a current knob, an ammeter and a digital field meter")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="sm3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="sm3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs81-ctl" id="sm3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="sm3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="sm3Hint"></p>
   <div id="sm3TblPanel" style="display:none"></div>
   <div id="sm3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#sm3Hint"),svg=q("#sm3Svg");
  const smp=()=>sm3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=sm3SceneInner(b);};
  let settleTimer=null;
  const armSettlePaint=()=>{
    if(settleTimer)clearTimeout(settleTimer);
    settleTimer=setTimeout(()=>{paintScene();paintState();},LAB_SM3.SETTLE_MS+60);
  };
  const paintState=()=>{
    const sm=smp(),sd=LAB_SM3.SAMPLES[sm.ix0],ex=sm3Extract(sm.rows,sm),st=sm3State(b,sm);
    const done=b.samples.filter(s2=>sm3Extract(s2.rows,s2).ok).length;
    const tb=q("#sm3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#sm3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل قياس x = "+b.x+" cm","Record the x = "+b.x+" cm run");
    const ro=q("#sm3Readout");
    if(ro)ro.textContent=T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#sm3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id81=T(sd.nameAr,sd.nameEn)+" ("+(b.ix+1)+"/3)";
        const rec81=T("اتسجل: ","Recorded: ")+sm.rows.length
          +T(" صفوف · مواضع محسوبة "," rows · counted positions ")
          +ex.gates.distinct+T(" من "," of ")+LAB_SM3.NEED
          +T(" · مدى x "," · x span ")+ex.gates.span+" cm / "+LAB_SM3.SPAN+" cm"
          +(ex.gates.hasCentre?T(" · المركز محسوب"," · the centre is counted"):T(" · لا مركز بعد"," · no centre yet"))
          +(ex.gates.hasLeftEnd&&ex.gates.hasRightEnd?T(" · وجهَا الطرفين محسوبان"," · both end faces are counted"):T(" · وجها الطرفين لم يكتملا"," · the end faces are not both counted"))
          +(ex.gates.hasOutside?T(" · موضع خارجي محسوب"," · an outside position is counted"):T(" · لا موضع خارجي بعد"," · no outside position yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · ملفات مكتملة "," · completed solenoids ")+done+"/3.";
        let step81,nxt81;
        if(!b.power){
          step81=T("الخطوة: ","Step: ")+id81+T(": المصدر مطفأ فلا مجال على المحور ومقياس المجس على الصفر، والتسجيل مرفوض الآن.",": the supply is off, so there is no field on the axis and the probe meter reads zero, and recording is refused now.");
          nxt81=T("شغّل المصدر من مفاتيح المنصة في القائمة الجانبية أو مفتاحه في المشهد، ثم حرّك المجس وسجّل.","Switch the supply on at the bench switches in the side menu or its rocker in the scene, then move the probe and record.");
        }else if(LAB_SM3.TILTS[b.tilt]>0){
          step81=T("الخطوة: ","Step: ")+id81+T(": مجس هول مائل "+LAB_SM3.TILTS[b.tilt]+"° عن المحور، فأي صف الآن مستبعد وسببه مسمّى لأن المجس يقيس مركبة المجال على اتجاهه فقط.",": the Hall probe is tilted "+LAB_SM3.TILTS[b.tilt]+"° off the axis, so any row now is excluded with its cause named because the probe measures only the field component along itself.");
          nxt81=T("أعد مقبض الميل إلى صفر بلمسه أو من القائمة الجانبية، ثم اقرأ وسجّل.","Return the tilt knob to zero by tapping it or from the side menu, then read and record.");
        }else if(!st.settled){
          step81=T("الخطوة: ","Step: ")+id81+T(": التيار ما زال يستقر بعد تغييره ومصباح الاستقرار مضيء، فأي صف الآن مستبعد وسببه مسمّى.",": the current is still settling after its change and the settling lamp is lit, so any row now is excluded with its cause named.");
          nxt81=T("انتظر انطفاء مصباح الاستقرار، ثم اقرأ مقياس المجس وسجّل.","Wait for the settling lamp to go out, then read the probe meter and record.");
        }else if(ex.ok){
          step81=T("الخطوة: ","Step: ")+id81+T(": ثمانية مواضع محسوبة من خارج الطرف إلى خارجه والاستخراج مفتوح.",": eight counted positions from outside one end to outside the other, and the extraction is open.");
          nxt81=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس موضعًا آخر لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another position to strengthen the slope.");
        }else{
          step81=T("الخطوة: ","Step: ")+id81+T(": المجس عند x = "+b.x+" cm والمجال على مجس هول عند تيار على الأميتر.",": the probe stands at x = "+b.x+" cm and the field on the Hall probe at the current on the ammeter.");
          nxt81=T("اقرأ المسطرة ومقياس المجس وسجّل الصف، ثم انتقل إلى الموضع التالي المقترح x = "+st.nextX+" cm.","Read the ruler and the probe meter and record the row, then move to the next suggested position x = "+st.nextX+" cm.");
        }
        stx.textContent=step81+"\n"+rec81+"\n"+T("اللي جاي: ","Next: ")+nxt81;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintSm3Data(session);};
  session._sm3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sd=LAB_SM3.SAMPLES[smp().ix0];
    hint.textContent=T("بدّلت الملف اللولبي إلى "+sd.nameAr+": صفوفه محفوظة كما تركتها، وبيانات الملفات الأخرى محفوظة ولا تتداخل أبدًا.",
      "You switched the solenoid to "+sd.nameEn+": its rows are preserved exactly as you left them, and the data of the other solenoids are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const announce=()=>{
    const st=sm3State(b,smp());
    hint.textContent=!b.power
      ?T("المصدر مطفأ فلا مجال على المحور بعد. شغّل المصدر لترسم خريطة المجال.","The supply is off, so there is no field on the axis yet. Switch the supply on to map the field.")
      :T("المجس عند x = "+b.x+" cm والمجال على مجس هول "+sm3Fmt3(st.B)+" mT عند تيار "+sm3Fmt2(st.I)+" A"+(st.settled?". اقرأ المسطرة والمقياس وسجّل الصف.":" والتيار يستقر بعد تغييره، انتظر مصباح الاستقرار."),
        "The probe stands at x = "+b.x+" cm and the field is "+sm3Fmt3(st.B)+" mT at a current of "+sm3Fmt2(st.I)+" A"+(st.settled?". Read the ruler and the meter and record the row.":" while the current settles after its change; wait for the settling lamp."));
  };
  const setIst=v=>{
    const nv=Math.max(0,Math.min(LAB_SM3.CURR.length-1,Math.round(v)));
    if(nv===b.ist){paintAll();return;}
    b.Iprev=sm3Ieff(b,Date.now());
    b.ist=nv;b.changeT=Date.now();
    paintAll();armSettlePaint();announce();
  };
  const setX=v=>{
    const nv=Math.max(-LAB_SM3.XMAX,Math.min(LAB_SM3.XMAX,Math.round(v)));
    if(nv===b.x){paintAll();return;}
    b.x=nv;paintAll();announce();
  };
  const togglePower=()=>{
    b.Iprev=b.power?sm3Ieff(b,Date.now()):0;
    b.power=!b.power;
    b.changeT=b.power?Date.now():0;
    paintAll();armSettlePaint();
    const st=sm3State(b,smp());
    hint.textContent=b.power
      ?T("يعمل المصدر: التيار يستقر نحو على الأميتر والمجال قائم على المحور. انتظر مصباح الاستقرار ثم اقرأ وسجّل.","The supply is on: the current is settling toward its station and the field stands on the axis. Wait for the settling lamp, then read and record.")
      :T("أطفأت المصدر: انهار المجال على المحور فعاد مقياس المجس إلى الصفر، ولا تسجيل والمصدر مطفأ.","You switched the supply off: the field on the axis collapsed and the probe meter returned to zero, and there is no recording with the supply off.");
  };
  const cycleTilt=()=>{
    b.tilt=(b.tilt+1)%LAB_SM3.TILTS.length;paintAll();
    const st=sm3State(b,smp());
    hint.textContent=LAB_SM3.TILTS[b.tilt]===0
      ?T("أعدت ميل مجس هول إلى صفر: المجس على المحور تمامًا وقراءته على مجس هول هي المجال الكامل. اقرأ وسجّل.","You returned the Hall-probe tilt to zero: the probe lies exactly on the axis and its reading on the Hall probe is the whole field. Read and record.")
      :T("أملت مجس هول "+LAB_SM3.TILTS[b.tilt]+"° بمقبض الميل: القراءة صارت "+sm3Fmt3(st.B)+" mT، مركبة المجال على اتجاه المجس فقط، فأي صف الآن مستبعد وسببه مسمّى. أعد الميل إلى صفر قبل القياس.","You tilted the Hall probe "+LAB_SM3.TILTS[b.tilt]+"° with the tilt knob: the reading became "+sm3Fmt3(st.B)+" mT, only the field component along the probe, so any row now is excluded with its cause named. Return the tilt to zero before measuring.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_SM3.SAMPLES[sm.ix0],ex=sm3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة المصدر","Supply power"),sub:b.power?T("يعمل","ON"):T("مطفأ","OFF"),on:b.power},
         {label:T("ميل مجس هول","Hall-probe tilt"),sub:LAB_SM3.TILTS[b.tilt]+"°",on:b.tilt>0}],
       pick:i=>{if(session.finished)return;if(i===0)togglePower();else cycleTilt();}},
      {title:T("تيار الملف اللولبي","Solenoid current"),
       options:LAB_SM3.CURR.map((v,i)=>({label:v+" A",
         sub:i===b.ist?T("التيار الآن","Current now"):T("انتظر الاستقرار بعده","Wait for settling after it"),
         on:i===b.ist})),
       pick:i=>{if(!session.finished)setIst(i);}},
      {title:T("موضع المجس x (cm)","Probe position x (cm)"),
       options:[-35,-30,-25,-20,-15,-10,-5,0,5,10,15,20,25,30,35].map(v=>({
         label:"x = "+v+" cm",
         sub:v===b.x?T("المجس الآن","Probe now"):(ex.pts.some(p=>p.x===v)?T("محسوب في جدولك","Counted in your table"):T("لم يُقَس بعد","Not measured yet")),
         on:v===b.x})),
       pick:i=>{if(!session.finished)setX([-35,-30,-25,-20,-15,-10,-5,0,5,10,15,20,25,30,35][i]);}},
      {title:T("الملف اللولبي قيد القياس","Solenoid in use"),
       lines:[T(sd.nameAr,sd.nameEn),
         T("مواضع محسوبة ","Counted positions ")+ex.gates.distinct+"/"+LAB_SM3.NEED,
         T("وجها الطرفين عند x = ±25 cm","The end faces stand at x = ±25 cm")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#sm3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#sm3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),KB=SM3G.knob,PD=SM3G.pads,px=sm3ProbeX(b);
    if(Math.abs(p.x-px)<=56&&p.y>=SM3G.axisY-70&&p.y<=SM3G.ruler.y+80){
      drag={kind:"probe",id:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(Math.hypot(p.x-KB.cx,p.y-KB.cy)<=KB.r+16){
      drag={kind:"knob",id:e.pointerId,last:Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI,acc:0,start:b.ist};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){setX(b.x-1);return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){setX(b.x+1);return;}
    if(Math.hypot(p.x-(SM3G.psu.x+SM3G.psu.w-38),p.y-(SM3G.psu.y+SM3G.psu.h-36))<40){togglePower();e.preventDefault();return;}
    if(Math.hypot(p.x-SM3G.tilt.cx,p.y-SM3G.tilt.cy)<=44){cycleTilt();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e);
    if(drag.kind==="probe"){
      const nx=Math.max(-LAB_SM3.XMAX,Math.min(LAB_SM3.XMAX,
        Math.round((p.x-SM3G.ruler.zeroX)/SM3G.ruler.pxPerCm)));
      if(nx!==b.x){b.x=nx;paintScene();paintState();}
      return;
    }
    const KB=SM3G.knob;
    const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
    let d=a-drag.last;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.last=a;drag.acc+=d;
    const v=Math.max(0,Math.min(LAB_SM3.CURR.length-1,
      Math.round(drag.start+drag.acc*(LAB_SM3.CURR.length-1)/270)));
    if(v!==b.ist){
      b.Iprev=sm3Ieff(b,Date.now());b.ist=v;b.changeT=Date.now();
      paintScene();paintState();armSettlePaint();
    }
  });
  const endDrag=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    drag=null;paintAll();announce();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#sm3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"){e.preventDefault();setX(b.x+1);}
    else if(e.key==="ArrowLeft"){e.preventDefault();setX(b.x-1);}
    else if(e.key==="ArrowUp"){e.preventDefault();setIst(b.ist+1);}
    else if(e.key==="ArrowDown"){e.preventDefault();setIst(b.ist-1);}
  });
  q("#sm3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=sm3State(b,sm);
    if(!b.power){
      hint.textContent=T("التسجيل مرفوض الآن: المصدر مطفأ فلا مجال على المحور وقراءة المجس صفر، وأي صف الآن بلا خريطة ويُفسد خطك. شغّل المصدر بمفتاحه أو من القائمة الجانبية ثم اقرأ وسجّل.",
        "Recording is refused now: the supply is off, so there is no field on the axis and the probe reading is zero, and any row now carries no map and would spoil your line. Switch the supply on with its rocker or from the side menu, then read and record.");
      return;
    }
    if(sm.rows.length>=LAB_SM3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف هذا الملف: أكمل من الرسم والاستخراج أو احذف صفًا من جدوله.","You reached the maximum number of rows for this solenoid: continue from the graph and extraction, or delete a row from its table.");return;}
    typeRec([
      {title:"Probe position x",unit:"cm",min:-35,max:35,_true:b.x,
       hint:T("اقرأ موضع المجس على المسطرة واكتبه بنفسك بإشارته.","Read the probe position on the ruler and type it yourself with its sign.")},
      {title:"Current I",unit:"A",min:0.1,max:3,_true:st.I,
       hint:T("اقرأ الأميتر واكتب التيار بنفسك.","Read the ammeter and type the current yourself.")},
      {title:"Field B",unit:"mT",min:0,max:10,_true:st.B,
       hint:T("اقرأ مجس هول واكتب المجال بنفسك؛ يتسجل كما كتبته.","Read the Hall probe and type the field yourself; recorded as typed.")}],
    function(vals){
    const xv=vals[0],Iv=vals[1],Bv=vals[2];
    const cause=LAB_SM3.TILTS[b.tilt]>0?"tilted"
      :!st.settled?"unsettled"
      :sm.rows.some(r=>r.counted&&r.x===xv&&r.ist===b.ist)?"repeat":null;
    const rowN=sm.rows.length+1;
    const f=sm3Factor(xv);
    sm.rows.push({x:xv,ist:b.ist,I:Iv,B:Bv,f:f,boI:Bv/Iv,
      counted:!cause,cause:cause});
    if(cause==="tilted")hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف، لكنه مستبعد من الاستخراج: مجس هول مائل "+LAB_SM3.TILTS[b.tilt]+"° فقراءته "+sm3Fmt3(Bv)+" mT مركبة المجال على اتجاهه فقط وتهبط دون الخط. المطلوب: ميل صفر، والموضع التالي المقترح x = "+sm3NextX(sm)+" cm.",
      "You recorded row "+rowN+" for this solenoid, but it is excluded from the extraction: the Hall probe is tilted "+LAB_SM3.TILTS[b.tilt]+"°, so its reading "+sm3Fmt3(Bv)+" mT is only the field component along itself and falls below the line. What is required: zero tilt, the next suggested position being x = "+sm3NextX(sm)+" cm.");
    else if(cause==="unsettled")hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف، لكنه مستبعد من الاستخراج: التيار لم يستقر بعد تغييره فقراءتك "+sm3Fmt3(Bv)+" mT لمجال تيار ما زال يصعد. المطلوب: انتظر انطفاء مصباح الاستقرار، والموضع التالي المقترح x = "+sm3NextX(sm)+" cm.",
      "You recorded row "+rowN+" for this solenoid, but it is excluded from the extraction: the current had not settled after its change, so your reading "+sm3Fmt3(Bv)+" mT belongs to a current still ramping. What is required: wait for the settling lamp to go out, the next suggested position being x = "+sm3NextX(sm)+" cm.");
    else if(cause)hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف، لكنه مستبعد من الاستخراج: الموضع x = "+xv+" cm عند هذا التيار محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: مواضع مختلفة من خارج الطرف إلى خارجه، والموضع التالي المقترح x = "+sm3NextX(sm)+" cm.",
      "You recorded row "+rowN+" for this solenoid, but it is excluded from the extraction: the position x = "+xv+" cm at this current is already counted in your table, and repeating it adds no new point to the line. What is required: different positions from outside one end to outside the other, the next suggested being x = "+sm3NextX(sm)+" cm.");
    else hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف: المجس عند x = "+xv+" cm والمجال على مجس هول "+sm3Fmt3(Bv)+" mT عند تيار "+sm3Fmt2(Iv)+" A، وهو محسوب في الاستخراج. الموضع التالي المقترح x = "+sm3NextX(sm)+" cm.",
      "You recorded row "+rowN+" for this solenoid: the probe at x = "+xv+" cm and the field "+sm3Fmt3(Bv)+" mT at a current of "+sm3Fmt2(Iv)+" A, and it counts in the extraction. The next position suggested is x = "+sm3NextX(sm)+" cm.");
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 81 readings table, graph and extraction ---------- */
function paintSm3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#sm3TblPanel"),pD=stage.querySelector("#sm3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=sm3Smp(b),sd=LAB_SM3.SAMPLES[smp.ix0];
  const ex=sm3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="tilted"
    ?T("مستبعد: المجس مائل فالقراءة مركبة فقط","Excluded: probe tilted, component only")
    :c==="unsettled"?T("مستبعد: التيار لم يستقر بعد","Excluded: current not settled yet")
    :c==="repeat"?T("مستبعد: موضع وتيار محسوبان من قبل","Excluded: a position and current already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,"the "+sd.nameEn.toLowerCase())}</b>${T(" · الطول 50 cm ونصف القطر 4 cm ووجها الطرفين عند x = ±25 cm"," · length 50 cm, radius 4 cm, end faces at x = ±25 cm")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>x (cm)</th><th>${T("التيار I (A)","Current I (A)")}</th><th>B (mT)</th><th>f(x)</th><th>B/I (mT/A)</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.x}</td><td dir="ltr">${sm3Fmt2(r.I)}</td><td dir="ltr">${sm3Fmt3(r.B)}</td><td dir="ltr">${r.f.toFixed(3)}</td><td dir="ltr">${sm3Fmt2(r.boI)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delsm3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="sm3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذا الملف والبدء من جديد","Clear all rows of this solenoid and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delsm3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delsm3,1);if(session._sm3Paint)session._sm3Paint();});
  const clr=pT.querySelector("#sm3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];if(session._sm3Paint)session._sm3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : B/I ضد العامل المحوري f(x)، وμ₀n من ميل الخط"," : B/I against the axial factor f(x), and mu0 n from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.f,y:p.boI})),{prefix:"sm3G",
    aria:T("رسم B على I ضد العامل المحوري من صفوفك","Graph of B over I against the axial factor from your rows"),
    xTitle:T("العامل المحوري f(x)","Axial factor f(x)"),
    yTitle:T("B/I (mT/A)","B/I (mT/A)"),
    xMin:0,yMin:0,xMax:1.1,yMax:1.7,fit:fit,
    xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ثمانية مواضع محسوبة مختلفة بمدى 55 cm على الأقل، بينها المركز ووجهَا الطرفين وموضع خارج الملف، كلها بميل صفر وتيار مستقر: مواضعك المحسوبة الآن ","The extraction opens after eight different counted positions spanning at least 55 cm, among them the centre, both end faces and a position outside the solenoid, all at zero tilt with a settled current: your counted positions now are ")}${AR(g.distinct)}${T(" ومداها "," with a span of ")}${g.span} cm${g.hasCentre?T(" وبينها المركز"," and the centre among them"):T(" ولا مركز بينها بعد"," and no centre among them yet")}${g.hasLeftEnd&&g.hasRightEnd?T(" ووجهَا الطرفين"," and both end faces"):T(" ووجها الطرفين لم يكتملا"," and the end faces not both counted")}${g.hasOutside?T(" وموضع خارجي"," and an outside position"):T(" ولا موضع خارجي بعد"," and no outside position yet")}${T(". أكمل الخريطة من خارج الطرف إلى خارجه حتى يثبت ميل الخط.",". Complete the map from outside one end to outside the other so the slope of the line is pinned down.")}</p>`;
    if(g.tilted)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد للميل، فالمجس المائل يقيس مركبة المجال على اتجاهه فقط ونقطته تهبط دون الخط. المطلوب: ميل صفر.","The honesty gate: your table holds a row excluded for tilt, for a tilted probe measures only the field component along itself and its point falls below the line. What is required: zero tilt.")}</p>`;
    if(g.unsettled)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لعدم الاستقرار، فالتيار بعد تغييره يصعد تدريجيًا والقراءة المبكرة لمجال لم يكتمل. المطلوب: انتظر مصباح الاستقرار.","The honesty gate: your table holds a row excluded for settling, for after a change the current ramps gradually and an early reading belongs to an incomplete field. What is required: wait for the settling lamp.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لتكرار موضعه وتياره، فالنقطة الواحدة لا تتكرر على الخط. المطلوب: مواضع مختلفة على المحور كله.","The honesty gate: your table holds a row excluded for repeating its position and current, for one point does not repeat on the line. What is required: different positions along the whole axis.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("النقطة ","Point ")}${AR(pi+1)}${T(": موضع "," : position ")}x = ${p.x} cm${T(" ومجال "," and field ")}${sm3Fmt3(p.B)} mT</span><b dir="ltr">f(x) = ${p.f.toFixed(3)}, B/I = ${sm3Fmt2(p.boI)} mT/A</b></div>`;
  });
  const score=orbGradeB(Math.max(ex.err,ex.ratioErr||0));
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">points n = ${ex.n}, Σf² = ${ex.sumXX.toFixed(3)}, Σ(f·B/I) = ${ex.sumXY.toFixed(3)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("ميل خط أفضل مطابقة من نقطة الأصل","The slope of the best fit line through the origin")}</span><b dir="ltr">slope = Σ(f·B/I) / Σf² = ${ex.slope.toFixed(4)} mT/A</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض: الميل = μ₀n ومنه μ₀ = الميل ÷ (1000n) بعدد اللفات المعلن","Substituting: slope = mu0 n, so mu0 = slope/(1000 n) with the stated turns density")}</span><b dir="ltr">μ₀ = ${(ex.slope*10000/sd.n).toFixed(3)} ×10⁻⁷ H/m</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("القيمة المقبولة لثابت النفاذية ونسبة خطأ مستخرجك عنها","The accepted permeability constant and the percentage error of your extraction against it")}</span><b dir="ltr">μ₀ accepted = 12.566 ×10⁻⁷ H/m (error ${ex.err.toFixed(2)}%)</b></div>
   ${ex.ratio!=null?`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("نسبة مجال وجه الطرف إلى المركز من صفوفك أنت، ضد النظرية من الصيغة الكاملة","The end-face to centre field ratio from your own rows, against the theory from the full formula")}</span><b dir="ltr">B(end)/B(centre) = ${ex.ratio.toFixed(3)} vs ${ex.ratioAcc.toFixed(3)} (error ${ex.ratioErr.toFixed(2)}%)</b></div>`:""}
  </div>`;
  out+=`<button class="btn primary block" id="sm3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=sm3Extract(s2.rows,s2);
    return T("الملف ","Solenoid ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه μ₀n = ","complete, its extraction mu0 n = ")+e2.slope.toFixed(3)+T(" mT/A بخطأ "," mT/A with an error of ")+e2.err.toFixed(2)+"%":T("مواضع محسوبة ","counted positions ")+e2.gates.distinct+"/"+LAB_SM3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#sm3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:81,rows:smp.rows.filter(r=>r.counted).map(r=>[r.x,r.B]),
      cols:{x:["الموضع x (cm)","Position x (cm)"],B:["المجال B (mT)","Field B (mT)"]},
      meta:{solenoid:smp.key,runs:ex.n,slope:+ex.slope.toFixed(4),mu0nExt:+ex.slope.toFixed(4),
        endRatio:ex.ratio==null?null:+ex.ratio.toFixed(3)},
      graph:{pts:ex.pts.map(p=>[+p.f.toFixed(3),+p.boI.toFixed(2)])},
      result:{sym:"μ₀",value:+(ex.slope*10000/sd.n).toFixed(3),unit:"×10⁻⁷ H/m",accepted:12.566,errPct:ex.err}};}catch(e){}
    const explain=T(
      "رسمت خريطة مجال "+sd.nameAr+" على محوره: حرّكت مجس هول بيدك على المسطرة من خارج الطرف إلى خارجه وقرأت المجال عند كل موضع، فوجدته شبه ثابت عند المركز ونحو النصف عند وجهي الطرفين وهابطًا خارج الملف. رسمت B/I ضد العامل المحوري f(x) فجاءت نقاطك على خط من نقطة الأصل ميله "+ex.slope.toFixed(4)+" mT/A، وهو μ₀n نفسه، ضد النظري "+ex.acc.toFixed(4)+" mT/A بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة"+(ex.ratio!=null?"، ونسبة وجه الطرف إلى المركز من صفوفك "+ex.ratio.toFixed(3)+" ضد النظرية "+ex.ratioAcc.toFixed(3):"")+". الدرس: صيغة الملف الطويل μ₀nI قيمة المركز تقريبًا فقط، والمجال الحقيقي يتبع العامل المحوري الذي يحمل شكل الخريطة كلها.",
      "You mapped the field of the "+sd.nameEn.toLowerCase()+" solenoid along its axis: you moved the Hall probe by hand on the ruler from outside one end to outside the other and read the field at every position, finding it nearly constant at the centre, about half at the end faces and falling away outside the solenoid. You plotted B/I against the axial factor f(x) and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+" mT/A, mu0 n itself, against the theoretical "+ex.acc.toFixed(4)+" mT/A, an error of "+ex.err.toFixed(2)+" percent"+(ex.ratio!=null?", and the end-face to centre ratio from your rows is "+ex.ratio.toFixed(3)+" against the theoretical "+ex.ratioAcc.toFixed(3):"")+". The lesson: the long-solenoid formula mu0 n I is only about the centre value, and the real field follows the axial factor that carries the shape of the whole map.");
    completeExp(session.exp,score,explain);
    if(session._sm3Paint)session._sm3Paint();
  };
}
/* ---------- Exp 81 registration glue ---------- */
LAB_BENCH_BUILDERS[81]=buildSm3Bench;
window.ORB_LAB_81={meta:{id:81,engine:"1.0"},
  mount:function(session){return buildSm3Bench(session);},
  paintData:function(session){return paintSm3Data(session);},
  extract:sm3Extract,scene:sm3SceneInner,smp:sm3Smp,
  state:sm3StateOf,SM:LAB_SM3,genSamples:sm3GenSamples,
  bDisp:sm3Bdisp,factor:sm3Factor};
