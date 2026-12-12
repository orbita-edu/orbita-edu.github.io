
"use strict";
/* LAZY SPLIT 2026-12-12: per-experiment theory documents moved to assets/exp/th599-N.js; this shell keeps the renderer and wrapper. */
/* ================================================================
   THEORY CAMPAIGN batch 2 — HEAT 11 + MAGNETISM 9 (Mohamed,
   2026-12-12): every theory rewritten in his Internal Friction
   PDF method, exactly as the optics batch: 1 Aim, 2 Tools,
   3 Steps, 4 Theory with numbered subsections deriving the
   working equation, captioned apparatus figure, 5 Experimentally
   (empty table shape, at least six readings, expected graph with
   titled axes and no stamped points), 6 Conclusion. Site
   identity, LaTeX through the app KaTeX engine, Arabic and
   English. PDF links stay secondary under the document.
   Also in this layer: the catalogue goals of the redesigned
   magnetism benches (14, 15, 20, 28, 49) and the portion/row
   counts of 72/73 are corrected to match the benches students
   actually enter, in both languages.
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
function figSVG3(kind){
  var ink="var(--ink)",mut="var(--muted)",teal="var(--teal)",amb="var(--amber)";
  function lab(x,y,t,anchor,c){return '<text x="'+x+'" y="'+y+'" font-size="15" font-weight="700" fill="'+(c||ink)+'" text-anchor="'+(anchor||"middle")+'">'+t+'</text>';}
  function box(x,y,w,h,t){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="var(--surface2)" stroke="'+mut+'" stroke-width="1.6"/>'+(t?lab(x+w/2,y+h/2+5,t):"");}
  function line(x1,y1,x2,y2,c,w,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||mut)+'" stroke-width="'+(w||2)+'"'+(dash?' stroke-dasharray="5 4"':'')+'/>';}
  function circ(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+(c||teal)+'" stroke-width="2.4"/>';}
  function thermo(x,y){return line(x,y,x,y+86,ink,3)+circ(x,y+98,11,amb)+line(x,y+86,x,y+40,amb,4);}
  function coil(x,y,n,w,h){var s="";for(var i=0;i<n;i++){var cx=x+i*(w/n);s+='<ellipse cx="'+(cx+w/n/2)+'" cy="'+y+'" rx="'+(w/n/2)+'" ry="'+h+'" fill="none" stroke="'+teal+'" stroke-width="2.2"/>';}return s;}
  function flame(x,y){return '<path d="M'+x+','+y+' q-13,-26 0,-48 q13,22 0,48 Z" fill="'+amb+'" opacity=".85"/>';}
  var g="";
  if(kind==="cooling"){
    g+=box(215,105,210,110,"hot liquid")+thermo(320,42)+lab(320,248,"vessel")+box(455,105,150,64,"stopwatch x8");
    g+=lab(320,84,"thermometer")+line(425,160,455,137,mut,2,true);
  }else if(kind==="specheat"){
    g+=box(200,110,230,100,"metal sample")+box(40,110,120,64,"heater 24 W")+thermo(505,52);
    g+=line(160,142,200,142,amb,3)+lab(505,196,"thermometer")+box(455,205,150,52,"dial balance");
  }else if(kind==="searle"){
    g+=box(26,100,110,80,"steam")+line(136,140,470,140,amb,10)+box(470,100,130,80,"water jacket");
    g+=thermo(240,26)+thermo(390,26)+lab(315,205,"metal bar  L , A")+lab(535,212,"collect + time");
  }else if(kind==="expansion"){
    g+=box(60,115,420,58,"rod in steam jacket  L0 = 1.000 m")+circ(545,144,44,teal);
    g+=line(545,144,572,116,amb,3)+lab(545,222,"dial gauge 0.01 mm")+thermo(150,30);
  }else if(kind==="boyle"){
    g+=box(60,115,360,62,"trapped air  V")+line(300,115,300,177,ink,6)+lab(300,205,"piston");
    g+=circ(520,146,52,teal)+line(520,146,548,118,amb,3)+lab(520,230,"pressure gauge");
  }else if(kind==="stefan"){
    g+=circ(150,140,58,amb)+lab(150,232,"blackened disc")+line(208,140,430,140,amb,2,true);
    g+=box(300,112,60,56,"shutter")+box(430,105,160,70,"thermopile")+lab(320,92,"pyrometer");
  }else if(kind==="latent"){
    g+=box(215,105,220,110,"calorimeter")+thermo(325,40)+box(40,80,130,58,"ice 0 C");
    g+=line(170,109,240,130,teal,2,true)+lab(325,248,"stir, wait, read")+box(465,120,140,58,"balance");
  }else if(kind==="joule"){
    g+=box(215,105,220,110,"calorimeter")+coil(270,150,5,110,26)+thermo(490,42);
    g+=box(30,105,130,64,"supply V , I")+line(160,137,215,137,amb,3)+lab(325,248,"knife switch, 60 s marks");
  }else if(kind==="lee"){
    g+=box(215,52,220,58,"steam chest")+box(215,118,220,26,"ebonite disc")+box(215,152,220,40,"brass disc");
    g+=thermo(150,40)+thermo(505,70)+lab(325,228,"steady state, then cooling");
  }else if(kind==="wax"){
    g+=box(230,80,180,140,"water bath")+box(295,55,50,120,"wax")+thermo(320,8);
    g+=flame(320,262)+lab(320,292,"burner, 30 s marks");
  }else if(kind==="candle"){
    g+=flame(110,190)+line(110,190,110,235,ink,5)+lab(110,262,"candle");
    g+=line(110,150,560,150,amb,2,true)+box(470,105,26,90,"")+lab(483,232,"absorber disc");
    g+=line(110,262,483,262,mut,2)+lab(300,290,"distance d");
  }else if(kind==="wire"){
    g+=line(320,30,320,235,amb,5)+lab(320,262,"straight wire  I")+circ(320,150,62,teal);
    g+=line(320,150,362,108,ink,3)+lab(430,120,"compass, distance r")+lab(430,150,"deflection theta");
  }else if(kind==="electromagnet"){
    g+=coil(140,140,8,300,52)+box(140,128,300,24,"core")+box(465,105,150,66,"Hall probe");
    g+=lab(290,232,"turns N , current I")+line(440,140,465,138,mut,2,true);
  }else if(kind==="induction"){
    g+=box(60,118,120,52,"magnet")+line(180,144,330,144,mut,2,true)+coil(330,144,6,150,56);
    g+=lab(405,232,"coil  N turns")+circ(545,90,40,teal)+line(545,90,568,66,amb,3)+lab(545,158,"peak EMF");
  }else if(kind==="motor"){
    g+=circ(290,145,72,teal)+box(180,118,44,54,"N")+box(356,118,44,54,"S");
    g+=line(290,145,340,98,amb,4)+box(455,110,150,64,"supply V")+lab(290,250,"coil + commutator");
  }else if(kind==="transformer"){
    g+=box(190,60,260,160,"laminated core")+coil(225,140,5,90,58)+coil(345,140,5,90,58);
    g+=lab(270,250,"primary Np")+lab(390,250,"secondary Ns")+box(30,110,120,60,"AC source");
  }else if(kind==="earth"){
    g+=circ(200,140,78,teal)+line(200,140,262,196,amb,4)+lab(200,252,"dip circle");
    g+=line(430,50,430,110,mut,2)+box(390,110,80,40,"magnet")+lab(430,190,"oscillations, timed");
    g+=line(430,50,520,50,mut,2);
  }else if(kind==="searchcoil"){
    g+=coil(90,140,10,380,66)+coil(255,140,3,70,34)+lab(290,240,"search coil inside solenoid");
    g+=circ(545,92,40,teal)+line(545,92,568,68,amb,3)+lab(545,160,"ballistic galv.");
  }else if(kind==="solenoidmap"){
    g+=coil(110,140,12,420,62)+line(60,140,590,140,mut,2,true)+box(500,96,18,88,"");
    g+=lab(509,222,"Hall probe")+lab(320,240,"axis x, centre = 0")+line(320,70,320,210,mut,1,true);
  }else if(kind==="circularcoil"){
    g+='<ellipse cx="250" cy="140" rx="34" ry="92" fill="none" stroke="'+teal+'" stroke-width="3"/>';
    g+=line(90,140,590,140,mut,2,true)+box(470,104,18,72,"")+lab(479,210,"Hall probe");
    g+=lab(250,262,"circular coil  N , R")+lab(400,112,"axis x");
  }
  return '<svg viewBox="0 0 640 300" role="img" aria-hidden="true">'+g+'</svg>';
}
function graphSVG3(kind,xlab,ylab){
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
  else if(kind==="decay")curve=path(function(t){return 0.08+0.84*Math.exp(-3.2*t);});
  else if(kind==="plateau")curve=path(function(t){
    if(t<0.34)return 0.08+t*1.55;
    if(t<0.64)return 0.607;
    return 0.607+(t-0.64)*1.05;});
  var slopeTri="";
  if(kind==="line0"||kind==="lineInt"){
    var yA=(kind==="lineInt")?0.578:0.506, yB=(kind==="lineInt")?0.806:0.782;
    slopeTri='<line x1="'+X(0.55)+'" y1="'+Y(yA)+'" x2="'+X(0.85)+'" y2="'+Y(yA)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<line x1="'+X(0.85)+'" y1="'+Y(yA)+'" x2="'+X(0.85)+'" y2="'+Y(yB)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<text x="'+X(0.70)+'" y="'+(Y(yA)-8)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δx</text>'
      +'<text x="'+(X(0.85)-26)+'" y="'+Y((yA+yB)/2)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δy</text>';
  }
  if(kind==="plateau"){
    slopeTri='<line x1="'+X(0.34)+'" y1="'+Y(0.607)+'" x2="'+X(0.64)+'" y2="'+Y(0.607)+'" stroke="'+amb+'" stroke-width="2.4" stroke-dasharray="6 4"/>'
      +'<text x="'+X(0.49)+'" y="'+(Y(0.607)-12)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">plateau</text>';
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
var HM_TH={};




































function thDocHTML3(e){
  var en=(typeof LANG!=="undefined"&&LANG==="en");
  var d=HM_TH[e.n][en?"en":"ar"];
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
    +'<div><div class="thdoc-brand">'+esc(en?HM_TH[e.n].brandEn:HM_TH[e.n].brandAr)+'</div>'
    +'<div class="thdoc-title">'+(en?"Experiment ":"تجربة ")+e.n+': '
    +esc(en?((typeof EN_T!=="undefined"&&EN_T[e.n])||e.t):e.t)+'</div></div></div>';
  h+=secH(1,en?"Aim":"الهدف (Aim)")+'<p>'+rich(d.aim)+'</p>';
  h+=secH(2,en?"Tools":"الأدوات (Tools)")+'<ul class="thtools">'
    +d.tools.map(function(t){return '<li>'+rich(t)+'</li>';}).join("")+'</ul>';
  h+=secH(3,en?"Steps":"الخطوات (Steps)")+'<ol class="thsteps thsteps-pilot">'
    +d.steps.map(function(t,i){return '<li><span class="thstep-n">'+(i+1)+'.</span><span class="thstep-t">'+rich(t)+'</span></li>';}).join("")+'</ol>';
  h+='<figure class="thfig2">'+figSVG3(HM_TH[e.n].fig)+figCap(d.figcap)+'</figure>';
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
  var g=HM_TH[e.n];
  h+='<figure class="thfig2">'
    +graphSVG3(g.graph,en?g.xEn:g.xAr,en?g.yEn:g.yAr)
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
/* ---- catalogue goal corrections: the redesigned magnetism
   benches and the 72/73 counts, matching the rooms students
   actually enter (deep-check finding, 2026-12-12) ---- */
