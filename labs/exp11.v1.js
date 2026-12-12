/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 11 (Ohm's law,
   electricity retrofit to the current standard, 2026-12-12).
   A hidden resistor sample in series with a sliding rheostat
   (0-50 ohm) on a variable DC supply (0-15 V). The student sets
   the supply with the knob and the rheostat wiper by hand, reads
   the analogue voltmeter across the sample (0-15 V, 0.1 V least
   count) and the analogue ammeter in series (0-1 A, 0.01 A least
   count) and types both readings on the custom keypad; a
   wrong-but-plausible typed value is recorded as typed and flows
   into table, graph, extraction and score, only impossible
   values outside a meter range are rejected by name. Displayed
   needles carry seeded scatter at instrument granularity.
   Aim: at least six counted rows spread over the range (a row at
   V <= 4 V and a row at V >= 10 V); the slope of the V against I
   best-fit line through the origin is the resistance, compared
   with the accepted value revealed at extraction. Three samples
   in the hamburger menu sample list only. Workspace labels are
   English in both language modes; guidance sentences follow the
   interface language. Grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var SAMPLES=[
 {key:"a",R:18,nameAr:"المقاومة أ",nameEn:"Resistor A"},
 {key:"b",R:33,nameAr:"المقاومة ب",nameEn:"Resistor B"},
 {key:"c",R:56,nameAr:"المقاومة ج",nameEn:"Resistor C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var Vs=b.Vs==null?0:b.Vs,rheo=b.rheo==null?25:b.rheo,on=!!b.on;
  var I=on?Vs/(sm.R+rheo):0,V=I*sm.R;
  var dV=Math.max(0,Math.round((V+sc("11v|"+sm.key+"|"+Vs+"|"+rheo,0.05))/0.1)*0.1);
  var dI=Math.max(0,Math.round((I+sc("11i|"+sm.key+"|"+Vs+"|"+rheo,0.005))/0.01)*0.01);
  return{Vs:Vs,rheo:rheo,on:on,V:V,I:I,dV:on?dV:0,dI:on?dI:0};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.I,y:r.V};}).sort(function(a,b){return a.x-b.x;});
  var low=counted.some(function(r){return r.V<=4;});
  var high=counted.some(function(r){return r.V>=10;});
  var gates={rows:counted.length,low:low,high:high};
  if(counted.length<6||!low||!high)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  counted.forEach(function(r){sxy+=r.I*r.V;sxx+=r.I*r.I;});
  var R=sxy/sxx,err=Math.abs(R-sm.R)/sm.R*100;
  var xrows=[
   ["ميل خط V ضد I المار بالأصل","Slope of the V against I line through the origin",
    "slope = Σ(I·V)/Σ(I²) = "+R.toFixed(2)+" Ω"],
   ["التعويض: المقاومة هي الميل نفسه","Substituting: the resistance is the slope itself",
    "R = "+R.toFixed(2)+" Ω (accepted "+sm.R+" Ω, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:R,inter:0},R:R,err:err,xrows:xrows,
    result:{sym:"R",value:+R.toFixed(2),unit:"Ω",accepted:sm.R,errPct:err},
    explainAr:"ضبطت المصدر والريوستات بيدك وقرأت الفولتميتر والأميتر التناظريين وكتبت قراءاتك بنفسك عند ست درجات على الأقل موزعة على المدى، فرسمت V ضد I وخرج ميل خطك بالمقاومة R = "+R.toFixed(2)+" Ω ضد المقبولة "+sm.R+" Ω. الدرس: المقاومة ليست قراءة واحدة بل ميل علاقة كاملة، وكلما اتسع مدى قراءاتك ثبت الميل.",
    explainEn:"You set the supply and rheostat by hand, read the analogue voltmeter and ammeter and typed your own readings at at least six settings spread over the range, plotted V against I, and your line's slope gave R = "+R.toFixed(2)+" ohm against the accepted "+sm.R+" ohm. The lesson: resistance is not one reading but the slope of a whole relation, and the wider your range, the firmer the slope."};
}
var KNOB={cx:104,cy:330,r:42};
function scene(b,sm,st){
  var s=EK.room("e11");
  s+=EK.meterAnalog({p:"e11",x:250,y:18,w:200,h:152,value:st.dV,max:15,
    label:"VOLTMETER",sub:"0-15 V · least count 0.1 V",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.meterAnalog({p:"e11",x:478,y:18,w:200,h:152,value:st.dI,max:1,
    label:"AMMETER",sub:"0-1 A · least count 0.01 A",
    fmt:function(v){return v.toFixed(1);}});
  s+=EK.counter({p:"e11",x:36,y:18,w:186,h:96,value:st.Vs.toFixed(1)+" V",
    label:"SUPPLY SETTING",sub:"Rheostat "+Math.round(st.rheo)+" Ω · 0-50 Ω"});
  s+=EK.board({p:"e11",x:238,y:196,w:452,h:104});
  s+=EK.resistor({p:"e11",x:420,y:244,w:120,label:sm.nameEn+" · R = ?"});
  s+=EK.cable({x1:150,y1:330,x2:320,y2:244,sag:16,col:"#a34a38"});
  s+=EK.cable({x1:520,y1:244,x2:640,y2:330,sag:16,col:"#3d4650"});
  s+=EK.rheostat({p:"e11",x:238,y:322,w:300,frac:st.rheo/50,
    label:"RHEOSTAT · DRAG THE WIPER"});
  s+=EK.psu({p:"e11",x:28,y:196,w:152,h:92,on:st.on,label:"DC SUPPLY"});
  s+=EK.knob({p:"e11",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*st.Vs/15,label:"DRAG: SUPPLY VOLTAGE",labelW:180});
  s+=EK.capturePad({p:"e11",x:566,y:322,w:124,h:48,
    label:st.on?"POWER: ON":"POWER: OFF",on:st.on});
  s+=EK.plate({p:"e11",x:566,y:378,w:124,text:"TAP TO SWITCH"});
  s+=EK.pads({p:"e11",minus:{x:438,y:406,w:52,h:44},plus:{x:566,y:406,w:52,h:44}});
  s+=EK.plate({p:"e11",x:438,y:456,w:180,text:"FINE STEP 0.5 V"});
  return s;
}
function setVs(b,v,api){
  var nv=Math.max(0,Math.min(15,Math.round(v/0.5)*0.5));
  if(nv===b.Vs)return;b.Vs=nv;api.paintAll();
}
var spec={
 n:11,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.Vs=0;b.rheo=25;b.on=false;},
 onSwitch:function(b){b.Vs=0;b.rheo=25;b.on=false;},
 sceneAria:function(){return T("مساحة عمل قانون أوم: اسحب بكرة المصدر وممسحة الريوستات بيدك، واقرأ الفولتميتر والأميتر التناظريين، واكتب القراءتين بنفسك عند التسجيل، وبدّل العينات من قائمة الهمبرجر",
  "The Ohm's law workspace: drag the supply knob and rheostat wiper by hand, read the analogue voltmeter and ammeter, type both readings yourself when recording, and switch samples from the hamburger menu");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Supply setting (V)","Rheostat (Ω)","Voltage V (V)","Current I (A)","V/I (Ω)","Status",""],
 tableIntroEn:function(){return ", your typed voltmeter and ammeter readings. At least six counted rows are required, including one at V at most 4 V and one at V at least 10 V; the slope of V against I is the resistance.";},
 graphIntroEn:function(){return " : voltage against current with the best-fit line through the origin";},
 graph:{prefix:"e11G",xAr:"التيار I (A)",xEn:"Current I (A)",
   yAr:"الجهد V (V)",yEn:"Voltage V (V)",xMin:0,xMax:0.9,yMin:0,yMax:15,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.Vs.toFixed(1),Math.round(r.rheo),
   r.V.toFixed(1),r.I.toFixed(2),r.I>0?(r.V/r.I).toFixed(1):"—"];},
 causeText:function(c){
   if(c==="repeat")return "repeated setting, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست قراءات محسوبة على الأقل منها واحدة عند جهد 4 V أو أقل وأخرى عند 10 V أو أكثر: قراءاتك المحسوبة الآن "+g.rows+" من 6.",
     "The extraction opens after at least six counted readings including one at V at most 4 V and one at V at least 10 V: your counted readings now are "+g.rows+" of 6.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("قراءات محسوبة ","Counted readings ")+g.rows+"/6",g.rows>=6],
   [T("قراءة واطية V ≤ 4 V","Low reading V ≤ 4 V"),g.low],
   [T("قراءة عالية V ≥ 10 V","High reading V ≥ 10 V"),g.high],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قراءات ","readings ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record reading";},
 readout:function(b,sm,st){return "Supply "+st.Vs.toFixed(1)+" V · Rheostat "
   +Math.round(st.rheo)+" Ω · "+(st.on?"ON":"OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: الخاصية كاملة والميل جاهز.","Step: the characteristic is complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل قراءات أخرى لتقوية الميل.","Open Graph and extraction and press Finish, or record more readings to strengthen the slope.");}
   else if(!st.on){step=T("الخطوة: المصدر مطفأ والعدادان عند الصفر.","Step: the supply is off and both meters stand at zero.");
     next=T("المس وسادة الطاقة لتشغيل المصدر، ثم اضبط البكرة والريوستات.","Tap the power pad to switch the supply on, then set the knob and rheostat.");}
   else{step=T("الخطوة: المصدر مضبوط على "+st.Vs.toFixed(1)+" V والريوستات "+Math.round(st.rheo)+" Ω، والإبرتان تستجيبان.","Step: the supply is set to "+st.Vs.toFixed(1)+" V with the rheostat at "+Math.round(st.rheo)+" ohm, and both needles respond.");
     next=T("اقرأ إبرتي الفولتميتر والأميتر وسجّل، واكتب القراءتين كما تراهما على التدريجين.","Read the voltmeter and ammeter needles and record, typing both readings as you see them on the scales.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المصدر من وسادة الطاقة، واسحب بكرته وممسحة الريوستات بيدك، واقرأ العدادين التناظريين واكتب قراءتيك بنفسك عند كل درجة.",
   "Switch the supply on from the power pad, drag its knob and the rheostat wiper by hand, read the two analogue meters and type your own readings at every setting.");},
 keypad:function(b,sm,st){
   if(!st.on||st.Vs<=0)return null;
   return[
    {title:"Voltmeter reading",unit:"V",min:0,max:15,
     hint:T("اقرأ إبرة الفولتميتر على تدريج 0-15 V لأقرب 0.1 V واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the voltmeter needle on the 0-15 V scale to the nearest 0.1 V and type it yourself; it is recorded as typed.")},
    {title:"Ammeter reading",unit:"A",min:0,max:1,
     hint:T("اقرأ إبرة الأميتر على تدريج 0-1 A لأقرب 0.01 A واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the ammeter needle on the 0-1 A scale to the nearest 0.01 A and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المصدر مطفأ فلا قراءة تُقاس. شغّل وسادة الطاقة أولًا.","Recording refused now: the supply is off, so there is no reading to measure. Switch the power pad on first.")};
   if(st.Vs<=0)return{refuse:T("التسجيل مرفوض الآن: جهد المصدر صفر. ارفع البكرة أولًا ثم اقرأ وسجّل.","Recording refused now: the supply voltage is zero. Raise the knob first, then read and record.")};
   var V=vals?vals[0]:st.dV,I=vals?vals[1]:st.dI;
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.Vs===st.Vs&&r.rheo===st.rheo;}))cause="repeat";
   return{row:{Vs:st.Vs,rheo:st.rheo,V:V,I:I,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت قراءتيك كما كتبتهما: V = "+row.V.toFixed(1)+" V و I = "+row.I.toFixed(2)+" A، وهي محسوبة في الميل. قراءات محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed readings: V = "+row.V.toFixed(1)+" V and I = "+row.I.toFixed(2)+" A, counted in the slope. Counted readings "+ex.gates.rows+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد من الميل: هذا الإعداد نفسه محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة. المطلوب: إعداد آخر بالبكرة أو الريوستات.",
     "You recorded the row but it is excluded from the slope: this same setting is already counted in your table and repeating it adds no new point. Required: another setting with the knob or rheostat.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var steps=[2,4,6,8,10,12,15];
   return[
    {title:"Supply voltage",options:steps.map(function(v){
       return{label:v.toFixed(1)+" V",on:st.Vs===v,
         sub:st.Vs===v?"Setting now":""};}).concat([
       {label:st.on?"Power ON":"Power OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===steps.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setVs(b,steps[i],api);api.snd("tap");}},
    {title:"Rheostat",options:[0,10,20,30,40,50].map(function(v){
       return{label:v+" Ω",on:Math.round(st.rheo)===v,
         sub:Math.round(st.rheo)===v?"Wiper now":""};}),
     pick:function(i){b.rheo=[0,10,20,30,40,50][i];api.paintAll();api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted readings "+ex.gates.rows+"/6",
      "Voltmeter 0-15 V · Ammeter 0-1 A"]}];
 },
 dragStart:function(b,sm,st,p){
   if(Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16){b._drag="knob";return true;}
   if(p.x>=238&&p.x<=538&&p.y>=310&&p.y<=410){b._drag="rheo";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="knob"){
     var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
     ang=Math.max(-135,Math.min(135,ang));
     setVs(b,(ang+135)/270*15,api);
   }else if(b._drag==="rheo"){
     b.rheo=Math.max(0,Math.min(50,Math.round((p.x-264)/248*50/5)*5));
     api.paintAll();
   }},
 tap:function(b,sm,st,p,api){
   if(p.x>=566&&p.x<=690&&p.y>=322&&p.y<=370){
     b.on=!b.on;api.paintAll();api.snd("tap");
     api.hint(b.on?T("شغّلت المصدر: الإبرتان تستجيبان الآن للبكرة والريوستات.","You switched the supply on: both needles now respond to the knob and rheostat.")
       :T("أطفأت المصدر: عادت الإبرتان إلى الصفر وقراءاتك محفوظة.","You switched the supply off: both needles returned to zero and your readings are kept."));
     return;}
   if(p.x>=438&&p.x<=490&&p.y>=406&&p.y<=450){setVs(b,b.Vs-0.5,api);return;}
   if(p.x>=566&&p.x<=618&&p.y>=406&&p.y<=450){setVs(b,b.Vs+0.5,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setVs(b,b.Vs+0.5,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setVs(b,b.Vs-0.5,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.V-b.V;});},
 reportRows:function(rows){return rows.map(function(r){return[r.Vs,r.rheo,r.V,r.I];});},
 reportCols:{Vs:["إعداد المصدر (V)","Supply setting (V)"],
   rheo:["الريوستات (Ω)","Rheostat (ohm)"],
   V:["الجهد V (V)","Voltage V (V)"],I:["التيار I (A)","Current I (A)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   Rext:+ex.R.toFixed(2)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
