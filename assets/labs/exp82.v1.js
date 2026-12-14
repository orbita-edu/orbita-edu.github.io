/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 82 (the magnetic
   field along the axis of a circular coil, Magnetism Specialty
   Batch 2 conversion to the optics standard). A Hall probe on a
   carriage slides by hand along the axis of a circular coil on
   both sides of its centre, on a centimetre ruler whose zero
   is the coil plane. On the axis the field obeys
   B(x) = (mu0 N I / 2R) (1 + x^2/R^2)^(-3/2), so with b = B/I
   and b0 its centre value, (b0/b)^(2/3) = 1 + x^2/R^2 exactly:
   plotting (b0/b)^(2/3) against x^2 gives a straight line of
   intercept 1 whose slope is 1/R^2, and the coil radius comes
   out of the slope. The student records the centre and at
   least eight further distinct positions on both sides out to
   11 cm or more. Tilting the probe measures only the cosine
   share of the field, and shifting it off the axis line
   measures the genuinely different off-axis field (computed by
   direct Biot-Savart integration around the loop); both rows
   are excluded by name, and recording with the supply off is
   refused by name. Three coils are the samples (200 turns of
   radius 4 cm, 300 of 5 cm and 400 of 6 cm, stated on the
   bench), each with its own rows; completing one is enough.
   Aim audit (2026-12-11): the shipped bench already mapped the
   axis and read the radius from the half-value positions; the
   redesign authorised for this batch makes the coil the
   sample axis, extracts the radius from the slope of the
   linearised law over the whole map, and names the tilt and
   off-axis gates. Constants honest: mu0 = 4 pi x 10^-7, the
   half-value position at 0.766 R from the same law.
   Per-session seeded scatter at instrument granularity: the
   Hall meter carries orbScatter amp 0.004 relative on its
   0.001 mT grid, so no two students record identical stamped
   readings while the extraction stays inside tolerance
   (20000-seed audit including clustered low-current sets,
   worst radius error 0.68 percent; the earlier 0.01 mT grid
   rounded far low-current readings to 1.91 percent).
   Registration: LAB_BENCH_BUILDERS[82] = buildCa3Bench and
   window.ORB_LAB_82. Descriptor, theory and quiz stay in
   index.html; the fs82 shell reads this module at run time.
   Apparatus drawn with ORB_MAG_KIT; samples in the dock popover
   only, power, tilt, shift and current stations in the glass
   side menu, rocker, tilt knob, shift bridge, current knob,
   pads and the probe carriage itself in the scene as the same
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
/* ---------- Exp 82 constants and the circular-coil physics ---------- */
const LAB_CA3={
  MU0:4*Math.PI*1e-7,
  CURR:[0.5,1,1.5,2,2.5,3],
  NEED:9,SPAN:20,FAR:11,MAXROWS:28,
  XMAX:16,SHIFT_CM:2,TILTS:[0,30,45],
  SAMPLES:[
    {key:"c200",N:200,R:4,nameAr:"ملف دائري أ · 200 لفة",nameEn:"Coil A · 200 turns"},
    {key:"c300",N:300,R:5,nameAr:"ملف دائري ب · 300 لفة",nameEn:"Coil B · 300 turns"},
    {key:"c400",N:400,R:6,nameAr:"ملف دائري ج · 400 لفة",nameEn:"Coil C · 400 turns"}
  ]
};
function ca3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function ca3Fmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
function ca3GenSamples(){
  return LAB_CA3.SAMPLES.map((def,i)=>({key:def.key,ix0:i,N:def.N,R:def.R,rows:[]}));
}
function ca3Smp(b){return b.samples[b.ix];}
function ca3CentrePerA(sm){return LAB_CA3.MU0*sm.N/(2*sm.R/100)*1000;} /* mT/A */
function ca3Factor(x,R){const u=x/R;return Math.pow(1+u*u,-1.5);}
/* Axial component off the axis by direct Biot-Savart
   integration around the loop, per unit current, in mT/A;
   rho and z and R in cm. On the axis it reproduces the
   closed axial formula. */
function ca3LoopBzPerA(rho,z,R){
  const M=360;let s=0;
  for(let j=0;j<M;j++){
    const ph=(j+0.5)*2*Math.PI/M,c=Math.cos(ph);
    const d2=R*R+rho*rho+z*z-2*R*rho*c;
    s+=(R-rho*c)/Math.pow(d2,1.5);
  }
  /* mu0 * N / (4 pi) * integral, lengths in cm -> x100 for metres, x1000 for mT */
  return LAB_CA3.MU0/(4*Math.PI)*s*(2*Math.PI/M)*100*1000;
}
/* Standing Hall-meter reading on its 0.001 mT grid with seeded
   scatter; tilt takes the cosine share, shift reads the
   off-axis field at the stated radial distance. */
