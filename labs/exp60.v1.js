/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 60 (quantum
   entanglement, the CHSH Bell test, modern physics retrofit,
   2026-12-12). Three entangled-pair sources with hidden
   visibilities 0.95, 0.90 and 0.85 between two polarizer
   stations. The student switches the source on, sets the
   analyser angles by hand at the eight stated CHSH settings
   (A at 0 and 45 degrees, B at 22.5 and 67.5 degrees, each
   with its perpendicular), reads the coincidence counter
   display over the stated 20 s interval and types the count
   on the custom keypad; wrong-but-plausible typed values are
   recorded as typed, impossible values outside the counter
   range are rejected by name. Displayed counts carry seeded
   Poisson-like scatter of amplitude 0.8 sqrt(mean). Aim: all sixteen settings counted; the
   four correlation values from the student's own counts give
   the CHSH combination S against the classical bound 2,
   compared with the accepted S at extraction. Samples in
   the hamburger menu only. Workspace labels English in both
   modes. Grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var SETTINGS=[
 {a:0,b:22.5},{a:0,b:112.5},{a:90,b:22.5},{a:90,b:112.5},
 {a:0,b:67.5},{a:0,b:157.5},{a:90,b:67.5},{a:90,b:157.5},
 {a:45,b:22.5},{a:45,b:112.5},{a:135,b:22.5},{a:135,b:112.5},
 {a:45,b:67.5},{a:45,b:157.5},{a:135,b:67.5},{a:135,b:157.5}];
/* 16 settings: four (a,b) pairs, each with both perpendiculars,
   so every correlation E uses four counted coincidence rows. */
