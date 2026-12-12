/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 72 (latent heat of
   fusion of ice, Heat Specialty Batch 2 conversion to the
   optics standard). The student first determines the water
   equivalent W of the calorimeter by mixing 100 g of cold
   water with 100 g of warm water, then records the prepared
   warm water, then drops ice cubes portion by portion into
   it, stirring by hand and reading the balance (1 g) and the
   glass thermometer (0.5 deg C) at each equilibrium. Each
   portion gives a cumulative melting heat Qm against the
   cumulative ice mass mi; the graph is a straight line
   through the origin whose slope is the latent heat L, with
   the mean of the per-portion values shown beside it. Three
   calorimeter setups (true W = 10, 15, 20 g, hidden until the
   calibration) keep their own calibration, rows and
   extraction; completing one setup is enough. Aim audit
   (2026-12-11): the shipped procedure already demanded a
   measured water equivalent, at least six portions and a
   15 deg C fall with graph and slope, so it stands. Constants
   honest: c water 4.186 J/g/K, L accepted 334 J/g = kJ/kg.
   Per-session seeded scatter at instrument granularity: the
   equilibrium thermometer reading carries orbScatter amp
   0.12 deg C on its 0.5 deg C grid (the calibration mixture
   temperature is generated exactly on the grid, as shipped,
   so W recovers exactly), and the warm mass, temperature and
   cube size are drawn per session, so no two students record
   identical stamped readings while the extraction stays
   inside tolerance (200-seed audit).
   Registration: LAB_BENCH_BUILDERS[72] = buildLh3Bench and
   window.ORB_LAB_72. Descriptor, theory and quiz stay in
   index.html; the fs72 shell reads this module at run time.
   Apparatus drawn with ORB_HEAT_KIT (calorimeter, thermometer
   with magnified strip, dial balance) extended in-scene
   (beaker, ice tray); samples in the dock popover only, pour,
   stir and drop-cube controls in the glass side menu and as
   hand controls in the scene. No in-scene panels or
   permanent text.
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
/* ---------- Exp 72 constants and the mixture physics ---------- */
const LAB_LH3={
  C:4.186,           /* specific heat of water, J/g/K */
  L:334,             /* accepted latent heat of fusion, J/g = kJ/kg */
  NEED:6,FALL:15,    /* stated extraction gates: portions, fall deg C */
  MAXROWS:12,
  CALS:[]
};
(function(){
  for(let t1h=40;t1h<=50;t1h++)for(let t2h=116;t2h<=136;t2h++)for(let W=10;W<=24;W++){
    const num=100*t1h+100*t2h+W*t1h,den=200+W;
    if(num%den===0)LAB_LH3.CALS.push({T1:t1h/2,T2:t2h/2,W:W,Tm:(num/den)/2});
  }
})();
function lh3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function lh3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function lh3Tf(M,T1,mi){return (M*LAB_LH3.C*T1-mi*LAB_LH3.L)/(M*LAB_LH3.C+mi*LAB_LH3.C);}
function lh3TrayK(M,T1,s){
  let K=4;
  while(K<6&&lh3Tf(M,T1,(K+1)*s)>=9)K++;
  return K;
}
function lh3Gen(W){
  for(let guard=0;guard<500;guard++){
    const mw=[160,180,200,220][ri(0,3)];
    const T1=[44,46,48,50,52,54][ri(0,5)];
    const s=[13,14,15,16,17,18][ri(0,5)];
    const M=mw+W;
    if(T1-lh3Tf(M,T1,6*s)<15)continue;
    if(lh3Tf(M,T1,6*s)<9)continue;
    return {mw:mw,T1:T1,s:s,K:6};
  }
  return {mw:200,T1:48,s:15,K:6};
}
function lh3GenSamples(){
  return [10,15,20].map((W,i)=>{
    const cals=LAB_LH3.CALS.filter(c=>c.W===W);
    const cal=cals[ri(0,cals.length-1)],g=lh3Gen(W);
    return {key:"cal"+W,ix0:i,calTrue:cal,mwTrue:g.mw,T1true:g.T1,
      s:g.s,tray:g.K,phase:"calA",cal:null,W:null,setup:null,
      cubesIn:0,pending:false,stirs:0,Tcur:cal.T1,rows:[]};
  });
}
function lh3Smp(b){return b.samples[b.ix];}
function lh3Target(sm){
  if(sm.phase==="calA"||sm.phase==="calB")return sm.calTrue.T1;
  if(sm.phase==="calMix")return sm.calTrue.Tm;
  if(sm.phase==="setup")return sm.T1true;
  if(sm.cubesIn===0)return sm.T1true;
  return lh3Tf(sm.mwTrue+sm.calTrue.W,sm.T1true,sm.cubesIn*sm.s);
}
/* Standing thermometer reading on the 0.5 deg C grid; the
   equilibrium of a melting portion carries the seeded scatter. */
function lh3DispT(sm){
  let t=sm.Tcur;
  if(sm.phase==="ice"&&sm.pending)
    t+=((typeof orbScatter==="function")
      ?orbScatter("lh72t:"+sm.key+":"+sm.cubesIn,0.12):0);
  return Math.round(t*2)/2;
}
function lh3Balance(sm){
  if(sm.phase==="calA"||sm.phase==="calB")return 100;
  if(sm.phase==="calMix")return 200;
  return sm.mwTrue+sm.cubesIn*sm.s;
}
function lh3State(b,sm){
  return {phase:sm.phase,Tcur:sm.Tcur,dispT:lh3DispT(sm),
    bal:lh3Balance(sm),stirs:sm.stirs,pending:sm.pending,
    cubesIn:sm.cubesIn,tray:sm.tray,W:sm.W,settled:!!b.settled,
    moving:!!b.moving};
}
/* The extraction, pure: cumulative melting heat against
   cumulative ice mass from the recorded portions, slope
   through the origin and mean of the per-portion values.
   Opens with a measured W, at least six portions and a
   total fall of at least 15 deg C. */