function ca3Bdisp(b,sm){
  if(!b.power)return 0;
  const I=LAB_CA3.CURR[b.ist];
  let mT=b.shift
    ?ca3LoopBzPerA(LAB_CA3.SHIFT_CM,b.x,sm.R)*sm.N*I
    :ca3CentrePerA(sm)*ca3Factor(b.x,sm.R)*I;
  mT*=Math.cos(LAB_CA3.TILTS[b.tilt]*Math.PI/180);
  const sc=(typeof orbScatter==="function")
    ?orbScatter("ca82:"+sm.key+":"+b.x+":"+b.ist+":"+b.tilt+":"+(b.shift?1:0),0.004):0;
  mT*=1+sc;
  return Math.round(Math.max(0,mT)*1000)/1000;
}
function ca3NextX(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.x);
  for(const v of [0,-5,5,-9,9,-13,13,-3,3,-7,7,-11,11,-15,15])
    if(counted.indexOf(v)<0)return v;
  return 0;
}
function ca3State(b,sm){
  return {power:!!b.power,tilt:LAB_CA3.TILTS[b.tilt],shift:!!b.shift,
    ist:b.ist,I:b.power?LAB_CA3.CURR[b.ist]:0,x:b.x,
    B:ca3Bdisp(b,sm),nextX:ca3NextX(sm)};
}
/* The extraction, pure: counted rows, centre value b0 from
   the centre rows, free fit of (b0/b)^(2/3) against x^2,
   slope = 1/R^2. Opens with nine distinct counted positions
   spanning 20 cm, including the centre, at least three on
   each side and one at 11 cm or more from the centre. */
function ca3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={x:r.x,ist:r.ist,I:r.I,B:r.B,boI:r.boI,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const pts0=counted.slice().sort((a,b2)=>a.x-b2.x);
  const distinct=new Set(pts0.map(p=>p.x)).size;
  const span=pts0.length?Math.max.apply(null,pts0.map(p=>p.x))
    -Math.min.apply(null,pts0.map(p=>p.x)):0;
  const centre=pts0.filter(p=>p.x===0);
  const gates={counted:counted.length,distinct:distinct,need:LAB_CA3.NEED,
    span:span,hasCentre:centre.length>0,
    left:pts0.filter(p=>p.x<0).length,right:pts0.filter(p=>p.x>0).length,
    hasFar:pts0.some(p=>Math.abs(p.x)>=LAB_CA3.FAR),
    repeat:excluded.some(r=>r.cause==="repeat"),
    tilted:excluded.some(r=>r.cause==="tilted"),
    shifted:excluded.some(r=>r.cause==="shifted")};
  if(distinct<LAB_CA3.NEED||span<LAB_CA3.SPAN||!gates.hasCentre
    ||gates.left<3||gates.right<3||!gates.hasFar)
    return {ok:false,pts:pts0,excluded:excluded,gates:gates};
  const b0=centre.reduce((s,p)=>s+p.boI,0)/centre.length;
  const pts=pts0.map(p=>({x:p.x,I:p.I,B:p.B,boI:p.boI,
    x2:p.x*p.x,y:Math.pow(b0/p.boI,2/3)}));
  const n=pts.length;
  let sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(p=>{sx+=p.x2;sy+=p.y;sxx+=p.x2*p.x2;sxy+=p.x2*p.y;});
  const slope=(n*sxy-sx*sy)/(n*sxx-sx*sx);
  const inter=(sy-slope*sx)/n;
  const Rest=1/Math.sqrt(slope);
  const err=Math.abs(Rest-sm.R)/sm.R*100;
  const b0Acc=ca3CentrePerA(sm);
  const b0Err=Math.abs(b0-b0Acc)/b0Acc*100;
  return {ok:true,pts:pts,excluded:excluded,gates:gates,n:n,b0:b0,
    sumX:sx,sumY:sy,sumXX:sxx,sumXY:sxy,slope:slope,inter:inter,
    Rest:Rest,err:err,b0Acc:b0Acc,b0Err:b0Err};
}
function ca3StateOf(b,sm){return ca3State(b,sm);}
/* ---------- Exp 82 scene geometry (720 x 500) ---------- */
const CA3G={coil:{cx:360,cy:186,r:88},axisY:186,
  psu:{x:20,y:300,w:168,h:128},hall:{x:516,y:56,w:168,h:92},
  amm:{x:36,y:66,w:150,h:88},knob:{cx:112,cy:252,r:27},
  tilt:{cx:612,cy:248},bridge:{cx:612,cy:340},
  ruler:{x1:96,x2:624,y:330,zeroX:360,pxPerCm:528/32},
  pads:{y:432,h:40,minus:{x:252,w:46},plus:{x:362,w:46}}};
