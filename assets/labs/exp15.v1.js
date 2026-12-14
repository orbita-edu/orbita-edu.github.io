/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 15 (electromagnetic
   induction, Magnetism Specialty Batch 1 conversion to the optics
   standard). A bar magnet on a rail carriage is launched through
   an induction coil at a chosen speed; the coil taps choose the
   turns N (100 to 500), a speed knob chooses the pass speed v
   (0.2 to 1.0 m/s), and a centre-zero galvanometer with a peak
   marker reads the peak induced EMF in millivolts. Faraday's law
   makes the peak proportional to N and to v, epsilon_peak =
   K N v, so epsilon plotted against N v is a line through the
   origin whose slope K is the magnet-and-coil flux constant.
   The student records at least six distinct N v values spanning
   180 turn-metres per second with one at 350 or more and at
   least one row with the magnet pole flipped, whose sign
   reverses. Three magnets of different strength are the samples,
   each with its own hidden K and rows; completing one magnet is
   enough. Aim audit (2026-12-11): the shipped bench already
   varied turns and speed with a plug gate; the redesign
   authorised for this batch makes the magnet the sample axis,
   adds the flipped-pole row as a sign gate, and refuses stale
   peaks by name when the settings changed after the pass.
   Constants honest: K is stated as the measured flux constant of
   the magnet-coil pair, in mV per turn-metre per second.
   Per-session seeded scatter at instrument granularity: the peak
   reading carries orbScatter amp 0.004 relative on its 1 mV
   grid, so no two students record identical stamped readings
   while the extraction stays inside tolerance (200-seed audit).
   Registration: LAB_BENCH_BUILDERS[15] = buildIn3Bench and
   window.ORB_LAB_15. Descriptor, theory and quiz stay in
   index.html; the fs15 shell reads this module at run time.
   Apparatus drawn with ORB_MAG_KIT; samples in the dock popover
   only, plug, pole, turns taps and speed stations in the glass
   side menu, magnet, plug, knob, pads, tap posts and launch pad
   in the scene as the same hand controls. No in-scene panels or
   permanent text: values live on the instruments, the dock, the
   menu and the drawers.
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
/* ---------- Exp 15 constants and the induction physics ---------- */
const LAB_IN3={
  TAPS:[100,200,300,400,500],
  SPEEDS:[0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.0],
  NEED:6,SPAN:180,HIGH:350,MAXROWS:24,
  SAMPLES:[
    {key:"magA",K:0.42,nameAr:"مغناطيس أ",nameEn:"Magnet A"},
    {key:"magB",K:0.55,nameAr:"مغناطيس ب",nameEn:"Magnet B"},
    {key:"magC",K:0.68,nameAr:"مغناطيس ج",nameEn:"Magnet C"}
  ]
};
function in3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function in3GenSamples(){
  return LAB_IN3.SAMPLES.map((def,i)=>({key:def.key,ix0:i,K:def.K,rows:[]}));
}
function in3Smp(b){return b.samples[b.ix];}
function in3Nv(b){return LAB_IN3.TAPS[b.tap]*LAB_IN3.SPEEDS[b.spd];}
/* Peak EMF of a pass at the standing settings, on the 1 mV grid
   with the seeded scatter of this magnet, tap, speed and pole.
   The sign follows the pole that enters first. */
function in3Peak(b,sm){
  const sc=(typeof orbScatter==="function")
    ?orbScatter("in15e:"+sm.key+":"+b.tap+":"+b.spd+":"+(b.flip?1:0),0.004):0;
  const mag=Math.max(1,Math.round(sm.K*in3Nv(b)*(1+sc)));
  return b.flip?-mag:mag;
}
function in3NextCombo(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.Nv);
  const combos=[[0,4],[1,4],[2,6],[3,6],[4,8],[4,4],[0,8],[3,8],[1,8],[2,4]];
  for(const c of combos){
    const nv=LAB_IN3.TAPS[c[0]]*LAB_IN3.SPEEDS[c[1]];
    if(counted.indexOf(nv)<0)return c;
  }
  return [4,6];
}
function in3State(b,sm){
  const nc=in3NextCombo(sm);
  return {plugged:!!b.plugged,flip:!!b.flip,tap:b.tap,spd:b.spd,
    N:LAB_IN3.TAPS[b.tap],v:LAB_IN3.SPEEDS[b.spd],Nv:in3Nv(b),
    peak:b.peak,passing:!!b.passing,
    nextTap:nc[0],nextSpd:nc[1],
    nextNv:LAB_IN3.TAPS[nc[0]]*LAB_IN3.SPEEDS[nc[1]]};
}
/* The extraction, pure: counted rows, fit of |epsilon| (mV)
   against N v through the origin, slope = K. Opens with six
   distinct counted N v values spanning 180, one at 350 or more,
   and one flipped-pole row. */
