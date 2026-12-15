"use strict";
/* =====================================================================
   ARENA PASS: EXPERIMENTS, LEGENDARY THUMBNAILS (2026-12-15, Mohamed:
   develop the experiments legendary Arena; experiment thumbnails
   from the experiment itself, animated like home; and in settings
   remove the miniature above the profile).
   Arena, judged: a specialty-generic strip lost (every optics card
   looked the same), a static photo-style render lost (home portals
   live and move), animating all 130 cards at once lost (phone
   performance is a standing condition). Winner: each card thumbnail
   is a live miniature of that experiment's own apparatus, keyed by
   the experiment's title, type and declared scene, animated like
   the home portals, and only while the card is on screen
   (IntersectionObserver pauses the rest). The experiment entry
   scene becomes the same apparatus, large. No bench, physics,
   gate, scoring or loading code is touched.
   Settings: the miniature scene above the profile head (and above
   the profile card) is removed; simplicity wins there.
   Arabic and English, RTL safe, reduced motion honoured.
   ===================================================================== */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
var SPEC_C={measure:"#2dd4a7",mech:"#ffb454",matter:"#c9a06a",fluids:"#4db8e8",heat:"#ff7a45",
 elec:"#ffd166",mag:"#b78cff",waves:"#3fe0c5",optics:"#6db3f2",electronics:"#57e389",
 modern:"#f28cc2",nuclear:"#a8e063"};
function specId(exp){
 try{if(exp&&typeof EXP_SPEC!=="undefined"&&EXP_SPEC[exp.n])return EXP_SPEC[exp.n].id;}catch(e){}
 return "mech";
}

/* ---------- which apparatus is this experiment? ---------- */
var KEYS=[
 ["دقيقة","microwave"],["بور","atom"],["ميكلسون|فابري|مقياس تداخل","interfero"],["حلقات نيوتن","rings"],["منشور","prism"],
 ["حيود|شق","fringe"],["تداخل|أغشية|غشاء","fringe"],["امتصاص","cuvette"],
 ["مطياف","spectro"],["استقطاب|بولاريمتر|مالوس|بروستر","polar"],
 ["عدسة|عدسات","lens"],["مرآة","mirror"],["ألياف","fiber"],["ليزر","laser"],
 ["شمعة","candle"],["تربيع عكسي|شدة الإضاءة","inverse"],["كهروضوئي","photo"],
 ["فرانك","gastube"],["رذرفورد|كومبتون","scatter"],["جايجر","geiger"],
 ["اضمحلال|عمر النصف|كربون","decay"],["نووي|ألفا|بيتا وجاما","nucleus"],
 ["سينية|بلورة","crystal"],["مجهر المسح","stm"],["نانو","nano"],
 ["موصلية فائقة|مايسنر","levitate"],["تشابك","entangle"],["مسرّعات|مسرعات","accel"],
 ["شحنة الإلكترون","orbit"],["حساس|مستشعر|LDR","sensor"],["عمليات","opamp"],
 ["ترانزستور|مضخم","transistor"],["بوابات|منطقية|رقمي","logic"],["عدادات|قلابات|مؤقت","counter"],
 ["دايود|زينر|أشباه الموصلات","diode"],["Buck|خافض","buck"],["محوّل|محول كهربائي","transformer"],
 ["مرشح","filter"],["RLC|ممانعة|تيار متردد","acwave"],["مكثف","capacitor"],
 ["كيرشوف","network"],["ويتستون|قنطرة","bridge"],["ملتيميتر|أفوميتر","multimeter"],
 ["جلفانومتر","galvano"],["روبوت|خطوي|سيرفو","robot"],["محرك","motor"],
 ["للأرض","compass"],["حول سلك","wirefield"],["مغناطيس|لولبي|ملف دائري|ملف البحث","solenoid"],["الحث","induction"],
 ["للأرض","compass"],["حول سلك","wirefield"],
 ["خطوط المجال","field"],["قدرة","lamp"],["كهروكيميائي|مركم|محاليل","electrochem"],
 ["أوم|توالي","circuit"],["بندول","pendulum"],["سقوط","drop"],
 ["مقذوفات","projectile"],["تصادمات","collision"],["زنبرك|هوك|قاذف","spring"],
 ["اهتزاز مخمّد|مخمّد","damped"],["رنين ميكانيكي","resonance"],["طيارة","flywheel"],
 ["مركزية|دائرية","circular"],["احتكاك","friction"],["يونج|انحناء|عارضة|كابولي","bend"],
 ["جساءة|التواء","torsion"],["سونوميتر|ميدي|وتر","string"],["كوندت|أنبوبة|أنابيب|صوت","soundtube"],
 ["موجات كهرومغناطيسية","emwave"],["قياس وأدواته|انكسار سائل","caliper"],
 ["تمدد","expand"],["كثافة","density"],["سطحي","capillary"],["لزوجة","viscosity"],
 ["ضغط في السوائل","manometer"],["طفو","buoy"],["بويل|غازات","gas"],
 ["نوعية|كامنة|انصهار","melt"],["توصيل|قرص لي|جدار مركب","conduction"],
 ["ستيفان|إشعاع حراري|فين|بالإشعاع","radiation"],["جول|تسخين كهربائي","joule"],
 ["رانكين|محطة قوى","turbine"],["تبريد","fridge"],["حرارة وانتقالها","flaskheat"],
 ["مشروع ختامي","project"]
].map(function(k){return [new RegExp(k[0]),k[1]];});
function kindOf(exp){
 if(!exp)return "fit";
 var t=exp.t||"";
 for(var i=0;i<KEYS.length;i++)if(KEYS[i][0].test(t))return KEYS[i][1];
 var k=exp.scene||exp.type||"";
 var map={pendulum:"pendulum",drop:"drop",expand:"expand",liquid:"density",wave:"soundtube",
  field:"field",scatter:"scatter",orbit:"orbit",circuit:"circuit",digital:"logic",
  geiger:"geiger",photo:"photo",fringe:"fringe",decay:"decay",heat:"flaskheat",units:"caliper"};
 return map[k]||"fit";
}

