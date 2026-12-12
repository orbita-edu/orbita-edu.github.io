
"use strict";
/* LAZY SPLIT 2026-12-12: per-experiment theory documents moved to assets/exp/th602-N.js; this shell keeps the renderer and wrapper. */
/* ================================================================
   THEORY CAMPAIGN batch 4 — FLUIDS 7, 8, 9, 24 + MATTER 6, 67,
   68, 69 + MECHANICS 21, 22, 23, 65, 66, 70 (Mohamed,
   2026-12-12): every theory rewritten in his Internal Friction
   PDF method, exactly as the optics, heat/magnetism and
   nuclear/waves batches: 1 Aim, 2 Tools, 3 Steps, 4 Theory with
   numbered subsections deriving the working equation, captioned
   apparatus figure, 5 Experimentally (empty table shape, at
   least six readings, expected graph with titled axes and no
   stamped points), 6 Conclusion. Site identity, LaTeX through
   the app KaTeX engine, Arabic and English. PDF links stay
   secondary under the document. Also in this layer: catalogue
   goals that no longer matched the benches students enter
   (6, 7, 8, 9, 22, 24, 67, 68, 69) are corrected in both
   languages.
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
function figSVG5(kind){
  var ink="var(--ink)",mut="var(--muted)",teal="var(--teal)",amb="var(--amber)";
  function lab(x,y,t,anchor,c){return '<text x="'+x+'" y="'+y+'" font-size="15" font-weight="700" fill="'+(c||ink)+'" text-anchor="'+(anchor||"middle")+'">'+t+'</text>';}
  function box(x,y,w,h,t){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="none" stroke="'+mut+'" stroke-width="2"/>'+(t?lab(x+w/2,y+h/2+5,t):"");}
  function line(x1,y1,x2,y2,c,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||mut)+'" stroke-width="2"'+(dash?' stroke-dasharray="6 5"':'')+'/>';}
  function liquid(x,y,w,h){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+teal+'" opacity="0.28"/>';}
  var s="";
  if(kind==="density"){
    s=box(40,196,180,56,"digital balance (g)")
      +'<rect x="96" y="150" width="68" height="46" fill="'+amb+'" opacity="0.75"/>'+lab(130,138,"piece")
      +'<path d="M400 60 L400 252 L520 252 L520 60" fill="none" stroke="'+mut+'" stroke-width="2.5"/>'
      +liquid(402,140,116,110)+'<rect x="438" y="176" width="46" height="40" fill="'+amb+'" opacity="0.75"/>'
      +lab(460,292,"graduated cylinder (cm³)")+lab(460,44,"rise = volume V");
  }else if(kind==="capillary"){
    s='<path d="M120 210 L520 210 L490 262 L150 262 Z" fill="none" stroke="'+mut+'" stroke-width="2.5"/>'
      +liquid(140,222,360,34);
    var hs=[150,118,92,72,56];
    for(var i=0;i<5;i++){var x=190+i*66;
      s+='<rect x="'+(x-4)+'" y="'+(210-hs[i])+'" width="8" height="'+(hs[i]+34)+'" fill="none" stroke="'+teal+'" stroke-width="2"/>'
        +liquid(x-3,210-hs[i],6,hs[i]+26);}
    s+=lab(320,292,"capillary tubes, radius r")+lab(548,120,"h","start",amb)
      +line(528,66,548,66,amb)+line(528,222,548,222,amb);
  }else if(kind==="viscosity"){
    s='<path d="M270 40 L270 272 L370 272 L370 40" fill="none" stroke="'+mut+'" stroke-width="2.5"/>'
      +liquid(272,70,96,200)
      +'<circle cx="320" cy="150" r="17" fill="'+amb+'"/>'
      +line(240,110,400,110,amb,1)+line(240,240,400,240,amb,1)
      +lab(412,114,"photogate A","start")+lab(412,244,"photogate B","start")
      +lab(320,300,"falling ball, radius r · gates 0.40 m apart")+box(40,120,150,56,"release gate");
  }else if(kind==="pressure"){
    s='<path d="M70 70 L70 262 L330 262 L330 70" fill="none" stroke="'+mut+'" stroke-width="2.5"/>'
      +liquid(72,96,256,164)
      +'<circle cx="200" cy="200" r="14" fill="none" stroke="'+amb+'" stroke-width="2.5"/>'
      +line(200,96,200,186,amb)+lab(200,60,"probe at depth h")
      +'<path d="M420 90 L420 240 Q420 262 445 262 Q470 262 470 240 L470 90" fill="none" stroke="'+mut+'" stroke-width="2.5"/>'
      +'<path d="M420 240 L420 196 L470 160 L470 240 Q470 262 445 262 Q420 262 420 240 Z" fill="'+amb+'" opacity="0.7"/>'
      +lab(445,300,"mercury manometer Δh")+line(214,200,420,200,teal,1);
  }else if(kind==="pendulum"){
    s=line(320,36,320,52)+'<rect x="250" y="24" width="140" height="14" fill="'+mut+'"/>'
      +line(320,38,428,238,teal)+'<circle cx="436" cy="252" r="17" fill="'+amb+'"/>'
      +line(320,38,320,272,mut,1)+'<path d="M320 120 A82 82 0 0 0 352 112" fill="none" stroke="'+amb+'" stroke-width="2"/>'
      +lab(366,108,"θ",null,amb)+lab(436,300,"bob")+lab(268,160,"length L","end")
      +lab(320,300,"lowest point: time 10 oscillations");
  }else if(kind==="freefall"){
    s='<rect x="250" y="30" width="16" height="240" fill="'+mut+'"/>'
      +box(266,52,120,44,"electromagnet")
      +'<circle cx="326" cy="122" r="16" fill="'+amb+'"/>'
      +line(326,138,326,258,amb,1)+line(120,258,540,258,ink)
      +lab(326,300,"height h on the tower scale")+lab(430,126,"ball","start");
    for(var j=0;j<5;j++)s+=line(250,70+j*47,232,70+j*47,mut);
  }else if(kind==="friction"){
    s='<rect x="90" y="212" width="420" height="18" fill="'+teal+'" opacity="0.4"/>'
      +lab(300,262,"surface: wood · glass · rough board")
      +'<rect x="170" y="162" width="110" height="50" fill="'+amb+'" opacity="0.8"/>'
      +'<rect x="196" y="132" width="58" height="30" fill="'+mut+'"/>'+lab(225,152,"added mass")
      +line(280,187,470,187,ink)+box(470,160,120,54,"force meter")
      +lab(225,300,"drag the block by hand");
  }else if(kind==="buoyancy"){
    s=box(120,40,170,50,"spring balance (N)")+line(205,90,205,150,ink)
      +'<rect x="172" y="150" width="66" height="52" fill="'+amb+'" opacity="0.8"/>'
      +'<path d="M330 110 L330 262 L540 262 L540 110" fill="none" stroke="'+mut+'" stroke-width="2.5"/>'
      +liquid(332,150,206,110)+'<rect x="402" y="176" width="66" height="52" fill="'+amb+'" opacity="0.8"/>'
      +line(435,110,435,176,ink)+lab(435,300,"graduated tank: rise = V")
      +lab(205,300,"weight in air, then immersed");
  }else if(kind==="flywheel"){
    s='<circle cx="270" cy="156" r="104" fill="none" stroke="'+teal+'" stroke-width="10"/>'
      +'<circle cx="270" cy="156" r="26" fill="none" stroke="'+mut+'" stroke-width="3"/>'
      +line(270,156,270,52,mut)+line(270,156,360,208,mut)+line(270,156,180,208,mut)
      +line(374,120,374,238,ink)+'<rect x="348" y="238" width="52" height="34" fill="'+amb+'"/>'
      +lab(374,318,"falling mass m")+lab(230,300,"flywheel, drum r = 3.0 cm")
      +box(460,110,150,56,"revolution counter");
  }else if(kind==="compound"){
    s='<path d="M300 60 L330 96 L270 96 Z" fill="'+mut+'"/>'+lab(300,48,"knife edge")
      +'<g transform="rotate(14 300 96)"><rect x="286" y="80" width="28" height="200" fill="'+teal+'" opacity="0.55"/>'
      +'<circle cx="300" cy="180" r="6" fill="'+amb+'"/></g>'
      +lab(392,196,"centre G","start",amb)+lab(300,312,"uniform rod 1.00 m, holes every 5 cm, pivot h from G");
  }else if(kind==="flexure"){
    s='<path d="M110 196 L140 240 L80 240 Z" fill="'+mut+'"/><path d="M530 196 L560 240 L500 240 Z" fill="'+mut+'"/>'
      +'<path d="M70 176 Q320 226 570 176" fill="none" stroke="'+teal+'" stroke-width="9"/>'
      +line(320,120,320,196,ink)+'<rect x="292" y="196" width="56" height="40" fill="'+amb+'"/>'
      +lab(320,272,"load W at centre")+lab(110,272,"knife edge")+lab(530,272,"knife edge")
      +lab(320,308,"span L = 0.80 m · centre deflection δ");
  }else if(kind==="cantilever"){
    s='<rect x="60" y="120" width="90" height="130" fill="'+mut+'"/>'+lab(105,282,"clamp")
      +'<path d="M150 150 Q380 156 560 226" fill="none" stroke="'+teal+'" stroke-width="9"/>'
      +line(560,226,560,262,ink)+'<rect x="532" y="262" width="56" height="34" fill="'+amb+'"/>'
      +lab(560,318,"load W")+lab(355,120,"free length L = 0.60 m · end deflection δ")
      +line(150,150,560,150,mut,1);
  }else if(kind==="torsion"){
    s='<rect x="240" y="24" width="160" height="16" fill="'+mut+'"/>'+lab(320,18,"fixed chuck")
      +line(320,40,320,196,teal)+lab(338,120,"wire, length L, radius r","start")
      +'<ellipse cx="320" cy="216" rx="130" ry="24" fill="'+amb+'" opacity="0.65"/>'
      +'<ellipse cx="320" cy="200" rx="92" ry="17" fill="none" stroke="'+ink+'" stroke-width="3"/>'
      +lab(320,282,"disc + rings of known moment of inertia")
      +lab(320,312,"twist, release, time 10 oscillations");
  }else if(kind==="spring"){
    s='<rect x="180" y="24" width="280" height="14" fill="'+mut+'"/>'
      +'<path d="M320 38 l-26 16 l52 16 l-52 16 l52 16 l-52 16 l52 16 l-26 14" fill="none" stroke="'+teal+'" stroke-width="3.5"/>'
      +line(320,148,320,176,ink)+'<rect x="288" y="176" width="64" height="44" fill="'+amb+'"/>'
      +lab(320,252,"slotted masses")+line(430,38,430,240,mut)
      +'<path d="M404 196 L430 196" stroke="'+amb+'" stroke-width="3"/>'
      +lab(446,200,"pointer","start",amb)+lab(320,300,"extension x from your zero reading");
  }
  return '<svg viewBox="0 0 640 320" role="img" aria-hidden="true">'+s+'</svg>';
}
function graphSVG5(kind,xlab,ylab){
  var mut="var(--muted)",teal="var(--teal)",amb="var(--amber)",ink="var(--ink)";
  var x0=86,x1=596,y0=34,y1=262;
  function X(t){return (x0+(x1-x0)*t).toFixed(1);}
  function Y(v){return (y1-(y1-y0)*v).toFixed(1);}
  var curve="";
  function path(fn){var d="";for(var i=0;i<=60;i++){var t=i/60;d+=(i?"L":"M")+X(t)+" "+Y(Math.max(0,Math.min(1,fn(t))));}
    return '<path d="'+d+'" fill="none" stroke="'+teal+'" stroke-width="3"/>';}
  if(kind==="line0")curve=path(function(t){return t*0.92;});
  else if(kind==="lineInt")curve=path(function(t){return 0.22+t*0.7;});
  else if(kind==="friction"){
    curve=path(function(t){return t*0.92;})
      +'<path d="M'+X(0)+' '+Y(0)+' L'+X(1)+' '+Y(0.58)+'" fill="none" stroke="'+amb+'" stroke-width="3"/>'
      +'<text x="'+X(0.86)+'" y="'+(Y(0.79)-10)+'" font-size="16" font-weight="700" fill="'+teal+'" text-anchor="middle">f_s</text>'
      +'<text x="'+X(0.86)+'" y="'+(Y(0.50)-10)+'" font-size="16" font-weight="700" fill="'+amb+'" text-anchor="middle">f_k</text>';
  }
  var slopeTri="";
  if(kind==="line0"||kind==="lineInt"){
    var yA=(kind==="lineInt"?0.605:0.506),yB=(kind==="lineInt"?0.815:0.782);
    slopeTri='<line x1="'+X(0.55)+'" y1="'+Y(yA)+'" x2="'+X(0.85)+'" y2="'+Y(yA)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<line x1="'+X(0.85)+'" y1="'+Y(yA)+'" x2="'+X(0.85)+'" y2="'+Y(yB)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<text x="'+X(0.70)+'" y="'+(Y(yA)-8)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δx</text>'
      +'<text x="'+(X(0.85)-26)+'" y="'+Y((yA+yB)/2)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δy</text>';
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
var FM_TH={};














/* ---- document renderer: the PDF method, section by section ---- */
function thDocHTML5(e){
  var en=(typeof LANG!=="undefined"&&LANG==="en");
  var d=FM_TH[e.n][en?"en":"ar"];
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
    +'<div><div class="thdoc-brand">'+esc(en?FM_TH[e.n].brandEn:FM_TH[e.n].brandAr)+'</div>'
    +'<div class="thdoc-title">'+(en?"Experiment ":"تجربة ")+e.n+': '
    +esc(en?((typeof EN_T!=="undefined"&&EN_T[e.n])||e.t):e.t)+'</div></div></div>';
  h+=secH(1,en?"Aim":"الهدف (Aim)")+'<p>'+rich(d.aim)+'</p>';
  h+=secH(2,en?"Tools":"الأدوات (Tools)")+'<ul class="thtools">'
    +d.tools.map(function(t){return '<li>'+rich(t)+'</li>';}).join("")+'</ul>';
  h+=secH(3,en?"Steps":"الخطوات (Steps)")+'<ol class="thsteps thsteps-pilot">'
    +d.steps.map(function(t,i){return '<li><span class="thstep-n">'+(i+1)+'.</span><span class="thstep-t">'+rich(t)+'</span></li>';}).join("")+'</ol>';
  h+='<figure class="thfig2">'+figSVG5(FM_TH[e.n].fig)+figCap(d.figcap)+'</figure>';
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
  var g=FM_TH[e.n];
  h+='<figure class="thfig2">'
    +graphSVG5(g.graph,en?g.xEn:g.xAr,en?g.yEn:g.yAr)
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
/* ---- catalogue goal corrections: goals that no longer matched
   the benches students enter, in both languages ---- */
var GOAL_FIX5_AR={
21:"تستخرج عجلة الجاذبية الأرضية g بنفسك من قياساتك على بندول بسيط: اضبط طول الخيط بسحب الكرة بيدك على طول المسطرة، وأفلتها من ماسك الإفلات، ووقّت عشر ذبذبات كاملة بساعة الإيقاف وبضغطاتك عند ستة أطوال مختلفة على الأقل. ثم ارسم مربع الزمن الدوري T² مقابل الطول L، فميل خط أفضل مطابقة يساوي 4π²/g، ومنه تستخرج g وتقارنها بالقيمة المقبولة 9.81 m/s².",
23:"اسحب قالبًا بيدك على سطح تختاره حتى ينزلق وينساب، واقرأ قمة مقياس القوة وقيمته المستقرة عند ست كتل كلية مختلفة، ثم ارسم قوتي الاحتكاك مقابل قوة التماس العمودية N واستخرج معامل الاحتكاك الساكن μs والحركي μk من ميلي خطي أفضل مطابقة المارين بنقطة الأصل، وقارنهما بالزوج المقبول لسطحك الذي يُكشف عند الاستخراج.",
65:"تستخرج عزم القصور الذاتي I لعجلة طيارة من قياساتك أنت: تسقط كتلًا معلقة مختلفة من ارتفاع ثابت، وتوقّت زمن السقوط بساعة الإيقاف وتعدّ لفات العجلة أثناء السقوط وبعده بعدّاد اللفات، فيكون I هو ميل خط كمية القيادة مقابل عامل الاستجابة من صفوفك الستة: خمس كتل مختلفة على الأقل عند الارتفاع الثابت ثم صف تحقق. ثم تتحقق بتغيير ارتفاع السقوط مرة واحدة أن I خاصية للعجلة وحدها.",
66:"تستخرج بنفسك ثابتتين من خط واحد: علّق قضيبًا معدنيًا منتظمًا طوله متر واحد من ثقوب مختلفة فوق علامة مركزه على حافة سكين، واسحبه وأفلته بيدك، ووقّت عشر ذبذبات كاملة بساعة الإيقاف عند ستة مواضع على الأقل على جانبي أدنى الزمن الدوري، ثم ارسم T²h مقابل h²: ميل خطك يعطيك عجلة الجاذبية g، ونسبة مقطعه إلى ميله تعطيك نصف قطر دوران القضيب k، فتقارنهما بالمقبولة 9.81 m/s² وبالقيمة الحقيقية للقضيب.",
6:"قياس كثافة مادة مجهولة من كتل وحجوم قطع مختلفة الأحجام منها: تزن كل قطعة على الميزان الرقمي وتقيس حجمها بإزاحة الماء في المخبار المدرج، وترسم الكتلة ضد الحجم لست قطع مختلفة فيخرج خط مستقيم يمر بالأصل ميله الكثافة نفسها، وتسمّي المادة بمقارنة الميل بكثافات الألومنيوم والحديد والنحاس المعروفة. ثلاث مواد مجهولة عينات للمنصة، وإكمال أي واحدة يحقق الهدف.",
7:"قياس التوتر السطحي لسائل من ارتفاع عموده في أنابيب شعرية مختلفة أنصاف الأقطار: تنزل كل أنبوبة في السائل وتقرأ ارتفاع العمود على المسطرة، وترسم الارتفاع ضد مقلوب نصف القطر لست أنابيب مختلفة على الأقل فيخرج خط مستقيم يمر بالأصل ميله 2γ/(ρg)، ومنه تستخرج التوتر السطحي γ. كثافة السائل معلنة على المنصة، وثلاثة سوائل عينات للتجربة: الماء والإيثانول والجلسرين، وإكمال أي واحد يحقق الهدف.",
8:"قياس لزوجة زيت من سرعات سقوط كرات فولاذية مختلفة الأقطار فيه: تسقط كل كرة في أنبوبة الزيت فيقيس حاجزان ضوئيان زمن عبورها مسافة معلومة، وترسم السرعة الحدية ضد مربع نصف قطر الكرة لست كرات مختلفة فيخرج خط مستقيم يمر بالأصل ميله 2g(ρs−ρo)/(9η)، ومنه تستخرج اللزوجة η. كثافتا الفولاذ والزيت معلنتان على المنصة، وثلاثة زيوت عينات للتجربة، وإكمال أي واحد يحقق الهدف.",
9:"قياس كثافة سائل مجهول من ضغطه عند أعماق مختلفة بمانومتر زئبقي: تنزل مجس الضغط في الخزان إلى أعماق متباعدة وتقرأ فرق ارتفاعي الزئبق في ذراعي المانومتر، وترسم الضغط ضد العمق لسبعة أعماق على الأقل فيخرج خط مستقيم يمر بالأصل ميله ρg، ومنه تستخرج كثافة السائل. ثلاثة سوائل مجهولة عينات للمنصة، وإكمال أي واحد يحقق الهدف.",
22:"استخراج عجلة الجاذبية الأرضية g من سقوط كرة من ارتفاعات تقرؤها على تدريج البرج وتوقّتها بساعة الإيقاف وبضغطاتك عند ستة ارتفاعات مختلفة على الأقل، ثم ترسم الارتفاع h مقابل مربع الزمن t² فميل خط أفضل مطابقة المار بالأصل نصف g، ومنه تستخرج g وتقارنها بالقيمة المقبولة 9.81 m/s². زمن المنصة يجري ببطء بمقياس معلن: كل ثانية من زمن التجربة تستغرق أربع ثوانٍ حقيقية، لأن سقوطًا حقيقيًا من مترين ينتهي في نحو 0.64 ثانية، أقصر من أن يُوقّت بيد بشرية بأمانة.",
24:"قياس كثافة سائل مجهول من قوة دفع أرخميدس على أجسام مختلفة الحجوم مغمورة فيه: تعلّق كل جسم في الميزان الزنبركي وتقرأ وزنه في الهواء ثم وزنه الظاهري مغمورًا كاملًا في السائل، وحجمه من ارتفاع مستوى السائل في الخزان المدرج، وترسم قوة الدفع ضد الحجم المغمور لستة أجسام مختلفة فيخرج خط مستقيم يمر بالأصل ميله ρg، ومنه تستخرج كثافة السائل. ثلاثة سوائل مجهولة عينات للمنصة، وإكمال أي واحد يحقق الهدف.",
67:"قياس معامل يونج لمادة قضيب من انحنائه على مسندين تحت أحمال متزايدة في منتصفه: تقيس عرض القضيب وسمكه بالقدمة أولًا وتسجّل قراءتيك بيدك، ثم تعلّق كتلًا متزايدة في منتصفه وتقرأ هبوط المنتصف على مؤشر القياس عند ستة أحمال متباعدة وتسجّله بيدك، وترسم الهبوط ضد الحمل W فيخرج خط مستقيم يمر بالأصل ميله L³/(48EI) مع عزم قصور المقطع I = bd³/12 وبحر L = 0.80 m، ومن الميل تستخرج معامل يونج وتقارنه بالقيمة المقبولة لمادة قضيبك. ثلاثة قضبان عينات للمنصة: ألومنيوم ونحاس أصفر وفولاذ، وإكمال أي واحد يحقق الهدف.",
68:"قياس معامل يونج لمادة عارضة كابولية من انحراف طرفها الحر تحت أحمال متزايدة: تثبّت عارضة مستطيلة المقطع من طرف واحد وتقيس عرضها وسمكها بالقدمة أولًا وتسجّل قراءتيك بيدك، ثم تعلّق كتلًا متزايدة عند طرفها الحر طوله 0.60 m وتقرأ هبوط الطرف على مؤشر القياس عند ستة أحمال متباعدة وتسجّله بيدك، وترسم الهبوط ضد الحمل W فيخرج خط مستقيم يمر بالأصل ميله L³/(3EI) مع عزم قصور المقطع I = bd³/12، ومن الميل تستخرج معامل يونج وتقارنه بالقيمة المقبولة لمادة عارضتك. ثلاث عوارض عينات للمنصة: ألومنيوم ونحاس أصفر وفولاذ، وإكمال أي واحدة يحقق الهدف.",
69:"قياس معامل الجساءة لمادة سلك من ذبذبات قرص معلق به مع حلقات تضيف عزم قصور معلومًا: تقيس نصف قطر السلك بالميكرومتر أولًا وتسجّل قراءتك بيدك، ثم تضيف حلقات معلومة عزم القصور واحدة بعد أخرى فوق القرص وتلوي القرص بيدك وتوقّت عشر ذبذبات بساعة الإيقاف لكل تركيبة، وترسم مربع الزمن الدوري T² ضد عزم القصور المضاف لست تركيبات متباعدة فيخرج خط مستقيم ميله 4π²/c ومقطعه يحمل عزم قصور القرص، ومن الميل ثابت الالتواء c ثم معامل الجساءة η = 2Lc/(πr⁴) بطول سلك 0.80 m، وتقارنه بالقيمة المقبولة لمادة سلكك. ثلاثة أسلاك عينات للمنصة: نحاس أصفر ونحاس وفولاذ، وإكمال أي واحد يحقق الهدف."};
var GOAL_FIX5_EN={
21:"Extract the gravitational acceleration g yourself from your measurements on a simple pendulum: set the string length by dragging the bob by hand along the ruler, release it from the release catch, and time ten complete oscillations with the stopwatch by your own presses at at least six different lengths. Then plot period squared T squared against length L; the slope of the best-fit line equals 4 pi squared/g, giving g to compare with the accepted 9.81 m/s squared.",
23:"Drag a block by hand across a surface you choose until it slips and slides, and read the force meter peak and its settled value at six different total masses, then plot the two friction forces against the normal contact force N and extract the static and kinetic friction coefficients mu_s and mu_k from the slopes of the best-fit lines through the origin, and compare them with the accepted pair for your surface revealed at extraction.",
65:"You extract the moment of inertia I of a flywheel from your own measurements: you drop different hanging masses from a fixed height, time the fall with the stopwatch and count the wheel revolutions during and after the fall on the revolution counter, so I is the slope of the driving quantity against the response factor from your six rows: at least five different masses at the fixed height, then a verification row. Then changing the drop height once verifies that I is a property of the wheel alone.",
66:"You extract two constants yourself from one line: hang a uniform metal rod one metre long from different holes above its centre mark on a knife edge, pull and release it by hand, and time ten complete oscillations with the stopwatch at at least six positions on both sides of the period minimum, then plot T squared h against h squared: your line slope gives gravity g, and the ratio of its intercept to its slope gives the rod radius of gyration k, compared with the accepted 9.81 m/s squared and the true rod value.",
6:"To measure the density of an unknown material from the masses and volumes of different-sized pieces of it: you weigh each piece on the digital balance and measure its volume by water displacement in the graduated cylinder, and plot mass against volume for six different pieces, giving a straight line through the origin whose slope is the density itself, and you name the material by comparing the slope with the known densities of aluminium, iron and copper. Three unknown materials are the bench samples, and completing any one meets the goal.",
7:"To measure a liquid's surface tension from the rise of its column in capillary tubes of different radii: you lower each tube into the liquid and read the column height on the ruler, and plot height against reciprocal radius for at least six different tubes, giving a straight line through the origin whose slope is 2 gamma/(rho g), from which you extract the surface tension gamma. The liquid density is stated on the bench, and three liquids are the samples: water, ethanol and glycerin; completing any one meets the goal.",
8:"To measure an oil's viscosity from the falling speeds of steel balls of different diameters in it: you drop each ball in the oil tube and two photogates time its crossing of a known distance, and plot terminal speed against ball radius squared for six different balls, giving a straight line through the origin whose slope is 2g(rho_s-rho_o)/(9 eta), from which you extract the viscosity eta. The steel and oil densities are stated on the bench, and three oils are the samples; completing any one meets the goal.",
9:"To measure an unknown liquid's density from its pressure at different depths with a mercury manometer: you lower the pressure probe into the tank to well-spread depths and read the mercury height difference in the manometer arms, and plot pressure against depth for at least seven depths, giving a straight line through the origin whose slope is rho g, from which you extract the liquid density. Three unknown liquids are the bench samples, and completing any one meets the goal.",
22:"To extract the acceleration due to gravity g from a ball dropped from heights you read on the tower scale and time with the stopwatch by your own presses at at least six different heights, then plot height h against time squared t squared and the slope of the best-fit line through the origin is half of g, giving g to compare with the accepted 9.81 m/s squared. Bench time runs slowly at a stated scale: each second of experiment time takes four real seconds, because a real fall from two metres ends in about 0.64 s, too short to time honestly by a human hand.",
24:"To measure an unknown liquid's density from Archimedes' upthrust on different-volume bodies immersed in it: you hang each body on the spring balance and read its weight in air, then its apparent weight fully immersed in the liquid, with its volume from the liquid level rise in the graduated tank, and plot upthrust against immersed volume for six different bodies, giving a straight line through the origin whose slope is rho g, from which you extract the liquid density. Three unknown liquids are the bench samples, and completing any one meets the goal.",
67:"To measure a rod material's Young's modulus from its bending on two supports under growing central loads: you measure the rod breadth and thickness with the caliper first and record your readings by hand, then hang growing masses at its centre and read the centre deflection on the dial indicator at six well-spread loads and record it by hand, and plot deflection against load W, giving a straight line through the origin whose slope is L cubed/(48 E I) with section second moment I = b d cubed/12 and span L = 0.80 m, and from the slope you extract Young's modulus and compare it with the accepted value for your rod material. Three rods are the bench samples: aluminium, brass and steel; completing any one meets the goal.",
68:"To measure a cantilever beam material's Young's modulus from its free-end deflection under growing loads: you clamp a rectangular-section beam at one end and measure its breadth and thickness with the caliper first and record your readings by hand, then hang growing masses at its free end of length 0.60 m and read the end deflection on the dial indicator at six well-spread loads and record it by hand, and plot deflection against load W, giving a straight line through the origin whose slope is L cubed/(3 E I) with section second moment I = b d cubed/12, and from the slope you extract Young's modulus and compare it with the accepted value for your beam material. Three beams are the bench samples: aluminium, brass and steel; completing any one meets the goal.",
69:"To measure a wire material's rigidity modulus from the oscillations of a disc hung on it with rings adding known moment of inertia: you measure the wire radius with the micrometer first and record your reading by hand, then add rings of known moment of inertia one after another on the disc, twist the disc by hand and time ten oscillations with the stopwatch for each configuration, and plot period squared T squared against added moment of inertia for six well-spread configurations, giving a straight line whose slope is 4 pi squared/c and whose intercept carries the disc moment of inertia, and from the slope the torsion constant c and then the rigidity modulus eta = 2 L c/(pi r to the fourth) with wire length 0.80 m, compared with the accepted value for your wire material. Three wires are the bench samples: brass, copper and steel; completing any one meets the goal."};
try{
  if(typeof CATALOG!=="undefined")CATALOG.forEach(function(e){
    if(GOAL_FIX5_AR[e.n])e.goal=GOAL_FIX5_AR[e.n];
  });
  if(typeof EN_G!=="undefined")Object.keys(GOAL_FIX5_EN).forEach(function(k){
    EN_G[k]=GOAL_FIX5_EN[k];
  });
  if(typeof curExp!=="undefined"&&curExp&&GOAL_FIX5_AR[curExp.n]){
    var gEl=document.getElementById("expGoal");
    if(gEl)gEl.textContent=(typeof LANG!=="undefined"&&LANG==="en")
      ?(EN_G[curExp.n]||curExp.goal):curExp.goal;
  }
}catch(err){/* goal text is a courtesy, never a blocker */}
/* wrap theoryBlock after the nuclear/waves layer: fluids, matter
   and mechanics render the new document; all else delegates */
if(typeof theoryBlock==="function"){
  var _fmPrevBlock=theoryBlock;
  theoryBlock=function(e,forPrint){
    if(e&&FM_TH[e.n]){
      try{return thDocHTML5(e);}
      catch(err){return _fmPrevBlock(e,forPrint);}
    }
    return _fmPrevBlock(e,forPrint);
  };
  try{
    if(typeof curExp!=="undefined"&&curExp&&FM_TH[curExp.n]){
      var tb=document.getElementById("theoryBody");
      if(tb)tb.innerHTML=theoryBlock(curExp,false);
    }
    if(typeof renderTheory==="function"){
      var ts=document.getElementById("thSearch");
      renderTheory(ts?ts.value.trim():"");
    }
  }catch(err){/* refresh is a courtesy, never a blocker */}
}
window.__FM_TH=FM_TH;
})();
