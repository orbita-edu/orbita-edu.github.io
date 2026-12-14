/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 30 (the integrated
   digital lab, Electronics specialty conversion to the optics
   standard). One hidden logic gate in a sealed box on the stated
   5 V supply. Aim audit (2026-12-12): the shipped bench asked
   only for the four truth-table rows and the gate's name, four
   readings in all, so the procedure is redesigned under the
   batch authorisation into a real electronics measurement in
   three parts: probe the four input combinations with the two
   toggle switches and build the truth table from the lamp and
   voltmeter; name the hidden gate from your own table; then tie
   the measurement to analogue reality by sweeping input A's
   voltage from 0 to 5 V in 0.5 V steps with input B held at a
   value you choose, recording the output voltage at every step,
   and extracting the logic threshold voltage Vth from the
   transition tangent of the transfer curve, whose slope is the
   transition gain. Constants honest: supply 5 V stated, logic
   threshold of the recorded rows at half supply 2.5 V stated,
   voltmeter 0 to 15 V, transfer model a logistic centred at
   Vth = 2.5 V with steepness 3.5 per volt (a real CMOS gate
   switches in a narrow band around half supply), displayed
   output voltage at 0.1 V granularity with seeded scatter of
   plus or minus 0.06 V (200-seed audit over all five gates,
   worst Vth error reported with the build). Three sealed boxes
   in the dock popover only, their gates drawn distinct per
   session from AND, OR, NAND, NOR and XOR. Recording a sweep
   point with B fixing the output is excluded by name, because
   that sweep carries no transition; a repeated combination or
   sweep voltage is excluded by name; recording with the bench
   power off is refused by name.
   Registration: LAB_BENCH_BUILDERS[30] and window.ORB_LAB_30 via
   ORB_ELEC_ENGINE. Apparatus drawn with ORB_ELEC_KIT; the toggle
   switches, power breaker, sweep knob and stage pads in the
   scene are the same hand controls as the glass side menu. No
   in-scene panels or permanent text.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var VS=5,VTH=2.5,KSTEEP=3.5;
