/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 61 (the Wheatstone
   bridge, electricity retrofit, 2026-12-12). A null bench: ratio
   arms R1 and R2 set from stated values, a four-dial decade box
   R3 (0.1 ohm finest step) balanced by hand until the centre-zero
   galvanometer needle rests at its smallest deflection, the
   deflection being the real off-balance detector signal. At
   balance the student reads the decade dials and types R3 on
   the custom keypad; a wrong-but-plausible typed value is
   recorded as typed, only impossible values off the box are
   rejected. Recording away from balance (deflection above
   2 div) is refused by name. Aim: at least six balances at
   different ratio settings; R3 against R2/R1 is a straight line
   through the origin whose slope is the unknown Rx, compared
   with the accepted value. The balance point carries a small
   seeded offset per ratio. Three unknowns in the hamburger
   sample list. Workspace labels English; grading out of 100.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var SAMPLES=[
 {key:"a",Rx:47,nameAr:"المجهولة أ",nameEn:"Unknown A"},
 {key:"b",Rx:120,nameAr:"المجهولة ب",nameEn:"Unknown B"},
 {key:"c",Rx:330,nameAr:"المجهولة ج",nameEn:"Unknown C"}];
var RATIOS=[[100,100],[200,100],[100,200],[500,100],[100,500],
  [200,500],[500,200],[1000,200],[200,1000],[1000,500],[500,1000]];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var ri=b.ri==null?0:b.ri,R1=RATIOS[ri][0],R2=RATIOS[ri][1];
  var R3=b.R3==null?100:b.R3,on=!!b.on,key=b.key==null?true:b.key;
  var balance=sm.Rx*R2/R1*(1+sc("61bal|"+sm.key+"|"+R1+"|"+R2,0.002));
  var frac=(R3-balance)/Math.max(20,balance);
  var defl=(on&&key)?Math.max(-50,Math.min(50,frac*80)):0;
  return{ri:ri,R1:R1,R2:R2,R3:R3,on:on,key:key,balance:balance,defl:defl};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.R2/r.R1,y:r.R3};})
    .sort(function(a,b){return a.x-b.x;});
  var ratios={};counted.forEach(function(r){ratios[r.R1+"/"+r.R2]=1;});
  var gates={rows:counted.length,ratios:Object.keys(ratios).length};
  if(counted.length<6||gates.ratios<6)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var Rx=sxy/sxx,err=Math.abs(Rx-sm.Rx)/sm.Rx*100;
  var xrows=[
   ["ميل خط R3 ضد R2/R1 المار بالأصل","Slope of the R3 against R2/R1 line through the origin",
    "slope = "+Rx.toFixed(1)+" Ω"],
   ["التعويض: المجهولة هي الميل نفسه","Substituting: the unknown is the slope itself",
    "Rx = "+Rx.toFixed(1)+" Ω (accepted "+sm.Rx+" Ω, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:Rx,inter:0},Rx:Rx,err:err,xrows:xrows,
    result:{sym:"Rx",value:+Rx.toFixed(1),unit:"Ω",
      accepted:sm.Rx,errPct:err},
    explainAr:"وازنت القنطرة بيدك على علبة المقاومات حتى سكنت الإبرة عند أصغر انحراف، وكتبت قراءة العجلات بنفسك عند ست نسب مختلفة على الأقل، فاستقام رسم R3 ضد R2/R1 وخرجت المجهولة من ميله Rx = "+Rx.toFixed(1)+" Ω ضد المقبولة "+sm.Rx+" Ω. الدرس: طريقة الصفر لا تقيس التيار بل غيابه، ولهذا تتفوق على قراءة عداد مباشرة.",
    explainEn:"You balanced the bridge by hand on the decade box until the needle rested at its smallest deflection, and typed the dial reading yourself at at least six different ratios. The R3 against R2/R1 plot straightened and the unknown came from its slope as Rx = "+Rx.toFixed(1)+" ohm against the accepted "+sm.Rx+" ohm. The lesson: the null method measures not a current but its absence, which is why it beats a direct meter reading."};
}
function scene(b,sm,st){
  var s=EK.room("e61");
  s+=EK.galv({p:"e61",x:250,y:16,w:260,h:190,value:st.defl,max:50,
    label:"GALVANOMETER",sub:"Null detector · balance at 0 div"});
  s+=EK.counter({p:"e61",x:532,y:18,w:164,h:96,
    value:st.R1+" / "+st.R2,label:"RATIO ARMS R1 / R2",
    sub:"Supply 6 V stated"});
  s+=EK.counter({p:"e61",x:36,y:18,w:186,h:96,
    value:st.key?"KEY CLOSED":"KEY OPEN",label:"TAP KEY",
    sub:st.on?"Supply ON":"Supply OFF"});
  s+=EK.board({p:"e61",x:238,y:222,w:452,h:104});
  s+=EK.resistor({p:"e61",x:300,y:248,w:96,label:"R1 "+st.R1+" Ω"});
  s+=EK.resistor({p:"e61",x:540,y:248,w:96,label:"R2 "+st.R2+" Ω"});
  s+=EK.resistor({p:"e61",x:420,y:288,w:96,label:sm.nameEn+" Rx = ?"});
  s+=EK.decade({p:"e61",x:238,y:340,w:300,h:110,value:st.R3,
    label:"DECADE BOX R3 · OHM"});
  s+=EK.psu({p:"e61",x:28,y:196,w:152,h:92,on:st.on,label:"DC SUPPLY 6 V"});
  s+=EK.capturePad({p:"e61",x:554,y:340,w:136,h:50,
    label:st.key?"KEY: CLOSED":"KEY: OPEN",on:st.key});
  s+=EK.capturePad({p:"e61",x:554,y:402,w:136,h:50,
    label:st.on?"SUPPLY: ON":"SUPPLY: OFF",on:st.on});
  s+=EK.pads({p:"e61",minus:{x:36,y:330,w:52,h:44},plus:{x:128,y:330,w:52,h:44}});
  s+=EK.plate({p:"e61",x:28,y:382,w:160,text:"R3 FINE STEP 0.1 Ω"});
  s+=EK.plate({p:"e61",x:254,y:456,w:268,text:"BALANCE THE NEEDLE · TYPE R3 DIALS"});
  return s;
}
function setR3(b,v,api){
  var nv=Math.max(0,Math.min(999.9,Math.round(v*10)/10));
  if(nv===b.R3)return;b.R3=nv;api.paintAll();
}
var spec={
 n:61,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.ri=0;b.R3=100;b.on=false;b.key=true;},
 onSwitch:function(b){b.ri=0;b.R3=100;b.on=false;b.key=true;},
 sceneAria:function(){return T("مساحة عمل قنطرة ويتستون: اختر ذراعي النسبة، ووازِن علبة المقاومات بيدك حتى تسكن إبرة الجلفانومتر عند الصفر، واقرأ العجلات واكتب R3 بنفسك",
  "The Wheatstone bridge workspace: choose the ratio arms, balance the decade box by hand until the galvanometer needle rests at zero, read the dials and type R3 yourself");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","R1 (Ω)","R2 (Ω)","R2/R1","R3 typed (Ω)","Rx of row (Ω)","Status",""],
 tableIntroEn:function(){return ", your typed decade readings at balance. At least six balances at different ratio settings; the slope of R3 against R2/R1 is Rx.";},
 graphIntroEn:function(){return " : decade resistance against arm ratio with the best-fit line";},
 graph:{prefix:"e61G",xAr:"نسبة الذراعين R2/R1",xEn:"Arm ratio R2/R1",
   yAr:"مقاومة العلبة R3 (Ω)",yEn:"Decade resistance R3 (Ω)",
   xMin:0,xMax:5.5,yMin:0,yMax:1700,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.R1,r.R2,(r.R2/r.R1).toFixed(2),
   r.R3.toFixed(1),(r.R3*r.R1/r.R2).toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return "repeated ratio, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست موازنات محسوبة على الأقل عند ست نسب مختلفة: موازناتك الآن "+g.rows+" من 6.",
     "The extraction opens after at least six counted balances at six different ratios: your balances now are "+g.rows+" of 6.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("موازنات محسوبة ","Counted balances ")+g.rows+"/6",g.rows>=6],
   [T("نسب مختلفة ","Different ratios ")+g.ratios+"/6",g.ratios>=6],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("موازنات ","balances ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record balance";},
 readout:function(b,sm,st){return "R1/R2 = "+st.R1+"/"+st.R2
   +" · R3 dials "+st.R3+" Ω";},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: موازناتك كاملة والميل جاهز.","Step: your balances are complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.on){step=T("الخطوة: مصدر القنطرة مطفأ.","Step: the bridge supply is off.");
     next=T("شغّله وأغلق مفتاح اللمس لترى انحراف الإبرة.","Switch it on and close the tap key to see the needle deflection.");}
   else if(!st.key){step=T("الخطوة: مفتاح اللمس مفتوح فلا تيار كاشف.","Step: the tap key is open, so there is no detector current.");
     next=T("أغلق المفتاح ثم وازِن العلبة نحو صفر الإبرة.","Close the key, then balance the box toward needle zero.");}
   else{step=T("الخطوة: النسبة "+st.R1+"/"+st.R2+" والإبرة تنحرف "+Math.abs(st.defl).toFixed(0)+" قسمًا عن الصفر.","Step: the ratio is "+st.R1+"/"+st.R2+" and the needle stands "+Math.abs(st.defl).toFixed(0)+" divisions from zero.");
     next=T("حرّك عجلات العلبة بخطوات دقيقة حتى أصغر انحراف، ثم سجّل واكتب قراءة العجلات بنفسك.","Move the decade dials in fine steps to the smallest deflection, then record and type the dial reading yourself.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المصدر وأغلق المفتاح، ووازِن علبة المقاومات حتى تسكن الإبرة عند الصفر، كاتبًا قراءة العجلات بنفسك عند ست نسب مختلفة.",
   "Switch the supply on, close the key, and balance the decade box until the needle rests at zero, typing the dial reading yourself at six different ratios.");},
 keypad:function(b,sm,st){
   if(!st.on||!st.key||Math.abs(st.defl)>2)return null;
   return[{title:"Decade box reading R3",unit:"Ω",min:0,max:999.9,
     hint:T("اقرأ عجلات علبة المقاومات الأربع لأقرب 0.1 Ω واكتب قيمة R3 بنفسك؛ تتسجل كما كتبتها.","Read the four decade dials to the nearest 0.1 ohm and type the R3 value yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: مصدر القنطرة مطفأ فلا انحراف يُوازَن. شغّله أولًا.","Recording refused now: the bridge supply is off, so there is no deflection to balance. Switch it on first.")};
   if(!st.key)return{refuse:T("التسجيل مرفوض الآن: مفتاح اللمس مفتوح ففرع الكاشف مقطوع. أغلقه أولًا.","Recording refused now: the tap key is open, so the detector branch is cut. Close it first.")};
   if(Math.abs(st.defl)>2)return{refuse:T("التسجيل مرفوض الآن: الإبرة بعيدة عن الصفر بمقدار "+Math.abs(st.defl).toFixed(0)+" قسمًا فالقنطرة غير متوازنة. حرّك العجلات حتى أصغر انحراف ثم سجّل.","Recording refused now: the needle stands "+Math.abs(st.defl).toFixed(0)+" divisions from zero, so the bridge is not balanced. Move the dials to the smallest deflection, then record.")};
   var R3=vals?vals[0]:st.R3,cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.R1===st.R1&&r.R2===st.R2;}))cause="repeat";
   return{row:{R1:st.R1,R2:st.R2,R3:R3,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت موازنتك عند نسبة "+row.R1+"/"+row.R2+" وقراءة عجلاتك المكتوبة R3 = "+row.R3+" Ω. محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your balance at ratio "+row.R1+"/"+row.R2+" with your typed dial reading R3 = "+row.R3+" ohm. Counted "+ex.gates.rows+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: هذه النسبة محسوبة من قبل. المطلوب: نسبة ذراعين أخرى.",
     "You recorded the row but it is excluded: this ratio is already counted. Required: another arm ratio.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Ratio arms R1 / R2",options:RATIOS.map(function(r,i){
       return{label:r[0]+" / "+r[1]+" Ω",on:st.ri===i,
         sub:st.ri===i?"Ratio now":""};}),
     pick:function(i){b.ri=i;api.paintAll();api.snd("tap");}},
    {title:"Decade box R3",options:[10,50,100,200,500,900].map(function(v){
       return{label:v+" Ω",on:st.R3===v,sub:st.R3===v?"Dials now":""};})
       .concat([{label:st.on?"Supply ON":"Supply OFF",on:st.on,sub:"Tap to switch"},
                {label:st.key?"Key CLOSED":"Key OPEN",on:st.key,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===7){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       if(i===8){b.key=!b.key;api.paintAll();api.snd("tap");return;}
       setR3(b,[10,50,100,200,500,900][i],api);api.snd("tap");}},
    {title:"Unknown in use",lines:[sm.nameEn,
      "Counted balances "+ex.gates.rows+"/6"]}];
 },
 dragStart:function(b,sm,st,p){
   return p.x>=238&&p.x<=538&&p.y>=340&&p.y<=450;},
 dragMove:function(b,sm,st,p,api){
   setR3(b,(p.x-238)/300*1000,api);},
 tap:function(b,sm,st,p,api){
   if(p.x>=554&&p.x<=690&&p.y>=340&&p.y<=390){
     b.key=!b.key;api.paintAll();api.snd("tap");return;}
   if(p.x>=554&&p.x<=690&&p.y>=402&&p.y<=452){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=36&&p.x<=88&&p.y>=330&&p.y<=374){setR3(b,b.R3-0.1,api);return;}
   if(p.x>=128&&p.x<=180&&p.y>=330&&p.y<=374){setR3(b,b.R3+0.1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setR3(b,b.R3+0.1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setR3(b,b.R3-0.1,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){
   return a.R2/a.R1-b.R2/b.R1;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.R1,r.R2,r.R3];});},
 reportCols:{R1:["R1 (Ω)","R1 (ohm)"],R2:["R2 (Ω)","R2 (ohm)"],
   R3:["R3 المكتوبة (Ω)","R3 typed (ohm)"]},
 meta:function(sm,ex){return{unknown:sm.key,counted:ex.gates.rows,
   RxExt:+ex.Rx.toFixed(1)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