var SAMPLES=[
 {key:"a",V:0.95,nameAr:"مصدر أ",nameEn:"Source A"},
 {key:"b",V:0.90,nameAr:"مصدر ب",nameEn:"Source B"},
 {key:"c",V:0.85,nameAr:"مصدر ج",nameEn:"Source C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function meanCount(sm,s){
  return 2000*(1+sm.V*Math.cos(2*(s.a-s.b)*Math.PI/180))/2;
}
function state(b,sm){
  var ix=b.setting==null?0:b.setting,on=!!b.on;
  var s=SETTINGS[ix],mean=meanCount(sm,s);
  var disp=Math.max(0,Math.round(mean+sc("60n|"+sm.key+"|"+ix,Math.sqrt(mean)*0.8)));
  return{ix:ix,s:s,on:on,mean:mean,disp:on?disp:0};
}
function corr(rows,a,b){
  function get(aa,bb){
    var r=rows.filter(function(x){return x.a===aa&&x.b===bb;})[0];
    return r?r.N:null;
  }
  var pp=get(a,b),pm=get(a,b+90),mp=get(a+90,b),mm=get(a+90,b+90);
  if(pp==null||pm==null||mp==null||mm==null)return null;
  return (pp+mm-pm-mp)/(pp+mm+pm+mp);
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var E1=corr(counted,0,22.5),E2=corr(counted,0,67.5),
      E3=corr(counted,45,22.5),E4=corr(counted,45,67.5);
  var Es=[E1,E2,E3,E4];
  var gates={rows:counted.length,
    pairs:Es.filter(function(e){return e!=null;}).length};
  var pts=[];
  [[0,22.5,E1],[0,67.5,E2],[45,22.5,E3],[45,67.5,E4]].forEach(function(t){
    if(t[2]!=null)pts.push({x:t[0]-t[1],y:t[2]});
  });
  if(counted.length<16||gates.pairs<4)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var S=Math.abs(E1-E2+E3+E4);
  var accepted=2*Math.SQRT2*sm.V;
  var err=Math.abs(S-accepted)/accepted*100;
  var xrows=[
   ["قيم الارتباط الأربع من عدّاتك","The four correlation values from your own counts",
    "E = "+Es.map(function(e){return e.toFixed(3);}).join(", ")],
   ["ميل الرؤية: S مقسومًا على الحد الكمي","Visibility slope: S divided by the quantum limit",
    "slope = S/(2 sqrt2) = "+(S/(2*Math.SQRT2)).toFixed(3)],
   ["التعويض: تركيبة CHSH ضد الحد الكلاسيكي","Substituting: the CHSH combination against the classical bound",
    "S = "+S.toFixed(3)+" (classical bound 2, accepted "+accepted.toFixed(3)+", deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:null,S:S,err:err,xrows:xrows,
    result:{sym:"S",value:+S.toFixed(3),unit:"",accepted:+accepted.toFixed(3),errPct:err},
    explainAr:"شغّلت مصدر الأزواج المتشابكة وضبطت زوايا المحللين بيدك عند الإعدادات الستة عشر وقرأت عداد التوافق وكتبت العدّات بنفسك، فخرجت قيم الارتباط الأربع من عدّاتك وتركيبة CHSH عند S = "+S.toFixed(3)+" فوق الحد الكلاسيكي 2 وقرب المقبولة "+accepted.toFixed(3)+". الدرس: لا نظرية متغيرات خفية محلية تفسر ارتباطات بهذه القوة؛ التشابك حقيقي وقابل للقياس.",
    explainEn:"You switched the entangled-pair source on, set the analyser angles by hand at the sixteen settings, read the coincidence counter and typed the counts yourself, and the four correlation values from your own counts gave the CHSH combination S = "+S.toFixed(3)+", above the classical bound 2 and near the accepted "+accepted.toFixed(3)+". The lesson: no local hidden-variable theory explains correlations this strong; entanglement is real and measurable."};
}
function scene(b,sm,st){
  var s=EK.room("m60");
  s+=EK.counter({p:"m60",x:252,y:16,w:196,h:92,
    value:st.s.a+"° / "+st.s.b+"°",label:"ANALYSER A / B",
    sub:"Degrees · CHSH settings"});
  s+=EK.counter({p:"m60",x:472,y:16,w:196,h:92,
    value:st.on?String(st.disp):"—",label:"COINCIDENCES · 20 s",
    sub:"Counter display"});
  s+=EK.counter({p:"m60",x:30,y:16,w:196,h:92,
    value:sm.nameEn,label:"ENTANGLED SOURCE",sub:"Visibility V = ?"});
  s+=MK.polarizer({p:"m60",cx:150,cy:300,r:92,angle:st.s.a,label:"STATION A · ANALYSER"});
  s+=MK.polarizer({p:"m60",cx:570,cy:300,r:92,angle:st.s.b,label:"STATION B · ANALYSER"});
  s+=EK.board({p:"m60",x:300,y:262,w:120,h:76});
  s+=EK.plate({p:"m60",x:292,y:348,w:136,text:"ENTANGLED PAIRS"});
  if(st.on){
    s+='<line x1="242" y1="300" x2="300" y2="300" stroke="#7dd3fc" stroke-width="2.4" opacity="0.7"/>'
    +'<line x1="420" y1="300" x2="478" y2="300" stroke="#7dd3fc" stroke-width="2.4" opacity="0.7"/>'
    +'<circle cx="360" cy="300" r="16" fill="url(#m60-glow)"/>';
  }
  s+=EK.capturePad({p:"m60",x:300,y:404,w:120,h:46,
    label:st.on?"SOURCE: ON":"SOURCE: OFF",on:st.on});
  s+=EK.plate({p:"m60",x:292,y:458,w:136,text:"TAP TO SWITCH"});
  return s;
}
var spec={
 n:60,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.setting=0;b.on=false;},
 onSwitch:function(b){b.setting=0;b.on=false;},
 sceneAria:function(){return T("مساحة عمل التشابك الكمي: اضبط زوايا المحللين عند إعدادات CHSH، واقرأ عداد التوافق واكتب العدّة بنفسك عند التسجيل",
  "The entanglement workspace: set the analyser angles at the CHSH settings, read the coincidence counter and type the count yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","A (deg)","B (deg)","Coincidences N (20 s)","Status",""],
 tableIntroEn:function(){return ", your typed coincidence counts. All sixteen CHSH settings counted are required; the four correlations give S against the classical bound 2.";},
 graphIntroEn:function(){return " : correlation E against relative analyser angle";},
 graph:{prefix:"m60G",xAr:"Relative angle a - b (deg)",xEn:"Relative angle a - b (deg)",
   yAr:"Correlation E",yEn:"Correlation E",
   xMin:-75,xMax:30,yMin:-1,yMax:1,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);}},
 rowCells:function(r,i){return[i+1,r.a,r.b,r.N];},
 causeText:function(c){
   if(c==="repeat")return "repeated setting, already counted";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد الإعدادات الستة عشر محسوبة كلها: إعداداتك المحسوبة الآن "+ex.gates.rows+" من 16.",
     "The extraction opens after all sixteen settings are counted: your counted settings now are "+ex.gates.rows+" of 16.");},
 gatesList:function(ex){return[
   [T("إعدادات محسوبة ","Counted settings ")+ex.gates.rows+"/16",ex.gates.rows>=16],
   [T("قيم ارتباط كاملة ","Complete correlations ")+ex.gates.pairs+"/4",ex.gates.pairs>=4],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("إعدادات ","settings ")+ex.gates.rows+"/16";},
 recLabel:function(){return "Record count";},
 readout:function(b,sm,st){return "A "+st.s.a+" deg · B "+st.s.b
   +" deg · "+(st.on?"SOURCE ON":"SOURCE OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: إعدادات CHSH كاملة وقيمة S جاهزة.","Step: the CHSH settings are complete and S is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.on){step=T("الخطوة: مصدر الأزواج المتشابكة مطفأ.","Step: the entangled-pair source is off.");
     next=T("المس وسادة المصدر لتشغيله، ثم اضبط إعداد المحللين من القائمة.","Tap the source pad to switch it on, then set the analyser setting from the menu.");}
   else{step=T("الخطوة: الأزواج المتشابكة تصل المحطتين والعداد يعد التوافقات.","Step: entangled pairs reach both stations and the counter counts coincidences.");
     next=T("اقرأ عدّة التوافق على الشاشة وسجّل واكتبها كما تراها، ثم انتقل للإعداد التالي.","Read the coincidence count on the display, record and type it as you see it, then move to the next setting.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/16.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل مصدر الأزواج المتشابكة، واضبط إعدادات المحللين الستة عشر بيدك، واقرأ عداد التوافق واكتب العدّة بنفسك عند كل إعداد.",
   "Switch the entangled-pair source on, set the sixteen analyser settings by hand, read the coincidence counter and type the count yourself at every setting.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[{title:"Coincidence count",unit:"counts",min:0,max:5000,
     hint:T("اقرأ عدّة التوافق على شاشة العداد لفترة 20 s واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the coincidence count on the counter display for the 20 s interval and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المصدر مطفأ فلا أزواج تُعد. شغّل وسادة المصدر أولًا.","Recording refused now: the source is off, so there are no pairs to count. Switch the source pad on first.")};
   var N=vals?vals[0]:st.disp,cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.ix===st.ix;}))cause="repeat";
   var row={ix:st.ix,a:st.s.a,b:st.s.b,N:N,counted:!cause,cause:cause};
   if(!cause&&b.setting<SETTINGS.length-1)b.setting=st.ix+1;
   return{row:row};
 },
 countedText:function(row,ex){
   return T("سجّلت العدّة كما كتبتها: "+row.N+" توافقًا عند A = "+row.a+" و B = "+row.b+"، وهي محسوبة في الارتباطات. إعدادات محسوبة "+ex.gates.rows+" من 16.",
     "You recorded your typed count: "+row.N+" coincidences at A = "+row.a+" and B = "+row.b+", counted in the correlations. Counted settings "+ex.gates.rows+" of 16.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد من الارتباطات: هذا الإعداد محسوب في جدولك من قبل. المطلوب: إعداد آخر.",
     "You recorded the row but it is excluded from the correlations: this setting is already counted in your table. Required: another setting.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Analyser setting",options:SETTINGS.map(function(s,i){
       return{label:"A "+s.a+" · B "+s.b,on:st.ix===i,
         sub:st.ix===i?"Setting now":""};}).concat([
       {label:st.on?"Source ON":"Source OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===SETTINGS.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       b.setting=i;api.paintAll();api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted settings "+ex.gates.rows+"/16",
      "Classical bound S = 2"]}];
 },
 tap:function(b,sm,st,p,api){
   if(p.x>=300&&p.x<=420&&p.y>=404&&p.y<=450){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(Math.hypot(p.x-150,p.y-300)<=100||Math.hypot(p.x-570,p.y-300)<=100){
     b.setting=((b.setting||0)+1)%SETTINGS.length;
     api.paintAll();api.snd("tap");
     api.hint(T("نقلت المحللين إلى الإعداد التالي: A = "+SETTINGS[b.setting].a+" و B = "+SETTINGS[b.setting].b+".",
       "You moved the analysers to the next setting: A = "+SETTINGS[b.setting].a+" and B = "+SETTINGS[b.setting].b+"."));
     return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){
     b.setting=Math.min(SETTINGS.length-1,(b.setting||0)+1);
     api.paintAll();return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){
     b.setting=Math.max(0,(b.setting||0)-1);api.paintAll();return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.ix-b.ix;});},
 reportRows:function(rows){return rows.map(function(r){return[r.a,r.b,r.N];});},
 reportCols:{a:["A (درجة)","A (degrees)"],b:["B (درجة)","B (degrees)"],
   N:["التوافقات N","Coincidences N"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   Sext:+ex.S.toFixed(3)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
