/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 38 (the transistor as
   switch and amplifier, Electronics specialty conversion to the
   optics standard). A common-emitter NPN transistor on its
   component board: stage 1 steps the base current Ib from the
   stated base source and reads the collector current Ic on the
   milliampere meter at the stated collector supply, so the slope
   of Ic against Ib is the current gain beta; stage 2 fixes Ib
   and sweeps the collector voltage Vce, tracing the output
   characteristic through its knee at the stated 1.0 V into the
   plateau that rises at the stated 1 percent per volt.
   Aim audit (2026-12-12): the shipped two-stage procedure already
   had a real goal and many readings, so it is kept and carried
   into the room with explicit gates: at least six base settings
   spanning at least 100 uA, and at least six collector voltages
   including exactly 1.0 V and one at 8 V or above. Constants
   honest, as audited before: collector supply 10 V stated in
   stage 1, base steps 0 to 200 uA in 20 uA steps, milliampere
   meter 0 to 50 mA at 0.2 mA granularity, voltmeter 0 to 15 V,
   leakage 0.04 mA with the base plug lifted, knee 1.0 V and
   plateau rise 1 percent per volt stated. Three transistor
   samples (beta 120, 170 and 220) in the dock popover only; the
   fixed stage-2 base current is stated per sample. Displayed
   collector current carries seeded scatter of plus or minus
   0.2 mA at the meter granularity (200-seed audit over all
   three samples, worst beta error reported with the build).
   Recording with the base plug lifted is refused by name; a
   repeated setting is excluded by name.
   Registration: LAB_BENCH_BUILDERS[38] and window.ORB_LAB_38 via
   ORB_ELEC_ENGINE. Apparatus drawn with ORB_ELEC_KIT; the base
   knob, collector knob, base plug and stage pads in the scene
   are the same hand controls as the glass side menu. No in-scene
   panels or permanent text.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var VCC=10,VK=1.0,ILEAK=0.04;
