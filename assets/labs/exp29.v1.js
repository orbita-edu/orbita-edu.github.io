/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 29 (the diode and
   semiconductors, Electronics specialty conversion to the optics
   standard). A silicon diode in series with the stated 47 ohm
   protective resistor on a variable supply the student sets by
   dragging the supply knob by hand; the voltmeter sits across the
   diode on its 3 V range and the milliampere meter in series.
   Aim audit (2026-12-12): the shipped bench already had a real
   goal and many readings, so the procedure is kept and carried
   into the room: at least nine forward points, at least two below
   the knee (current at most 1 mA), at least four on the steep
   branch (current at least 5 mA) spanning at least 25 mA, plus
   one reverse row proving the blocking direction. The tangent to
   the steep branch is fitted by least squares of the diode
   voltage on the current, each point's diode voltage computed
   from the stated supply setting and the student's own current,
   Vd = Vs - I R; its voltage intercept is the knee and its slope
   the dynamic resistance. Constants honest, as audited before:
   protective resistor 47 ohm stated, supply 0 to 3 V in 0.05 V
   steps, current limit 40 mA stated, milliampere meter 0 to
   50 mA at 0.1 mA granularity, voltmeter 0 to 3 V at 0.02 V
   granularity, reverse leakage 0.02 mA. Three diode samples
   (knees 0.65, 0.70 and 0.75 V, dynamic resistances 15 and
   20 ohm) in the dock popover only. Displayed readings carry
   seeded scatter at instrument granularity (current plus or
   minus 0.1 mA, diode voltage plus or minus 0.02 V; 200-seed
   audit over all three samples, worst knee error and worst
   dynamic resistance error reported with the build).
   Registration: LAB_BENCH_BUILDERS[29] and window.ORB_LAB_29 via
   ORB_ELEC_ENGINE. Apparatus drawn with ORB_ELEC_KIT; the supply
   knob, polarity switch and fine pads in the scene are the same
   hand controls as the glass side menu. No in-scene panels or
   permanent text.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var R=47,ILIM=40,VSMAX=3;
