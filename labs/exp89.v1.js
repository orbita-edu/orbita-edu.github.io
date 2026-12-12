/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 89 (microwave
   interference, Waves specialty conversion to the optics
   standard). A 10.5 GHz transmitter shines through a double
   slit barrier; the receiver slides by hand along a track
   parallel to the barrier at the stated distance D = 60 cm and
   its analogue needle follows the true two-slit intensity
   cos^2(pi y / Delta_y). The learner hunts each maximum by the
   needle peak and reads its position y on the track ruler;
   plotting y against the order m gives a line whose slope is
   the fringe spacing Delta_y = lambda D / d, so lambda comes
   from the slope. Aim audit (2026-12-12): the shipped bench
   already plotted the law for one barrier; the redesign
   authorised for this batch makes the three barriers (slit
   separations 6.0, 8.0 and 10.0 cm stated on the barrier plate)
   the samples and demands six counted maxima including the
   central one spanning at least five orders. Constants honest:
   lambda = c/f = 2.857 cm at 10.5 GHz, D = 60 cm, track
   -90 to 90 cm read to 0.1 cm, stated placement tolerance
   0.3 cm, minimum recognition window 0.6 cm (the shipped
   values). Per-session seeded scatter is a small alignment
   offset of the whole pattern, at most 0.12 cm, so maxima stand
   at m Delta_y + offset and the slope is untouched by it while
   readings differ student to student (200-seed audit over all
   three barriers, worst lambda error 0.05 percent).
   Gates as shipped, all named: recording with the transmitter
   off is refused; a position at a minimum is excluded as a
   minimum mistaken for a maximum; a position off its peak
   beyond the stated tolerance is excluded with its offset
   named; a repeated order is excluded by name.
   Registration: LAB_BENCH_BUILDERS[89] and window.ORB_LAB_89
   via ORB_WAVE_ENGINE. Apparatus drawn with ORB_WAVE_KIT;
   samples in the dock popover only, switch and order stations
   in the glass side menu, the receiver carriage and transmitter
   rocker in the scene as the same hand controls. No in-scene
   panels or permanent text.
   ===================================================================== */
"use strict";
/* Typed readings (keypad campaign, final batch): Record opens
   the Orbita keypad; the student reads the scale, meter or
   display and types the value, recorded exactly as typed into
   table, graph, extraction and the score out of 100 by
   deviation bands. Only impossible entries outside the
   instrument range are rejected, named by the pad. Readout and
   hint text never disclose the value before entry; the
   instrument itself is the reading source. */