function lh3Extract(rows,sm){
  const counted=(rows||[]).filter(r=>r.counted);
  const excluded=(rows||[]).filter(r=>!r.counted);
  const gates={counted:counted.length,distinct:counted.length,
    need:LAB_LH3.NEED,hasW:!!(sm&&sm.W!=null&&sm.setup),
    fall:0,repeat:false};
  if(!sm||sm.W==null||!sm.setup)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:[]};
  const M=sm.setup.mw+sm.W,T1=sm.setup.T1;
  const pts=counted.map((r,i)=>{
    const prev=i===0?sm.setup.mw:counted[i-1].bal;
    const mi=r.bal-sm.setup.mw,dMi=r.bal-prev,Tf=r.Tf;
    const Qout=M*LAB_LH3.C*(T1-Tf),Qw=mi*LAB_LH3.C*Tf,Qm=Qout-Qw;
    return {bal:r.bal,dMi:dMi,mi:mi,Tf:Tf,Qout:Qout,Qw:Qw,Qm:Qm,
      Lk:mi>0?Qm/mi:NaN};
  });
  if(pts.length)gates.fall=T1-pts[pts.length-1].Tf;
  const bad=pts.some(p=>!(p.dMi>0)||!(p.mi>0)||!(p.Lk>0)||!(p.Tf<T1));
  gates.bad=bad;
  if(bad||pts.length<LAB_LH3.NEED||gates.fall<LAB_LH3.FALL)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts,M:M,T1:T1};
  const mean=pts.reduce((a,p)=>a+p.Lk,0)/pts.length;
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=p.mi*p.mi;sxy+=p.mi*p.Qm;});
  const slope=sxy/sxx;
  const err=Math.abs(slope-LAB_LH3.L)/LAB_LH3.L*100;
  const errMean=Math.abs(mean-LAB_LH3.L)/LAB_LH3.L*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    M:M,T1:T1,n:pts.length,sumXX:sxx,sumXY:sxy,slope:slope,mean:mean,
    err:err,errMean:errMean};
}
function lh3StateOf(b,sm){return lh3State(b,sm);}
/* ---------- Exp 72 flagship scene: calorimeter on the dial
   balance, glass thermometer with magnified strip, warm-water
   beaker, ice tray. 720 x 500, ORB_HEAT_KIT. */
const LH3G={cal:{x:120,y:190,w:220,h:190},bal:{cx:230,cy:392,R:52},
  beaker:{x:470,y:210,w:130,h:120},tray:{x:452,y:368,w:216,h:82},
  stir:{cx:300,cy:150}};
