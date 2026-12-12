/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 33 (the photoelectric
   effect, modern physics retrofit to the current standard,
   2026-12-12). Three photocathode metals with hidden work
   functions 1.9, 2.1 and 2.3 eV; eight stated sources from 5.00
   to 8.85 (x10^14 Hz) on a filter wheel. The student turns the
   wheel by hand, raises the retarding voltage with its knob
   until the photocurrent meter falls to zero, reads the
   voltmeter and types the stopping voltage on the custom
   keypad; a wrong-but-plausible typed value is recorded as
   typed, only impossible values outside the meter range are
   rejected by name. A source below threshold honestly gives no
   emission and its row is excluded by name. Displayed needles
   carry seeded scatter at instrument granularity. Aim: at
   least six counted emitting sources; the slope of stopping
   voltage against frequency times the electron charge is
   Planck's constant, compared with the accepted value at
   extraction. Samples in the hamburger menu only. Workspace
   labels English in both modes; guidance follows the interface
   language. Grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var FREQ=[5.00,5.55,6.10,6.65,7.20,7.75,8.30,8.85];
var COLS=["#c0392b","#e67e22","#f5c542","#2ecc71","#1abc9c","#3498db","#7d4a9e","#a55eea"];
var SAMPLES=[
 {key:"a",phi:1.9,nameAr:"المعدن أ",nameEn:"Metal A"},
 {key:"b",phi:2.1,nameAr:"المعدن ب",nameEn:"Metal B"},
 {key:"c",phi:2.3,nameAr:"المعدن ج",nameEn:"Metal C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var ix=b.src==null?3:b.src,f=FREQ[ix],on=!!b.on;
  var Vret=b.Vret==null?0:b.Vret;
  var VsTrue=0.41357*f-sm.phi;
  var emit=on&&VsTrue>0.02;
  var I=emit?Math.max(0,8*(1-Vret/VsTrue)):0;
  var dI=Math.max(0,Math.round((I+sc("33i|"+sm.key+"|"+ix+"|"+Vret.toFixed(2),0.15))/0.25)*0.25);
  var dV=Math.max(0,Math.round((Vret+sc("33v|"+sm.key+"|"+ix+"|"+Vret.toFixed(2),0.012))/0.01)*0.01);
  return{ix:ix,f:f,on:on,Vret:Vret,VsTrue:VsTrue,emit:emit,I:I,
    dI:on?dI:0,dV:on?dV:0};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.f,y:r.Vs};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={rows:counted.length};
  if(counted.length<6)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=counted.length,sx=0,sy=0,sxx=0,sxy=0;
  counted.forEach(function(r){sx+=r.f;sy+=r.Vs;sxx+=r.f*r.f;sxy+=r.f*r.Vs;});
  var slope=(n*sxy-sx*sy)/(n*sxx-sx*sx),inter=(sy-slope*sx)/n;
  var h=slope*16.0218,err=Math.abs(h-6.626)/6.626*100;
  var phi=-inter,f0=phi/slope;
  var xrows=[
   ["ميل خط جهد الإيقاف ضد التردد","Slope of the stopping voltage against frequency line",
    "slope = "+slope.toFixed(4)+" V/(10^14 Hz), intercept = "+inter.toFixed(3)+" V"],
   ["التعويض: ثابت بلانك من الميل","Substituting: Planck's constant from the slope",
    "h = slope x e = "+h.toFixed(3)+" x10^-34 J s (accepted 6.626, deviation "+err.toFixed(2)+"%)"],
   ["دالة الشغل وتردد العتبة من التقاطع","Work function and threshold frequency from the intercept",
    "phi = "+phi.toFixed(2)+" eV, f0 = "+f0.toFixed(2)+" x10^14 Hz"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},h:h,err:err,xrows:xrows,
    result:{sym:"h",value:+h.toFixed(3),unit:"x10^-34 J s",accepted:6.626,errPct:err},
    explainAr:"أدرت عجلة المصادر بيدك ورفعت جهد الإيقاف حتى صفر التيار الضوئي وقرأت الفولتميتر وكتبت جهد الإيقاف بنفسك عند ستة مصادر باعثة على الأقل، فرسمت جهد الإيقاف ضد التردد وخرج ميل خطك بثابت بلانك h = "+h.toFixed(3)+" x10^-34 J s ضد المقبول 6.626، ودالة شغل معدنك "+phi.toFixed(2)+" eV من التقاطع. الدرس: طاقة الفوتون تتناسب مع تردده لا شدته، والميل نفسه هو ثابت بلانك.",
    explainEn:"You turned the source wheel by hand, raised the retarding voltage until the photocurrent vanished, read the voltmeter and typed the stopping voltage yourself at at least six emitting sources, plotted stopping voltage against frequency, and your line's slope gave Planck's constant h = "+h.toFixed(3)+" x10^-34 J s against the accepted 6.626, with your metal's work function "+phi.toFixed(2)+" eV from the intercept. The lesson: a photon's energy follows its frequency, not its intensity, and the slope itself is Planck's constant."};
}
var KNOB={cx:104,cy:392,r:40};
function scene(b,sm,st){
  var s=EK.room("m33");
  s+=EK.meterAnalog({p:"m33",x:252,y:16,w:196,h:146,value:st.dV,max:2.5,
    label:"VOLTMETER",sub:"0-2.5 V · least count 0.05 V",
    fmt:function(v){return v.toFixed(1);}});
  s+=EK.meterAnalog({p:"m33",x:472,y:16,w:196,h:146,value:st.dI,max:10,
    label:"PHOTOCURRENT",sub:"0-10 uA · least count 0.25 uA",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.counter({p:"m33",x:30,y:16,w:196,h:92,
    value:st.f.toFixed(2),label:"SOURCE FREQUENCY",
    sub:"x10^14 Hz · "+(st.emit?"EMISSION":(st.on?"NO EMISSION":"SOURCE OFF"))});
  s+=MK.filterWheel({p:"m33",cx:104,cy:232,r:56,ix:st.ix,cols:COLS,
    label:"FILTER WHEEL · TAP"});
  s+=MK.photocell({p:"m33",cx:392,cy:262,on:st.emit,col:COLS[st.ix],
    label:sm.nameEn+" · phi = ?"});
  s+=EK.psu({p:"m33",x:560,y:196,w:140,h:88,on:st.on,label:"RETARDING PSU"});
  s+=EK.knob({p:"m33",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*st.Vret/2.5,label:"DRAG: RETARDING VOLTAGE",labelW:196});
  s+=EK.capturePad({p:"m33",x:566,y:330,w:124,h:46,
    label:st.on?"POWER: ON":"POWER: OFF",on:st.on});
  s+=EK.plate({p:"m33",x:566,y:384,w:124,text:"TAP TO SWITCH"});
  s+=EK.pads({p:"m33",minus:{x:300,y:420,w:52,h:42},plus:{x:392,y:420,w:52,h:42}});
  s+=EK.plate({p:"m33",x:300,y:468,w:144,text:"FINE STEP 0.05 V"});
  return s;
}
function setV(b,v,api){
  var nv=Math.max(0,Math.min(2.5,Math.round(v/0.01)*0.01));
  if(Math.abs(nv-(b.Vret||0))<1e-9)return;b.Vret=nv;api.paintAll();
}
var spec={
 n:33,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.src=3;b.Vret=0;b.on=false;},
 onSwitch:function(b){b.src=3;b.Vret=0;b.on=false;},
 sceneAria:function(){return T("مساحة عمل التأثير الكهروضوئي: أدر عجلة المصادر، وارفع جهد الإيقاف حتى يصفر التيار الضوئي، واكتب قراءة الفولتميتر بنفسك عند التسجيل",
  "The photoelectric workspace: turn the source wheel, raise the retarding voltage until the photocurrent vanishes, and type the voltmeter reading yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Frequency f (10^14 Hz)","Stopping voltage Vs (V)","Status",""],
 tableIntroEn:function(){return ", your typed stopping voltages. At least six counted emitting sources are required; the slope of Vs against f gives Planck's constant.";},
 graphIntroEn:function(){return " : stopping voltage against frequency with the best-fit line";},
 graph:{prefix:"m33G",xAr:"Frequency f (10^14 Hz)",xEn:"Frequency f (10^14 Hz)",
   yAr:"Stopping voltage Vs (V)",yEn:"Stopping voltage Vs (V)",
   xMin:4.5,xMax:9.2,yMin:0,yMax:2.0,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);}},
 rowCells:function(r,i){return[i+1,r.f.toFixed(2),
   r.counted?r.Vs.toFixed(2):"no emission"];},
 causeText:function(c){
   if(c==="repeat")return "repeated source, already counted";
   if(c==="noemit")return "below threshold, no emission";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ستة مصادر باعثة محسوبة على الأقل: قراءاتك المحسوبة الآن "+ex.gates.rows+" من 6.",
     "The extraction opens after at least six counted emitting sources: your counted readings now are "+ex.gates.rows+" of 6.");},
 gatesList:function(ex){return[
   [T("مصادر باعثة محسوبة ","Counted emitting sources ")+ex.gates.rows+"/6",ex.gates.rows>=6],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قراءات ","readings ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record stopping voltage";},
 readout:function(b,sm,st){return "f = "+st.f.toFixed(2)+" x10^14 Hz · "
   +(st.on?(st.emit?"EMISSION":"NO EMISSION"):"OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: خط جهد الإيقاف كامل والميل جاهز.","Step: the stopping-voltage line is complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل مصادر أخرى لتقوية الميل.","Open Graph and extraction and press Finish, or record more sources to strengthen the slope.");}
   else if(!st.on){step=T("الخطوة: المصدر مطفأ والعدادان عند الصفر.","Step: the source is off and both meters stand at zero.");
     next=T("المس وسادة الطاقة لتشغيل المصدر، ثم اختر مصدرًا من العجلة.","Tap the power pad to switch the source on, then choose a source on the wheel.");}
   else if(!st.emit){step=T("الخطوة: هذا المصدر تحت تردد العتبة فلا انبعاث.","Step: this source is below the threshold frequency, so there is no emission.");
     next=T("سجّله صفًا مستبعدًا باسمه أو أدر العجلة لمصدر أعلى ترددًا.","Record it as an excluded row by name, or turn the wheel to a higher frequency.");}
   else{step=T("الخطوة: المصدر يبعث والتيار الضوئي ظاهر على عداده.","Step: the source emits and the photocurrent shows on its meter.");
     next=T("ارفع جهد الإيقاف بالبكرة حتى يصفر التيار، ثم اقرأ الفولتميتر وسجّل واكتب قراءتك.","Raise the retarding voltage with the knob until the current vanishes, then read the voltmeter, record and type your reading.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المصدر، وأدر عجلة المصادر بيدك، وارفع جهد الإيقاف حتى يصفر التيار الضوئي، واكتب قراءة الفولتميتر بنفسك عند كل مصدر.",
   "Switch the source on, turn the source wheel by hand, raise the retarding voltage until the photocurrent vanishes, and type the voltmeter reading yourself at every source.");},
 keypad:function(b,sm,st){
   if(!st.on||!st.emit)return null;
   return[{title:"Stopping voltage",unit:"V",min:0,max:2.5,
     hint:T("اقرأ إبرة الفولتميتر على تدريج 0-2.5 V لأقرب 0.05 V واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the voltmeter needle on the 0-2.5 V scale to the nearest 0.05 V and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المصدر مطفأ فلا قراءة تُقاس. شغّل وسادة الطاقة أولًا.","Recording refused now: the source is off, so there is no reading to measure. Switch the power pad on first.")};
   if(!st.emit){
     if(sm.rows.some(function(r){return r.f===st.f;}))
       return{refuse:T("التسجيل مرفوض الآن: هذا المصدر مسجل من قبل. أدر العجلة لمصدر آخر.","Recording refused now: this source is already recorded. Turn the wheel to another source.")};
     return{row:{f:st.f,Vs:0,counted:false,cause:"noemit"}};
   }
   var Vs=vals?vals[0]:st.dV,cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.f===st.f;}))cause="repeat";
   return{row:{f:st.f,Vs:Vs,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت جهد الإيقاف كما كتبته: Vs = "+row.Vs.toFixed(2)+" V عند f = "+row.f.toFixed(2)+" x10^14 Hz، وهو محسوب في الميل. قراءات محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed stopping voltage: Vs = "+row.Vs.toFixed(2)+" V at f = "+row.f.toFixed(2)+" x10^14 Hz, counted in the slope. Counted readings "+ex.gates.rows+" of 6.");},
 excludedText:function(row){
   if(row.cause==="noemit")
     return T("سجّلت الصف لكنه مستبعد من الميل: هذا المصدر تحت تردد العتبة فلا انبعاث ولا جهد إيقاف. المطلوب: مصدر أعلى ترددًا من العجلة.",
       "You recorded the row but it is excluded from the slope: this source is below the threshold frequency, so there is no emission and no stopping voltage. Required: a higher-frequency source from the wheel.");
   return T("سجّلت الصف لكنه مستبعد من الميل: هذا المصدر محسوب في جدولك من قبل. المطلوب: مصدر آخر من العجلة.",
     "You recorded the row but it is excluded from the slope: this source is already counted in your table. Required: another source from the wheel.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Source frequency",options:FREQ.map(function(f,i){
       return{label:f.toFixed(2)+" x10^14 Hz",on:st.ix===i,
         sub:st.ix===i?"On the wheel now":""};}).concat([
       {label:st.on?"Power ON":"Power OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===FREQ.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       b.src=i;b.Vret=0;api.paintAll();api.snd("tap");}},
    {title:"Retarding voltage",options:[0,0.5,1.0,1.5,2.0].map(function(v){
       return{label:v.toFixed(1)+" V",on:Math.abs(st.Vret-v)<0.005,
         sub:Math.abs(st.Vret-v)<0.005?"Knob now":""};}),
     pick:function(i){setV(b,[0,0.5,1.0,1.5,2.0][i],api);api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted readings "+ex.gates.rows+"/6",
      "Voltmeter 0-2.5 V · Photocurrent 0-10 uA"]}];
 },
 dragStart:function(b,sm,st,p){
   if(Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16){b._drag="knob";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="knob"){
     var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
     ang=Math.max(-135,Math.min(135,ang));
     setV(b,(ang+135)/270*2.5,api);
   }},
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-104,p.y-232)<=62){
     b.src=((b.src||0)+1)%FREQ.length;b.Vret=0;api.paintAll();api.snd("tap");
     api.hint(T("أدرت العجلة إلى مصدر "+FREQ[b.src].toFixed(2)+" x10^14 Hz: ارفع جهد الإيقاف حتى يصفر التيار.",
       "You turned the wheel to the "+FREQ[b.src].toFixed(2)+" x10^14 Hz source: raise the retarding voltage until the current vanishes."));
     return;}
   if(p.x>=566&&p.x<=690&&p.y>=330&&p.y<=376){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=300&&p.x<=352&&p.y>=420&&p.y<=462){setV(b,(b.Vret||0)-0.05,api);return;}
   if(p.x>=392&&p.x<=444&&p.y>=420&&p.y<=462){setV(b,(b.Vret||0)+0.05,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setV(b,(b.Vret||0)+0.05,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setV(b,(b.Vret||0)-0.05,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.f-b.f;});},
 reportRows:function(rows){return rows.map(function(r){return[r.f,r.Vs];});},
 reportCols:{f:["التردد f (10^14 Hz)","Frequency f (10^14 Hz)"],
   Vs:["جهد الإيقاف Vs (V)","Stopping voltage Vs (V)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   hExt:+ex.h.toFixed(3)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