(function(){
var WK=window.ORB_WAVE_KIT;
var F=10.5,LAM=2.857,D=60,TOL=0.3,MINWIN=0.6,NEED=6;
var YMIN=-90,YMAX=90;
var SAMPLES=[
 {key:"a",d:6.0,nameAr:"حاجز أ · فاصل الشقين d = 6.0 cm",nameEn:"Barrier A · slit separation d = 6.0 cm"},
 {key:"b",d:8.0,nameAr:"حاجز ب · فاصل الشقين d = 8.0 cm",nameEn:"Barrier B · slit separation d = 8.0 cm"},
 {key:"c",d:10.0,nameAr:"حاجز ج · فاصل الشقين d = 10.0 cm",nameEn:"Barrier C · slit separation d = 10.0 cm"}];
function dY(sm){return LAM*D/sm.d;}
function offset(sm){
  return (typeof orbScatter==="function")
    ?orbScatter("89|"+sm.key+"|align",0.12):0;
}
function peakY(sm,m){return m*dY(sm)+offset(sm);}
function intensity(sm,y){
  var c=Math.cos(Math.PI*(y-offset(sm))/dY(sm));
  return c*c;
}
function nearestOrder(sm,y){
  return Math.round((y-offset(sm))/dY(sm));
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.m,y:r.y};})
    .sort(function(a,b){return a.x-b.x;});
  var distinct=new Set(counted.map(function(r){return r.m;})).size;
  var span=pts.length?pts[pts.length-1].x-pts[0].x:0;
  var gates={distinct:distinct,need:NEED,span:span,
    hasCentre:counted.some(function(r){return r.m===0;}),
    minimum:excluded.some(function(r){return r.cause==="minimum";}),
    offpeak:excluded.some(function(r){return r.cause==="offpeak";}),
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(distinct<NEED||span<5||!gates.hasCentre)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var slope=(n*sxy-sx*sy)/(n*sxx-sx*sx);
  var inter=(sy-slope*sx)/n;
  var lam=slope*sm.d/D;
  var err=Math.abs(lam-LAM)/LAM*100;
  var xrows=pts.map(function(p){
    return["نقطة النهاية العظمى m = "+p.x+": موضعها من قراءتك",
      "Maximum m = "+p.x+" point: its position from your reading",
      "y = "+p.y.toFixed(1)+" cm"];
  });
  xrows.push(["ميل خط y ضد m، وهو تباعد الهدب نفسه",
    "The slope of the y against m line, the fringe spacing itself",
    "slope = Δy = "+slope.toFixed(2)+" cm"]);
  xrows.push(["التعويض: الطول الموجي من الميل وفاصل الشقين والبعد",
    "Substituting: the wavelength from the slope, slit separation and distance",
    "λ = Δy·d/D = "+slope.toFixed(2)+"×"+sm.d.toFixed(1)+"/"+D+" = "+lam.toFixed(3)+" cm"]);
  xrows.push(["الطول الموجي المقبول للمرسل ونسبة خطأ مستخرجك",
    "The accepted transmitter wavelength and your percentage error",
    "λ true = c/f = "+LAM+" cm (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},slope:slope,lam:lam,err:err,
    xrows:xrows,
    result:{sym:"λ",value:+lam.toFixed(3),unit:"cm",
      accepted:LAM,errPct:err},
    explainAr:"زحلقت المستقبِل بيدك على المسار الموازي ل"+T(sm.nameAr,sm.nameEn)+" وراقبت إبرة المقياس التناظري تصعد وتهبط مع شدة التداخل، فاصطدت ست نهايات عظمى على الأقل بينها المركزية وقرأت موضع كل واحدة على مسطرة المسار. رسم y ضد الرتبة m أعطى خطًا ميله "+slope.toFixed(2)+" cm وهو تباعد الهدب، فالطول الموجي المستخرج λ = "+lam.toFixed(3)+" cm ضد المقبول "+LAM+" cm بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: نمط الشقين نفسه على مقياس المنصة لأن الطول الموجي سنتيمتري، والميل يجمع النهايات كلها في قياس واحد.",
    explainEn:"You slid the receiver by hand along the track parallel to the "+sm.nameEn.toLowerCase()+" and watched the analogue needle rise and fall with the interference intensity, hunting at least six maxima including the central one and reading each position on the track ruler. Plotting y against the order m gave a line of slope "+slope.toFixed(2)+" cm, the fringe spacing itself, so the extracted wavelength is lambda = "+lam.toFixed(3)+" cm against the accepted "+LAM+" cm, an error of "+err.toFixed(2)+" percent. The lesson: the two-slit pattern itself stands at bench scale because the wavelength is centimetric, and the slope gathers every maximum into one measurement."};
}
function state(b,sm){
  var y=b.y==null?0:b.y;
  return{y:y,on:!!b.on,I:b.on?intensity(sm,y):0,
    m:nearestOrder(sm,y)};
}
/* scene geometry: barrier face x=300, track vertical at x=560,
   2.9 px per cm of track position, centre y=250 */
var CY=250,PX=2.35;
function yPx(y){return CY-y*PX;}
function scene(b,sm,st){
  var s=WK.room("w89");
  s+=WK.psu({p:"w89",x:24,y:24,w:176,h:96,on:st.on,
    label:T("مرسل الموجات الدقيقة","MICROWAVE TX")});
  s+=WK.plate({p:"w89",x:24,y:128,w:176,
    text:"f = "+F+" GHz"});
  s+=WK.meterAnalog({p:"w89",x:330,y:20,w:200,h:132,
    value:Math.round(st.I*100),max:100,
    label:T("شدة المستقبِل","RECEIVER INTENSITY"),
    sub:Math.round(st.I*100)+" %"});
  s+=WK.horn({p:"w89",x:96,y:CY-42,w:118,h:84,dir:1,on:st.on,
    label:T("بوق الإرسال","TX HORN")});
  var sepPx=sm.d*PX*2;
  s+=WK.barrier({p:"w89",x:282,y:CY-150,w:36,h:300,
    slitSepPx:sepPx,label:T(sm.nameAr,sm.nameEn)});
  if(st.on){
    s+='<polygon points="318,'+n2(CY-sepPx/2)+' 560,'+n2(yPx(80))+' 560,'+n2(yPx(-80))+'" fill="#5ef2c0" opacity="0.05"/>';
    for(var m=-4;m<=4;m++){
      var py=peakY(sm,m);
      if(py<YMIN||py>YMAX)continue;
      s+='<line x1="318" y1="'+CY+'" x2="556" y2="'+n2(yPx(py))+'" stroke="#5ef2c0" stroke-width="1" opacity="0.20"/>';
    }
  }
  s+='<rect x="548" y="'+n2(yPx(90))+'" width="16" height="'+n2(180*PX)+'" rx="5" fill="url(#w89-anod)" stroke="#0b0e11"/>';
  for(var v=-90;v<=90;v+=10){
    s+='<line x1="548" y1="'+n2(yPx(v))+'" x2="'+(v%20===0?534:540)+'" y2="'+n2(yPx(v))+'" stroke="#9fb0bd" stroke-width="1"/>';
    if(v%20===0)s+='<text x="530" y="'+n2(yPx(v)+3.5)+'" text-anchor="end" font-size="9.5" font-weight="700" fill="#9fb0bd" font-family="ui-monospace,Menlo,Consolas,monospace">'+v+'</text>';
  }
  s+='<text x="556" y="'+n2(yPx(90)-12)+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d7dee6">cm</text>';
  var ry=yPx(st.y);
  s+=WK.horn({p:"w89",x:574,y:ry-30,w:86,h:60,dir:-1,on:st.on,
    label:T("بوق الاستقبال","RX HORN")});
  s+='<rect x="540" y="'+n2(ry-13)+'" width="34" height="26" rx="5" fill="url(#w89-alu)" stroke="#10141a"/>'
    +'<line x1="540" y1="'+n2(ry)+'" x2="522" y2="'+n2(ry)+'" stroke="#f0b93e" stroke-width="2.4"/>'
    +'<text x="518" y="'+n2(ry+4)+'" text-anchor="end" font-size="11" font-weight="800" fill="#f0b93e" stroke="#14181d" stroke-width="3" paint-order="stroke" dir="ltr">y</text>';
  s+=WK.plate({p:"w89",x:392,y:446,w:170,
    text:"D = "+D+" cm"});
  s+=WK.pads({p:"w89",minus:{x:40,y:392,w:52,h:44},
    plus:{x:104,y:392,w:52,h:44}});
  s+=WK.plate({p:"w89",x:40,y:444,w:184,
    text:T("المستقبِل على المسار بيدك","RECEIVER ON TRACK BY HAND")});
  return s;
  function n2(v){return Math.round(v*10)/10;}
}
function setY(b,v,api){
  var nv=Math.max(YMIN,Math.min(YMAX,Math.round(v*10)/10));
  if(nv===b.y)return;
  b.y=nv;api.paintAll();
}
var spec={
 n:89,samples:SAMPLES,
 initBench:function(b){b.y=0;b.on=false;},
 sceneAria:function(){return T("مساحة عمل تداخل الموجات الدقيقة: شغّل المرسل بمفتاحه، واسحب المستقبِل بيدك على المسار الرأسي وراقب إبرة مقياس الشدة حتى قمم النهايات العظمى، واقرأ الموضع على مسطرة المسار وسجّل، وبدّل الحواجز من قائمة العينات في الدوك",
   "The microwave interference workspace: switch the transmitter on with its rocker, drag the receiver by hand along the vertical track and watch the intensity needle to the maxima peaks, read the position on the track ruler and record, and switch barriers from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","رتبة النهاية m","الموضع y (cm)","الشدة عند التسجيل","الحالة",""],
 colsEn:["Run","Maximum order m","Position y (cm)","Intensity at recording","Status",""],
 tableIntro:function(sm){return T("، وموضع كل نهاية عظمى من صيدك أنت لقمة الإبرة على مسطرة المسار، والرسم y ضد الرتبة m وميله تباعد الهدب. المطلوب ست نهايات محسوبة على الأقل بينها المركزية وبمدى خمس رتب.",
   ", each maximum position from your own hunt for the needle peak on the track ruler, and the graph y against order m whose slope is the fringe spacing. At least six counted maxima including the central one, spanning five orders, are required.");},
 graphIntro:function(){return T(" : موضع النهاية العظمى ضد رتبتها"," : maximum position against its order");},
 graph:{prefix:"w89G",xAr:"رتبة النهاية العظمى m",xEn:"Maximum order m",
   yAr:"الموضع y (cm)",yEn:"Position y (cm)",
   xMin:-5.2,xMax:5.2,yMin:-92,yMax:92,
   xFmt:function(v){return v.toFixed(0);},
   yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.m,r.y.toFixed(1),
   Math.round(r.I*100)+" %"];},
 causeText:function(c){
   if(c==="minimum")return T("نهاية صغرى اختلطت بعظمى","minimum mistaken for a maximum");
   if(c==="offpeak")return T("خارج القمة بأكثر من التسامح","off the peak beyond tolerance");
   if(c==="repeat")return T("رتبة مكررة محسوبة من قبل","repeated order, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست نهايات عظمى محسوبة على الأقل بينها المركزية m = 0 وبمدى خمس رتب: نهاياتك المحسوبة الآن "+g.distinct+" من "+NEED+" بمدى "+g.span+(g.hasCentre?" والمركزية محسوبة":" ولا مركزية بعد")+". أكمل الصيد على جانبي المركز حتى يثبت ميل الخط.",
     "The extraction opens after at least six counted maxima including the central one m = 0, spanning five orders: your counted maxima now are "+g.distinct+" of "+NEED+" spanning "+g.span+(g.hasCentre?" with the central one counted":" and no central one yet")+". Complete the hunt on both sides of the centre so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("نهايات محسوبة ","Counted maxima ")+g.distinct+"/"+NEED,g.distinct>=NEED],
   [T("المركزية ومدى خمس رتب","Central maximum and five-order span"),g.hasCentre&&g.span>=5],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("نهايات محسوبة ","counted maxima ")+ex.gates.distinct+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل موضع النهاية العظمى","Record the maximum position");},
 readout:function(b,sm,st){
   return "I = "+Math.round(st.I*100)+" %";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · نهايات محسوبة "," rows · counted maxima ")
     +ex.gates.distinct+"/"+NEED
     +T(" · مدى الرتب "," · order span ")+ex.gates.span+"/5"
     +(ex.gates.hasCentre?T(" · المركزية محسوبة"," · central counted")
       :T(" · لا مركزية بعد"," · no central yet"))+".";
   var step,next;
   if(!st.on){
     step=T("الخطوة: ","Step: ")+id+T(": المرسل مطفأ فلا إشارة على المستقبِل، والتسجيل مرفوض الآن.",
       ": the transmitter is off, so there is no signal at the receiver, and recording is refused now.");
     next=T("شغّل المرسل بمفتاحه أو من القائمة الجانبية، ثم اسحب المستقبِل على المسار وراقب الإبرة حتى القمم.",
       "Switch the transmitter on with its rocker or from the side menu, then drag the receiver along the track and watch the needle to the peaks.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ست نهايات محسوبة على الأقل بينها المركزية والاستخراج مفتوح.",
       ": at least six counted maxima including the central one and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو اصطد نهاية أخرى لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or hunt another maximum to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": المرسل يعمل وشدة التداخل "+Math.round(st.I*100)+" بالمئة.",
       ": the transmitter runs and the interference intensity is "+Math.round(st.I*100)+" percent.");
     next=T("اسحب المستقبِل ببطء حتى تبلغ الإبرة قمتها عند نهاية عظمى، واقرأ الموضع على المسطرة وسجّله، وكرر على جانبي المركز.",
       "Drag the receiver slowly until the needle peaks at a maximum, read the position on the ruler and record it, and repeat on both sides of the centre.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("شغّل المرسل بمفتاحه، واسحب المستقبِل بيدك على المسار وراقب إبرة الشدة حتى قمم النهايات العظمى، واقرأ الموضع وسجّل.",
   "Switch the transmitter on with its rocker, drag the receiver by hand along the track and watch the intensity needle to the maxima peaks, read the position and record.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[{title:"Maximum position y",unit:"cm",min:-90,max:90,
     hint:T("اقرأ موضع المستقبِل على مسطرة المسار لأقرب 0.1 cm بإشارته واكتبه بنفسك؛ يتسجل كما كتبته.","Read the receiver position on the track ruler to the nearest 0.1 cm with its sign and type it yourself; recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المرسل مطفأ فلا إشارة أصلًا على المستقبِل ولا نهاية تُصطاد. شغّل المرسل بمفتاحه ثم اصطد وسجّل.",
     "Recording refused now: the transmitter is off, so there is no signal at all at the receiver and no maximum to hunt. Switch the transmitter on with its rocker, then hunt and record.")};
   var m=nearestOrder(sm,st.y);
   var off=st.y-peakY(sm,m);
   var minOff=Math.abs((st.y-offset(sm))/dY(sm)
     -Math.floor((st.y-offset(sm))/dY(sm))-0.5)*dY(sm);
   var cause=null;
   if(minOff<=MINWIN)cause="minimum";
   else if(Math.abs(off)>TOL)cause="offpeak";
   else if(sm.rows.some(function(r){return r.counted&&r.m===m;}))cause="repeat";
   return{row:{m:m,y:vals?vals[0]:st.y,I:st.I,off:off,
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت النهاية العظمى m = "+row.m+" عند y = "+row.y.toFixed(1)+" cm والإبرة عند قمتها، وهي محسوبة في الاستخراج. نهايات محسوبة "+ex.gates.distinct+" من "+NEED+".",
     "You recorded maximum m = "+row.m+" at y = "+row.y.toFixed(1)+" cm with the needle at its peak, counted in the extraction. Counted maxima "+ex.gates.distinct+" of "+NEED+".");
 },
 excludedText:function(row){
   if(row.cause==="minimum")
     return T("سجّلت الموضع y = "+row.y.toFixed(1)+" cm لكنه مستبعد من الاستخراج: الإبرة هنا عند نهاية صغرى قريبة من الصفر، فهذه نهاية صغرى اختلطت بنهاية عظمى. المطلوب: موضع تبلغ فيه الإبرة قمتها.",
       "You recorded the position y = "+row.y.toFixed(1)+" cm but it is excluded from the extraction: the needle here stands at a minimum near zero, so this is a minimum mistaken for a maximum. Required: a position where the needle peaks.");
   if(row.cause==="offpeak")
     return T("سجّلت الموضع y = "+row.y.toFixed(1)+" cm لكنه مستبعد من الاستخراج: يبعد عن قمة النهاية m = "+row.m+" بمقدار "+Math.abs(row.off).toFixed(1)+" cm، أكثر من التسامح المعلن 0.3 cm. المطلوب: القمة نفسها حيث تقف الإبرة عند أقصاها.",
       "You recorded the position y = "+row.y.toFixed(1)+" cm but it is excluded from the extraction: it stands "+Math.abs(row.off).toFixed(1)+" cm from the peak of maximum m = "+row.m+", more than the stated 0.3 cm tolerance. Required: the peak itself, where the needle stands at its highest.");
   return T("سجّلت النهاية m = "+row.m+" لكنها مستبعدة من الاستخراج: هذه الرتبة محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: نهاية أخرى على جانب المركز.",
     "You recorded maximum m = "+row.m+" but it is excluded from the extraction: this order is already counted in your table and repeating it adds no new point to the line. Required: another maximum beside the centre.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var orders=[-5,-4,-3,-2,-1,0,1,2,3,4,5].filter(function(m){
     return Math.abs(peakY(sm,m))<=YMAX;});
   return[
    {title:T("مفاتيح المنصة","Bench switches"),
     options:[{label:T("مرسل الموجات الدقيقة","Microwave transmitter"),
       sub:st.on?T("يعمل عند "+F+" GHz","ON at "+F+" GHz"):T("مطفأ","OFF"),
       on:st.on}],
     pick:function(){b.on=!b.on;api.paintAll();api.snd("tap");
       api.hint(b.on
         ?T("شغّلت المرسل: الموجات الدقيقة تعبر الشقين وتتداخل خلف الحاجز. اسحب المستقبِل وراقب الإبرة حتى القمم.",
            "You switched the transmitter on: microwaves pass the two slits and interfere behind the barrier. Drag the receiver and watch the needle to the peaks.")
         :T("أطفأت المرسل: لا إشارة على المستقبِل ولا تسجيل والمرسل مطفأ.",
            "You switched the transmitter off: no signal at the receiver, and no recording with the transmitter off."));}},
    {title:T("نهايات عظمى للصيد","Maxima to hunt"),
     options:orders.map(function(m){return{label:"m = "+m,
       sub:sm.rows.some(function(r){return r.counted&&r.m===m;})
         ?T("محسوبة في جدولك","Counted in your table")
         :T("اصطد قمتها بالإبرة","Hunt its peak by the needle"),
       on:st.m===m};}),
     pick:function(i){
       api.hint(T("هدفك النهاية m = "+orders[i]+": اسحب المستقبِل بيدك على المسار في اتجاهها وراقب الإبرة حتى قمتها، فالموضع يُقرأ على المسطرة لا يُختار من قائمة.",
         "Your target is maximum m = "+orders[i]+": drag the receiver by hand along the track toward it and watch the needle to its peak, for the position is read on the ruler, not chosen from a menu."));
       api.snd("tap");}},
    {title:T("الحاجز قيد القياس","Barrier in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("نهايات محسوبة ","Counted maxima ")+ex.gates.distinct+"/"+NEED,
       "D = "+D+" cm · f = "+F+" GHz"]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return p.x>=500&&p.x<=700&&p.y>=yPx(90)-20&&p.y<=yPx(-90)+20;
 },
 dragMove:function(b,sm,st,p,api){setY(b,(CY-p.y)/PX,api);},
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-154,p.y-84)<=34){
     b.on=!b.on;api.paintAll();api.snd("tap");
     api.hint(b.on
       ?T("شغّلت المرسل بمفتاحه: الإبرة تستجيب لشدة التداخل الآن. اسحب المستقبِل حتى القمم وسجّل.",
          "You switched the transmitter on with its rocker: the needle answers the interference intensity now. Drag the receiver to the peaks and record.")
       :T("أطفأت المرسل بمفتاحه: لا إشارة ولا تسجيل والمرسل مطفأ.",
          "You switched the transmitter off with its rocker: no signal, and no recording with the transmitter off."));
     return;
   }
   if(p.x>=40&&p.x<=92&&p.y>=392&&p.y<=436){setY(b,b.y-0.1,api);return;}
   if(p.x>=104&&p.x<=156&&p.y>=392&&p.y<=436){setY(b,b.y+0.1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowUp"||e.key==="ArrowRight"){setY(b,b.y+0.1,api);return true;}
   if(e.key==="ArrowDown"||e.key==="ArrowLeft"){setY(b,b.y-0.1,api);return true;}
   return false;
 },
 sortRows:function(rows){rows.sort(function(a,b){return a.m-b.m;});},
 reportRows:function(rows){return rows.map(function(r){return[r.m,r.y];});},
 reportCols:{m:["رتبة النهاية m","Maximum order m"],
   y:["الموضع y (cm)","Position y (cm)"]},
 meta:function(sm,ex){return{barrier:sm.key,d:sm.d,
   maxima:ex.gates.distinct,lamExt:+ex.lam.toFixed(3)};}
};
window.ORB_WAVE_ENGINE(spec);
})();
