/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 77 (electrical
   conductivity of solutions, electricity retrofit, 2026-12-12).
   The student calibrates a conductivity cell in a certified
   0.01 M KCl standard of stated conductivity 0.1413 S/m at
   25 C, typing the resistance meter and thermometer readings,
   so the cell constant K = kappa R comes from their own
   readings. Then KCl solutions prepared by dilution from a
   stated 0.100 M stock are measured the same way at at least
   six concentrations; kappa = K/R corrected to 25 C, and the
   molar conductivity Lambda = 10 kappa/c plotted against
   sqrt(c) is a straight line (Kohlrausch) whose intercept is
   Lambda0, compared with the accepted 149.9 S cm2/mol.
   Wrong-but-plausible typed readings are recorded as typed;
   only impossible values outside an instrument range are
   rejected. Meters carry seeded scatter at granularity.
   Three cells in the hamburger sample list. Workspace labels
   English; grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var KSTD=0.1413,L0=149.9,KOHL=70;
var SAMPLES=[
 {key:"a",K:50,nameAr:"الخلية أ",nameEn:"Cell A"},
 {key:"b",K:100,nameAr:"الخلية ب",nameEn:"Cell B"},
 {key:"c",K:200,nameAr:"الخلية ج",nameEn:"Cell C"}];