function in3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={N:r.N,v:r.v,Nv:r.Nv,eps:r.eps,flip:r.flip,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const pts=counted.slice().sort((a,b2)=>a.Nv-b2.Nv);
  const distinct=new Set(pts.map(p=>p.Nv)).size;
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.Nv))
    -Math.min.apply(null,pts.map(p=>p.Nv)):0;
  const gates={counted:counted.length,distinct:distinct,need:LAB_IN3.NEED,
    span:span,hasHigh:pts.some(p=>p.Nv>=LAB_IN3.HIGH),
    hasFlip:pts.some(p=>p.flip),
    repeat:excluded.some(r=>r.cause==="repeat")};
  if(distinct<LAB_IN3.NEED||span<LAB_IN3.SPAN||!gates.hasHigh||!gates.hasFlip)
    return {ok:false,pts:pts,excluded:excluded,gates:gates};
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=p.Nv*p.Nv;sxy+=p.Nv*Math.abs(p.eps);});
  const slope=sxy/sxx;
  const err=Math.abs(slope-sm.K)/sm.K*100;
  return {ok:true,pts:pts,excluded:excluded,gates:gates,n:pts.length,
    sumXX:sxx,sumXY:sxy,slope:slope,K:slope,err:err};
}
function in3StateOf(b,sm){return in3State(b,sm);}
/* ---------- Exp 15 scene geometry (720 x 500) ---------- */
const IN3G={coil:{cx:430,cy:196,w:196,h:122},railY:300,
  galv:{cx:622,cy:150,r:60},plug:{x:560,y:300},
  knob:{cx:150,cy:116,r:30},pads:{y:184,h:38,minus:{x:72,w:46},plus:{x:182,w:46}},
  taps:{x:452,y:446,spacing:56},launch:{x:64,y:392,w:150,h:52}};
