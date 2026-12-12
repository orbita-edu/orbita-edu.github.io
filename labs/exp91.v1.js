/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 91 (candle radiant
   power, Heat Specialty Batch 2 conversion to the optics
   standard). Three candles keep their own runs and extraction;
   completing one candle is enough. The student drags the
   blackened absorber stand along the bench ruler to a chosen
   distance, lights the candle by hand, starts the stopwatch,
   records the absorber temperature readings during the run
   (experiment time at the stated x10 scale, redesigned in
   this batch from real seconds so four runs fit a lesson),
   finishes the run, and repeats at at least four different
   distances. Each run's temperature-time slope gives the
   absorbed power, and the graph of absorbed power against
   the inverse square of the distance gives the radiant power
   from its slope. Aim audit (2026-12-11): the shipped bench
   asked for many readings and a slope extraction but ran in
   real seconds; the procedure stands with the stated x10
   time scale and three candles of different hidden radiant
   power. Constants honest: blackened copper disc mass 50 g,
   copper specific heat 385 J/(kg K) so heat capacity
   19.25 J/K, face area 20 cm2, start temperature 24.0 deg C,
   settling time constant 2 s, thermometer strip least count
   0.02 deg C, all stated. Per-session seeded scatter at
   instrument granularity: each recorded temperature carries
   orbScatter amp 0.01 deg C on its 0.02 deg C grid, and the
   candle power differs by sample, so no two students record
   identical stamped readings while the extraction stays
   inside tolerance (200-seed audit). Registration:
   LAB_BENCH_BUILDERS[91] = buildCnd3Bench and
   window.ORB_LAB_91. Descriptor, theory and quiz stay in
   index.html; the fs91 shell reads this module at run time.
   Apparatus drawn in-scene (candle and flame, absorber disc
   on its stand, bench ruler) with ORB_HEAT_KIT (thermometer
   with magnified strip, stopwatch, pads); samples in the
   dock popover only, candle and run switches in the glass
   side menu and as hand controls in the scene. No in-scene
   panels or permanent text.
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
/* ---------- Exp 91 constants and the candle physics ---------- */
const LAB_CND3={
  POWERS:[9,12,15],  /* hidden radiant power of each candle, W */
  MC:19.25,          /* stated heat capacity of the disc, J/K */
  AREA:0.0020,       /* stated face area, m2 (20 cm2) */
  T0:24.0,           /* stated start temperature, deg C */
  TAU:2,             /* stated settling time constant, s */
  SPEED:10,          /* stated experiment-time scale */
  DMIN:4.0,DMAX:10.0,DSTEP:0.5,
  RUNS:6,READINGS:4,SPAN:60,EARLY:10
};
function cnd3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function cnd3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function cnd3WatchText(t){
  const c=Math.max(0,Math.floor(t*100)),m=Math.floor(c/6000),
    s=Math.floor((c-m*6000)/100),cc=c%100;
  return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")+"."+String(cc).padStart(2,"0");
}
function cnd3GenSamples(){
  return LAB_CND3.POWERS.map((P,i)=>({key:"candle"+(i+1),ix0:i,P:P,
    d:6.0,lit:false,running:false,t:0,readings:[],rows:[],
    movedDuringRun:false,runSeq:0}));
}
function cnd3Smp(b){return b.samples[b.ix];}
function cnd3Rate(sm,d){
  const dm=(d==null?sm.d:d)/100;
  const Pd=sm.P/(4*Math.PI*dm*dm)*LAB_CND3.AREA;
  return Pd/LAB_CND3.MC;
}
function cnd3TrueT(sm){
  if(!sm.running)return LAB_CND3.T0;
  const t=sm.t;
  return LAB_CND3.T0+cnd3Rate(sm)*(t-LAB_CND3.TAU*(1-Math.exp(-t/LAB_CND3.TAU)));
}
function cnd3DispT(sm){
  let t=cnd3TrueT(sm);
  if(sm.running)
    t+=((typeof orbScatter==="function")
      ?orbScatter("cnd91t:"+sm.key+":"+sm.runSeq+":"+Math.round(sm.t),0.01):0);
  return Math.round(t*50)/50;
}
function cnd3State(b,sm){
  return {d:sm.d,lit:sm.lit,running:sm.running,t:sm.t,
    dispT:cnd3DispT(sm),readings:sm.readings.length,
    movedDuringRun:sm.movedDuringRun,moving:!!b.moving};
}
/* One run's slope by least squares, pure. */
function cnd3RunSlope(readings){
  const n=readings.length;
  if(n<2)return null;
  let sx=0,sy=0,sxx=0,sxy=0;
  readings.forEach(r=>{sx+=r.t;sy+=r.T;sxx+=r.t*r.t;sxy+=r.t*r.T;});
  const den=n*sxx-sx*sx;
  if(Math.abs(den)<1e-9)return null;
  return (n*sxy-sx*sy)/den;
}
function cnd3Extract(rows,sm){
  const all=rows||[];
  const counted=all.filter(r=>r.counted);
  const excluded=all.filter(r=>!r.counted);
  const distinct=new Set(counted.map(r=>r.d)).size;
  const gates={counted:counted.length,distinct:distinct,need:LAB_CND3.RUNS,
    repeat:counted.length>distinct};
  if(distinct<LAB_CND3.RUNS)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:counted};
  /* one point per distance: mean absorbed power at that distance */
  const byD={};
  counted.forEach(r=>{(byD[r.d]=byD[r.d]||[]).push(r.Pd);});
  const pts=Object.keys(byD).map(k=>{
    const d=+k,arr=byD[k];
    const Pd=arr.reduce((a,v)=>a+v,0)/arr.length;
    return {d:d,Pd:Pd,x:10000/(d*d),y:Pd};
  }).sort((a,b2)=>a.x-b2.x);
  let sxy=0,sxx=0;
  pts.forEach(p=>{sxy+=p.x*p.y;sxx+=p.x*p.x;});
  const slope=sxy/sxx;
  const Prad=slope*4*Math.PI/LAB_CND3.AREA;
  const lo=pts[0],hi=pts[pts.length-1];
  const cross=((hi.y-lo.y)/(hi.x-lo.x))*4*Math.PI/LAB_CND3.AREA;
  const err=sm?Math.abs(Prad-sm.P)/sm.P*100:NaN;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    slope:slope,Prad:Prad,cross:cross,err:err};
}
function cnd3StateOf(b,sm){return cnd3State(b,sm);}
/* ---------- Exp 91 flagship scene: candle, absorber disc on
   its stand over a bench ruler, thermometer, stopwatch.
   720 x 500, ORB_HEAT_KIT. */