var CONCS=[0.002,0.005,0.01,0.02,0.04,0.06,0.08,0.1];
function kappaTrue(c,T){
  var lam=L0-KOHL*Math.sqrt(c);
  return lam*c/10*(1+0.02*(T-25));}
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var stage=b.stage||"cal"; /* cal | measure */
  var c=b.c==null?0.005:b.c;
  var T=Math.round((24.5+sc("77t|"+sm.key+"|"+stage+"|"+c,0.5))*10)/10;
  var kap=stage==="cal"?KSTD*(1+0.02*(T-25)):kappaTrue(c,T);
  var Rtrue=sm.K/kap;
  var dR=Math.max(0.1,Math.round(Rtrue*(1+sc("77r|"+sm.key+"|"+stage+"|"+c,0.0015))*10)/10);
  return{stage:stage,c:c,T:T,Rtrue:Rtrue,dR:dR,dT:T};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var cal=counted.filter(function(r){return r.kind==="cal";});
  var meas=counted.filter(function(r){return r.kind==="meas";});
  var Kcell=cal.length?KSTD*(1+0.02*(cal[cal.length-1].T-25))
    *cal[cal.length-1].R:0;
  var pts=meas.map(function(r){
    var kap=Kcell/r.R/(1+0.02*(r.T-25));
    r.kap=kap;r.lam=10*kap/r.c;
    return{x:Math.sqrt(r.c),y:10*kap/r.c,c:r.c,kap:kap};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={cal:cal.length,meas:meas.length};
  if(!cal.length||meas.length<6)
    return{ok:false,pts:pts,excluded:excluded,gates:gates,Kcell:Kcell};
  var n=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var d=n*sxx-sx*sx,slope=(n*sxy-sx*sy)/d,inter=(sy-slope*sx)/n;
  var err=Math.abs(inter-L0)/L0*100;
  var xrows=[
   ["ثابت الخلية من معايرتك","Cell constant from your calibration",
    "K = κR = "+Kcell.toFixed(1)+" /m"],
   ["ميل خط Λ ضد √c","Slope of the Lambda against sqrt(c) line",
    "slope = "+slope.toFixed(1)+" S·cm²/mol per sqrt(mol/L)"],
   ["التعويض: Λ0 من قطع الخط","Substituting: Lambda0 from the line intercept",
    "Λ0 = "+inter.toFixed(1)+" S·cm²/mol (accepted "+L0+", deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,Kcell:Kcell,
    fit:{slope:slope,inter:inter},L0ext:inter,err:err,xrows:xrows,
    result:{sym:"Λ0",value:+inter.toFixed(1),unit:"S·cm²/mol",
      accepted:L0,errPct:err},
    explainAr:"عايرت الخلية في محلول قياسي معلوم التوصيلية وكتبت قراءتي المقاومة والحرارة بنفسك، ثم قست ستة تخفيفات على الأقل، فاستقام رسم Λ ضد √c وخرجت التوصيلية المولارية عند التخفيف اللانهائي من قطعه Λ0 = "+inter.toFixed(1)+" S·cm²/mol ضد المقبولة "+L0+". الدرس: قانون كولراوش يقول إن التخفيف يحرر الأيونات من تجاذبها، والخط المستقيم يمدّ القياس إلى حيث لا يمكن القياس مباشرة.",
    explainEn:"You calibrated the cell in a standard of known conductivity, typing the resistance and temperature readings yourself, then measured at least six dilutions. The Lambda against sqrt(c) plot straightened and the molar conductivity at infinite dilution came from its intercept as Lambda0 = "+inter.toFixed(1)+" S cm2/mol against the accepted "+L0+". The lesson: Kohlrausch's law says dilution frees the ions from their mutual attraction, and the straight line extends the measurement to where it cannot be made directly."};
}
function scene(b,sm,st){
  var s=EK.room("e77");
  s+=EK.counter({p:"e77",x:250,y:18,w:210,h:110,
    value:st.dR.toFixed(1)+" Ω",label:"RESISTANCE METER",
    sub:"Cell in solution · least count 0.1 Ω"});
  s+=EK.thermo({p:"e77",x:540,y:14,h:150,tempC:st.dT,min:15,max:35});
  s+=EK.plate({p:"e77",x:492,y:170,w:180,text:"THERMOMETER · °C"});
  s+=EK.counter({p:"e77",x:36,y:18,w:186,h:96,
    value:st.stage==="cal"?"0.01 M KCl":st.c.toFixed(3)+" M",
    label:st.stage==="cal"?"STANDARD SOLUTION":"SOLUTION CONCENTRATION",
    sub:st.stage==="cal"?"κ = 0.1413 S/m stated":"From 0.100 M stock stated"});
  s+=EK.board({p:"e77",x:238,y:222,w:452,h:118});
  s+=EK.beaker({p:"e77",x:400,y:238,w:130,h:92,frac:0.7});
  s+='<rect x="436" y="222" width="12" height="84" rx="4" fill="url(#e77-anod)" stroke="#0b0e11"/>'
    +'<rect x="482" y="222" width="12" height="84" rx="4" fill="url(#e77-anod)" stroke="#0b0e11"/>'
    +'<line x1="442" y1="222" x2="442" y2="196" stroke="#9fb0bd" stroke-width="3"/>'
    +'<line x1="488" y1="222" x2="488" y2="196" stroke="#9fb0bd" stroke-width="3"/>';
  s+=EK.plate({p:"e77",x:354,y:346,w:220,
    text:sm.nameEn.toUpperCase()+" · CONDUCTIVITY CELL"});
  s+=EK.psu({p:"e77",x:28,y:196,w:152,h:92,on:true,label:"AC BRIDGE"});
  s+=EK.capturePad({p:"e77",x:250,y:386,w:200,h:50,
    label:"1 CALIBRATE CELL",on:st.stage==="cal"});
  s+=EK.capturePad({p:"e77",x:462,y:386,w:200,h:50,
    label:"2 MEASURE SOLUTIONS",on:st.stage==="measure"});
  s+=EK.plate({p:"e77",x:354,y:446,w:220,
    text:"TYPE R AND T AS YOU READ THEM"});
  return s;
}
var spec={
 n:77,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.stage="cal";b.c=0.005;},
 onSwitch:function(b){b.stage="cal";b.c=0.005;},
 sceneAria:function(){return T("مساحة عمل التوصيلية: عاير الخلية في المحلول القياسي ثم قس تخفيفات كلوريد البوتاسيوم، كاتبًا قراءتي المقاومة والحرارة بنفسك في كل مرة",
  "The conductivity workspace: calibrate the cell in the standard solution, then measure the potassium chloride dilutions, typing the resistance and temperature readings yourself each time");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Solution","c (mol/L)","R typed (Ω)","T typed (°C)","κ (S/m)","Λ (S·cm²/mol)","Status",""],
 tableIntroEn:function(){return ", your typed resistance and temperature readings. One calibration row, then at least six solution rows.";},
 graphIntroEn:function(){return " : molar conductivity against square root of concentration";},
 graph:{prefix:"e77G",xAr:"√c (√(mol/L))",xEn:"sqrt(c) (sqrt(mol/L))",
   yAr:"Λ (S·cm²/mol)",yEn:"Lambda (S·cm²/mol)",
   xMin:0,xMax:0.36,yMin:110,yMax:160,
   xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){
   return[i+1,r.kind==="cal"?"Standard":"KCl",
     r.kind==="cal"?"0.010":r.c.toFixed(3),r.R,r.T.toFixed(1),
     r.kap!=null?r.kap.toFixed(4):"—",
     r.lam!=null?r.lam.toFixed(1):"—"];},
 causeText:function(c){
   if(c==="repeat")return "repeated concentration, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد صف معايرة واحد وستة محاليل محسوبة على الأقل: معايرة "+g.cal+" من 1 ومحاليل "+g.meas+" من 6.",
     "The extraction opens after one calibration row and at least six counted solutions: calibration "+g.cal+" of 1 and solutions "+g.meas+" of 6.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("معايرة الخلية ","Cell calibration ")+g.cal+"/1",g.cal>=1],
   [T("محاليل محسوبة ","Counted solutions ")+g.meas+"/6",g.meas>=6],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("محاليل ","solutions ")+ex.gates.meas+"/6";},
 recLabel:function(b,sm,st){
   return st.stage==="cal"?"Record calibration":"Record solution";},
 readout:function(b,sm,st){return st.stage==="cal"
   ?"Standard 0.01 M KCl":"c = "+st.c.toFixed(3)+" mol/L";},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: المعايرة والمحاليل كاملة والخط جاهز.","Step: the calibration and solutions are complete and the line is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(st.stage==="cal"){step=T("الخطوة: الخلية في المحلول القياسي 0.01 M KCl.","Step: the cell stands in the 0.01 M KCl standard.");
     next=T("اقرأ عداد المقاومة والترمومتر وسجّل واكتب القراءتين بنفسك لمعايرة ثابت الخلية.","Read the resistance meter and thermometer, record and type both readings yourself to calibrate the cell constant.");}
   else{step=T("الخطوة: الخلية في محلول تركيزه "+st.c.toFixed(3)+" M.","Step: the cell stands in a solution of concentration "+st.c.toFixed(3)+" M.");
     next=T("اشطف الخلية بالماء المقطر بين المحاليل، واقرأ العدادين وسجّل واكتب قراءتيك.","Rinse the cell with distilled water between solutions, read both instruments, record and type your readings.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محاليل "," rows · solutions ")+ex.gates.meas+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("عاير الخلية في القياسي أولًا كاتبًا المقاومة والحرارة بنفسك، ثم قس ستة تخفيفات على الأقل بالطريقة نفسها.",
   "Calibrate the cell in the standard first, typing the resistance and temperature yourself, then measure at least six dilutions the same way.");},
 keypad:function(){
   return[
    {title:"Resistance reading",unit:"Ω",min:1,max:20000,
     hint:T("اقرأ عداد المقاومة لأقرب 0.1 Ω واكتبه بنفسك؛ يتسجل كما كتبته.","Read the resistance meter to the nearest 0.1 ohm and type it yourself; it is recorded as typed.")},
    {title:"Thermometer reading",unit:"°C",min:10,max:40,
     hint:T("اقرأ الترمومتر لأقرب 0.1 درجة واكتبه بنفسك.","Read the thermometer to the nearest 0.1 degree and type it yourself.")}];},
 record:function(b,sm,st,api,vals){
   var R=vals?vals[0]:st.dR,Tv=vals?vals[1]:st.dT;
   if(st.stage==="cal"){
     b.stage="measure";
     return{row:{kind:"cal",c:0.01,R:R,T:Tv,counted:true,cause:null}};
   }
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.kind==="meas"&&r.c===st.c;}))cause="repeat";
   return{row:{kind:"meas",c:st.c,R:R,T:Tv,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return row.kind==="cal"
     ?T("سجّلت معايرتك بمقاومتك وحرارتك المكتوبتين؛ ثابت الخلية يُحسب منهما. انتقل الآن للمحاليل.",
       "You recorded your calibration with your typed resistance and temperature; the cell constant is computed from them. Move to the solutions now.")
     :T("سجّلت محلول "+row.c.toFixed(3)+" M بمقاومتك وحرارتك المكتوبتين. محاليل محسوبة "+ex.gates.meas+" من 6.",
       "You recorded the "+row.c.toFixed(3)+" M solution with your typed resistance and temperature. Counted solutions "+ex.gates.meas+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: هذا التركيز محسوب من قبل. المطلوب: تخفيف آخر.",
     "You recorded the row but it is excluded: this concentration is already counted. Required: another dilution.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Stage",options:[
       {label:"1 Calibrate in standard",on:st.stage==="cal",sub:ex.gates.cal+"/1"},
       {label:"2 Measure solutions",on:st.stage==="measure",sub:ex.gates.meas+"/6"}],
     pick:function(i){b.stage=i===0?"cal":"measure";
       api.paintAll();api.snd("tap");}},
    {title:"Concentration (mol/L)",options:CONCS.map(function(v){
       return{label:v.toFixed(3)+" M",on:st.c===v,
         sub:st.c===v?"Solution now":""};}),
     pick:function(i){b.c=CONCS[i];b.stage="measure";
       api.paintAll();api.snd("tap");}},
    {title:"Cell in use",lines:[sm.nameEn,
      "Counted solutions "+ex.gates.meas+"/6"]}];
 },
 tap:function(b,sm,st,p,api){
   if(p.y>=386&&p.y<=436){
     if(p.x>=250&&p.x<=450){b.stage="cal";api.paintAll();api.snd("tap");return;}
     if(p.x>=462&&p.x<=662){b.stage="measure";api.paintAll();api.snd("tap");return;}
   }},
 sortRows:function(rows){rows.sort(function(a,b){
   return (a.kind===b.kind?a.c-b.c:(a.kind==="cal"?-1:1));});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.kind,r.c,r.R,r.T];});},
 reportCols:{kind:["النوع","Kind"],c:["التركيز (mol/L)","Concentration (mol/L)"],
   R:["المقاومة (Ω)","Resistance (ohm)"],T:["الحرارة (°C)","Temperature (C)"]},
 meta:function(sm,ex){return{cell:sm.key,meas:ex.gates.meas,
   Kcell:+ex.Kcell.toFixed(1),L0ext:+ex.L0ext.toFixed(1)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
