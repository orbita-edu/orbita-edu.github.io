
"use strict";
/* ================================================================
   THEORY CAMPAIGN batch 3 — NUCLEAR 7 + WAVES 5 (Mohamed,
   2026-12-12): every theory rewritten in his Internal Friction
   PDF method, exactly as the optics and heat/magnetism batches:
   1 Aim, 2 Tools, 3 Steps, 4 Theory with numbered subsections
   deriving the working equation, captioned apparatus figure,
   5 Experimentally (empty table shape, at least six readings,
   expected graph with titled axes and no stamped points),
   6 Conclusion. Site identity, LaTeX through the app KaTeX
   engine, Arabic and English. PDF links stay secondary under
   the document. Also in this layer: the catalogue goals of
   52 (calibration line, not a bare ratio) and 63 ((2fL)^2
   against T, not f against 1/L) are corrected to match the
   benches students actually enter, in both languages; and a
   whole-site equation sweep re-typesets any equation node
   KaTeX has not owned yet (theories, prep, instructions,
   Orbi, quizzes, extraction), so no raw TeX and no fallback
   text ever stays on screen once KaTeX is present. KaTeX
   itself is now self-hosted under assets/katex (see head),
   with the CDN only as a second chance.
   ================================================================ */
(function(){
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function rich(s){
  return esc(s).replace(/\$([^$]+)\$/g,function(_,tex){
    return '<span class="fxl" dir="ltr" data-tex="'+esc(tex)+'"></span>';
  });
}
function eqHTML(tex,n){
  return '<div class="th-eq" dir="ltr" data-tex="'+esc(tex)+'"><span class="th-eqn">('+n+')</span></div>';
}
/* ---- apparatus figure: one schematic per bench, English plate
   labels in both languages (scientific terms stay English) ---- */
function figSVG4(kind){
  var ink="var(--ink)",mut="var(--muted)",teal="var(--teal)",amb="var(--amber)";
  function lab(x,y,t,anchor){return '<text x="'+x+'" y="'+y+'" font-size="15" font-weight="700" fill="'+ink+'" text-anchor="'+(anchor||"middle")+'">'+t+'</text>';}
  function box(x,y,w,h,t){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="none" stroke="'+mut+'" stroke-width="2"/>'+lab(x+w/2,y+h/2+5,t);}
  function line(x1,y1,x2,y2,c,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||mut)+'" stroke-width="2"'+(dash?' stroke-dasharray="6 5"':'')+'/>';}
  var s="";
  if(kind==="rutherford"){
    s=box(40,120,110,64,"alpha source")+box(430,60,130,64,"scintillation counter")
      +'<circle cx="300" cy="152" r="86" fill="none" stroke="'+mut+'" stroke-width="2"/>'
      +line(150,152,300,152,amb)+line(300,152,392,86,teal)+line(300,152,386,152,mut,1)
      +'<rect x="296" y="118" width="8" height="68" fill="'+amb+'"/>'
      +lab(300,262,"gold foil")+lab(300,292,"evacuated chamber, detector arm at angle θ");
  }else if(kind==="geiger"){
    s=box(40,120,120,64,"Co-60 source")+box(430,120,140,64,"Geiger tube")
      +line(160,152,430,152,amb,1)+line(160,220,570,220,mut)
      +lab(365,208,"distance d on the rail")+lab(365,262,"lead shutter + counter (240 s counts)");
  }else if(kind==="decay"){
    s=box(60,120,140,64,"Ba generator")+box(400,120,150,64,"Geiger counter")
      +line(200,152,400,152,amb,1)+lab(320,262,"shield lever + 20 s interval counts");
  }else if(kind==="binding"){
    s=box(40,120,150,64,"nucleus tray")+box(250,110,150,84,"mass spectrometer")
      +box(460,120,130,64,"mass readout")+line(190,152,250,152,amb,1)+line(400,152,460,152,teal,1)
      +lab(320,262,"magnet current at its nominal value");
  }else if(kind==="absorber"){
    s=box(30,120,110,64,"α / β / γ source")+box(240,104,120,96,"absorber wheel")
      +box(450,120,140,64,"Geiger counter")+line(140,152,240,152,amb,1)+line(360,152,450,152,teal,1)
      +lab(320,262,"paper · aluminium · lead thicknesses x");
  }else if(kind==="carbon"){
    s=box(40,120,150,64,"sample tray")+box(430,120,140,64,"counter (600 s)")
      +line(190,152,430,152,amb,1)+lab(320,262,"7 standards of known age + 2 unknowns");
  }else if(kind==="accelerator"){
    s=box(30,120,130,64,"electron gun")+box(440,60,140,64,"voltmeter")
      +'<circle cx="320" cy="152" r="78" fill="none" stroke="'+teal+'" stroke-width="2.5"/>'
      +line(160,152,242,152,amb,1)+line(242,230,398,230,mut)+lab(320,262,"diameter 2r on the chamber ruler, field B");
  }else if(kind==="resonance"){
    s='<rect x="290" y="60" width="60" height="190" fill="none" stroke="'+mut+'" stroke-width="2"/>'
      +'<rect x="290" y="170" width="60" height="80" fill="'+teal+'" opacity="0.35"/>'
      +lab(320,44,"tuning fork")+lab(430,180,"water level L", "start")+lab(320,292,"closed tube: first and second resonance");
  }else if(kind==="sonometer"){
    s=line(70,140,520,140,teal)+line(520,140,520,220,mut)
      +box(486,220,68,44,"load")+lab(120,118,"fork")+lab(300,118,"rider")
      +line(150,128,450,128,amb)+lab(300,262,"movable bridge on the ruler, length L");
  }else if(kind==="kundt"){
    s='<rect x="80" y="120" width="480" height="64" rx="32" fill="none" stroke="'+mut+'" stroke-width="2"/>'
      +'<circle cx="180" cy="182" r="7" fill="'+amb+'"/><circle cx="265" cy="182" r="7" fill="'+amb+'"/><circle cx="350" cy="182" r="7" fill="'+amb+'"/><circle cx="435" cy="182" r="7" fill="'+amb+'"/>'
      +lab(320,104,"lycopodium heaps at the nodes")+lab(320,262,"reflector piston + cursors A and B");
  }else if(kind==="microwave"){
    s=box(30,120,120,64,"10.5 GHz sender")
      +'<rect x="250" y="60" width="14" height="80" fill="'+mut+'"/><rect x="250" y="164" width="14" height="80" fill="'+mut+'"/>'
      +box(450,120,140,64,"receiver + meter")+line(150,152,250,152,amb,1)
      +line(264,110,450,140,teal,1)+line(264,194,450,164,teal,1)
      +lab(320,292,"two slits, separation d · track at D = 60 cm");
  }else if(kind==="melde"){
    s=box(30,116,120,72,"50 Hz vibrator")
      +'<path d="M150 152 Q 210 92 270 152 Q 330 212 390 152 Q 450 92 510 152" fill="none" stroke="'+teal+'" stroke-width="2.5"/>'
      +line(510,152,510,220,mut)+box(478,220,64,44,"mass")
      +lab(330,262,"loops n on length L, pulley on the ruler");
  }
  return '<svg viewBox="0 0 640 320" role="img" aria-hidden="true">'+s+'</svg>';
}
function graphSVG4(kind,xlab,ylab){
  var mut="var(--muted)",teal="var(--teal)",amb="var(--amber)",ink="var(--ink)";
  var x0=86,x1=596,y0=34,y1=262;
  function X(t){return (x0+(x1-x0)*t).toFixed(1);}
  function Y(v){return (y1-(y1-y0)*v).toFixed(1);}
  var curve="";
  function path(fn){var d="";for(var i=0;i<=60;i++){var t=i/60;d+=(i?"L":"M")+X(t)+" "+Y(Math.max(0,Math.min(1,fn(t))));}
    return '<path d="'+d+'" fill="none" stroke="'+teal+'" stroke-width="3"/>';}
  if(kind==="line0")curve=path(function(t){return t*0.92;});
  else if(kind==="lineInt")curve=path(function(t){return 0.16+t*0.76;});
  else if(kind==="lineNeg")curve=path(function(t){return 0.92-t*0.8;});
  else if(kind==="peak")curve=path(function(t){return 0.12+0.8*Math.exp(-Math.pow((t-0.34)/0.30,2));});
  else if(kind==="lineC"){
    curve='<line x1="'+X(0.06)+'" y1="'+Y(0.08)+'" x2="'+X(0.94)+'" y2="'+Y(0.92)+'" stroke="'+teal+'" stroke-width="3"/>'
      +line0Axis();
  }
  function line0Axis(){return '<line x1="'+X(0.5)+'" y1="'+y1+'" x2="'+X(0.5)+'" y2="'+y0+'" stroke="'+mut+'" stroke-width="1" stroke-dasharray="4 4"/>'
    +'<line x1="'+x0+'" y1="'+Y(0.5)+'" x2="'+x1+'" y2="'+Y(0.5)+'" stroke="'+mut+'" stroke-width="1" stroke-dasharray="4 4"/>';}
  var slopeTri="";
  if(kind==="line0"||kind==="lineInt"||kind==="lineNeg"){
    var neg=(kind==="lineNeg");
    var yA=neg?0.476:(kind==="lineInt"?0.578:0.506), yB=neg?0.236:(kind==="lineInt"?0.806:0.782);
    slopeTri='<line x1="'+X(0.55)+'" y1="'+Y(yA)+'" x2="'+X(0.85)+'" y2="'+Y(yA)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<line x1="'+X(0.85)+'" y1="'+Y(yA)+'" x2="'+X(0.85)+'" y2="'+Y(yB)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<text x="'+X(0.70)+'" y="'+(Y(yA)-8)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δx</text>'
      +'<text x="'+(X(0.85)-26)+'" y="'+Y((yA+yB)/2)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δy</text>';
  }
  if(kind==="peak"){
    slopeTri='<line x1="'+X(0.34)+'" y1="'+Y(0.92)+'" x2="'+X(0.34)+'" y2="'+y1+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<text x="'+X(0.34)+'" y="'+(Y(0.92)-10)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Fe-56 peak</text>';
  }
  return '<svg viewBox="0 0 640 330" role="img" aria-hidden="true">'
    +'<line x1="'+x0+'" y1="'+y1+'" x2="'+x1+'" y2="'+y1+'" stroke="'+mut+'" stroke-width="1.8"/>'
    +'<line x1="'+x0+'" y1="'+y1+'" x2="'+x0+'" y2="'+y0+'" stroke="'+mut+'" stroke-width="1.8"/>'
    +'<path d="M'+x1+','+y1+' l-10,-4 v8 Z" fill="'+mut+'"/><path d="M'+x0+','+y0+' l-4,10 h8 Z" fill="'+mut+'"/>'
    +curve+slopeTri
    +'<text x="'+((x0+x1)/2)+'" y="306" font-size="16" font-weight="700" fill="'+ink+'" text-anchor="middle">'+esc(xlab)+'</text>'
    +'<text x="30" y="'+((y0+y1)/2)+'" font-size="16" font-weight="700" fill="'+ink+'" text-anchor="middle" transform="rotate(-90 30 '+((y0+y1)/2)+')">'+esc(ylab)+'</text>'
    +'</svg>';
}
var NW_TH={};
NW_TH[36]={fig:"rutherford",graph:"lineNeg",brandAr:"أوربيتا — نووية",brandEn:"Orbita — Nuclear",
xAr:"ln sin(θ/2)",xEn:"ln sin(θ/2)",yAr:"ln N (N بالمعدل في الدقيقة)",yEn:"ln N (N in counts/min)",
ar:{aim:"التحقق من قانون رذرفورد لتشتت جسيمات ألفا عن رقاقة ذهب رقيقة، بأسّه الرابع. تفتح مصراع مصدر الأمريشيوم بيدك وتسحب ذراع الكاشف حول الحجرة المفرغة إلى زوايا متدرجة، وتقرأ عدّ $120\\ \\mathrm{s}$ عند كل زاوية وتسجّله بنفسك، لثماني زوايا مختلفة على الأقل بمدى $35^\\circ$ على الأقل بينها زاوية صغيرة عند $25^\\circ$ أو أقل وكبيرة عند $55^\\circ$ أو أكثر. ترسم $\\ln N$ ضد $\\ln\\sin(\\theta/2)$ فيخرج خط مستقيم ميله $-4$، والأس المستخرج من ميل خطك هو الحكم على القانون. إكمال مجموعة مصدر ورقاقة واحدة يكفي.",
tools:["مصدر ألفا (أميريشيوم) ورقاقة ذهب من المجموعات الثلاث في قائمة العينات، بمصراع تفتحه برافعته.","حجرة مفرغة وذراع كاشف تسحبه بيدك حولها إلى زاوية التشتت $\\theta$.","عدّاد وميض يقرأ عدد الجسيمات في $120\\ \\mathrm{s}$ عند كل زاوية.","محطات زوايا في القائمة الجانبية تحمل الزوايا نفسها.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر مجموعة المصدر والرقاقة من قائمة العينات؛ صفوف كل مجموعة محفوظة كما تركتها.","افتح مصراع المصدر برافعته؛ والمصراع مغلق التسجيل مرفوض وسببه مسمّى.","اسحب ذراع الكاشف بيدك إلى زاوية بين $20^\\circ$ و$60^\\circ$، واقرأ عدّ $120\\ \\mathrm{s}$ على العداد وسجّل الصف.","كرر عند ثماني زوايا مختلفة على الأقل بمدى $35^\\circ$ على الأقل، بينها صغيرة عند $25^\\circ$ أو أقل وكبيرة عند $55^\\circ$ أو أكثر؛ فالزاوية المكررة مستبعدة، ودون $15^\\circ$ يشبع الكاشف فالصف مستبعد.","راجع الجدول والرسم: نقاط $\\ln N$ ضد $\\ln\\sin(\\theta/2)$ تهبط على خط مستقيم، وتناثرها حوله إحصائي حقيقي بجذر العدد.","استخرج الأس من ميل خطك وقارنه بالقيمة $-4$ التي يتنبأ بها قانون رذرفورد."],
secs:[["الذرة فراغ أغلبها",["معظم جسيمات ألفا تعبر الرقاقة مستقيمة تقريبًا لأن الذرة فراغ أغلبها، وقليل منها ينحرف بزوايا كبيرة. الانحراف الكبير لا يصنعه إلا اقتراب شديد من شحنة موجبة مركزة في حجم صغير جدًا: النواة. كلما كبرت زاوية التشتت المطلوبة وجب اقتراب أندر، فانهار المعدل انهيارًا حادًا مع الزاوية."],[]],
["قانون رذرفورد",["لجسيم ألفا شحنته $2e$ يتشتت عن نواة شحنتها $Ze$، يعطي حساب المسار الزائدي في مجال كولوم معدل التشتت عند زاوية $\\theta$ متناسبًا مع مقلوب القوة الرابعة لجيب نصف الزاوية:"],["N(\\theta) = \\frac{C}{\\sin^4(\\theta/2)}"]],
["تخطيط القانون",["أخذ اللوغاريتم الطبيعي للطرفين يحوّل قانون القوة إلى خط مستقيم، والأس الرابع يظهر ميلًا صريحًا لا يحتاج أي ثابت آخر:"],["\\ln N = \\ln C - 4\\,\\ln\\sin(\\theta/2)"]],
["معادلة العمل",["رسم $\\ln N$ ضد $\\ln\\sin(\\theta/2)$ خط مستقيم، وميله هو الأس نفسه بسالب. العد عند كل زاوية يتذبذب إحصائيًا بمقدار جذر العدد، فالتناثر حول الخط متوقع، والميل المستخرج من النقاط كلها هو الحكم:"],["\\text{slope} = -4"]]],
figcap:"جهاز التجربة. مصدر ألفا يطلق جسيماته على رقاقة ذهب رقيقة داخل حجرة مفرغة، وكاشف وميض على ذراع يدور حول الرقاقة فيعدّ المتشتت عند كل زاوية.",
tabs:[{cap:"زاوية التشتت وعدّ 120 ثانية والمعدل ولوغاريتماه عند كل زاوية.",cols:["θ (°)","العدّ في 120 s","N (/min)","ln sin(θ/2)","ln N"],rows:8,note:"ثماني زوايا مختلفة على الأقل بمدى 35° على الأقل، بينها صغيرة عند 25° أو أقل وكبيرة عند 55° أو أكثر. الخلايا فارغة لقراءاتك أنت من ذراع الكاشف والعداد."}],
gcap:"رسم $\\ln N$ ضد $\\ln\\sin(\\theta/2)$ من القراءات المسجلة. الخط المتوقع مستقيم هابط ميله $-4$، والنقاط تتناثر حوله بتناثر العد الإحصائي.",
gnote:"حصر الزوايا في مدى ضيق لا يثبّت الميل؛ الزاوية الصغيرة والكبيرة معًا هما ما يجعلان الأس مقروءًا بثقة.",
concl:"أس قانون رذرفورد يُقرأ من ميل خط لأن اللوغاريتم يحوّل قانون القوة الرابعة إلى خط مستقيم ميله $-4$. أكبر مصادر الخطأ: مدى زوايا ضيق، وتكرار الزاوية نفسها، والظن أن المعدل يهبط كـ $1/\\theta^2$. زوايا ممتدة من الصغيرة إلى الكبيرة تعطي أفضل حكم على القانون."},
en:{aim:"To test Rutherford's law for alpha scattering from a thin gold foil, with its fourth power. You open the americium source shutter by hand and drag the detector arm around the evacuated chamber to stepped angles, reading and recording the $120\\ \\mathrm{s}$ count at each angle yourself, for at least eight distinct angles spanning at least $35^\\circ$, including a small angle at $25^\\circ$ or less and a large one at $55^\\circ$ or more. The graph of $\\ln N$ against $\\ln\\sin(\\theta/2)$ is a straight line of slope $-4$, and the exponent extracted from your slope is the verdict on the law. Completing one source-and-foil set is enough.",
tools:["An alpha (americium) source and gold foil from the three sets in the sample popover, with a shutter you open by its lever.","An evacuated chamber and a detector arm you drag by hand around it to the scattering angle $\\theta$.","A scintillation counter reading the particle count in $120\\ \\mathrm{s}$ at each angle.","Angle stations in the side menu carrying the same angles.","The readings table and graph in the workspace."],
steps:["Choose the source-and-foil set from the sample popover; each set keeps its own rows.","Open the source shutter by its lever; with the shutter closed recording is refused and the reason named.","Drag the detector arm by hand to an angle between $20^\\circ$ and $60^\\circ$, read the $120\\ \\mathrm{s}$ count on the counter and record the row.","Repeat at at least eight distinct angles spanning at least $35^\\circ$, including a small one at $25^\\circ$ or less and a large one at $55^\\circ$ or more; a repeated angle is excluded, and below $15^\\circ$ the detector saturates so the row is excluded.","Review the table and graph: the points of $\\ln N$ against $\\ln\\sin(\\theta/2)$ fall on a straight line, scattering around it with genuine counting statistics.","Extract the exponent from your slope and compare it with the value $-4$ Rutherford's law predicts."],
secs:[["The atom is mostly empty space",["Most alpha particles cross the foil almost straight because the atom is mostly empty space, and a few are deflected through large angles. A large deflection can only come from a very close approach to positive charge concentrated in a tiny volume: the nucleus. The larger the scattering angle demanded, the rarer the approach must be, so the rate collapses steeply with angle."],[]],
["Rutherford's law",["For an alpha particle of charge $2e$ scattering from a nucleus of charge $Ze$, the hyperbolic orbit in the Coulomb field gives the scattering rate at angle $\\theta$ proportional to the inverse fourth power of the sine of half the angle:"],["N(\\theta) = \\frac{C}{\\sin^4(\\theta/2)}"]],
["Linearising the law",["Taking natural logarithms of both sides turns the power law into a straight line, and the fourth power appears openly as the slope, needing no other constant:"],["\\ln N = \\ln C - 4\\,\\ln\\sin(\\theta/2)"]],
["The working equation",["The graph of $\\ln N$ against $\\ln\\sin(\\theta/2)$ is a straight line whose slope is the exponent itself, negative. The count at each angle fluctuates statistically by about its square root, so scatter about the line is expected, and the slope from all the points is the verdict:"],["\\text{slope} = -4"]]],
figcap:"The apparatus. An alpha source fires its particles at a thin gold foil inside an evacuated chamber, and a scintillation detector on an arm rotating about the foil counts the scattered particles at each angle.",
tabs:[{cap:"Scattering angle, 120 s count, rate and their logarithms at each angle.",cols:["θ (°)","Count in 120 s","N (/min)","ln sin(θ/2)","ln N"],rows:8,note:"At least eight distinct angles spanning at least 35°, including a small one at 25° or less and a large one at 55° or more. The cells are empty for your own readings from the detector arm and counter."}],
gcap:"The graph of $\\ln N$ against $\\ln\\sin(\\theta/2)$ from the recorded readings. The expected line is straight and falling with slope $-4$, the points scattering about it with counting statistics.",
gnote:"Confining the angles to a narrow range does not pin the slope; the small and large angles together make the exponent readable with confidence.",
concl:"The exponent of Rutherford's law is read from a slope because the logarithm turns the fourth-power law into a straight line of slope $-4$. The largest error sources are a narrow angular range, repeating the same angle, and supposing the rate falls as $1/\\theta^2$. Angles extended from small to large give the best verdict on the law."}};
NW_TH[41]={fig:"geiger",graph:"lineInt",brandAr:"أوربيتا — نووية",brandEn:"Orbita — Nuclear",
xAr:"1/d² (cm⁻²)",xEn:"1/d² (cm⁻²)",yAr:"المعدل R (/min)",yEn:"Rate R (/min)",
ar:{aim:"قياس ثابت مصدر كوبالت-60 $K$ والتحقق من قانون التربيع العكسي بعدّاد جايجر. تسجّل أولًا عدّ الخلفية $240\\ \\mathrm{s}$ والمصراع مغلق، ثم تفتح المصراع بيدك وتسحب عربة أنبوب جايجر على المسطرة إلى سبع مسافات مختلفة على الأقل بمدى $35\\ \\mathrm{cm}$ على الأقل بين $10$ و$50\\ \\mathrm{cm}$، وتقرأ عدّ $240\\ \\mathrm{s}$ عند كل مسافة وتسجّله بنفسك. ترسم المعدل ضد $1/d^2$ فيخرج خط مستقيم ميله $K$ وقاطعه الخلفية، وتقارن $K$ المستخرج بالمقبول لمصدرك. إكمال مصدر واحد يكفي.",
tools:["مصدر كوبالت-60 من المصادر الثلاثة في قائمة العينات، بمصراع رصاص تفتحه وتغلقه برافعته.","أنبوب جايجر على عربة تسحبها بيدك على مسطرة المسافات.","عدّاد يقرأ عدد النبضات في $240\\ \\mathrm{s}$، للخلفية ولكل مسافة.","محطات مسافة في القائمة الجانبية تحمل المسافات نفسها.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر مصدر الكوبالت من قائمة العينات؛ صفوف كل مصدر محفوظة كما تركتها.","والمصراع مغلق سجّل صف الخلفية أولًا: عدّ $240\\ \\mathrm{s}$ بلا مصدر.","افتح المصراع واسحب عربة الأنبوب بيدك إلى مسافة بين $10$ و$50\\ \\mathrm{cm}$، واقرأ عدّ $240\\ \\mathrm{s}$ وسجّل الصف.","كرر عند سبع مسافات مختلفة على الأقل بمدى $35\\ \\mathrm{cm}$ على الأقل؛ فالمسافة المكررة مستبعدة، ودون $8\\ \\mathrm{cm}$ يكسر حجم المصدر المنتهي قانون النقطة فالصف مستبعد، وصف مصدر والمصراع مغلق مستبعد باسمه.","راجع الجدول والرسم: المعدل ضد $1/d^2$ على خط مستقيم قاطعه الخلفية التي قستها.","استخرج $K$ من ميل خطك وقارنه بالمقبول لمصدرك."],
secs:[["التأين داخل الأنبوبة",["كل جسيم أو فوتون يدخل أنبوب جايجر يؤيّن غازه فيطلق نبضة كهربائية واحدة تُعدّ. العداد لا يقيس طاقة الإشعاع، بل عدد الأحداث في زمن العد، فالمعدل هو الكمية المقاسة، والخلفية أحداث من الوسط نفسه لا بد أن تُقاس وتُطرح."],[]],
["قانون التربيع العكسي",["إشعاع مصدر نقطي ينتشر على سطح كرة مساحتها $4\\pi d^2$، فما يصل كاشفًا صغيرًا عند مسافة $d$ يهبط بمقلوب مربع المسافة. بثابت مصدر $K$ يجمع قوة المصدر ومساحة الكاشف وكفاءته:"],["R(d) = R_b + \\frac{K}{d^2}"]],
["الخلفية والقاطع",["المعدل المقاس مجموع حد المصدر ومعدل الخلفية $R_b$ الثابت. رسم $R$ ضد $1/d^2$ خط مستقيم قاطعه الخلفية نفسها، فقياسها بالمصراع مغلقًا أولًا تحقق مدمج: قاطع خطك يجب أن يقارب خلفيتك المقاسة."],[]],
["معادلة العمل",["ميل الخط هو ثابت المصدر وحده، مستخرجًا من المسافات كلها لا من مسافتين:"],["\\text{slope} = K"]]],
figcap:"جهاز التجربة. مصدر كوبالت-60 بمصراع رصاص، وأنبوب جايجر على عربة تنزلق على مسطرة المسافات، والعداد يقرأ نبضات 240 ثانية.",
tabs:[{cap:"نوع الصف والمسافة ومقلوب مربعها وعدّ 240 ثانية والمعدل.",cols:["النوع","d (cm)","1/d² (cm⁻²)","العدّ في 240 s","R (/min)"],rows:8,note:"صف خلفية والمصراع مغلق أولًا، ثم سبع مسافات مختلفة على الأقل بمدى 35 cm على الأقل. الخلايا فارغة لقراءاتك أنت من المسطرة والعداد."}],
gcap:"رسم المعدل $R$ ضد $1/d^2$ من القراءات المسجلة. الخط المتوقع مستقيم ميله $K$ وقاطعه معدل الخلفية.",
gnote:"نسيان طرح الخلفية يحني الرسم عند المسافات البعيدة حيث يغرق حد المصدر فيها؛ والقاطع عند خلفيتك المقاسة علامة سلامة الخط.",
concl:"ثابت المصدر يُستخرج من ميل خط لأن قانون التربيع العكسي خطي في $1/d^2$ والخلفية قاطع ثابت. أكبر مصادر الخطأ: نسيان طرح الخلفية، وحصر المسافات بعيدًا، والاقتراب دون $8\\ \\mathrm{cm}$ حيث لا يعود المصدر نقطة. مسافات ممتدة وخلفية مقاسة أولًا يعطيان أفضل نتيجة."},
en:{aim:"To measure the source constant $K$ of a cobalt-60 source and test the inverse-square law with a Geiger counter. You first record a $240\\ \\mathrm{s}$ background count with the shutter closed, then open the shutter by hand and drag the Geiger tube carriage along the ruler to at least seven distinct distances spanning at least $35\\ \\mathrm{cm}$ between $10$ and $50\\ \\mathrm{cm}$, reading and recording the $240\\ \\mathrm{s}$ count at each distance yourself. The graph of rate against $1/d^2$ is a straight line of slope $K$ and intercept the background, and the extracted $K$ is compared with the accepted value for your source. Completing one source is enough.",
tools:["A cobalt-60 source from the three in the sample popover, with a lead shutter you open and close by its lever.","A Geiger tube on a carriage you drag by hand along the distance ruler.","A counter reading the pulse count in $240\\ \\mathrm{s}$, for the background and each distance.","Distance stations in the side menu carrying the same distances.","The readings table and graph in the workspace."],
steps:["Choose the cobalt source from the sample popover; each source keeps its own rows.","With the shutter closed record the background row first: a $240\\ \\mathrm{s}$ count with no source.","Open the shutter and drag the tube carriage by hand to a distance between $10$ and $50\\ \\mathrm{cm}$, read the $240\\ \\mathrm{s}$ count and record the row.","Repeat at at least seven distinct distances spanning at least $35\\ \\mathrm{cm}$; a repeated distance is excluded, below $8\\ \\mathrm{cm}$ the finite source size breaks the point law so the row is excluded, and a source row with the shutter closed is excluded by name.","Review the table and graph: rate against $1/d^2$ on a straight line whose intercept is the background you measured.","Extract $K$ from your slope and compare it with the accepted value for your source."],
secs:[["Ionisation inside the tube",["Every particle or photon entering the Geiger tube ionises its gas and triggers one electrical pulse that is counted. The counter does not measure the radiation energy, only the number of events in the counting time, so the rate is the measured quantity, and the background is events from the surroundings themselves that must be measured and subtracted."],[]],
["The inverse-square law",["Radiation from a point source spreads over a sphere of area $4\\pi d^2$, so what reaches a small detector at distance $d$ falls with the inverse square of the distance. With a source constant $K$ gathering the source strength, detector area and efficiency:"],["R(d) = R_b + \\frac{K}{d^2}"]],
["Background and intercept",["The measured rate is the sum of the source term and the constant background rate $R_b$. The graph of $R$ against $1/d^2$ is a straight line whose intercept is the background itself, so measuring it first with the shutter closed is a built-in check: your line's intercept should approach your measured background."],[]],
["The working equation",["The slope of the line is the source constant alone, extracted from all the distances rather than two:"],["\\text{slope} = K"]]],
figcap:"The apparatus. A cobalt-60 source with a lead shutter, and a Geiger tube on a carriage sliding along the distance ruler, the counter reading 240 s pulse counts.",
tabs:[{cap:"Row kind, distance, its inverse square, 240 s count and rate.",cols:["Kind","d (cm)","1/d² (cm⁻²)","Count in 240 s","R (/min)"],rows:8,note:"A background row with the shutter closed first, then at least seven distinct distances spanning at least 35 cm. The cells are empty for your own readings from the ruler and counter."}],
gcap:"The graph of rate $R$ against $1/d^2$ from the recorded readings. The expected line is straight with slope $K$ and intercept the background rate.",
gnote:"Forgetting to subtract the background bends the graph at far distances where the source term drowns in it; the intercept at your measured background is the line's health mark.",
concl:"The source constant comes from a slope because the inverse-square law is linear in $1/d^2$ with the background a constant intercept. The largest error sources are forgetting the background subtraction, confining the distances far away, and approaching below $8\\ \\mathrm{cm}$ where the source is no longer a point. Extended distances and a background measured first give the best result."}};
NW_TH[42]={fig:"decay",graph:"lineNeg",brandAr:"أوربيتا — نووية",brandEn:"Orbita — Nuclear",
xAr:"الزمن t (s)",xEn:"Time t (s)",yAr:"ln العد الصافي في 20 ثانية",yEn:"ln net count in 20 s",
ar:{aim:"قياس عمر نصف نظير قصير العمر من منحنى اضمحلاله. تسجّل أولًا فترة خلفية والمصدر محجوب، ثم تكشف المصدر وتبدأ الاضمحلال بيدك وتسجّل عدّ كل فترة $20\\ \\mathrm{s}$ فور اكتمالها، لعشر فترات محسوبة على الأقل. تطرح الخلفية وترسم $\\ln$ العد الصافي ضد الزمن فيخرج خط مستقيم ميله $-\\lambda$، ومنه عمر النصف $\\ln 2/\\lambda$، وتقارنه بالمقبول لعينتك. إكمال عينة واحدة يكفي.",
tools:["عينة مولّد باريوم قصير العمر من العينات الثلاث في قائمة العينات، بحاجب تكشفه وتحجبه برافعته.","عدّاد جايجر يعدّ نبضات كل فترة $20\\ \\mathrm{s}$ على حدة.","مفتاح بدء الاضمحلال في القائمة الجانبية أو على العداد.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر العينة من قائمة العينات؛ صفوف كل عينة محفوظة كما تركتها.","والمصدر محجوب سجّل فترة الخلفية أولًا.","اكشف المصدر وابدأ الاضمحلال، ثم سجّل كل فترة $20\\ \\mathrm{s}$ فور اكتمالها؛ والتسجيل قبل اكتمال الفترة مرفوض وسببه مسمّى.","واصل عشر فترات محسوبة على الأقل؛ فالفترة المكررة مستبعدة وسببها مسمّى.","راجع الجدول والرسم: $\\ln$ العد الصافي ضد الزمن على خط هابط مستقيم.","استخرج $\\lambda$ من سالب ميل خطك وعمر النصف من $\\ln 2/\\lambda$ وقارنه بالمقبول."],
secs:[["الاضمحلال عشوائي لكنه منتظم إحصائيًا",["لا يمكن التنبؤ بلحظة اضمحلال نواة واحدة، لكن احتمال اضمحلال أي نواة في وحدة الزمن ثابت $\\lambda$ لا يتوقف على عمرها. لذلك يهبط عدد النوى الباقية، ونشاطها معه، بمعدل يتناسب مع العدد نفسه."],[]],
["قانون الاضمحلال الأسي",["إذا كان $N$ عدد النوى الباقية فمعدل نقصانه $-\\lambda N$، وحل المعادلة أسي هابط. عدّ فترة ثابتة يتناسب مع النشاط، فبعد طرح الخلفية:"],["N(t) = N_0\\,e^{-\\lambda t}"]],
["عمر النصف",["عمر النصف $T_{1/2}$ هو الزمن الذي يهبط فيه النشاط إلى نصفه، أي $e^{-\\lambda T_{1/2}}=1/2$، ومنه العلاقة التي تربطه بثابت الاضمحلال:"],["T_{1/2} = \\frac{\\ln 2}{\\lambda}"]],
["معادلة العمل",["أخذ اللوغاريتم يخطّط الأسي: رسم $\\ln$ العد الصافي ضد الزمن خط مستقيم ميله $-\\lambda$، وعمر النصف من الميل وحده:"],["\\ln N = \\ln N_0 - \\lambda t","\\text{slope} = -\\lambda"]]],
figcap:"جهاز التجربة. مولّد باريوم قصير العمر بحاجب، وعدّاد جايجر يسجّل عدّ كل فترة 20 ثانية على حدة منذ بدء الاضمحلال.",
tabs:[{cap:"نوع الصف والفترة وزمنها وعدّ 20 ثانية والصافي ولوغاريتمه.",cols:["النوع","الفترة","t (s)","العدّ في 20 s","العد الصافي","ln العد الصافي"],rows:11,note:"فترة خلفية والمصدر محجوب أولًا، ثم عشر فترات محسوبة على الأقل. الخلايا فارغة لقراءاتك أنت من العداد."}],
gcap:"رسم $\\ln$ العد الصافي ضد الزمن من القراءات المسجلة. الخط المتوقع مستقيم هابط ميله $-\\lambda$.",
gnote:"نسيان طرح الخلفية يجعل ذيل المنحنى يستقيم كذبًا عند الأزمنة المتأخرة حيث يقارب العد الصافي الخلفية.",
concl:"عمر النصف يُستخرج من ميل خط لأن اللوغاريتم يخطّط الاضمحلال الأسي تمامًا. أكبر مصادر الخطأ: نسيان طرح الخلفية، وتسجيل فترة لم تكتمل، والظن أن النشاط يهبط خطيًا إلى الصفر. فترات كثيرة وخلفية مقاسة أولًا يعطيان أفضل نتيجة."},
en:{aim:"To measure the half-life of a short-lived isotope from its decay curve. You first record a background interval with the source shielded, then uncover the source, start the decay by hand and record the count of each $20\\ \\mathrm{s}$ interval as it completes, for at least ten counted intervals. Subtracting the background, the graph of $\\ln$ net count against time is a straight line of slope $-\\lambda$, giving the half-life $\\ln 2/\\lambda$ to compare with the accepted value for your sample. Completing one sample is enough.",
tools:["A short-lived barium generator sample from the three in the sample popover, with a shield you uncover and cover by its lever.","A Geiger counter counting the pulses of each $20\\ \\mathrm{s}$ interval separately.","The decay start switch in the side menu or on the counter.","The readings table and graph in the workspace."],
steps:["Choose the sample from the sample popover; each sample keeps its own rows.","With the source shielded record the background interval first.","Uncover the source and start the decay, then record each $20\\ \\mathrm{s}$ interval as it completes; recording before an interval completes is refused and the reason named.","Continue for at least ten counted intervals; a repeated interval is excluded and the reason named.","Review the table and graph: $\\ln$ net count against time on a straight falling line.","Extract $\\lambda$ from the negative of your slope and the half-life from $\\ln 2/\\lambda$, and compare it with the accepted value."],
secs:[["Decay is random but statistically regular",["The decay moment of one nucleus cannot be predicted, but the probability that any nucleus decays per unit time is a constant $\\lambda$ independent of its age. The number of surviving nuclei, and the activity with it, therefore falls at a rate proportional to the number itself."],[]],
["The exponential decay law",["If $N$ is the number of surviving nuclei its rate of decrease is $-\\lambda N$, whose solution is a falling exponential. The count in a fixed interval is proportional to the activity, so after subtracting the background:"],["N(t) = N_0\\,e^{-\\lambda t}"]],
["Half-life",["The half-life $T_{1/2}$ is the time for the activity to fall to half, that is $e^{-\\lambda T_{1/2}}=1/2$, giving its relation to the decay constant:"],["T_{1/2} = \\frac{\\ln 2}{\\lambda}"]],
["The working equation",["Taking logarithms linearises the exponential: the graph of $\\ln$ net count against time is a straight line of slope $-\\lambda$, and the half-life comes from the slope alone:"],["\\ln N = \\ln N_0 - \\lambda t","\\text{slope} = -\\lambda"]]],
figcap:"The apparatus. A short-lived barium generator with a shield, and a Geiger counter recording the count of each 20 s interval separately from the start of the decay.",
tabs:[{cap:"Row kind, interval, its time, 20 s count, net count and its logarithm.",cols:["Kind","Interval","t (s)","Count in 20 s","Net count","ln net count"],rows:11,note:"A background interval with the source shielded first, then at least ten counted intervals. The cells are empty for your own readings from the counter."}],
gcap:"The graph of $\\ln$ net count against time from the recorded readings. The expected line is straight and falling with slope $-\\lambda$.",
gnote:"Forgetting to subtract the background makes the tail of the curve falsely straighten at late times where the net count approaches the background.",
concl:"The half-life comes from a slope because the logarithm linearises the exponential decay exactly. The largest error sources are forgetting the background subtraction, recording an interval that has not completed, and supposing the activity falls linearly to zero. Many intervals and a background measured first give the best result."}};
NW_TH[43]={fig:"binding",graph:"peak",brandAr:"أوربيتا — نووية",brandEn:"Orbita — Nuclear",
xAr:"العدد الكتلي A",xEn:"Mass number A",yAr:"B/A (MeV لكل نوية)",yEn:"B/A (MeV per nucleon)",
ar:{aim:"قياس طاقة الربط لكل نوية لأنوية مختارة وتحديد أكثرها استقرارًا عند قمة منحنى $B/A$. تشغّل مطياف الكتلة بمفتاحه وتسحب عربة الاختيار بيدك إلى كل نواة وتقرأ كتلتها الذرية على العداد وتسجّلها بنفسك، لثماني أنوية مختلفة على الأقل بينها خفيفة وثقيلة والحديد-56 وثلاث من منطقة الحديد على الأقل. تحسب عيب الكتلة وطاقة الربط لكل نواة بالتعويض، وترسم $B/A$ ضد $A$ فتحدد الذروة وميل منطقة الحديد. إكمال صينية أنوية واحدة يكفي.",
tools:["صينية أنوية من الصواني الثلاث في قائمة العينات، فيها أنوية خفيفة وثقيلة ومنطقة الحديد.","مطياف كتلة تشغّله بمفتاحه، تيار مغناطيسه عند قيمته الاسمية المعلنة.","عربة اختيار تسحبها بيدك إلى النواة وعداد يقرأ كتلتها الذرية بوحدة $\\mathrm{u}$.","ثوابت معلنة على المنصة: كتلة ذرة الهيدروجين وكتلة النيوترون ومعامل التحويل $931.5\\ \\mathrm{MeV/u}$.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر صينية الأنوية من قائمة العينات؛ صفوف كل صينية محفوظة كما تركتها.","شغّل المطياف وتأكد أن تيار المغناطيس عند قيمته الاسمية؛ فالتيار المنحرف يزيح الكتلة وصفّه مستبعد باسمه، والتسجيل والمطياف مطفأ مرفوض.","اسحب العربة بيدك إلى نواة، واقرأ كتلتها الذرية على العداد وسجّل الصف.","كرر عند ثماني أنوية مختلفة على الأقل بينها خفيفة وثقيلة والحديد-56 وثلاث من منطقة الحديد على الأقل؛ فالنواة المكررة مستبعدة وسببها مسمّى.","احسب $B$ و$B/A$ لكل نواة بالتعويض، وراجع منحنى $B/A$ ضد $A$ وذروته.","حدّد نواة الذروة وميل منطقة الحديد وقارنهما بالمقبول."],
secs:[["عيب الكتلة",["كتلة النواة أقل دائمًا من مجموع كتل بروتوناتها ونيوتروناتها منفردة، والفرق هو عيب الكتلة. لأن الكتلة الذرية المقاسة تشمل إلكترونات الذرة، تُستخدم كتلة ذرة الهيدروجين $m_H$ لكل بروتون فتتلاشى كتل الإلكترونات من الطرفين:"],["\\Delta m = Z\\,m_H + N\\,m_n - M"]],
["طاقة الربط",["عيب الكتلة هو الكتلة التي تحولت إلى طاقة ربط عند تكوّن النواة، بعلاقة أينشتاين. بوحدة الكتل الذرية يكون معامل التحويل $931.5\\ \\mathrm{MeV}$ لكل $\\mathrm{u}$:"],["B = \\Delta m\\,c^2"]],
["طاقة الربط لكل نوية",["الاستقرار يقاس بنصيب كل نوية من طاقة الربط، لا بالمجموع الذي يكبر مع الحجم. قسمة $B$ على عدد الكتلة $A=Z+N$ تعطي منحنى يصعد حادًا للأنوية الخفيفة، ويبلغ ذروته عند الحديد-56، ثم يهبط ببطء للثقيلة:"],["\\frac{B}{A} = \\frac{\\left[Z\\,m_H + N\\,m_n - M\\right]c^2}{A}"]],
["الانشطار والاندماج وميل منطقة الحديد",["الأنوية الأخف من الحديد تكسب طاقة بالاندماج نحو الذروة، والأثقل تكسبها بالانشطار نحوها، والحديد نفسه لا يكسب من أيهما. ميل $B$ ضد $A$ في منطقة الحديد هو طاقة الربط لكل نوية هناك، ويُقرأ من خط الأنوية الثلاث على الأقل حول الذروة."],[]]],
figcap:"جهاز التجربة. صينية أنوية وعربة اختيار تنزلق إلى كل نواة، ومطياف كتلة بتيار مغناطيس اسمي يقرأ الكتلة الذرية على عداده.",
tabs:[{cap:"النواة وعدداها وكتلتها الذرية وطاقة ربطها ونصيب النوية منها.",cols:["النواة","Z","A","M (u)","B (MeV)","B/A (MeV)"],rows:10,note:"ثماني أنوية مختلفة على الأقل بينها خفيفة وثقيلة والحديد-56 وثلاث من منطقة الحديد على الأقل. الخلايا فارغة لقراءاتك أنت من عداد المطياف وحسابك."}],
gcap:"رسم $B/A$ ضد $A$ من قيمك المحسوبة. المنحنى المتوقع يصعد للأنوية الخفيفة ويبلغ ذروته عند الحديد-56 ثم يهبط ببطء للثقيلة.",
gnote:"أثقل نواة ليست الأكثر ربطًا لكل نوية؛ الذروة عند الحديد هي ما يجعل الاندماج والانشطار معًا مصدرَي طاقة.",
concl:"أكثر الأنوية استقرارًا تُحدد من ذروة منحنى $B/A$ لأن نصيب النوية هو مقياس الاستقرار لا مجموع طاقة الربط. أكبر مصادر الخطأ: نسيان إلكترونات الكتلة الذرية فلا تُستخدم كتلة ذرة الهيدروجين، وقياس بتيار مغناطيس منحرف، وحصر الأنوية في منطقة واحدة. أنوية ممتدة من الخفيفة إلى الثقيلة مع الحديد ومنطقته تعطي أفضل منحنى."},
en:{aim:"To measure the binding energy per nucleon of chosen nuclei and identify the most stable at the peak of the $B/A$ curve. You switch on the mass spectrometer and drag the selector carriage by hand to each nucleus, reading and recording its atomic mass on the readout yourself, for at least eight distinct nuclei including light and heavy ones, iron-56 and at least three from the iron region. You compute the mass defect and binding energy of each nucleus by substitution, and graph $B/A$ against $A$ to find the peak and the iron-region slope. Completing one nucleus tray is enough.",
tools:["A nucleus tray from the three in the sample popover, holding light, heavy and iron-region nuclei.","A mass spectrometer you switch on, its magnet current at the stated nominal value.","A selector carriage you drag by hand to the nucleus and a readout giving its atomic mass in $\\mathrm{u}$.","Stated constants on the bench: the hydrogen atom mass, the neutron mass and the conversion $931.5\\ \\mathrm{MeV/u}$.","The readings table and graph in the workspace."],
steps:["Choose the nucleus tray from the sample popover; each tray keeps its own rows.","Switch on the spectrometer and check the magnet current is at its nominal value; a drifted current shifts the mass and its row is excluded by name, and recording with the spectrometer off is refused.","Drag the carriage by hand to a nucleus, read its atomic mass on the readout and record the row.","Repeat for at least eight distinct nuclei including light and heavy ones, iron-56 and at least three from the iron region; a repeated nucleus is excluded and the reason named.","Compute $B$ and $B/A$ for each nucleus by substitution, and review the curve of $B/A$ against $A$ and its peak.","Identify the peak nucleus and the iron-region slope and compare them with the accepted values."],
secs:[["Mass defect",["A nucleus always weighs less than the sum of its separate protons and neutrons, and the difference is the mass defect. Because the measured atomic mass includes the atom's electrons, the hydrogen atom mass $m_H$ is used for each proton so the electron masses cancel from both sides:"],["\\Delta m = Z\\,m_H + N\\,m_n - M"]],
["Binding energy",["The mass defect is the mass converted into binding energy when the nucleus formed, by Einstein's relation. In atomic mass units the conversion is $931.5\\ \\mathrm{MeV}$ per $\\mathrm{u}$:"],["B = \\Delta m\\,c^2"]],
["Binding energy per nucleon",["Stability is measured by each nucleon's share of the binding energy, not by the total that grows with size. Dividing $B$ by the mass number $A=Z+N$ gives a curve rising steeply for light nuclei, peaking at iron-56, then falling slowly for heavy ones:"],["\\frac{B}{A} = \\frac{\\left[Z\\,m_H + N\\,m_n - M\\right]c^2}{A}"]],
["Fission, fusion and the iron-region slope",["Nuclei lighter than iron gain energy by fusing toward the peak, heavier ones by fissioning toward it, and iron itself gains from neither. The slope of $B$ against $A$ in the iron region is the binding energy per nucleon there, read from the line of the at least three nuclei around the peak."],[]]],
figcap:"The apparatus. A nucleus tray with a selector carriage sliding to each nucleus, and a mass spectrometer at nominal magnet current reading the atomic mass on its readout.",
tabs:[{cap:"Nucleus, its numbers, atomic mass, binding energy and the per-nucleon share.",cols:["Nucleus","Z","A","M (u)","B (MeV)","B/A (MeV)"],rows:10,note:"At least eight distinct nuclei including light and heavy ones, iron-56 and at least three from the iron region. The cells are empty for your own readings from the spectrometer readout and your calculation."}],
gcap:"The graph of $B/A$ against $A$ from your computed values. The expected curve rises for light nuclei, peaks at iron-56, then falls slowly for heavy ones.",
gnote:"The heaviest nucleus is not the most bound per nucleon; the iron peak is what makes both fusion and fission energy sources.",
concl:"The most stable nucleus is identified from the peak of the $B/A$ curve because the per-nucleon share, not the total binding energy, measures stability. The largest error sources are forgetting the atomic mass electrons so the hydrogen atom mass is not used, measuring at a drifted magnet current, and confining the nuclei to one region. Nuclei extended from light to heavy with iron and its region give the best curve."}};
NW_TH[44]={fig:"absorber",graph:"lineNeg",brandAr:"أوربيتا — نووية",brandEn:"Orbita — Nuclear",
xAr:"سمك الرصاص x (mm)",xEn:"Lead thickness x (mm)",yAr:"ln المعدل الصافي (/min)",yEn:"ln net rate (/min)",
ar:{aim:"التمييز بين نفاذ أشعة ألفا وبيتا وجاما وقياس سمكَي النصف لبيتا في الألومنيوم وجاما في الرصاص. تسجّل أولًا صف الخلفية والمصراع مغلق، ثم بمصدر ألفا تسجّل بلا ممتص ثم بالورقة فينهار المعدل إلى الخلفية، وبمصدر بيتا عند خمسة سماكات ألومنيوم مختلفة على الأقل، وبمصدر جاما عند ستة سماكات رصاص مختلفة على الأقل، قارئًا عدّ $120\\ \\mathrm{s}$ ومسجّلًا بنفسك بعد فتح المصراع وسحب عجلة الممتصات بيدك. ترسم $\\ln$ المعدل الصافي ضد السمك لكل سلسلة فيخرج خط ميله $-\\mu$ وسمك النصف $\\ln 2/\\mu$. إكمال مجموعة نشاط واحدة يكفي.",
tools:["مصادر ألفا وبيتا وجاما من مجموعة النشاط في قائمة العينات، بمصراع تفتحه برافعته وتبدّل المصدر من القائمة الجانبية.","عجلة ممتصات تسحبها بيدك: ورقة، وسماكات ألومنيوم معلنة، وسماكات رصاص معلنة.","عدّاد جايجر يقرأ عدّ $120\\ \\mathrm{s}$ عند كل إعداد.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر مجموعة النشاط من قائمة العينات؛ صفوف كل مجموعة محفوظة كما تركتها.","والمصراع مغلق سجّل صف الخلفية أولًا.","بمصدر ألفا سجّل بلا ممتص ثم بالورقة: المعدل ينهار إلى الخلفية.","بمصدر بيتا سجّل عند خمسة سماكات ألومنيوم مختلفة على الأقل، وبمصدر جاما عند ستة سماكات رصاص مختلفة على الأقل؛ فالممتص الخاطئ للمصدر مستبعد باسمه، والسمك المكرر مستبعد، وصف والمصراع مغلق مستبعد.","راجع الجدول والرسمين: $\\ln$ المعدل الصافي ضد السمك على خط هابط لكل سلسلة.","استخرج $\\mu$ من سالب ميل كل خط وسمك النصف من $\\ln 2/\\mu$ وقارنهما بالمقبول."],
secs:[["ثلاثة إشعاعات، ثلاث قدرات نفاذ",["ألفا نواة هيليوم ثقيلة مشحونة تؤيّن بقوة وتفقد طاقتها في مسافة قصيرة، فتوقفها ورقة. بيتا إلكترون أخف ينفذ أبعد ويوقفه معدن رفيع غالبًا. جاما فوتون بلا شحنة لا يوقف عند سمك محدد، بل يضعف تدريجيًا ويحتاج رصاصًا سميكًا. التأين الأقوى يقابله النفاذ الأضعف."],[]],
["الامتصاص الأسي",["كل طبقة رقيقة من الممتص تزيل الكسر نفسه من الإشعاع الباقي، فالمعدل الصافي بعد طرح الخلفية يهبط أسيًا مع السمك $x$ بمعامل امتصاص $\\mu$ للمادة والإشعاع:"],["R(x) = R_b + R_0\\,e^{-\\mu x}"]],
["سمك النصف",["سمك النصف $x_{1/2}$ هو السمك الذي يهبط عنده المعدل الصافي إلى نصفه، أي $e^{-\\mu x_{1/2}}=1/2$، ومنه:"],["x_{1/2} = \\frac{\\ln 2}{\\mu}"]],
["معادلة العمل",["رسم $\\ln$ المعدل الصافي ضد السمك خط مستقيم ميله $-\\mu$، لبيتا في الألومنيوم ولجاما في الرصاص كل على حدة، وسمك النصف من الميل وحده:"],["\\ln(R-R_b) = \\ln R_0 - \\mu x","\\text{slope} = -\\mu"]]],
figcap:"جهاز التجربة. مصدر ألفا أو بيتا أو جاما بمصراع، وعجلة ممتصات بورقة وألومنيوم ورصاص بسماكات معلنة، وعدّاد جايجر يقرأ عدّ 120 ثانية.",
tabs:[{cap:"المصدر والممتص وسمكه وعدّ 120 ثانية والمعدل، لسلسلتي بيتا وجاما وفحص ألفا.",cols:["المصدر","الممتص","x (mm)","العدّ في 120 s","R (/min)"],rows:13,note:"خلفية أولًا، ثم ألفا بلا ممتص وبالورقة، وبيتا عند خمسة سماكات ألومنيوم على الأقل، وجاما عند ستة سماكات رصاص على الأقل. الخلايا فارغة لقراءاتك أنت من العداد."}],
gcap:"رسم $\\ln$ المعدل الصافي لجاما ضد سمك الرصاص من القراءات المسجلة، ومثله لبيتا ضد سمك الألومنيوم. الخط المتوقع مستقيم هابط ميله $-\\mu$.",
gnote:"الرصاص لا يوقف جاما تمامًا عند سمك ما؛ كل سمك نصف إضافي ينصّف الباقي فقط، ولهذا الخط مستقيم بلا نهاية حادة.",
concl:"سمك النصف يُستخرج من ميل خط لأن الامتصاص الأسي يخطّطه اللوغاريتم بعد طرح الخلفية. أكبر مصادر الخطأ: قياس بيتا بممتصات رصاص أو جاما بورق، ونسيان طرح الخلفية، والظن أن لجاما مدى قاطعًا. الممتص الصحيح لكل مصدر وسماكات ممتدة يعطيان أفضل نتيجة."},
en:{aim:"To distinguish the penetration of alpha, beta and gamma radiation and measure the half-value thicknesses of beta in aluminium and gamma in lead. You first record the background row with the shutter closed, then with the alpha source record with no absorber and then with paper as the rate collapses to background, with the beta source at at least five distinct aluminium thicknesses, and with the gamma source at at least six distinct lead thicknesses, reading and recording the $120\\ \\mathrm{s}$ count yourself after opening the shutter and dragging the absorber wheel by hand. The graph of $\\ln$ net rate against thickness for each series is a line of slope $-\\mu$, giving the half-value thickness $\\ln 2/\\mu$. Completing one activity set is enough.",
tools:["Alpha, beta and gamma sources from the activity set in the sample popover, with a shutter you open by its lever and source switching in the side menu.","An absorber wheel you drag by hand: paper, stated aluminium thicknesses and stated lead thicknesses.","A Geiger counter reading the $120\\ \\mathrm{s}$ count at each setting.","The readings table and graph in the workspace."],
steps:["Choose the activity set from the sample popover; each set keeps its own rows.","With the shutter closed record the background row first.","With the alpha source record with no absorber then with paper: the rate collapses to background.","With the beta source record at at least five distinct aluminium thicknesses, and with the gamma source at at least six distinct lead thicknesses; the wrong absorber for a source is excluded by name, a repeated thickness is excluded, and a row with the shutter closed is excluded.","Review the table and both graphs: $\\ln$ net rate against thickness on a falling line for each series.","Extract $\\mu$ from the negative of each slope and the half-value thickness from $\\ln 2/\\mu$, and compare them with the accepted values."],
secs:[["Three radiations, three penetrations",["Alpha is a heavy charged helium nucleus that ionises strongly and loses its energy in a short distance, so paper stops it. Beta is a lighter electron that penetrates further and a thin metal usually stops it. Gamma is an uncharged photon that is not stopped at a definite thickness but weakened gradually, needing thick lead. The strongest ionisation goes with the weakest penetration."],[]],
["Exponential absorption",["Each thin layer of absorber removes the same fraction of the remaining radiation, so the net rate after subtracting the background falls exponentially with thickness $x$, with absorption coefficient $\\mu$ for the material and radiation:"],["R(x) = R_b + R_0\\,e^{-\\mu x}"]],
["Half-value thickness",["The half-value thickness $x_{1/2}$ is the thickness at which the net rate falls to half, that is $e^{-\\mu x_{1/2}}=1/2$, giving:"],["x_{1/2} = \\frac{\\ln 2}{\\mu}"]],
["The working equation",["The graph of $\\ln$ net rate against thickness is a straight line of slope $-\\mu$, for beta in aluminium and gamma in lead separately, and the half-value thickness comes from the slope alone:"],["\\ln(R-R_b) = \\ln R_0 - \\mu x","\\text{slope} = -\\mu"]]],
figcap:"The apparatus. An alpha, beta or gamma source with a shutter, an absorber wheel with paper, aluminium and lead of stated thicknesses, and a Geiger counter reading 120 s counts.",
tabs:[{cap:"Source, absorber, its thickness, 120 s count and rate, for the beta and gamma series and the alpha check.",cols:["Source","Absorber","x (mm)","Count in 120 s","R (/min)"],rows:13,note:"Background first, then alpha with no absorber and with paper, beta at at least five aluminium thicknesses, gamma at at least six lead thicknesses. The cells are empty for your own readings from the counter."}],
gcap:"The graph of $\\ln$ net gamma rate against lead thickness from the recorded readings, and likewise beta against aluminium thickness. The expected line is straight and falling with slope $-\\mu$.",
gnote:"Lead does not stop gamma completely at some thickness; each added half-value thickness only halves what remains, so the line is straight with no sharp end.",
concl:"The half-value thickness comes from a slope because the logarithm linearises exponential absorption after the background subtraction. The largest error sources are measuring beta with lead absorbers or gamma with paper, forgetting the background subtraction, and supposing gamma has a sharp range. The right absorber for each source and extended thicknesses give the best result."}};
NW_TH[52]={fig:"carbon",graph:"lineNeg",brandAr:"أوربيتا — نووية",brandEn:"Orbita — Nuclear",
xAr:"عمر القياسية (سنة)",xEn:"Standard age (yr)",yAr:"ln المعدل الصافي (/min)",yEn:"ln net rate (/min)",
ar:{aim:"تأريخ عينتين أثريتين مجهولتين بالكربون-14 من خط معايرة تبنيه بنفسك. تسجّل أولًا صف الخلفية والمصراع مغلق، ثم تسحب صينية العينات بيدك إلى القياسيات السبع معلومة العمر كلها وتقرأ عدّ $600\\ \\mathrm{s}$ لكل واحدة وتسجّله، ثم تقيس المجهولتين بالطريقة نفسها. ترسم $\\ln$ المعدل الصافي ضد عمر القياسيات فيخرج خط معايرة ميله $-\\lambda$ ومنه عمر النصف، وتقرأ عمري المجهولتين من معدليهما على خطك وتقارنهما بالمقبول. إكمال موقع واحد يكفي.",
tools:["قياسيات سبع معلومة العمر وعينتان مجهولتان من موقع الحفريات في قائمة العينات.","صينية عينات تسحبها بيدك إلى العينة، ومصراع تفتحه برافعته.","عدّاد يقرأ عدّ $600\\ \\mathrm{s}$ لكل عينة.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر موقع الحفريات من قائمة العينات؛ صفوف كل موقع محفوظة كما تركتها.","والمصراع مغلق سجّل صف الخلفية أولًا.","قِس القياسيات السبع معلومة العمر كلها، عدّ $600\\ \\mathrm{s}$ لكل واحدة، وسجّل كل صف؛ فالقياسية المكررة مستبعدة وصف والمصراع مغلق مستبعد باسمه.","ثم قِس المجهولتين وسجّلهما؛ فعمراهما يُقرآن من خط قياسياتك في الاستخراج.","راجع الجدول والرسم: $\\ln$ المعدل الصافي ضد عمر القياسيات على خط هابط مستقيم.","استخرج عمر النصف من ميل خطك وعمري المجهولتين من معدليهما عليه وقارن بالمقبول."],
secs:[["الكربون-14 في الأحياء والأموات",["يتكوّن الكربون-14 في الغلاف الجوي باستمرار ويدخل الأنسجة الحية بنسبة ثابتة تقريبًا، فمعدل نشاط الكائن الحي ثابت. عند موته يتوقف التبادل ويبدأ الكربون-14 الباقي في الاضمحلال وحده، فمعدل العينة ساعة تبدأ من لحظة الموت."],[]],
["قانون التأريخ",["المعدل الصافي بعد طرح الخلفية يهبط أسيًا مع عمر العينة $t$ بثابت اضمحلال الكربون-14، وعمر نصفه $5730$ سنة:"],["R(t) = R_0\\,e^{-\\lambda t}","\\lambda = \\frac{\\ln 2}{5730\\ \\mathrm{yr}}"]],
["خط المعايرة",["بدل الاعتماد على ثابت محفوظ، تُقاس قياسيات معلومة العمر في الجهاز نفسه والجلسة نفسها. رسم $\\ln$ المعدل الصافي ضد العمر خط مستقيم ميله $-\\lambda$ وقاطعه $\\ln R_0$، فيعاير الجهاز والخلفية معًا:"],["\\ln R = \\ln R_0 - \\lambda t"]],
["قراءة عمر المجهولة",["عمر أي مجهولة يُقرأ عكسيًا من معدلها على خط المعايرة، لا من نسبة مفردة إلى مرجعية واحدة. حدود الطريقة واضحة: بعد نحو عشرة أعمار نصف يغرق المعدل في الخلفية، فلا تصلح لملايين السنين:"],["t = \\frac{\\ln R_0 - \\ln R}{\\lambda}"]]],
figcap:"جهاز التجربة. صينية عينات فيها قياسيات معلومة العمر ومجهولتان، ومصراع وعدّاد يقرأ عدّ 600 ثانية لكل عينة.",
tabs:[{cap:"العينة وعمرها المعلوم وعدّ 600 ثانية والمعدل ولوغاريتم الصافي.",cols:["العينة","العمر المعلوم (سنة)","العدّ في 600 s","R (/min)","ln المعدل الصافي"],rows:10,note:"خلفية أولًا، ثم القياسيات السبع كلها والمجهولتان. الخلايا فارغة لقراءاتك أنت من العداد."}],
gcap:"رسم $\\ln$ المعدل الصافي ضد عمر القياسيات من القراءات المسجلة. الخط المتوقع مستقيم هابط ميله $-\\lambda$، وعمرا المجهولتين يُقرآن من معدليهما عليه.",
gnote:"نسيان طرح الخلفية يجعل العينات القديمة تبدو أصغر عمرًا، لأن الخلفية ترفع معدلها الصافي الظاهر.",
concl:"عمر المجهولة يُقرأ من خط معايرة لأن القياسيات في الجلسة نفسها تعاير الجهاز والخلفية معًا، لا من ثابت محفوظ. أكبر مصادر الخطأ: نسيان طرح الخلفية، وتأريخ مجهولة دون معايرة، وتجاوز حد الطريقة عند الأعمار الكبيرة. قياسيات ممتدة الأعمار وخلفية مقاسة أولًا يعطيان أفضل تأريخ."},
en:{aim:"To date two unknown archaeological samples by carbon-14 from a calibration line you build yourself. You first record the background row with the shutter closed, then drag the sample tray by hand to all seven standards of known age, reading and recording a $600\\ \\mathrm{s}$ count for each, then measure the two unknowns the same way. The graph of $\\ln$ net rate against standard age is a calibration line of slope $-\\lambda$ giving the half-life, and the ages of the unknowns are read from their rates on your line and compared with the accepted ages. Completing one site is enough.",
tools:["Seven standards of known age and two unknown samples from the excavation site in the sample popover.","A sample tray you drag by hand to the sample, and a shutter you open by its lever.","A counter reading a $600\\ \\mathrm{s}$ count for each sample.","The readings table and graph in the workspace."],
steps:["Choose the excavation site from the sample popover; each site keeps its own rows.","With the shutter closed record the background row first.","Measure all seven standards of known age, a $600\\ \\mathrm{s}$ count each, and record every row; a repeated standard is excluded and a row with the shutter closed is excluded by name.","Then measure the two unknowns and record them; their ages are read from your standards line in the extraction.","Review the table and graph: $\\ln$ net rate against standard age on a straight falling line.","Extract the half-life from your slope and the ages of the unknowns from their rates on it, and compare with the accepted values."],
secs:[["Carbon-14 in the living and the dead",["Carbon-14 forms continuously in the atmosphere and enters living tissue at a roughly constant ratio, so a living organism's activity rate is steady. At death exchange stops and the remaining carbon-14 decays alone, so a sample's rate is a clock starting at the moment of death."],[]],
["The dating law",["The net rate after subtracting the background falls exponentially with sample age $t$ at the carbon-14 decay constant, its half-life being $5730$ years:"],["R(t) = R_0\\,e^{-\\lambda t}","\\lambda = \\frac{\\ln 2}{5730\\ \\mathrm{yr}}"]],
["The calibration line",["Instead of relying on a remembered constant, standards of known age are measured in the same apparatus and session. The graph of $\\ln$ net rate against age is a straight line of slope $-\\lambda$ and intercept $\\ln R_0$, calibrating apparatus and background together:"],["\\ln R = \\ln R_0 - \\lambda t"]],
["Reading an unknown age",["Any unknown's age is read back from its rate on the calibration line, not from a single ratio to one reference. The method's limit is clear: after about ten half-lives the rate drowns in the background, so it cannot reach millions of years:"],["t = \\frac{\\ln R_0 - \\ln R}{\\lambda}"]]],
figcap:"The apparatus. A sample tray holding standards of known age and two unknowns, with a shutter and a counter reading a 600 s count for each sample.",
tabs:[{cap:"Sample, its known age, 600 s count, rate and logarithm of the net rate.",cols:["Sample","Known age (yr)","Count in 600 s","R (/min)","ln net rate"],rows:10,note:"Background first, then all seven standards and the two unknowns. The cells are empty for your own readings from the counter."}],
gcap:"The graph of $\\ln$ net rate against standard age from the recorded readings. The expected line is straight and falling with slope $-\\lambda$, and the unknowns' ages are read from their rates on it.",
gnote:"Forgetting to subtract the background makes old samples look younger, because the background lifts their apparent net rate.",
concl:"An unknown's age is read from a calibration line because standards in the same session calibrate apparatus and background together, not from a remembered constant. The largest error sources are forgetting the background subtraction, dating an unknown without calibration, and exceeding the method's limit at great ages. Standards extended in age and a background measured first give the best dating."}};
NW_TH[59]={fig:"accelerator",graph:"line0",brandAr:"أوربيتا — نووية",brandEn:"Orbita — Nuclear",
xAr:"1/B (mT⁻¹)",xEn:"1/B (mT⁻¹)",yAr:"نصف القطر r (cm)",yEn:"Radius r (cm)",
ar:{aim:"قياس الصلابة المغناطيسية $p/q$ لشعاع إلكتروني من انحناء مساره في مجال مغناطيسي. تفتح مصراع البندقية وتثبّت جهد التسريع عند قيمة بندقيتك المعلنة ($150$ أو $200$ أو $250\\ \\mathrm{V}$)، ثم تغيّر المجال $B$ بمقبضه بين $0.5$ و$2\\ \\mathrm{mT}$ وتسحب علامة القطر بيدك إلى الحافة البعيدة للمسار المضيء وتقرأ القطر وتسجّله، لثمانية مجالات مختلفة على الأقل. ترسم $r$ ضد $1/B$ فيخرج خط من الأصل ميله $p/q$، وتقارنه بالقيمة النسبية المحسوبة من جهدك. إكمال بندقية واحدة يكفي.",
tools:["بندقية إلكترونات من البنادق الثلاث في قائمة العينات، جهدها المعلن $150$ أو $200$ أو $250\\ \\mathrm{V}$، بمصراع تفتحه بيدك.","مقبضا الجهد والمجال المغناطيسي وعداداتهما، والمجال بين $0.5$ و$2\\ \\mathrm{mT}$.","علامة قطر تسحبها بيدك إلى الحافة البعيدة للمسار المضيء على مسطرة الحجرة.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر بندقية الإلكترونات من قائمة العينات؛ صفوف كل بندقية محفوظة كما تركتها.","افتح المصراع وثبّت جهد التسريع عند قيمة البندقية المعلنة؛ فتغيير الجهد أثناء السلسلة يخلط خطين.","غيّر المجال $B$ بمقبضه بين $0.5$ و$2\\ \\mathrm{mT}$، واسحب علامة القطر بيدك إلى الحافة البعيدة للمسار المضيء، واقرأ القطر وسجّل الصف.","كرر عند ثمانية مجالات مختلفة على الأقل؛ فالمجال المكرر مستبعد، وقطر خارج شبكة القياس مستبعد، وصف والمصراع مغلق مرفوض، وتجاوز مدى الفولتميتر مرفوض باسمه.","راجع الجدول والرسم: $r$ ضد $1/B$ على خط مستقيم يمر بالأصل.","استخرج $p/q$ من ميل خطك وقارنه بالقيمة النسبية من جهدك."],
secs:[["قوة لورنتز والمسار الدائري",["إلكترون يتحرك عموديًا على مجال مغناطيسي منتظم تؤثر فيه قوة لورنتز عمودية على سرعته دائمًا، فلا تغيّر مقدارها بل تدير اتجاهها: المسار دائرة نصف قطرها يتناسب مع الزخم ويتناسب عكسيًا مع المجال:"],["\\frac{mv^2}{r} = qvB","r = \\frac{p}{qB}"]],
["الصلابة المغناطيسية",["حاصل $Br$ ثابت للشعاع نفسه مهما تغير المجال، وهو الصلابة المغناطيسية $p/q$: مقياس مقاومة الشعاع للانحناء، وبه تُوجَّه حزم المسرّعات الحلقية بمغناطيساتها."],["Br = \\frac{p}{q}"]],
["الزخم النسبي من الجهد",["طاقة حركة الإلكترون من جهد التسريع $V$ هي $eV$، وعند مئات الفولت يبدأ التصحيح النسبي في الظهور. الزخم من علاقة الطاقة والزخم النسبية بطاقة سكون الإلكترون $511\\ \\mathrm{keV}$:"],["pc = \\sqrt{(eV)^2 + 2(eV)(511\\ \\mathrm{keV})}"]],
["معادلة العمل",["عند جهد ثابت يكون $p/q$ ثابتًا، فرسم $r$ ضد $1/B$ خط مستقيم يمر بالأصل ميله الصلابة نفسها، مستخرجة من المجالات كلها:"],["\\text{slope} = \\frac{p}{q}"]]],
figcap:"جهاز التجربة. بندقية إلكترونات تطلق شعاعها في حجرة مجال مغناطيسي فينحني مسارًا دائريًا مضيئًا، وعلامة قطر على مسطرة الحجرة تقيس قطره.",
tabs:[{cap:"المجال ومقلوبه وقطر المسار ونصف قطره عند كل إعداد.",cols:["B (mT)","1/B (mT⁻¹)","2r (cm)","r (cm)"],rows:8,note:"ثمانية مجالات مختلفة على الأقل عند جهد ثابت معلن. الخلايا فارغة لقراءاتك أنت من عداد المجال وعلامة القطر."}],
gcap:"رسم $r$ ضد $1/B$ من القراءات المسجلة. الخط المتوقع مستقيم يمر بالأصل ميله $p/q$.",
gnote:"قياس القطر على أنه نصف القطر يضاعف النتيجة؛ نصف القطر نصف ما تقرأه العلامة على الحافة البعيدة.",
concl:"الصلابة المغناطيسية تُستخرج من ميل خط لأن نصف القطر يتناسب مع مقلوب المجال عند زخم ثابت. أكبر مصادر الخطأ: تغيير الجهد وسط السلسلة فيختلط خطان، وقياس القطر نصف قطر، ونسيان التصحيح النسبي عند مئات الفولت. جهد ثابت ومجالات ممتدة يعطيان أفضل نتيجة."},
en:{aim:"To measure the magnetic rigidity $p/q$ of an electron beam from the bending of its path in a magnetic field. You open the gun shutter and fix the accelerating voltage at your gun's stated value ($150$, $200$ or $250\\ \\mathrm{V}$), then vary the field $B$ with its knob between $0.5$ and $2\\ \\mathrm{mT}$, drag the diameter marker by hand to the far edge of the glowing path, and read and record the diameter, for at least eight distinct fields. The graph of $r$ against $1/B$ is a line through the origin of slope $p/q$, compared with the relativistic value computed from your voltage. Completing one gun is enough.",
tools:["An electron gun from the three in the sample popover, its stated voltage $150$, $200$ or $250\\ \\mathrm{V}$, with a shutter you open by hand.","Voltage and magnetic field knobs with their meters, the field between $0.5$ and $2\\ \\mathrm{mT}$.","A diameter marker you drag by hand to the far edge of the glowing path on the chamber ruler.","The readings table and graph in the workspace."],
steps:["Choose the electron gun from the sample popover; each gun keeps its own rows.","Open the shutter and fix the accelerating voltage at the gun's stated value; changing the voltage during the series mixes two lines.","Vary the field $B$ with its knob between $0.5$ and $2\\ \\mathrm{mT}$, drag the diameter marker by hand to the far edge of the glowing path, read the diameter and record the row.","Repeat at at least eight distinct fields; a repeated field is excluded, a diameter off the measurement grid is excluded, a row with the shutter closed is refused, and exceeding the voltmeter range is refused by name.","Review the table and graph: $r$ against $1/B$ on a straight line through the origin.","Extract $p/q$ from your slope and compare it with the relativistic value from your voltage."],
secs:[["Lorentz force and the circular path",["An electron moving perpendicular to a uniform magnetic field feels a Lorentz force always perpendicular to its velocity, so it changes the direction but not the magnitude: the path is a circle whose radius is proportional to the momentum and inversely proportional to the field:"],["\\frac{mv^2}{r} = qvB","r = \\frac{p}{qB}"]],
["Magnetic rigidity",["The product $Br$ is constant for the same beam whatever the field, and is the magnetic rigidity $p/q$: the measure of the beam's resistance to bending, by which ring accelerators steer their beams with magnets."],["Br = \\frac{p}{q}"]],
["Relativistic momentum from the voltage",["The electron's kinetic energy from the accelerating voltage $V$ is $eV$, and at hundreds of volts the relativistic correction begins to show. The momentum follows from the relativistic energy-momentum relation with the electron rest energy $511\\ \\mathrm{keV}$:"],["pc = \\sqrt{(eV)^2 + 2(eV)(511\\ \\mathrm{keV})}"]],
["The working equation",["At fixed voltage $p/q$ is constant, so the graph of $r$ against $1/B$ is a straight line through the origin whose slope is the rigidity itself, extracted from all the fields:"],["\\text{slope} = \\frac{p}{q}"]]],
figcap:"The apparatus. An electron gun fires its beam into a magnetic-field chamber where the path bends into a glowing circle, and a diameter marker on the chamber ruler measures its diameter.",
tabs:[{cap:"Field, its reciprocal, path diameter and radius at each setting.",cols:["B (mT)","1/B (mT⁻¹)","2r (cm)","r (cm)"],rows:8,note:"At least eight distinct fields at a fixed stated voltage. The cells are empty for your own readings from the field meter and diameter marker."}],
gcap:"The graph of $r$ against $1/B$ from the recorded readings. The expected line is straight through the origin with slope $p/q$.",
gnote:"Taking the diameter as the radius doubles the result; the radius is half what the marker reads at the far edge.",
concl:"The magnetic rigidity comes from a slope because the radius is proportional to the reciprocal field at fixed momentum. The largest error sources are changing the voltage mid-series so two lines mix, taking the diameter as the radius, and forgetting the relativistic correction at hundreds of volts. A fixed voltage and extended fields give the best result."}};
NW_TH[25]={fig:"resonance",graph:"line0",brandAr:"أوربيتا — موجات",brandEn:"Orbita — Waves",
xAr:"مقلوب التردد 1/f (ms)",xEn:"1/f (ms)",yAr:"الطول الموجي λ (m)",yEn:"Wavelength λ (m)",
ar:{aim:"قياس سرعة الصوت في الهواء عند حرارة منصتك بأنبوبة رنين مغلقة الطرف. تختار حرارة المنصة من قائمة العينات ($20$ أو $25$ أو $30\\ ^\\circ\\mathrm{C}$)، وتضرب كل شوكة من الشوكات الست بلمسها، وتسحب مستوى الماء بيدك ببطء وأنت تراقب مقياس مستوى الصوت حتى تصطاد طولي الرنين الأول $L_1$ والثاني $L_2$ لكل شوكة، أو تفتح صنبور التصريف وتغلقه عند القمة ليثبت المستوى. من فرق الطولين تحسب الطول الموجي لكل شوكة، وترسم $\\lambda$ ضد $1/f$ لست شوكات على الأقل فيخرج خط يمر بالأصل ميله سرعة الصوت، وتقارنها بالمقبولة من علاقة الحرارة. إكمال حرارة واحدة يكفي.",
tools:["أنبوبة رنين مغلقة الطرف بمستوى ماء تسحبه بيدك وصنبور تصريف تفتحه وتغلقه.","ست شوكات رنانة تردداتها معلنة، تضربها بلمسها فوق فوهة الأنبوبة.","مقياس مستوى صوت يريك قمم الرنين، ووسادتا التقاط لطولي الرنين.","حرارات منصة ثلاث في قائمة العينات: $20$ و$25$ و$30\\ ^\\circ\\mathrm{C}$.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر حرارة المنصة من قائمة العينات؛ صفوف كل حرارة محفوظة كما تركتها.","اختر شوكة من القائمة الجانبية والمسها في المشهد لضربها فتطن فوق فوهة الأنبوبة.","اسحب مستوى الماء بيدك ببطء وراقب مقياس مستوى الصوت حتى قمة الرنين الأولى فالتقط $L_1$، ثم واصل إلى القمة الثانية فالتقط $L_2$، أو افتح صنبور التصريف وأغلقه عند القمة ليثبت المستوى.","سجّل صف الشوكة، وكرر الصيد لست شوكات مختلفة على الأقل؛ فالشوكة المكررة مستبعدة وسببها مسمّى، والتسجيل والصنبور مفتوح مرفوض وسببه مسمّى.","راجع الجدول والرسم: $\\lambda$ ضد $1/f$ على خط مستقيم يمر بالأصل.","استخرج سرعة الصوت من ميل خطك وقارنها بالمقبولة عند حرارتك من علاقة الحرارة."],
secs:[["الموجة الواقفة في عمود مغلق",["عند سطح الماء عقدة إزاحة لأن الهواء لا يتحرك داخل الماء، وعند الفوهة المفتوحة بطن تقريبًا. يقوى الصوت بالرنين حين يحمل طول العمود عددًا فرديًا من أرباع الطول الموجي، فالرنين الأول عند $\\lambda/4$ والثاني عند $3\\lambda/4$."],[]],
["طريقة الفرق",["طرح طولي الرنين يلغي أي خطأ ثابت في صفر المسطرة وتصحيح الفوهة معًا، لأن كليهما يزحزح الطولين بالمقدار نفسه. الفرق بين الرنينين نصف طول موجي بالضبط:"],["L_2 - L_1 = \\frac{\\lambda}{2}","\\lambda = 2(L_2 - L_1)"]],
["سرعة الصوت وحرارته",["سرعة الموجة حاصل ترددها في طولها الموجي، وسرعة الصوت في الهواء تكبر مع الحرارة المطلقة بجذرها، فالقيمة المقبولة عند حرارتك من العلاقة:"],["v = f\\lambda","v = 331.3\\sqrt{1 + \\frac{T}{273.15}}\\ \\mathrm{m/s}"]],
["معادلة العمل",["رسم $\\lambda$ ضد مقلوب التردد خط مستقيم يمر بالأصل، وميله سرعة الصوت مستخرجة من الشوكات كلها:"],["\\lambda = v\\,\\frac{1}{f}","\\text{slope} = v"]]],
figcap:"جهاز التجربة. شوكة رنانة فوق فوهة أنبوبة مغلقة الطرف بماء، ومستوى الماء يتحرك باليد حتى قمتي الرنين الأول والثاني.",
tabs:[{cap:"الشوكة وترددها وطولا الرنين وفرقهما والطول الموجي.",cols:["الشوكة","f (Hz)","L1 (cm)","L2 (cm)","الفرق (cm)","λ (m)"],rows:6,note:"ست شوكات مختلفة على الأقل عند حرارة منصة واحدة. الخلايا فارغة لقراءاتك أنت من التقاط القمتين."}],
gcap:"رسم $\\lambda$ ضد $1/f$ من القراءات المسجلة. الخط المتوقع مستقيم يمر بالأصل ميله سرعة الصوت عند حرارة المنصة.",
gnote:"أخذ $L_1$ نفسه ربع طول موجي وحساب $\\lambda=4L_1$ يدخل خطأ صفر المسطرة كله؛ الفرق $L_2-L_1$ يلغيه.",
concl:"سرعة الصوت تُستخرج من ميل خط لأن الطول الموجي يتناسب مع مقلوب التردد، وطريقة الفرق تلغي أخطاء الصفر الثابتة. أكبر مصادر الخطأ: الالتقاط والمستوى متحرك والصنبور مفتوح، وتكرار الشوكة نفسها، وحصر الشوكات في ترددات متقاربة. شوكات ممتدة التردد والتقاط ثابت عند القمة يعطيان أفضل نتيجة."},
en:{aim:"To measure the speed of sound in air at your bench temperature with a closed-end resonance tube. You choose the bench temperature from the sample popover ($20$, $25$ or $30\\ ^\\circ\\mathrm{C}$), strike each of the six forks by touching it, and drag the water level by hand slowly while watching the sound-level meter until you catch the first and second resonance lengths $L_1$ and $L_2$ for each fork, or open the drain tap and close it at the peak to fix the level. From the difference of the lengths you compute each fork's wavelength, and the graph of $\\lambda$ against $1/f$ for at least six forks is a line through the origin of slope the speed of sound, compared with the accepted value from the temperature relation. Completing one temperature is enough.",
tools:["A closed-end resonance tube with a water level you drag by hand and a drain tap you open and close.","Six tuning forks of stated frequencies, struck by touching them over the tube mouth.","A sound-level meter showing the resonance peaks, and two capture pads for the resonance lengths.","Three bench temperatures in the sample popover: $20$, $25$ and $30\\ ^\\circ\\mathrm{C}$.","The readings table and graph in the workspace."],
steps:["Choose the bench temperature from the sample popover; each temperature keeps its own rows.","Choose a fork from the side menu and touch it in the scene to strike it so it sounds over the tube mouth.","Drag the water level by hand slowly and watch the sound-level meter to the first resonance peak and capture $L_1$, then continue to the second peak and capture $L_2$, or open the drain tap and close it at the peak to fix the level.","Record the fork row, and repeat the hunt for at least six distinct forks; a repeated fork is excluded and the reason named, and recording with the tap open is refused and the reason named.","Review the table and graph: $\\lambda$ against $1/f$ on a straight line through the origin.","Extract the speed of sound from your slope and compare it with the accepted value at your temperature from the temperature relation."],
secs:[["Standing wave in a closed column",["At the water surface there is a displacement node because the air cannot move into the water, and at the open mouth approximately an antinode. The sound strengthens by resonance when the column length holds an odd number of quarter wavelengths, so the first resonance is at $\\lambda/4$ and the second at $3\\lambda/4$."],[]],
["The difference method",["Subtracting the two resonance lengths cancels any fixed ruler-zero error and the mouth correction together, because both shift the two lengths by the same amount. The difference between the resonances is exactly half a wavelength:"],["L_2 - L_1 = \\frac{\\lambda}{2}","\\lambda = 2(L_2 - L_1)"]],
["Speed of sound and its temperature",["A wave's speed is its frequency times its wavelength, and the speed of sound in air grows with the square root of absolute temperature, so the accepted value at your temperature follows:"],["v = f\\lambda","v = 331.3\\sqrt{1 + \\frac{T}{273.15}}\\ \\mathrm{m/s}"]],
["The working equation",["The graph of $\\lambda$ against reciprocal frequency is a straight line through the origin, its slope the speed of sound extracted from all the forks:"],["\\lambda = v\\,\\frac{1}{f}","\\text{slope} = v"]]],
figcap:"The apparatus. A tuning fork over the mouth of a water-closed tube, the water level moved by hand to the first and second resonance peaks.",
tabs:[{cap:"Fork, its frequency, the two resonance lengths, their difference and the wavelength.",cols:["Fork","f (Hz)","L1 (cm)","L2 (cm)","Difference (cm)","λ (m)"],rows:6,note:"At least six distinct forks at one bench temperature. The cells are empty for your own readings from capturing the two peaks."}],
gcap:"The graph of $\\lambda$ against $1/f$ from the recorded readings. The expected line is straight through the origin with slope the speed of sound at the bench temperature.",
gnote:"Taking $L_1$ itself as a quarter wavelength and computing $\\lambda=4L_1$ admits the whole ruler-zero error; the difference $L_2-L_1$ cancels it.",
concl:"The speed of sound comes from a slope because wavelength is proportional to reciprocal frequency, and the difference method cancels fixed zero errors. The largest error sources are capturing while the level moves with the tap open, repeating the same fork, and confining the forks to close frequencies. Forks extended in frequency and a steady capture at the peak give the best result."}};
NW_TH[63]={fig:"sonometer",graph:"line0",brandAr:"أوربيتا — موجات",brandEn:"Orbita — Waves",
xAr:"الشد T (N)",xEn:"Tension T (N)",yAr:"مربع السرعة (2fL)² ((m/s)²)",yEn:"(2fL)² ((m/s)²)",
ar:{aim:"قياس الكثافة الخطية $\\mu$ لسلك فولاذي بالسونوميتر. تختار سلكًا من الأسلاك الثلاثة المعايرة أقطارها المعلنة ($0.22$ أو $0.24$ أو $0.26\\ \\mathrm{mm}$)، وتختار شوكة رنانة وكتلة معلقة وتضرب الشوكة بلمسها، وتحرّك الجسر المتحرك بيدك على مسطرة المنصة ملليمترًا بملليمتر وأنت تراقب سعة اهتزاز الوتر والراكب الورقي فوقه حتى تبلغ السعة أقصاها ويقفز الراكب، فتقرأ طول الرنين $L$ وتسجّله قبل خفوت الصوت. تكرر الصيد لست تركيبات مختلفة على الأقل بينها ثلاث كتل وثلاث شوكات، وترسم $(2fL)^2$ ضد الشد $T$ فيخرج خط يمر بالأصل ميله $1/\\mu$، وتستخرج $\\mu$ وتقارنها بقيمتها التي تُكشف عند الاستخراج. إكمال سلك واحد يكفي.",
tools:["سونوميتر بسلك فولاذي من الأسلاك الثلاثة في قائمة العينات، قطر كل سلك معلن.","شوكات رنانة تردداتها معلنة وكتل معلقة معلّمة، من القائمة الجانبية.","جسر متحرك تسحبه بيدك على مسطرة المنصة وراكب ورقي فوق الوتر يقفز عند القمة.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر السلك من قائمة العينات؛ صفوف كل سلك محفوظة كما تركتها.","اختر شوكة وكتلة معلقة من القائمة الجانبية، والمس الشوكة في المشهد لضربها فتطن فوق الوتر.","اسحب الجسر المتحرك بيدك على المسطرة حتى تبلغ سعة الاهتزاز أقصاها ويقفز الراكب الورقي، ثم سجّل طول الرنين قبل أن يخفت الصوت.","كرر الصيد لست تركيبات مختلفة على الأقل بينها ثلاث كتل وثلاث شوكات؛ فالتركيبة المكررة والصف خارج القمة مستبعدان وسببهما مسمّى، والتسجيل والشوكة صامتة مرفوض وسببه مسمّى.","راجع الجدول والرسم: $(2fL)^2$ ضد $T$ على خط مستقيم يمر بالأصل.","استخرج $\\mu$ من مقلوب ميل خطك وقارنها بقيمتها المكشوفة عند الاستخراج."],
secs:[["سرعة الموجة في وتر مشدود",["موجة مستعرضة على وتر شدّه $T$ وكثافته الخطية $\\mu$ سرعتها جذر نسبة الشد إلى الكثافة: الشد الأكبر يسرّع إعادة الوتر إلى موضعه، والكتلة الأكبر تبطئها:"],["v = \\sqrt{\\frac{T}{\\mu}}"]],
["الرنين والراكب الورقي",["حين يساوي تردد الشوكة تردد الوتر الطبيعي يقوى الاهتزاز بالرنين وتبلغ السعة أقصاها فيقفز الراكب الورقي. الرنين هو الموضع الذي تهبط فيه السعة في اتجاهي الملليمتر معًا، لا أول موضع تبدو فيه كبيرة."],[]],
["النغمة الأساسية",["الوتر مثبت من طرفيه فعقدتان عندهما، وأطول موجة واقفة طولها ضعف طول الوتر المهتز. تردد النغمة الأساسية إذن:"],["f = \\frac{v}{2L} = \\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}}"]],
["معادلة العمل",["تربيع العلاقة وتجميع المقاس في طرف يعطي كمية تتناسب مع الشد وحده. رسم $(2fL)^2$ ضد $T$ خط مستقيم يمر بالأصل ميله مقلوب الكثافة الخطية:"],["(2fL)^2 = \\frac{T}{\\mu}","\\text{slope} = \\frac{1}{\\mu}"]]],
figcap:"جهاز التجربة. وتر سونوميتر بين جسرين أحدهما متحرك على المسطرة، وشوكة رنانة فوقه وراكب ورقي على الوتر وكتلة معلقة تضبط الشد.",
tabs:[{cap:"التركيبة والتردد والكتلة والشد وطول الرنين ومربع السرعة.",cols:["التركيبة","f (Hz)","الكتلة (kg)","T (N)","L (cm)","(2fL)² ((m/s)²)"],rows:8,note:"ست تركيبات مختلفة على الأقل بينها ثلاث كتل وثلاث شوكات على سلك واحد. الخلايا فارغة لقراءاتك أنت من المسطرة عند قفز الراكب."}],
gcap:"رسم $(2fL)^2$ ضد $T$ من القراءات المسجلة. الخط المتوقع مستقيم يمر بالأصل ميله $1/\\mu$.",
gnote:"التسجيل عند أول موضع تبدو فيه السعة كبيرة دون تجربة خطوة الملليمتر في الاتجاهين يفوّت القمة الحقيقية التي يقفز عندها الراكب.",
concl:"الكثافة الخطية تُستخرج من مقلوب ميل خط لأن تربيع علاقة النغمة الأساسية يجعل $(2fL)^2$ متناسبًا مع الشد وحده. أكبر مصادر الخطأ: التسجيل بعد خفوت الشوكة إلى الصمت، وعدم تجربة الاتجاهين حول القمة، وقراءة الطول من حافة المنصة لا من بين الجسرين. تركيبات ممتدة الكتل والشوكات وصيد دقيق للقمة يعطيان أفضل نتيجة."},
en:{aim:"To measure the linear density $\\mu$ of a steel wire with the sonometer. You choose a wire from the three calibrated wires of stated diameters ($0.22$, $0.24$ or $0.26\\ \\mathrm{mm}$), choose a tuning fork and hanging load and strike the fork by touching it, and move the movable bridge by hand along the bench ruler millimetre by millimetre while watching the string's vibration amplitude and the paper rider on it until the amplitude peaks and the rider jumps, reading and recording the resonance length $L$ before the sound dies. You repeat the hunt for at least six distinct combinations including three loads and three forks, and the graph of $(2fL)^2$ against tension $T$ is a line through the origin of slope $1/\\mu$, giving $\\mu$ to compare with its value revealed at the extraction. Completing one wire is enough.",
tools:["A sonometer with a steel wire from the three in the sample popover, each wire's diameter stated.","Tuning forks of stated frequencies and labelled hanging loads, from the side menu.","A movable bridge you drag by hand along the bench ruler and a paper rider on the string that jumps at the peak.","The readings table and graph in the workspace."],
steps:["Choose the wire from the sample popover; each wire keeps its own rows.","Choose a fork and hanging load from the side menu, and touch the fork in the scene to strike it so it sounds over the string.","Drag the movable bridge by hand along the ruler until the vibration amplitude peaks and the paper rider jumps, then record the resonance length before the sound dies.","Repeat the hunt for at least six distinct combinations including three loads and three forks; a repeated combination and an off-peak row are excluded with reasons named, and recording with the fork silent is refused and the reason named.","Review the table and graph: $(2fL)^2$ against $T$ on a straight line through the origin.","Extract $\\mu$ from the reciprocal of your slope and compare it with its value revealed at the extraction."],
secs:[["Wave speed on a stretched string",["A transverse wave on a string of tension $T$ and linear density $\\mu$ travels at the square root of tension over density: greater tension speeds the string's return to place, greater mass slows it:"],["v = \\sqrt{\\frac{T}{\\mu}}"]],
["Resonance and the paper rider",["When the fork frequency equals the string's natural frequency the vibration strengthens by resonance and the amplitude peaks so the paper rider jumps. Resonance is the position where the amplitude falls in both millimetre directions, not the first position where it looks large."],[]],
["The fundamental note",["The string is fixed at both ends, so nodes stand there, and the longest standing wave has wavelength twice the vibrating length. The fundamental frequency is therefore:"],["f = \\frac{v}{2L} = \\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}}"]],
["The working equation",["Squaring the relation and gathering the measured quantities on one side gives a quantity proportional to the tension alone. The graph of $(2fL)^2$ against $T$ is a straight line through the origin of slope the reciprocal linear density:"],["(2fL)^2 = \\frac{T}{\\mu}","\\text{slope} = \\frac{1}{\\mu}"]]],
figcap:"The apparatus. A sonometer string between two bridges, one movable on the ruler, with a tuning fork over it, a paper rider on the string and a hanging load setting the tension.",
tabs:[{cap:"Combination, frequency, load, tension, resonance length and squared speed.",cols:["Combination","f (Hz)","Load (kg)","T (N)","L (cm)","(2fL)² ((m/s)²)"],rows:8,note:"At least six distinct combinations including three loads and three forks on one wire. The cells are empty for your own readings from the ruler as the rider jumps."}],
gcap:"The graph of $(2fL)^2$ against $T$ from the recorded readings. The expected line is straight through the origin with slope $1/\\mu$.",
gnote:"Recording at the first position where the amplitude looks large, without trying the millimetre step in both directions, misses the true peak where the rider jumps.",
concl:"The linear density comes from the reciprocal of a slope because squaring the fundamental relation makes $(2fL)^2$ proportional to the tension alone. The largest error sources are recording after the fork has died to silence, not trying both directions around the peak, and reading the length from the bench edge rather than between the bridges. Combinations extended in loads and forks and a precise peak hunt give the best result."}};
NW_TH[64]={fig:"kundt",graph:"line0",brandAr:"أوربيتا — موجات",brandEn:"Orbita — Waves",
xAr:"مقلوب التردد 1/f (ms)",xEn:"1/f (ms)",yAr:"الطول الموجي λ (m)",yEn:"Wavelength λ (m)",
ar:{aim:"قياس سرعة الصوت في الهواء عند حرارة المنصة المعلنة، ثم سرعة الصوت في معدن قضيب، بأنبوبة كوندت. تشغّل مولد الإشارات بمفتاحه وترش غبار الليكوبوديوم بلمس صينيته، وتنزلق بالمكبس العاكس بيدك على المسطرة ملليمترًا بملليمتر حتى يرن عمود الهواء ويتجمع الغبار في أكوام حادة عند عقد الإزاحة، وتضع مؤشريك على كومتين بمدى $25\\ \\mathrm{cm}$ على الأقل وتقرأ مداهما فتخرج نصف الطول الموجي بقسمة المدى على عدد الفترات، عند خمسة ترددات مولد مختلفة على الأقل. ترسم $\\lambda$ ضد $1/f$ فيخرج خط يمر بالأصل ميله سرعة الهواء. ثم تفرك قضيبًا من القضبان الثلاثة مثبتًا من منتصفه فيرن طوليًا ويقود العمود بتردده، وتقيس أكوامه، ومن طوله وسرعة الهواء التي استخرجتها تستخرج سرعة الصوت في المعدن وتقارنها بالمقبولة. إكمال قضيب واحد يكفي.",
tools:["أنبوبة كوندت بغبار ليكوبوديوم ترشه بلمس الصينية ومكبس عاكس تنزلق به بيدك على المسطرة.","مولد إشارات تشغّله بمفتاحه، تردداته من القائمة الجانبية، وترمومتر حرارة المنصة.","مؤشران A وB تسحبهما بيدك على كومتين متباعدتين.","قضبان معدنية ثلاثة في قائمة العينات مثبتة من منتصفها، أطوالها معلنة: فولاذ $100\\ \\mathrm{cm}$ وألومنيوم $110\\ \\mathrm{cm}$ ونحاس $95\\ \\mathrm{cm}$.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر القضيب من قائمة العينات؛ صفوف كل قضيب محفوظة كما تركتها.","المس صينية غبار الليكوبوديوم لرشه داخل الأنبوبة، وشغّل مولد الإشارات بمفتاحه أو من القائمة الجانبية.","اسحب المكبس العاكس بيدك ملليمترًا بملليمتر حتى يرن عمود الهواء وتتجمع الأكوام حادة، وضع كل مؤشر على كومة بمدى $25\\ \\mathrm{cm}$ على الأقل، ثم سجّل.","كرر القياس عند خمسة ترددات مولد مختلفة على الأقل؛ فالتردد المكرر مستبعد، والتسجيل والمولد مطفأ أو قبل رش الغبار أو والمكبس خارج القمة أو ومؤشر بين الأكوام أو بمدى قصير مرفوض، وكل سبب مسمّى.","انتقل إلى مرحلة المعدن والمس القضيب لفركه فيرن ويقود العمود، وقِس أكوامه وسجّل صف القضيب.","استخرج سرعة الهواء من ميل خطك، وتردد القضيب وسرعة معدنه بخطوات التعويض، وقارن بالمقبول."],
secs:[["العقد والأكوام",["في عمود هواء يرن بين مكبر الصوت والمكبس العاكس تقف موجة واقفة عقد إزاحتها ثابتة المواضع. الغبار الخفيف يُكنس من مناطق الحركة العنيفة ويتجمع أكوامًا عند العقد حيث الهواء ساكن، فتباعد الكومتين المتجاورتين نصف طول موجي:"],["\\text{heap spacing} = \\frac{\\lambda}{2}"]],
["مدى عدة فترات",["قياس فترة واحدة بين كومتين يجعل خطأ الملليمتر كله فيها، أما مدى $S$ يضم $n$ فترة فيوزع الخطأ عليها. لهذا يُرفض مدى أقصر من $25\\ \\mathrm{cm}$:"],["\\frac{\\lambda}{2} = \\frac{S}{n}"]],
["سرعة الهواء من الميل",["رسم $\\lambda$ ضد مقلوب تردد المولد خط مستقيم يمر بالأصل ميله سرعة الصوت في الهواء عند حرارة منصتك المعلنة على الترمومتر، لا عند حرارة كتاب:"],["v = f\\lambda","\\text{slope} = v"]],
["رنين القضيب الطولي",["القضيب المثبت من منتصفه عقدة في وسطه وبطنان عند طرفيه حين يرن طوليًا، فطوله نصف طول موجته الطولية. تردده من أكوام العمود وسرعة هوائك المستخرجة، وسرعة معدنه ضعف طوله في تردده:"],["L_{rod} = \\frac{\\lambda_m}{2}","v_m = 2L_{rod}\\,f_{rod}"]]],
figcap:"جهاز التجربة. أنبوبة كوندت فيها غبار ليكوبوديوم يتجمع أكوامًا عند العقد، ومكبس عاكس على المسطرة ومؤشران على كومتين متباعدتين.",
tabs:[{cap:"تردد المولد ومدى المؤشرين وعدد الفترات ونصف الطول الموجي والطول الموجي.",cols:["f (Hz)","المدى (cm)","الفترات","λ/2 (cm)","λ (m)"],rows:6,note:"خمسة ترددات مولد مختلفة على الأقل بمدى مؤشرين 25 cm على الأقل، ثم صف القضيب في مرحلة المعدن. الخلايا فارغة لقراءاتك أنت من المؤشرين والمسطرة."}],
gcap:"رسم $\\lambda$ ضد $1/f$ من القراءات المسجلة. الخط المتوقع مستقيم يمر بالأصل ميله سرعة الصوت في الهواء عند حرارة المنصة.",
gnote:"مقارنة سرعتك بقيمة كتاب عند حرارة مختلفة عن حرارة منصتك خطأ؛ المقبول عند حرارتك المعلنة على الترمومتر.",
concl:"سرعة الهواء تُستخرج من ميل خط وسرعة المعدن من طول القضيب وتردده، لأن الأكوام ترسم نصف الطول الموجي مباشرة في الوسطين. أكبر مصادر الخطأ: مدى قصير بين المؤشرين، ومؤشر في فجوة بين الأكوام، والتسجيل قبل رش الغبار أو والمولد مطفأ. مدى طويل على أكوام حادة يعطي أفضل نتيجة."},
en:{aim:"To measure the speed of sound in air at the stated bench temperature, then the speed of sound in a rod metal, with Kundt's tube. You switch on the signal generator and sprinkle lycopodium powder by touching its tray, slide the reflector piston by hand along the ruler millimetre by millimetre until the air column resonates and the powder gathers in sharp heaps at the displacement nodes, and place your two cursors on heaps spanning at least $25\\ \\mathrm{cm}$, reading their span so half the wavelength is the span divided by the number of intervals, at at least five distinct generator frequencies. The graph of $\\lambda$ against $1/f$ is a line through the origin of slope the air speed. Then you rub a rod from the three clamped at its midpoint so it rings longitudinally and drives the column at its frequency, measure its heaps, and from its length and your extracted air speed extract the speed of sound in the metal and compare it with the accepted value. Completing one rod is enough.",
tools:["A Kundt tube with lycopodium powder you sprinkle by touching the tray and a reflector piston you slide by hand along the ruler.","A signal generator you switch on, its frequencies from the side menu, and the bench thermometer.","Cursors A and B you drag by hand onto two separated heaps.","Three metal rods in the sample popover clamped at their midpoints, lengths stated: steel $100\\ \\mathrm{cm}$, aluminium $110\\ \\mathrm{cm}$, copper $95\\ \\mathrm{cm}$.","The readings table and graph in the workspace."],
steps:["Choose the rod from the sample popover; each rod keeps its own rows.","Touch the lycopodium tray to sprinkle powder inside the tube, and switch on the signal generator by its key or from the side menu.","Drag the reflector piston by hand millimetre by millimetre until the air column resonates and the heaps gather sharp, place each cursor on a heap spanning at least $25\\ \\mathrm{cm}$, then record.","Repeat at at least five distinct generator frequencies; a repeated frequency is excluded, and recording with the generator off, before sprinkling powder, with the piston off peak, a cursor between heaps, or too short a span is refused, every reason named.","Move to the metal stage and touch the rod to rub it so it rings and drives the column, measure its heaps and record the rod row.","Extract the air speed from your slope, and the rod frequency and metal speed by substitution steps, and compare with the accepted values."],
secs:[["Nodes and heaps",["In an air column resonating between loudspeaker and reflector piston a standing wave stands with displacement nodes at fixed positions. The light powder is swept from regions of violent motion and gathers in heaps at the nodes where the air is still, so adjacent heap spacing is half a wavelength:"],["\\text{heap spacing} = \\frac{\\lambda}{2}"]],
["A span of several intervals",["Measuring one interval between two heaps puts the whole millimetre error in it, while a span $S$ holding $n$ intervals shares the error among them. That is why a span shorter than $25\\ \\mathrm{cm}$ is refused:"],["\\frac{\\lambda}{2} = \\frac{S}{n}"]],
["Air speed from the slope",["The graph of $\\lambda$ against reciprocal generator frequency is a straight line through the origin whose slope is the speed of sound in air at your bench temperature stated on the thermometer, not at a textbook temperature:"],["v = f\\lambda","\\text{slope} = v"]],
["Longitudinal rod resonance",["A rod clamped at its midpoint has a node at its centre and antinodes at its ends when it rings longitudinally, so its length is half its longitudinal wavelength. Its frequency follows from the column heaps and your extracted air speed, and its metal speed is twice its length times its frequency:"],["L_{rod} = \\frac{\\lambda_m}{2}","v_m = 2L_{rod}\\,f_{rod}"]]],
figcap:"The apparatus. A Kundt tube with lycopodium powder gathering in heaps at the nodes, a reflector piston on the ruler and two cursors on separated heaps.",
tabs:[{cap:"Generator frequency, cursor span, number of intervals, half wavelength and wavelength.",cols:["f (Hz)","Span (cm)","Intervals","λ/2 (cm)","λ (m)"],rows:6,note:"At least five distinct generator frequencies with a cursor span of at least 25 cm, then the rod row in the metal stage. The cells are empty for your own readings from the cursors and ruler."}],
gcap:"The graph of $\\lambda$ against $1/f$ from the recorded readings. The expected line is straight through the origin with slope the speed of sound in air at the bench temperature.",
gnote:"Comparing your speed with a textbook value at a different temperature from your bench is an error; the accepted value is at your stated thermometer temperature.",
concl:"The air speed comes from a slope and the metal speed from the rod length and frequency, because the heaps draw half a wavelength directly in both media. The largest error sources are a short cursor span, a cursor in a gap between heaps, and recording before sprinkling powder or with the generator off. A long span over sharp heaps gives the best result."}};
NW_TH[89]={fig:"microwave",graph:"lineC",brandAr:"أوربيتا — موجات",brandEn:"Orbita — Waves",
xAr:"الرتبة m",xEn:"Order m",yAr:"الموضع y (cm)",yEn:"Position y (cm)",
ar:{aim:"قياس الطول الموجي لموجات دقيقة من تباعد نهاياتها العظمى في تداخل شقين. مرسل تردده المعلن $10.5\\ \\mathrm{GHz}$ يشع عبر حاجز معدني فيه شقان فاصلهما المعلن $d$ ($6.0$ أو $8.0$ أو $10.0\\ \\mathrm{cm}$ من قائمة العينات) على مسار مستقبِل موازٍ للحاجز على بعد معلن $D=60\\ \\mathrm{cm}$. تشغّل المرسل بمفتاحه وتزحلق المستقبِل بيدك على المسار وأنت تراقب إبرة مقياس الشدة تصعد وتهبط، فتصطاد كل نهاية عظمى ببلوغ الإبرة قمتها وتقرأ موضعها $y$ على مسطرة المسار وتسجّله، لخمس نهايات عظمى مختلفة على الأقل بينها المركزية وبمدى أربع رتب. ترسم $y$ ضد رتبتها $m$ فيخرج خط ميله تباعد الهدب $\\Delta y$، وتستخرج الطول الموجي من الميل في $d$ على $D$ وتقارنه بالمقبول. إكمال حاجز واحد يكفي.",
tools:["مرسل موجات دقيقة تردده المعلن $10.5\\ \\mathrm{GHz}$ تشغّله بمفتاحه في المشهد أو من القائمة الجانبية.","حاجز معدني بشقين فاصلهما المعلن $d$ من الحواجز الثلاثة في قائمة العينات.","مستقبِل تزحلقه بيدك على مسار على بعد معلن $D=60\\ \\mathrm{cm}$ من الحاجز، موصل بمقياس شدة تناظري ومسطرة مسار.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر الحاجز من قائمة العينات؛ صفوف كل حاجز محفوظة كما تركتها.","شغّل المرسل بمفتاحه حتى تستجيب إبرة مقياس الشدة.","اسحب المستقبِل بيدك على المسار ببطء حتى تبلغ الإبرة قمتها عند نهاية عظمى، واقرأ موضعها على مسطرة المسار وسجّله.","كرر الصيد لخمس نهايات عظمى مختلفة على الأقل بينها المركزية وبمدى أربع رتب؛ فالنهاية الصغرى المختلطة بعظمى والموضع خارج القمة بأكثر من التسامح المعلن $0.3\\ \\mathrm{cm}$ والرتبة المكررة مستبعدة وأسبابها مسمّاة، والتسجيل والمرسل مطفأ مرفوض وسببه مسمّى.","راجع الجدول والرسم: $y$ ضد $m$ على خط مستقيم يمر بالأصل.","استخرج $\\Delta y$ من ميل خطك والطول الموجي من $\\Delta y\\,d/D$ وقارنه بالمقبول."],
secs:[["موجات دقيقة بأطوال سنتيمترية",["الموجات الدقيقة موجات كهرومغناطيسية كالضوء لكن طولها الموجي سنتيمتري، فيمكن رؤية نمط تداخلها بحجم المنصة نفسه: شقان فاصلهما سنتيمترات وهدب تباعده سنتيمترات، بدل ميكرونات الضوء المرئي."],[]],
["فرق المسار وشرط النهايات العظمى",["الموجتان الخارجتان من الشقين تصلان المستقبِل بفرق مسار يتوقف على موضعه. حيث فرق المسار عدد صحيح من الأطوال الموجية تتعاون الموجتان فنهاية عظمى، وحيث نصف عدد فردي تتلاشيان فنهاية صغرى إبرتها قريبة من الصفر:"],["\\delta = m\\lambda"]],
["تباعد الهدب",["عند بعد $D$ كبير قياسًا بفاصل الشقين، موضع النهاية العظمى ذات الرتبة $m$ يتناسب مع رتبتها، وتباعد المتجاورتين ثابت:"],["y_m = m\\,\\frac{\\lambda D}{d}","\\Delta y = \\frac{\\lambda D}{d}"]],
["معادلة العمل",["رسم $y$ ضد $m$ خط مستقيم يمر بالأصل ميله تباعد الهدب، والطول الموجي من الميل وفاصل الشقين وبعد المسار المعلنين:"],["\\text{slope} = \\Delta y","\\lambda = \\frac{\\Delta y\\,d}{D}"]]],
figcap:"جهاز التجربة. مرسل موجات دقيقة يشع عبر حاجز معدني بشقين فاصلهما d، ومستقبِل بمقياس شدة ينزلق على مسار على بعد D من الحاجز.",
tabs:[{cap:"النهاية العظمى ورتبتها وموضعها على مسطرة المسار.",cols:["النهاية العظمى","m","y (cm)"],rows:9,note:"خمس نهايات عظمى مختلفة على الأقل بينها المركزية وبمدى أربع رتب. الخلايا فارغة لقراءاتك أنت من مسطرة المسار عند قمة الإبرة."}],
gcap:"رسم $y$ ضد $m$ من القراءات المسجلة. الخط المتوقع مستقيم يمر بالأصل ميله تباعد الهدب $\\Delta y$.",
gnote:"موضع يُسجل والإبرة عند نهاية صغرى قريبة من الصفر نهاية صغرى اختلطت بعظمى؛ القمة الحقيقية أعلى ما تبلغه الإبرة في الاتجاهين.",
concl:"الطول الموجي يُستخرج من ميل خط لأن مواضع النهايات العظمى تتناسب مع رتبها. أكبر مصادر الخطأ: اختلاط الصغرى بالعظمى، والتسجيل بعيدًا عن القمة بأكثر من التسامح المعلن، ونسيان النهاية المركزية أو حصر الصيد في جانب واحد. نهايات ممتدة الرتب على الجانبين تعطي أفضل نتيجة."},
en:{aim:"To measure the wavelength of microwaves from the spacing of their maxima in two-slit interference. A transmitter of stated frequency $10.5\\ \\mathrm{GHz}$ radiates through a metal barrier with two slits of stated separation $d$ ($6.0$, $8.0$ or $10.0\\ \\mathrm{cm}$ from the sample popover) onto a receiver track parallel to the barrier at stated distance $D=60\\ \\mathrm{cm}$. You switch on the transmitter and slide the receiver by hand along the track while watching the intensity meter needle rise and fall, catching each maximum as the needle peaks and reading and recording its position $y$ on the track ruler, for at least five distinct maxima including the central one spanning four orders. The graph of $y$ against order $m$ is a line of slope the fringe spacing $\\Delta y$, and the wavelength follows from the slope times $d$ over $D$, compared with the accepted value. Completing one barrier is enough.",
tools:["A microwave transmitter of stated frequency $10.5\\ \\mathrm{GHz}$ you switch on by its key in the scene or from the side menu.","A metal barrier with two slits of stated separation $d$ from the three barriers in the sample popover.","A receiver you slide by hand along a track at stated distance $D=60\\ \\mathrm{cm}$ from the barrier, connected to an analogue intensity meter, with a track ruler.","The readings table and graph in the workspace."],
steps:["Choose the barrier from the sample popover; each barrier keeps its own rows.","Switch on the transmitter until the intensity meter needle responds.","Drag the receiver by hand slowly along the track until the needle peaks at a maximum, read its position on the track ruler and record it.","Repeat the hunt for at least five distinct maxima including the central one spanning four orders; a minimum mistaken for a maximum, a position off the peak by more than the stated tolerance $0.3\\ \\mathrm{cm}$, and a repeated order are excluded with reasons named, and recording with the transmitter off is refused and the reason named.","Review the table and graph: $y$ against $m$ on a straight line through the origin.","Extract $\\Delta y$ from your slope and the wavelength from $\\Delta y\\,d/D$, and compare it with the accepted value."],
secs:[["Microwaves of centimetre wavelength",["Microwaves are electromagnetic waves like light but of centimetre wavelength, so their interference pattern can be seen at bench size itself: slits centimetres apart and fringes centimetres apart, instead of the micrometres of visible light."],[]],
["Path difference and the maxima condition",["The two waves leaving the slits reach the receiver with a path difference depending on its position. Where the path difference is a whole number of wavelengths the waves cooperate in a maximum, and where it is an odd half number they cancel in a minimum whose needle sits near zero:"],["\\delta = m\\lambda"]],
["Fringe spacing",["At distance $D$ large compared with the slit separation, the position of the maximum of order $m$ is proportional to its order, and adjacent spacing is constant:"],["y_m = m\\,\\frac{\\lambda D}{d}","\\Delta y = \\frac{\\lambda D}{d}"]],
["The working equation",["The graph of $y$ against $m$ is a straight line through the origin whose slope is the fringe spacing, and the wavelength follows from the slope and the stated slit separation and track distance:"],["\\text{slope} = \\Delta y","\\lambda = \\frac{\\Delta y\\,d}{D}"]]],
figcap:"The apparatus. A microwave transmitter radiates through a metal barrier with two slits of separation d, and a receiver with an intensity meter slides on a track at distance D from the barrier.",
tabs:[{cap:"Maximum, its order and its position on the track ruler.",cols:["Maximum","m","y (cm)"],rows:9,note:"At least five distinct maxima including the central one spanning four orders. The cells are empty for your own readings from the track ruler at the needle peak."}],
gcap:"The graph of $y$ against $m$ from the recorded readings. The expected line is straight through the origin with slope the fringe spacing $\\Delta y$.",
gnote:"A position recorded with the needle at a minimum near zero is a minimum mistaken for a maximum; the true peak is the highest the needle reaches in both directions.",
concl:"The wavelength comes from a slope because maximum positions are proportional to their orders. The largest error sources are mistaking a minimum for a maximum, recording off the peak by more than the stated tolerance, and forgetting the central maximum or confining the hunt to one side. Maxima extended in order on both sides give the best result."}};
NW_TH[90]={fig:"melde",graph:"line0",brandAr:"أوربيتا — موجات",brandEn:"Orbita — Waves",
xAr:"الشد T (N)",xEn:"Tension T (N)",yAr:"مربع السرعة v² ((m/s)²)",yEn:"v² ((m/s)²)",
ar:{aim:"قياس الكثافة الطولية $\\mu$ لوتر بطريقة ميلدي. وتر أفقي من هزاز كهربائي تردده المعلن $50\\ \\mathrm{Hz}$ يمر فوق بكرة تسحبها بيدك على المنصة إلى كتلة معلقة تختارها من طقم كتل معلّم فوزنها يضبط الشد $T$، وثلاثة أوتار تختار بينها من قائمة العينات. تعلّق كتلة وتشغّل الهزاز بلمسه وتسحب البكرة حتى يقفل النمط في حلقات كبيرة ثابتة حادة، وتعد الحلقات بعينك وتقرأ الطول المهتز $L$ على مسطرة المنصة وتسجّله، لخمس قراءات على الأقل عند خمس كتل مختلفة. ترسم $v^2$ ضد $T$ فيخرج خط يمر بالأصل ميله $1/\\mu$، وتستخرج $\\mu$ من مقلوب الميل وتقارنها بالمقبول. إكمال وتر واحد يكفي.",
tools:["هزاز كهربائي تردده المعلن $50\\ \\mathrm{Hz}$ تشغّله بلمسه في المشهد أو من القائمة.","وتر من الأوتار الثلاثة في قائمة العينات يمر فوق بكرة تسحبها بيدك على مسطرة المنصة.","طقم كتل معلّم تعلّق منه الكتلة فيضبط وزنها الشد $T$.","جدول القراءات والرسم في مساحة العمل."],
steps:["اختر الوتر من قائمة العينات؛ صفوف كل وتر محفوظة كما تركتها.","علّق كتلة من القائمة الجانبية وشغّل الهزاز الكهربائي بلمسه في المشهد أو من القائمة.","اسحب البكرة بيدك على المسطرة ببطء حتى يقفل النمط فجأة في حلقات كبيرة ثابتة حادة، وعدّ الحلقات بعينك واختر عددها واقرأ الطول المهتز ثم سجّل.","كرر القفل عند خمس كتل مختلفة على الأقل؛ فالنمط غير الثابت وخطأ عدّ الحلقات والشد المكرر مستبعدة وأسبابها مسمّاة، والتسجيل والهزاز مطفأ مرفوض وسببه مسمّى.","راجع الجدول والرسم: $v^2$ ضد $T$ على خط مستقيم يمر بالأصل.","استخرج $\\mu$ من مقلوب ميل خطك وقارنها بالمقبول."],
secs:[["الحلقات والعقد والبطون",["الهزاز يقود طرف الوتر بتردد ثابت، والموجة المنعكسة من البكرة تتداخل مع الواردة فتقف موجة واقفة عقدها ساكنة وبطونها بأقصى سعة. النمط المستقر حلقات متساوية، وكل حلقة بين عقدتين متجاورتين نصف طول موجي:"],["\\text{loop} = \\frac{\\lambda}{2}","\\lambda = \\frac{2L}{n}"]],
["سرعة الموجة من النمط",["تردد الهزاز ثابت معلن، فسرعة الموجة على الوتر من تردده وطولها الموجي المقاس من الحلقات والطول:"],["v = f\\lambda = f\\,\\frac{2L}{n}"]],
["الشد والكثافة الطولية",["سرعة الموجة المستعرضة على وتر مشدود جذر نسبة الشد إلى الكثافة الطولية، فتربيعها يخطّط العلاقة مع الشد:"],["v^2 = \\frac{T}{\\mu}"]],
["معادلة العمل",["رسم $v^2$ ضد $T$ خط مستقيم يمر بالأصل ميله مقلوب الكثافة الطولية، مستخرجة من الكتل كلها. الرنين يختار شدودًا وأطوالًا متقطعة لأن عدد الحلقات صحيح:"],["\\text{slope} = \\frac{1}{\\mu}"]]],
figcap:"جهاز التجربة. هزاز كهربائي يقود وترًا أفقيًا فوق بكرة متحركة إلى كتلة معلقة، والنمط المقفل حلقات متساوية على الطول المهتز.",
tabs:[{cap:"الكتلة والشد والطول المهتز وعدد الحلقات والسرعة ومربعها.",cols:["الكتلة (g)","T (N)","L (cm)","n","v (m/s)","v² ((m/s)²)"],rows:8,note:"خمس قراءات على الأقل عند خمس كتل مختلفة على وتر واحد. الخلايا فارغة لقراءاتك أنت من عدّ الحلقات ومسطرة المنصة."}],
gcap:"رسم $v^2$ ضد $T$ من القراءات المسجلة. الخط المتوقع مستقيم يمر بالأصل ميله $1/\\mu$.",
gnote:"القفل الحقيقي مفاجئ: حلقات كبيرة تقف ثابتة حادة بينما ما حولها يهتز مبعثرًا؛ النمط المهتز غير الثابت خارج الرنين.",
concl:"الكثافة الطولية تُستخرج من مقلوب ميل خط لأن مربع سرعة الموجة يتناسب مع الشد وحده عند كثافة ثابتة. أكبر مصادر الخطأ: التسجيل والنمط غير ثابت خارج الرنين، وعدّ الحلقات خطأ باحتساب نصف حلقة عند الطرف، وتكرار الشد نفسه. كتل ممتدة وقفل حاد وعدّ دقيق يعطيان أفضل نتيجة."},
en:{aim:"To measure the linear density $\\mu$ of a string by Melde's method. A horizontal string from an electric vibrator of stated frequency $50\\ \\mathrm{Hz}$ passes over a pulley you drag by hand along the bench to a hanging mass chosen from a labelled mass set, its weight setting the tension $T$, with three strings to choose from in the sample popover. You hang a mass, switch on the vibrator by touching it and drag the pulley until the pattern locks into large steady sharp loops, count the loops by eye, read the vibrating length $L$ on the bench ruler and record it, for at least five readings at five distinct masses. The graph of $v^2$ against $T$ is a line through the origin of slope $1/\\mu$, giving $\\mu$ from the reciprocal slope to compare with the accepted value. Completing one string is enough.",
tools:["An electric vibrator of stated frequency $50\\ \\mathrm{Hz}$ you switch on by touching it in the scene or from the menu.","A string from the three in the sample popover passing over a pulley you drag by hand along the bench ruler.","A labelled mass set from which you hang the mass, its weight setting the tension $T$.","The readings table and graph in the workspace."],
steps:["Choose the string from the sample popover; each string keeps its own rows.","Hang a mass from the side menu and switch on the electric vibrator by touching it in the scene or from the menu.","Drag the pulley by hand slowly along the ruler until the pattern suddenly locks into large steady sharp loops, count the loops by eye, choose their number, read the vibrating length and record.","Repeat the lock at at least five distinct masses; an unsteady pattern, a loop-count error and a repeated tension are excluded with reasons named, and recording with the vibrator off is refused and the reason named.","Review the table and graph: $v^2$ against $T$ on a straight line through the origin.","Extract $\\mu$ from the reciprocal of your slope and compare it with the accepted value."],
secs:[["Loops, nodes and antinodes",["The vibrator drives the string end at a fixed frequency, and the wave reflected from the pulley interferes with the incoming wave so a standing wave stands with still nodes and antinodes of greatest amplitude. The steady pattern is equal loops, and each loop between adjacent nodes is half a wavelength:"],["\\text{loop} = \\frac{\\lambda}{2}","\\lambda = \\frac{2L}{n}"]],
["Wave speed from the pattern",["The vibrator frequency is fixed and stated, so the wave speed on the string follows from its frequency and the wavelength measured from loops and length:"],["v = f\\lambda = f\\,\\frac{2L}{n}"]],
["Tension and linear density",["The transverse wave speed on a stretched string is the square root of tension over linear density, so squaring it linearises the relation with tension:"],["v^2 = \\frac{T}{\\mu}"]],
["The working equation",["The graph of $v^2$ against $T$ is a straight line through the origin of slope the reciprocal linear density, extracted from all the masses. Resonance selects discrete tensions and lengths because the loop count is a whole number:"],["\\text{slope} = \\frac{1}{\\mu}"]]],
figcap:"The apparatus. An electric vibrator drives a horizontal string over a movable pulley to a hanging mass, the locked pattern equal loops on the vibrating length.",
tabs:[{cap:"Mass, tension, vibrating length, loop count, speed and its square.",cols:["Mass (g)","T (N)","L (cm)","n","v (m/s)","v² ((m/s)²)"],rows:8,note:"At least five readings at five distinct masses on one string. The cells are empty for your own readings from counting loops and the bench ruler."}],
gcap:"The graph of $v^2$ against $T$ from the recorded readings. The expected line is straight through the origin with slope $1/\\mu$.",
gnote:"A true lock is sudden: large loops stand steady and sharp while around them the string shakes scattered; an unsteady shaking pattern is off resonance.",
concl:"The linear density comes from the reciprocal of a slope because the squared wave speed is proportional to the tension alone at fixed density. The largest error sources are recording with an unsteady off-resonance pattern, miscounting loops by including a half loop at the end, and repeating the same tension. Extended masses, a sharp lock and a careful count give the best result."}};
function thDocHTML4(e){
  var en=(typeof LANG!=="undefined"&&LANG==="en");
  var d=NW_TH[e.n][en?"en":"ar"];
  var eqN=0,figN=0;
  function secH(num,title){
    return '<h3 class="thsec-h"><span class="thnum">'+num+'</span><span>'+title+'</span></h3>';
  }
  function figCap(cap){
    figN++;
    return '<figcaption><b>'+(en?"Figure ":"شكل ")+figN+'.</b> '+rich(cap)+'</figcaption>';
  }
  var h='<div class="thdoc">';
  h+='<div class="thdoc-head"><img class="lg-l" src="assets/orb-logo-l.webp" alt="">'
    +'<img class="lg-d" src="assets/orb-logo-d.webp" alt="">'
    +'<div><div class="thdoc-brand">'+esc(en?NW_TH[e.n].brandEn:NW_TH[e.n].brandAr)+'</div>'
    +'<div class="thdoc-title">'+(en?"Experiment ":"تجربة ")+e.n+': '
    +esc(en?((typeof EN_T!=="undefined"&&EN_T[e.n])||e.t):e.t)+'</div></div></div>';
  h+=secH(1,en?"Aim":"الهدف (Aim)")+'<p>'+rich(d.aim)+'</p>';
  h+=secH(2,en?"Tools":"الأدوات (Tools)")+'<ul class="thtools">'
    +d.tools.map(function(t){return '<li>'+rich(t)+'</li>';}).join("")+'</ul>';
  h+=secH(3,en?"Steps":"الخطوات (Steps)")+'<ol class="thsteps thsteps-pilot">'
    +d.steps.map(function(t,i){return '<li><span class="thstep-n">'+(i+1)+'.</span><span class="thstep-t">'+rich(t)+'</span></li>';}).join("")+'</ol>';
  h+='<figure class="thfig2">'+figSVG4(NW_TH[e.n].fig)+figCap(d.figcap)+'</figure>';
  h+=secH(4,en?"Theory":"النظرية (Theory)");
  d.secs.forEach(function(sec,i){
    h+='<h4 class="thsub-h"><span class="thsub-num">4.'+(i+1)+'</span> '+esc(sec[0])+'</h4>';
    sec[1].forEach(function(p){h+='<p>'+rich(p)+'</p>';});
    (sec[2]||[]).forEach(function(tex){eqN++;h+=eqHTML(tex,eqN);});
    if(sec[3])sec[3].forEach(function(p){h+='<p>'+rich(p)+'</p>';});
    if(sec[4])sec[4].forEach(function(tex){eqN++;h+=eqHTML(tex,eqN);});
  });
  h+=secH(5,en?"Experimentally":"عمليًا (Experimentally)");
  d.tabs.forEach(function(tab,ti){
    h+='<p class="thtab-cap"><b>'+(en?"Table ":"جدول ")+(ti+1)+'.</b> '+rich(tab.cap)+'</p>';
    h+='<table class="thtab"><thead><tr>'
      +tab.cols.map(function(c){return '<th>'+rich(c)+'</th>';}).join("")
      +'</tr></thead><tbody>';
    for(var r=0;r<tab.rows;r++){
      h+='<tr>'+tab.cols.map(function(){return '<td></td>';}).join("")+'</tr>';
    }
    h+='</tbody></table>';
    if(tab.note)h+='<p class="thnote">'+rich(tab.note)+'</p>';
  });
  var g=NW_TH[e.n];
  h+='<figure class="thfig2">'
    +graphSVG4(g.graph,en?g.xEn:g.xAr,en?g.yEn:g.yAr)
    +figCap(d.gcap)+'</figure>';
  if(d.gnote)h+='<p>'+rich(d.gnote)+'</p>';
  h+=secH(6,en?"Conclusion":"الاستنتاج (Conclusion)")+'<p>'+rich(d.concl)+'</p>';
  try{
    var entry=(typeof THEORY_LINKS!=="undefined")?THEORY_LINKS[e.n]:null;
    if(entry&&(entry.ar||entry.en)){
      h+='<div class="thpdf-row">';
      if(entry.ar)h+='<a class="btn sm" href="'+esc(entry.ar)+'" target="_blank" rel="noopener">'
        +(en?"Theory PDF (Arabic)":"نظرية PDF (بالعربية)")+'</a>';
      if(entry.en)h+='<a class="btn sm" href="'+esc(entry.en)+'" target="_blank" rel="noopener">'
        +(en?"Theory PDF (English)":"نظرية PDF (بالإنجليزية)")+'</a>';
      h+='</div>';
    }
  }catch(err){/* PDF links are a courtesy, never a blocker */}
  h+='</div>';
  return h;
}
/* ---- catalogue goal corrections: 52 is a calibration line
   and 63 is (2fL)^2 against T in the rooms students enter ---- */
var GOAL_FIX4_AR={
52:"تأريخ عينتين أثريتين مجهولتين بالكربون-14 من خط معايرة تبنيه بنفسك: تسجّل الخلفية والمصراع مغلق أولًا، ثم تقيس القياسيات السبع معلومة العمر كلها بعدّ 600 ثانية لكل واحدة وتطرح الخلفية، وترسم ln المعدل الصافي ضد عمر القياسيات فيخرج خط معايرة ميله سالب ثابت الاضمحلال ومنه عمر النصف. ثم تقيس المجهولتين وتقرأ عمريهما من معدليهما على خطك وتقارنهما بالمقبول، وإكمال موقع واحد يكفي.",
63:"قياس الكثافة الخطية μ لسلك فولاذي بالسونوميتر: تختار شوكة وكتلة معلقة وتضرب الشوكة، وتحرّك الجسر المتحرك على مسطرة المنصة ملليمترًا بملليمتر وأنت تراقب سعة اهتزاز الوتر والراكب الورقي فوقه حتى تبلغ السعة أقصاها ويقفز الراكب، فتقرأ طول الرنين وتسجّله قبل خفوت الصوت. تكرر الصيد لست تركيبات مختلفة على الأقل بينها ثلاث كتل وثلاث شوكات، على أي سلك من ثلاثة أسلاك فولاذية معايرة أقطارها معلنة، وترسم (2fL)² ضد الشد T فيخرج خط مستقيم يمر بالأصل ميله مقلوب الكثافة الخطية، وتستخرج μ وتقارنها بقيمتها التي تُكشف عند الاستخراج."};
var GOAL_FIX4_EN={
52:"To date two unknown archaeological samples by carbon-14 from a calibration line you build yourself: you record the background with the shutter closed first, then measure all seven standards of known age with a 600 s count each and subtract the background, and the graph of ln net rate against standard age is a calibration line whose slope is the negative decay constant, giving the half-life. Then you measure the two unknowns and read their ages from their rates on your line and compare them with the accepted ages, and completing one site is enough.",
63:"To measure the linear density mu of a steel wire with the sonometer: you choose a fork and hanging load and strike the fork, and move the movable bridge along the bench ruler millimetre by millimetre while watching the string amplitude and the paper rider on it until the amplitude peaks and the rider jumps, reading and recording the resonance length before the sound dies. You repeat the hunt for at least six distinct combinations including three loads and three forks, on any of three calibrated steel wires of stated diameters, and the graph of (2fL) squared against tension T is a straight line through the origin whose slope is the reciprocal linear density, giving mu to compare with its value revealed at the extraction."};
try{
  if(typeof CATALOG!=="undefined")CATALOG.forEach(function(e){
    if(GOAL_FIX4_AR[e.n])e.goal=GOAL_FIX4_AR[e.n];
  });
  if(typeof EN_G!=="undefined")Object.keys(GOAL_FIX4_EN).forEach(function(k){
    EN_G[k]=GOAL_FIX4_EN[k];
  });
  if(typeof curExp!=="undefined"&&curExp&&GOAL_FIX4_AR[curExp.n]){
    var gEl=document.getElementById("expGoal");
    if(gEl)gEl.textContent=(typeof LANG!=="undefined"&&LANG==="en")
      ?(EN_G[curExp.n]||curExp.goal):curExp.goal;
  }
}catch(err){/* goal text is a courtesy, never a blocker */}
/* wrap theoryBlock after the heat/magnetism layer: nuclear
   and waves render the new document; all else delegates */
if(typeof theoryBlock==="function"){
  var _nwPrevBlock=theoryBlock;
  theoryBlock=function(e,forPrint){
    if(e&&NW_TH[e.n]){
      try{return thDocHTML4(e);}
      catch(err){return _nwPrevBlock(e,forPrint);}
    }
    return _nwPrevBlock(e,forPrint);
  };
  try{
    if(typeof curExp!=="undefined"&&curExp&&NW_TH[curExp.n]){
      var tb=document.getElementById("theoryBody");
      if(tb)tb.innerHTML=theoryBlock(curExp,false);
    }
    if(typeof renderTheory==="function"){
      var ts=document.getElementById("thSearch");
      renderTheory(ts?ts.value.trim():"");
    }
  }catch(err){/* refresh is a courtesy, never a blocker */}
}
/* ---- whole-site equation sweep (Mohamed, 2026-12-12):
   every equation everywhere must render typeset KaTeX,
   never raw TeX and never fallback text. KaTeX is now
   self-hosted (assets/katex) so it is present from the
   first paint; this sweep is the safety net for any node
   created before a typeset pass owned it, in theories,
   prep, instructions, Orbi, quizzes and extraction. It
   only touches nodes KaTeX has not owned yet, and it
   re-typesets fallback-marked nodes once KaTeX exists. */
function orbEqSweep(){
  if(!window.katex||typeof katex.render!=="function")return;
  var els=document.querySelectorAll(".fxl[data-tex],.th-eq[data-tex]");
  els.forEach(function(el){
    if(el.querySelector(".katex"))return;
    var tex=el.getAttribute("data-tex");
    if(!tex)return;
    var display=el.classList.contains("th-eq");
    var num=el.querySelector(".th-eqn");
    var numHTML=num?num.outerHTML:"";
    try{
      var span=document.createElement("span");
      katex.render(tex,span,{displayMode:display,throwOnError:false,strict:false});
      el.innerHTML=span.innerHTML+numHTML;
      el.setAttribute("data-done","1");
      el.classList.remove("mj-pending");
      if(el.dataset)delete el.dataset.orbTexFixed;
    }catch(err){/* keep the node for the next sweep */}
  });
  var pend=document.querySelectorAll(".mj-pending");
  pend.forEach(function(el){
    if(el.querySelector(".katex")){el.classList.remove("mj-pending");return;}
    var t=(el.textContent||"").trim();
    var m=t.match(/^\\\(([\s\S]*)\\\)$/)||t.match(/^\\\[([\s\S]*)\\\]$/);
    if(!m)return;
    try{
      katex.render(m[1],el,{displayMode:t.charAt(1)==="[",throwOnError:false,strict:false});
      el.classList.remove("mj-pending");
      el.setAttribute("data-done","1");
    }catch(err){/* keep pending for the next sweep */}
  });
}
var _orbEqTimer=null;
function orbEqQueue(){
  if(_orbEqTimer)return;
  _orbEqTimer=setTimeout(function(){_orbEqTimer=null;try{orbEqSweep();}catch(e){}},250);
}
try{
  new MutationObserver(orbEqQueue).observe(document.documentElement,{childList:true,subtree:true});
}catch(e){/* observer is a courtesy; the interval below still runs */}
var _orbEqTries=0;
var _orbEqIv=setInterval(function(){
  _orbEqTries++;
  try{orbEqSweep();}catch(e){}
  if(window.katex&&_orbEqTries>24)clearInterval(_orbEqIv);
  if(_orbEqTries>120)clearInterval(_orbEqIv);
},500);
window.__NW_TH=NW_TH;
window.__orbEqSweep=orbEqSweep;
})();