var GOAL_FIX_AR={
14:"قياس النفاذية النسبية الفعالة لقلب مغناطيس كهربائي من مجاله نفسه: تختار لفات الملف من مآخذه وتضبط تياره بمقبض وتقرأ المجال عند وجه القطب بمسبار هول. ست قيم مختلفة على الأقل للأمبير-لفات تمتد 300 وأحدها 420 أو أكثر ودون حد التشبع المعلن 520، وترسم المجال مقابل الأمبير-لفات فتستخرج النفاذية الفعالة من ميل الخط وتقارنها بالمقبولة لقلبك، وإكمال قلب واحد يكفي.",
15:"التحقق من قانون فاراداي للحث وقياس ثابت فيض زوج المغناطيس والملف: تطلق مغناطيسًا عبر ملف بسرعات وعدد لفات مختلفين وتقرأ قمة القوة الدافعة المستحثة على الجلفانومتر ذي الصفر المركزي. ست قيم مختلفة على الأقل لحاصل اللفات في السرعة تمتد 180 وأحدها 350 أو أكثر وصف بقطب معكوس، وترسم القمة مقابل الحاصل فتستخرج ثابت الفيض من ميل الخط وتقارنه بالمقبول لمغناطيسك، وإكمال مغناطيس واحد يكفي.",
20:"قياس ثابت محرك تيار مستمر صغير وجهد بدئه: تضبط جهد المصدر بمقبض وتقرأ سرعة المحرك بالتاكومتر عند ستة جهود مختلفة على الأقل تمتد 6 V وأحدها 10 V أو أكثر وصف باتجاه معكوس. ترسم السرعة مقابل الجهد فتستخرج ثابت المحرك من ميل الخط وجهد البدء من تقاطعه مع محور الجهد، وإكمال محرك واحد يكفي.",
28:"قياس نسبة تحويل محوّل كهربائي من ميل خط جهديه: تضبط جهد الابتدائي المتردد بمقبض وتقرأ جهدي الابتدائي والثانوي على فولتميترين عند ستة جهود مختلفة على الأقل تمتد 7 V وأحدها 11 V أو أكثر على دائرة مفتوحة. ترسم جهد الثانوي مقابل جهد الابتدائي فتستخرج نسبة اللفات من ميل الخط وتقارنها بالنسبة المعلنة لزوج المآخذ، وإكمال زوج واحد يكفي.",
49:"قياس مجال الأرض المغناطيسي كاملًا بقياسين سلبيين: تدير دائرة ميل بيدك بين سمتات وتقرأ الميل الظاهري عند ستة سمتات على الأقل تشمل خط الزوال و45 درجة أو أكثر، فيعطي ميل خط ظل تمام الميل الظاهري ضد جيب تمام السمت زاوية الميل الحقيقية. ثم توقّت ذبذبات مغناطيس معلّق بساعة الإيقاف عند أعداد متباعدة فيعطي ميل خط الزمن ضد العدد زمنه الدوري فالمركبة الأفقية، ومن القياسين معًا تبني المجال الكلي وتقارنه بالمقبول.",
72:"تحدد المكافئ المائي لمسعرك بنفسك أولًا: تخلط 100 g ماء بارد مع 100 g ماء دافئ في المسعر وتقرأ حرارة الخليط على الترمومتر الزجاجي بعد التقليب بيدك، فتحسب المنصة المكافئ من أرقامك أنت. ثم تسجل كتلة ماء دافئ جديد وحرارته على الميزان القرصي والترمومتر الزجاجي (أصغر تدريج 0.5 °C)، وتلتقط مكعبات الجليد الجاف عند 0 °C من صينيتها بيدك واحدًا فواحدًا وتسقطها في الماء، وتقلّب بالمقلّب بيدك بعد كل إضافة حتى تستقر الحرارة، وتقرأ الميزان والترمومتر وتسجل الحصة. تكرر الإضافة ست حصص على الأقل حتى انخفاض حراري كلي 15 °C على الأقل، وتحسب من اتزان الطاقة قيمة L لكل حصة تراكمية فترسم حرارة الانصهار الصافية مقابل كتلة الجليد الذائب فيمر خطك بالأصل وميله L نفسها نتيجتك، ومتوسط قيم الحصص تحقق بجانبه، وتقارن مستخرجك بالقيمة المقبولة 334 kJ/kg.",
73:"تحدد المكافئ المائي لمسعرك بنفسك أولًا بخلط 100 g ماء بارد مع 100 g ماء دافئ وقراءة حرارة الخليط على الترمومتر الزجاجي بعد التقليب بيدك، ثم تسجل كتلة ماء جديد على الميزان القرصي وحرارته الابتدائية، وتضبط جهد مصدرك من أزراره وتغلق مفتاح السكين بيدك فيتوهج ملف التسخين ويحيا الأميتر، وتقرأ الفولتميتر والأميتر بيدك وتسجل قراءتيك. بعدها تشغّل التسخين على فواصل زمنية معلنة 60 s: عند كل علامة تفتح المفتاح وتقلّب بيدك وتنتظر الاستقرار وتقرأ ساعة الإيقاف والترمومتر وتسجل صفًا، ستة صفوف على الأقل بارتفاع حراري كلي 10 °C على الأقل، وترسم ارتفاع الحرارة مقابل الزمن فيخرج خط مستقيم مارًّا بالأصل، ومن ميله تستخرج المكافئ الميكانيكي للحرارة J من العلاقة slope = V I / (J (m + W)) وتقارنه بالمقبول 4.186 J/cal. ثم تعيد التشغيل كله عند جهد مختلف بصفوف جديدة وتؤكد الثابت نفسه من ميل خطك الثاني."};
var GOAL_FIX_EN={
14:"To measure the effective relative permeability of an electromagnet core from its field itself: you choose the coil turns at the taps, set its current with a knob and read the field at the pole face on a Hall probe. At least six distinct ampere-turn values spanning 300 with one at 420 or more and below the stated saturation limit of 520; plotting field against ampere-turns, you extract the effective permeability from the slope and compare it with the accepted value for your core, and completing one core is enough.",
15:"To verify Faraday's law of induction and measure the flux constant of the magnet-and-coil pair: you launch a magnet through a coil at different speeds and turn counts and read the peak induced EMF on the centre-zero galvanometer. At least six distinct values of turns times speed spanning 180 with one at 350 or more and a flipped-pole row; plotting the peak against the product, you extract the flux constant from the slope and compare it with the accepted value for your magnet, and completing one magnet is enough.",
20:"To measure the motor constant and starting voltage of a small DC motor: you set the supply voltage with a knob and read the motor speed on the tachometer at at least six distinct voltages spanning 6 V with one at 10 V or more and a reversed-direction row. Plotting speed against voltage, you extract the motor constant from the slope and the starting voltage from the voltage-axis intercept, and completing one motor is enough.",
28:"To measure a transformer's turns ratio from the slope of its voltage line: you set the AC primary voltage with a knob and read the primary and secondary voltages on two voltmeters at at least six distinct voltages spanning 7 V with one at 11 V or more on open circuit. Plotting secondary against primary voltage, you extract the turns ratio from the slope and compare it with the stated ratio of the tap pair, and completing one pair is enough.",
49:"To measure the Earth's magnetic field in full with two passive measurements: you rotate a dip circle by hand between azimuths and read the apparent dip at at least six azimuths including the meridian and 45 degrees or more, so the slope of cotangent of apparent dip against cosine of azimuth gives the true dip angle. Then you time the oscillations of a suspended magnet with the stopwatch at well-spread counts, so the slope of time against count gives its period and the horizontal component, and from the two measurements together you build the total field and compare it with the accepted value."};
try{
  if(typeof CATALOG!=="undefined")CATALOG.forEach(function(e){
    if(GOAL_FIX_AR[e.n])e.goal=GOAL_FIX_AR[e.n];
  });
  if(typeof EN_G!=="undefined")Object.keys(GOAL_FIX_EN).forEach(function(k){
    EN_G[k]=GOAL_FIX_EN[k];
  });
  if(typeof curExp!=="undefined"&&curExp&&GOAL_FIX_AR[curExp.n]){
    var gEl=document.getElementById("expGoal");
    if(gEl)gEl.textContent=(typeof LANG!=="undefined"&&LANG==="en")
      ?(EN_G[curExp.n]||curExp.goal):curExp.goal;
  }
}catch(err){/* goal text is a courtesy, never a blocker */}
/* wrap theoryBlock after the optics layer: heat and magnetism
   render the new document; every other experiment delegates */