/* ---------- drawing primitives ---------- */
function bg(uid,c){
 var s='<defs><linearGradient id="lx'+uid+'" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#16222b"/><stop offset=".62" stop-color="#101a21"/><stop offset="1" stop-color="#0a1218"/></linearGradient>'
  +'<radialGradient id="lg'+uid+'" cx=".5" cy=".4" r=".62"><stop offset="0" stop-color="'+c+'" stop-opacity=".24"/>'
  +'<stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs>'
  +'<rect width="320" height="150" fill="url(#lx'+uid+')"/><rect width="320" height="150" fill="url(#lg'+uid+')"/>';
 for(var gx=26;gx<320;gx+=38)s+='<line x1="'+gx+'" y1="8" x2="'+gx+'" y2="118" stroke="#fff" stroke-opacity=".04"/>';
 s+='<polygon points="10,118 310,118 320,150 0,150" fill="#1b2a33"/>'
  +'<line x1="10" y1="118" x2="310" y2="118" stroke="'+c+'" stroke-opacity=".45" stroke-width="2"/>';
 return s;
}
function sh(x,rx){return '<ellipse cx="'+x+'" cy="121" rx="'+rx+'" ry="4.5" fill="#000" opacity=".4"/>';}
function ln(x1,y1,x2,y2,col,w,dash,cls){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+(w||3)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+(cls?' class="'+cls+'"':'')+'/>';}
function pt(x,y,r,col,cls){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"'+(cls?' class="'+cls+'"':'')+'/>';}
function beam(x1,y1,x2,y2,col,w){
 return ln(x1,y1,x2,y2,col,(w||3)+8)+ln(x1,y1,x2,y2,col,w||3)+ln(x1,y1,x2,y2,"#fff",1.2);
}
function stand(x){return ln(x,118,x,34,"#8fa5b8",4)+ln(x-20,118,x+20,118,"#8fa5b8",5);}
function dial(x,y,r,c){
 var s='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#101a21" stroke="#8fa5b8" stroke-width="2.6"/>';
 for(var a=-120;a<=120;a+=40){var rad=(a-90)*Math.PI/180;
  s+=ln(x+Math.cos(rad)*(r-6),y+Math.sin(rad)*(r-6),x+Math.cos(rad)*(r-2),y+Math.sin(rad)*(r-2),"#8fa5b8",2);}
 s+='<g class="lx-needle" style="transform-origin:'+x+'px '+y+'px">'+ln(x,y,x+r*0.62,y-r*0.55,"#ff5964",3)+'</g>'+pt(x,y,3.4,"#e8f4ee");
 return s;
}
function coil(x,y,w,c,cls){
 var s="",n=5,step=w/n;
 for(var i=0;i<n;i++)s+='<path d="M'+(x+i*step)+' '+y+' q '+(step/2)+' -18 '+step+' 0" fill="none" stroke="'+c+'" stroke-width="3.4" stroke-linecap="round"/>';
 return cls?'<g class="'+cls+'">'+s+'</g>':s;
}
function magnet(x,y,c){
 return '<rect x="'+x+'" y="'+y+'" width="52" height="30" rx="5" fill="#c0392b"/><rect x="'+(x+52)+'" y="'+y+'" width="52" height="30" rx="5" fill="#2e5f8a"/>'
  +'<text x="'+(x+26)+'" y="'+(y+21)+'" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">N</text>'
  +'<text x="'+(x+78)+'" y="'+(y+21)+'" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">S</text>';
}
function flask(x,c,liq){
 return '<path d="M'+(x-12)+' 34 h24 v24 l24 42 a10 10 0 0 1 -9 15 h-54 a10 10 0 0 1 -9 -15 l24 -42 Z" fill="rgba(143,211,255,.16)" stroke="#8fd3ff" stroke-width="2.6"/>'
  +'<path d="M'+(x-26)+' 92 h52 l9 14 a8 8 0 0 1 -7 11 h-56 a8 8 0 0 1 -7 -11 Z" fill="'+(liq||"#ff7a45")+'" opacity=".55"/>';
}
function flame(x,y){
 return '<g class="lx-flame" style="transform-origin:'+x+'px '+y+'px"><path d="M'+x+' '+(y-24)+' q13 15 0 24 q-13 -9 0 -24" fill="#ffb454"/><path d="M'+x+' '+(y-13)+' q6 7 0 13 q-6 -6 0 -13" fill="#ffe9a8"/></g>';
}
function wave(x,y,w,c,amp,cls){
 return '<path d="M'+x+' '+y+' q '+(w/8)+' '+(-(amp||22))+' '+(w/4)+' 0 q '+(w/8)+' '+(amp||22)+' '+(w/4)+' 0 q '+(w/8)+' '+(-(amp||22))+' '+(w/4)+' 0 q '+(w/8)+' '+(amp||22)+' '+(w/4)+' 0" fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 6" class="'+(cls||"lx-flow")+'"/>';
}
function screen(x,c){
 return '<rect x="'+x+'" y="34" width="10" height="84" rx="3" fill="#e8f4ee"/>';
}
function lensShape(x,c){
 return '<ellipse cx="'+x+'" cy="76" rx="11" ry="40" fill="rgba(143,211,255,.30)" stroke="#6db3f2" stroke-width="2.6"/>'
  +'<path d="M'+(x-6)+' 48 Q'+(x-11)+' 76 '+(x-6)+' 104" fill="none" stroke="#fff" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>'
  +ln(x,116,x,118,"#8fa5b8",4);
}
function source(x,c){
 return '<rect x="'+(x-22)+'" y="50" width="44" height="52" rx="9" fill="#17313b" stroke="#3d6b74" stroke-width="2"/>'
  +pt(x,76,15,"#ffd166")+pt(x-5,70,4.5,"#fff");
}
function chip(x,y,c,label){
 var s='<rect x="'+x+'" y="'+y+'" width="104" height="64" rx="10" fill="#14202b" stroke="'+c+'" stroke-width="2.4"/>'
  +'<text x="'+(x+52)+'" y="'+(y+38)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#e8f4ee" letter-spacing="1">'+label+'</text>';
 for(var px=x+14;px<x+100;px+=17){
  s+=ln(px,y+64,px,y+76,"#c9d4de",3.4)+ln(px,y,px,y-12,"#c9d4de",3.4);}
 return s;
}
function graph(c,curve){
 return ln(96,24,96,112,"#8fa5b8",2.4)+ln(96,112,240,112,"#8fa5b8",2.4)+curve
  +pt(122,92,4,"#fff")+pt(152,74,4,"#fff")+pt(184,56,4,"#fff")+pt(214,40,4,"#fff");
}

/* ---------- the apparatus scenes ---------- */
function art(kind,c){
 var s="";
 switch(kind){
 case "pendulum":
  s=stand(160)+ln(96,34,224,34,"#8fa5b8",4)
   +'<g class="lx-swing" style="transform-origin:160px 34px">'+ln(160,34,160,96,"#cfe6da",2.4)+pt(160,102,13,c)+pt(155,97,4,"#fff")+'</g>'
   +'<path d="M112 104 A 62 62 0 0 0 208 104" fill="none" stroke="'+c+'" stroke-width="2" stroke-dasharray="4 6" class="lx-flow"/>';break;
 case "drop":
  s=ln(120,20,120,116,"#8fa5b8",5)+ln(96,116,190,116,"#8fa5b8",5);
  for(var ty=28;ty<112;ty+=14)s+=ln(120,ty,134,ty,"#8fa5b8",2);
  s+='<g class="lx-fall">'+pt(168,30,11,c)+pt(164,26,3.4,"#fff")+'</g>'
   +ln(168,52,168,104,c,2.4,"4 7","lx-flow")+dial(238,72,30,c);break;
 case "projectile":
  s='<rect x="52" y="88" width="46" height="18" rx="6" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4" transform="rotate(-24 75 97)"/>'
   +'<path d="M96 84 Q 180 6 268 104" fill="none" stroke="'+c+'" stroke-width="3" stroke-dasharray="7 7" class="lx-flow"/>'
   +'<g class="lx-proj">'+pt(96,84,9,c)+'</g>'+ln(240,118,296,118,"#8fa5b8",4)+pt(268,110,5,"#fff","lx-pulse");break;
 case "collision":
  s=ln(44,104,276,104,"#24444e",8)
   +'<g class="lx-collL"><rect x="66" y="72" width="52" height="30" rx="6" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/></g>'
   +'<g class="lx-collR"><rect x="202" y="72" width="52" height="30" rx="6" fill="#2b3f4a" stroke="#ff7a45" stroke-width="2.4"/></g>'
   +pt(160,64,6,"#ffd166","lx-pulse")+ln(118,58,146,58,c,3.4)+ln(202,58,174,58,"#ff7a45",3.4);break;
 case "spring":
  s=ln(84,24,236,24,"#24444e",10)
   +'<g class="lx-spring" style="transform-origin:160px 30px"><path d="M160 30 l-20 9 l40 12 l-40 12 l40 12 l-20 9" fill="none" stroke="'+c+'" stroke-width="4" stroke-linejoin="round"/>'
   +'<rect x="128" y="86" width="64" height="30" rx="6" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/><text x="160" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#e8f4ee">m</text></g>'
   +ln(252,30,252,116,"#8fa5b8",2);break;
 case "damped":
  s=ln(70,24,250,24,"#24444e",8)
   +'<g class="lx-swing2" style="transform-origin:110px 28px">'+ln(110,28,110,92,"#cfe6da",2.4)+pt(110,98,11,c)+'</g>'
   +'<path d="M160 44 q10 30 20 0 q8 -22 16 0 q6 16 12 0 q5 -11 10 0" fill="none" stroke="'+c+'" stroke-width="3" stroke-dasharray="6 5" class="lx-flow"/>';break;
 case "resonance":
  s=ln(60,30,260,30,"#24444e",8)+coil(120,66,80,c,"lx-spring2")
   +'<rect x="140" y="72" width="40" height="30" rx="6" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/>'
   +wave(66,112,188,c,10)+pt(160,44,6,"#ffd166","lx-pulse");break;
 case "flywheel":
  s=stand(160)+'<g class="lx-spin" style="transform-origin:160px 74px"><circle cx="160" cy="74" r="40" fill="none" stroke="'+c+'" stroke-width="7"/>'
   +ln(160,34,160,114,c,4)+ln(120,74,200,74,c,4)+pt(160,34,7,"#ffd166")+'</g>'+pt(160,74,7,"#e8f4ee")
   +ln(216,44,244,44,c,3.4,"5 5","lx-flow");break;
 case "circular":
  s='<ellipse cx="160" cy="76" rx="92" ry="38" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-dasharray="7 7" class="lx-flow"/>'
   +pt(160,76,8,"#ffd166")+ln(160,76,238,58,c,3)
   +'<g class="lx-orbit2" style="transform-origin:160px 76px">'+pt(252,76,11,c)+'</g>'
   +ln(252,40,252,58,"#ff7a45",3.4);break;
 case "friction":
  s=ln(44,106,276,106,"#24444e",8)
   +'<g class="lx-slide"><rect x="118" y="74" width="66" height="32" rx="6" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/>'
   +ln(184,84,232,84,c,3.4)+'<polygon points="232,78 246,84 232,90" fill="'+c+'"/>'
   +ln(118,98,84,98,"#ff5964",3.4)+'<polygon points="84,92 70,98 84,104" fill="#ff5964"/></g>'
   +dial(70,52,24,c);break;
 case "bend":
  s='<rect x="52" y="40" width="26" height="78" rx="4" fill="#24444e" stroke="#3d6b74" stroke-width="2"/>'
   +'<g class="lx-bend" style="transform-origin:78px 58px"><path d="M78 58 L252 58" stroke="'+c+'" stroke-width="8" stroke-linecap="round"/>'
   +'<rect x="228" y="62" width="34" height="30" rx="5" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/></g>'
   +ln(245,96,245,112,"#ff7a45",3.4)+'<polygon points="239,110 245,120 251,110" fill="#ff7a45"/>';break;
 case "torsion":
  s=stand(96)+ln(96,36,236,36,"#8fa5b8",4)
   +'<g class="lx-twist" style="transform-origin:196px 36px">'+ln(196,36,196,84,c,4)
   +'<rect x="160" y="84" width="72" height="16" rx="5" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/>'
   +pt(166,92,7,"#ffd166")+pt(226,92,7,"#ffd166")+'</g>'
   +'<path d="M168 58 A 34 34 0 0 1 224 58" fill="none" stroke="'+c+'" stroke-width="2.4" stroke-dasharray="5 6" class="lx-flow"/>';break;
 case "string":
  s='<rect x="48" y="96" width="224" height="14" rx="5" fill="#24444e" stroke="#3d6b74" stroke-width="2"/>'
   +ln(64,96,64,60,"#8fa5b8",4)+ln(256,96,256,60,"#8fa5b8",4)
   +'<path d="M64 66 Q 112 30 160 66 Q 208 102 256 66" fill="none" stroke="'+c+'" stroke-width="3.4" class="lx-string"/>'
   +pt(160,66,5,"#fff","lx-pulse");break;
 case "soundtube":
  s='<rect x="128" y="26" width="34" height="92" rx="8" fill="rgba(143,211,255,.14)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +'<rect x="131" y="78" width="28" height="37" fill="#2e7fb8" opacity=".6" class="lx-mano"/>'
   +'<g class="lx-vibe"><path d="M84 44 l-14 32 l14 32" fill="none" stroke="'+c+'" stroke-width="4" stroke-linecap="round"/>'+ln(84,76,112,76,c,3)+'</g>'
   +wave(176,62,96,c,18)+wave(176,92,96,c,12);break;
 case "microwave":
  s=source(66,c)+wave(100,58,120,c,16)+wave(100,92,120,c,16)+screen(252,c)
   +'<rect x="228" y="52" width="8" height="48" rx="3" fill="#8fa5b8"/>'+pt(257,76,7,c,"lx-pulse");break;
 case "emwave":
  s=wave(52,56,216,c,24)+wave(52,96,216,"#b78cff",24)
   +ln(52,76,268,76,"#8fa5b8",2,"4 6")+pt(160,76,6,"#ffd166","lx-pulse");break;
 case "caliper":
  s='<rect x="44" y="98" width="232" height="16" rx="4" fill="#d8c49a" stroke="#8a6f3e" stroke-width="1.8"/>';
  for(var rx=56;rx<268;rx+=14)s+=ln(rx,98,rx,(rx-56)%70===0?112:106,"#5f4a24",1.7);
  s+='<rect x="62" y="54" width="150" height="17" rx="4" fill="#8d97a3" stroke="#39414a" stroke-width="2"/>'
   +'<path d="M62 71 v32 h14 v-15 h44 v15" fill="#8d97a3" stroke="#39414a" stroke-width="2"/>'
   +'<g class="lx-caliper"><rect x="158" y="46" width="58" height="33" rx="6" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/>'
   +'<path d="M166 79 v24 h13 v-14" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/>'
   +'<rect x="168" y="55" width="38" height="14" rx="3" fill="#0d2b22"/>'
   +'<text x="187" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5ef2c0" font-family="ui-monospace,monospace">mm</text></g>'
   +'<rect x="118" y="84" width="48" height="14" rx="3" fill="#b06a35" stroke="#7e4a22" stroke-width="1.8"/>';break;
 case "expand":
  s=ln(56,86,196,86,"#8d97a3",12)+'<g class="lx-grow"><rect x="196" y="79" width="52" height="14" rx="4" fill="'+c+'"/></g>'
   +'<rect x="46" y="56" width="20" height="62" rx="4" fill="#24444e" stroke="#3d6b74" stroke-width="2"/>'
   +flame(140,116)+dial(262,58,26,c);break;
 case "density":
  s='<path d="M126 26 h68 v86 a8 8 0 0 1 -8 8 h-52 a8 8 0 0 1 -8 -8 Z" fill="rgba(143,211,255,.14)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +'<rect x="129" y="62" width="62" height="55" fill="#2e7fb8" opacity=".55"/>';
  for(var gy=40;gy<112;gy+=14)s+=ln(182,gy,192,gy,"#8fd3ff",2);
  s+='<g class="lx-bob"><rect x="146" y="76" width="28" height="28" rx="4" fill="#b06a35" stroke="#7e4a22" stroke-width="2"/></g>'
   +ln(160,30,160,76,"#cfe6da",2,"4 5")+dial(248,66,28,c);break;
 case "capillary":
  s='<path d="M84 78 h152 v34 h-152 Z" fill="rgba(143,211,255,.14)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +'<rect x="87" y="92" width="146" height="17" fill="#2e7fb8" opacity=".6"/>';
  [[120,52],[160,38],[200,60]].forEach(function(t){
   s+='<rect x="'+(t[0]-5)+'" y="'+t[1]+'" width="10" height="'+(96-t[1])+'" rx="4" fill="rgba(255,255,255,.12)" stroke="#8fd3ff" stroke-width="2"/>'
    +'<rect x="'+(t[0]-3)+'" y="'+(t[1]+12)+'" width="6" height="'+(84-t[1])+'" fill="'+c+'" opacity=".8" class="lx-rise"/>';});
  break;
 case "viscosity":
  s='<rect x="138" y="20" width="44" height="98" rx="10" fill="rgba(255,180,84,.16)" stroke="#ffb454" stroke-width="2.6"/>'
   +'<rect x="141" y="34" width="38" height="81" fill="#c97b2d" opacity=".5"/>'
   +ln(138,48,182,48,"#fff",2,"5 5")+ln(138,96,182,96,"#fff",2,"5 5")
   +'<g class="lx-sink">'+pt(160,40,10,c)+'</g>'+dial(242,68,28,c);break;
 case "manometer":
  s='<path d="M96 34 v66 a30 30 0 0 0 60 0 V34" fill="none" stroke="#8fa5b8" stroke-width="8"/>'
   +'<path d="M96 66 v34 a30 30 0 0 0 60 0 V50" fill="none" stroke="'+c+'" stroke-width="5" class="lx-mano"/>'
   +'<path d="M190 40 h62 v72 h-62 Z" fill="rgba(109,179,242,.16)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +'<rect x="193" y="64" width="56" height="45" fill="#2e7fb8" opacity=".55"/>'
   +ln(156,44,214,64,"#8fa5b8",3)+pt(214,72,6,c,"lx-bob");break;
 case "buoy":
  s='<path d="M88 44 h144 v68 h-144 Z" fill="rgba(109,179,242,.14)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +'<rect x="91" y="68" width="138" height="41" fill="#2e7fb8" opacity=".55"/>'
   +'<g class="lx-bob"><rect x="136" y="66" width="48" height="34" rx="5" fill="#b06a35" stroke="#7e4a22" stroke-width="2"/></g>'
   +ln(160,66,160,34,"#cfe6da",2.4)+dial(160,30,0,c).replace('r="0"','r="16"')
   +ln(112,96,112,76,c,3.4)+'<polygon points="106,78 112,66 118,78" fill="'+c+'"/>';break;
 case "gas":
  s='<rect x="84" y="52" width="120" height="48" rx="10" fill="rgba(143,211,255,.14)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +'<g class="lx-piston"><rect x="188" y="48" width="14" height="56" rx="4" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/>'
   +ln(202,76,244,76,"#8fa5b8",5)+'</g>';
  [[112,68],[140,86],[166,64],[124,92],[158,80]].forEach(function(p,i){
   s+=pt(p[0],p[1],4,c,"lx-jitter");});
  s+=dial(262,44,24,c);break;
 case "flaskheat": case "melt": case "joule":
  s=sh(150,58)+flask(150,c)+flame(150,132)
   +'<path d="M136 26 q6 -10 0 -18 M158 26 q6 -10 0 -18" fill="none" stroke="#cfdde6" stroke-width="3" stroke-linecap="round" opacity=".7" class="lx-steam"/>'
   +'<rect x="226" y="26" width="24" height="92" rx="10" fill="#eef1f3" stroke="#39414a" stroke-width="2"/>'
   +'<rect x="235" y="52" width="6" height="58" rx="3" fill="#d64545" class="lx-thermo" style="transform-origin:238px 110px"/>'
   +pt(238,112,10,"#d64545");
  if(kind==="joule")s+=coil(122,66,56,"#ff7a45","lx-pulse")+ln(178,66,226,44,"#8fa5b8",3);
  if(kind==="melt")s+='<rect x="132" y="80" width="36" height="18" rx="4" fill="#dff4ff" opacity=".85" class="lx-bob"/>';
  break;
 case "conduction":
  s='<rect x="62" y="62" width="180" height="20" rx="6" fill="#8d97a3" stroke="#39414a" stroke-width="2"/>'
   +'<rect x="62" y="62" width="60" height="20" fill="#ff7a45" opacity=".75" class="lx-heatflow"/>'
   +flame(84,116)+'<rect x="242" y="44" width="30" height="56" rx="8" fill="rgba(109,179,242,.2)" stroke="#8fd3ff" stroke-width="2.4"/>'
   +pt(257,86,5,"#dff4ff","lx-bubble")+pt(250,96,4,"#dff4ff","lx-bubble")
   +dial(150,40,22,c);break;
 case "radiation":
  s=pt(110,74,30,"#ffb454","lx-pulse")+pt(110,74,18,"#ffe9a8")
   +wave(152,52,104,c,14)+wave(152,76,104,"#ff7a45",14)+wave(152,100,104,"#b78cff",14);break;
 case "turbine":
  s=flask(84,"#ff7a45","#2e7fb8")+flame(84,132)
   +'<path d="M108 44 Q 160 26 196 52" fill="none" stroke="#cfdde6" stroke-width="4" stroke-dasharray="7 7" class="lx-flow"/>'
   +'<g class="lx-spin" style="transform-origin:232px 78px"><circle cx="232" cy="78" r="34" fill="none" stroke="'+c+'" stroke-width="6"/>'
   +ln(232,44,232,112,c,4)+ln(198,78,266,78,c,4)+ln(208,54,256,102,c,4)+ln(256,54,208,102,c,4)+'</g>'
   +pt(232,78,7,"#e8f4ee");break;
 case "fridge":
  s='<rect x="104" y="28" width="112" height="90" rx="12" fill="#17313b" stroke="'+c+'" stroke-width="2.6"/>'
   +ln(104,58,216,58,c,2.4)+'<path d="M160 66 v40 M142 76 l36 20 M178 76 l-36 20" stroke="#dff4ff" stroke-width="3.4" stroke-linecap="round" class="lx-spinSlow" style="transform-origin:160px 86px"/>'
   +wave(64,50,34,"#ff7a45",10)+wave(226,50,34,"#4db8e8",10);break;
 case "circuit": case "network": case "bridge":
  var loop="M76 104 L76 44 L244 44 L244 104 Z";
  s='<path d="'+loop+'" fill="none" stroke="#3d5a73" stroke-width="3.4" stroke-linejoin="round"/>'
   +'<rect x="58" y="64" width="36" height="40" rx="6" fill="#17313b" stroke="'+c+'" stroke-width="2.2"/>'
   +ln(70,74,70,94,"#e8f4ee",3)+ln(84,79,84,89,"#e8f4ee",5)
   +'<polyline points="128,44 140,30 154,58 168,30 182,58 194,44" fill="none" stroke="#ff7a45" stroke-width="4" stroke-linejoin="round"/>'
   +dial(244,74,18,c)+'<circle r="3.4" fill="'+c+'"><animateMotion dur="3.6s" repeatCount="indefinite" path="'+loop+'"/></circle>'
   +'<circle r="3.4" fill="'+c+'"><animateMotion dur="3.6s" begin="-1.8s" repeatCount="indefinite" path="'+loop+'"/></circle>';
  if(kind!=="circuit")s+=ln(76,104,244,44,c,2.4,"6 6","lx-flow")+pt(160,74,6,"#ffd166","lx-pulse");
  break;
 case "capacitor":
  s=ln(60,76,128,76,"#3d5a73",3.4)+ln(192,76,260,76,"#3d5a73",3.4)
   +ln(140,36,140,116,c,6)+ln(180,36,180,116,c,6)
   +'<g class="lx-charge">'+pt(122,52,5,"#ffd166")+pt(122,76,5,"#ffd166")+pt(122,100,5,"#ffd166")+'</g>'
   +pt(198,52,5,"#6db3f2")+pt(198,76,5,"#6db3f2")+pt(198,100,5,"#6db3f2")
   +graph(c,'<path d="M96 34 Q 140 34 168 66 T 238 108" fill="none" stroke="'+c+'" stroke-width="3" stroke-dasharray="200" class="lx-draw"/>').replace(/cx="1(22|52)"/g,'cx="0"').replace(/cx="(184|214)"/g,'cx="0"');
  break;
 case "lamp":
  s=pt(160,66,30,"#ffd166","lx-pulse")+pt(160,66,17,"#fff3c4")
   +'<path d="M146 92 h28 l-4 18 h-20 Z" fill="#8d97a3"/>'
   +ln(160,110,160,118,"#8fa5b8",5)+dial(76,74,26,c)+dial(244,74,26,c);break;
 case "motor": case "robot":
  s='<circle cx="140" cy="74" r="38" fill="#17313b" stroke="'+c+'" stroke-width="2.6"/>'
   +'<g class="lx-spin" style="transform-origin:140px 74px">'+ln(140,74,140,42,c,5)+ln(140,74,168,90,c,5)+ln(140,74,112,90,c,5)+pt(140,42,7,"#ffd166")+'</g>'
   +pt(140,74,8,"#e8f4ee")+magnet(196,58,c);
  if(kind==="robot")s+=wave(238,36,56,c,10)+pt(140,118,8,"#10181f")+pt(196,118,8,"#10181f");
  break;
 case "transformer":
  s=ln(160,26,160,118,"#8fa5b8",8)+coil(84,74,58,c)+coil(178,74,58,"#ff7a45")
   +wave(52,40,64,c,12)+wave(204,40,64,"#ff7a45",18)
   +'<rect x="146" y="26" width="28" height="92" fill="none" stroke="#3d5a73" stroke-width="3"/>';break;
 case "solenoid": case "induction":
  s=coil(96,76,128,c)+ln(70,76,96,76,"#3d5a73",3.4)+ln(224,76,250,76,"#3d5a73",3.4);
  [30,48].forEach(function(r,i){
   s+='<path d="M224 76 C '+(224+r*1.4)+' '+(76-r)+', '+(96-r*1.4)+' '+(76-r)+', 96 76" fill="none" stroke="'+c+'" stroke-width="2.2" opacity="'+(0.85-i*0.25)+'" stroke-dasharray="5 6" class="lx-flow"/>';});
  if(kind==="induction")s+='<g class="lx-slide">'+magnet(128,92,c)+'</g>';
  else s+=dial(160,38,20,c);
  break;
 case "compass": case "wirefield":
  s='<circle cx="160" cy="74" r="44" fill="#101a21" stroke="#8fa5b8" stroke-width="2.6"/>'
   +'<g class="lx-needle" style="transform-origin:160px 74px"><polygon points="160,40 168,74 160,108 152,74" fill="#ff5964"/></g>'
   +pt(160,74,5,"#e8f4ee")
   +'<text x="160" y="26" text-anchor="middle" font-size="14" font-weight="800" fill="'+c+'">N</text>';
  if(kind==="wirefield")s+=ln(70,20,70,118,c,5)+pt(70,44,5,"#ffd166","lx-charge")+pt(70,76,5,"#ffd166","lx-charge");
  break;
 case "field":
  s=pt(96,74,12,"#ff5964")+pt(224,74,12,"#6db3f2");
  [-34,-17,0,17,34].forEach(function(dy){
   s+='<path d="M108 74 C 140 '+(74+dy*1.6)+', 180 '+(74+dy*1.6)+', 212 74" fill="none" stroke="'+c+'" stroke-width="2.2" stroke-dasharray="5 6" class="lx-flow"/>';});
  s+='<text x="96" y="79" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">+</text>'
   +'<text x="224" y="79" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">−</text>';break;
 case "galvano": case "multimeter":
  s='<rect x="104" y="30" width="112" height="88" rx="14" fill="#17313b" stroke="'+c+'" stroke-width="2.6"/>'
   +dial(160,72,34,c)+ln(126,118,104,132,"#ff5964",3.4)+ln(194,118,216,132,"#10181f",3.4);break;
 case "electrochem":
  s='<path d="M104 44 h112 v68 h-112 Z" fill="rgba(109,179,242,.16)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +'<rect x="107" y="66" width="106" height="43" fill="#2e7fb8" opacity=".5"/>'
   +'<rect x="126" y="34" width="12" height="62" rx="3" fill="#b06a35"/>'
   +'<rect x="182" y="34" width="12" height="62" rx="3" fill="#8d97a3"/>'
   +pt(150,100,4,"#dff4ff","lx-bubble")+pt(168,104,3.4,"#dff4ff","lx-bubble")
   +ln(132,34,188,34,c,3,"6 6","lx-flow");break;
 case "diode": case "transistor": case "opamp": case "sensor":
  s=chip(108,44,c,kind==="diode"?"D":kind==="transistor"?"Q":kind==="opamp"?"OP":"LDR")
   +wave(36,74,60,"#8fa5b8",14)+wave(224,74,60,c,22);
  if(kind==="sensor")s+=beam(70,30,140,52,"#ffd166",2.6)+pt(66,28,9,"#ffd166","lx-pulse");
  break;
 case "logic": case "counter":
  s=chip(108,44,c,kind==="logic"?"AND":"CLK")
   +'<text x="62" y="66" text-anchor="middle" font-size="15" font-weight="800" fill="'+c+'" font-family="ui-monospace,monospace">1 0</text>'
   +'<text x="62" y="90" text-anchor="middle" font-size="15" font-weight="800" fill="#cfe6da" font-family="ui-monospace,monospace">0 1</text>'
   +'<polyline points="224,92 236,92 236,58 250,58 250,92 264,92 264,58 278,58 278,92 292,92" fill="none" stroke="'+c+'" stroke-width="3" stroke-dasharray="8 6" class="lx-flow"/>';break;
 case "filter": case "acwave": case "buck":
  s=wave(44,58,96,"#8fa5b8",20)+chip(140,44,c,kind==="filter"?"RC":kind==="buck"?"BUCK":"RLC")
   +wave(252,58,52,c,kind==="filter"?8:20);break;
 case "lens":
  s=source(56,c)+beam(78,54,160,44,"#ffd166",3)+beam(78,76,160,76,"#ffd166",3)+beam(78,98,160,108,"#ffd166",3)
   +lensShape(160,c)+beam(160,44,244,76,c,3)+beam(160,76,244,76,c,3)+beam(160,108,244,76,c,3)
   +screen(262,c)+pt(267,76,8,c,"lx-pulse");break;
 case "mirror":
  s=source(56,c)+beam(78,52,210,76,"#ffd166",3)+beam(78,100,210,76,"#ffd166",3)
   +'<path d="M222 34 Q 196 76 222 118" fill="none" stroke="#cfe6ff" stroke-width="6" stroke-linecap="round"/>'
   +beam(210,76,120,44,c,3)+beam(210,76,120,108,c,3)+pt(210,76,6,"#fff","lx-pulse");break;
 case "prism":
  s=source(52,c)+beam(74,76,140,76,"#fff",3.4)
   +'<polygon points="160,34 196,112 124,112" fill="rgba(143,211,255,.28)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +beam(178,84,268,52,"#ff5964",2.6)+beam(180,88,272,72,"#ffd166",2.6)+beam(182,92,268,94,"#57e389",2.6)+beam(184,96,262,114,"#6db3f2",2.6);break;
 case "fiber":
  s='<path d="M44 96 Q 120 30 180 76 T 286 52" fill="none" stroke="#3d5a73" stroke-width="13" stroke-linecap="round"/>'
   +'<path d="M44 96 Q 120 30 180 76 T 286 52" fill="none" stroke="'+c+'" stroke-width="4" stroke-dasharray="9 8" class="lx-flow"/>'
   +pt(44,96,9,"#ffd166","lx-pulse")+pt(286,52,7,"#fff","lx-pulse");break;
 case "laser":
  s='<rect x="44" y="58" width="70" height="36" rx="9" fill="#17313b" stroke="'+c+'" stroke-width="2.4"/>'
   +beam(114,76,262,76,"#ff5964",3.4)+screen(268,c)+pt(273,76,9,"#ff5964","lx-pulse")
   +'<text x="79" y="82" text-anchor="middle" font-size="12" font-weight="800" fill="#e8f4ee">LASER</text>';break;
 case "fringe":
  s=source(52,c)+beam(74,76,128,76,"#ffd166",3)
   +'<rect x="128" y="34" width="10" height="84" rx="3" fill="#24444e" stroke="#3d6b74" stroke-width="2"/>'
   +'<rect x="131" y="58" width="4" height="12" fill="#ffd166"/><rect x="131" y="82" width="4" height="12" fill="#ffd166"/>'
   +beam(138,64,252,44,c,2)+beam(138,88,252,108,c,2)+screen(258,c);
  [44,58,72,86,100].forEach(function(y,i){
   s+='<rect x="263" y="'+y+'" width="5" height="10" rx="2" fill="'+c+'" opacity="'+(i===2?1:0.55)+'" class="lx-pulse"/>';});
  break;
 case "interfero":
  s=source(50,c)+beam(72,76,140,76,"#ffd166",3)
   +ln(140,44,140,108,"#8fd3ff",5)+beam(140,76,140,32,c,2.6)+beam(140,76,232,76,c,2.6)
   +'<rect x="122" y="24" width="36" height="8" rx="3" fill="#cfe6ff"/>'
   +'<rect x="232" y="58" width="8" height="36" rx="3" fill="#cfe6ff" class="lx-slide2"/>'
   +beam(140,76,256,110,c,2.2)+screen(262,c);break;
 case "rings":
  s='<ellipse cx="160" cy="102" rx="86" ry="16" fill="rgba(143,211,255,.2)" stroke="#8fd3ff" stroke-width="2.4"/>';
  [58,42,27,14].forEach(function(r,i){
   s+='<ellipse cx="160" cy="100" rx="'+r+'" ry="'+(r*0.24)+'" fill="none" stroke="'+c+'" stroke-width="3" opacity="'+(0.95-i*0.18)+'" class="lx-pulse"/>';});
  s+=beam(84,36,146,94,"#ffd166",2.6)+pt(160,100,5,"#fff");break;
 case "polar":
  s=source(52,c)+wave(84,76,64,"#ffd166",20)
   +'<circle cx="178" cy="76" r="34" fill="rgba(143,211,255,.16)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +'<g class="lx-spinSlow" style="transform-origin:178px 76px">'+ln(178,46,178,106,c,3)+ln(148,76,208,76,c,3)+'</g>'
   +wave(224,76,56,c,8)+screen(288,c);break;
 case "spectro":
  s=source(52,c)+beam(74,76,138,76,"#fff",3)
   +'<polygon points="156,40 186,108 126,108" fill="rgba(143,211,255,.28)" stroke="#8fd3ff" stroke-width="2.4"/>'
   +beam(172,82,258,48,"#ff5964",2.6)+beam(174,86,262,68,"#ffd166",2.6)+beam(176,90,258,90,"#57e389",2.6)+beam(178,94,250,110,"#6db3f2",2.6)
   +screen(266,c);break;
 case "cuvette":
  s=source(52,c)+beam(74,76,128,76,"#ffd166",3)
   +'<rect x="128" y="42" width="52" height="68" rx="6" fill="rgba(87,227,137,.3)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +beam(180,76,244,76,c,2)+dial(262,76,24,c);break;
 case "inverse":
  s=pt(96,76,20,"#ffd166","lx-pulse")+pt(96,76,11,"#fff3c4");
  [34,52,70].forEach(function(r,i){
   s+='<circle cx="96" cy="76" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="2.2" opacity="'+(0.8-i*0.22)+'" stroke-dasharray="5 7" class="lx-flow"/>';});
  s+=screen(252,c)+pt(257,76,6,c,"lx-pulse");break;
 case "candle":
  s='<rect x="146" y="66" width="28" height="50" rx="5" fill="#f2e8d5" stroke="#c9b896" stroke-width="2"/>'
   +flame(160,66)+pt(160,52,26,"#ffb454","lx-pulse").replace('fill="#ffb454"','fill="#ffb454" opacity=".22"')
   +dial(244,76,28,c)+ln(196,76,216,76,c,2.4,"5 5","lx-flow");break;
 case "photo":
  s='<rect x="196" y="34" width="16" height="84" rx="5" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/>'
   +beam(44,52,196,68,"#b78cff",3)+beam(44,76,196,76,"#6db3f2",3)+beam(44,100,196,84,"#57e389",3)
   +'<g class="lx-eject">'+pt(224,56,5,c)+pt(232,76,5,c)+pt(224,96,5,c)+'</g>'
   +'<text x="258" y="50" font-size="14" font-weight="800" fill="'+c+'">e-</text>';break;
 case "gastube":
  s='<rect x="84" y="48" width="152" height="56" rx="28" fill="rgba(183,140,255,.16)" stroke="#b78cff" stroke-width="2.6"/>'
   +ln(104,76,216,76,c,2.4,"6 7","lx-flow")
   +pt(130,66,6,"#ffd166","lx-pulse")+pt(160,86,6,"#ff7a45","lx-pulse")+pt(192,66,6,"#6db3f2","lx-pulse")
   +dial(262,76,24,c);break;
 case "atom":
  s=pt(160,76,13,"#ffd166");
  [0,60,120].forEach(function(a){
   s+='<ellipse cx="160" cy="76" rx="66" ry="26" fill="none" stroke="'+c+'" stroke-width="2.2" stroke-dasharray="5 6" class="lx-flow" transform="rotate('+a+' 160 76)"/>';});
  s+='<g class="lx-orbit2" style="transform-origin:160px 76px">'+pt(226,76,6,"#fff")+'</g>';break;
 case "orbit":
  s='<circle cx="160" cy="76" r="42" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-dasharray="7 7" class="lx-flow"/>'
   +'<g class="lx-orbit2" style="transform-origin:160px 76px">'+pt(202,76,8,"#fff")+'</g>'
   +pt(160,76,7,"#ffd166")+magnet(108,20,c).replace('width="52"','width="30"');break;
 case "scatter":
  s=pt(76,76,10,"#ffd166")+ln(86,76,150,76,c,3)
   +'<rect x="150" y="36" width="8" height="80" rx="3" fill="#e9c46a"/>'
   +ln(158,76,238,40,c,2.6)+ln(158,76,246,76,c,2.6)+ln(158,76,238,112,c,2.6)+ln(158,76,104,44,"#ff5964",2.6)
   +pt(242,38,4,"#fff","lx-pulse")+pt(250,76,4,"#fff","lx-pulse")+pt(242,114,4,"#fff","lx-pulse");break;
 case "geiger":
  s='<rect x="96" y="52" width="92" height="58" rx="10" fill="#17313b" stroke="'+c+'" stroke-width="2.4"/>'
   +'<rect x="108" y="63" width="52" height="26" rx="4" fill="#0d2b22"/>'
   +'<text x="134" y="81" text-anchor="middle" font-size="14" font-weight="800" fill="#5ef2c0" font-family="ui-monospace,monospace">cpm</text>'
   +pt(172,76,6,"#ff5964","lx-pulse")
   +'<polyline points="206,102 218,102 224,66 230,102 242,102 248,54 254,102 268,102" fill="none" stroke="'+c+'" stroke-width="3" stroke-linejoin="round"/>';break;
 case "decay":
  s=graph(c,'<path d="M96 34 Q 150 34 186 72 T 240 108" fill="none" stroke="'+c+'" stroke-width="3.4" stroke-dasharray="220" class="lx-draw"/>')
   +pt(96,34,7,"#ff5964","lx-pulse");break;
 case "nucleus":
  s='<circle cx="150" cy="76" r="46" fill="rgba(168,224,99,.10)" stroke="'+c+'" stroke-opacity=".45" stroke-width="2" stroke-dasharray="5 6" class="lx-spinSlow" style="transform-origin:150px 76px"/>';
  [[150,56,"#ff5964"],[128,72,"#8fa5b8"],[172,72,"#ff5964"],[138,94,"#ff5964"],[164,94,"#8fa5b8"],[150,76,"#ffd166"]].forEach(function(p){
   s+=pt(p[0],p[1],12,p[2])+pt(p[0]-4,p[1]-4,3.6,"#fff");});
  s+=ln(192,56,252,38,"#ffe9a8",3,"6 6","lx-flow")+ln(196,88,256,100,c,3,"6 6","lx-flow");break;
 case "crystal":
  s=beam(52,44,140,72,"#ffd166",2.6)+beam(52,108,140,80,"#ffd166",2.6);
  for(var cx2=140;cx2<=212;cx2+=24)for(var cy2=44;cy2<=108;cy2+=21)
   s+=pt(cx2,cy2,6,c,"lx-pulse");
  s+=ln(218,76,268,48,c,2.6)+ln(218,76,272,76,c,2.6)+ln(218,76,268,104,c,2.6);break;
 case "stm":
  s='<polygon points="160,26 176,66 144,66" fill="#8d97a3" stroke="#39414a" stroke-width="2"/>'
   +ln(160,66,160,88,c,3);
  for(var sx=84;sx<=236;sx+=24)s+=pt(sx,104,9,c,"lx-pulse");
  s+=ln(70,118,250,118,"#8fa5b8",3);break;
 case "nano":
  [[110,58],[160,44],[210,58],[110,96],[160,110],[210,96],[160,76]].forEach(function(p,i){
   s+=pt(p[0],p[1],13,i===6?"#ffd166":c,"lx-pulse");});
  s+=ln(110,58,160,76,c,2.4)+ln(210,58,160,76,c,2.4)+ln(110,96,160,76,c,2.4)+ln(210,96,160,76,c,2.4);break;
 case "levitate":
  s=magnet(108,96,c)+'<g class="lx-levi"><rect x="126" y="52" width="68" height="18" rx="6" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/>'
   +'<path d="M138 52 q6 -12 12 0 M158 52 q6 -12 12 0 M178 52 q6 -12 12 0" fill="none" stroke="#dff4ff" stroke-width="3" stroke-linecap="round" class="lx-steam"/></g>';break;
 case "entangle":
  s=pt(96,76,14,c,"lx-pulse")+pt(224,76,14,"#b78cff","lx-pulse")
   +wave(118,76,84,"#e8f4ee",16)
   +'<text x="96" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="'+c+'">A</text>'
   +'<text x="224" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#b78cff">B</text>';break;
 case "accel":
  s='<circle cx="160" cy="76" r="44" fill="none" stroke="#3d5a73" stroke-width="10"/>'
   +'<circle cx="160" cy="76" r="44" fill="none" stroke="'+c+'" stroke-width="3" stroke-dasharray="8 8" class="lx-flow"/>'
   +'<g class="lx-orbit2" style="transform-origin:160px 76px">'+pt(204,76,8,"#ffd166")+'</g>'
   +ln(204,76,268,76,c,3,"6 6","lx-flow");break;
 case "project":
  s='<g class="lx-spinSlow" style="transform-origin:132px 76px"><circle cx="132" cy="76" r="34" fill="none" stroke="'+c+'" stroke-width="9" stroke-dasharray="12 9"/></g>'
   +pt(132,76,9,"#e8f4ee")+pt(222,62,20,"#ffd166","lx-pulse")+pt(222,62,11,"#fff3c4")
   +ln(222,84,222,104,"#8fa5b8",5)+wave(196,112,52,c,8);break;
 default: /* fit line */
  s=graph(c,'<path d="M100 104 L236 36" fill="none" stroke="'+c+'" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="160" class="lx-draw"/>');
 }
 return s;
}
function thumb(exp,uid){
 var sid=specId(exp),c=SPEC_C[sid]||"#ffb454";
 return '<svg viewBox="0 0 320 150" direction="ltr" role="img" aria-label="'
  +L("صورة حية من جهاز التجربة نفسها","Live thumbnail from this experiment apparatus")
  +'" preserveAspectRatio="xMidYMid slice">'+bg(uid,c)+sh(160,110)+art(kindOf(exp),c)+'</svg>';
}

/* ---------- styles: animated like home, only while on screen ---------- */
var css=""
+".expcard .ax-strip.lx-thumb{border-radius:14px}"
+"html[data-device=mobile] .expcard .ax-strip.lx-thumb svg{height:96px}"
+"html[data-device=desktop] .expcard .ax-strip.lx-thumb svg{height:auto;aspect-ratio:320/150}"
+".expcard .ax-strip.lx-thumb *{animation-play-state:paused!important}"
+".expcard .ax-strip.lx-thumb.lx-live *{animation-play-state:running!important}"
+"@keyframes lxSwing{0%,100%{transform:rotate(-17deg)}50%{transform:rotate(17deg)}}"
+".lx-swing{animation:lxSwing 2.6s ease-in-out infinite!important}"
+".lx-swing2{animation:lxSwing 2.6s ease-in-out infinite!important}"
+"@keyframes lxFall{0%{transform:translateY(0);opacity:1}78%{transform:translateY(72px);opacity:1}88%,100%{transform:translateY(72px);opacity:0}}"
+".lx-fall{animation:lxFall 2.2s ease-in infinite!important}"
+"@keyframes lxProj{0%{transform:translate(0,0);opacity:1}80%{transform:translate(172px,20px);opacity:1}92%,100%{transform:translate(172px,20px);opacity:0}}"
+".lx-proj{animation:lxProj 2.6s ease-in-out infinite!important}"
+"@keyframes lxCollL{0%,100%{transform:translateX(0)}42%,58%{transform:translateX(42px)}}"
+".lx-collL{animation:lxCollL 2.8s ease-in-out infinite!important}"
+"@keyframes lxCollR{0%,100%{transform:translateX(0)}42%,58%{transform:translateX(-42px)}}"
+".lx-collR{animation:lxCollR 2.8s ease-in-out infinite!important}"
+"@keyframes lxSpring{0%,100%{transform:scaleY(.9)}50%{transform:scaleY(1.07)}}"
+".lx-spring{animation:lxSpring 2.8s ease-in-out infinite!important}"
+".lx-spring2{animation:lxSpring 1.6s ease-in-out infinite!important;transform-origin:160px 66px}"
+"@keyframes lxSpin{to{transform:rotate(360deg)}}"
+".lx-spin{animation:lxSpin 5s linear infinite!important}"
+".lx-spinSlow{animation:lxSpin 14s linear infinite!important}"
+".lx-orbit2{animation:lxSpin 4.5s linear infinite!important}"
+"@keyframes lxPulse{0%,100%{opacity:.4}50%{opacity:1}}"
+".lx-pulse{animation:lxPulse 1.8s ease-in-out infinite!important}"
+"@keyframes lxFlow{to{stroke-dashoffset:-44}}"
+".lx-flow{animation:lxFlow 1.6s linear infinite!important}"
+"@keyframes lxNeedle{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(20deg)}}"
+".lx-needle{animation:lxNeedle 3.4s ease-in-out infinite!important}"
+"@keyframes lxFlame{0%,100%{transform:scale(1)}50%{transform:scale(1.14,.88)}}"
+".lx-flame{animation:lxFlame .9s ease-in-out infinite!important}"
+"@keyframes lxSteam{0%,100%{opacity:.35}50%{opacity:.9}}"
+".lx-steam{animation:lxSteam 2.6s ease-in-out infinite!important}"
+"@keyframes lxThermo{0%,100%{transform:scaleY(.7)}50%{transform:scaleY(1)}}"
+".lx-thermo{animation:lxThermo 4s ease-in-out infinite!important}"
+"@keyframes lxBubble{0%{transform:translateY(0);opacity:.85}100%{transform:translateY(-34px);opacity:0}}"
+".lx-bubble{animation:lxBubble 3s ease-in infinite!important}"
+"@keyframes lxMano{0%,100%{transform:translateY(3px)}50%{transform:translateY(-3px)}}"
+".lx-mano{animation:lxMano 3.6s ease-in-out infinite!important}"
+"@keyframes lxBob{0%,100%{transform:translateY(-4px)}50%{transform:translateY(5px)}}"
+".lx-bob{animation:lxBob 3s ease-in-out infinite!important}"
+"@keyframes lxSlide{0%,100%{transform:translateX(-26px)}50%{transform:translateX(26px)}}"
+".lx-slide{animation:lxSlide 4.4s ease-in-out infinite!important}"
+"@keyframes lxSlide2{0%,100%{transform:translateX(-6px)}50%{transform:translateX(8px)}}"
+".lx-slide2{animation:lxSlide2 3.6s ease-in-out infinite!important}"
+"@keyframes lxCaliper{0%,100%{transform:translateX(-16px)}50%{transform:translateX(20px)}}"
+".lx-caliper{animation:lxCaliper 4.4s ease-in-out infinite!important}"
+"@keyframes lxGrow{0%,100%{transform:scaleX(.35)}50%{transform:scaleX(1)}}"
+".lx-grow{transform-origin:196px 86px;animation:lxGrow 3.6s ease-in-out infinite!important}"
+"@keyframes lxBend{0%,100%{transform:rotate(0deg)}50%{transform:rotate(4.5deg)}}"
+".lx-bend{animation:lxBend 3.4s ease-in-out infinite!important}"
+"@keyframes lxTwist{0%,100%{transform:rotate(-13deg)}50%{transform:rotate(13deg)}}"
+".lx-twist{animation:lxTwist 3.2s ease-in-out infinite!important}"
+"@keyframes lxString{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.55)}}"
+".lx-string{transform-origin:160px 66px;animation:lxString 1.5s ease-in-out infinite!important}"
+"@keyframes lxVibe{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}"
+".lx-vibe{animation:lxVibe .5s ease-in-out infinite!important}"
+"@keyframes lxSink{0%{transform:translateY(0)}82%,100%{transform:translateY(52px)}}"
+".lx-sink{animation:lxSink 3.4s ease-in infinite!important}"
+"@keyframes lxRise{0%,100%{transform:scaleY(.75)}50%{transform:scaleY(1)}}"
+".lx-rise{transform-origin:160px 96px;animation:lxRise 3.8s ease-in-out infinite!important}"
+"@keyframes lxPiston{0%,100%{transform:translateX(-34px)}50%{transform:translateX(16px)}}"
+".lx-piston{animation:lxPiston 3.8s ease-in-out infinite!important}"
+"@keyframes lxJitter{0%,100%{transform:translate(0,0)}33%{transform:translate(5px,-4px)}66%{transform:translate(-4px,4px)}}"
+".lx-jitter{animation:lxJitter 1.4s ease-in-out infinite!important}"
+"@keyframes lxHeat{0%,100%{opacity:.45}50%{opacity:.95}}"
+".lx-heatflow{animation:lxHeat 2.8s ease-in-out infinite!important}"
+"@keyframes lxCharge{0%,100%{transform:translateX(0)}50%{transform:translateX(7px)}}"
+".lx-charge{animation:lxCharge 2s ease-in-out infinite!important}"
+"@keyframes lxEject{0%,100%{transform:translateX(0);opacity:.65}50%{transform:translateX(26px);opacity:1}}"
+".lx-eject{animation:lxEject 2.2s ease-in-out infinite!important}"
+"@keyframes lxLevi{0%,100%{transform:translateY(4px)}50%{transform:translateY(-7px)}}"
+".lx-levi{animation:lxLevi 3.2s ease-in-out infinite!important}"
+"@keyframes lxDraw{0%{stroke-dashoffset:220}60%,100%{stroke-dashoffset:0}}"
+".lx-draw{animation:lxDraw 4s ease-in-out infinite!important}"
+"#hubHead>.ac-strip,#profCard>.ac-strip{display:none!important}"
+"@media (prefers-reduced-motion:reduce){.expcard .ax-strip.lx-thumb *,.ax-scene *{animation:none!important}}";
var st=document.createElement("style");st.id="orbLegendaryCss";st.textContent=css;
document.head.appendChild(st);

/* ---------- catalogue thumbnails, live only on screen ---------- */
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){
 es.forEach(function(e){e.target.classList.toggle("lx-live",e.isIntersecting);});
},{rootMargin:"120px"}):null;
function decorateCards(){
 document.querySelectorAll("#expList .expcard").forEach(function(card){
  var n=+card.dataset.n;
  var exp=(typeof CATALOG!=="undefined")?CATALOG.find(function(e){return e.n===n;}):null;
  if(!exp)return;
  var strip=card.querySelector(".ax-strip");
  if(!strip){
   strip=document.createElement("div");strip.className="ax-strip";
   card.insertBefore(strip,card.firstChild);
  }
  if(strip.dataset.lx!==String(n)){
   strip.dataset.lx=String(n);
   strip.classList.add("lx-thumb");
   strip.setAttribute("aria-hidden","true");
   strip.innerHTML=thumb(exp,"t"+n);
   if(io)io.observe(strip);else strip.classList.add("lx-live");
  }
 });
}
if(typeof renderExps==="function"){
 var render0=renderExps;
 renderExps=function(){var r=render0.apply(this,arguments);try{decorateCards();}catch(e){}return r;};
}
try{
 var list=document.getElementById("expList");
 if(list)new MutationObserver(function(){decorateCards();})
  .observe(list,{childList:true,subtree:false});
}catch(e){}
decorateCards();

/* ---------- entry scene: the apparatus itself, large ---------- */
if(typeof openExp==="function"){
 var open0=openExp;
 openExp=function(n){
  var r=open0.apply(this,arguments);
  try{
   var exp=(typeof CATALOG!=="undefined")?CATALOG.find(function(e){return e.n===n;}):null;
   var sceneEl=document.querySelector("#orbArenaCard .ax-scene");
   if(exp&&sceneEl)sceneEl.innerHTML=thumb(exp,"e"+n);
  }catch(e){}
  return r;
 };
}

/* ---------- settings: no miniature above the profile ---------- */
function stripMiniatures(){
 ["hubHead","profCard"].forEach(function(id){
  var card=document.getElementById(id);if(!card)return;
  card.querySelectorAll(":scope > .ac-strip").forEach(function(el){el.remove();});
 });
}
stripMiniatures();
try{
 ["hubHead","profCard"].forEach(function(id){
  var card=document.getElementById(id);if(!card)return;
  new MutationObserver(stripMiniatures).observe(card,{childList:true});
 });
}catch(e){}
window.__orbLegendary={thumb:thumb,kindOf:kindOf,decorateCards:decorateCards};
})();