function in3KnobAngle(s){return -135+270*s/(LAB_IN3.SPEEDS.length-1);}
function in3SceneInner(b){
  const MK=window.ORB_MAG_KIT,sm=in3Smp(b),sd=LAB_IN3.SAMPLES[sm.ix0];
  const st=in3State(b,sm);
  const magCx=b.magX==null?196:b.magX;
  const needle=b.passing?(b.needle||0):(b.peak||0);
  return MK.defs("in3")+MK.room({p:"in3"})
   +MK.cable({pts:[[IN3G.coil.cx+60,IN3G.coil.cy+IN3G.coil.h/2+10],[IN3G.plug.x+39,IN3G.plug.y+20],[IN3G.plug.x+39,IN3G.galv.cy+IN3G.galv.r+8]]})
   +MK.cable({pts:[[IN3G.coil.cx-60,IN3G.coil.cy+IN3G.coil.h/2+10],[IN3G.coil.cx-60,352],[IN3G.plug.x-24,352],[IN3G.plug.x-24,IN3G.plug.y+13]]})
   +MK.rail({p:"in3",x1:56,x2:664,y:IN3G.railY})
   +MK.coilFormer({p:"in3",cx:IN3G.coil.cx,cy:IN3G.coil.cy,w:IN3G.coil.w,h:IN3G.coil.h,
      turnsVis:5+b.tap*2,label:"N = "+st.N,labelW:104})
   +MK.carriage({p:"in3",cx:magCx,y:IN3G.railY-6,w:176})
   +MK.barMagnet({p:"in3",cx:magCx,cy:IN3G.railY-42,w:158,h:42,flip:b.flip})
   +MK.dialMeter({p:"in3",cx:IN3G.galv.cx,cy:IN3G.galv.cy,r:IN3G.galv.r,
      value:needle,min:-400,max:400,major:8,fmt:v=>String(Math.round(v)),
      peak:b.peak,label:T("الجلفانومتر","GALVANOMETER"),unit:"mV"})
   +MK.plug({p:"in3",x:IN3G.plug.x,y:IN3G.plug.y,plugged:b.plugged,
      label:b.plugged?T("موصول","PLUGGED"):T("غير موصول","UNPLUGGED"),labelW:104})
   +MK.knob({p:"in3",cx:IN3G.knob.cx,cy:IN3G.knob.cy,r:IN3G.knob.r,
      angle:in3KnobAngle(b.spd),label:T("مقبض السرعة","SPEED KNOB"),labelW:116})
   +MK.pads({p:"in3",minus:{x:IN3G.pads.minus.x,y:IN3G.pads.y,w:IN3G.pads.minus.w,h:IN3G.pads.h},
      plus:{x:IN3G.pads.plus.x,y:IN3G.pads.y,w:IN3G.pads.plus.w,h:IN3G.pads.h}})
   +`<g><rect x="${IN3G.launch.x}" y="${IN3G.launch.y}" width="${IN3G.launch.w}" height="${IN3G.launch.h}" rx="10" fill="url(#in3-anod)" stroke="#4a545f" stroke-width="1.2"/>
   <rect x="${IN3G.launch.x+3}" y="${IN3G.launch.y+3}" width="${IN3G.launch.w-6}" height="${IN3G.launch.h/2-3}" rx="8" fill="#ffffff" opacity=".07"/>
   <polygon points="${IN3G.launch.x+34},${IN3G.launch.y+14} ${IN3G.launch.x+34},${IN3G.launch.y+38} ${IN3G.launch.x+56},${IN3G.launch.y+26}" fill="#5ee0b8"/>
   <text x="${IN3G.launch.x+104}" y="${IN3G.launch.y+32}" text-anchor="middle" font-size="13" font-weight="800" fill="#d7dee6">${T("تمرير","LAUNCH")}</text></g>`
   +MK.tapRow({p:"in3",x:IN3G.taps.x,y:IN3G.taps.y,spacing:IN3G.taps.spacing,
      options:LAB_IN3.TAPS.map(String),sel:b.tap,
      label:T("مسامير اللفات N","TURNS TAPS N"),labelW:150});
}
function buildIn3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=in3GenSamples();
    b.ix=1;b.plugged=false;b.flip=false;b.tap=2;b.spd=4;
    b.peak=null;b.peakKey=null;b.passing=false;b.needle=0;b.magX=196;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="in3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="in3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل الحث: المس القابس لتوصيل الملف، والمغناطيس لقلب قطبه، ومسامير اللفات، وأدر مقبض السرعة بسحبه دائريًا أو وسادتيه، واضغط وسادة التمرير لإطلاق العربة عبر الملف، وبدّل المغناطيسات من قائمة العينات في الدوك","The induction workspace: tap the plug to connect the coil, the magnet to flip its pole, and the turns posts, turn the speed knob by dragging it round or with its pads, press the launch pad to send the carriage through the coil, and switch magnets from the dock sample popover")}"><svg id="in3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة واقعية: مغناطيس قضيبي على عربة فوق سكة وملف حث وجلفانومتر بصفر وسطي وعلامة قمة وقابس توصيل ومقبض سرعة ومسامير لفات","A realistic bench: a bar magnet on a rail carriage, an induction coil, a centre-zero galvanometer with a peak marker, a connecting plug, a speed knob and turns taps")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="in3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="in3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs15-ctl" id="in3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="in3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="in3Hint"></p>
   <div id="in3TblPanel" style="display:none"></div>
   <div id="in3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#in3Hint"),svg=q("#in3Svg");
  const smp=()=>in3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=in3SceneInner(b);};
  const peakKey=()=>smp().key+":"+b.tap+":"+b.spd+":"+(b.flip?1:0);
  const paintState=()=>{
    const sm=smp(),sd=LAB_IN3.SAMPLES[sm.ix0],ex=in3Extract(sm.rows,sm),st=in3State(b,sm);
    const done=b.samples.filter(s2=>in3Extract(s2.rows,s2).ok).length;
    const tb=q("#in3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#in3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل قمة التمرير","Record the pass peak");
    const ro=q("#in3Readout");
    if(ro)ro.textContent="N = "+st.N+" · v = "+in3Fmt1(st.v)+" m/s · "+T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#in3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id15=T(sd.nameAr,sd.nameEn)+" ("+(b.ix+1)+"/3)";
        const rec15=T("اتسجل: ","Recorded: ")+sm.rows.length
          +T(" صفوف · قيم Nv محسوبة "," rows · counted Nv values ")
          +ex.gates.distinct+T(" من "," of ")+LAB_IN3.NEED
          +T(" · مدى Nv "," · Nv span ")+Math.round(ex.gates.span)+" / "+LAB_IN3.SPAN
          +(ex.gates.hasHigh?T(" · صف عالٍ محسوب"," · a high row is counted"):T(" · لا صف عالٍ بعد"," · no high row yet"))
          +(ex.gates.hasFlip?T(" · صف قطب مقلوب محسوب"," · a flipped-pole row is counted"):T(" · لا صف قطب مقلوب بعد"," · no flipped-pole row yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · مغناطيسات مكتملة "," · completed magnets ")+done+"/3.";
        let step15,nxt15;
        if(!b.plugged){
          step15=T("الخطوة: ","Step: ")+id15+T(": قابس الملف خارج مقبسه فالجلفانومتر منفصل، ومهما مررت المغناطيس لا انحراف ولا تسجيل.",": the coil plug is out of its socket, so the galvanometer is disconnected, and however you pass the magnet there is no deflection and no recording.");
          nxt15=T("المس القابس في المشهد أو وصّله من القائمة الجانبية، ثم مرّر المغناطيس.","Tap the plug in the scene or connect it from the side menu, then pass the magnet.");
        }else if(b.passing){
          step15=T("الخطوة: ","Step: ")+id15+T(": العربة تعبر الملف الآن وإبرة الجلفانومتر تقفز مع تغيّر الفيض.",": the carriage is crossing the coil now and the galvanometer needle jumps with the changing flux.");
          nxt15=T("انتظر وقوف علامة القمة الصفراء عند القمة، ثم سجّلها بإشارتها.","Wait for the yellow peak marker to stand at the peak, then record it with its sign.");
        }else if(b.peak==null||b.peakKey!==peakKey()){
          step15=T("الخطوة: ","Step: ")+id15+T(": اللفات "+st.N+" والسرعة على قرصها والقطب الداخل أولًا "+(b.flip?"S":"N")+"، ولا قمة واقفة لهذه الإعدادات بعد.",": the turns are "+st.N+", the speed on its dial and the pole entering first is "+(b.flip?"S":"N")+", and there is no standing peak for these settings yet.");
          nxt15=T("اضغط وسادة التمرير في المشهد لإطلاق العربة عبر الملف، وراقب قفزة الإبرة وعلامة القمة.","Press the launch pad in the scene to send the carriage through the coil, and watch the needle jump and the peak marker.");
        }else if(ex.ok){
          step15=T("الخطوة: ","Step: ")+id15+T(": ست قيم Nv محسوبة بمدى واسع وصف قطب مقلوب والاستخراج مفتوح.",": six counted Nv values over a wide span with a flipped-pole row, and the extraction is open.");
          nxt15=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو مرّر تركيبة أخرى لتقوية الميل.","Open the graph and extraction panel and press the finish button, or pass another combination to strengthen the slope.");
        }else{
          step15=T("الخطوة: ","Step: ")+id15+T(": قمة التمرير واقفة على الجلفانومتر للفات "+st.N+" وسرعة على قرصها.",": the pass peak stands on the galvanometer for "+st.N+" turns at the speed on its dial.");
          nxt15=T("سجّل القمة بإشارتها، ثم انتقل إلى التركيبة التالية المقترحة N = "+LAB_IN3.TAPS[st.nextTap]+" وv = "+in3Fmt1(LAB_IN3.SPEEDS[st.nextSpd])+" m/s"+(ex.gates.hasFlip?".":" واقلب قطب المغناطيس لصف مقلوب واحد على الأقل."),"Record the peak with its sign, then move to the next suggested combination N = "+LAB_IN3.TAPS[st.nextTap]+" and v = "+in3Fmt1(LAB_IN3.SPEEDS[st.nextSpd])+" m/s"+(ex.gates.hasFlip?".":" and flip the magnet pole for at least one flipped row."));
        }
        stx.textContent=step15+"\n"+rec15+"\n"+T("اللي جاي: ","Next: ")+nxt15;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintIn3Data(session);};
  session._in3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix||b.passing)return;
    b.ix=ix;b.peak=null;b.peakKey=null;b.magX=196;
    paintAll();
    const sd=LAB_IN3.SAMPLES[smp().ix0];
    hint.textContent=T("وضعت "+sd.nameAr+" على العربة: صفوفه محفوظة كما تركتها، وبيانات المغناطيسات الأخرى محفوظة ولا تتداخل أبدًا.",
      "You placed "+sd.nameEn+" on the carriage: its rows are preserved exactly as you left them, and the data of the other magnets are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const staleNote=()=>{
    if(b.peak!=null&&b.peakKey!==peakKey()){
      b.peak=null;b.peakKey=null;
      return T(" غيّرت الإعدادات فزالت القمة الواقفة، لأنها كانت لتمرير آخر. مرّر المغناطيس من جديد."," You changed the settings, so the standing peak cleared, for it belonged to another pass. Pass the magnet again.");
    }
    return "";
  };
  const announce=extra=>{
    const st=in3State(b,smp());
    hint.textContent=T("اللفات "+st.N+" والسرعة على قرصها فحاصل Nv = "+Math.round(st.Nv)+" والقطب الداخل أولًا "+(b.flip?"S":"N")+". اضغط وسادة التمرير لإطلاق العربة عبر الملف.",
      "The turns are "+st.N+" and the speed "+in3Fmt1(st.v)+" m/s, so Nv = "+Math.round(st.Nv)+" and the pole entering first is "+(b.flip?"S":"N")+". Press the launch pad to send the carriage through the coil.")+(extra||"");
  };
  const setSpd=s=>{
    const ns=Math.max(0,Math.min(LAB_IN3.SPEEDS.length-1,Math.round(s)));
    if(ns===b.spd){paintAll();return;}
    b.spd=ns;const ex=staleNote();paintAll();announce(ex);
  };
  const setTap=t=>{
    const nt=Math.max(0,Math.min(LAB_IN3.TAPS.length-1,Math.round(t)));
    if(nt===b.tap){paintAll();return;}
    b.tap=nt;const ex=staleNote();paintAll();announce(ex);
  };
  const togglePlug=()=>{
    b.plugged=!b.plugged;
    if(!b.plugged){b.peak=null;b.peakKey=null;}
    paintAll();
    hint.textContent=b.plugged
      ?T("وصّلت قابس الملف بيدك: الجلفانومتر الآن في الدائرة وسيقفز عند تمرير المغناطيس. اضغط وسادة التمرير.","You plugged the coil in by hand: the galvanometer is now in the circuit and will jump when the magnet passes. Press the launch pad.")
      :T("نزعت قابس الملف بيدك: انفصل الجلفانومتر فلا انحراف مهما مررت المغناطيس، ولا تسجيل والقابس خارج.","You pulled the coil plug out by hand: the galvanometer is disconnected, so there is no deflection however you pass the magnet, and no recording with the plug out.");
  };
  const toggleFlip=()=>{
    b.flip=!b.flip;const ex=staleNote();paintAll();
    hint.textContent=T("قلبت المغناطيس بيدك: القطب الداخل أولًا الآن "+(b.flip?"S":"N")+" فستنعكس إشارة القمة عند التمرير. مرّر المغناطيس وسجّل القمة بإشارتها.",
      "You flipped the magnet by hand: the pole entering first is now "+(b.flip?"S":"N")+", so the peak sign will reverse on the pass. Pass the magnet and record the peak with its sign.")+ex;
  };
  const launch=()=>{
    if(b.passing)return;
    if(!b.plugged){
      hint.textContent=T("التمرير بلا فائدة الآن: قابس الملف خارج مقبسه فالجلفانومتر منفصل ولن ينحرف مهما عبر المغناطيس. وصّل القابس بلمسه أو من القائمة الجانبية أولًا.",
        "The pass is useless now: the coil plug is out of its socket, so the galvanometer is disconnected and will not deflect however the magnet crosses. Connect the plug by tapping it or from the side menu first.");
      return;
    }
    const sm=smp(),peak=in3Peak(b,sm),key=peakKey();
    b.passing=true;b.peak=null;b.peakKey=null;
    const t0=performance.now(),dur=1150;
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){b.passing=false;return;}
      const p=Math.min(1,(now-t0)/dur);
      b.magX=196+(600-196)*p;
      const d=(b.magX-IN3G.coil.cx)/130;
      b.needle=Math.round(peak*Math.exp(-d*d)*(d<0?1:-0.55));
      paintScene();
      if(p<1)window.__raf=requestAnimationFrame(stepFn);
      else{
        b.passing=false;b.needle=0;b.peak=peak;b.peakKey=key;b.magX=196;
        paintAll();
        hint.textContent=T("عبر المغناطيس الملف: قفزت الإبرة ثم عادت إلى الصفر، وعلامة القمة على التدريج. سجّل القمة بإشارتها قبل تغيير أي إعداد.",
          "The magnet crossed the coil: the needle jumped then returned to zero, and the yellow peak marker stands on the scale. Record the peak with its sign before changing any setting.");
      }
    };
    window.__raf=requestAnimationFrame(stepFn);
    paintState();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_IN3.SAMPLES[sm.ix0],ex=in3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("قابس الملف","Coil plug"),sub:b.plugged?T("موصول","Plugged"):T("غير موصول","Unplugged"),on:b.plugged},
         {label:T("قطب المغناطيس الداخل","Magnet pole entering"),sub:b.flip?"S":"N",on:b.flip}],
       pick:i=>{if(session.finished)return;if(i===0)togglePlug();else toggleFlip();}},
      {title:T("لفات الملف N","Coil turns N"),
       options:LAB_IN3.TAPS.map((t,i)=>({label:"N = "+t,
         sub:i===b.tap?T("اللفات الآن","Turns now"):T("مسمر لفات","Turns tap"),on:i===b.tap})),
       pick:i=>{if(!session.finished)setTap(i);}},
      {title:T("سرعة التمرير","Pass speed"),
       options:LAB_IN3.SPEEDS.map((v,i)=>({label:in3Fmt1(v)+" m/s",
         sub:i===b.spd?T("السرعة الآن","Speed now"):"Nv = "+Math.round(LAB_IN3.TAPS[b.tap]*v),
         on:i===b.spd})),
       pick:i=>{if(!session.finished)setSpd(i);}},
      {title:T("المغناطيس قيد القياس","Magnet in use"),
       lines:[T(sd.nameAr,sd.nameEn),
         T("قيم Nv محسوبة ","Counted Nv values ")+ex.gates.distinct+"/"+LAB_IN3.NEED,
         ex.gates.hasFlip?T("صف قطب مقلوب محسوب","A flipped-pole row is counted"):T("لا صف قطب مقلوب بعد","No flipped-pole row yet")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#in3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#in3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),KB=IN3G.knob,PD=IN3G.pads,TP=IN3G.taps,LU=IN3G.launch;
    if(p.x>=LU.x&&p.x<=LU.x+LU.w&&p.y>=LU.y&&p.y<=LU.y+LU.h){launch();e.preventDefault();return;}
    if(Math.hypot(p.x-KB.cx,p.y-KB.cy)<=KB.r+16){
      drag={id:e.pointerId,last:Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI,acc:0,start:b.spd};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    for(let i=0;i<LAB_IN3.TAPS.length;i++){
      if(Math.hypot(p.x-(TP.x+i*TP.spacing),p.y-TP.y)<=30){setTap(i);return;}
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){setSpd(b.spd-1);return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){setSpd(b.spd+1);return;}
    if(Math.abs(p.x-(IN3G.plug.x+20))<=52&&Math.abs(p.y-IN3G.plug.y)<=40){togglePlug();e.preventDefault();return;}
    if(Math.abs(p.x-(b.magX||196))<=92&&Math.abs(p.y-(IN3G.railY-42))<=40){toggleFlip();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e),KB=IN3G.knob;
    const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
    let d=a-drag.last;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.last=a;drag.acc+=d;
    const s=Math.max(0,Math.min(LAB_IN3.SPEEDS.length-1,
      Math.round(drag.start+drag.acc*(LAB_IN3.SPEEDS.length-1)/270)));
    if(s!==b.spd){b.spd=s;staleNote();paintScene();paintState();}
  });
  const endDrag=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    drag=null;paintAll();announce();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#in3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setSpd(b.spd+1);}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setSpd(b.spd-1);}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();launch();}
  });
  q("#in3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=in3State(b,sm);
    if(!b.plugged){
      hint.textContent=T("التسجيل مرفوض الآن: قابس الملف خارج مقبسه فالجلفانومتر منفصل ولا قمة تُقاس، وأي صف الآن بلا دائرة ويُفسد خطك. وصّل القابس بلمسه أو من القائمة الجانبية ثم مرّر وسجّل.",
        "Recording is refused now: the coil plug is out of its socket, so the galvanometer is disconnected and there is no peak to measure, and any row now carries no circuit and would spoil your line. Connect the plug by tapping it or from the side menu, then pass and record.");
      return;
    }
    if(b.passing){
      hint.textContent=T("التسجيل مرفوض الآن: العربة ما زالت تعبر الملف والإبرة تتحرك فلا قمة واقفة تُختم. انتظر وقوف علامة القمة ثم سجّل.",
        "Recording is refused now: the carriage is still crossing the coil and the needle is moving, so there is no standing peak to stamp. Wait for the peak marker to stand, then record.");
      return;
    }
    if(b.peak==null||b.peakKey!==peakKey()){
      hint.textContent=T("التسجيل مرفوض الآن: لا قمة واقفة لهذه الإعدادات، فالقمة تُقاس من تمرير فعلي لا من إعدادات على الورق. اضغط وسادة التمرير لإطلاق العربة عبر الملف ثم سجّل القمة.",
        "Recording is refused now: there is no standing peak for these settings, for the peak is measured from an actual pass, not from settings on paper. Press the launch pad to send the carriage through the coil, then record the peak.");
      return;
    }
    if(sm.rows.length>=LAB_IN3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف هذا المغناطيس: أكمل من الرسم والاستخراج أو احذف صفًا من جدوله.","You reached the maximum number of rows for this magnet: continue from the graph and extraction, or delete a row from its table.");return;}
    typeRec([{title:"Peak EMF ε",unit:"mV",min:-400,max:400,_true:b.peak,
      hint:T("اقرأ علامة القمة على الجلفانومتر لأقرب 1 mV واكتب القمة بإشارتها بنفسك؛ تتسجل كما كتبتها.","Read the peak marker on the galvanometer to the nearest 1 mV and type the peak with its sign yourself; recorded as typed.")}],
    function(vals){
    const epsv=vals[0];
    const cause=sm.rows.some(r=>r.counted&&r.Nv===st.Nv&&r.flip===b.flip)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({N:st.N,v:st.v,Nv:st.Nv,eps:epsv,flip:b.flip,counted:!cause,cause:cause});
    const nc=in3NextCombo(sm);
    if(cause)hint.textContent=T("سجّلت الصف "+rowN+" لهذا المغناطيس، لكنه مستبعد من الاستخراج: قيمة Nv = "+Math.round(st.Nv)+" بالقطب نفسه محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: قيم Nv مختلفة بمدى واسع، والتركيبة التالية المقترحة N = "+LAB_IN3.TAPS[nc[0]]+" وv = "+in3Fmt1(LAB_IN3.SPEEDS[nc[1]])+" m/s.",
      "You recorded row "+rowN+" for this magnet, but it is excluded from the extraction: the value Nv = "+Math.round(st.Nv)+" with the same pole is already counted in your table, and repeating it adds no new point to the line. What is required: different Nv values over a wide span, the next suggested combination being N = "+LAB_IN3.TAPS[nc[0]]+" and v = "+in3Fmt1(LAB_IN3.SPEEDS[nc[1]])+" m/s.");
    else hint.textContent=T("سجّلت الصف "+rowN+" لهذا المغناطيس: اللفات "+st.N+" والسرعة "+in3Fmt1(st.v)+" m/s فحاصل Nv = "+Math.round(st.Nv)+" وقمة الجلفانومتر "+epsv+" mV، وهو محسوب في الاستخراج. التركيبة التالية المقترحة N = "+LAB_IN3.TAPS[nc[0]]+" وv = "+in3Fmt1(LAB_IN3.SPEEDS[nc[1]])+" m/s.",
      "You recorded row "+rowN+" for this magnet: turns "+st.N+" and speed "+in3Fmt1(st.v)+" m/s, so Nv = "+Math.round(st.Nv)+" and the galvanometer peak is "+epsv+" mV, and it counts in the extraction. The next combination suggested is N = "+LAB_IN3.TAPS[nc[0]]+" and v = "+in3Fmt1(LAB_IN3.SPEEDS[nc[1]])+" m/s.");
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 15 readings table, graph and extraction ---------- */
function paintIn3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#in3TblPanel"),pD=stage.querySelector("#in3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=in3Smp(b),sd=LAB_IN3.SAMPLES[smp.ix0];
  const ex=in3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="repeat"
    ?T("مستبعد: قيمة Nv وقطب محسوبان من قبل","Excluded: an Nv value and pole already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,"the "+sd.nameEn.toLowerCase())}</b>${T(" · قمة القوة الدافعة تتناسب مع اللفات والسرعة معًا"," · the peak EMF is proportional to the turns and the speed together")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("اللفات N","Turns N")}</th><th>${T("السرعة v (m/s)","Speed v (m/s)")}</th><th>Nv</th><th>${T("القمة ε (mV)","Peak ε (mV)")}</th><th>${T("القطب الداخل","Pole entering")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.N}</td><td dir="ltr">${in3Fmt1(r.v)}</td><td dir="ltr">${Math.round(r.Nv)}</td><td dir="ltr">${r.eps}</td><td dir="ltr">${r.flip?"S":"N"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delin3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="in3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذا المغناطيس والبدء من جديد","Clear all rows of this magnet and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delin3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delin3,1);if(session._in3Paint)session._in3Paint();});
  const clr=pT.querySelector("#in3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];if(session._in3Paint)session._in3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : قمة القوة الدافعة ضد حاصل اللفات في السرعة، وثابت فيض المغناطيس والملف من ميل الخط"," : the peak EMF against the turns-speed product, and the magnet-coil flux constant from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.Nv,y:Math.abs(p.eps)})),{prefix:"in3G",
    aria:T("رسم قمة القوة الدافعة ضد حاصل اللفات في السرعة من صفوفك","Graph of the peak EMF against the turns-speed product from your rows"),
    xTitle:"Nv (turn·m/s)",
    yTitle:T("القمة |ε| (mV)","Peak |ε| (mV)"),
    xMin:0,yMin:0,xMax:540,yMax:380,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ست قيم Nv محسوبة مختلفة بمدى 180 على الأقل وبينها قيمة عند 350 أو أكثر وصف قطب مقلوب: قيمك المحسوبة الآن ","The extraction opens after six different counted Nv values spanning at least 180 with a value at 350 or more and a flipped-pole row among them: your counted values now are ")}${AR(g.distinct)}${T(" ومداها "," with a span of ")}${Math.round(g.span)}${g.hasHigh?T(" وبينها قيمة عالية"," and a high value among them"):T(" ولا قيمة عالية بينها بعد"," and no high value among them yet")}${g.hasFlip?T(" وبينها صف مقلوب"," and a flipped row among them"):T(" ولا صف مقلوب بينها بعد"," and no flipped row among them yet")}${T(". أكمل التمرير عند تركيبات ناقصة موزعة على المدى كله حتى يثبت ميل الخط.",". Complete the passes at the missing combinations, spread over the whole range, so the slope of the line is pinned down.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لتكرار قيمته وقطبه، فقيمة Nv الواحدة تعطي نقطة واحدة على الخط وتكرارها لا يوسّع المدى. المطلوب: قيم مختلفة من الواطية إلى العالية.","The honesty gate: your table holds a row excluded for repeating its value and pole, for one Nv value gives one point on the line and repeating it does not widen the span. What is required: different values from low to high.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("النقطة ","Point ")}${AR(pi+1)}${T(": حاصل Nv "," : product Nv ")}${Math.round(p.Nv)}${T(" وقمة "," and peak ")}${p.eps} mV</span><b dir="ltr">Nv·|ε| = ${Math.round(p.Nv*Math.abs(p.eps))}, (Nv)² = ${Math.round(p.Nv*p.Nv)}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">n = ${ex.n}, Σ(Nv)² = ${Math.round(ex.sumXX)}, Σ(Nv·|ε|) = ${Math.round(ex.sumXY)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("ميل خط أفضل مطابقة من نقطة الأصل","The slope of the best fit line through the origin")}</span><b dir="ltr">slope = Σ(Nv·|ε|) / Σ(Nv)² = ${ex.slope.toFixed(4)} mV per turn·m/s</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض: ثابت الفيض هو الميل نفسه بقانون فاراداي","Substituting: the flux constant is the slope itself, by Faraday's law")}</span><b dir="ltr">K = slope = ${ex.K.toFixed(4)} mV/(turn·m/s)</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("القيمة الحقيقية لثابت فيض هذا المغناطيس ونسبة خطأ مستخرجك عنها","The true flux constant of this magnet and the percentage error of your extraction against it")}</span><b dir="ltr">K true = ${smp.K.toFixed(2)} mV/(turn·m/s) (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="in3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=in3Extract(s2.rows,s2);
    return T("المغناطيس ","Magnet ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه K = ","complete, its extraction K = ")+e2.K.toFixed(3)+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("قيم Nv محسوبة ","counted Nv values ")+e2.gates.distinct+"/"+LAB_IN3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#in3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:15,rows:smp.rows.filter(r=>r.counted).map(r=>[r.N,r.v,Math.round(r.Nv),r.eps]),
      cols:{N:["اللفات N","Turns N"],v:["السرعة v (m/s)","Speed v (m/s)"],Nv:["حاصل Nv","Product Nv"],eps:["القمة ε (mV)","Peak ε (mV)"]},
      meta:{magnet:smp.key,runs:ex.n,slope:+ex.slope.toFixed(4),kExt:+ex.K.toFixed(4)},
      graph:{pts:ex.pts.map(p=>[Math.round(p.Nv),Math.abs(p.eps)])},
      result:{sym:"K",value:+ex.K.toFixed(3),unit:"mV/(turn·m/s)",accepted:smp.K,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست ثابت فيض "+sd.nameAr+" مع ملف الحث: وصّلت القابس وبدّلت اللفات بمساميرها والسرعة بمقبضها وأطلقت العربة عبر الملف وقرأت قمة الجلفانومتر بإشارتها، وقلبت القطب لصف مقلوب انعكست إشارته. رسمت |ε| ضد Nv فجاءت نقاطك على خط من نقطة الأصل ميله "+ex.slope.toFixed(4)+" mV لكل لفة-متر/ثانية، وهو ثابت الفيض K نفسه بقانون فاراداي، ضد الحقيقي "+smp.K.toFixed(2)+" بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: الحث يحكمه معدل تغيّر الفيض لا قيمته، فمغناطيس ساكن مهما قوي يعطي صفرًا، وسرعة التمرير وعدد اللفات يضربان معًا في القمة.",
      "You measured the flux constant of "+sd.nameEn+" with the induction coil: you plugged the coil in, changed the turns at their taps and the speed with the knob, launched the carriage through the coil and read the galvanometer peak with its sign, flipping the pole for a flipped row whose sign reversed. You plotted |epsilon| against Nv and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+" mV per turn-metre per second, the flux constant K itself by Faraday's law, against the true "+smp.K.toFixed(2)+", an error of "+ex.err.toFixed(2)+" percent. The lesson: induction is governed by the rate of change of flux, not its value, so a stationary magnet however strong gives zero, and the pass speed and the turns multiply together in the peak.");
    completeExp(session.exp,score,explain);
    if(session._in3Paint)session._in3Paint();
  };
}
/* ---------- Exp 15 registration glue ---------- */
LAB_BENCH_BUILDERS[15]=buildIn3Bench;
window.ORB_LAB_15={meta:{id:15,engine:"1.0"},
  mount:function(session){return buildIn3Bench(session);},
  paintData:function(session){return paintIn3Data(session);},
  extract:in3Extract,scene:in3SceneInner,smp:in3Smp,
  state:in3StateOf,IN:LAB_IN3,genSamples:in3GenSamples,
  peak:in3Peak};
