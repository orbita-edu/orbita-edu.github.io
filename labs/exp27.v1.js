/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 27 (resonance in a
   series RLC circuit, electricity retrofit, 2026-12-12).
   Stated R = 30 ohm, stated C = 1.0 uF and a stated 10 ohm
   sense resistor in series with a hidden inductance, driven by
   a generator of stated amplitude 6.0 V. The student sweeps the
   frequency with coarse and fine controls, reads the sense
   wave amplitude on the oscilloscope in divisions to 0.05 div
   at a chosen CH2 scale and types it on the custom keypad;
   wrong-but-plausible typed amplitudes are recorded as typed,
   only impossible values off the screen are rejected. Traces
   carry seeded scatter at the least count. Aim: at least
   twelve counted frequencies bracketing the resonance peak on
   both sides down to 0.7 of the peak current; the half-power
   frequencies come from interpolation on 1/I squared between
   the student's own rows, f0 = sqrt(f1 f2), Q = f0/(f2-f1) and
   L = 1/((2 pi f0)^2 C). Three inductors in the hamburger
   sample list. Workspace labels English; grading out of 100.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var R=30,RS=10,C=1e-6,VG=6;
var SAMPLES=[
 {key:"a",L:10,nameAr:"الملف أ",nameEn:"Inductor A"},
 {key:"b",L:22,nameAr:"الملف ب",nameEn:"Inductor B"},
 {key:"c",L:47,nameAr:"الملف ج",nameEn:"Inductor C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var f=b.f==null?400:b.f,scale=b.scale==null?0.5:b.scale,on=!!b.on;
  var XL=2*Math.PI*f*sm.L/1000,XC=1/(2*Math.PI*f*C);
  var Z=Math.sqrt((R+RS)*(R+RS)+(XL-XC)*(XL-XC)),I=VG/Z;
  var a2=I*RS/scale;
  var d2=Math.max(0,Math.round((a2+sc("27b|"+sm.key+"|"+f+"|"+scale,0.025))/0.05)*0.05);
  return{f:f,scale:scale,on:on,I:I,d2:on?d2:0,
    phase:Math.atan2(XL-XC,R+RS)};
}
function interpF(rows,target,side){
  /* rows sorted by f; find crossing of 1/I^2 = target on a side */
  for(var i=0;i<rows.length-1;i++){
    var a=rows[i],c=rows[i+1];
    var ya=1/(a.I*a.I),yc=1/(c.I*c.I);
    if((ya-target)*(yc-target)<=0&&ya!==yc){
      if(side==="lo"&&yc<ya)return a.f+(c.f-a.f)*(target-ya)/(yc-ya);
      if(side==="hi"&&yc>ya)return a.f+(c.f-a.f)*(target-ya)/(yc-ya);
    }
  }
  return null;
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  counted.sort(function(a,b){return a.f-b.f;});
  var pts=counted.map(function(r){return{x:r.f,y:r.I*1000};});
  var Imax=counted.length?Math.max.apply(null,counted.map(function(r){return r.I;})):0;
  var fPeak=counted.length?counted.filter(function(r){return r.I===Imax;})[0].f:0;
  var lo=counted.some(function(r){return r.f<fPeak&&r.I<=0.7*Imax;});
  var hi=counted.some(function(r){return r.f>fPeak&&r.I<=0.7*Imax;});
  var gates={rows:counted.length,lo:lo,hi:hi};
  if(counted.length<12||!lo||!hi)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var target=2/(Imax*Imax);
  var f1=interpF(counted,target,"lo"),f2=interpF(counted,target,"hi");
  if(!f1||!f2||f2<=f1)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var f0=Math.sqrt(f1*f2),Q=f0/(f2-f1);
  var L=1/Math.pow(2*Math.PI*f0,2)/C*1000;
  var err=Math.abs(L-sm.L)/sm.L*100;
  var xrows=[
   ["ترددا نصف القدرة من استيفاء 1/I²","Half-power frequencies from 1/I squared interpolation",
    "f1 = "+f1.toFixed(0)+" Hz · f2 = "+f2.toFixed(0)+" Hz"],
   ["تردد الرنين وعامل الجودة","Resonance frequency and quality factor",
    "f0 = sqrt(f1·f2) = "+f0.toFixed(0)+" Hz · Q = f0/(f2-f1) = "+Q.toFixed(2)],
   ["عامل الجودة Q للدائرة كلها شاملًا مقاومة الاستشعار 10 Ω، فالمقاومة التسلسلية الكلية 40 Ω",
    "Q is the whole-circuit quality factor, including the 10 ohm sense resistor, so the total series resistance is 40 ohm",
    "Q = ω0L/40 = "+Q.toFixed(2)],
   ["التعويض: الحث من f0 والسعة المعلنة","Substituting: the inductance from f0 and the stated capacitance",
    "L = 1/((2πf0)²C) = "+L.toFixed(1)+" mH (accepted "+sm.L+" mH, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:null,mark:{x:f0,y:Imax*1000},f0:f0,Q:Q,L:L,err:err,xrows:xrows,
    result:{sym:"L",value:+L.toFixed(1),unit:"mH",accepted:sm.L,errPct:err},
    explainAr:"مسحت التردد بيدك وقرأت سعة موجة الاستشعار وكتبتها بنفسك عند اثني عشر ترددًا على الأقل حول القمة، فوجدت ترددي نصف القدرة من استيفاء 1/I² بين صفوفك، وخرج تردد الرنين "+f0.toFixed(0)+" Hz وعامل الجودة "+Q.toFixed(2)+" والحث L = "+L.toFixed(1)+" mH ضد المقبول "+sm.L+" mH. الدرس: عند الرنين تتعادل الممانعتان ويبلغ التيار قمته، وعرض القمة نفسه يقيس الجودة.",
    explainEn:"You swept the frequency by hand, read the sense wave amplitude and typed it yourself at at least twelve frequencies around the peak, found the half-power frequencies by interpolating 1/I squared between your own rows, and obtained the resonance frequency "+f0.toFixed(0)+" Hz, quality factor "+Q.toFixed(2)+" and inductance L = "+L.toFixed(1)+" mH against the accepted "+sm.L+" mH. The lesson: at resonance the reactances cancel and the current peaks, and the peak's own width measures the quality."};
}
var KNOB={cx:104,cy:330,r:42};
function scene(b,sm,st){
  var s=EK.room("e27");
  s+=EK.scope({p:"e27",x:238,y:16,w:452,h:230,
    ch1:st.on?3:0,ch2:st.on?st.d2:0,phase:-st.phase,
    label:"OSCILLOSCOPE · CH1 GENERATOR · CH2 SENSE",
    sub:"CH1 2 V/div · CH2 "+st.scale+" V/div"});
  s+=EK.counter({p:"e27",x:36,y:18,w:186,h:96,value:st.f+" Hz",
    label:"GENERATOR FREQUENCY",sub:"Amplitude 6.0 V stated"});
  s+=EK.board({p:"e27",x:238,y:262,w:452,h:104});
  s+=EK.coil({p:"e27",x:330,y:314,label:sm.nameEn+" · L = ?"});
  s+=EK.capacitor({p:"e27",x:478,y:314,label:"C = 1.0 µF"});
  s+=EK.resistor({p:"e27",x:606,y:314,w:84,label:"R 30 Ω"});
  s+=EK.cable({x1:150,y1:330,x2:240,y2:314,sag:12,col:"#a34a38"});
  s+=EK.psu({p:"e27",x:28,y:196,w:152,h:92,on:st.on,
    label:"GENERATOR"});
  s+=EK.knob({p:"e27",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*(st.f-400)/1600,label:"DRAG: FREQUENCY",labelW:180});
  s+=EK.capturePad({p:"e27",x:250,y:386,w:130,h:48,
    label:"CH2 0.1 V/div",on:st.scale===0.1});
  s+=EK.capturePad({p:"e27",x:390,y:386,w:130,h:48,
    label:"CH2 0.5 V/div",on:st.scale===0.5});
  s+=EK.capturePad({p:"e27",x:530,y:386,w:130,h:48,
    label:"CH2 2 V/div",on:st.scale===2});
  s+=EK.plate({p:"e27",x:364,y:442,w:220,text:"HUNT THE PEAK · READ CH2 DIVISIONS"});
  s+=EK.pads({p:"e27",minus:{x:36,y:406,w:52,h:44},plus:{x:128,y:406,w:52,h:44}});
  s+=EK.plate({p:"e27",x:28,y:456,w:160,text:"FINE STEP 10 Hz"});
  return s;
}
function setF(b,v,api){
  var nv=Math.max(400,Math.min(2000,Math.round(v/10)*10));
  if(nv===b.f)return;b.f=nv;api.paintAll();
}
var spec={
 n:27,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.f=400;b.scale=0.5;b.on=false;},
 onSwitch:function(b){b.f=400;b.scale=0.5;b.on=false;},
 sceneAria:function(){return T("مساحة عمل الرنين: امسح تردد المولد ببكرته وخطواته الدقيقة، واقرأ سعة موجة الاستشعار بالأقسام واكتبها بنفسك حول قمة التيار",
  "The resonance workspace: sweep the generator frequency with its knob and fine steps, read the sense wave amplitude in divisions and type it yourself around the current peak");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Frequency f (Hz)","CH2 amplitude (div)","CH2 scale (V/div)","Current I (mA)","Status",""],
 tableIntroEn:function(){return ", your typed sense amplitudes; the current is computed from them. At least twelve counted frequencies bracketing the peak down to 0.7 of its current on both sides.";},
 graphIntroEn:function(){return " : current against frequency, the resonance curve";},
 graph:{prefix:"e27G",xAr:"التردد f (Hz)",xEn:"Frequency f (Hz)",
   yAr:"التيار I (mA)",yEn:"Current I (mA)",
   xMin:400,xMax:2000,yMin:0,yMax:160,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.f,r.a2.toFixed(1),r.scale,
   (r.I*1000).toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return "repeated frequency, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد اثني عشر ترددًا محسوبًا على الأقل يحيط بالقمة من الجهتين حتى 0.7 من تيارها: تردداتك الآن "+g.rows+" من 12.",
     "The extraction opens after at least twelve counted frequencies bracketing the peak on both sides down to 0.7 of its current: your frequencies now are "+g.rows+" of 12.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("ترددات محسوبة ","Counted frequencies ")+g.rows+"/12",g.rows>=12],
   [T("جانب واطٍ حتى 0.7 القمة","Low side down to 0.7 of peak"),g.lo],
   [T("جانب عالٍ حتى 0.7 القمة","High side down to 0.7 of peak"),g.hi],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("ترددات ","frequencies ")+ex.gates.rows+"/12";},
 recLabel:function(){return "Record amplitude";},
 readout:function(b,sm,st){return "f = "+st.f+" Hz · CH2 "+st.scale
   +" V/div · "+(st.on?"ON":"OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: القمة محاطة والاستخراج جاهز.","Step: the peak is bracketed and the extraction is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.on){step=T("الخطوة: المولد مطفأ.","Step: the generator is off.");
     next=T("شغّله من القائمة ثم امسح التردد باحثًا عن أكبر سعة.","Switch it on from the menu, then sweep the frequency hunting the largest amplitude.");}
   else{step=T("الخطوة: التردد "+st.f+" Hz وموجة الاستشعار على الشاشة.","Step: the frequency is "+st.f+" Hz and the sense wave stands on the screen.");
     next=T("اقرأ سعة CH2 بالأقسام وسجّل واكتبها بنفسك، وكثّف خطواتك قرب القمة.","Read the CH2 amplitude in divisions, record and type it yourself, and crowd your steps near the peak.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/12.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المولد وامسح التردد من 400 إلى 2000 Hz باحثًا عن قمة التيار، كاتبًا سعة موجة الاستشعار بنفسك عند كل تردد.",
   "Switch the generator on and sweep from 400 to 2000 Hz hunting the current peak, typing the sense wave amplitude yourself at every frequency.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[{title:"CH2 amplitude",unit:"div",min:0,max:4,
     hint:T("اقرأ سعة موجة الاستشعار الصفراء بالأقسام لأقرب 0.05 قسم واكتبها بنفسك.","Read the yellow sense wave amplitude in divisions to the nearest 0.05 div and type it yourself.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المولد مطفأ فلا موجة تُقاس. شغّله أولًا.","Recording refused now: the generator is off, so there is no wave to measure. Switch it on first.")};
   var a2=vals?vals[0]:st.d2;
   if(a2<=0)return{refuse:T("التسجيل مرفوض الآن: سعة CH2 صفر فلا تيار يُحسب. اختر مقياسًا أصغر حتى تظهر الموجة.","Recording refused now: a zero CH2 amplitude gives no current. Choose a smaller scale until the wave shows.")};
   var I=a2*st.scale/RS,cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.f===st.f;}))cause="repeat";
   return{row:{f:st.f,a2:a2,scale:st.scale,I:I,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت سعتك المكتوبة عند "+row.f+" Hz فالتيار "+(row.I*1000).toFixed(1)+" mA. محسوبة "+ex.gates.rows+" من 12.",
     "You recorded your typed amplitude at "+row.f+" Hz, giving current "+(row.I*1000).toFixed(1)+" mA. Counted "+ex.gates.rows+" of 12.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: هذا التردد محسوب من قبل. المطلوب: تردد آخر قرب القمة أو بعيدًا عنها.",
     "You recorded the row but it is excluded: this frequency is already counted. Required: another frequency, near the peak or away from it.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Frequency",options:[400,600,800,1000,1200,1400,1600,2000].map(function(v){
       return{label:v+" Hz",on:st.f===v,sub:st.f===v?"Setting now":""};})
       .concat([{label:st.on?"Generator ON":"Generator OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===8){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setF(b,[400,600,800,1000,1200,1400,1600,2000][i],api);api.snd("tap");}},
    {title:"CH2 scale",options:[0.1,0.5,2].map(function(v){
       return{label:v+" V/div",on:st.scale===v,sub:st.scale===v?"Scale now":""};}),
     pick:function(i){b.scale=[0.1,0.5,2][i];api.paintAll();api.snd("tap");}},
    {title:"Inductor in use",lines:[sm.nameEn+" · R 30 Ω · C 1.0 µF stated",
      "Counted frequencies "+ex.gates.rows+"/12"]}];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;},
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   setF(b,400+(ang+135)/270*1600,api);},
 tap:function(b,sm,st,p,api){
   var pads=[[250,0.1],[390,0.5],[530,2]];
   for(var i=0;i<pads.length;i++){
     if(p.x>=pads[i][0]&&p.x<=pads[i][0]+130&&p.y>=386&&p.y<=434){
       b.scale=pads[i][1];api.paintAll();api.snd("tap");return;}}
   if(p.x>=36&&p.x<=88&&p.y>=406&&p.y<=450){setF(b,b.f-10,api);return;}
   if(p.x>=128&&p.x<=180&&p.y>=406&&p.y<=450){setF(b,b.f+10,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setF(b,b.f+10,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setF(b,b.f-10,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.f-b.f;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.f,r.a2,r.scale];});},
 reportCols:{f:["التردد (Hz)","Frequency (Hz)"],
   a2:["سعة CH2 (قسم)","CH2 amplitude (div)"],
   scale:["مقياس CH2 (V/div)","CH2 scale (V/div)"]},
 meta:function(sm,ex){return{inductor:sm.key,counted:ex.gates.rows,
   f0:+ex.f0.toFixed(0),Q:+ex.Q.toFixed(2),Lext:+ex.L.toFixed(1)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