var GATES=["AND","OR","NAND","NOR","XOR"];
var COMBOS=[[0,0],[0,1],[1,0],[1,1]];
var VSTEPS=[0,0.5,1,1.5,2,2.5,3,3.5,4,4.5,5];
function gateOut(g,a,b){
  a=a?1:0;b=b?1:0;
  if(g==="AND")return a&b;
  if(g==="OR")return a|b;
  if(g==="NAND")return 1-(a&b);
  if(g==="NOR")return 1-(a|b);
  return a^b;
}
/* does input B at this value let A control the output? */
function bEnables(g,B){
  return gateOut(g,0,B)!==gateOut(g,1,B);
}
function sweepSign(g,B){return gateOut(g,1,B)?1:-1;}
function trueVout(sm,Vin,B){
  var s=sweepSign(sm.gate,B);
  return VS/(1+Math.exp(-s*KSTEEP*(Vin-VTH)));
}
function dispVout(sm,Vin,B){
  var sc=(typeof orbScatter==="function")
    ?orbScatter("30|"+sm.key+"|"+Vin.toFixed(1)+"|"+B,0.06):0;
  return Math.max(0,Math.min(VS,
    Math.round((trueVout(sm,Vin,B)+sc)*10)/10));
}
var SAMPLES=[
 {key:"a",nameAr:"صندوق البوابة أ",nameEn:"Gate box A"},
 {key:"b",nameAr:"صندوق البوابة ب",nameEn:"Gate box B"},
 {key:"c",nameAr:"صندوق البوابة ج",nameEn:"Gate box C"}
];
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var truth=counted.filter(function(r){return r.kind==="truth";});
  var sweep=counted.filter(function(r){return r.kind==="sweep";});
  var match=truth.filter(function(r){
    return r.out===gateOut(sm.gate,r.A,r.B);}).length;
  var low=sweep.some(function(r){return r.Vin<=1;});
  var high=sweep.some(function(r){return r.Vin>=4;});
  var pts=sweep.map(function(r){return{x:r.Vin,y:r.Vout};})
    .sort(function(a,b){return a.x-b.x;});
  var ident=sm.ident||null;
  var gates={truth:truth.length,match:match,sweep:sweep.length,
    low:low,high:high,ident:ident,identOk:ident===sm.gate};
  if(truth.length<4||!ident||sweep.length<9||!low||!high)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  /* transition tangent: least squares over the points inside
     the switching band, Vth where the tangent crosses 2.5 V */
  var band=pts.filter(function(p){return p.y>0.25&&p.y<4.75;});
  if(band.length<2)band=pts.slice();
  var n=band.length,sx=0,sy=0,sxx=0,sxy=0;
  band.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var d=n*sxx-sx*sx;
  var slope=(n*sxy-sx*sy)/d,inter=(sy-slope*sx)/n;
  var vth=(VS/2-inter)/slope;
  var errV=Math.abs(vth-VTH)/VTH*100;
  /* The score must carry the whole aim: a wrong gate name or a
     truth row that differs from the hidden gate cannot hide
     behind a good threshold extraction. */
  var err=errV;
  if(ident!==sm.gate)err=Math.max(err,30);
  if(match<4)err=Math.max(err,16+(4-match)*4);
  var xrows=[];
  COMBOS.forEach(function(c){
    var r=truth.filter(function(t){return t.A===c[0]&&t.B===c[1];})[0];
    xrows.push(["صف جدول الحقيقة A = "+c[0]+" وB = "+c[1]+" من جسّك",
      "Truth table row A = "+c[0]+", B = "+c[1]+" from your probing",
      "Y = "+(r?r.out:"?")+" ("+(r&&r.out===gateOut(sm.gate,c[0],c[1])
        ?"matches":"differs")+")"]);});
  xrows.push(["تسميتك للبوابة المخبأة من جدولك",
    "Your naming of the hidden gate from your table",
    ident+" (true "+sm.gate+(ident===sm.gate?", correct":", not correct")+")"]);
  band.forEach(function(p){
    xrows.push(["نقطة نطاق الانتقال عند Vin = "+p.x.toFixed(1)+" V",
      "Transition band point at Vin = "+p.x.toFixed(1)+" V",
      "Vout = "+p.y.toFixed(1)+" V"]);});
  xrows.push(["ميل مماس الانتقال في منحنى النقل، وهو كسب الانتقال",
    "The slope of the transition tangent in the transfer curve, the transition gain",
    "slope = "+slope.toFixed(2)+" V/V"]);
  xrows.push(["التعويض: جهد العتبة المنطقية حيث يقطع المماس نصف جهد المصدر",
    "Substituting: the logic threshold voltage where the tangent crosses half the supply",
    "Vth = "+vth.toFixed(2)+" V (true "+VTH.toFixed(1)+" V, error "+errV.toFixed(2)+"%)"]);
  xrows.push(["أساس الدرجة: انحراف العتبة وتسمية البوابة وصفوف الحقيقة معًا",
    "Score basis: threshold deviation, gate naming and truth rows together",
    "deviation for marks = "+err.toFixed(2)+"% (truth rows matching "+match+"/4, naming "+(ident===sm.gate?"correct":"not correct")+")"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},vth:vth,err:err,xrows:xrows,
    result:{sym:"Vth",value:+vth.toFixed(2),unit:"V",
      accepted:VTH,errPct:err},
    explainAr:"جسست التركيبات الأربع بمفتاحي "+T(sm.nameAr,sm.nameEn)+" فبنيت جدول الحقيقة بيدك وسمّيت البوابة "+ident+" وهي في الحقيقة "+sm.gate+"، ثم مسحت جهد الدخل أ من صفر إلى 5 V وسجلت جهد الخرج عند كل خطوة، فخرج منحنى النقل ومماس انتقاله ميله "+slope.toFixed(2)+" V/V وقطع نصف المصدر عند Vth = "+vth.toFixed(2)+" V ضد المقبولة 2.5 V. الدرس: البوابة الرقمية دائرة تناظرية في قلبها، تنقلب في نطاق ضيق حول نصف جهد المصدر، وجدول الحقيقة وحده لا يرى هذا النطاق.",
    explainEn:"You probed the four combinations with the two switches of "+sm.nameEn+", built the truth table by hand and named the gate "+ident+" where it is truly "+sm.gate+", then swept input A's voltage from zero to 5 V recording the output voltage at every step, so the transfer curve came out with a transition tangent of slope "+slope.toFixed(2)+" V/V crossing half the supply at Vth = "+vth.toFixed(2)+" V against the accepted 2.5 V. The lesson: a digital gate is an analogue circuit at heart, flipping in a narrow band around half the supply, and the truth table alone never sees that band."};
}
function state(b,sm){
  var stage=b.stage||1;
  var A=b.A||0,B=b.B||0,Vin=b.Vin==null?0:b.Vin;
  var power=b.power!==false;
  var out=power?gateOut(sm.gate,A,B):0;
  var vout=power?(stage===1?out*VS:dispVout(sm,Vin,B)):0;
  return{stage:stage,A:A,B:B,Vin:Vin,power:power,out:out,vout:vout};
}
var KNOB={cx:118,cy:330,r:42};
function scene(b,sm,st){
  var s=EK.room("e30");
  s+=EK.counter({p:"e30",x:40,y:22,w:204,h:96,
    value:st.vout.toFixed(1)+" V",
    label:T("جهد الخرج Y","OUTPUT VOLTAGE Y"),
    sub:T("المصدر 5 V · العتبة عند 2.5 V","Supply 5 V · threshold at 2.5 V")});
  s+=EK.lamp({p:"e30",x:596,y:70,r:26,on:st.power&&st.vout>=2.5,
    label:T("لمبة الخرج","OUTPUT LAMP")});
  s+=EK.meterAnalog({p:"e30",x:330,y:18,w:180,h:146,value:st.vout,max:15,
    label:T("فولتميتر الخرج","OUTPUT VOLTMETER"),
    sub:"0-15 V · least count 0.1 V",
    fmt:function(v){return v.toFixed(0);}});
  /* sealed gate box on the board */
  s+=EK.board({p:"e30",x:250,y:196,w:420,h:140});
  s+=EK.chip({p:"e30",x:390,y:224,w:150,h:84,
    label:"? ? ?",sub:T(sm.nameAr,sm.nameEn)});
  s+=EK.toggle({p:"e30",x:300,y:252,on:!!st.A,label:"A"});
  s+=EK.toggle({p:"e30",x:300,y:330,on:!!st.B,label:"B"});
  s+=EK.cable({x1:330,y1:252,x2:390,y2:248,sag:8,col:"#a34a38"});
  s+=EK.cable({x1:330,y1:330,x2:390,y2:286,sag:8,col:"#2d6a8a"});
  s+=EK.cable({x1:540,y1:266,x2:596,y2:110,sag:30});
  /* power breaker */
  s+=EK.capturePad({p:"e30",x:552,y:336,w:140,h:44,
    label:st.power?T("قدرة المنصة: تعمل","Bench power: on")
      :T("قدرة المنصة: مقطوعة","Bench power: off"),on:!st.power});
  /* stage pads */
  s+=EK.capturePad({p:"e30",x:552,y:238,w:140,h:40,
    label:T("١: جدول الحقيقة","1: Truth table"),on:st.stage===1});
  s+=EK.capturePad({p:"e30",x:552,y:286,w:140,h:40,
    label:T("٢: منحنى النقل","2: Transfer curve"),on:st.stage===2});
  /* sweep knob */
  s+=EK.psu({p:"e30",x:36,y:196,w:164,h:92,on:st.power,
    label:T("مصدر 5 V","5 V SUPPLY")});
  s+=EK.knob({p:"e30",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*st.Vin/5,
    label:st.stage===2?T("جهد الدخل أ: اسحب البكرة","INPUT A VOLTAGE: DRAG")
      :T("بكرة مسح الدخل أ","INPUT A SWEEP KNOB"),labelW:210});
  s+=EK.pads({p:"e30",minus:{x:280,y:404,w:52,h:44},
    plus:{x:400,y:404,w:52,h:44}});
  s+=EK.plate({p:"e30",x:280,y:456,w:172,
    text:T("خطوة مسح 0.5 V","SWEEP STEP 0.5 V")});
  s+=EK.plate({p:"e30",x:40,y:404,w:210,
    text:"Vin(A) = "+st.Vin.toFixed(1)+" V · B = "+st.B});
  return s;
}
function stepVin(b,dir,api){
  var i=VSTEPS.indexOf(b.Vin==null?0:b.Vin);
  i=Math.max(0,Math.min(VSTEPS.length-1,i+dir));
  b.Vin=VSTEPS[i];api.paintAll();
}
var spec={
 n:30,samples:SAMPLES,
 init:function(b,sm){
   /* three distinct hidden gates per session, seeded so the
      student's boxes are self-consistent */
   var pool=GATES.slice();
   var seed=(typeof orbScatter==="function")
     ?Math.abs(orbScatter("30gate|"+sm.key,1000)):0;
   var ix=Math.floor(seed)%pool.length;
   sm.gate=pool[ix];
   sm.ident=null;
 },
 initBench:function(b){
   /* enforce distinct gates across the three boxes */
   if(b.samples){
     var seen={};
     b.samples.forEach(function(sm){
       if(seen[sm.gate]){
         for(var i=0;i<GATES.length;i++)
           if(!seen[GATES[i]]){sm.gate=GATES[i];break;}
       }
       seen[sm.gate]=1;
     });
   }
   b.stage=1;b.A=0;b.B=0;b.Vin=0;b.power=true;
 },
 onSwitch:function(b){b.stage=1;b.A=0;b.B=0;b.Vin=0;b.power=true;},
 sceneAria:function(){return T("مساحة عمل المختبر الرقمي: اقلب مفتاحي الدخل أ وب بلمسهما وابنِ جدول الحقيقة من اللمبة والفولتميتر، وسمِّ البوابة من القائمة الجانبية، ثم اسحب بكرة المسح لرفع جهد الدخل أ خطوة خطوة وسجّل جهد الخرج، وبدّل الصناديق من قائمة العينات في الدوك",
   "The digital lab workspace: flip input switches A and B by tapping them and build the truth table from the lamp and voltmeter, name the gate from the side menu, then drag the sweep knob to raise input A's voltage step by step and record the output voltage, and switch boxes from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","النوع","A","B","Vin(A) (V)","الخرج Y","Vout (V)","الحالة",""],
 colsEn:["Run","Kind","A","B","Vin(A) (V)","Output Y","Vout (V)","Status",""],
 tableIntro:function(sm){return T("، وجدول الحقيقة من جسّك للتركيبات الأربع، ومنحنى النقل من مسحك لجهد الدخل أ ومماس انتقاله يعطي جهد العتبة. المطلوب أربع تركيبات وتسمية البوابة وتسع نقاط مسح على الأقل بينها جهد واطٍ وعالٍ.",
   ", the truth table from your probing of the four combinations, and the transfer curve from your sweep of input A's voltage whose transition tangent gives the threshold voltage. The four combinations, the gate naming and at least nine sweep points including a low and a high voltage are required.");},
 graphIntro:function(){return T(" : منحنى النقل، جهد الخرج ضد جهد الدخل أ"," : the transfer curve, output voltage against input A voltage");},
 graph:{prefix:"e30G",xAr:"جهد الدخل Vin(A) (V)",xEn:"Input voltage Vin(A) (V)",
   yAr:"جهد الخرج Vout (V)",yEn:"Output voltage Vout (V)",
   xMin:0,xMax:5.5,yMin:0,yMax:5.5,
   xFmt:function(v){return v.toFixed(1);},
   yFmt:function(v){return v.toFixed(1);}},
 rowCells:function(r,i){
   if(r.kind==="truth")
     return[i+1,T("حقيقة","truth"),r.A,r.B,"-",r.out,(r.out*VS).toFixed(1)];
   return[i+1,T("مسح","sweep"),"-",r.B,r.Vin.toFixed(1),
     r.Vout>=2.5?1:0,r.Vout.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return T("تركيبة أو جهد مسح مكرر محسوب من قبل","repeated combination or sweep voltage, already counted");
   if(c==="bfixed")return T("الدخل B يثبّت الخرج فلا انتقال في هذا المسح","input B fixes the output, so this sweep has no transition");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد جسّ التركيبات الأربع وتسمية البوابة من القائمة الجانبية وتسع نقاط مسح على الأقل بينها جهد لا يتجاوز 1 V وجهد 4 V فأكثر: تركيباتك الآن "+g.truth+" من 4، والتسمية "+(g.ident?g.ident:T("غير مختارة بعد","not chosen yet"))+"، ونقاط المسح "+g.sweep+" من 9.",
     "The extraction opens after probing the four combinations, naming the gate from the side menu and at least nine sweep points including a voltage of at most 1 V and one of 4 V or more: your combinations now are "+g.truth+" of 4, the naming is "+(g.ident||"not chosen yet")+", and sweep points "+g.sweep+" of 9.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("تركيبات جدول الحقيقة ","Truth table combinations ")+g.truth+"/4",g.truth>=4],
   [T("تسمية البوابة","Naming the gate"),!!g.ident],
   [T("نقاط منحنى النقل ","Transfer curve points ")+g.sweep+"/9",g.sweep>=9&&g.low&&g.high],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("حقيقة ","truth ")+ex.gates.truth+"/4 · "
   +T("مسح ","sweep ")+ex.gates.sweep+"/9";},
 recLabel:function(b,sm,st){
   return st.stage===1
     ?T("تسجيل تركيبة A = "+st.A+" وB = "+st.B,"Record combination A = "+st.A+", B = "+st.B)
     :T("تسجيل Vout عند Vin = "+st.Vin.toFixed(1)+" V","Record Vout at Vin = "+st.Vin.toFixed(1)+" V");},
 readout:function(b,sm,st){
   return "A = "+st.A+" · B = "+st.B+" · Vin = "+st.Vin.toFixed(1)
     +" V";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · تركيبات "," rows · combinations ")+ex.gates.truth+"/4"
     +T(" · نقاط مسح "," · sweep points ")+ex.gates.sweep+"/9"
     +T(" · التسمية "," · naming ")+(ex.gates.ident||"-")+".";
   var step,next;
   if(!st.power){
     step=T("الخطوة: ","Step: ")+id+T(": قدرة المنصة مقطوعة فاللمبة مطفأة والخرج صفر، والتسجيل مرفوض الآن.",
       ": the bench power is off, so the lamp is dark and the output zero, and recording is refused now.");
     next=T("المس وسادة القدرة لتشغيل المنصة ثم واصل الجسّ.","Tap the power pad to switch the bench on, then continue probing.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": الجدول والتسمية ومنحنى النقل كاملة وجهد العتبة جاهز."," : the table, naming and transfer curve are complete and the threshold voltage is ready.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
   }else if(st.stage===1){
     step=T("الخطوة: ","Step: ")+id+T(": المرحلة الأولى، الدخلان A = "+st.A+" وB = "+st.B+". انظر إلى لمبة الخرج وعرضه واكتب الحالة بنفسك.",
       ": stage one, inputs A = "+st.A+" and B = "+st.B+". Look at the output lamp and display and type the state yourself.");
     next=ex.gates.truth>=4
       ?T("جدولك كامل: سمِّ البوابة من القائمة الجانبية ثم انتقل إلى مرحلة منحنى النقل.",
         "Your table is complete: name the gate from the side menu, then move to the transfer curve stage.")
       :T("سجّل التركيبة ثم اقلب المفتاحين بلمسهما إلى تركيبة لم تجسّها بعد حتى تكتمل الأربع.",
         "Record the combination, then flip the switches by tapping them to a combination you have not probed yet, until all four are done.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": المرحلة الثانية، جهد الدخل أ "+st.Vin.toFixed(1)+" V والدخل B ثابت "+st.B+". اقرأ جهد الخرج من العرض بنفسك.",
       ": stage two, input A voltage "+st.Vin.toFixed(1)+" V with input B held "+st.B+". Read the output voltage from the display yourself.");
     next=T("سجّل النقطة ثم اسحب بكرة المسح خطوة 0.5 V حتى تسع نقاط من جهد واطٍ إلى عالٍ، وإن بقي الخرج ثابتًا فاقلب B فهو يثبّت الخرج.",
       "Record the point, then drag the sweep knob in 0.5 V steps up to nine points from a low to a high voltage, and if the output stays fixed, flip B, for it is fixing the output.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("اقلب مفتاحي الدخل بلمسهما وسجّل التركيبات الأربع لبناء جدول الحقيقة، وسمِّ البوابة، ثم امسح جهد الدخل أ بالبكرة لاستخراج جهد العتبة.",
   "Flip the input switches by tapping them and record the four combinations to build the truth table, name the gate, then sweep input A's voltage with the knob to extract the threshold voltage.");},
 keypad:function(b,sm,st){
   if(!st.power)return null;
   if(st.stage===1)return[{title:T("حالة الخرج من اللمبة والعرض","Output state from the lamp and display"),
     unit:"0/1",min:0,max:1,
     hint:T("انظر إلى لمبة الخرج وعرض جهد الخرج واكتب الحالة: 0 أو 1.",
       "Look at the output lamp and the output voltage display and type the state: 0 or 1.")}];
   return[{title:T("جهد الخرج من الفولتميتر والعرض","Output voltage from the voltmeter and display"),
     unit:"V",min:0,max:5,
     hint:T("اقرأ جهد الخرج على العرض لأقرب 0.1 V واكتبه كما تراه.",
       "Read the output voltage on the display to the nearest 0.1 V and type it as you see it.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.power)return{refuse:T("التسجيل مرفوض الآن: قدرة المنصة مقطوعة فلا خرج يُجسّ ولا جهد يُقاس. شغّل القدرة أولًا ثم سجّل.",
     "Recording refused now: the bench power is off, so there is no output to probe and no voltage to measure. Switch the power on first, then record.")};
   var cause=null,row;
   if(st.stage===1){
     if(sm.rows.some(function(r){return r.counted&&r.kind==="truth"
         &&r.A===st.A&&r.B===st.B;}))cause="repeat";
     row={kind:"truth",A:st.A,B:st.B,out:Math.round(vals[0]),
       counted:!cause,cause:cause};
   }else{
     if(!bEnables(sm.gate,st.B))cause="bfixed";
     else if(sm.rows.some(function(r){return r.counted&&r.kind==="sweep"
         &&Math.abs(r.Vin-st.Vin)<1e-9;}))cause="repeat";
     row={kind:"sweep",B:st.B,Vin:st.Vin,Vout:vals[0],
       counted:!cause,cause:cause};
   }
   return{row:row};
 },
 countedText:function(row,ex){
   if(row.kind==="truth")
     return T("سجّلت تركيبة A = "+row.A+" وB = "+row.B+": الخرج Y = "+row.out+"، وهي محسوبة في جدولك. تركيبات "+ex.gates.truth+" من 4.",
       "You recorded combination A = "+row.A+", B = "+row.B+": output Y = "+row.out+", counted in your table. Combinations "+ex.gates.truth+" of 4.");
   return T("سجّلت نقطة مسح عند Vin = "+row.Vin.toFixed(1)+" V: جهد الخرج "+row.Vout.toFixed(1)+" V، وهي محسوبة في منحنى النقل. نقاط مسح "+ex.gates.sweep+" من 9.",
     "You recorded a sweep point at Vin = "+row.Vin.toFixed(1)+" V: output voltage "+row.Vout.toFixed(1)+" V, counted in the transfer curve. Sweep points "+ex.gates.sweep+" of 9.");
 },
 excludedText:function(row){
   if(row.cause==="bfixed")
     return T("سجّلت النقطة لكنها مستبعدة من الاستخراج: عند B = "+row.B+" يبقى الخرج ثابتًا مهما تغير جهد الدخل أ، فهذا المسح لا يحمل انتقالًا تُقاس منه العتبة. المطلوب: اقلب المفتاح B إلى قيمته الأخرى ثم امسح.",
       "You recorded the point but it is excluded from the extraction: at B = "+row.B+" the output stays fixed however input A's voltage changes, so this sweep carries no transition to measure the threshold from. Required: flip switch B to its other value, then sweep.");
   return T("سجّلت النقطة لكنها مستبعدة من الاستخراج: هذه التركيبة أو جهد المسح محسوب في جدولك من قبل وتكراره لا يضيف معلومة جديدة. المطلوب: تركيبة أو جهد آخر.",
     "You recorded the point but it is excluded from the extraction: this combination or sweep voltage is already counted in your table and repeating it adds no new information. Required: another combination or voltage.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("المرحلة","Stage"),
     options:[
       {label:T("المرحلة ١: جدول الحقيقة","Stage 1: truth table"),
        sub:st.stage===1?T("الآن","Now"):T("اجسّ التركيبات الأربع","Probe the four combinations"),on:st.stage===1},
       {label:T("المرحلة ٢: منحنى النقل","Stage 2: transfer curve"),
        sub:st.stage===2?T("الآن","Now"):T("امسح جهد الدخل أ","Sweep input A's voltage"),on:st.stage===2}],
     pick:function(i){b.stage=i+1;api.paintAll();api.snd("tap");
       api.hint(b.stage===1?T("أنت في مرحلة جدول الحقيقة: اقلب المفتاحين وسجّل التركيبات الأربع.",
           "You are in the truth table stage: flip the switches and record the four combinations.")
         :T("أنت في مرحلة منحنى النقل: ثبّت B واختر قيمته بحيث يستجيب الخرج، وامسح جهد الدخل أ بالبكرة.",
           "You are in the transfer curve stage: hold B at a value that lets the output respond, and sweep input A's voltage with the knob."));}},
    {title:T("تسمية البوابة المخبأة من جدولك","Name the hidden gate from your table"),
     options:GATES.map(function(g){return{label:g,
       sub:sm.ident===g?T("تسميتك الآن","Your naming now")
         :T("اخترها إن طابق جدولها جدولك","Choose it if its table matches yours"),
       on:sm.ident===g};}),
     pick:function(i){sm.ident=GATES[i];api.paintAll();api.snd("tap");
       api.hint(T("سمّيت البوابة "+GATES[i]+" من جدول حقيقتك. أكمل منحنى النقل ثم افتح الاستخراج للحكم.",
         "You named the gate "+GATES[i]+" from your truth table. Complete the transfer curve, then open the extraction for the verdict."));}},
    {title:T("جهد الدخل أ للمسح","Input A sweep voltage"),
     options:VSTEPS.map(function(v){return{label:v.toFixed(1)+" V",
       sub:Math.abs(v-st.Vin)<1e-9?T("الجهد الآن","Voltage now")
         :(sm.rows.some(function(r){return r.counted&&r.kind==="sweep"&&Math.abs(r.Vin-v)<1e-9;})
           ?T("له صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
       on:Math.abs(v-st.Vin)<1e-9};}),
     pick:function(i){b.Vin=VSTEPS[i];b.stage=2;api.paintAll();api.snd("tap");
       api.hint(T("ضبطت جهد الدخل أ على "+VSTEPS[i].toFixed(1)+" V. اقرأ فولتميتر الخرج وسجّل النقطة.",
         "You set input A's voltage to "+VSTEPS[i].toFixed(1)+" V. Read the output voltmeter and record the point."));}},
    {title:T("الصندوق قيد الجسّ","Box being probed"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("تركيبات ","Combinations ")+ex.gates.truth+"/4 · "
       +T("نقاط مسح ","sweep points ")+ex.gates.sweep+"/9",
       T("التسمية ","Naming ")+(sm.ident||"-")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;
 },
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   var v=(ang+135)/270*5;
   var i=Math.round(v/0.5);
   i=Math.max(0,Math.min(VSTEPS.length-1,i));
   if(VSTEPS[i]!==b.Vin){b.Vin=VSTEPS[i];b.stage=2;api.paintAll();}
 },
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-300,p.y-252)<=40){
     b.A=st.A?0:1;api.paintAll();api.snd("tap");return;}
   if(Math.hypot(p.x-300,p.y-330)<=40){
     b.B=st.B?0:1;api.paintAll();api.snd("tap");return;}
   if(p.x>=552&&p.x<=692&&p.y>=238&&p.y<=278){
     b.stage=1;api.paintAll();api.snd("tap");return;}
   if(p.x>=552&&p.x<=692&&p.y>=286&&p.y<=326){
     b.stage=2;api.paintAll();api.snd("tap");return;}
   if(p.x>=552&&p.x<=692&&p.y>=336&&p.y<=380){
     b.power=!st.power;api.paintAll();api.snd("tap");
     api.hint(b.power?T("شغّلت قدرة المنصة فعادت اللمبة والفولتميتر إلى العمل.","You switched the bench power on and the lamp and voltmeter work again.")
       :T("قطعت قدرة المنصة: اللمبة مطفأة والخرج صفر والتسجيل مرفوض.","You cut the bench power: the lamp is dark, the output zero and recording refused."));
     return;}
   if(p.x>=280&&p.x<=332&&p.y>=404&&p.y<=448){stepVin(b,-1,api);return;}
   if(p.x>=400&&p.x<=452&&p.y>=404&&p.y<=448){stepVin(b,1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){stepVin(b,1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){stepVin(b,-1,api);return true;}
   return false;
 },
 sortRows:function(rows){rows.sort(function(a,b){
   if(a.kind!==b.kind)return a.kind==="truth"?-1:1;
   return a.kind==="truth"?(a.A-b.A||a.B-b.B):a.Vin-b.Vin;});},
 reportRows:function(rows){return rows.map(function(r){
   return r.kind==="truth"?["truth",r.A,r.B,r.out]
     :["sweep",r.B,r.Vin,r.Vout];});},
 reportCols:{kind:["النوع","Kind"],a:["A / B","A / B"],
   b:["B / Vin (V)","B / Vin (V)"],y:["الخرج","Output"]},
 meta:function(sm,ex){return{box:sm.key,ident:sm.ident,
   truth:ex.gates.truth,sweep:ex.gates.sweep,
   vthExt:+ex.vth.toFixed(2)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