var SAMPLES=[
 {key:"a",Vk:0.65,rd:15,nameAr:"الدايود أ",nameEn:"Diode A"},
 {key:"b",Vk:0.70,rd:20,nameAr:"الدايود ب",nameEn:"Diode B"},
 {key:"c",Vk:0.75,rd:15,nameAr:"الدايود ج",nameEn:"Diode C"}
];
function trueI(sm,Vs,pol){
  if(pol<0)return 0.02;
  if(Vs<=sm.Vk)return 0.05*Vs/sm.Vk;
  return (Vs-sm.Vk)/(R+sm.rd)*1000;
}
function dispI(sm,Vs,pol){
  var sc=(typeof orbScatter==="function")
    ?orbScatter("29|"+sm.key+"|"+Vs.toFixed(2)+"|"+pol,0.1):0;
  return Math.max(0,Math.round((trueI(sm,Vs,pol)+sc)/0.1)*0.1);
}
function dispVd(sm,Vs,pol){
  var I=trueI(sm,Vs,pol);
  var vd=Vs-I*R/1000;
  var sc=(typeof orbScatter==="function")
    ?orbScatter("29v|"+sm.key+"|"+Vs.toFixed(2)+"|"+pol,0.02):0;
  return Math.max(0,Math.round((vd+sc)/0.02)*0.02);
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var fwd=counted.filter(function(r){return r.pol>0;});
  var rev=counted.filter(function(r){return r.pol<0;});
  var below=fwd.filter(function(r){return r.I<=1;});
  var steep=fwd.filter(function(r){return r.I>=5;});
  var span=steep.length?Math.max.apply(null,steep.map(function(r){return r.I;}))
    -Math.min.apply(null,steep.map(function(r){return r.I;})):0;
  var pts=fwd.map(function(r){return{x:r.Vd,y:r.I,Vs:r.Vs};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={fwd:fwd.length,below:below.length,steep:steep.length,
    span:span,rev:rev.length};
  if(fwd.length<9||below.length<2||steep.length<4||span<25||rev.length<1)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  /* tangent: least squares of Vd on I over the steep points,
     Vd computed from the stated supply and the student's current */
  var n=steep.length,sx=0,sy=0,sxx=0,sxy=0;
  steep.forEach(function(r){
    var vd=r.Vs-r.I*R/1000;
    sx+=r.I;sy+=vd;sxx+=r.I*r.I;sxy+=r.I*vd;});
  var d=n*sxx-sx*sx;
  var slopeVd=(n*sxy-sx*sy)/d;         /* V per mA */
  var knee=(sy-slopeVd*sx)/n;
  var rd=slopeVd*1000;
  var errK=Math.abs(knee-sm.Vk)/sm.Vk*100;
  var errR=Math.abs(rd-sm.rd)/sm.rd*100;
  var err=Math.max(errK,errR);
  var xrows=[];
  steep.slice().sort(function(a,b){return a.I-b.I;}).forEach(function(r){
    xrows.push(["نقطة الفرع الحاد عند مصدر "+r.Vs.toFixed(2)+" V: جهد الدايود من قراءتك",
      "Steep-branch point at supply "+r.Vs.toFixed(2)+" V: the diode voltage from your reading",
      "Vd = Vs − I·R = "+r.Vs.toFixed(2)+" − "+r.I.toFixed(1)+"×47/1000 = "
      +(r.Vs-r.I*R/1000).toFixed(3)+" V"]);});
  xrows.push(["ميل مماس الفرع الحاد في رسم I ضد Vd، وهو مقلوب المقاومة الديناميكية",
    "The slope of the steep-branch tangent in the I against Vd graph, the reciprocal of the dynamic resistance",
    "slope = "+(1000/rd).toFixed(1)+" mA/V"]);
  xrows.push(["التعويض: المقاومة الديناميكية من مقلوب الميل",
    "Substituting: the dynamic resistance from the reciprocal of the slope",
    "rd = 1000/slope = "+rd.toFixed(1)+" Ω (true "+sm.rd+" Ω, error "+errR.toFixed(2)+"%)"]);
  xrows.push(["جهد الركبة من قطع المماس لمحور الجهد",
    "The knee voltage from where the tangent meets the voltage axis",
    "Vk = "+knee.toFixed(3)+" V (true "+sm.Vk.toFixed(2)+" V, error "+errK.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:1000/rd,inter:-knee*1000/rd},knee:knee,rd:rd,err:err,
    xrows:xrows,
    result:{sym:"Vk",value:+knee.toFixed(3),unit:"V",
      accepted:sm.Vk,errPct:err},
    explainAr:"رفعت جهد المصدر بيدك خطوة خطوة على "+T(sm.nameAr,sm.nameEn)+" وسجلت التيار وجهد الدايود من العدادين في كل درجة، تحت الركبة وعلى الفرع الحاد، ثم عكست القطبية فبقي التيار صفرًا عمليًا. مماس الفرع الحاد قطع محور الجهد عند Vk = "+knee.toFixed(3)+" V ضد المقبولة "+sm.Vk.toFixed(2)+" V، وميله أعطى المقاومة الديناميكية rd = "+rd.toFixed(1)+" Ω ضد المقبولة "+sm.rd+" Ω. الدرس: الدايود باب باتجاه واحد له عتبة، وفوقها يتصرف كمقاومة صغيرة ثابتة تقريبًا.",
    explainEn:"You raised the supply voltage by hand step by step on "+sm.nameEn+" and recorded the current and diode voltage from the two meters at every step, below the knee and on the steep branch, then reversed the polarity and the current stayed practically zero. The steep-branch tangent met the voltage axis at Vk = "+knee.toFixed(3)+" V against the accepted "+sm.Vk.toFixed(2)+" V, and its slope gave the dynamic resistance rd = "+rd.toFixed(1)+" ohm against the accepted "+sm.rd+" ohm. The lesson: a diode is a one-way door with a threshold, and above it it behaves like a small, nearly constant resistance."};
}
function state(b,sm){
  var Vs=b.Vs==null?0:b.Vs,pol=b.pol||1;
  return{Vs:Vs,pol:pol,I:dispI(sm,Vs,pol),Vd:dispVd(sm,Vs,pol)};
}
var KNOB={cx:118,cy:322,r:44};
function knobAngle(Vs){return -135+270*Vs/VSMAX;}
function scene(b,sm,st){
  var s=EK.room("e29");
  s+=EK.counter({p:"e29",x:44,y:24,w:196,h:96,
    value:st.Vs.toFixed(2)+" V",
    label:T("جهد المصدر Vs","SUPPLY Vs"),
    sub:T("المقاومة الحامية 47 Ω · حد التيار 40 mA","Protective resistor 47 Ω · limit 40 mA")});
  s+=EK.meterAnalog({p:"e29",x:286,y:20,w:186,h:150,value:st.Vd,max:3,
    label:T("الفولتميتر عبر الدايود","VOLTMETER ACROSS DIODE"),
    sub:"0-3 V · least count 0.02 V",
    fmt:function(v){return v.toFixed(1);}});
  s+=EK.meterAnalog({p:"e29",x:502,y:20,w:186,h:150,value:st.I,max:50,
    label:T("الأميتر على التوالي","AMMETER IN SERIES"),
    sub:"0-50 mA · least count 0.1 mA"});
  /* circuit board with diode and protective resistor */
  s+=EK.board({p:"e29",x:196,y:196,w:470,h:118});
  s+=EK.cable({x1:150,y1:322,x2:246,y2:252,sag:18,col:"#a34a38"});
  s+=EK.diodeComp({p:"e29",x:356,y:252,glow:st.pol>0?st.I/40:0,
    label:T(sm.nameAr,sm.nameEn)+(st.pol>0?T(" · أمامي"," · forward"):T(" · عكسي"," · reverse"))});
  s+=EK.resistor({p:"e29",x:566,y:252,w:104,label:"47 Ω"});
  s+='<line x1="442" y1="252" x2="474" y2="252" stroke="#9fb0bd" stroke-width="2.4"/>';
  /* polarity reversing switch */
  s+=EK.capturePad({p:"e29",x:196,y:336,w:196,h:48,
    label:st.pol>0?T("القطبية: أمامي","Polarity: forward"):T("القطبية: عكسي","Polarity: reverse"),
    on:st.pol<0});
  s+=EK.plate({p:"e29",x:196,y:392,w:196,
    text:T("المس لعكس القطبية","TAP TO REVERSE POLARITY")});
  /* supply knob by hand */
  s+=EK.psu({p:"e29",x:36,y:196,w:164,h:96,on:st.Vs>0,
    label:T("المصدر المتغير","VARIABLE SUPPLY")});
  s+=EK.knob({p:"e29",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:knobAngle(st.Vs),
    label:T("اسحب البكرة بيدك","DRAG THE KNOB BY HAND"),labelW:190});
  s+=EK.pads({p:"e29",minus:{x:452,y:336,w:56,h:48},
    plus:{x:592,y:336,w:56,h:48}});
  s+=EK.plate({p:"e29",x:452,y:392,w:196,
    text:T("خطوة دقيقة 0.05 V","FINE STEP 0.05 V")});
  return s;
}
function setVs(b,v,api){
  var nv=Math.max(0,Math.min(VSMAX,Math.round(v/0.05)*0.05));
  nv=Math.round(nv*100)/100;
  if(nv===b.Vs)return;
  b.Vs=nv;api.paintAll();
}
var spec={
 n:29,samples:SAMPLES,
 initBench:function(b){b.Vs=0;b.pol=1;},
 onSwitch:function(b){b.Vs=0;b.pol=1;},
 sceneAria:function(){return T("مساحة عمل الدايود: اسحب بكرة المصدر بيدك لرفع جهد الدايود خطوة خطوة، واقرأ الفولتميتر عبر الدايود والأميتر على التوالي، وسجّل خاصية التيار ضد الجهد، والمس وسادة القطبية لعكسها، وبدّل الدايودات من قائمة العينات في الدوك",
   "The diode workspace: drag the supply knob by hand to raise the diode voltage step by step, read the voltmeter across the diode and the ammeter in series, record the current against voltage characteristic, tap the polarity pad to reverse it, and switch diodes from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","جهد المصدر Vs (V)","جهد الدايود Vd (V)","التيار I (mA)","الاتجاه","الحالة",""],
 colsEn:["Run","Supply Vs (V)","Diode voltage Vd (V)","Current I (mA)","Direction","Status",""],
 tableIntro:function(sm){return T("، وخاصية التيار ضد جهد الدايود من قراءاتك على العدادين، والمماس على الفرع الحاد يعطي الركبة والمقاومة الديناميكية. المطلوب تسع نقاط أمامية على الأقل منها نقطتان تحت الركبة وأربع على الفرع الحاد بمدى 25 mA على الأقل، وصف عكسي واحد.",
   ", the current against diode voltage characteristic from your own meter readings, and the tangent on the steep branch gives the knee and the dynamic resistance. At least nine forward points are required, including two below the knee and four on the steep branch spanning at least 25 mA, plus one reverse row.");},
 graphIntro:function(){return T(" : التيار ضد جهد الدايود ومماس الفرع الحاد"," : current against diode voltage with the steep-branch tangent");},
 graph:{prefix:"e29G",xAr:"جهد الدايود Vd (V)",xEn:"Diode voltage Vd (V)",
   yAr:"التيار I (mA)",yEn:"Current I (mA)",
   xMin:0,xMax:1.6,yMin:0,yMax:42,
   xFmt:function(v){return v.toFixed(1);},
   yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){
   return[i+1,r.Vs.toFixed(2),r.Vd.toFixed(2),r.I.toFixed(1),
     r.pol>0?T("أمامي","forward"):T("عكسي","reverse")];},
 causeText:function(c){
   if(c==="repeat")return T("درجة مصدر مكررة محسوبة من قبل","repeated supply step, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد تسع نقاط أمامية على الأقل منها نقطتان تحت الركبة بتيار لا يتجاوز 1 mA وأربع على الفرع الحاد بمدى تيار 25 mA على الأقل وصف عكسي واحد: نقاطك الأمامية الآن "+g.fwd+" من 9، وتحت الركبة "+g.below+" من 2، وعلى الفرع الحاد "+g.steep+" من 4 بمدى "+g.span.toFixed(1)+" mA، والصفوف العكسية "+g.rev+" من 1.",
     "The extraction opens after at least nine forward points including two below the knee at a current of at most 1 mA and four on the steep branch spanning at least 25 mA, plus one reverse row: your forward points now are "+g.fwd+" of 9, below the knee "+g.below+" of 2, on the steep branch "+g.steep+" of 4 spanning "+g.span.toFixed(1)+" mA, and reverse rows "+g.rev+" of 1.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("نقاط أمامية ","Forward points ")+g.fwd+"/9",g.fwd>=9],
   [T("تحت الركبة ","Below the knee ")+g.below+"/2",g.below>=2],
   [T("الفرع الحاد ومداه ","Steep branch and span ")+g.steep+"/4 · "+g.span.toFixed(0)+" mA",g.steep>=4&&g.span>=25],
   [T("صف عكسي ","Reverse row ")+g.rev+"/1",g.rev>=1],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("نقاط أمامية ","forward points ")+ex.gates.fwd+"/9";},
 recLabel:function(b,sm,st){
   return T("تسجيل نقطة عند Vs = "+st.Vs.toFixed(2)+" V","Record the point at Vs = "+st.Vs.toFixed(2)+" V");},
 readout:function(b,sm,st){
   return "Vs = "+st.Vs.toFixed(2)+" V · "
     +(st.pol>0?"FORWARD":"REVERSE");},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · أمامية "," rows · forward ")+ex.gates.fwd+"/9"
     +T(" · تحت الركبة "," · below knee ")+ex.gates.below+"/2"
     +T(" · فرع حاد "," · steep ")+ex.gates.steep+"/4"
     +T(" · عكسية "," · reverse ")+ex.gates.rev+"/1.";
   var step,next;
   if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": الخاصية كاملة والمماس جاهز."," : the characteristic is complete and the tangent is ready.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو سجّل نقاطًا أخرى لتقوية المماس.",
       "Open the graph and extraction panel and press the finish button, or record more points to strengthen the tangent.");
   }else if(st.pol<0){
     step=T("الخطوة: ","Step: ")+id+T(": القطبية عكسية عند Vs = "+st.Vs.toFixed(2)+" V، فالدايود يحجب والتيار شبه معدوم على الأميتر.",
       ": reverse polarity at Vs = "+st.Vs.toFixed(2)+" V, so the diode blocks and the ammeter shows almost no current.");
     next=T("سجّل الصف العكسي، ثم المس وسادة القطبية للعودة إلى الأمامي وواصل الخاصية.",
       "Record the reverse row, then tap the polarity pad to return to forward and continue the characteristic.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": جهد المصدر "+st.Vs.toFixed(2)+" V. اقرأ جهد الدايود والتيار من العدادين بنفسك.",
       ": supply "+st.Vs.toFixed(2)+" V. Read the diode voltage and current from the two meters yourself.");
     next=st.I<=1
       ?T("أنت تحت الركبة: سجّل النقطة ثم ارفع المصدر بخطوات دقيقة 0.05 V حتى يبدأ التيار في الصعود.",
         "You are below the knee: record the point, then raise the supply in fine 0.05 V steps until the current begins to rise.")
       :T("سجّل النقطة ثم وسّع خطواتك على الفرع الحاد حتى يمتد مدى التيار 25 mA على الأقل، ولا تتجاوز حد 40 mA.",
         "Record the point, then widen your steps on the steep branch until the current span reaches at least 25 mA, never passing the 40 mA limit.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("اسحب بكرة المصدر بيدك وارفع الجهد بخطوات دقيقة من الصفر، وسجّل التيار وجهد الدايود عند كل درجة حتى يكتمل الفرع الحاد، ثم اعكس القطبية وسجّل صفًا عكسيًا.",
   "Drag the supply knob by hand and raise the voltage in fine steps from zero, recording the current and diode voltage at every step until the steep branch is complete, then reverse the polarity and record a reverse row.");},
 keypad:function(b,sm,st){
   if(st.Vs<=0||st.I>ILIM)return null;
   return[{title:T("جهد الدايود من الفولتميتر","Diode voltage from the voltmeter"),
     unit:"V",min:0,max:3,
     hint:T("اقرأ إبرة الفولتميتر عبر الدايود لأقرب 0.02 V واكتبها كما تراها.",
       "Read the voltmeter needle across the diode to the nearest 0.02 V and type it as you see it.")},
    {title:T("التيار من الأميتر","Current from the ammeter"),
     unit:"mA",min:0,max:50,
     hint:T("اقرأ إبرة الأميتر على التوالي لأقرب 0.1 mA واكتبها كما تراها.",
       "Read the series ammeter needle to the nearest 0.1 mA and type it as you see it.")}];},
 record:function(b,sm,st,api,vals){
   if(st.Vs<=0)return{refuse:T("التسجيل مرفوض الآن: جهد المصدر صفر فلا نقطة خاصية تُقاس. ارفع المصدر ببكرته أولًا ثم سجّل.",
     "Recording refused now: the supply voltage is zero, so there is no characteristic point to measure. Raise the supply with its knob first, then record.")};
   if(st.I>ILIM)return{refuse:T("التسجيل مرفوض الآن: التيار تجاوز حد 40 mA المعلن للدايود. اخفض جهد المصدر قبل التسجيل.",
     "Recording refused now: the current has passed the diode's stated 40 mA limit. Lower the supply voltage before recording.")};
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.pol===st.pol
       &&Math.abs(r.Vs-st.Vs)<1e-9;}))cause="repeat";
   return{row:{Vs:st.Vs,Vd:vals[0],I:vals[1],pol:st.pol,
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت نقطة "+(row.pol>0?"أمامية":"عكسية")+" عند Vs = "+row.Vs.toFixed(2)+" V: جهد الدايود "+row.Vd.toFixed(2)+" V والتيار "+row.I.toFixed(1)+" mA، وهي محسوبة في الاستخراج. نقاط أمامية "+ex.gates.fwd+" من 9.",
     "You recorded a "+(row.pol>0?"forward":"reverse")+" point at Vs = "+row.Vs.toFixed(2)+" V: diode voltage "+row.Vd.toFixed(2)+" V and current "+row.I.toFixed(1)+" mA, counted in the extraction. Forward points "+ex.gates.fwd+" of 9.");
 },
 excludedText:function(){
   return T("سجّلت النقطة لكنها مستبعدة من الاستخراج: درجة المصدر هذه محسوبة في جدولك من قبل في الاتجاه نفسه وتكرارها لا يضيف نقطة جديدة للخاصية. المطلوب: درجة مصدر أخرى.",
     "You recorded the point but it is excluded from the extraction: this supply step is already counted in your table in the same direction and repeating it adds no new point to the characteristic. Required: another supply step.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var steps=[0,0.3,0.5,0.65,0.8,1.0,1.3,1.7,2.2,2.7,3.0];
   return[
    {title:T("جهد المصدر Vs","Supply voltage Vs"),
     options:steps.map(function(v){return{label:v.toFixed(2)+" V",
       sub:Math.abs(v-st.Vs)<1e-9?T("الدرجة الآن","Step now")
         :(sm.rows.some(function(r){return r.counted&&r.pol===st.pol&&Math.abs(r.Vs-v)<1e-9;})
           ?T("لها صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
       on:Math.abs(v-st.Vs)<1e-9};}),
     pick:function(i){setVs(b,steps[i],api);api.snd("tap");
       api.hint(T("ضبطت المصدر على "+steps[i].toFixed(2)+" V. اقرأ العدادين وسجّل النقطة.",
         "You set the supply to "+steps[i].toFixed(2)+" V. Read the two meters and record the point."));}},
    {title:T("القطبية","Polarity"),
     options:[
       {label:T("أمامي","Forward"),sub:st.pol>0?T("الآن","Now"):T("خاصية التوصيل","The conducting characteristic"),on:st.pol>0},
       {label:T("عكسي","Reverse"),sub:st.pol<0?T("الآن","Now"):T("اختبار الحجب","The blocking test"),on:st.pol<0}],
     pick:function(i){b.pol=i===0?1:-1;api.paintAll();api.snd("tap");
       api.hint(b.pol>0?T("أعدت القطبية إلى الأمامي. واصل رفع المصدر وتسجيل الخاصية.",
           "You returned the polarity to forward. Continue raising the supply and recording the characteristic.")
         :T("عكست القطبية: لاحظ التيار صفرًا عمليًا وجهد الدايود يقارب جهد المصدر، وسجّل الصف العكسي.",
           "You reversed the polarity: note the current practically zero and the diode voltage near the supply voltage, and record the reverse row."));}},
    {title:T("الدايود قيد القياس","Diode in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("المقاومة الحامية 47 Ω معلنة","Protective resistor 47 Ω, stated"),
       T("نقاط أمامية ","Forward points ")+ex.gates.fwd+"/9"]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;
 },
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   setVs(b,(ang+135)/270*VSMAX,api);
 },
 tap:function(b,sm,st,p,api){
   if(p.x>=196&&p.x<=392&&p.y>=336&&p.y<=384){
     b.pol=-st.pol;api.paintAll();api.snd("tap");
     api.hint(b.pol>0?T("أعدت القطبية إلى الأمامي بلمس وسادتها.","You returned the polarity to forward by tapping its pad.")
       :T("عكست القطبية بلمس وسادتها: التيار صفر عمليًا، وسجّل الصف العكسي.","You reversed the polarity by tapping its pad: the current is practically zero, so record the reverse row."));
     return;}
   if(p.x>=452&&p.x<=508&&p.y>=336&&p.y<=384){setVs(b,b.Vs-0.05,api);return;}
   if(p.x>=592&&p.x<=648&&p.y>=336&&p.y<=384){setVs(b,b.Vs+0.05,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setVs(b,b.Vs+0.05,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setVs(b,b.Vs-0.05,api);return true;}
   return false;
 },
 sortRows:function(rows){rows.sort(function(a,b){
   return b.pol-a.pol||a.Vs-b.Vs;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.Vs,r.Vd,r.I,r.pol>0?"F":"R"];});},
 reportCols:{Vs:["جهد المصدر Vs (V)","Supply Vs (V)"],
   Vd:["جهد الدايود Vd (V)","Diode voltage Vd (V)"],
   I:["التيار I (mA)","Current I (mA)"],
   dir:["الاتجاه","Direction"]},
 meta:function(sm,ex){return{diode:sm.key,fwd:ex.gates.fwd,
   kneeExt:+ex.knee.toFixed(3),rdExt:+ex.rd.toFixed(1)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
