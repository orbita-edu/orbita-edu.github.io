/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 35 (the Franck-Hertz
   experiment, modern physics retrofit, 2026-12-12). Three
   mercury tubes with stated peak-current scales 9, 11 and 13 uA
   and hidden contact-voltage shifts. The student switches the
   oven and supply on, sets the accelerating voltage with its
   knob in fine steps, reads the collector-current meter and
   types the current on the custom keypad at many voltages;
   wrong-but-plausible typed values are recorded as typed,
   impossible values outside the meter range are rejected by
   name. Displayed needles carry seeded scatter at instrument
   granularity. Aim: at least eighteen counted points spanning
   at least 13 V with two current peaks and a dip between them;
   the mean spacing of successive peaks from the student's own
   curve is the mercury excitation energy, compared with the
   accepted 4.9 eV at extraction. Samples in the hamburger
   menu only. Workspace labels English in both modes. Grading
   out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var SAMPLES=[
 {key:"a",peak:9,shift:-0.3,nameAr:"أنبوب أ",nameEn:"Tube A · 9 uA scale"},
 {key:"b",peak:11,shift:0.0,nameAr:"أنبوب ب",nameEn:"Tube B · 11 uA scale"},
 {key:"c",peak:13,shift:0.3,nameAr:"أنبوب ج",nameEn:"Tube C · 13 uA scale"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function current(sm,V){
  var x=(V-sm.shift)/4.9;
  var frac=x-Math.floor(x);
  if(frac>1-1e-9)frac=0; /* exact excitation point is the dip */
  var shape=0.22+0.78*Math.pow(frac,0.8);
  var rise=1-Math.exp(-Math.max(0,V)/2.6);
  return sm.peak*shape*rise;
}
function state(b,sm){
  var V=b.V==null?0:b.V,on=!!b.on;
  var I=on?current(sm,V):0;
  var dI=Math.max(0,Math.round((I+sc("35i|"+sm.key+"|"+V.toFixed(2),0.08))/0.25)*0.25);
  var dV=Math.max(0,Math.round((V+sc("35v|"+sm.key+"|"+V.toFixed(2),0.04))/0.1)*0.1);
  return{V:V,on:on,I:I,dI:on?dI:0,dV:on?dV:0};
}
function peaksOf(rows){
  var pts=rows.slice().sort(function(a,b){return a.V-b.V;});
  var peaks=[];
  for(var i=1;i<pts.length-1;i++){
    if(pts[i].I>=pts[i-1].I&&pts[i].I>pts[i+1].I&&pts[i].V>2.5){
      /* a true Franck-Hertz peak is followed by the inelastic
         dip: within the next volt the current must fall below
         55 percent of the peak, so a scatter bump on the rising
         shoulder never counts as a peak */
      var dip=Infinity;
      for(var j=i+1;j<pts.length&&pts[j].V<=pts[i].V+1.0;j++)
        dip=Math.min(dip,pts[j].I);
      if(dip<0.55*pts[i].I)peaks.push(pts[i]);
    }
  }
  /* merge peaks closer than 2 V, keep the higher */
  var merged=[];
  peaks.forEach(function(p){
    var last=merged[merged.length-1];
    if(last&&p.V-last.V<2){if(p.I>last.I)merged[merged.length-1]=p;}
    else merged.push(p);
  });
  return merged;
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.V,y:r.I};})
    .sort(function(a,b){return a.x-b.x;});
  var span=counted.length?Math.max.apply(null,counted.map(function(r){return r.V;}))
    -Math.min.apply(null,counted.map(function(r){return r.V;})):0;
  var peaks=peaksOf(counted);
  var gates={rows:counted.length,span:span,peaks:peaks.length};
  if(counted.length<18||span<13||peaks.length<2)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var spacings=[];
  for(var i=1;i<peaks.length;i++)spacings.push(peaks[i].V-peaks[i-1].V);
  var spacing=spacings.reduce(function(a,v){return a+v;},0)/spacings.length;
  var err=Math.abs(spacing-4.9)/4.9*100;
  var xrows=[
   ["قمم التيار من منحنى قراءاتك","Current peaks from your own curve",
    "peaks at "+peaks.map(function(p){return p.V.toFixed(1)+" V";}).join(", ")],
   ["ميل التباعد: متوسط المسافة بين القمم المتتالية","Peak-spacing slope: mean distance between successive peaks",
    "slope = "+spacing.toFixed(2)+" V per peak"],
   ["التعويض: طاقة إثارة الزئبق","Substituting: the mercury excitation energy",
    "E = "+spacing.toFixed(2)+" eV (accepted 4.9 eV, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:null,spacing:spacing,err:err,xrows:xrows,
    result:{sym:"E",value:+spacing.toFixed(2),unit:"eV",accepted:4.9,errPct:err},
    explainAr:"شغّلت الفرن والمصدر وضبطت جهد التسريع بيدك خطوة خطوة وقرأت عداد تيار المجمع وكتبت التيار بنفسك عند ثمانية عشر جهدًا على الأقل، فرسمت التيار ضد الجهد وظهرت القمم المتباعدة بانتظام وخرج متوسط تباعدها بطاقة إثارة الزئبق "+spacing.toFixed(2)+" eV ضد المقبولة 4.9 eV. الدرس: الإلكترون يفقد طاقة محددة كلما أثار ذرة زئبق، فتتكرر القمم كل 4.9 V.",
    explainEn:"You switched the oven and supply on, set the accelerating voltage by hand step by step, read the collector-current meter and typed the current yourself at at least eighteen voltages, plotted current against voltage, and the regularly spaced peaks gave the mercury excitation energy "+spacing.toFixed(2)+" eV against the accepted 4.9 eV. The lesson: an electron loses a fixed energy each time it excites a mercury atom, so the peaks repeat every 4.9 V."};
}
var KNOB={cx:104,cy:392,r:40};
function scene(b,sm,st){
  var s=EK.room("m35");
  s+=EK.meterAnalog({p:"m35",x:252,y:16,w:196,h:146,value:st.dV,max:15,
    label:"VOLTMETER",sub:"0-15 V · least count 0.1 V",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.meterAnalog({p:"m35",x:472,y:16,w:196,h:146,value:st.dI,max:15,
    label:"COLLECTOR CURRENT",sub:"0-15 uA · least count 0.25 uA",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.counter({p:"m35",x:30,y:16,w:196,h:92,
    value:st.V.toFixed(1)+" V",label:"ACCELERATING SETTING",
    sub:st.on?"Oven hot · Hg vapour":"Oven cold"});
  s+=MK.fhTube({p:"m35",x:262,y:186,w:300,h:190,on:st.on,
    glow:Math.min(1,st.I/sm.peak),label:sm.nameEn.toUpperCase()});
  s+=EK.psu({p:"m35",x:28,y:196,w:152,h:92,on:st.on,label:"ACCEL. SUPPLY"});
  s+=EK.knob({p:"m35",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*st.V/15,label:"DRAG: ACCELERATING VOLTAGE",labelW:210});
  s+=EK.capturePad({p:"m35",x:586,y:220,w:112,h:46,
    label:st.on?"POWER: ON":"POWER: OFF",on:st.on});
  s+=EK.plate({p:"m35",x:586,y:274,w:112,text:"TAP TO SWITCH"});
  s+=EK.pads({p:"m35",minus:{x:586,y:330,w:52,h:42},plus:{x:650,y:330,w:52,h:42}});
  s+=EK.plate({p:"m35",x:576,y:380,w:136,text:"FINE STEP 0.1 V"});
  return s;
}
function setV(b,v,api){
  var nv=Math.max(0,Math.min(15,Math.round(v/0.1)*0.1));
  if(Math.abs(nv-(b.V||0))<1e-9)return;b.V=nv;api.paintAll();
}
var spec={
 n:35,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.V=0;b.on=false;},
 onSwitch:function(b){b.V=0;b.on=false;},
 sceneAria:function(){return T("مساحة عمل فرانك-هيرتز: اضبط جهد التسريع خطوة خطوة، واقرأ عداد تيار المجمع، واكتب التيار بنفسك عند التسجيل",
  "The Franck-Hertz workspace: set the accelerating voltage step by step, read the collector-current meter, and type the current yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Voltage V (V)","Collector current I (uA)","Status",""],
 tableIntroEn:function(){return ", your typed collector currents. At least eighteen counted points spanning at least 13 V with two peaks are required.";},
 graphIntroEn:function(){return " : collector current against accelerating voltage, peaks repeating every excitation energy";},
 graph:{prefix:"m35G",xAr:"Voltage V (V)",xEn:"Voltage V (V)",
   yAr:"Collector current I (uA)",yEn:"Collector current I (uA)",
   xMin:0,xMax:15,yMin:0,yMax:15,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.V.toFixed(2),r.I.toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return "repeated voltage, already counted";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ثماني عشرة نقطة محسوبة على الأقل تمتد 13 V على الأقل وفيها قمتان: نقاطك الآن "+ex.gates.rows+" من 18 بمدى "+ex.gates.span.toFixed(1)+" V وقمم "+ex.gates.peaks+".",
     "The extraction opens after at least eighteen counted points spanning at least 13 V with two peaks: your points now are "+ex.gates.rows+" of 18 spanning "+ex.gates.span.toFixed(1)+" V with "+ex.gates.peaks+" peaks.");},
 gatesList:function(ex){return[
   [T("نقاط محسوبة ","Counted points ")+ex.gates.rows+"/18",ex.gates.rows>=18],
   [T("مدى الجهد 13 V على الأقل","Voltage span at least 13 V"),ex.gates.span>=13],
   [T("قمتا تيار على الأقل","At least two current peaks"),ex.gates.peaks>=2],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("نقاط ","points ")+ex.gates.rows+"/18";},
 recLabel:function(){return "Record current";},
 readout:function(b,sm,st){return "V = "+st.V.toFixed(2)+" V · "
   +(st.on?"OVEN ON":"OVEN OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: منحنى التيار كامل وقممه واضحة.","Step: the current curve is complete and its peaks stand clear.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل نقاطًا أخرى لتثبيت القمم.","Open Graph and extraction and press Finish, or record more points to firm up the peaks.");}
   else if(!st.on){step=T("الخطوة: الفرن بارد والمصدر مطفأ.","Step: the oven is cold and the supply is off.");
     next=T("المس وسادة الطاقة لتسخين الفرن وتشغيل المصدر.","Tap the power pad to heat the oven and switch the supply on.");}
   else{step=T("الخطوة: بخار الزئبق ساخن والتيار يستجيب للجهد.","Step: the mercury vapour is hot and the current responds to the voltage.");
     next=T("ارفع الجهد بخطوات صغيرة، واقرأ عداد التيار عند كل خطوة وسجّل واكتب قراءتك.","Raise the voltage in small steps, read the current meter at each step, record and type your reading.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/18.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل الفرن والمصدر، وارفع جهد التسريع بخطوات صغيرة بيدك، واقرأ عداد تيار المجمع واكتب التيار بنفسك عند كل خطوة حتى تظهر القمم.",
   "Switch the oven and supply on, raise the accelerating voltage in small steps by hand, read the collector-current meter and type the current yourself at every step until the peaks appear.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[
    {title:"Voltmeter reading",unit:"V",min:0,max:15,
     hint:T("اقرأ إبرة الفولتميتر على تدريج 0-15 V لأقرب 0.1 V واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the voltmeter needle on the 0-15 V scale to the nearest 0.1 V and type it yourself; it is recorded as typed.")},
    {title:"Collector current",unit:"uA",min:0,max:15,
     hint:T("اقرأ إبرة عداد التيار على تدريج 0-15 uA لأقرب 0.25 uA واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the current meter needle on the 0-15 uA scale to the nearest 0.25 uA and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: الفرن بارد والمصدر مطفأ فلا تيار يُقاس. شغّل وسادة الطاقة أولًا.","Recording refused now: the oven is cold and the supply is off, so there is no current to measure. Switch the power pad on first.")};
   var V=vals?vals[0]:st.dV,I=vals?vals[1]:st.dI,cause=null;
   if(sm.rows.some(function(r){return r.counted&&Math.abs(r.Vset-st.V)<1e-9;}))cause="repeat";
   return{row:{Vset:st.V,V:V,I:I,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت قراءتيك كما كتبتهما: V = "+row.V.toFixed(2)+" V و I = "+row.I.toFixed(2)+" uA، وهي محسوبة في المنحنى. نقاط محسوبة "+ex.gates.rows+" من 18.",
     "You recorded your typed readings: V = "+row.V.toFixed(2)+" V and I = "+row.I.toFixed(2)+" uA, counted in the curve. Counted points "+ex.gates.rows+" of 18.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد من المنحنى: هذا الجهد محسوب في جدولك من قبل. المطلوب: خطوة جهد أخرى بالبكرة.",
     "You recorded the row but it is excluded from the curve: this voltage is already counted in your table. Required: another voltage step with the knob.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var steps=[0,3,6,9,12,15];
   return[
    {title:"Accelerating voltage",options:steps.map(function(v){
       return{label:v.toFixed(1)+" V",on:Math.abs(st.V-v)<0.01,
         sub:Math.abs(st.V-v)<0.01?"Knob now":""};}).concat([
       {label:st.on?"Power ON":"Power OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===steps.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setV(b,steps[i],api);api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted points "+ex.gates.rows+"/18",
      "Current meter 0-15 uA"]}];
 },
 dragStart:function(b,sm,st,p){
   if(Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16){b._drag="knob";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="knob"){
     var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
     ang=Math.max(-135,Math.min(135,ang));
     setV(b,(ang+135)/270*15,api);
   }},
 tap:function(b,sm,st,p,api){
   if(p.x>=586&&p.x<=698&&p.y>=220&&p.y<=266){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=586&&p.x<=638&&p.y>=330&&p.y<=372){setV(b,(b.V||0)-0.1,api);return;}
   if(p.x>=650&&p.x<=702&&p.y>=330&&p.y<=372){setV(b,(b.V||0)+0.1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setV(b,(b.V||0)+0.1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setV(b,(b.V||0)-0.1,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.V-b.V;});},
 reportRows:function(rows){return rows.map(function(r){return[r.V,r.I];});},
 reportCols:{V:["الجهد V (V)","Voltage V (V)"],
   I:["تيار المجمع I (uA)","Collector current I (uA)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   Eext:+ex.spacing.toFixed(2)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
