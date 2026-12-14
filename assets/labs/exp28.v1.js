/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 28 (the transformer,
   Magnetism Specialty Batch 1 conversion to the optics standard).
   Two coils share a laminated iron core; the primary is fed from
   an AC source whose voltage the student sets with a knob (2 to
   12 V in 1 V stations) and two digital voltmeters read the
   primary and secondary voltages. The same changing flux cuts
   every turn, so Vs = (Ns/Np) Vp and Vs plotted against Vp is a
   line through the origin whose slope is the turns ratio. The
   student records at least six distinct primary voltages
   spanning 7 V with one at 11 V or more, on open circuit: rows
   taken with the load lamp connected sag below the ratio line
   and are excluded by name, and on DC there is no changing flux,
   the secondary reads zero and recording is refused by name.
   Three tap pairs are the samples (300/150 step-down, 300/300
   isolating, 300/600 step-up), each with its own rows;
   completing one pair is enough. Aim audit (2026-12-11): the
   shipped bench already compared Vs/Vp with Ns/Np at chosen
   taps; the redesign authorised for this batch makes the tap
   pair the sample axis, extracts the ratio from a slope over
   many voltages instead of one division, and names the DC and
   loaded-row gates. Constants honest: the accepted ratios are
   the stated tap ratios 0.50, 1.00 and 2.00. Per-session seeded
   scatter at instrument granularity: each voltmeter reading
   carries orbScatter amp 0.003 relative on its 0.01 V grid, so
   no two students record identical stamped readings while the
   extraction stays inside tolerance (200-seed audit).
   Registration: LAB_BENCH_BUILDERS[28] = buildTr3Bench and
   window.ORB_LAB_28. Descriptor, theory and quiz stay in
   index.html; the fs28 shell reads this module at run time.
   Apparatus drawn with ORB_MAG_KIT; samples in the dock popover
   only, power, AC/DC selector, load switch and voltage stations
   in the glass side menu, rocker, selector bridge, load lamp,
   knob and pads in the scene as the same hand controls. No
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
/* ---------- Exp 28 constants and the transformer physics ---------- */
const LAB_TR3={
  VOLTS:[2,3,4,5,6,7,8,9,10,11,12],
  NEED:6,SPAN:7,HIGH:11,MAXROWS:24,SAG:0.94,
  SAMPLES:[
    {key:"down",Np:300,Ns:150,nameAr:"المحول أ",nameEn:"Transformer A"},
    {key:"iso",Np:300,Ns:300,nameAr:"المحول ب",nameEn:"Transformer B"},
    {key:"up",Np:300,Ns:600,nameAr:"المحول ج",nameEn:"Transformer C"}
  ]
};
function tr3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function tr3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function tr3GenSamples(){
  return LAB_TR3.SAMPLES.map((def,i)=>({key:def.key,ix0:i,Np:def.Np,Ns:def.Ns,
    ratio:def.Ns/def.Np,rows:[]}));
}
function tr3Smp(b){return b.samples[b.ix];}
/* Standing instrument readings: both voltmeters on their 0.01 V
   grid with the seeded scatter of this tap pair and station.
   On DC the flux is steady after switch-on and the secondary
   reads zero; with the load lamp connected the secondary sags
   to the stated regulation factor. */
function tr3VpDisp(b,sm){
  if(!b.power)return 0;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("tr28p:"+sm.key+":"+b.vst,0.003):0;
  return Math.round(LAB_TR3.VOLTS[b.vst]*(1+sc)*100)/100;
}
function tr3VsDisp(b,sm){
  if(!b.power||b.dc)return 0;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("tr28s:"+sm.key+":"+b.vst+":"+(b.load?1:0),0.003):0;
  const vs=LAB_TR3.VOLTS[b.vst]*sm.ratio*(b.load?LAB_TR3.SAG:1)*(1+sc);
  return Math.round(vs*100)/100;
}
function tr3NextVst(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.vst);
  for(const v of [1,4,7,10,2,5,8,3,6,9,0])if(counted.indexOf(v)<0)return v;
  return 10;
}
function tr3State(b,sm){
  return {power:!!b.power,dc:!!b.dc,load:!!b.load,vst:b.vst,
    Vp:tr3VpDisp(b,sm),Vs:tr3VsDisp(b,sm),nextVst:tr3NextVst(sm)};
}
/* The extraction, pure: counted rows, fit of Vs against Vp
   through the origin, slope = turns ratio. Opens with six
   distinct counted primary voltages spanning 7 V with one at
   11 V or more, all on open circuit. */