function ca3KnobAngle(v){return -135+270*v/(LAB_CA3.CURR.length-1);}
function ca3ProbeX(b){return CA3G.ruler.zeroX+b.x*CA3G.ruler.pxPerCm;}
function ca3SceneInner(b){
  const MK=window.ORB_MAG_KIT,sm=ca3Smp(b),sd=LAB_CA3.SAMPLES[sm.ix0];
  const st=ca3State(b,sm);
  const px=ca3ProbeX(b);
  const py=CA3G.axisY-(b.shift?34:0);
  const labels=[];
  for(let x=-16;x<=16;x+=2)
    labels.push([x*CA3G.ruler.pxPerCm,x%4===0?String(x):"",x%4===0]);
  return MK.defs("ca3")+MK.room({p:"ca3"})
   +MK.cable({pts:[[CA3G.psu.x+34,CA3G.psu.y+CA3G.psu.h-36],[CA3G.knob.cx-30,CA3G.knob.cy+40]]})
   +MK.cable({pts:[[CA3G.knob.cx+26,CA3G.knob.cy+14],[CA3G.coil.cx-60,CA3G.coil.cy+70]]})
   +MK.cable({pts:[[CA3G.coil.cx-60,CA3G.coil.cy-70],[CA3G.amm.x+56,CA3G.amm.y+CA3G.amm.h]]})
   +MK.cable({pts:[[px+40,py-40],[CA3G.hall.x+60,CA3G.hall.y+CA3G.hall.h]]})
   +MK.cable({pts:[[CA3G.psu.x+74,CA3G.psu.y+CA3G.psu.h-36],[CA3G.psu.x+74,472],[CA3G.coil.cx-60,472],[CA3G.coil.cx-60,CA3G.coil.cy+CA3G.coil.r+30]]})
   +`<line x1="64" y1="${CA3G.axisY}" x2="656" y2="${CA3G.axisY}" stroke="#5ee0b8" stroke-opacity=".4" stroke-width="1.4" stroke-dasharray="6 5"/>`
   +MK.loopCoil({p:"ca3",cx:CA3G.coil.cx,cy:CA3G.coil.cy,
      r:64+sm.R*4,turnsVis:18,on:b.power,
      label:T(sd.nameAr,sd.nameEn),labelW:210})
   +MK.axisRuler({p:"ca3",x1:CA3G.ruler.x1,x2:CA3G.ruler.x2,y:CA3G.ruler.y,
      zeroX:CA3G.ruler.zeroX,labels:labels,
      label:T("موضع المجس x من مركز الملف (cm)","PROBE POSITION x FROM COIL CENTRE (cm)"),labelW:250})
   +MK.rail({p:"ca3",x1:96,x2:624,y:CA3G.ruler.y+58})
   +MK.carriage({p:"ca3",cx:px,y:CA3G.ruler.y+58,w:120})
   +`<line x1="${px}" y1="${CA3G.ruler.y+42}" x2="${px}" y2="${py+16}" stroke="url(#ca3-steel)" stroke-width="7" stroke-linecap="round"/>
     <polygon points="${px},${CA3G.ruler.y+16} ${px-8},${CA3G.ruler.y+2} ${px+8},${CA3G.ruler.y+2}" fill="#f0b93e" stroke="#7c5510"/>`
   +MK.hallProbe({p:"ca3",x:px-4,y:py,
      label:T("مجس هول","HALL")})
   +(LAB_CA3.TILTS[b.tilt]>0
     ?`<text x="${px}" y="${py-64}" text-anchor="middle" font-size="13" font-weight="800" fill="#ffb3a7">tilt ${LAB_CA3.TILTS[b.tilt]}°</text>`:"")
   +(b.shift
     ?`<text x="${px}" y="${py+44}" text-anchor="middle" font-size="12" font-weight="800" fill="#ffb3a7">${T("خارج المحور 2 cm","OFF AXIS 2 cm")}</text>`:"")
   +MK.digitalMeter({p:"ca3",x:CA3G.amm.x,y:CA3G.amm.y,
      w:CA3G.amm.w,h:CA3G.amm.h,valueText:ca3Fmt2(st.I),
      label:T("أميتر الملف","COIL AMMETER"),unit:"A"})
   +MK.digitalMeter({p:"ca3",x:CA3G.hall.x,y:CA3G.hall.y,
      w:CA3G.hall.w,h:CA3G.hall.h,valueText:ca3Fmt3(st.B),
      label:T("مجال المجس B","PROBE FIELD B"),unit:"mT"})
   +MK.psu({p:"ca3",x:CA3G.psu.x,y:CA3G.psu.y,w:CA3G.psu.w,h:CA3G.psu.h,
      on:b.power,label:T("مصدر مستمر","DC SUPPLY")})
   +MK.knob({p:"ca3",cx:CA3G.knob.cx,cy:CA3G.knob.cy,r:CA3G.knob.r,
      angle:ca3KnobAngle(b.ist),label:T("مقبض التيار","CURRENT KNOB"),labelW:116})
   +MK.knob({p:"ca3",cx:CA3G.tilt.cx,cy:CA3G.tilt.cy,r:24,
      angle:-60+b.tilt*60,
      label:T("ميل المجس "+LAB_CA3.TILTS[b.tilt]+"°","PROBE TILT "+LAB_CA3.TILTS[b.tilt]+"°"),labelW:124})
   +MK.bridgeSwitch({p:"ca3",cx:CA3G.bridge.cx,cy:CA3G.bridge.cy,
      rev:b.shift,
      labelF:T("على المحور","AXIS"),labelR:T("منزاح","OFF")})
   +MK.pads({p:"ca3",minus:{x:CA3G.pads.minus.x,y:CA3G.pads.y,w:CA3G.pads.minus.w,h:CA3G.pads.h},
      plus:{x:CA3G.pads.plus.x,y:CA3G.pads.y,w:CA3G.pads.plus.w,h:CA3G.pads.h}});
}
function buildCa3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=ca3GenSamples();
    b.ix=1;b.power=true;b.tilt=0;b.shift=false;b.ist=5;b.x=0;
    b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="ca3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="ca3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل محور الملف الدائري: اسحب عربة مجس هول بيدك على المسطرة على جانبي مركز الملف، وأدر مقبض التيار بسحبه دائريًا أو وسادتي الخطوة، والمس مفتاح طاقة المصدر ومقبض الميل وجسر الإزاحة، وبدّل الملفات من قائمة العينات في الدوك","The circular-coil axis workspace: drag the Hall-probe carriage by hand along the ruler on both sides of the coil centre, turn the current knob by dragging it round or with its step pads, tap the supply rocker, the tilt knob and the shift bridge, and switch coils from the dock sample popover")}"><svg id="ca3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة واقعية: ملف دائري قائم ومجس هول على عربة تنزلق على مسطرة محور ومصدر ومقبض تيار وأميتر ومقياس مجال رقمي","A realistic bench: a standing circular coil, a Hall probe on a carriage sliding on an axis ruler, a supply, a current knob, an ammeter and a digital field meter")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="ca3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="ca3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs82-ctl" id="ca3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="ca3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="ca3Hint"></p>
   <div id="ca3TblPanel" style="display:none"></div>
   <div id="ca3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ca3Hint"),svg=q("#ca3Svg");
  const smp=()=>ca3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=ca3SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_CA3.SAMPLES[sm.ix0],ex=ca3Extract(sm.rows,sm),st=ca3State(b,sm);
    const done=b.samples.filter(s2=>ca3Extract(s2.rows,s2).ok).length;
    const tb=q("#ca3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#ca3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل قياس x = "+b.x+" cm","Record the x = "+b.x+" cm run");
    const ro=q("#ca3Readout");
    if(ro)ro.textContent=T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#ca3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id82=T(sd.nameAr,sd.nameEn)+" ("+(b.ix+1)+"/3)";
        const rec82=T("اتسجل: ","Recorded: ")+sm.rows.length
          +T(" صفوف · مواضع محسوبة "," rows · counted positions ")
          +ex.gates.distinct+T(" من "," of ")+LAB_CA3.NEED
          +T(" · مدى x "," · x span ")+ex.gates.span+" cm / "+LAB_CA3.SPAN+" cm"
          +(ex.gates.hasCentre?T(" · المركز محسوب"," · the centre is counted"):T(" · لا مركز بعد"," · no centre yet"))
          +T(" · يسار "," · left ")+ex.gates.left+T(" ويمين "," and right ")+ex.gates.right
          +(ex.gates.hasFar?T(" · موضع بعيد محسوب"," · a far position is counted"):T(" · لا موضع بعيد بعد"," · no far position yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · ملفات مكتملة "," · completed coils ")+done+"/3.";
        let step82,nxt82;
        if(!b.power){
          step82=T("الخطوة: ","Step: ")+id82+T(": المصدر مطفأ فلا مجال على المحور ومقياس المجس على الصفر، والتسجيل مرفوض الآن.",": the supply is off, so there is no field on the axis and the probe meter reads zero, and recording is refused now.");
          nxt82=T("شغّل المصدر من مفاتيح المنصة في القائمة الجانبية أو مفتاحه في المشهد، ثم حرّك المجس وسجّل.","Switch the supply on at the bench switches in the side menu or its rocker in the scene, then move the probe and record.");
        }else if(LAB_CA3.TILTS[b.tilt]>0){
          step82=T("الخطوة: ","Step: ")+id82+T(": مجس هول مائل "+LAB_CA3.TILTS[b.tilt]+"° عن المحور، فأي صف الآن مستبعد وسببه مسمّى لأن المجس يقيس مركبة المجال على اتجاهه فقط.",": the Hall probe is tilted "+LAB_CA3.TILTS[b.tilt]+"° off the axis, so any row now is excluded with its cause named because the probe measures only the field component along itself.");
          nxt82=T("أعد مقبض الميل إلى صفر بلمسه أو من القائمة الجانبية، ثم اقرأ وسجّل.","Return the tilt knob to zero by tapping it or from the side menu, then read and record.");
        }else if(b.shift){
          step82=T("الخطوة: ","Step: ")+id82+T(": مجس هول منزاح 2 cm عن خط المحور، فأي صف الآن مستبعد وسببه مسمّى لأن المجال خارج المحور قيمة مختلفة حقًا.",": the Hall probe is shifted 2 cm off the axis line, so any row now is excluded with its cause named because the off-axis field is a genuinely different value.");
          nxt82=T("أعد جسر الإزاحة إلى على المحور بلمسه أو من القائمة الجانبية، ثم اقرأ وسجّل.","Return the shift bridge to on-axis by tapping it or from the side menu, then read and record.");
        }else if(ex.ok){
          step82=T("الخطوة: ","Step: ")+id82+T(": تسعة مواضع محسوبة على جانبي المركز والاستخراج مفتوح.",": nine counted positions on both sides of the centre, and the extraction is open.");
          nxt82=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس موضعًا آخر لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another position to strengthen the slope.");
        }else{
          step82=T("الخطوة: ","Step: ")+id82+T(": المجس عند x = "+b.x+" cm والمجال على مجس هول عند تيار على الأميتر.",": the probe stands at x = "+b.x+" cm and the field on the Hall probe at the current on the ammeter.");
          nxt82=T("اقرأ المسطرة ومقياس المجس وسجّل الصف، ثم انتقل إلى الموضع التالي المقترح x = "+st.nextX+" cm.","Read the ruler and the probe meter and record the row, then move to the next suggested position x = "+st.nextX+" cm.");
        }
        stx.textContent=step82+"\n"+rec82+"\n"+T("اللي جاي: ","Next: ")+nxt82;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintCa3Data(session);};
  session._ca3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sd=LAB_CA3.SAMPLES[smp().ix0];
    hint.textContent=T("بدّلت الملف الدائري إلى "+sd.nameAr+": صفوفه محفوظة كما تركتها، وبيانات الملفات الأخرى محفوظة ولا تتداخل أبدًا.",
      "You switched the circular coil to "+sd.nameEn+": its rows are preserved exactly as you left them, and the data of the other coils are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const announce=()=>{
    const st=ca3State(b,smp());
    hint.textContent=!b.power
      ?T("المصدر مطفأ فلا مجال على المحور بعد. شغّل المصدر لترسم خريطة المجال.","The supply is off, so there is no field on the axis yet. Switch the supply on to map the field.")
      :T("المجس عند x = "+b.x+" cm والمجال على مجس هول "+ca3Fmt3(st.B)+" mT عند تيار "+ca3Fmt2(st.I)+" A"+(b.shift?" والمجس منزاح عن المحور فأي صف الآن مستبعد. أعد الإزاحة إلى المحور.":". اقرأ المسطرة والمقياس وسجّل الصف."),
        "The probe stands at x = "+b.x+" cm and the field is "+ca3Fmt3(st.B)+" mT at a current of "+ca3Fmt2(st.I)+" A"+(b.shift?" with the probe shifted off the axis, so any row now is excluded. Return the shift to the axis.":". Read the ruler and the meter and record the row."));
  };
  const setIst=v=>{
    const nv=Math.max(0,Math.min(LAB_CA3.CURR.length-1,Math.round(v)));
    if(nv===b.ist){paintAll();return;}
    b.ist=nv;paintAll();announce();
  };
  const setX=v=>{
    const nv=Math.max(-LAB_CA3.XMAX,Math.min(LAB_CA3.XMAX,Math.round(v)));
    if(nv===b.x){paintAll();return;}
    b.x=nv;paintAll();announce();
  };
  const togglePower=()=>{
    b.power=!b.power;paintAll();
    const st=ca3State(b,smp());
    hint.textContent=b.power
      ?T("يعمل المصدر: التيار على الأميتر والمجال قائم على المحور وقراءته عند المجس على مجس هول. اقرأ وسجّل.","The supply is on: the current on the ammeter, the field stands on the axis and its reading stands on the Hall probe. Read and record.")
      :T("أطفأت المصدر: انهار المجال على المحور فعاد مقياس المجس إلى الصفر، ولا تسجيل والمصدر مطفأ.","You switched the supply off: the field on the axis collapsed and the probe meter returned to zero, and there is no recording with the supply off.");
  };
  const cycleTilt=()=>{
    b.tilt=(b.tilt+1)%LAB_CA3.TILTS.length;paintAll();
    const st=ca3State(b,smp());
    hint.textContent=LAB_CA3.TILTS[b.tilt]===0
      ?T("أعدت ميل مجس هول إلى صفر: المجس على المحور تمامًا وقراءته على مجس هول هي المجال الكامل. اقرأ وسجّل.","You returned the Hall-probe tilt to zero: the probe lies exactly on the axis and its reading on the Hall probe is the whole field. Read and record.")
      :T("أملت مجس هول "+LAB_CA3.TILTS[b.tilt]+"° بمقبض الميل: القراءة صارت "+ca3Fmt3(st.B)+" mT، مركبة المجال على اتجاه المجس فقط، فأي صف الآن مستبعد وسببه مسمّى. أعد الميل إلى صفر قبل القياس.","You tilted the Hall probe "+LAB_CA3.TILTS[b.tilt]+"° with the tilt knob: the reading became "+ca3Fmt3(st.B)+" mT, only the field component along the probe, so any row now is excluded with its cause named. Return the tilt to zero before measuring.");
  };
  const toggleShift=()=>{
    b.shift=!b.shift;paintAll();
    const st=ca3State(b,smp());
    hint.textContent=b.shift
      ?T("أزحت مجس هول 2 cm عن خط المحور بجسر الإزاحة: القراءة صارت على مجس هول، قيمة المجال خارج المحور المختلفة حقًا عن قيمة المحور عند الموضع نفسه، فأي صف الآن مستبعد وسببه مسمّى. أعد المجس إلى خط المحور.","You shifted the Hall probe 2 cm off the axis line with the shift bridge: the reading on the Hall probe became the off-axis value, the off-axis field value genuinely different from the axial value at the same position, so any row now is excluded with its cause named. Return the probe to the axis line.")
      :T("أعدت مجس هول إلى خط المحور بجسر الإزاحة: القراءة "+ca3Fmt3(st.B)+" mT هي قيمة القانون المحوري. اقرأ وسجّل.","You returned the Hall probe to the axis line with the shift bridge: the reading "+ca3Fmt3(st.B)+" mT is the value of the axial law. Read and record.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_CA3.SAMPLES[sm.ix0],ex=ca3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة المصدر","Supply power"),sub:b.power?T("يعمل","ON"):T("مطفأ","OFF"),on:b.power},
         {label:T("ميل مجس هول","Hall-probe tilt"),sub:LAB_CA3.TILTS[b.tilt]+"°",on:b.tilt>0},
         {label:T("إزاحة المجس","Probe shift"),sub:b.shift?T("منزاح 2 cm","Shifted 2 cm"):T("على المحور","On axis"),on:b.shift}],
       pick:i=>{if(session.finished)return;if(i===0)togglePower();else if(i===1)cycleTilt();else toggleShift();}},
      {title:T("تيار الملف","Coil current"),
       options:LAB_CA3.CURR.map((v,i)=>({label:v+" A",
         sub:i===b.ist?T("التيار الآن","Current now"):T("المجال يتناسب معه","The field scales with it"),
         on:i===b.ist})),
       pick:i=>{if(!session.finished)setIst(i);}},
      {title:T("موضع المجس x (cm)","Probe position x (cm)"),
       options:[-15,-13,-11,-9,-7,-5,-3,0,3,5,7,9,11,13,15].map(v=>({
         label:"x = "+v+" cm",
         sub:v===b.x?T("المجس الآن","Probe now"):(ex.pts.some(p=>p.x===v)?T("محسوب في جدولك","Counted in your table"):T("لم يُقَس بعد","Not measured yet")),
         on:v===b.x})),
       pick:i=>{if(!session.finished)setX([-15,-13,-11,-9,-7,-5,-3,0,3,5,7,9,11,13,15][i]);}},
      {title:T("الملف الدائري قيد القياس","Circular coil in use"),
       lines:[T(sd.nameAr,sd.nameEn),
         T("مواضع محسوبة ","Counted positions ")+ex.gates.distinct+"/"+LAB_CA3.NEED,
         T("نصف القيمة عند x = 0.766R","The half value stands at x = 0.766R")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#ca3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#ca3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),KB=CA3G.knob,PD=CA3G.pads,px=ca3ProbeX(b);
    if(Math.abs(p.x-px)<=56&&p.y>=CA3G.axisY-80&&p.y<=CA3G.ruler.y+80){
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
    if(Math.hypot(p.x-(CA3G.psu.x+CA3G.psu.w-38),p.y-(CA3G.psu.y+CA3G.psu.h-36))<40){togglePower();e.preventDefault();return;}
    if(Math.hypot(p.x-CA3G.tilt.cx,p.y-CA3G.tilt.cy)<=44){cycleTilt();e.preventDefault();return;}
    if(Math.abs(p.x-CA3G.bridge.cx)<=60&&Math.abs(p.y-CA3G.bridge.cy)<=44){toggleShift();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e);
    if(drag.kind==="probe"){
      const nx=Math.max(-LAB_CA3.XMAX,Math.min(LAB_CA3.XMAX,
        Math.round((p.x-CA3G.ruler.zeroX)/CA3G.ruler.pxPerCm)));
      if(nx!==b.x){b.x=nx;paintScene();paintState();}
      return;
    }
    const KB=CA3G.knob;
    const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
    let d=a-drag.last;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.last=a;drag.acc+=d;
    const v=Math.max(0,Math.min(LAB_CA3.CURR.length-1,
      Math.round(drag.start+drag.acc*(LAB_CA3.CURR.length-1)/270)));
    if(v!==b.ist){b.ist=v;paintScene();paintState();}
  });
  const endDrag=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    drag=null;paintAll();announce();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#ca3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"){e.preventDefault();setX(b.x+1);}
    else if(e.key==="ArrowLeft"){e.preventDefault();setX(b.x-1);}
    else if(e.key==="ArrowUp"){e.preventDefault();setIst(b.ist+1);}
    else if(e.key==="ArrowDown"){e.preventDefault();setIst(b.ist-1);}
  });
  q("#ca3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=ca3State(b,sm);
    if(!b.power){
      hint.textContent=T("التسجيل مرفوض الآن: المصدر مطفأ فلا مجال على المحور وقراءة المجس صفر، وأي صف الآن بلا خريطة ويُفسد خطك. شغّل المصدر بمفتاحه أو من القائمة الجانبية ثم اقرأ وسجّل.",
        "Recording is refused now: the supply is off, so there is no field on the axis and the probe reading is zero, and any row now carries no map and would spoil your line. Switch the supply on with its rocker or from the side menu, then read and record.");
      return;
    }
    if(sm.rows.length>=LAB_CA3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف هذا الملف: أكمل من الرسم والاستخراج أو احذف صفًا من جدوله.","You reached the maximum number of rows for this coil: continue from the graph and extraction, or delete a row from its table.");return;}
    typeRec([
      {title:"Probe position x",unit:"cm",min:-16,max:16,_true:b.x,
       hint:T("اقرأ موضع المجس على المسطرة واكتبه بنفسك بإشارته.","Read the probe position on the ruler and type it yourself with its sign.")},
      {title:"Current I",unit:"A",min:0.1,max:4,_true:st.I,
       hint:T("اقرأ الأميتر واكتب التيار بنفسك.","Read the ammeter and type the current yourself.")},
      {title:"Field B",unit:"mT",min:0,max:20,_true:st.B,
       hint:T("اقرأ مجس هول واكتب المجال بنفسك بأرقامه العشرية الثلاثة كما يعرضها العداد (دقته 0.001 mT)؛ يتسجل كما كتبته.","Read the Hall probe and type the field yourself with its three decimal places exactly as the meter displays it (its resolution is 0.001 mT); recorded as typed.")}],
    function(vals){
    const xv=vals[0],Iv=vals[1],Bv=vals[2];
    const cause=LAB_CA3.TILTS[b.tilt]>0?"tilted"
      :b.shift?"shifted"
      :sm.rows.some(r=>r.counted&&r.x===xv&&r.ist===b.ist)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({x:xv,ist:b.ist,I:Iv,B:Bv,boI:Bv/Iv,
      counted:!cause,cause:cause});
    if(cause==="tilted")hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف، لكنه مستبعد من الاستخراج: مجس هول مائل "+LAB_CA3.TILTS[b.tilt]+"° فقراءته "+ca3Fmt3(Bv)+" mT مركبة المجال على اتجاهه فقط وتهبط دون الخط. المطلوب: ميل صفر، والموضع التالي المقترح x = "+ca3NextX(sm)+" cm.",
      "You recorded row "+rowN+" for this coil, but it is excluded from the extraction: the Hall probe is tilted "+LAB_CA3.TILTS[b.tilt]+"°, so its reading "+ca3Fmt3(Bv)+" mT is only the field component along itself and falls below the line. What is required: zero tilt, the next suggested position being x = "+ca3NextX(sm)+" cm.");
    else if(cause==="shifted")hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف، لكنه مستبعد من الاستخراج: المجس منزاح 2 cm عن خط المحور فقراءته "+ca3Fmt3(Bv)+" mT قيمة المجال خارج المحور، مختلفة حقًا عن قيمة القانون المحوري عند الموضع نفسه. المطلوب: المجس على خط المحور، والموضع التالي المقترح x = "+ca3NextX(sm)+" cm.",
      "You recorded row "+rowN+" for this coil, but it is excluded from the extraction: the probe is shifted 2 cm off the axis line, so its reading "+ca3Fmt3(Bv)+" mT is the off-axis field value, genuinely different from the axial-law value at the same position. What is required: the probe on the axis line, the next suggested position being x = "+ca3NextX(sm)+" cm.");
    else if(cause)hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف، لكنه مستبعد من الاستخراج: الموضع x = "+xv+" cm عند هذا التيار محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: مواضع مختلفة على جانبي المركز، والموضع التالي المقترح x = "+ca3NextX(sm)+" cm.",
      "You recorded row "+rowN+" for this coil, but it is excluded from the extraction: the position x = "+xv+" cm at this current is already counted in your table, and repeating it adds no new point to the line. What is required: different positions on both sides of the centre, the next suggested being x = "+ca3NextX(sm)+" cm.");
    else hint.textContent=T("سجّلت الصف "+rowN+" لهذا الملف: المجس عند x = "+xv+" cm والمجال على مجس هول "+ca3Fmt3(Bv)+" mT عند تيار "+ca3Fmt2(Iv)+" A، وهو محسوب في الاستخراج. الموضع التالي المقترح x = "+ca3NextX(sm)+" cm.",
      "You recorded row "+rowN+" for this coil: the probe at x = "+xv+" cm and the field "+ca3Fmt3(Bv)+" mT at a current of "+ca3Fmt2(Iv)+" A, and it counts in the extraction. The next position suggested is x = "+ca3NextX(sm)+" cm.");
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 82 readings table, graph and extraction ---------- */
function paintCa3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ca3TblPanel"),pD=stage.querySelector("#ca3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=ca3Smp(b),sd=LAB_CA3.SAMPLES[smp.ix0];
  const ex=ca3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="tilted"
    ?T("مستبعد: المجس مائل فالقراءة مركبة فقط","Excluded: probe tilted, component only")
    :c==="shifted"?T("مستبعد: المجس خارج خط المحور","Excluded: probe off the axis line")
    :c==="repeat"?T("مستبعد: موضع وتيار محسوبان من قبل","Excluded: a position and current already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,"the "+sd.nameEn.toLowerCase())}</b>${T(" · اللفات "+smp.N+" ونصف القطر مخفي حتى الاستخراج"," · "+smp.N+" turns, radius hidden until extraction")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>x (cm)</th><th>${T("التيار I (A)","Current I (A)")}</th><th>B (mT)</th><th>B/I (mT/A)</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.x}</td><td dir="ltr">${ca3Fmt2(r.I)}</td><td dir="ltr">${ca3Fmt3(r.B)}</td><td dir="ltr">${ca3Fmt3(r.boI)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delca3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="ca3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذا الملف والبدء من جديد","Clear all rows of this coil and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delca3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delca3,1);if(session._ca3Paint)session._ca3Paint();});
  const clr=pT.querySelector("#ca3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];if(session._ca3Paint)session._ca3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : (b₀/b)⅔ ضد x²، ونصف القطر من ميل الخط"," : (b0/b) to the two thirds against x squared, and the radius from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:ex.inter}:null;
  const centreRows=smp.rows.filter(r=>r.counted&&r.x===0);
  const b0pre=centreRows.length
    ?centreRows.reduce((s2,r)=>s2+r.boI,0)/centreRows.length:null;
  out+=labPlot12(ex.ok?ex.pts.map(p=>({x:p.x2,y:p.y}))
      :(b0pre?ex.pts.map(p=>({x:p.x*p.x,y:Math.pow(b0pre/p.boI,2/3)})):[]),
    {prefix:"ca3G",
    aria:T("رسم القانون المحوري المُخطَّط من صفوفك","Graph of the linearised axial law from your rows"),
    xTitle:T("x² (cm²)","x² (cm²)"),
    yTitle:T("(b₀/b)⅔","(b0/b)⅔"),
    xMin:0,yMin:0,xMax:260,yMax:18,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد تسعة مواضع محسوبة مختلفة بمدى 20 cm على الأقل، بينها المركز وثلاثة على كل جانب وموضع عند 11 cm أو أكثر، كلها بميل صفر وعلى خط المحور: مواضعك المحسوبة الآن ","The extraction opens after nine different counted positions spanning at least 20 cm, among them the centre, three on each side and a position at 11 cm or more, all at zero tilt on the axis line: your counted positions now are ")}${AR(g.distinct)}${T(" ومداها "," with a span of ")}${g.span} cm${g.hasCentre?T(" وبينها المركز"," and the centre among them"):T(" ولا مركز بينها بعد، والمركز لازم لقيمة b₀"," and no centre among them yet, and the centre is needed for b0")}${T(" ويسار "," and left ")}${g.left}${T(" ويمين "," and right ")}${g.right}${g.hasFar?T(" وموضع بعيد محسوب"," and a far position counted"):T(" ولا موضع بعيد بعد"," and no far position yet")}${T(". أكمل الخريطة على جانبي المركز حتى يثبت ميل الخط.",". Complete the map on both sides of the centre so the slope of the line is pinned down.")}</p>`;
    if(g.tilted)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد للميل، فالمجس المائل يقيس مركبة المجال على اتجاهه فقط ونقطته تنحرف عن الخط. المطلوب: ميل صفر.","The honesty gate: your table holds a row excluded for tilt, for a tilted probe measures only the field component along itself and its point leaves the line. What is required: zero tilt.")}</p>`;
    if(g.shifted)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد للإزاحة، فالمجال خارج المحور قيمة مختلفة حقًا عن قيمة القانون المحوري. المطلوب: المجس على خط المحور.","The honesty gate: your table holds a row excluded for shifting, for the off-axis field is a genuinely different value from the axial-law value. What is required: the probe on the axis line.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لتكرار موضعه وتياره، فالنقطة الواحدة لا تتكرر على الخط. المطلوب: مواضع مختلفة على جانبي المركز.","The honesty gate: your table holds a row excluded for repeating its position and current, for one point does not repeat on the line. What is required: different positions on both sides of the centre.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("النقطة ","Point ")}${AR(pi+1)}${T(": موضع "," : position ")}x = ${p.x} cm${T(" ومجال "," and field ")}${ca3Fmt3(p.B)} mT</span><b dir="ltr">x² = ${p.x2}, (b₀/b)⅔ = ${p.y.toFixed(3)}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("قيمة المركز من صف المركز في جدولك، ضد النظرية μ₀N/2R","The centre value from the centre row of your table, against the theory mu0 N over 2R")}</span><b dir="ltr">b₀ = ${ca3Fmt3(ex.b0)} mT/A vs ${ca3Fmt3(ex.b0Acc)} mT/A (error ${ex.b0Err.toFixed(2)}%)</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">points n = ${ex.n}, Σx² = ${ex.sumX.toFixed(0)}, Σy = ${ex.sumY.toFixed(2)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("ميل خط أفضل مطابقة وقاطعه","The slope of the best fit line and its intercept")}</span><b dir="ltr">slope = ${ex.slope.toFixed(5)} /cm², intercept = ${ex.inter.toFixed(3)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض: الميل هو 1/R² فيخرج نصف القطر","Substituting: the slope is 1 over R squared, so the radius comes out")}</span><b dir="ltr">R = 1/√slope = ${ex.Rest.toFixed(2)} cm</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("نصف القطر المقبول لهذا الملف، يُكشف عند الاستخراج، ونسبة خطأ مستخرجك عنه","The accepted radius of this coil, revealed at extraction, and the percentage error of your extraction against it")}</span><b dir="ltr">R accepted = ${smp.R} cm (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="ca3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=ca3Extract(s2.rows,s2);
    return T("الملف ","Coil ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه R = ","complete, its extraction R = ")+e2.Rest.toFixed(2)+T(" cm بخطأ "," cm with an error of ")+e2.err.toFixed(2)+"%":T("مواضع محسوبة ","counted positions ")+e2.gates.distinct+"/"+LAB_CA3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#ca3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:82,rows:smp.rows.filter(r=>r.counted).map(r=>[r.x,r.B]),
      cols:{x:["الموضع x (cm)","Position x (cm)"],B:["المجال B (mT)","Field B (mT)"]},
      meta:{coil:smp.key,runs:ex.n,slope:+ex.slope.toFixed(5),rExt:+ex.Rest.toFixed(2)},
      graph:{pts:ex.pts.map(p=>[p.x2,+p.y.toFixed(3)])},
      result:{sym:"R",value:+ex.Rest.toFixed(2),unit:"cm",accepted:smp.R,errPct:ex.err}};}catch(e){}
    const explain=T(
      "رسمت خريطة مجال "+sd.nameAr+" على محوره: حرّكت مجس هول بيدك على المسطرة على جانبي المركز وقرأت المجال عند كل موضع، فوجدته أعظم ما يكون عند المركز وهابطًا بتماثل على الجانبين، إلى النصف عند نحو 0.766 من نصف القطر. خطّطت القانون برسم (b₀/b)⅔ ضد x² فجاءت نقاطك على خط مستقيم ميله "+ex.slope.toFixed(5)+" لكل cm² وقاطعه "+ex.inter.toFixed(3)+" قريب من الواحد كما يفرض القانون، فخرج نصف القطر R = "+ex.Rest.toFixed(2)+" cm ضد المعلن "+smp.R+" cm بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: القانون المحوري يحمل نصف القطر في شكله كله، فتخطيطه خطًا مستقيمًا يجعل الميل قياسًا له.",
      "You mapped the field of the "+sd.nameEn.toLowerCase()+" coil along its axis: you moved the Hall probe by hand on the ruler on both sides of the centre and read the field at every position, finding it greatest at the centre and falling symmetrically on both sides, to one half at about 0.766 of the radius. You linearised the law by plotting (b0/b) to the two thirds against x squared and your points fell on a straight line of slope "+ex.slope.toFixed(5)+" per cm² and intercept "+ex.inter.toFixed(3)+", close to one as the law demands, giving the radius R = "+ex.Rest.toFixed(2)+" cm against the accepted "+smp.R+" cm, an error of "+ex.err.toFixed(2)+" percent. The lesson: the axial law carries the radius in its whole shape, so linearising it into a straight line makes the slope a measurement of it.");
    completeExp(session.exp,score,explain);
    if(session._ca3Paint)session._ca3Paint();
  };
}
/* ---------- Exp 82 registration glue ---------- */
LAB_BENCH_BUILDERS[82]=buildCa3Bench;
window.ORB_LAB_82={meta:{id:82,engine:"1.0"},
  mount:function(session){return buildCa3Bench(session);},
  paintData:function(session){return paintCa3Data(session);},
  extract:ca3Extract,scene:ca3SceneInner,smp:ca3Smp,
  state:ca3StateOf,CA:LAB_CA3,genSamples:ca3GenSamples,
  bDisp:ca3Bdisp,factor:ca3Factor};