const CND3G={candle:{x:150,flameY:288},scale:34,
  watch:{x:430,y:52,w:252,h:126}};
function cnd3DiscX(d){return 200+d*CND3G.scale;}
function cnd3SceneInner(b){
  const HK=ORB_HEAT_KIT,P="cnd3";
  const sm=cnd3Smp(b),st=cnd3State(b,sm);
  const dx=cnd3DiscX(sm.d);
  const ph=performance.now()/1000;
  const flick=1+0.06*Math.sin(ph*11)+0.03*Math.sin(ph*23);
  let ruler="";
  for(let d=4;d<=10.001;d+=0.5){
    const x=cnd3DiscX(d),maj=Math.abs(d-Math.round(d))<0.01;
    ruler+=`<line x1="${x}" y1="430" x2="${x}" y2="${maj?412:420}" stroke="#39414b" stroke-width="${maj?1.6:1}"/>`
      +(maj?`<text x="${x}" y="406" text-anchor="middle" font-size="9.5" fill="#39414b">${d.toFixed(0)}</text>`:"");
  }
  return `
   ${HK.defs(P)}
   ${HK.room({p:P,benchY:448})}
   ${sm.lit?`<ellipse cx="200" cy="320" rx="${dx-200}" ry="120" fill="#f2b13c" opacity=".07"/>`:""}
   <rect x="${cnd3DiscX(3.6)}" y="430" width="${cnd3DiscX(10.4)-cnd3DiscX(3.6)}" height="18" rx="3" fill="url(#${P}-alu)" stroke="#0e1114" stroke-width="1.3"/>
   ${ruler}
   <text x="${cnd3DiscX(7)}" y="466" text-anchor="middle" font-size="10" fill="#d7dee6">${T("مسطرة المنصة · المسافة من اللهب (cm)","Bench ruler · distance from the flame (cm)")}</text>
   <g>
     <rect x="176" y="322" width="48" height="126" rx="6" fill="#f2ead8" stroke="#0e1114" stroke-width="1.5"/>
     <path d="M 176 322 q 12 14 24 4 q 12 -10 24 2 v -6 h -48 z" fill="#fbf6ea"/>
     <line x1="200" y1="322" x2="200" y2="306" stroke="#39414b" stroke-width="2.4"/>
     ${sm.lit?`<path d="M 200 306 C 188 288, 192 268, 200 ${306-52*flick} C 208 268, 212 288, 200 306 Z" fill="#f2b13c" opacity=".92"/>
       <path d="M 200 306 C 194 294, 196 282, 200 ${306-30*flick} C 204 282, 206 294, 200 306 Z" fill="#f7d774"/>`:""}
     <text x="200" y="472" text-anchor="middle" font-size="10" fill="#d7dee6">${sm.lit?T("الشمعة مشتعلة · المسها للإطفاء","Candle lit · tap to extinguish"):T("الشمعة · المسها للإشعال","Candle · tap to light")}</text>
   </g>
   <g>
     <rect x="${dx-4}" y="352" width="8" height="96" fill="url(#${P}-anod)" stroke="#0e1114"/>
     <path d="M ${dx-34} 448 h 68 l -10 -14 h -48 z" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
     <ellipse cx="${dx}" cy="320" rx="13" ry="46" fill="#23282d" stroke="#0e1114" stroke-width="1.6"/>
     <ellipse cx="${dx-4}" cy="320" rx="6" ry="38" fill="#39414b" opacity=".8"/>
     <text x="${dx}" y="262" text-anchor="middle" font-size="10" fill="#d7dee6">${T("قرص الامتصاص المسوّد · اسحب الحامل","Blackened absorber disc · drag the stand")}</text>
     <text x="${dx}" y="276" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d7dee6" dir="ltr">d = ${cnd3Fmt1(sm.d)} cm</text>
   </g>
   ${HK.thermometer({p:P,x:648,top:210,bot:420,tMin:20,tMax:40,
     value:st.dispT,label:T("القرص °C","Disc °C"),step:0.5,numEvery:5,
     strip:{x:680,w:36,win:1,label:T("مكبّر 0.02","Magnified 0.02")}})}
   ${HK.stopwatch({p:P,x:CND3G.watch.x,y:CND3G.watch.y,w:CND3G.watch.w,h:CND3G.watch.h,
     text:cnd3WatchText(sm.t),running:sm.running,
     state:sm.running?T("زمن الجولة يمرّ (×١٠)","RUN TIME RUNNING (x10)")
       :sm.readings.length?T("الجولة متوقفة","RUN STOPPED"):T("ساعة الإيقاف جاهزة","STOPWATCH READY"),
     startLabel:sm.running?T("إيقاف","Stop"):T("بدء","Start"),resetLabel:T("تصفير","Reset")})}
   ${HK.pad({p:P,x:56,y:210,w:52,h:52,label:"−"})}
   ${HK.pad({p:P,x:116,y:210,w:52,h:52,label:"+"})}
   <text x="112" y="196" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("المسافة","Distance")}</text>`;
}
/* ---------- Exp 91 bench builder ---------- */
function buildCnd3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=cnd3GenSamples();
    b.ix=1;b.moving=false;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="cnd3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="cnd3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل قدرة الشمعة: اسحب حامل قرص الامتصاص على المسطرة لاختيار المسافة، والمس الشمعة لإشعالها، والمس ساعة الإيقاف لبدء الجولة وإيقافها، وبدّل الشموع من قائمة العينات في الدوك","The candle power workspace: drag the absorber stand along the ruler to choose the distance, tap the candle to light it, tap the stopwatch to start and stop the run, and switch candles from the dock sample popover")}"><svg id="cnd3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة قدرة الشمعة واقعية: شمعة وقرص امتصاص مسوّد على حامل فوق مسطرة منصة وترمومتر وساعة إيقاف","A realistic candle power bench: a candle, a blackened absorber disc on a stand over a bench ruler, a thermometer and a stopwatch")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="cnd3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="cnd3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs91-ctl" id="cnd3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="cnd3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
     <button type="button" class="btn ghost" id="cnd3FinishRun" style="min-height:52px">${T("إنهاء الجولة وحساب ميلها","Finish the run and compute its slope")}</button>
   </div>
   <p class="small lab-hint" id="cnd3Hint"></p>
   <div id="cnd3TblPanel" style="display:none"></div>
   <div id="cnd3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#cnd3Hint"),svg=q("#cnd3Svg");
  const smp=()=>cnd3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=cnd3SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),ex=cnd3Extract(sm.rows,sm),st=cnd3State(b,sm);
    const done=b.samples.filter(s2=>cnd3Extract(s2.rows,s2).ok).length;
    const tb=q("#cnd3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#cnd3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :sm.running?T("تسجيل قراءة حرارة القرص الآن","Record the disc temperature reading now")
      :T("بدء جولة عند هذه المسافة","Start a run at this distance");
    const ro=q("#cnd3Readout");
    if(ro)ro.textContent="d = "+cnd3Fmt1(sm.d)+" cm · t = "+cnd3WatchText(sm.t)+" · readings = "+sm.readings.length;
    const stx=q("#cnd3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id91=T("الشمعة ","Candle ")+(b.ix+1)+"/3 · "
          +(sm.running?T("جولة جارية","a run in progress"):sm.lit?T("مشتعلة","lit"):T("مطفأة","unlit"));
        const rec91=T("اتسجل: ","Recorded: ")+ex.gates.counted+T(" جولات محسوبة عند "," counted runs at ")
          +ex.gates.distinct+T(" مسافات مختلفة من "," different distances of ")+LAB_CND3.RUNS
          +T(" · قراءات الجولة الحالية "," · readings in the current run ")+sm.readings.length
          +T(" · شموع مكتملة "," · completed candles ")+done+"/3.";
        let step91,nxt91;
        if(ex.ok&&!sm.running){
          step91=T("الخطوة: ","Step: ")+id91+T(": الجولات كافية والاستخراج مفتوح.",": the runs are sufficient and the extraction is open.");
          nxt91=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(sm.running){
          step91=T("الخطوة: ","Step: ")+id91+T(": الجولة تجري عند مسافة ",": the run is going at a distance of ")+cnd3Fmt1(sm.d)+T(" cm وساعة الإيقاف تمرّ بمقياس ×١٠: اقرأ ترمومتر القرص واكتب قراءات متباعدة."," cm and the stopwatch runs at the x10 scale: read the disc thermometer and type spaced readings.");
          nxt91=T("سجّل قراءات حرارة القرص على فترات متباعدة حتى تتجاوز الجولة ستين ثانية تجربة بأربع قراءات على الأقل، ثم أنهِ الجولة. لا تحرّك الحامل أثناء الجولة.","Record disc temperature readings at spaced intervals until the run passes sixty experiment seconds with at least four readings, then finish the run. Do not move the stand during the run.");
        }else if(!sm.lit){
          step91=T("الخطوة: ","Step: ")+id91+T(": الحامل عند مسافة "," : the stand is at a distance of ")+cnd3Fmt1(sm.d)+T(" cm من موضع اللهب والشمعة مطفأة."," cm from the flame position and the candle is unlit.");
          nxt91=T("اسحب الحامل على المسطرة لاختيار مسافة الجولة، ثم اشعل الشمعة بلمسها أو من القائمة الجانبية وابدأ الجولة بساعة الإيقاف.","Drag the stand along the ruler to choose the run distance, then light the candle by tapping it or from the side menu and start the run with the stopwatch.");
        }else{
          step91=T("الخطوة: ","Step: ")+id91+T(": الشمعة مشتعلة والحامل عند مسافة "," : the candle is lit and the stand is at a distance of ")+cnd3Fmt1(sm.d)+" cm.";
          nxt91=T("ابدأ الجولة بساعة الإيقاف أو بزر التسجيل، وسجّل قراءات حرارة القرص على فترات متباعدة حتى ستين ثانية تجربة على الأقل.","Start the run with the stopwatch or the record button, and record disc temperature readings at spaced intervals to at least sixty experiment seconds.");
        }
        stx.textContent=step91+"\n"+rec91+"\n"+T("اللي جاي: ","Next: ")+nxt91;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintCnd3Data(session);};
  session._cnd3Paint=paintAll;
  const loop=()=>{
    const sm=smp();
    let last=performance.now();
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      if(!sm.running)return;
      const dt=Math.min(0.25,(now-last)/1000)*LAB_CND3.SPEED;last=now;
      sm.t+=dt;
      paintScene();paintState();
      window.__raf=requestAnimationFrame(stepFn);
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;paintAll();
    const sm=smp();
    if(sm.running)loop();
    hint.textContent=T("بدّلت إلى الشمعة "+(ix+1)+": جولاتها وصفوفها محفوظة كما تركتها، وبيانات الشموع الأخرى محفوظة ولا تتداخل أبدًا.",
      "You switched to candle "+(ix+1)+": its runs and rows are preserved exactly as you left them, and the data of the other candles are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const setDist=d=>{
    const sm=smp();
    d=Math.max(LAB_CND3.DMIN,Math.min(LAB_CND3.DMAX,Math.round(d*2)/2));
    if(d===sm.d){paintAll();return;}
    sm.d=d;
    if(sm.running){
      sm.movedDuringRun=true;
      hint.textContent=T("حرّكت الحامل أثناء الجولة إلى "+cnd3Fmt1(d)+" cm: تغيّرت شدة الإشعاع على القرص وسط الجولة فستُستبعد هذه الجولة عند إنهائها بسبب مسمّى. أبقِ الحامل ثابتًا طوال الجولة.",
        "You moved the stand during the run to "+cnd3Fmt1(d)+" cm: the radiation intensity on the disc changed mid-run, so this run will be excluded when finished with a named cause. Keep the stand fixed throughout a run.");
    }else{
      hint.textContent=T("وضعت الحامل بيدك عند مسافة "+cnd3Fmt1(d)+" cm من اللهب على مسطرة المنصة.",
        "You placed the stand by hand at a distance of "+cnd3Fmt1(d)+" cm from the flame on the bench ruler.");
    }
    paintAll();
  };
  const toggleCandle=()=>{
    const sm=smp();
    if(sm.running){
      hint.textContent=T("لا إطفاء أثناء الجولة: الجولة تقيس تسخين القرص بإشعاع اللهب، فإطفاء الشمعة وسطها يفسد منحنى الحرارة. أنهِ الجولة أولًا.",
        "No extinguishing during a run: the run measures the disc heating by the flame radiation, so extinguishing the candle mid-run spoils the temperature curve. Finish the run first.");
      return;
    }
    sm.lit=!sm.lit;
    hint.textContent=sm.lit
      ?T("أشعلت الشمعة بيدك: اللهب يشعّ في كل الاتجاهات وقرص الامتصاص يستقبل جزءًا منه بحسب مسافته. ابدأ الجولة بساعة الإيقاف وسجّل قراءات حرارة القرص.",
        "You lit the candle by hand: the flame radiates in all directions and the absorber disc receives a share of it according to its distance. Start the run with the stopwatch and record disc temperature readings.")
      :T("أطفأت الشمعة: برد القرص إلى حرارة البداية المعلنة 24.0 °C.",
        "You extinguished the candle: the disc cooled to the stated start temperature of 24.0 °C.");
    paintAll();
  };
  const startRun=()=>{
    const sm=smp();
    if(sm.running){
      hint.textContent=T("الجولة جارية بالفعل: سجّل قراءات حرارة القرص على فترات متباعدة ثم أنهِ الجولة بزر إنهائها.",
        "The run is already going: record disc temperature readings at spaced intervals, then finish the run with its finish button.");
      return;
    }
    if(!sm.lit){
      hint.textContent=T("بدء الجولة مرفوض الآن: الشمعة مطفأة فلا إشعاع يسخّن القرص ولا منحنى حرارة يُقاس. اشعل الشمعة بلمسها أو من القائمة الجانبية ثم ابدأ الجولة.",
        "Starting the run is refused now: the candle is unlit, so no radiation heats the disc and there is no temperature curve to measure. Light the candle by tapping it or from the side menu, then start the run.");
      return;
    }
    sm.running=true;sm.t=0;sm.readings=[];sm.movedDuringRun=false;sm.runSeq++;
    hint.textContent=T("بدأت الجولة عند مسافة "+cnd3Fmt1(sm.d)+" cm وانطلقت ساعة الإيقاف بمقياس ×١٠ وحرارة القرص تبدأ من 24.0 °C. سجّل قراءات الحرارة على فترات متباعدة حتى ستين ثانية تجربة على الأقل.",
      "You started the run at a distance of "+cnd3Fmt1(sm.d)+" cm, the stopwatch started at the x10 scale, and the disc temperature starts from 24.0 °C. Record temperature readings at spaced intervals to at least sixty experiment seconds.");
    paintAll();loop();
  };
  const finishRun=()=>{
    const sm=smp();
    if(!sm.running){
      hint.textContent=T("لا جولة جارية تُنهى: ابدأ جولة بساعة الإيقاف وسجّل قراءاتها أولًا.",
        "There is no run in progress to finish: start a run with the stopwatch and record its readings first.");
      return;
    }
    sm.running=false;
    const rd=sm.readings.slice();
    const span=rd.length?rd[rd.length-1].t-rd[0].t:0;
    const allEarly=rd.length&&rd.every(r=>r.t<=LAB_CND3.EARLY);
    let counted=true,cause=null;
    if(sm.movedDuringRun){counted=false;
      cause=T("حُرّك الحامل أثناء الجولة فتغيّرت الشدة وسطها","the stand was moved during the run, changing the intensity mid-run");}
    else if(rd.length<LAB_CND3.READINGS){counted=false;
      cause=T("قراءات أقل من أربع فلا ميل موثوق","fewer than four readings, so no reliable slope");}
    else if(allEarly){counted=false;
      cause=T("كل القراءات في أول عشر ثوانٍ حيث القرص ما زال يستقر","all readings inside the first ten seconds while the disc is still settling");}
    else if(span<LAB_CND3.SPAN){counted=false;
      cause=T("مدى القراءات أقل من ستين ثانية تجربة","the readings span less than sixty experiment seconds");}
    const slope=cnd3RunSlope(rd);
    const Pd=slope==null?0:slope*LAB_CND3.MC;
    sm.rows.push({d:sm.d,n:rd.length,span:Math.round(span),
      slope:slope==null?0:slope,Pd:Pd,counted:counted,cause:cause,
      readings:rd});
    sm.readings=[];sm.t=0;
    const ex=cnd3Extract(sm.rows,sm);
    hint.textContent=counted
      ?T("أنهيت الجولة عند مسافة "+cnd3Fmt1(sm.d)+" cm: ميل منحنى حرارة القرص "+(slope==null?"—":slope.toFixed(4))+" K/s فالقدرة الممتصة "+cnd3Fmt2(Pd)+" W، والجولة محسوبة. "+(ex.ok?"الجولات كافية والاستخراج مفتوح في لوحة الرسم.":"حرّك الحامل إلى مسافة مختلفة وكرر الجولة."),
        "You finished the run at a distance of "+cnd3Fmt1(sm.d)+" cm: the slope of the disc temperature curve is "+(slope==null?"-":slope.toFixed(4))+" K/s, so the absorbed power is "+cnd3Fmt2(Pd)+" W, and the run counts. "+(ex.ok?"The runs are sufficient and the extraction is open in the graph panel.":"Move the stand to a different distance and repeat the run."))
      :T("أنهيت الجولة لكنها مستبعدة من الاستخراج: "+cause+". تبقى ظاهرة في الجدول بسببها، وكرر الجولة بقراءات متباعدة وحامل ثابت.",
        "You finished the run but it is excluded from the extraction: "+cause+". It stays visible in the table with its cause; repeat the run with spaced readings and a fixed stand.");
    paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),ex=cnd3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("الشمعة","Candle"),sub:sm.lit?T("مشتعلة","Lit"):T("مطفأة","Unlit"),on:sm.lit},
         {label:T("بدء الجولة","Start the run"),sub:sm.running?T("جارية","In progress"):T("عند المسافة الحالية","At the current distance"),on:sm.running},
         {label:T("إنهاء الجولة وحساب ميلها","Finish the run and compute its slope"),sub:sm.running?T("قراءات ","Readings ")+sm.readings.length:T("لا جولة جارية","No run in progress"),on:false}],
       pick:i=>{if(session.finished)return;
         if(i===0)toggleCandle();else if(i===1)startRun();else finishRun();}},
      {title:T("مسافة الحامل","Stand distance"),
       options:[4,5,6,7,8,9,10].map(d=>({label:"d = "+cnd3Fmt1(d)+" cm",
         sub:sm.rows.some(r=>r.counted&&r.d===d)?T("جولة محسوبة هنا","A counted run here"):T("لا جولة محسوبة بعد","No counted run yet"),
         on:sm.d===d})),
       pick:i=>{if(!session.finished)setDist(4+i);}},
      {title:T("الشمعة قيد القياس","Candle in use"),
       lines:[T("الشمعة ","Candle ")+(b.ix+1)+" / 3",
         T("جولات محسوبة ","Counted runs ")+ex.gates.counted+"/"+LAB_CND3.RUNS,
         T("مسافات مختلفة ","Different distances ")+ex.gates.distinct+"/"+LAB_CND3.RUNS]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#cnd3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#cnd3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#cnd3FinishRun").onclick=()=>{if(!session.finished)finishRun();};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  let dragStand=false;
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e),sm=smp();
    if(p.x>=52&&p.x<=112&&p.y>=206&&p.y<=266){setDist(sm.d-0.5);e.preventDefault();return;}
    if(p.x>=112&&p.x<=172&&p.y>=206&&p.y<=266){setDist(sm.d+0.5);e.preventDefault();return;}
    if(Math.abs(p.x-cnd3DiscX(sm.d))<44&&p.y>=250&&p.y<=452){dragStand=true;e.preventDefault();return;}
    if(p.x>=168&&p.x<=232&&p.y>=240&&p.y<=452){toggleCandle();e.preventDefault();return;}
    if(p.x>=CND3G.watch.x&&p.x<=CND3G.watch.x+CND3G.watch.w&&p.y>=CND3G.watch.y&&p.y<=CND3G.watch.y+CND3G.watch.h){
      if(sm.running)finishRun();else startRun();
      e.preventDefault();return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!dragStand||session.finished)return;
    const p=svgPt(e);
    setDist((p.x-200)/CND3G.scale);
  });
  const endDrag=()=>{dragStand=false;};
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#cnd3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const sm=smp();
    if(e.key==="ArrowRight"){e.preventDefault();setDist(sm.d+0.5);}
    else if(e.key==="ArrowLeft"){e.preventDefault();setDist(sm.d-0.5);}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleCandle();}
  });
  q("#cnd3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp();
    if(!sm.running){startRun();return;}
    const st=cnd3State(b,sm);
    const tRec=Math.round(sm.t*10)/10;
    typeRec([{title:"Disc temperature T",unit:"°C",min:0,max:60,_true:st.dispT,
      hint:T("اقرأ ترمومتر القرص واكتب حرارته بنفسك؛ تتسجل كما كتبتها، والزمن يُلتقط من ساعة الإيقاف لحظة التسجيل.","Read the disc thermometer and type its temperature yourself; recorded as typed, with the time captured from the stopwatch at the moment of recording.")}],
    function(vals){
    sm.readings.push({t:tRec,T:vals[0]});
    hint.textContent=T("سجّلت قراءة حرارة القرص كما كتبتها "+cnd3Fmt2(vals[0])+" °C عند زمن "+cnd3WatchText(tRec)+" من الجولة، وهي قراءة رقم "+sm.readings.length+". واصل القراءات المتباعدة حتى ستين ثانية تجربة على الأقل ثم أنهِ الجولة.",
      "You recorded the disc temperature reading as typed, "+cnd3Fmt2(vals[0])+" °C at run time "+cnd3WatchText(tRec)+", reading number "+sm.readings.length+". Continue spaced readings to at least sixty experiment seconds, then finish the run.");
    paintAll();
    });
  };
  paintAll();
  if(smp().running)loop();
}
/* ---------- Exp 91 readings table, graphs and extraction ---------- */
function paintCnd3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#cnd3TblPanel"),pD=stage.querySelector("#cnd3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=cnd3Smp(b);
  const ex=cnd3Extract(smp.rows,smp),g=ex.gates;
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T("الشمعة "+AR(b.ix+1),"candle "+(b.ix+1))}</b>${T(" · السعة الحرارية المعلنة للقرص "," · stated disc heat capacity ")}<b dir="ltr">mc = 19.25 J/K</b>${T(" · مساحة الوجه المعلنة "," · stated face area ")}<b dir="ltr">A = 20 cm²</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("الجولة","Run")}</th><th>${T("المسافة d (cm)","Distance d (cm)")}</th><th>${T("القراءات","Readings")}</th><th>${T("الميل (K/s)","Slope (K/s)")}</th><th>${T("القدرة الممتصة Pd (W)","Absorbed power Pd (W)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr${r.counted?"":' class="excluded"'}><td dir="ltr">${i+1}</td><td dir="ltr">${cnd3Fmt1(r.d)}</td><td dir="ltr">${r.n}</td><td dir="ltr">${r.slope.toFixed(4)}</td><td dir="ltr">${cnd3Fmt2(r.Pd)}</td><td>${r.counted?T("محسوبة","Counted"):r.cause}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delcnd3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="cnd3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل جولات هذه الشمعة والبدء من جديد","Clear all runs of this candle and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delcnd3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delcnd3,1);if(session._cnd3Paint)session._cnd3Paint();});
  const clr=pT.querySelector("#cnd3ClearSmp");
  if(clr)clr.onclick=()=>{
    const P=LAB_CND3.POWERS[b.ix];
    b.samples[b.ix]={key:"candle"+(b.ix+1),ix0:b.ix,P:P,d:6.0,lit:false,
      running:false,t:0,readings:[],rows:[],movedDuringRun:false,runSeq:0};
    if(session._cnd3Paint)session._cnd3Paint();
  };
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("الشمعة "+AR(b.ix+1),"candle "+(b.ix+1))}${T(" : القدرة الممتصة ضد مقلوب مربع المسافة، والقدرة الإشعاعية من الميل"," : the absorbed power against the inverse square of the distance, and the radiant power from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.x,y:p.y})),{prefix:"cnd3G",
    aria:T("رسم القدرة الممتصة ضد مقلوب مربع المسافة من جولاتك مع خط التوفيق عبر الأصل","Graph of the absorbed power against the inverse square of the distance from your runs with the fit line through the origin"),
    xTitle:T("مقلوب مربع المسافة 1/d² (1/m²)","Inverse square distance 1/d² (1/m²)"),
    yTitle:T("القدرة الممتصة Pd (W)","Absorbed power Pd (W)"),
    xMin:0,yMin:0,xMax:650,yMax:1.6,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(2)});
  const lastRun=smp.rows[smp.rows.length-1];
  if(lastRun&&lastRun.readings&&lastRun.readings.length){
    out+=labPlot12(lastRun.readings.map(r=>({x:r.t,y:r.T})),{prefix:"cnd3T",
      aria:T("رسم حرارة القرص ضد الزمن في آخر جولة من قراءاتك","Graph of the disc temperature against time in the last run from your readings"),
      xTitle:T("زمن الجولة t (s)","Run time t (s)"),
      yTitle:T("حرارة القرص T (°C)","Disc temperature T (°C)"),
      xMin:0,yMin:23.5,xMax:160,yMax:32,fit:null,
      xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ست جولات محسوبة عند ست مسافات مختلفة على الأقل، كل جولة أربع قراءات حرارة على الأقل بمدى ستين ثانية تجربة وحامل ثابت: جولاتك المحسوبة الآن ","The extraction opens after at least six counted runs at six different distances, each run at least four temperature readings spanning sixty experiment seconds with a fixed stand: your counted runs now are ")}${AR(g.counted)}${T(" عند "," at ")}${AR(g.distinct)}${T(" مسافات مختلفة. حرّك الحامل على المسطرة وكرر الجولة عند مسافات جديدة."," different distances. Move the stand along the ruler and repeat the run at new distances.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("المسافة ","Distance ")}${cnd3Fmt1(p.d)} cm${T(": مقلوب مربعها "," : its inverse square ")}${p.x.toFixed(0)} 1/m²${T(" والقدرة الممتصة من ميل جولتها "," and the absorbed power from its run slope ")}${cnd3Fmt2(p.Pd)} W</span><b dir="ltr">Pd = ${cnd3Fmt2(p.Pd)} W</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("ميل خط القدرة الممتصة ضد مقلوب مربع المسافة عبر الأصل","The slope of the absorbed power against inverse square distance line through the origin")}</span><b dir="ltr">slope = ${ex.slope.toExponential(3)} W·m²</b></div>
   <div class="lab-xrow"><span>${T("التعويض: القدرة الإشعاعية من الميل ومساحة وجه القرص","Substituting: the radiant power from the slope and the disc face area")}</span><b dir="ltr">P = slope × 4π / A = ${cnd3Fmt1(ex.Prad)} W</b></div>
   <div class="lab-xrow"><span>${T("تحقق من النقطتين الطرفيتين على الرسم","A cross-check from the two extreme points on the graph")}</span><b dir="ltr">P cross-check = ${cnd3Fmt1(ex.cross)} W</b></div>
   <div class="lab-xrow"><span>${T("نسبة خطأ مستخرجك عن القدرة الحقيقية لهذه الشمعة","The percentage error of your extraction against the true power of this candle")}</span><b dir="ltr">error = ${ex.err.toFixed(2)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="cnd3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=cnd3Extract(s2.rows,s2);
    return T("الشمعة ","Candle ")+(i2+1)+": "+(e2.ok?T("مكتملة، مستخرجها P = ","complete, its extraction P = ")+cnd3Fmt1(e2.Prad)+" W"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("جولات محسوبة ","counted runs ")+e2.gates.counted+"/"+LAB_CND3.RUNS);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#cnd3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:91,rows:ex.counted.map(r=>[r.d,r.n,+r.slope.toFixed(4),+r.Pd.toFixed(2)]),
      cols:{d:["المسافة d (cm)","Distance d (cm)"],n:["القراءات","Readings"],
        slope:["الميل (K/s)","Slope (K/s)"],Pd:["القدرة الممتصة Pd (W)","Absorbed power Pd (W)"]},
      meta:{slope:+ex.slope.toExponential(3),PExt:+ex.Prad.toFixed(1)},
      graph:{pts:ex.pts.map(p=>[+p.x.toFixed(0),+p.y.toFixed(2)])},
      result:{sym:"P",value:+ex.Prad.toFixed(1),unit:"W",accepted:smp.P,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست القدرة الإشعاعية للشمعة "+AR(b.ix+1)+": حرّكت حامل قرص الامتصاص على المسطرة إلى ست مسافات مختلفة على الأقل، وأشعلت الشمعة وسجّلت قراءات حرارة القرص في كل جولة فجاء ميل كل منحنى حرارة يعطي القدرة الممتصة عند مسافته. رسمت القدرة الممتصة ضد مقلوب مربع المسافة فجاء الميل "+ex.slope.toExponential(3)+" W·m²، وعوّضت بمساحة وجه القرص فخرجت القدرة الإشعاعية "+cnd3Fmt1(ex.Prad)+" W بخطأ "+ex.err.toFixed(2)+" بالمئة عن قدرة الشمعة الحقيقية. الدرس: إشعاع اللهب ينتشر على سطح كرة تكبر مع مربع المسافة، فتضعف الشدة بمقلوب مربعها.",
      "You measured the radiant power of candle "+(b.ix+1)+": you moved the absorber stand along the ruler to at least six different distances, lit the candle, and recorded disc temperature readings in each run so the slope of each temperature curve gave the absorbed power at its distance. You plotted the absorbed power against the inverse square of the distance and the slope came out "+ex.slope.toExponential(3)+" W m2, and substituting with the disc face area gave the radiant power "+cnd3Fmt1(ex.Prad)+" W, an error of "+ex.err.toFixed(2)+" percent against the true power of the candle. The lesson: the flame radiation spreads over the surface of a sphere that grows with the square of the distance, so the intensity weakens with its inverse square.");
    completeExp(session.exp,score,explain);
    if(session._cnd3Paint)session._cnd3Paint();
  };
}
/* ---------- Exp 91 registration glue ---------- */
LAB_BENCH_BUILDERS[91]=buildCnd3Bench;
window.ORB_LAB_91={meta:{id:91,engine:"1.0"},
  mount:function(session){return buildCnd3Bench(session);},
  paintData:function(session){return paintCnd3Data(session);},
  extract:cnd3Extract,scene:cnd3SceneInner,smp:cnd3Smp,
  state:cnd3StateOf,CND:LAB_CND3,genSamples:cnd3GenSamples};