function tr3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={vst:r.vst,Vp:r.Vp,Vs:r.Vs,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const pts=counted.slice().sort((a,b2)=>a.Vp-b2.Vp);
  const distinct=new Set(pts.map(p=>p.vst)).size;
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.Vp))
    -Math.min.apply(null,pts.map(p=>p.Vp)):0;
  const gates={counted:counted.length,distinct:distinct,need:LAB_TR3.NEED,
    span:span,hasHigh:pts.some(p=>p.Vp>=LAB_TR3.HIGH),
    repeat:excluded.some(r=>r.cause==="repeat"),
    loaded:excluded.some(r=>r.cause==="loaded")};
  if(distinct<LAB_TR3.NEED||span<LAB_TR3.SPAN||!gates.hasHigh)
    return {ok:false,pts:pts,excluded:excluded,gates:gates};
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=p.Vp*p.Vp;sxy+=p.Vp*p.Vs;});
  const slope=sxy/sxx;
  const err=Math.abs(slope-sm.ratio)/sm.ratio*100;
  return {ok:true,pts:pts,excluded:excluded,gates:gates,n:pts.length,
    sumXX:sxx,sumXY:sxy,slope:slope,ratio:slope,err:err};
}
function tr3StateOf(b,sm){return tr3State(b,sm);}
/* ---------- Exp 28 scene geometry (720 x 500) ---------- */
const TR3G={core:{cx:360,cy:212,w:308,h:216},psu:{x:20,y:262,w:178,h:140},
  vpMeter:{x:36,y:84,w:164,h:92},vsMeter:{x:520,y:84,w:164,h:92},
  knob:{cx:150,cy:206,r:28},bridge:{cx:614,cy:300},
  lamp:{cx:614,cy:404},pads:{y:426,h:40,minus:{x:252,w:46},plus:{x:362,w:46}}};