var IBSTEPS=[0,20,40,60,80,100,120,140,160,180,200];
var VCESTEPS=[0,0.5,1,1.5,2,3,4,5,6,8,10,12];
var SAMPLES=[
 {key:"a",beta:120,Ib2:100,nameAr:"الترانزستور أ",nameEn:"Transistor A"},
 {key:"b",beta:170,Ib2:80,nameAr:"الترانزستور ب",nameEn:"Transistor B"},
 {key:"c",beta:220,Ib2:60,nameAr:"الترانزستور ج",nameEn:"Transistor C"}
];
function trueIc(sm,stage,Ib,Vce,baseOn){
  if(!baseOn)return ILEAK;
  if(stage===1)return sm.beta*Ib/1000;
  var Icp=sm.beta*sm.Ib2/1000;
  if(Vce<=0)return 0;
  if(Vce<VK)return Icp*Vce/VK;
  return Icp*(1+0.01*(Vce-VK));
}
function dispIc(sm,stage,Ib,Vce,baseOn){
  var key="38|"+sm.key+"|"+stage+"|"+(stage===1?Ib:Vce);
  var sc=(typeof orbScatter==="function")?orbScatter(key,0.12):0;
  return Math.max(0,Math.round((trueIc(sm,stage,Ib,Vce,baseOn)+sc)/0.2)*0.2);
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var s1=counted.filter(function(r){return r.stage===1;});
  var s2=counted.filter(function(r){return r.stage===2;});
  var ibSpan=s1.length?Math.max.apply(null,s1.map(function(r){return r.Ib;}))
    -Math.min.apply(null,s1.map(function(r){return r.Ib;})):0;
  var hasKnee=s2.some(function(r){return Math.abs(r.Vce-VK)<1e-9;});
  var hasHigh=s2.some(function(r){return r.Vce>=8;});
  var pts=s1.map(function(r){return{x:r.Ib,y:r.Ic};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={s1:s1.length,ibSpan:ibSpan,s2:s2.length,
    hasKnee:hasKnee,hasHigh:hasHigh};
  if(s1.length<6||ibSpan<100||s2.length<6||!hasKnee||!hasHigh)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=s1.length,sx=0,sy=0,sxx=0,sxy=0;
  s1.forEach(function(r){sx+=r.Ib;sy+=r.Ic;sxx+=r.Ib*r.Ib;sxy+=r.Ib*r.Ic;});
  var d=n*sxx-sx*sx;
  var slope=(n*sxy-sx*sy)/d;            /* mA per uA */
  var inter=(sy-slope*sx)/n;
  var beta=slope*1000;
  var err=Math.abs(beta-sm.beta)/sm.beta*100;
  /* plateau: flat stage-2 rows brought back to the knee along
     the stated 1 percent per volt rise, then averaged */
  var flat=s2.filter(function(r){return r.Vce>=VK;});
  var plateau=flat.length?flat.reduce(function(a,r){
    return a+r.Ic/(1+0.01*(r.Vce-VK));},0)/flat.length:0;
  var plateauTrue=sm.beta*sm.Ib2/1000;
  var xrows=[];
  pts.forEach(function(p){
    xrows.push(["نقطة تيار قاعدة "+p.x+" µA: تيار المجمع من قراءتك",
      "Base current "+p.x+" uA point: the collector current from your reading",
      "Ic = "+p.y.toFixed(1)+" mA at Ib = "+p.x+" µA"]);});
  xrows.push(["ميل خط Ic ضد Ib، وهو كسب التيار بيتا بوحدات mA/µA",
    "The slope of the Ic against Ib line, the current gain beta in mA per uA",
    "slope = "+slope.toFixed(4)+" mA/µA"]);
  xrows.push(["التعويض: كسب التيار من الميل",
    "Substituting: the current gain from the slope",
    "β = slope×1000 = "+beta.toFixed(0)+" (true "+sm.beta+", error "+err.toFixed(2)+"%)"]);
  xrows.push(["هضبة خاصية الخرج عند الركبة من صفوف المرحلة الثانية، بعد إرجاعها بمعدل الصعود المعلن 1 بالمئة لكل فولت",
    "The output characteristic plateau at the knee from your stage-two rows, brought back along the stated 1 percent per volt rise",
    "Ic(plateau) = "+plateau.toFixed(1)+" mA at Vce = 1.0 V (β·Ib = "+plateauTrue.toFixed(1)+" mA)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},beta:beta,err:err,xrows:xrows,
    result:{sym:"β",value:Math.round(beta),unit:"",
      accepted:sm.beta,errPct:err},
    explainAr:"درّجت تيار القاعدة بيدك على "+T(sm.nameAr,sm.nameEn)+" وقرأت تيار المجمع عند كل درجة، فخرج خط Ic ضد Ib ميله يعطي كسب التيار β = "+beta.toFixed(0)+" ضد المقبول "+sm.beta+"، ثم مسحت جهد المجمع عند تيار قاعدة ثابت فرأيت خاصية الخرج تصعد إلى ركبتها عند 1.0 V ثم تستوي في هضبة "+plateau.toFixed(1)+" mA. الدرس: تيار قاعدة صغير يتحكم في تيار مجمع أكبر منه ببيتا مرة، وفوق الركبة يكاد تيار المجمع لا يهتم بجهد المجمع، وهذا هو التضخيم والمفتاح معًا.",
    explainEn:"You stepped the base current by hand on "+sm.nameEn+" and read the collector current at every step, so the Ic against Ib line came out with a slope giving the current gain beta = "+beta.toFixed(0)+" against the accepted "+sm.beta+", then you swept the collector voltage at a fixed base current and saw the output characteristic rise to its knee at 1.0 V and level into a plateau of "+plateau.toFixed(1)+" mA. The lesson: a small base current controls a collector current beta times larger, and above the knee the collector current barely cares about the collector voltage, which is amplification and switching together."};
}
function state(b,sm){
  var stage=b.stage||1,Ib=b.Ib==null?60:b.Ib,Vce=b.Vce==null?2:b.Vce;
  var baseOn=b.baseOn!==false;
  var Ic=dispIc(sm,stage,Ib,Vce,baseOn);
  return{stage:stage,Ib:stage===1?Ib:sm.Ib2,Vce:stage===1?VCC:Vce,
    baseOn:baseOn,Ic:Ic};
}
var KNOB={cx:118,cy:330,r:42};
function knobFrac(st){return st.stage===1?st.Ib/200:st.Vce/12;}
function scene(b,sm,st){
  var s=EK.room("e38");
  s+=EK.counter({p:"e38",x:40,y:22,w:204,h:96,
    value:st.stage===1?st.Ib+" µA":st.Vce.toFixed(1)+" V",
    label:st.stage===1?T("تيار القاعدة Ib","BASE CURRENT Ib")
      :T("جهد المجمع Vce","COLLECTOR VOLTAGE Vce"),
    sub:st.stage===1?T("مصدر المجمع ثابت 10 V","Collector supply fixed 10 V")
      :T("تيار القاعدة ثابت ","Base current fixed ")+sm.Ib2+" µA"});
  s+=EK.meterAnalog({p:"e38",x:286,y:18,w:186,h:150,value:st.Ic,max:50,
    label:T("أميتر المجمع","COLLECTOR AMMETER"),
    sub:"0-50 mA · least count 0.2 mA"});
  s+=EK.meterAnalog({p:"e38",x:502,y:18,w:186,h:150,value:st.Vce,max:15,
    label:T("فولتميتر المجمع-الباعث","Vce VOLTMETER"),
    sub:"0-15 V · least count 0.5 V",
    fmt:function(v){return v.toFixed(0);}});
  /* component board, transistor, base plug */
  s+=EK.board({p:"e38",x:216,y:196,w:452,h:128});
  s+=EK.transistor({p:"e38",x:442,y:238,
    label:T(sm.nameAr,sm.nameEn)});
  s+=EK.cable({x1:150,y1:300,x2:416,y2:316,sag:26,col:"#a34a38"});
  s+=EK.cable({x1:468,y1:316,x2:595,y2:196,sag:22});
  /* base plug: seated or lifted */
  if(st.baseOn){
    s+='<g><rect x="404" y="300" width="24" height="30" rx="5" fill="#c0392b" stroke="#0b0e11"/>'
    +'<rect x="408" y="304" width="16" height="6" rx="3" fill="#ffffff" opacity="0.35"/></g>';
  }else{
    s+='<g><rect x="404" y="262" width="24" height="30" rx="5" fill="#c0392b" stroke="#0b0e11" transform="rotate(-24 416 277)"/>'
    +'<circle cx="416" cy="316" r="7" fill="#14191e" stroke="#9fb0bd"/></g>';
  }
  s+=EK.plate({p:"e38",x:330,y:340,w:172,
    text:st.baseOn?T("فيشة القاعدة متصلة","BASE PLUG SEATED")
      :T("فيشة القاعدة مرفوعة","BASE PLUG LIFTED")});
  /* stage pads */
  s+=EK.capturePad({p:"e38",x:520,y:336,w:148,h:44,
    label:T("المرحلة ١: كسب التيار","Stage 1: gain"),on:st.stage===1});
  s+=EK.capturePad({p:"e38",x:520,y:388,w:148,h:44,
    label:T("المرحلة ٢: الخرج","Stage 2: output"),on:st.stage===2});
  /* control knob by hand */
  s+=EK.psu({p:"e38",x:36,y:196,w:164,h:92,on:st.baseOn,
    label:st.stage===1?T("مصدر تيار القاعدة","BASE SOURCE")
      :T("مصدر جهد المجمع","COLLECTOR SUPPLY")});
  s+=EK.knob({p:"e38",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*knobFrac(st),
    label:T("اسحب البكرة بيدك","DRAG THE KNOB BY HAND"),labelW:190});
  s+=EK.pads({p:"e38",minus:{x:236,y:388,w:52,h:44},
    plus:{x:356,y:388,w:52,h:44}});
  s+=EK.plate({p:"e38",x:236,y:440,w:172,
    text:st.stage===1?T("خطوة 20 µA","STEP 20 µA"):T("خطوة جهد المجمع","Vce STEP")});
  return s;
}
function stepSetting(b,dir,api){
  if((b.stage||1)===1){
    var i=IBSTEPS.indexOf(b.Ib==null?60:b.Ib);
    i=Math.max(0,Math.min(IBSTEPS.length-1,i+dir));
    b.Ib=IBSTEPS[i];
  }else{
    var j=VCESTEPS.indexOf(b.Vce==null?2:b.Vce);
    j=Math.max(0,Math.min(VCESTEPS.length-1,j+dir));
    b.Vce=VCESTEPS[j];
  }
  api.paintAll();
}
var spec={
 n:38,samples:SAMPLES,
 initBench:function(b){b.stage=1;b.Ib=60;b.Vce=2;b.baseOn=true;},
 onSwitch:function(b){b.stage=1;b.Ib=60;b.Vce=2;b.baseOn=true;},
 sceneAria:function(){return T("مساحة عمل الترانزستور: اسحب البكرة بيدك لتدريج تيار القاعدة في المرحلة الأولى ثم جهد المجمع في الثانية، واقرأ أميتر المجمع والفولتميتر، والمس فيشة القاعدة لرفعها أو توصيلها، وبدّل الترانزستورات من قائمة العينات في الدوك",
   "The transistor workspace: drag the knob by hand to step the base current in stage one and then the collector voltage in stage two, read the collector ammeter and the voltmeter, tap the base plug to lift or seat it, and switch transistors from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","المرحلة","تيار القاعدة Ib (µA)","جهد المجمع Vce (V)","تيار المجمع Ic (mA)","الحالة",""],
 colsEn:["Run","Stage","Base current Ib (uA)","Collector voltage Vce (V)","Collector current Ic (mA)","Status",""],
 tableIntro:function(sm){return T("، وخط Ic ضد Ib من المرحلة الأولى ميله كسب التيار بيتا، وخاصية الخرج من الثانية بركبتها وهضبتها. المطلوب ست درجات قاعدة على الأقل بمدى 100 µA وستة جهود مجمع بينها 1.0 V وجهد 8 V فأكثر.",
   ", the Ic against Ib line from stage one whose slope is the current gain beta, and the output characteristic from stage two with its knee and plateau. At least six base settings spanning 100 uA and six collector voltages including 1.0 V and one of 8 V or more are required.");},
 graphIntro:function(){return T(" : تيار المجمع ضد تيار القاعدة وميله بيتا"," : collector current against base current, its slope beta");},
 graph:{prefix:"e38G",xAr:"تيار القاعدة Ib (µA)",xEn:"Base current Ib (uA)",
   yAr:"تيار المجمع Ic (mA)",yEn:"Collector current Ic (mA)",
   xMin:0,xMax:210,yMin:0,yMax:50,
   xFmt:function(v){return v.toFixed(0);},
   yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){
   return[i+1,r.stage,r.Ib,r.Vce.toFixed(1),r.Ic.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return T("إعداد مكرر محسوب من قبل","repeated setting, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست درجات قاعدة على الأقل بمدى 100 µA في المرحلة الأولى وستة جهود مجمع في الثانية بينها 1.0 V بالضبط وجهد 8 V فأكثر: درجاتك الآن "+g.s1+" من 6 بمدى "+g.ibSpan+" µA، وجهود المجمع "+g.s2+" من 6"+(g.hasKnee?"، وركبة 1.0 V مسجلة":"، وركبة 1.0 V غير مسجلة بعد")+(g.hasHigh?"، والجهد العالي مسجل.":"، والجهد العالي غير مسجل بعد."),
     "The extraction opens after at least six base settings spanning 100 uA in stage one and six collector voltages in stage two including exactly 1.0 V and one of 8 V or more: your base settings now are "+g.s1+" of 6 spanning "+g.ibSpan+" uA, and collector voltages "+g.s2+" of 6"+(g.hasKnee?", with the 1.0 V knee recorded":", with the 1.0 V knee not yet recorded")+(g.hasHigh?", and the high voltage recorded.":", and the high voltage not yet recorded."));},
 gatesList:function(ex){var g=ex.gates;return[
   [T("درجات القاعدة ","Base settings ")+g.s1+"/6 · "+g.ibSpan+" µA",g.s1>=6&&g.ibSpan>=100],
   [T("جهود المجمع ","Collector voltages ")+g.s2+"/6",g.s2>=6],
   [T("ركبة 1.0 V وجهد عالٍ","1.0 V knee and a high voltage"),g.hasKnee&&g.hasHigh],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قاعدة ","base ")+ex.gates.s1+"/6 · "
   +T("مجمع ","collector ")+ex.gates.s2+"/6";},
 recLabel:function(b,sm,st){
   return st.stage===1
     ?T("تسجيل Ic عند Ib = "+st.Ib+" µA","Record Ic at Ib = "+st.Ib+" uA")
     :T("تسجيل Ic عند Vce = "+st.Vce.toFixed(1)+" V","Record Ic at Vce = "+st.Vce.toFixed(1)+" V");},
 readout:function(b,sm,st){
   return "Ib = "+st.Ib+" uA · stage "+st.stage;},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · درجات قاعدة "," rows · base settings ")+ex.gates.s1+"/6"
     +T(" · جهود مجمع "," · collector voltages ")+ex.gates.s2+"/6.";
   var step,next;
   if(!st.baseOn){
     step=T("الخطوة: ","Step: ")+id+T(": فيشة القاعدة مرفوعة فالقاعدة مفتوحة وتيار المجمع تسريب فقط، والتسجيل مرفوض الآن.",
       ": the base plug is lifted, so the base is open and the collector current is only leakage, and recording is refused now.");
     next=T("المس الفيشة لتوصيلها في مقبسها ثم واصل القياس.","Tap the plug to seat it in its socket, then continue measuring.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": المرحلتان كاملتان وكسب التيار جاهز."," : both stages are complete and the current gain is ready.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو سجّل إعدادات أخرى لتقوية الخط.",
       "Open the graph and extraction panel and press the finish button, or record more settings to strengthen the line.");
   }else if(st.stage===1){
     step=T("الخطوة: ","Step: ")+id+T(": المرحلة الأولى، تيار القاعدة "+st.Ib+" µA عند مصدر مجمع 10 V. اقرأ تيار المجمع من الأميتر بنفسك.",
       ": stage one, base current "+st.Ib+" uA at the 10 V collector supply. Read the collector current from the ammeter yourself.");
     next=T("سجّل النقطة ثم درّج تيار القاعدة بالبكرة حتى ست درجات متباعدة على الأقل، وبعدها انتقل إلى مرحلة الخرج.",
       "Record the point, then step the base current with the knob to at least six well-spread settings, and afterwards move to the output stage.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": المرحلة الثانية، تيار القاعدة ثابت "+sm.Ib2+" µA. اقرأ جهد المجمع وتياره من العدادين بنفسك.",
       ": stage two, base current fixed at "+sm.Ib2+" uA. Read the collector voltage and current from the two meters yourself.");
     next=T("سجّل النقطة ثم امسح جهد المجمع بالبكرة مارًا بالركبة 1.0 V بالضبط حتى 8 V فأكثر.",
       "Record the point, then sweep the collector voltage with the knob through exactly the 1.0 V knee up to 8 V or more.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("اسحب البكرة بيدك لتدريج تيار القاعدة وسجّل تيار المجمع عند كل درجة، ثم انتقل إلى مرحلة الخرج وامسح جهد المجمع مارًا بالركبة.",
   "Drag the knob by hand to step the base current and record the collector current at every step, then move to the output stage and sweep the collector voltage through the knee.");},
 keypad:function(b,sm,st){
   if(!st.baseOn)return null;
   var ic={title:T("تيار المجمع من الأميتر","Collector current from the ammeter"),
     unit:"mA",min:0,max:50,
     hint:T("اقرأ إبرة أميتر المجمع واكتبها كما تراها.",
       "Read the collector ammeter needle and type it as you see it.")};
   if(st.stage===1)return[ic];
   return[{title:T("جهد المجمع-الباعث من الفولتميتر","Collector-emitter voltage from the voltmeter"),
     unit:"V",min:0,max:15,
     hint:T("اقرأ إبرة فولتميتر Vce واكتبها كما تراها.",
       "Read the Vce voltmeter needle and type it as you see it.")},ic];},
 record:function(b,sm,st,api,vals){
   if(!st.baseOn)return{refuse:T("التسجيل مرفوض الآن: فيشة القاعدة مرفوعة فالقاعدة مفتوحة ولا خاصية تُقاس، وتيار المجمع تسريب فقط. وصّل الفيشة في مقبسها أولًا ثم سجّل.",
     "Recording refused now: the base plug is lifted, so the base is open and there is no characteristic to measure, only leakage collector current. Seat the plug in its socket first, then record.")};
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.stage===st.stage
       &&(st.stage===1?r.Ib===st.Ib:Math.abs(r.Vce-st.Vce)<1e-9);}))
     cause="repeat";
   return{row:{stage:st.stage,Ib:st.Ib,
     Vce:st.stage===1?st.Vce:vals[0],
     Ic:st.stage===1?vals[0]:vals[1],
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت نقطة المرحلة "+row.stage+" عند Ib = "+row.Ib+" µA وVce = "+row.Vce.toFixed(1)+" V: تيار المجمع "+row.Ic.toFixed(1)+" mA، وهي محسوبة في الاستخراج. درجات قاعدة "+ex.gates.s1+" من 6 وجهود مجمع "+ex.gates.s2+" من 6.",
     "You recorded a stage "+row.stage+" point at Ib = "+row.Ib+" uA and Vce = "+row.Vce.toFixed(1)+" V: collector current "+row.Ic.toFixed(1)+" mA, counted in the extraction. Base settings "+ex.gates.s1+" of 6 and collector voltages "+ex.gates.s2+" of 6.");
 },
 excludedText:function(){
   return T("سجّلت النقطة لكنها مستبعدة من الاستخراج: هذا الإعداد محسوب في جدولك من قبل في المرحلة نفسها وتكراره لا يضيف نقطة جديدة. المطلوب: إعداد آخر متباعد.",
     "You recorded the point but it is excluded from the extraction: this setting is already counted in your table in the same stage and repeating it adds no new point. Required: another well-spread setting.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("المرحلة","Stage"),
     options:[
       {label:T("المرحلة ١: كسب التيار β","Stage 1: current gain beta"),
        sub:st.stage===1?T("الآن","Now"):T("درّج تيار القاعدة","Step the base current"),on:st.stage===1},
       {label:T("المرحلة ٢: خاصية الخرج","Stage 2: output characteristic"),
        sub:st.stage===2?T("الآن","Now"):T("امسح جهد المجمع","Sweep the collector voltage"),on:st.stage===2}],
     pick:function(i){b.stage=i+1;api.paintAll();api.snd("tap");
       api.hint(b.stage===1?T("أنت في مرحلة كسب التيار: درّج تيار القاعدة بالبكرة وسجّل تيار المجمع.",
           "You are in the current gain stage: step the base current with the knob and record the collector current.")
         :T("أنت في مرحلة خاصية الخرج: تيار القاعدة ثابت "+sm.Ib2+" µA، فامسح جهد المجمع بالبكرة مارًا بالركبة 1.0 V.",
           "You are in the output characteristic stage: the base current is fixed at "+sm.Ib2+" uA, so sweep the collector voltage with the knob through the 1.0 V knee."));}},
    {title:st.stage===1?T("تيار القاعدة Ib","Base current Ib")
        :T("جهد المجمع Vce","Collector voltage Vce"),
     options:(st.stage===1?IBSTEPS:VCESTEPS).map(function(v){
       var cur=st.stage===1?st.Ib:st.Vce;
       var has=sm.rows.some(function(r){return r.counted&&r.stage===st.stage
         &&(st.stage===1?r.Ib===v:Math.abs(r.Vce-v)<1e-9);});
       return{label:st.stage===1?v+" µA":v.toFixed(1)+" V",
         sub:Math.abs(v-cur)<1e-9?T("الإعداد الآن","Setting now")
           :(has?T("له صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
         on:Math.abs(v-cur)<1e-9};}),
     pick:function(i){
       if(st.stage===1)b.Ib=IBSTEPS[i];else b.Vce=VCESTEPS[i];
       api.paintAll();api.snd("tap");
       api.hint(T("ضبطت الإعداد. اقرأ أميتر المجمع وسجّل النقطة.",
         "You set the setting. Read the collector ammeter and record the point."));}},
    {title:T("فيشة القاعدة","Base plug"),
     options:[
       {label:T("متصلة في مقبسها","Seated in its socket"),sub:st.baseOn?T("الآن","Now"):T("القاعدة تعمل","The base works"),on:st.baseOn},
       {label:T("مرفوعة، القاعدة مفتوحة","Lifted, base open"),sub:!st.baseOn?T("الآن","Now"):T("تيار تسريب فقط","Leakage current only"),on:!st.baseOn}],
     pick:function(i){b.baseOn=i===0;api.paintAll();api.snd("tap");
       api.hint(b.baseOn?T("وصّلت فيشة القاعدة فعاد الترانزستور إلى العمل.","You seated the base plug and the transistor works again.")
         :T("رفعت فيشة القاعدة: لاحظ انهيار تيار المجمع إلى التسريب، والتسجيل مرفوض والقاعدة مفتوحة.","You lifted the base plug: note the collector current collapsing to leakage, and recording is refused with the base open."));}},
    {title:T("الترانزستور قيد القياس","Transistor in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("تيار قاعدة المرحلة الثانية ثابت ","Stage-two base current fixed ")+sm.Ib2+" µA",
       T("درجات قاعدة ","Base settings ")+ex.gates.s1+"/6"]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;
 },
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   var frac=(ang+135)/270;
   if(st.stage===1){
     var i=Math.round(frac*(IBSTEPS.length-1));
     if(IBSTEPS[i]!==b.Ib){b.Ib=IBSTEPS[i];api.paintAll();}
   }else{
     var j=Math.round(frac*(VCESTEPS.length-1));
     if(VCESTEPS[j]!==b.Vce){b.Vce=VCESTEPS[j];api.paintAll();}
   }
 },
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-416,p.y-310)<=34){
     b.baseOn=!st.baseOn;api.paintAll();api.snd("tap");
     api.hint(b.baseOn?T("وصّلت فيشة القاعدة بلمسها فعاد الترانزستور إلى العمل.","You seated the base plug by tapping it and the transistor works again.")
       :T("رفعت فيشة القاعدة بلمسها: تيار المجمع انهار إلى التسريب.","You lifted the base plug by tapping it: the collector current collapsed to leakage."));
     return;}
   if(p.x>=520&&p.x<=668&&p.y>=336&&p.y<=380){
     b.stage=1;api.paintAll();api.snd("tap");return;}
   if(p.x>=520&&p.x<=668&&p.y>=388&&p.y<=432){
     b.stage=2;api.paintAll();api.snd("tap");return;}
   if(p.x>=236&&p.x<=288&&p.y>=388&&p.y<=432){stepSetting(b,-1,api);return;}
   if(p.x>=356&&p.x<=408&&p.y>=388&&p.y<=432){stepSetting(b,1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){stepSetting(b,1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){stepSetting(b,-1,api);return true;}
   return false;
 },
 sortRows:function(rows){rows.sort(function(a,b){
   return a.stage-b.stage||(a.stage===1?a.Ib-b.Ib:a.Vce-b.Vce);});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.stage,r.Ib,r.Vce,r.Ic];});},
 reportCols:{stage:["المرحلة","Stage"],
   Ib:["تيار القاعدة Ib (µA)","Base current Ib (uA)"],
   Vce:["جهد المجمع Vce (V)","Collector voltage Vce (V)"],
   Ic:["تيار المجمع Ic (mA)","Collector current Ic (mA)"]},
 meta:function(sm,ex){return{transistor:sm.key,s1:ex.gates.s1,
   s2:ex.gates.s2,betaExt:Math.round(ex.beta)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