if(typeof theoryBlock==="function"){
  var _hmPrevBlock=theoryBlock;
  theoryBlock=function(e,forPrint){
    if(e&&HM_TH[e.n]){
      try{return thDocHTML3(e);}
      catch(err){return _hmPrevBlock(e,forPrint);}
    }
    return _hmPrevBlock(e,forPrint);
  };
  try{
    if(typeof curExp!=="undefined"&&curExp&&HM_TH[curExp.n]){
      var tb=document.getElementById("theoryBody");
      if(tb)tb.innerHTML=theoryBlock(curExp,false);
    }
    if(typeof renderTheory==="function"){
      var ts=document.getElementById("thSearch");
      renderTheory(ts?ts.value.trim():"");
    }
  }catch(err){/* refresh is a courtesy, never a blocker */}
}
/* if the KaTeX CDN lands after the first typeset pass, the
   display equations would stay raw TeX forever (marked done);
   poll briefly and re-typeset any equation KaTeX has not owned */
(function(){
  var tries=0;
  var iv=setInterval(function(){
    tries++;
    if(window.katex){
      var els=document.querySelectorAll(".th-eq[data-tex]");
      els.forEach(function(el){
        if(el.querySelector(".katex"))return;
        var tex=el.getAttribute("data-tex");
        var num=el.querySelector(".th-eqn");
        var numHTML=num?num.outerHTML:"";
        try{
          var span=document.createElement("span");
          katex.render(tex,span,{displayMode:true,throwOnError:false,strict:false});
          el.innerHTML=span.innerHTML+numHTML;
          el.setAttribute("data-done","1");
        }catch(err){/* keep readable fallback */}
      });
      if(tries>40)clearInterval(iv);
    }
    if(tries>60)clearInterval(iv);
  },500);
})();
window.__HM_TH=HM_TH;
})();