function lh3SceneInner(b){
  const HK=ORB_HEAT_KIT,P="lh3";
  const sm=lh3Smp(b),st=lh3State(b,sm);
  const tempF=Math.max(0,Math.min(1,st.dispT/70));
  const cubesLeft=sm.tray-sm.cubesIn;
  let trayCubes="";
  if(sm.phase==="ice"){
    for(let i=0;i<cubesLeft;i++){
      const x=LH3G.tray.x+16+(i%4)*50,y=LH3G.tray.y+14+Math.floor(i/4)*34;
      trayCubes+=`<rect x="${x}" y="${y}" width="34" height="26" rx="5" fill="#dff2fb" stroke="#5d7d8c" stroke-width="1.3"/>
       <rect x="${x+4}" y="${y+3}" width="12" height="6" rx="3" fill="#ffffff" opacity=".7"/>`;
    }
  }
  const inWater=(sm.phase==="ice"&&sm.pending)
    ?`<rect x="196" y="252" width="30" height="24" rx="5" fill="#dff2fb" stroke="#5d7d8c" transform="rotate(-8 211 264)"/>
      <rect x="238" y="262" width="26" height="21" rx="5" fill="#dff2fb" stroke="#5d7d8c" transform="rotate(10 251 272)"/>`:"";
  const beaker=(sm.phase==="calA"||sm.phase==="calB")
    ?`<g>
       <path d="M ${LH3G.beaker.x} ${LH3G.beaker.y} h ${LH3G.beaker.w} l -12 ${LH3G.beaker.h} a 8 8 0 0 1 -8 7 h -90 a 8 8 0 0 1 -8 -7 z" fill="url(#${P}-glass)" stroke="#5d6b78" stroke-width="1.8"/>
       <path d="M ${LH3G.beaker.x+14} ${LH3G.beaker.y+44} h ${LH3G.beaker.w-28} l -8 66 h -86 z" fill="#e8a33d" opacity=".55"/>
       <text x="${LH3G.beaker.x+65}" y="${LH3G.beaker.y-14}" text-anchor="middle" font-size="10" fill="#d7dee6">${T("ماء دافئ 100 g · المس للسكب","Warm water 100 g · tap to pour")}</text>
      </g>`
    :`<text x="${LH3G.beaker.x+65}" y="${LH3G.beaker.y+40}" text-anchor="middle" font-size="10" fill="#d7dee6">${T("صينية الجليد 0 °C","Ice tray at 0 °C")}</text>`;
  return `
   ${HK.defs(P)}
   ${HK.room({p:P,benchY:448})}
   ${HK.balance({p:P,cx:LH3G.bal.cx,cy:LH3G.bal.cy,R:LH3G.bal.R,maxG:400,massG:st.bal})}
   ${HK.calorimeter({p:P,x:LH3G.cal.x,y:LH3G.cal.y,w:LH3G.cal.w,h:LH3G.cal.h,
     tempF:tempF,on:false,stirY:(sm.stirs%2)?7:0,
     label:T("مسعر معزول","INSULATED CALORIMETER"),labelW:180})}
   ${inWater}
   <text x="230" y="168" text-anchor="middle" font-size="10" fill="#d7dee6">${T("المقلّب · المسه للتقليب","Stirrer · tap to stir")}</text>
   ${HK.thermometer({p:P,x:386,top:64,bot:252,tMin:-10,tMax:80,
     value:st.dispT,label:"T °C",step:0.5,numEvery:10,
     strip:{x:422,w:40,win:6,label:T("مكبّر","Magnified")}})}
   ${beaker}
   <rect x="${LH3G.tray.x}" y="${LH3G.tray.y}" width="${LH3G.tray.w}" height="${LH3G.tray.h}" rx="10" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
   ${trayCubes}
   ${sm.phase==="ice"?`<text x="${LH3G.tray.x+108}" y="${LH3G.tray.y+LH3G.tray.h-8}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("المس مكعبًا لإسقاطه في المسعر","Tap a cube to drop it in")}</text>`:""}`;
}
/* ---------- Exp 72 bench builder ---------- */
function buildLh3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=lh3GenSamples();
    b.ix=0;b.settled=true;b.moving=false;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="lh3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="lh3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل الحرارة الكامنة: المس كأس الماء الدافئ لسكبه في المسعر، والمس المقلّب للتقليب بيدك، والمس مكعبًا في صينية الجليد لإسقاطه في الماء، وبدّل المسعرات من قائمة العينات في الدوك","The latent heat workspace: tap the warm-water beaker to pour it into the calorimeter, tap the stirrer to stir by hand, tap a cube in the ice tray to drop it into the water, and switch calorimeters from the dock sample popover")}"><svg id="lh3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة مسعر واقعية: مسعر معزول بمقلّب على ميزان قرصي وترمومتر إزازي بشريط مكبر وكأس ماء دافئ وصينية مكعبات جليد","A realistic calorimeter bench: an insulated calorimeter with stirrer on a dial balance, a glass thermometer with magnified strip, a warm-water beaker and an ice cube tray")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="lh3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="lh3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs72-ctl" id="lh3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="lh3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="lh3Hint"></p>
   <div id="lh3TblPanel" style="display:none"></div>
   <div id="lh3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#lh3Hint"),svg=q("#lh3Svg");
  const smp=()=>lh3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=lh3SceneInner(b);};
  const phaseName=sm=>sm.phase==="calA"?T("معايرة: الماء البارد","Calibration: the cold water")
    :sm.phase==="calB"?T("معايرة: الماء الدافئ في الكأس","Calibration: the warm water in the beaker")
    :sm.phase==="calMix"?T("معايرة: الخليط","Calibration: the mixture")
    :sm.phase==="setup"?T("الماء الدافئ الجاهز","The prepared warm water")
    :T("حصص الجليد","The ice portions");
  const paintState=()=>{
    const sm=smp(),ex=lh3Extract(sm.rows,sm),st=lh3State(b,sm);
    const done=b.samples.filter(s2=>lh3Extract(s2.rows,s2).ok).length;
    const tb=q("#lh3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#lh3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :sm.phase==="calA"?T("تسجيل الماء البارد","Record the cold water")
      :sm.phase==="calB"?T("تسجيل الماء الدافئ ثم السكب","Record the warm water, then pour")
      :sm.phase==="calMix"?T("تسجيل الخليط وحساب المكافئ","Record the mixture and compute W")
      :sm.phase==="setup"?T("تسجيل الماء الدافئ الجاهز","Record the prepared warm water")
      :T("تسجيل حصة الجليد "+(sm.rows.length+1),"Record ice portion "+(sm.rows.length+1));
    const ro=q("#lh3Readout");
    if(ro)ro.textContent=T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record") +(sm.W!=null?" · W = "+sm.W+" g":"");
    const stx=q("#lh3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id72=T("المسعر ","Calorimeter ")+(b.ix+1)+"/3 · "+phaseName(sm);
        const rec72=T("اتسجل: ","Recorded: ")+(sm.W!=null?T("المكافئ المائي W = ","water equivalent W = ")+sm.W+" g · ":T("لا مكافئ بعد · ","no water equivalent yet · "))
          +sm.rows.length+T(" حصص محسوبة من "," counted portions of ")+LAB_LH3.NEED
          +T(" · هبوط الحرارة "," · temperature fall ")+lh3Fmt1(ex.gates.fall)+" °C / "+LAB_LH3.FALL+" °C"
          +T(" · مسعرات مكتملة "," · completed calorimeters ")+done+"/3.";
        let step72,nxt72;
        if(sm.phase==="calA"){
          step72=T("الخطوة: ","Step: ")+id72+T(": 100 g ماء بارد في المسعر وحرارته واقفة على الترمومتر.",": 100 g of cold water stands in the calorimeter and its temperature stands on the thermometer.");
          nxt72=T("اقرأ الميزان والترمومتر وسجّل الماء البارد، ثم اقرأ حرارة الماء الدافئ في الكأس واسكبه.","Read the balance and thermometer and record the cold water, then read the warm water temperature in the beaker and pour it in.");
        }else if(sm.phase==="calB"){
          step72=T("الخطوة: ","Step: ")+id72+T(": سجّلت الماء البارد، والماء الدافئ في الكأس بجانب المسعر.",": you recorded the cold water, and the warm water stands in the beaker beside the calorimeter.");
          nxt72=T("سجّل حرارة الماء الدافئ من ترمومتر الكأس ثم اسكبه في المسعر بلمس الكأس أو من القائمة الجانبية.","Record the warm water temperature from the beaker thermometer, then pour it into the calorimeter by tapping the beaker or from the side menu.");
        }else if(sm.phase==="calMix"&&(b.moving||sm.stirs<3)){
          step72=T("الخطوة: ","Step: ")+id72+T(": الخليط يتحرك نحو حرارة اتزانه وتقليبك "+sm.stirs+" من 3.",": the mixture is moving toward its equilibrium temperature and your stirring stands at "+sm.stirs+" of 3.");
          nxt72=T("قلّب بالمقلّب بيدك ثلاث مرات على الأقل وانتظر استقرار الترمومتر، ثم سجّل الخليط.","Stir with the stirrer by hand at least three times and wait for the thermometer to settle, then record the mixture.");
        }else if(sm.phase==="calMix"){
          step72=T("الخطوة: ","Step: ")+id72+T(": الخليط متجانس ومستقر على الترمومتر.",": the mixture is uniform and settled on the thermometer.");
          nxt72=T("اقرأ الميزان والترمومتر وسجّل الخليط ليُحسب المكافئ المائي W من أرقامك.","Read the balance and thermometer and record the mixture so the water equivalent W is computed from your numbers.");
        }else if(sm.phase==="setup"){
          step72=T("الخطوة: ","Step: ")+id72+T(": المكافئ المائي W = "+sm.W+" g، والماء الدافئ الجاهز في المسعر قبل أي جليد.",": the water equivalent is W = "+sm.W+" g, and the prepared warm water stands in the calorimeter before any ice.");
          nxt72=T("اقرأ الميزان والترمومتر وسجّل الماء الدافئ، ثم أسقط مكعبات الجليد حصة بعد حصة.","Read the balance and thermometer and record the warm water, then drop the ice cubes portion by portion.");
        }else if(ex.ok){
          step72=T("الخطوة: ","Step: ")+id72+T(": حصص كافية وهبوط كافٍ والاستخراج مفتوح.",": enough portions and enough fall, and the extraction is open.");
          nxt72=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو أضف حصة أخرى لتقوية الميل.","Open the graph and extraction panel and press the finish button, or add another portion to strengthen the slope.");
        }else if(sm.pending&&(b.moving||sm.stirs<3)){
          step72=T("الخطوة: ","Step: ")+id72+T(": المكعب يذوب والحرارة تنخفض نحو اتزانها وتقليبك "+sm.stirs+" من 3.",": the cube is melting, the temperature is falling toward its equilibrium, and your stirring stands at "+sm.stirs+" of 3.");
          nxt72=T("قلّب بيدك ثلاث مرات على الأقل وانتظر الاستقرار، فالتسجيل مرفوض والحرارة تتحرك أو الخليط غير متجانس.","Stir by hand at least three times and wait for settling, for recording is refused while the temperature moves or the mixture is not uniform.");
        }else if(sm.pending){
          step72=T("الخطوة: ","Step: ")+id72+T(": الحصة مستوية ومستقرة على الميزان والترمومتر.",": the portion is uniform and settled on the balance and thermometer.");
          nxt72=T("اقرأ الميزان والترمومتر كما يعرضان الآن وسجّل الحصة.","Read the balance and thermometer as they now display and record the portion.");
        }else{
          step72=T("الخطوة: ","Step: ")+id72+T(": صينية الجليد جاهزة وفيها "+(sm.tray-sm.cubesIn)+" مكعبات.",": the ice tray is ready with "+(sm.tray-sm.cubesIn)+" cubes in it.");
          nxt72=T("المس مكعبًا في الصينية أو اختر إسقاطه من القائمة الجانبية، ثم قلّب وانتظر الاتزان وسجّل.","Tap a cube in the tray or choose dropping it from the side menu, then stir, wait for equilibrium, and record.");
        }
        stx.textContent=step72+"\n"+rec72+"\n"+T("اللي جاي: ","Next: ")+nxt72;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintLh3Data(session);};
  session._lh3Paint=paintAll;
  const moveTo=target=>{
    const sm=smp();
    if(Math.abs(target-sm.Tcur)<0.05){sm.Tcur=target;b.settled=true;b.moving=false;paintAll();return;}
    b.moving=true;b.settled=false;paintAll();
    const t0=performance.now(),from=sm.Tcur;
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      const p=Math.min(1,(now-t0)/1200);
      sm.Tcur=from+(target-from)*(1-Math.pow(1-p,2));
      paintScene();paintState();
      if(p<1)window.__raf=requestAnimationFrame(stepFn);
      else{b.moving=false;b.settled=true;sm.Tcur=target;paintAll();}
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  const fitSample=ix=>{
    if(ix===b.ix||b.moving)return;
    b.ix=ix;paintAll();
    hint.textContent=T("ركّبت المسعر "+(ix+1)+": معايرته وحصصه محفوظة كما تركتها، وبيانات المسعرات الأخرى محفوظة ولا تتداخل أبدًا.",
      "You fitted calorimeter "+(ix+1)+": its calibration and portions are preserved exactly as you left them, and the data of the other calorimeters are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const stir=()=>{
    const sm=smp();
    sm.stirs++;paintAll();
    hint.textContent=T("قلّبت الخليط بيدك ("+sm.stirs+" مرات): التقليب يجانس الحرارة حتى يقرأ الترمومتر حرارة الخليط كله لا طبقة منه.",
      "You stirred the mixture by hand ("+sm.stirs+" times): stirring makes the temperature uniform so the thermometer reads the whole mixture, not one layer of it.");
  };
  const pour=()=>{
    const sm=smp();
    if(sm.phase!=="calB"){
      hint.textContent=T("لا سكب في هذه الخطوة: الماء الدافئ يُسكب بعد تسجيل الماء البارد وحرارة الماء الدافئ في خطوة المعايرة فقط.",
        "There is no pouring in this step: the warm water is poured only after recording the cold water and the warm water temperature in the calibration step.");
      return;
    }
    if(!sm.cal||sm.cal.T2==null){
      hint.textContent=T("السكب مرفوض الآن: لم تسجّل حرارة الماء الدافئ في الكأس بعد، وبعد السكب لا تعود قراءتها ممكنة. سجّلها أولًا بزر التسجيل ثم اسكب.",
        "Pouring is refused now: you have not recorded the warm water temperature in the beaker yet, and after pouring it can never be read again. Record it first with the record button, then pour.");
      return;
    }
    sm.phase="calMix";sm.stirs=0;
    hint.textContent=T("سكبت الماء الدافئ في المسعر: قلّب بيدك ثلاث مرات على الأقل وانتظر استقرار الترمومتر عند حرارة الخليط ثم سجّل.",
      "You poured the warm water into the calorimeter: stir by hand at least three times, wait for the thermometer to settle at the mixture temperature, then record.");
    moveTo(lh3Target(sm));
  };
  const dropCube=()=>{
    const sm=smp();
    if(sm.phase!=="ice"){
      hint.textContent=T("لا جليد في هذه الخطوة: أكمل المعايرة وتسجيل الماء الدافئ الجاهز أولًا، فالحصص تبدأ بعدها.",
        "There is no ice in this step: complete the calibration and record the prepared warm water first, for the portions begin after that.");
      return;
    }
    if(sm.pending){
      hint.textContent=T("إسقاط مكعب آخر مرفوض الآن: الحصة الحالية لم تُسجَّل بعد، فكل مكعب حصة مستقلة بقراءتيها. قلّب وانتظر الاتزان وسجّل الحصة أولًا.",
        "Dropping another cube is refused now: the present portion has not been recorded yet, for each cube is its own portion with its own two readings. Stir, wait for equilibrium, and record the portion first.");
      return;
    }
    if(sm.cubesIn>=sm.tray){
      hint.textContent=T("فرغت صينية الجليد: أكمل من لوحة الرسم والاستخراج أو بدّل المسعر من قائمة العينات في الدوك.",
        "The ice tray is empty: continue from the graph and extraction panel, or switch calorimeter from the dock sample popover.");
      return;
    }
    sm.cubesIn++;sm.pending=true;sm.stirs=0;
    hint.textContent=T("أسقطت مكعب جليد في الماء الدافئ: يذوب آخذًا حرارته الكامنة من الماء فتنخفض الحرارة. قلّب بيدك ثلاث مرات وانتظر الاتزان ثم اقرأ الميزان والترمومتر وسجّل الحصة.",
      "You dropped an ice cube into the warm water: it melts taking its latent heat from the water, so the temperature falls. Stir by hand three times, wait for equilibrium, then read the balance and thermometer and record the portion.");
    moveTo(lh3Target(sm));
  };
  session._orbMenuControls=()=>{
    const sm=smp(),ex=lh3Extract(sm.rows,sm);
    return [
      {title:T("أفعال المنصة","Bench actions"),
       options:[
         {label:T("سكب الماء الدافئ","Pour the warm water"),sub:sm.phase==="calB"?T("جاهز بعد تسجيل حرارته","Ready once its temperature is recorded"):T("في خطوة المعايرة فقط","Calibration step only"),on:sm.phase==="calMix"},
         {label:T("تقليب الخليط","Stir the mixture"),sub:T("تقليبك ","Your stirring ")+sm.stirs+" / 3",on:sm.stirs>=3},
         {label:T("إسقاط مكعب جليد","Drop an ice cube"),sub:sm.phase==="ice"?T("بقي في الصينية ","Left in the tray ")+(sm.tray-sm.cubesIn):T("بعد المعايرة والماء الجاهز","After calibration and the prepared water"),on:sm.pending}],
       pick:i=>{if(session.finished)return;if(i===0)pour();else if(i===1)stir();else dropCube();}},
      {title:T("المسعر قيد القياس","Calorimeter in use"),
       lines:[T("المسعر ","Calorimeter ")+(b.ix+1)+" / 3 · "+phaseName(sm),
         sm.W!=null?"W = "+sm.W+" g":T("المكافئ المائي لم يُقَس بعد","Water equivalent not measured yet"),
         T("حصص محسوبة ","Counted portions ")+ex.gates.counted+"/"+LAB_LH3.NEED]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#lh3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#lh3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e),sm=smp();
    if(p.x>=LH3G.tray.x&&p.x<=LH3G.tray.x+LH3G.tray.w&&p.y>=LH3G.tray.y&&p.y<=LH3G.tray.y+LH3G.tray.h){dropCube();e.preventDefault();return;}
    if(sm.phase==="calA"||sm.phase==="calB"){
      if(p.x>=LH3G.beaker.x-10&&p.x<=LH3G.beaker.x+LH3G.beaker.w+10&&p.y>=LH3G.beaker.y-30&&p.y<=LH3G.beaker.y+LH3G.beaker.h+20){pour();e.preventDefault();return;}
    }
    if(p.x>=120&&p.x<=360&&p.y>=120&&p.y<=400){stir();e.preventDefault();return;}
  });
  const sceneBox=q("#lh3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="Enter"||e.key===" "){e.preventDefault();stir();}
    else if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();dropCube();}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();pour();}
  });
  q("#lh3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=lh3State(b,sm);
    if(sm.phase==="calA"){
      typeRec([{title:"Cold water T1",unit:"°C",min:0,max:100,_true:st.dispT,
        hint:T("اقرأ ترمومتر المسعر واكتب حرارة الماء البارد بنفسك؛ تتسجل كما كتبتها.","Read the calorimeter thermometer and type the cold water temperature yourself; recorded as typed.")}],
      function(vals){
      sm.cal={T1:vals[0],T2:null,Tm:null};
      sm.phase="calB";
      hint.textContent=T("سجّلت الماء البارد كما كتبته: 100 g عند "+lh3Fmt1(vals[0])+" °C في المسعر. الآن اقرأ حرارة الماء الدافئ في الكأس على ترمومتره وسجّلها ثم اسكبه.",
        "You recorded the cold water as typed: 100 g at "+lh3Fmt1(vals[0])+" °C in the calorimeter. Now read the warm water temperature in the beaker on its thermometer, record it, then pour.");
      paintAll();
      });
      return;
    }
    if(sm.phase==="calB"){
      if(sm.cal&&sm.cal.T2!=null){pour();return;}
      typeRec([{title:"Warm water T2",unit:"°C",min:0,max:100,_true:sm.calTrue.T2,
        hint:T("اقرأ ترمومتر الكأس واكتب حرارة الماء الدافئ بنفسك؛ تتسجل كما كتبتها.","Read the beaker thermometer and type the warm water temperature yourself; recorded as typed.")}],
      function(vals){
      sm.cal.T2=vals[0];
      hint.textContent=T("سجّلت حرارة الماء الدافئ في الكأس كما كتبتها: "+lh3Fmt1(vals[0])+" °C. اسكبه الآن في المسعر بلمس الكأس أو من القائمة الجانبية، وقلّب وانتظر الاتزان.",
        "You recorded the warm water temperature in the beaker as typed: "+lh3Fmt1(vals[0])+" °C. Pour it into the calorimeter now by tapping the beaker or from the side menu, stir, and wait for equilibrium.");
      paintAll();
      });
      return;
    }
    if(sm.phase==="calMix"){
      if(b.moving){hint.textContent=T("التسجيل مرفوض الآن: حرارة الخليط ما زالت تتحرك نحو اتزانها فلا قراءة واقفة تُختم. قلّب وانتظر استقرار الترمومتر ثم سجّل.","Recording is refused now: the mixture temperature is still moving toward its equilibrium, so there is no standing reading to stamp. Stir, wait for the thermometer to settle, then record.");return;}
      if(sm.stirs<3){hint.textContent=T("التسجيل مرفوض الآن: الخليط لم يُقلَّب بما يكفي ("+sm.stirs+" من 3) فحرارته غير متجانسة وقراءة الترمومتر لا تمثله كله. قلّب بالمقلّب بيدك حتى ثلاث مرات ثم سجّل.","Recording is refused now: the mixture has not been stirred enough ("+sm.stirs+" of 3), so its temperature is not uniform and the thermometer reading does not represent the whole of it. Stir with the stirrer by hand up to three times, then record.");return;}
      typeRec([{title:"Mixture temperature Tm",unit:"°C",min:0,max:100,_true:st.dispT,
        hint:T("اقرأ ترمومتر المسعر واكتب حرارة الخليط بنفسك؛ تتسجل كما كتبتها.","Read the calorimeter thermometer and type the mixture temperature yourself; recorded as typed.")}],
      function(vals){
      if(!(vals[0]>sm.cal.T1&&vals[0]<sm.cal.T2)){hint.textContent=T("قراءة مستحيلة: حرارة الخليط التي كتبتها ليست بين الحرارتين الباردة والدافئة اللتين كتبتهما، فلا مكافئ مائي يخرج منها. اقرأ الترمومتر واكتب قيمته الحقيقية.","Impossible reading: the mixture temperature you typed is not between the cold and warm temperatures you typed, so no water equivalent comes from it. Read the thermometer and type its true value.");return;}
      sm.cal.Tm=vals[0];
      /* W from the student's own three typed readings:
         (100+W)(Tm-T1) = 100(T2-Tm). */
      sm.W=Math.round(100*(sm.cal.T2-sm.cal.Tm)/(sm.cal.Tm-sm.cal.T1)-100);
      sm.phase="setup";sm.stirs=0;sm.Tcur=sm.T1true;
      hint.textContent=T("سجّلت الخليط كما كتبته عند "+lh3Fmt1(sm.cal.Tm)+" °C، ومن أرقامك المكافئ المائي W = "+sm.W+" g. الماء الدافئ الجاهز الآن في المسعر: اقرأ الميزان والترمومتر وسجّله قبل أي جليد.",
        "You recorded the mixture as typed at "+lh3Fmt1(sm.cal.Tm)+" °C, and from your numbers the water equivalent is W = "+sm.W+" g. The prepared warm water now stands in the calorimeter: read the balance and thermometer and record it before any ice.");
      paintAll();
      });
      return;
    }
    if(sm.phase==="setup"){
      typeRec([
        {title:"Warm water mass",unit:"g",min:1,max:1000,_true:st.bal,
         hint:T("اقرأ الميزان القرصي واكتب كتلة الماء الدافئ بنفسك.","Read the dial balance and type the warm water mass yourself.")},
        {title:"Warm water T1",unit:"°C",min:0,max:100,_true:st.dispT,
         hint:T("اقرأ الترمومتر واكتب حرارة الماء الدافئ بنفسك؛ تتسجل كما كتبتها.","Read the thermometer and type the warm water temperature yourself; recorded as typed.")}],
      function(vals){
      sm.setup={mw:vals[0],T1:vals[1]};
      sm.phase="ice";sm.stirs=0;
      hint.textContent=T("سجّلت الماء الدافئ الجاهز كما كتبته: "+vals[0]+" g عند "+lh3Fmt1(vals[1])+" °C. أسقط مكعب جليد من الصينية، وقلّب وانتظر الاتزان، واقرأ الميزان والترمومتر وسجّل كل حصة.",
        "You recorded the prepared warm water as typed: "+vals[0]+" g at "+lh3Fmt1(vals[1])+" °C. Drop an ice cube from the tray, stir, wait for equilibrium, read the balance and thermometer, and record each portion.");
      paintAll();
      });
      return;
    }
    /* phase ice */
    if(!sm.pending){
      hint.textContent=T("التسجيل مرفوض الآن: لم تُسقط مكعبًا بعد فلا حصة تُسجَّل. المس مكعبًا في صينية الجليد أو اختر إسقاطه من القائمة الجانبية، وقلّب وانتظر الاتزان ثم سجّل.",
        "Recording is refused now: you have not dropped a cube yet, so there is no portion to record. Tap a cube in the ice tray or choose dropping it from the side menu, stir, wait for equilibrium, then record.");
      return;
    }
    if(b.moving){hint.textContent=T("التسجيل مرفوض الآن: المكعب يذوب والحرارة تنخفض نحو اتزانها فلا قراءة واقفة تُختم. قلّب وانتظر استقرار الترمومتر ثم سجّل الحصة.","Recording is refused now: the cube is melting and the temperature is falling toward its equilibrium, so there is no standing reading to stamp. Stir, wait for the thermometer to settle, then record the portion.");return;}
    if(sm.stirs<3){hint.textContent=T("التسجيل مرفوض الآن: الخليط لم يُقلَّب بما يكفي ("+sm.stirs+" من 3) فحرارته غير متجانسة. قلّب بالمقلّب بيدك حتى ثلاث مرات ثم سجّل الحصة.","Recording is refused now: the mixture has not been stirred enough ("+sm.stirs+" of 3), so its temperature is not uniform. Stir with the stirrer by hand up to three times, then record the portion.");return;}
    if(sm.rows.length>=LAB_LH3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لحصص هذا المسعر: أكمل من الرسم والاستخراج.","You reached the maximum number of portions for this calorimeter: continue from the graph and extraction.");return;}
    typeRec([
      {title:"Balance reading",unit:"g",min:1,max:1000,_true:st.bal,
       hint:T("اقرأ الميزان القرصي واكتب قراءته بنفسك.","Read the dial balance and type its reading yourself.")},
      {title:"Equilibrium Tf",unit:"°C",min:0,max:100,_true:st.dispT,
       hint:T("اقرأ الترمومتر واكتب حرارة الاتزان بنفسك؛ تتسجل كما كتبتها.","Read the thermometer and type the equilibrium temperature yourself; recorded as typed.")}],
    function(vals){
    sm.rows.push({bal:vals[0],Tf:vals[1],counted:true,cause:null});
    sm.pending=false;sm.stirs=0;
    const ex=lh3Extract(sm.rows,sm);
    hint.textContent=T("سجّلت الحصة "+sm.rows.length+" كما كتبتها: الميزان "+vals[0]+" g وحرارة الاتزان "+lh3Fmt1(vals[1])+" °C، وهي محسوبة في الاستخراج. "+(ex.ok?"الاستخراج مفتوح الآن في لوحة الرسم.":"أسقط مكعبًا آخر وكرر حتى ست حصص وهبوط 15 °C على الأقل."),
      "You recorded portion "+sm.rows.length+" as typed: balance "+vals[0]+" g and equilibrium temperature "+lh3Fmt1(vals[1])+" °C, and it counts in the extraction. "+(ex.ok?"The extraction is now open in the graph panel.":"Drop another cube and repeat until six portions and a fall of at least 15 °C."));
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 72 readings table, graph and extraction ---------- */
function paintLh3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#lh3TblPanel"),pD=stage.querySelector("#lh3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=lh3Smp(b);
  const ex=lh3Extract(smp.rows,smp),g=ex.gates;
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T("المسعر "+AR(b.ix+1),"calorimeter "+(b.ix+1))}</b>${smp.W!=null?T(" · المكافئ المائي المقاس "," · measured water equivalent ")+`<b dir="ltr">W = ${smp.W} g</b>`:T(" · المكافئ المائي لم يُقَس بعد"," · water equivalent not measured yet")}${smp.setup?T(" · الماء الدافئ "," · warm water ")+`<b dir="ltr">${smp.setup.mw} g · ${lh3Fmt1(smp.setup.T1)} °C</b>`:""}${T(" · الحرارة النوعية للماء "," · specific heat of water ")}<b dir="ltr">c = 4.186 J/g/K</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("الحصة","Portion")}</th><th>${T("الميزان (g)","Balance (g)")}</th><th>${T("حرارة الاتزان Tf (°C)","Equilibrium Tf (°C)")}</th><th>${T("الجليد التراكمي mi (g)","Cumulative ice mi (g)")}</th><th>${T("حرارة الذوبان Qm (J)","Melting heat Qm (J)")}</th><th>${T("L للحصة (kJ/kg)","L of the portion (kJ/kg)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>{
      const p=ex.pts[i];
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.bal}</td><td dir="ltr">${lh3Fmt1(r.Tf)}</td><td dir="ltr">${p?p.mi:"·"}</td><td dir="ltr">${p?Math.round(p.Qm):"·"}</td><td dir="ltr">${p?lh3Fmt1(p.Lk):"·"}</td><td>${T("محسوبة","Counted")}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dellh3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;
    }).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="lh3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل حصص هذا المسعر والبدء من جديد","Clear all portions of this calorimeter and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-dellh3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.dellh3,1);if(session._lh3Paint)session._lh3Paint();});
  const clr=pT.querySelector("#lh3ClearSmp");
  if(clr)clr.onclick=()=>{
    const fresh=lh3GenSamples()[b.ix];
    b.samples[b.ix]=fresh;
    if(session._lh3Paint)session._lh3Paint();
  };
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("المسعر "+AR(b.ix+1),"calorimeter "+(b.ix+1))}${T(" : حرارة الذوبان Qm ضد كتلة الجليد التراكمية، والحرارة الكامنة من ميل الخط"," : the melting heat against the cumulative ice mass, and the latent heat from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.mi,y:p.Qm})),{prefix:"lh3G",
    aria:T("رسم حرارة الذوبان ضد كتلة الجليد التراكمية من حصصك","Graph of the melting heat against the cumulative ice mass from your portions"),
    xTitle:T("كتلة الجليد التراكمية mi (g)","Cumulative ice mass mi (g)"),
    yTitle:T("حرارة الذوبان Qm (J)","Melting heat Qm (J)"),
    xMin:0,yMin:0,xMax:140,yMax:48000,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد قياس المكافئ المائي وست حصص محسوبة وهبوط حرارة 15 °C على الأقل: حصصك المحسوبة الآن ","The extraction opens after measuring the water equivalent, six counted portions and a temperature fall of at least 15 °C: your counted portions now are ")}${AR(g.counted)}${T(" وهبوطك "," with a fall of ")}${lh3Fmt1(g.fall)} °C${T(". أكمل إسقاط المكعبات والتقليب والتسجيل عند كل اتزان حتى يثبت ميل الخط.",". Complete dropping the cubes, stirring and recording at each equilibrium so the slope of the line is pinned down.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("الحصة ","Portion ")}${AR(pi+1)}${T(": جليد تراكمي "," : cumulative ice ")}${p.mi} g${T(" واتزان "," and equilibrium ")}${lh3Fmt1(p.Tf)} °C${T(" فحرارة ذوبانها "," so its melting heat is ")}${Math.round(p.Qm)} J</span><b dir="ltr">mi·Qm = ${Math.round(p.mi*p.Qm)}, mi² = ${p.mi*p.mi}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("المجاميع عبر حصصك كلها","The sums across all your portions")}</span><b dir="ltr">n = ${ex.n}, Σmi² = ${Math.round(ex.sumXX)} g², Σ(mi·Qm) = ${Math.round(ex.sumXY)} g·J</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة من نقطة الأصل، وهو الحرارة الكامنة نفسها","The slope of the best fit line through the origin, which is the latent heat itself")}</span><b dir="ltr">slope = Σ(mi·Qm) / Σmi² = ${lh3Fmt1(ex.slope)} J/g = ${lh3Fmt1(ex.slope)} kJ/kg</b></div>
   <div class="lab-xrow"><span>${T("فحص مستقل: متوسط قيم الحصص المفردة","An independent cross-check: the mean of the single-portion values")}</span><b dir="ltr">mean L = ${lh3Fmt1(ex.mean)} kJ/kg (error ${ex.errMean.toFixed(2)}%)</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة للحرارة الكامنة لانصهار الجليد ونسبة خطأ ميلك عنها","The accepted latent heat of fusion of ice and the percentage error of your slope against it")}</span><b dir="ltr">L accepted = 334 kJ/kg (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="lh3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=lh3Extract(s2.rows,s2);
    return T("المسعر ","Calorimeter ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه L = ","complete, its extraction L = ")+lh3Fmt1(e2.slope)+" kJ/kg"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("حصص محسوبة ","counted portions ")+e2.gates.counted+"/"+LAB_LH3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#lh3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:72,rows:smp.rows.filter(r=>r.counted).map(r=>[r.bal,r.Tf]),
      cols:{bal:["الميزان (g)","Balance (g)"],Tf:["حرارة الاتزان Tf (°C)","Equilibrium Tf (°C)"]},
      meta:{W:smp.W,runs:ex.n,slope:+ex.slope.toFixed(1),meanL:+ex.mean.toFixed(1)},
      graph:{pts:ex.pts.map(p=>[p.mi,Math.round(p.Qm)])},
      result:{sym:"L",value:+ex.slope.toFixed(1),unit:"kJ/kg",accepted:334,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست الحرارة الكامنة لانصهار الجليد على المسعر "+AR(b.ix+1)+": عايرت مكافئه المائي بخلط ماء بارد ودافئ فخرج W = "+smp.W+" g من أرقامك، وسجّلت الماء الدافئ الجاهز "+smp.setup.mw+" g عند "+lh3Fmt1(smp.setup.T1)+" °C، ثم أسقطت مكعبات الجليد حصة بعد حصة وقلّبت بيدك وقرأت الميزان والترمومتر عند كل اتزان. رسمت حرارة الذوبان ضد كتلة الجليد التراكمية فجاءت نقاطك على خط من نقطة الأصل ميله "+lh3Fmt1(ex.slope)+" kJ/kg ضد المقبول 334 بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة، ومتوسط حصصك المفردة "+lh3Fmt1(ex.mean)+" kJ/kg. الدرس: ذوبان الجليد يأخذ حرارة بلا ارتفاع حرارة، وميل خطك هو ثمن ذوبان الكيلوجرام الواحد.",
      "You measured the latent heat of fusion of ice on calorimeter "+(b.ix+1)+": you calibrated its water equivalent by mixing cold and warm water and W = "+smp.W+" g came out of your numbers, you recorded the prepared warm water of "+smp.setup.mw+" g at "+lh3Fmt1(smp.setup.T1)+" °C, then dropped the ice cubes portion by portion, stirred by hand, and read the balance and thermometer at each equilibrium. You plotted the melting heat against the cumulative ice mass and your points fell on a line through the origin whose slope is "+lh3Fmt1(ex.slope)+" kJ/kg against the accepted 334, an error of "+ex.err.toFixed(2)+" percent, with a single-portion mean of "+lh3Fmt1(ex.mean)+" kJ/kg. The lesson: melting ice takes heat with no temperature rise, and the slope of your line is the price of melting one kilogram.");
    completeExp(session.exp,score,explain);
    if(session._lh3Paint)session._lh3Paint();
  };
}
/* ---------- Exp 72 registration glue ---------- */
LAB_BENCH_BUILDERS[72]=buildLh3Bench;
window.ORB_LAB_72={meta:{id:72,engine:"1.0"},
  mount:function(session){return buildLh3Bench(session);},
  paintData:function(session){return paintLh3Data(session);},
  extract:lh3Extract,scene:lh3SceneInner,smp:lh3Smp,
  state:lh3StateOf,LH:LAB_LH3,genSamples:lh3GenSamples};