function tr3KnobAngle(v){return -135+270*v/(LAB_TR3.VOLTS.length-1);}
function tr3SceneInner(b){
  const MK=window.ORB_MAG_KIT,sm=tr3Smp(b),sd=LAB_TR3.SAMPLES[sm.ix0];
  const st=tr3State(b,sm);
  return MK.defs("tr3")+MK.room({p:"tr3"})
   +MK.cable({pts:[[TR3G.psu.x+34,TR3G.psu.y+TR3G.psu.h-36],[TR3G.knob.cx-34,TR3G.knob.cy+44]]})
   +MK.cable({pts:[[TR3G.knob.cx+30,TR3G.knob.cy+16],[TR3G.core.cx-TR3G.core.w/2+30,TR3G.core.cy+70]]})
   +MK.cable({pts:[[TR3G.core.cx-TR3G.core.w/2+30,TR3G.core.cy-70],[TR3G.vpMeter.x+60,TR3G.vpMeter.y+TR3G.vpMeter.h]]})
   +MK.cable({pts:[[TR3G.core.cx+TR3G.core.w/2-30,TR3G.core.cy-70],[TR3G.vsMeter.x+104,TR3G.vsMeter.y+TR3G.vsMeter.h]]})
   +MK.cable({pts:[[TR3G.core.cx+TR3G.core.w/2-30,TR3G.core.cy+70],[TR3G.bridge.cx-56,TR3G.bridge.cy-16]]})
   +MK.cable({pts:[[TR3G.bridge.cx-40,TR3G.bridge.cy+36],[TR3G.lamp.cx-24,TR3G.lamp.cy-30]]})
   +MK.cable({pts:[[TR3G.psu.x+74,TR3G.psu.y+TR3G.psu.h-36],[TR3G.psu.x+74,470],[TR3G.core.cx-TR3G.core.w/2+30,470],[TR3G.core.cx-TR3G.core.w/2+30,TR3G.core.cy+TR3G.core.h/2+16]]})
   +MK.transformer({p:"tr3",cx:TR3G.core.cx,cy:TR3G.core.cy,w:TR3G.core.w,h:TR3G.core.h,
      n1Vis:9,n2Vis:sm.ix0===0?5:(sm.ix0===1?9:14),
      label1:"Np",label2:"Ns",
      label:T(sd.nameAr,sd.nameEn),labelW:150})
   +MK.digitalMeter({p:"tr3",x:TR3G.vpMeter.x,y:TR3G.vpMeter.y,
      w:TR3G.vpMeter.w,h:TR3G.vpMeter.h,valueText:tr3Fmt2(st.Vp),
      label:T("جهد الابتدائي Vp","PRIMARY Vp"),unit:"V"})
   +MK.digitalMeter({p:"tr3",x:TR3G.vsMeter.x,y:TR3G.vsMeter.y,
      w:TR3G.vsMeter.w,h:TR3G.vsMeter.h,valueText:tr3Fmt2(st.Vs),
      label:T("جهد الثانوي Vs","SECONDARY Vs"),unit:"V"})
   +MK.psu({p:"tr3",x:TR3G.psu.x,y:TR3G.psu.y,w:TR3G.psu.w,h:TR3G.psu.h,
      on:b.power,label:b.dc?T("مصدر مستمر","DC SOURCE"):T("مصدر متردد","AC SOURCE")})
   +MK.knob({p:"tr3",cx:TR3G.knob.cx,cy:TR3G.knob.cy,r:TR3G.knob.r,
      angle:tr3KnobAngle(b.vst),label:T("مقبض الجهد","VOLTAGE KNOB"),labelW:116})
   +MK.bridgeSwitch({p:"tr3",cx:TR3G.bridge.cx,cy:TR3G.bridge.cy,rev:b.dc,
      labelF:"AC",labelR:"DC"})
   +MK.lamp({p:"tr3",cx:TR3G.lamp.cx,cy:TR3G.lamp.cy,
      on:b.power&&!b.dc&&b.load,
      label:b.load?T("حمل موصول","LOAD ON"):T("لا حمل","NO LOAD"),labelW:104})
   +MK.pads({p:"tr3",minus:{x:TR3G.pads.minus.x,y:TR3G.pads.y,w:TR3G.pads.minus.w,h:TR3G.pads.h},
      plus:{x:TR3G.pads.plus.x,y:TR3G.pads.y,w:TR3G.pads.plus.w,h:TR3G.pads.h}});
}
function buildTr3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=tr3GenSamples();
    b.ix=2;b.power=true;b.dc=false;b.load=false;b.vst=4;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="tr3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="tr3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل المحول: أدر مقبض الجهد بسحبه دائريًا أو وسادتي الخطوة، والمس مفتاح طاقة المصدر وجسر اختيار المتردد والمستمر ومصباح الحمل، وبدّل أزواج اللفات من قائمة العينات في الدوك، والأسهم تضبط الجهد","The transformer workspace: turn the voltage knob by dragging it round or with its step pads, tap the supply rocker, the AC/DC selector bridge and the load lamp, switch tap pairs from the dock sample popover, and the arrow keys set the voltage")}"><svg id="tr3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة واقعية: محول بقلب حديدي مصفح وملفين ومصدر ومقبض جهد وفولتميتران رقميان ومفتاح متردد ومستمر ومصباح حمل","A realistic bench: a transformer with a laminated iron core and two coils, a source, a voltage knob, two digital voltmeters, an AC/DC switch and a load lamp")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="tr3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="tr3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs28-ctl" id="tr3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="tr3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="tr3Hint"></p>
   <div id="tr3TblPanel" style="display:none"></div>
   <div id="tr3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#tr3Hint"),svg=q("#tr3Svg");
  const smp=()=>tr3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=tr3SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_TR3.SAMPLES[sm.ix0],ex=tr3Extract(sm.rows,sm),st=tr3State(b,sm);
    const done=b.samples.filter(s2=>tr3Extract(s2.rows,s2).ok).length;
    const tb=q("#tr3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#tr3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل صف Vp = "+tr3Fmt2(st.Vp)+" V","Record the Vp = "+tr3Fmt2(st.Vp)+" V row");
    const ro=q("#tr3Readout");
    if(ro)ro.textContent=T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#tr3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id28=T(sd.nameAr,sd.nameEn)+" ("+(b.ix+1)+"/3)";
        const rec28=T("اتسجل: ","Recorded: ")+sm.rows.length
          +T(" صفوف · جهود ابتدائي محسوبة "," rows · counted primary voltages ")
          +ex.gates.distinct+T(" من "," of ")+LAB_TR3.NEED
          +T(" · مدى Vp "," · Vp span ")+tr3Fmt1(ex.gates.span)+" V / "+LAB_TR3.SPAN+" V"
          +(ex.gates.hasHigh?T(" · صف عالٍ محسوب"," · a high row is counted"):T(" · لا صف عالٍ بعد"," · no high row yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · أزواج مكتملة "," · completed pairs ")+done+"/3.";
        let step28,nxt28;
        if(!b.power){
          step28=T("الخطوة: ","Step: ")+id28+T(": المصدر مطفأ فلا فيض في القلب والفولتميتران على الصفر، والتسجيل مرفوض الآن.",": the source is off, so there is no flux in the core and both voltmeters read zero, and recording is refused now.");
          nxt28=T("شغّل المصدر من مفاتيح المنصة في القائمة الجانبية أو مفتاحه في المشهد، ثم اقرأ وسجّل.","Switch the source on at the bench switches in the side menu or its rocker in the scene, then read and record.");
        }else if(b.dc){
          step28=T("الخطوة: ","Step: ")+id28+T(": المصدر مستمر فالفيض في القلب ثابت بعد لحظة التوصيل وجهد الثانوي صفر، والتسجيل مرفوض الآن.",": the source is DC, so the flux in the core is steady after the switch-on moment and the secondary voltage is zero, and recording is refused now.");
          nxt28=T("اقلب جسر الاختيار إلى المتردد AC في المشهد أو من القائمة الجانبية، ثم اقرأ وسجّل.","Flip the selector bridge to AC in the scene or from the side menu, then read and record.");
        }else if(b.load){
          step28=T("الخطوة: ","Step: ")+id28+T(": مصباح الحمل موصول فجهد الثانوي هابط دون نسبة اللفات، وأي صف الآن مستبعد وسببه مسمّى.",": the load lamp is connected, so the secondary voltage sags below the turns ratio, and any row now is excluded with its cause named.");
          nxt28=T("افصل الحمل بلمس مصباحه أو من القائمة الجانبية، فنسبة اللفات تُقاس على دائرة مفتوحة.","Disconnect the load by tapping its lamp or from the side menu, for the turns ratio is measured on open circuit.");
        }else if(ex.ok){
          step28=T("الخطوة: ","Step: ")+id28+T(": ستة جهود ابتدائي محسوبة بمدى واسع والاستخراج مفتوح.",": six counted primary voltages over a wide span, and the extraction is open.");
          nxt28=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس جهدًا آخر لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another voltage to strengthen the slope.");
        }else{
          step28=T("الخطوة: ","Step: ")+id28+T(": جهدا الابتدائي والثانوي على فولتميتريهما على دائرة مفتوحة.",": the primary and secondary voltages on their voltmeters on open circuit.");
          nxt28=T("اقرأ الفولتميترين وسجّل الصف، ثم انتقل إلى الجهد التالي المقترح "+LAB_TR3.VOLTS[st.nextVst]+" V.","Read the two voltmeters and record the row, then move to the next suggested voltage "+LAB_TR3.VOLTS[st.nextVst]+" V.");
        }
        stx.textContent=step28+"\n"+rec28+"\n"+T("اللي جاي: ","Next: ")+nxt28;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintTr3Data(session);};
  session._tr3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sd=LAB_TR3.SAMPLES[smp().ix0];
    hint.textContent=T("بدّلت مسامير اللفات إلى "+sd.nameAr+": صفوفه محفوظة كما تركتها، وبيانات الأزواج الأخرى محفوظة ولا تتداخل أبدًا.",
      "You switched the turns taps to "+sd.nameEn+": its rows are preserved exactly as you left them, and the data of the other pairs are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const announce=()=>{
    const st=tr3State(b,smp());
    hint.textContent=!b.power
      ?T("المصدر مطفأ فلا فيض في القلب بعد. شغّل المصدر لتقرأ الجهدين.","The source is off, so there is no flux in the core yet. Switch the source on to read the two voltages.")
      :b.dc
      ?T("المصدر مستمر: جهد الابتدائي على الفولتميتر وجهد الثانوي صفر، لأن الفيض الثابت لا يحث شيئًا. اقلب الاختيار إلى المتردد.","The source is DC: the primary voltage stands on its voltmeter and the secondary zero, because a steady flux induces nothing. Flip the selector to AC.")
      :T("جهد الابتدائي "+tr3Fmt2(st.Vp)+" V وجهد الثانوي "+tr3Fmt2(st.Vs)+" V"+(b.load?" والحمل موصول فالثانوي هابط دون النسبة. افصل الحمل قبل التسجيل.":". اقرأ الفولتميترين وسجّل الصف."),
        "The primary voltage is "+tr3Fmt2(st.Vp)+" V and the secondary "+tr3Fmt2(st.Vs)+" V"+(b.load?" with the load connected, so the secondary sags below the ratio. Disconnect the load before recording.":". Read the two voltmeters and record the row."));
  };
  const setVst=v=>{
    const nv=Math.max(0,Math.min(LAB_TR3.VOLTS.length-1,Math.round(v)));
    if(nv===b.vst){paintAll();return;}
    b.vst=nv;paintAll();announce();
  };
  const togglePower=()=>{
    b.power=!b.power;paintAll();
    const st=tr3State(b,smp());
    hint.textContent=b.power
      ?T("يعمل المصدر "+(b.dc?"المستمر":"المتردد")+": جهدا الابتدائي والثانوي على فولتميتريهما. اقرأ الفولتميترين وسجّل.","The "+(b.dc?"DC":"AC")+" source is on: the primary and secondary voltages on their voltmeters. Read the two voltmeters and record.")
      :T("أطفأت المصدر: انقطع الفيض فعاد الفولتميتران إلى الصفر، ولا تسجيل والمصدر مطفأ.","You switched the source off: the flux stopped and both voltmeters returned to zero, and there is no recording with the source off.");
  };
  const toggleDc=()=>{
    b.dc=!b.dc;paintAll();
    const st=tr3State(b,smp());
    hint.textContent=b.dc
      ?T("قلبت جسر الاختيار إلى المستمر DC بيدك: الفيض في القلب صار ثابتًا فانهار جهد الثانوي إلى الصفر رغم بقاء جهد الابتدائي على الفولتميتر. المحول يحتاج فيضًا متغيرًا.","You flipped the selector bridge to DC by hand: the flux in the core became steady, so the secondary voltage collapsed to zero although the primary stays on its voltmeter. A transformer needs a changing flux.")
      :T("قلبت جسر الاختيار إلى المتردد AC بيدك: الفيض يتغير كل دورة فعاد جهد الثانوي إلى "+tr3Fmt2(st.Vs)+" V. اقرأ الفولتميترين وسجّل.","You flipped the selector bridge to AC by hand: the flux changes every cycle, so the secondary voltage returned to "+tr3Fmt2(st.Vs)+" V. Read the two voltmeters and record.");
  };
  const toggleLoad=()=>{
    b.load=!b.load;paintAll();
    const st=tr3State(b,smp());
    hint.textContent=b.load
      ?T("وصّلت مصباح الحمل بيدك: أضاء المصباح وهبط جهد الثانوي دون نسبة اللفات، فأي صف الآن مستبعد وسببه مسمّى. افصل الحمل لقياس النسبة.","You connected the load lamp by hand: the lamp lit and the secondary voltage sagged below the turns ratio, so any row now is excluded with its cause named. Disconnect the load to measure the ratio.")
      :T("فصلت مصباح الحمل بيدك: عاد الثانوي إلى دائرة مفتوحة وجهده "+tr3Fmt2(st.Vs)+" V على نسبة اللفات. اقرأ الفولتميترين وسجّل.","You disconnected the load lamp by hand: the secondary is back on open circuit and its voltage "+tr3Fmt2(st.Vs)+" V stands on the turns ratio. Read the two voltmeters and record.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_TR3.SAMPLES[sm.ix0],ex=tr3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة المصدر","Source power"),sub:b.power?T("يعمل","ON"):T("مطفأ","OFF"),on:b.power},
         {label:T("نوع المصدر","Source kind"),sub:b.dc?T("مستمر DC","DC"):T("متردد AC","AC"),on:b.dc},
         {label:T("مصباح الحمل","Load lamp"),sub:b.load?T("موصول","Connected"):T("مفصول","Disconnected"),on:b.load}],
       pick:i=>{if(session.finished)return;if(i===0)togglePower();else if(i===1)toggleDc();else toggleLoad();}},
      {title:T("جهد الابتدائي","Primary voltage"),
       options:LAB_TR3.VOLTS.map((v,i)=>({label:v+" V",
         sub:i===b.vst?T("الجهد الآن","Voltage now"):(ex.pts.some(p=>p.vst===i)?T("محسوب في جدولك","Counted in your table"):T("لم يُقَس بعد","Not measured yet")),
         on:i===b.vst})),
       pick:i=>{if(!session.finished)setVst(i);}},
      {title:T("زوج اللفات قيد القياس","Tap pair in use"),
       lines:[T(sd.nameAr,sd.nameEn),
         T("جهود محسوبة ","Counted voltages ")+ex.gates.distinct+"/"+LAB_TR3.NEED,
         T("النسبة تُقاس على دائرة مفتوحة","The ratio is measured on open circuit")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#tr3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#tr3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),KB=TR3G.knob,PD=TR3G.pads;
    if(Math.hypot(p.x-KB.cx,p.y-KB.cy)<=KB.r+16){
      drag={id:e.pointerId,last:Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI,acc:0,start:b.vst};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){setVst(b.vst-1);return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){setVst(b.vst+1);return;}
    if(Math.hypot(p.x-(TR3G.psu.x+TR3G.psu.w-38),p.y-(TR3G.psu.y+TR3G.psu.h-36))<40){togglePower();e.preventDefault();return;}
    if(Math.abs(p.x-TR3G.bridge.cx)<=60&&Math.abs(p.y-TR3G.bridge.cy)<=44){toggleDc();e.preventDefault();return;}
    if(Math.hypot(p.x-TR3G.lamp.cx,p.y-TR3G.lamp.cy)<=52){toggleLoad();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e),KB=TR3G.knob;
    const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
    let d=a-drag.last;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.last=a;drag.acc+=d;
    const v=Math.max(0,Math.min(LAB_TR3.VOLTS.length-1,
      Math.round(drag.start+drag.acc*(LAB_TR3.VOLTS.length-1)/270)));
    if(v!==b.vst){b.vst=v;paintScene();paintState();}
  });
  const endDrag=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    drag=null;paintAll();announce();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#tr3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setVst(b.vst+1);}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setVst(b.vst-1);}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleDc();}
  });
  q("#tr3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=tr3State(b,sm);
    if(!b.power){
      hint.textContent=T("التسجيل مرفوض الآن: المصدر مطفأ فلا فيض في القلب ولا جهد على الثانوي، وأي صف الآن بلا محول ويُفسد خطك. شغّل المصدر بمفتاحه أو من القائمة الجانبية ثم اقرأ وسجّل.",
        "Recording is refused now: the source is off, so there is no flux in the core and no secondary voltage, and any row now carries no transformer and would spoil your line. Switch the source on with its rocker or from the side menu, then read and record.");
      return;
    }
    if(b.dc){
      hint.textContent=T("التسجيل مرفوض الآن: المصدر مستمر فالفيض ثابت وجهد الثانوي صفر، وصف الصفر لا يقع على خط النسبة. اقلب جسر الاختيار إلى المتردد AC ثم اقرأ وسجّل.",
        "Recording is refused now: the source is DC, so the flux is steady and the secondary voltage is zero, and a zero row does not lie on the ratio line. Flip the selector bridge to AC, then read and record.");
      return;
    }
    if(sm.rows.length>=LAB_TR3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف هذا الزوج: أكمل من الرسم والاستخراج أو احذف صفًا من جدوله.","You reached the maximum number of rows for this pair: continue from the graph and extraction, or delete a row from its table.");return;}
    typeRec([
      {title:"Primary Vp",unit:"V",min:0,max:15,_true:st.Vp,
       hint:T("اقرأ فولتميتر الابتدائي الرقمي لأقرب 0.01 V واكتب جهده بنفسك.","Read the primary digital voltmeter to the nearest 0.01 V and type its voltage yourself.")},
      {title:"Secondary Vs",unit:"V",min:0,max:30,_true:st.Vs,
       hint:T("اقرأ فولتميتر الثانوي الرقمي لأقرب 0.01 V واكتب جهده بنفسك؛ يتسجل كما كتبته.","Read the secondary digital voltmeter to the nearest 0.01 V and type its voltage yourself; recorded as typed.")}],
    function(vals){
    const Vpv=vals[0],Vsv=vals[1];
    const cause=b.load?"loaded"
      :sm.rows.some(r=>r.counted&&r.vst===b.vst)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({vst:b.vst,Vp:Vpv,Vs:Vsv,counted:!cause,cause:cause});
    if(cause==="loaded")hint.textContent=T("سجّلت الصف "+rowN+" لهذا الزوج، لكنه مستبعد من الاستخراج: مصباح الحمل موصول فجهد الثانوي "+tr3Fmt2(Vsv)+" V هابط دون نسبة اللفات، ونقطته تهبط دون الخط. المطلوب: صفوف على دائرة مفتوحة، والجهد التالي المقترح "+LAB_TR3.VOLTS[tr3NextVst(sm)]+" V بعد فصل الحمل.",
      "You recorded row "+rowN+" for this pair, but it is excluded from the extraction: the load lamp is connected, so the secondary voltage "+tr3Fmt2(Vsv)+" V sags below the turns ratio and its point falls below the line. What is required: open-circuit rows, the next suggested voltage being "+LAB_TR3.VOLTS[tr3NextVst(sm)]+" V after disconnecting the load.");
    else if(cause)hint.textContent=T("سجّلت الصف "+rowN+" لهذا الزوج، لكنه مستبعد من الاستخراج: جهد الابتدائي "+tr3Fmt2(Vpv)+" V محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: جهود مختلفة بمدى واسع، والجهد التالي المقترح "+LAB_TR3.VOLTS[tr3NextVst(sm)]+" V.",
      "You recorded row "+rowN+" for this pair, but it is excluded from the extraction: the primary voltage "+tr3Fmt2(Vpv)+" V is already counted in your table, and repeating it adds no new point to the line. What is required: different voltages over a wide span, the next suggested being "+LAB_TR3.VOLTS[tr3NextVst(sm)]+" V.");
    else hint.textContent=T("سجّلت الصف "+rowN+" لهذا الزوج: جهد الابتدائي "+tr3Fmt2(Vpv)+" V وجهد الثانوي "+tr3Fmt2(Vsv)+" V على دائرة مفتوحة، وهو محسوب في الاستخراج. الجهد التالي المقترح "+LAB_TR3.VOLTS[tr3NextVst(sm)]+" V.",
      "You recorded row "+rowN+" for this pair: primary voltage "+tr3Fmt2(Vpv)+" V and secondary voltage "+tr3Fmt2(Vsv)+" V on open circuit, and it counts in the extraction. The next voltage suggested is "+LAB_TR3.VOLTS[tr3NextVst(sm)]+" V.");
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 28 readings table, graph and extraction ---------- */
function paintTr3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#tr3TblPanel"),pD=stage.querySelector("#tr3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=tr3Smp(b),sd=LAB_TR3.SAMPLES[smp.ix0];
  const ex=tr3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="loaded"
    ?T("مستبعد: الحمل موصول فالثانوي هابط","Excluded: load connected, secondary sagging")
    :c==="repeat"?T("مستبعد: جهد ابتدائي محسوب من قبل","Excluded: a primary voltage already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,"the "+sd.nameEn.toLowerCase())}</b>${T(" · نسبة اللفات مخفية حتى الاستخراج"," · turns ratio hidden until extraction")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("جهد الابتدائي Vp (V)","Primary Vp (V)")}</th><th>${T("جهد الثانوي Vs (V)","Secondary Vs (V)")}</th><th>Vs/Vp</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${tr3Fmt2(r.Vp)}</td><td dir="ltr">${tr3Fmt2(r.Vs)}</td><td dir="ltr">${r.Vp?tr3Fmt2(r.Vs/r.Vp):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-deltr3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="tr3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذا الزوج والبدء من جديد","Clear all rows of this pair and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-deltr3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.deltr3,1);if(session._tr3Paint)session._tr3Paint();});
  const clr=pT.querySelector("#tr3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];if(session._tr3Paint)session._tr3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : جهد الثانوي ضد جهد الابتدائي، ونسبة اللفات من ميل الخط"," : the secondary voltage against the primary voltage, and the turns ratio from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.Vp,y:p.Vs})),{prefix:"tr3G",
    aria:T("رسم جهد الثانوي ضد جهد الابتدائي من صفوفك","Graph of the secondary voltage against the primary voltage from your rows"),
    xTitle:T("جهد الابتدائي Vp (V)","Primary Vp (V)"),
    yTitle:T("جهد الثانوي Vs (V)","Secondary Vs (V)"),
    xMin:0,yMin:0,xMax:13,yMax:26,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ستة جهود ابتدائي محسوبة مختلفة بمدى 7 V على الأقل وبينها جهد عند 11 V أو أكثر، كلها على دائرة مفتوحة: جهودك المحسوبة الآن ","The extraction opens after six different counted primary voltages spanning at least 7 V with a voltage at 11 V or more among them, all on open circuit: your counted voltages now are ")}${AR(g.distinct)}${T(" ومداها "," with a span of ")}${tr3Fmt1(g.span)} V${g.hasHigh?T(" وبينها جهد عالٍ"," and a high voltage among them"):T(" ولا جهد عالٍ بينها بعد"," and no high voltage among them yet")}${T(". أكمل القياس عند جهود ناقصة موزعة على المدى كله حتى يثبت ميل الخط.",". Complete the measurement at the missing voltages, spread over the whole range, so the slope of the line is pinned down.")}</p>`;
    if(g.loaded)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد للحمل، فمع المصباح موصولًا يهبط جهد الثانوي دون نسبة اللفات ونقطته تهبط دون الخط. المطلوب: صفوف على دائرة مفتوحة.","The honesty gate: your table holds a row excluded for the load, for with the lamp connected the secondary voltage sags below the turns ratio and its point falls below the line. What is required: open-circuit rows.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لتكرار جهده، فالجهد الواحد يعطي نقطة واحدة على الخط وتكراره لا يوسّع المدى. المطلوب: جهود مختلفة من الواطي إلى العالي.","The honesty gate: your table holds a row excluded for repeating its voltage, for one voltage gives one point on the line and repeating it does not widen the span. What is required: different voltages from low to high.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("النقطة ","Point ")}${AR(pi+1)}${T(": ابتدائي "," : primary ")}${tr3Fmt2(p.Vp)} V${T(" وثانوي "," and secondary ")}${tr3Fmt2(p.Vs)} V</span><b dir="ltr">Vp·Vs = ${tr3Fmt2(p.Vp*p.Vs)}, Vp² = ${tr3Fmt2(p.Vp*p.Vp)}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">n = ${ex.n}, ΣVp² = ${tr3Fmt2(ex.sumXX)}, Σ(Vp·Vs) = ${tr3Fmt2(ex.sumXY)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("ميل خط أفضل مطابقة من نقطة الأصل","The slope of the best fit line through the origin")}</span><b dir="ltr">slope = Σ(Vp·Vs) / ΣVp² = ${ex.slope.toFixed(4)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض: نسبة اللفات هي الميل نفسه","Substituting: the turns ratio is the slope itself")}</span><b dir="ltr">Ns/Np = slope = ${ex.ratio.toFixed(4)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("النسبة المقبولة لهذا المحول، تُكشف عند الاستخراج، ونسبة خطأ مستخرجك عنها","The accepted ratio of this transformer, revealed at extraction, and the percentage error of your extraction against it")}</span><b dir="ltr">Ns/Np accepted = ${smp.Ns}/${smp.Np} = ${smp.ratio.toFixed(2)} (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="tr3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=tr3Extract(s2.rows,s2);
    return T("الزوج ","Pair ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه Ns/Np = ","complete, its extraction Ns/Np = ")+e2.ratio.toFixed(3)+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("جهود محسوبة ","counted voltages ")+e2.gates.distinct+"/"+LAB_TR3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#tr3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:28,rows:smp.rows.filter(r=>r.counted).map(r=>[r.Vp,r.Vs]),
      cols:{Vp:["جهد الابتدائي Vp (V)","Primary Vp (V)"],Vs:["جهد الثانوي Vs (V)","Secondary Vs (V)"]},
      meta:{pair:smp.key,runs:ex.n,slope:+ex.slope.toFixed(4),ratioExt:+ex.ratio.toFixed(4)},
      graph:{pts:ex.pts.map(p=>[+p.Vp.toFixed(2),+p.Vs.toFixed(2)])},
      result:{sym:"Ns/Np",value:+ex.ratio.toFixed(3),unit:"",accepted:smp.ratio,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست نسبة لفات "+sd.nameAr+": بدّلت جهد الابتدائي المتردد بمقبضه وقرأت الجهدين على الفولتميترين على دائرة مفتوحة، وجرّبت المستمر فانهار الثانوي إلى الصفر والحمل فهبط دون النسبة. رسمت Vs ضد Vp فجاءت نقاطك على خط من نقطة الأصل ميله "+ex.slope.toFixed(4)+"، وهو نسبة اللفات Ns/Np نفسها، ضد المعلنة "+smp.ratio.toFixed(2)+" بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: الفيض المتغير نفسه يقطع كل لفة في الملفين، فالجهد لكل لفة واحد والنسبة تحكمها اللفات، ورفع الجهد يكون على حساب التيار المتاح.",
      "You measured the turns ratio of the "+sd.nameEn.toLowerCase()+" pair: you changed the AC primary voltage with its knob and read both voltages on the voltmeters on open circuit, trying DC, where the secondary collapsed to zero, and the load, where it sagged below the ratio. You plotted Vs against Vp and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+", the turns ratio Ns/Np itself, against the stated "+smp.ratio.toFixed(2)+", an error of "+ex.err.toFixed(2)+" percent. The lesson: the same changing flux cuts every turn of both coils, so the voltage per turn is one and the ratio is governed by the turns, and raising the voltage is paid for in the available current.");
    completeExp(session.exp,score,explain);
    if(session._tr3Paint)session._tr3Paint();
  };
}
/* ---------- Exp 28 registration glue ---------- */
LAB_BENCH_BUILDERS[28]=buildTr3Bench;
window.ORB_LAB_28={meta:{id:28,engine:"1.0"},
  mount:function(session){return buildTr3Bench(session);},
  paintData:function(session){return paintTr3Data(session);},
  extract:tr3Extract,scene:tr3SceneInner,smp:tr3Smp,
  state:tr3StateOf,TR:LAB_TR3,genSamples:tr3GenSamples,
  vpDisp:tr3VpDisp,vsDisp:tr3VsDisp};
