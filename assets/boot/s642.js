"use strict";
/* =====================================================================
   ARENA PASS: THE EXTERNAL (CORE) EXPERIMENTS (2026-12-15, Mohamed:
   "طبق Arena على جزء الموقع التالي: التجارب الخارجية", quality very
   high in every experiment, drag-by-hand alone is not art).
   The book courses got the Arena standard first: entry card with
   identity, a live signature representation per book, the six-stage
   road, mechanism captions. The core experiments are the original
   workspace the books copied, but their entry was still a plain goal
   card and their catalogue cards were text only. This layer brings
   the same standard home to all 130 core experiments at the shared
   layer, the same way the book template pass preceded the
   book-by-book rounds:
   1. Entry card on the prep step: specialty identity band with the
      experiment number and its place inside the specialty, a live
      animated miniature of the specialty signature mechanism (beam
      through a lens, cart with force vectors, charge flow, field
      lines, wavefronts, decay counts, manometer, thermometer,
      spring, chip signal, photoelectric ejection, caliper), a facts
      row (difficulty, best grade out of 100 or not attempted,
      theory topics, specialty position), the six-stage road the
      student will walk, and the signature caption naming the
      mechanism he is about to measure.
   2. Catalogue cards: a signature band per specialty at the top of
      every card and the best grade chip when one exists, so the
      laboratory list reads as instruments, not rows of text.
   No bench engine, physics, gate, tolerance, scoring, extraction,
   exam, Orbi or loading code is touched: this layer only wraps
   openExp and renderExps and paints. Arabic and English, RTL safe,
   reduced motion honoured.
   ===================================================================== */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function num(v){try{return typeof AR==="function"?AR(v):String(v);}catch(e){return String(v);}}

/* ---------- specialty identity: hue, signature caption ---------- */
var SPEC={
 measure:{c:"#2dd4a7",c2:"#0e5c46",cap:["القياس الصادق: أداة في إيدك، وقراءة بعينك، وعدم يقين معلن.","Honest measurement: an instrument in your hand, a reading by your eye, uncertainty stated."]},
 mech:{c:"#ffb454",c2:"#7a4a12",cap:["متجهات القوة والطاقة مرسومة على الجهاز نفسه وهي تتغير مع إيدك.","Force and energy vectors drawn on the apparatus itself, changing with your hand."]},
 matter:{c:"#c9a06a",c2:"#5f4420",cap:["المادة تقاوم: إجهاد وانفعال ومرونة تراها في انحناء الجهاز.","Matter resists: stress, strain and elasticity visible in the apparatus bending."]},
 fluids:{c:"#4db8e8",c2:"#144a66",cap:["الضغط ينتقل في السائل كله، والأعمدة والفقاعات تفضح قيمته.","Pressure travels through the whole fluid; columns and bubbles betray its value."]},
 heat:{c:"#ff7a45",c2:"#6e2a10",cap:["الحرارة تتحرك: لهب وبخار وعمود ترمومتر يصعد مع الطاقة.","Heat on the move: flame, steam and a thermometer column rising with the energy."]},
 elec:{c:"#ffd166",c2:"#6e5410",cap:["الشحنات تسري في الدائرة، والمقاومة تتوهج بقدر ما تستهلك.","Charge flows round the circuit; the resistor glows by what it consumes."]},
 mag:{c:"#b78cff",c2:"#3d2566",cap:["خطوط المجال تخرج من القطب وتعود إليه، والإبرة تفضح اتجاهها.","Field lines leave one pole and return to the other; the needle betrays their direction."]},
 waves:{c:"#3fe0c5",c2:"#0d4f45",cap:["جبهات الموجة تتسع من المصدر، والطول الموجي يقاس على المسطرة.","Wavefronts widen from the source; the wavelength is measured on the ruler."]},
 optics:{c:"#6db3f2",c2:"#173a5c",cap:["شعاع حي ينكسر في العدسة ويتجمع في بؤرة تراها بعينك.","A live beam bends through the lens and gathers at a focus you can see."]},
 electronics:{c:"#57e389",c2:"#14532d",cap:["إشارة حقيقية تدخل الشريحة وتخرج مكبرة أو مقسومة على الشاشة.","A real signal enters the chip and leaves amplified or divided on the screen."]},
 modern:{c:"#f28cc2",c2:"#5c1d40",cap:["فوتونات تضرب المعدن فتقذف إلكترونات، والعتبة هي القانون.","Photons strike the metal and eject electrons; the threshold is the law."]},
 nuclear:{c:"#a8e063",c2:"#37520f",cap:["اضمحلال عشوائي في جوهره، وعداد يعد النبضات واحدة واحدة.","Decay random at its core, and a counter counting pulses one by one."]}
};
function specOf(exp){
 try{
  if(typeof EXP_SPEC!=="undefined"&&EXP_SPEC[exp.n])return EXP_SPEC[exp.n];
  if(typeof SPECIALTIES!=="undefined")for(var i=0;i<SPECIALTIES.length;i++)
   if(SPECIALTIES[i].exps.indexOf(exp.n)>=0)return SPECIALTIES[i];
 }catch(e){}
 return null;
}

/* ---------- live signature miniature per specialty ----------
   One 320x150 dark-lab scene each. Motion carries the mechanism:
   photons travel, the cart slides under its vectors, charges flow,
   the needle swings, wavefronts widen, counts fall. CSS keyframes
   below drive it; the catalogue band reuses the same drawing with
   animation paused. */
function scene(id,uid,exp,still){
 var S=SPEC[id]||SPEC.mech,c=S.c;
 var bg='<defs><linearGradient id="ax'+uid+'" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#16222b"/><stop offset=".62" stop-color="#101a21"/><stop offset="1" stop-color="#0a1218"/></linearGradient>'
  +'<radialGradient id="ag'+uid+'" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="'+c+'" stop-opacity=".22"/>'
  +'<stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs>'
  +'<rect width="320" height="150" fill="url(#ax'+uid+')"/><rect width="320" height="150" fill="url(#ag'+uid+')"/>';
 for(var gx=26;gx<320;gx+=38)bg+='<line x1="'+gx+'" y1="8" x2="'+gx+'" y2="118" stroke="#ffffff" stroke-opacity=".04"/>';
 bg+='<polygon points="10,118 310,118 320,150 0,150" fill="#1b2a33"/>'
  +'<line x1="10" y1="118" x2="310" y2="118" stroke="'+c+'" stroke-opacity=".45" stroke-width="2"/>';
 function sh(x,rx){return '<ellipse cx="'+x+'" cy="121" rx="'+rx+'" ry="4.5" fill="#000" opacity=".4"/>';}
 function beam(x1,y1,x2,y2,col,w){
  return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+(w+8)+'" stroke-linecap="round" opacity=".14"/>'
  +'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" opacity=".9"/>'
  +'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>';
 }
 function dots(path,n,col,r,dur){
  if(still)return "";
  var s="";
  for(var i=0;i<n;i++)s+='<circle r="'+(r||3)+'" fill="'+col+'"><animateMotion dur="'+dur+'s" begin="'+(-dur*i/n)+'s" repeatCount="indefinite" path="'+path+'"/></circle>';
  return s;
 }
 var s=bg;
 if(id==="optics"){
  s+=sh(52,26)+'<rect x="30" y="52" width="44" height="52" rx="9" fill="#17313b" stroke="#3d6b74" stroke-width="2"/>'
   +'<circle cx="52" cy="78" r="15" fill="#ffd166"/><circle cx="47" cy="72" r="4.5" fill="#fff" opacity=".8"/>'
   +beam(74,78,160,52,"#ffd166",3)+beam(74,78,160,78,"#ffd166",3)+beam(74,78,160,104,"#ffd166",3)
   +sh(160,20)+'<ellipse cx="160" cy="78" rx="11" ry="40" fill="rgba(143,211,255,.30)" stroke="#6db3f2" stroke-width="2.6"/>'
   +'<path d="M154 50 Q149 78 154 106" fill="none" stroke="#fff" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>'
   +'<line x1="160" y1="118" x2="160" y2="118" stroke="#8fa5b8" stroke-width="4"/>'
   +beam(160,52,238,78,c,3)+beam(160,78,238,78,c,3)+beam(160,104,238,78,c,3)
   +beam(238,78,292,64,c,2.4)+beam(238,78,292,78,c,2.4)+beam(238,78,292,92,c,2.4)
   +'<rect x="292" y="40" width="9" height="78" rx="3" fill="#e8f4ee"/>'
   +'<circle cx="296" cy="78" r="10" fill="'+c+'" opacity=".35"/><circle cx="296" cy="78" r="5" fill="#fff"/>'
   +dots("M74 78 L238 78",4,"#ffe9a8",2.6,2.2);
 }else if(id==="mech"){
  s+=sh(160,120)+'<rect x="34" y="104" width="252" height="10" rx="4" fill="#24444e" stroke="#3d6b74" stroke-width="1.6"/>';
  for(var hx=48;hx<282;hx+=16)s+='<circle cx="'+hx+'" cy="109" r="1.8" fill="#0a1a20"/>';
  s+='<g class="ax-slide"><rect x="128" y="72" width="64" height="30" rx="6" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.2"/>'
   +'<rect x="128" y="72" width="64" height="8" rx="4" fill="#fff" opacity=".10"/>'
   +'<circle cx="144" cy="104" r="6" fill="#10181f" stroke="#8fa5b8" stroke-width="2"/><circle cx="176" cy="104" r="6" fill="#10181f" stroke="#8fa5b8" stroke-width="2"/>'
   +'<line x1="192" y1="80" x2="238" y2="80" stroke="'+c+'" stroke-width="3.4" stroke-linecap="round"/>'
   +'<polygon points="238,74 252,80 238,86" fill="'+c+'"/>'
   +'<line x1="160" y1="72" x2="160" y2="40" stroke="#ff7a45" stroke-width="3.4" stroke-linecap="round"/>'
   +'<polygon points="154,42 160,28 166,42" fill="#ff7a45"/>'
   +'<line x1="160" y1="102" x2="160" y2="128" stroke="#6db3f2" stroke-width="3.4" stroke-linecap="round"/>'
   +'<polygon points="154,126 160,140 166,126" fill="#6db3f2"/></g>'
   +'<rect x="34" y="58" width="10" height="46" rx="3" fill="#24444e" stroke="#3d6b74"/>';
 }else if(id==="elec"){
  var loop="M70 104 L70 46 L250 46 L250 104 Z";
  s+=sh(160,110)+'<path d="'+loop+'" fill="none" stroke="#3d5a73" stroke-width="3.4" stroke-linejoin="round"/>'
   +'<rect x="52" y="66" width="36" height="38" rx="6" fill="#17313b" stroke="'+c+'" stroke-width="2.2"/>'
   +'<line x1="63" y1="76" x2="63" y2="94" stroke="#e8f4ee" stroke-width="3"/><line x1="77" y1="81" x2="77" y2="89" stroke="#e8f4ee" stroke-width="5"/>'
   +'<polyline points="128,46 140,32 154,60 168,32 182,60 194,46" fill="none" stroke="#ff7a45" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>'
   +'<circle cx="161" cy="46" r="26" fill="#ff7a45" opacity=".16" class="ax-pulse"/>'
   +'<circle cx="250" cy="75" r="17" fill="#101a21" stroke="#8fa5b8" stroke-width="2.4"/>'
   +'<g class="ax-needle" style="transform-origin:250px 75px"><line x1="250" y1="75" x2="262" y2="64" stroke="#ff5964" stroke-width="2.6" stroke-linecap="round"/></g>'
   +'<circle cx="250" cy="75" r="3" fill="#e8f4ee"/>'
   +dots(loop,7,c,3,3.6);
 }else if(id==="mag"){
  s+=sh(160,86)+'<rect x="104" y="62" width="56" height="30" rx="5" fill="#c0392b"/><rect x="160" y="62" width="56" height="30" rx="5" fill="#2e5f8a"/>'
   +'<text x="132" y="83" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">N</text>'
   +'<text x="188" y="83" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">S</text>';
  [26,44,62].forEach(function(r,i){
   s+='<path d="M216 77 C '+(216+r*1.7)+' '+(77-r*1.25)+', '+(104-r*1.7)+' '+(77-r*1.25)+', 104 77" fill="none" stroke="'+c+'" stroke-width="2" opacity="'+(0.85-i*0.22)+'" stroke-dasharray="5 6" class="ax-flow"/>'
    +'<path d="M216 77 C '+(216+r*1.7)+' '+(77+r*1.25)+', '+(104-r*1.7)+' '+(77+r*1.25)+', 104 77" fill="none" stroke="'+c+'" stroke-width="2" opacity="'+(0.85-i*0.22)+'" stroke-dasharray="5 6" class="ax-flow"/>';
  });
  s+='<circle cx="160" cy="34" r="13" fill="#101a21" stroke="#8fa5b8" stroke-width="2"/>'
   +'<g class="ax-needle" style="transform-origin:160px 34px"><polygon points="160,24 164,34 160,44 156,34" fill="#ff5964"/></g>';
 }else if(id==="waves"){
  s+=sh(58,26)+'<rect x="36" y="56" width="34" height="44" rx="7" fill="#17313b" stroke="'+c+'" stroke-width="2.2"/>'
   +'<polygon points="70,66 92,52 92,104 70,90" fill="#24444e" stroke="'+c+'" stroke-width="2"/>'
   +'<circle cx="53" cy="78" r="9" fill="'+c+'" class="ax-pulse"/>';
  [0,1,2].forEach(function(i){
   s+='<path d="M'+(104+i*34)+' 44 A 40 40 0 0 1 '+(104+i*34)+' 112" fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" opacity="'+(0.9-i*0.25)+'" class="ax-wave" style="animation-delay:'+(i*0.45)+'s"/>';
  });
  s+='<path d="M196 78 q12 -26 24 0 q12 26 24 0 q12 -26 24 0 q12 26 24 0" fill="none" stroke="#e8f4ee" stroke-width="2.6" stroke-dasharray="6 5" class="ax-flow"/>'
   +'<line x1="196" y1="112" x2="244" y2="112" stroke="'+c+'" stroke-width="2.4"/>'
   +'<line x1="196" y1="106" x2="196" y2="118" stroke="'+c+'" stroke-width="2.4"/><line x1="244" y1="106" x2="244" y2="118" stroke="'+c+'" stroke-width="2.4"/>';
 }else if(id==="heat"){
  s+=sh(140,60)+'<path d="M128 34 h24 v26 l26 44 a10 10 0 0 1 -9 15 h-58 a10 10 0 0 1 -9 -15 l26 -44 Z" fill="rgba(143,211,255,.16)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +'<path d="M112 92 h56 l10 16 a8 8 0 0 1 -7 11 h-62 a8 8 0 0 1 -7 -11 Z" fill="#ff7a45" opacity=".55"/>'
   +'<g class="ax-flame" style="transform-origin:140px 132px"><path d="M140 108 q14 16 0 26 q-14 -10 0 -26" fill="#ffb454"/><path d="M140 118 q7 8 0 14 q-7 -6 0 -14" fill="#ffe9a8"/></g>'
   +'<path d="M126 26 q6 -10 0 -18 M146 26 q6 -10 0 -18" fill="none" stroke="#cfdde6" stroke-width="3" stroke-linecap="round" opacity=".7" class="ax-steam"/>'
   +sh(238,30)+'<rect x="226" y="26" width="24" height="92" rx="10" fill="#eef1f3" stroke="#39414a" stroke-width="2"/>'
   +'<rect x="235" y="52" width="6" height="58" rx="3" fill="#d64545" class="ax-thermo" style="transform-origin:238px 110px"/>'
   +'<circle cx="238" cy="112" r="10" fill="#d64545" stroke="#39414a" stroke-width="2"/>';
  for(var ty=36;ty<108;ty+=12)s+='<line x1="244" y1="'+ty+'" x2="250" y2="'+ty+'" stroke="#39414a" stroke-width="1.6"/>';
 }else if(id==="fluids"){
  s+=sh(120,74)+'<path d="M58 30 h124 v88 h-124 Z" fill="rgba(109,179,242,.14)" stroke="#8fd3ff" stroke-width="2.6"/>'
   +'<rect x="60" y="58" width="120" height="58" fill="#2e7fb8" opacity=".55"/>'
   +'<path d="M60 58 q15 -7 30 0 q15 7 30 0 q15 -7 30 0 q15 7 30 0" fill="none" stroke="#bfe6ff" stroke-width="2.6" class="ax-flow"/>';
  [[86,102],[118,108],[150,100],[100,112]].forEach(function(b,i){
   s+='<circle cx="'+b[0]+'" cy="'+b[1]+'" r="'+(3+i)+'" fill="#dff4ff" opacity=".75" class="ax-bubble" style="animation-delay:'+(i*0.7)+'s"/>';
  });
  s+=sh(248,44)+'<path d="M222 34 v66 a26 26 0 0 0 52 0 V34" fill="none" stroke="#8fa5b8" stroke-width="7"/>'
   +'<path d="M222 62 v38 a26 26 0 0 0 52 0 V48" fill="none" stroke="'+c+'" stroke-width="4.4" class="ax-mano"/>'
   +'<line x1="222" y1="62" x2="274" y2="62" stroke="#e8f4ee" stroke-width="1.6" stroke-dasharray="4 4"/>';
 }else if(id==="matter"){
  s+=sh(160,70)+'<rect x="70" y="18" width="180" height="12" rx="5" fill="#24444e" stroke="#3d6b74" stroke-width="1.8"/>'
   +'<g class="ax-spring" style="transform-origin:160px 30px"><path d="M160 30 l-20 9 l40 12 l-40 12 l40 12 l-20 9" fill="none" stroke="'+c+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>'
   +'<rect x="128" y="86" width="64" height="30" rx="6" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.2"/>'
   +'<text x="160" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#e8f4ee">m</text></g>'
   +'<line x1="262" y1="30" x2="262" y2="116" stroke="#8fa5b8" stroke-width="2"/>';
  for(var my=30;my<=116;my+=14)s+='<line x1="262" y1="'+my+'" x2="'+(my%28===2?274:269)+'" y2="'+my+'" stroke="#8fa5b8" stroke-width="1.8"/>';
  s+='<line x1="96" y1="46" x2="96" y2="80" stroke="#ff7a45" stroke-width="3" stroke-dasharray="5 5" class="ax-flow"/>'
   +'<polygon points="90,78 96,92 102,78" fill="#ff7a45"/>';
 }else if(id==="electronics"){
  s+=sh(160,86)+'<rect x="104" y="42" width="112" height="72" rx="10" fill="#14202b" stroke="'+c+'" stroke-width="2.4"/>'
   +'<rect x="104" y="42" width="112" height="16" rx="8" fill="#fff" opacity=".08"/>'
   +'<text x="160" y="74" text-anchor="middle" font-size="15" font-weight="800" fill="#e8f4ee" letter-spacing="2">ORB-IC</text>'
   +'<circle cx="120" cy="54" r="4" fill="none" stroke="'+c+'" stroke-width="1.8"/>';
  for(var px=118;px<=202;px+=17){
   s+='<line x1="'+px+'" y1="114" x2="'+px+'" y2="126" stroke="#c9d4de" stroke-width="3.4" stroke-linecap="round"/>'
    +'<line x1="'+px+'" y1="42" x2="'+px+'" y2="30" stroke="#c9d4de" stroke-width="3.4" stroke-linecap="round"/>';
  }
  s+='<path d="M22 78 h26 v-20 h22 v40 h22 v-20 h12" fill="none" stroke="#8fa5b8" stroke-width="2.6"/>'
   +'<path d="M216 78 h18 v-30 h24 v60 h24 v-30 h16" fill="none" stroke="'+c+'" stroke-width="3.2" stroke-dasharray="7 6" class="ax-flow"/>'
   +dots("M22 78 L104 78",3,"#c9d4de",2.6,1.6)+dots("M216 78 L298 78",3,c,3,1.6);
 }else if(id==="modern"){
  s+=sh(216,52)+'<rect x="196" y="34" width="16" height="84" rx="5" fill="url(#ax'+uid+')" stroke="'+c+'" stroke-width="2.4"/>'
   +'<rect x="196" y="34" width="5" height="84" fill="#fff" opacity=".25"/>'
   +beam(34,50,196,66,"#b78cff",3)+beam(34,76,196,76,"#6db3f2",3)+beam(34,102,196,86,"#57e389",3)
   +dots("M34 50 L196 66",2,"#e3ccff",2.6,1.4)+dots("M34 76 L196 76",2,"#cfe6ff",2.6,1.4)+dots("M34 102 L196 86",2,"#c9f5da",2.6,1.4)
   +dots("M212 58 L286 30",2,c,3,1.8)+dots("M212 76 L292 76",2,c,3,1.8)+dots("M212 94 L286 122",2,c,3,1.8)
   +'<text x="282" y="26" font-size="14" font-weight="800" fill="'+c+'">e-</text>'
   +'<rect x="24" y="40" width="12" height="72" rx="5" fill="#17313b" stroke="#8fa5b8" stroke-width="2"/>';
 }else if(id==="nuclear"){
  s+=sh(118,58)+'<circle cx="118" cy="76" r="42" fill="rgba(168,224,99,.10)" stroke="'+c+'" stroke-opacity=".4" stroke-width="2" stroke-dasharray="5 6" class="ax-spin" style="transform-origin:118px 76px"/>';
  [[118,58,"#ff5964"],[100,72,"#8fa5b8"],[136,72,"#ff5964"],[108,92,"#ff5964"],[130,92,"#8fa5b8"],[118,76,"#ffd166"]].forEach(function(p){
   s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="11" fill="'+p[2]+'"/><circle cx="'+(p[0]-3)+'" cy="'+(p[1]-4)+'" r="3.4" fill="#fff" opacity=".65"/>';
  });
  s+=dots("M150 56 L226 40",2,"#ffe9a8",3,1.5)+dots("M152 84 L228 92",2,c,3,1.9)+dots("M142 106 L214 126",2,"#8fd3ff",2.6,2.3)
   +sh(256,40)+'<rect x="224" y="52" width="64" height="58" rx="9" fill="#17313b" stroke="'+c+'" stroke-width="2.2"/>'
   +'<rect x="233" y="62" width="46" height="24" rx="4" fill="#0d2b22"/>'
   +'<text x="256" y="79" text-anchor="middle" font-size="14" font-weight="800" fill="#5ef2c0" font-family="ui-monospace,monospace">cpm</text>'
   +'<circle cx="256" cy="99" r="5" fill="#ff5964" class="ax-pulse"/>';
 }else{ /* measure */
  s+=sh(160,116)+'<rect x="34" y="98" width="252" height="17" rx="4" fill="#d8c49a" stroke="#8a6f3e" stroke-width="1.8"/>';
  for(var rx2=44;rx2<282;rx2+=12)s+='<line x1="'+rx2+'" y1="98" x2="'+rx2+'" y2="'+((rx2-44)%60===0?112:106)+'" stroke="#5f4a24" stroke-width="1.7"/>';
  s+='<rect x="52" y="56" width="150" height="17" rx="4" fill="#8d97a3" stroke="#39414a" stroke-width="2"/>'
   +'<path d="M52 73 v30 h14 v-14 h44 v14" fill="#8d97a3" stroke="#39414a" stroke-width="2"/>'
   +'<g class="ax-caliper"><rect x="150" y="48" width="58" height="33" rx="6" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/>'
   +'<path d="M158 81 v22 h13 v-13" fill="#2b3f4a" stroke="'+c+'" stroke-width="2.4"/>'
   +'<rect x="160" y="57" width="38" height="14" rx="3" fill="#0d2b22"/>'
   +'<text x="179" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5ef2c0" font-family="ui-monospace,monospace">mm</text></g>'
   +'<rect x="110" y="84" width="48" height="14" rx="3" fill="#b06a35" stroke="#7e4a22" stroke-width="1.8"/>';
 }

 /* per-experiment motif medallion: the specialty scene says which
    family, this glass medallion says which experiment: pendulum,
    fringes, orbit, decay curve, truth-table bits, Geiger pulses,
    ejected electrons, field lines, scatter, falling ball, liquid
    column, expanding rod, circuit loop, wave train, thermometer,
    caliper, or the fit line every bench ends with. Keyed by the
    catalogue scene/type the bench itself declares, never invented. */
 function motif(){
  if(!exp)return "";
  var k=exp.scene||exp.type||"",g="";
  var cx=42,cy=42;
  function ln(x1,y1,x2,y2,col,w,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+(w||2.4)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'" class="ax-flow"':"")+'/>';}
  function pt(x,y,r,col,cls){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"'+(cls?' class="'+cls+'"':"")+'/>';}
  if(k==="pendulum"){
   g+='<g class="ax-swing" style="transform-origin:42px 20px">'+ln(42,20,42,52,"#cfe6da",2.2)+pt(42,56,7,c)+'</g>'+ln(30,20,54,20,"#8fa5b8",3);
  }else if(k==="drop"){
   g+=ln(28,20,28,64,"#8fa5b8",2,"3 5")+pt(28,26,4,"#8fa5b8")+pt(28,40,5,"#cfe6da")+pt(28,58,7,c)+ln(40,64,58,64,"#8fa5b8",2.6);
  }else if(k==="expand"){
   g+='<rect x="20" y="38" width="30" height="9" rx="3" fill="#8d97a3"/><g class="ax-grow"><rect x="50" y="38" width="14" height="9" rx="3" fill="'+c+'"/></g>'+pt(27,28,4,"#ff7a45","ax-pulse")+pt(42,24,3,"#ffb454","ax-pulse");
  }else if(k==="liquid"){
   g+='<path d="M26 20 v34 a16 16 0 0 0 32 0 V20" fill="none" stroke="#8fa5b8" stroke-width="4"/><path d="M26 40 v14 a16 16 0 0 0 32 0 V30" fill="none" stroke="'+c+'" stroke-width="3" class="ax-mano"/>';
  }else if(k==="wave"){
   g+='<path d="M18 42 q6 -16 12 0 q6 16 12 0 q6 -16 12 0 q6 16 12 0" fill="none" stroke="'+c+'" stroke-width="2.8" stroke-dasharray="5 4" class="ax-flow"/>';
  }else if(k==="field"){
   g+=pt(26,42,6,"#ff5964")+pt(58,42,6,"#6db3f2");
   [-14,0,14].forEach(function(dy){g+='<path d="M32 42 C 40 '+(42+dy)+', 44 '+(42+dy)+', 52 42" fill="none" stroke="'+c+'" stroke-width="2" stroke-dasharray="4 4" class="ax-flow"/>';});
  }else if(k==="scatter"){
   g+=pt(24,42,5,"#ffd166")+ln(29,42,52,26,c,2.4)+ln(29,42,56,42,c,2.4)+ln(29,42,52,58,c,2.4)+pt(54,24,3,"#fff")+pt(58,42,3,"#fff")+pt(54,60,3,"#fff");
  }else if(k==="orbit"){
   g+='<ellipse cx="42" cy="42" rx="24" ry="13" fill="none" stroke="'+c+'" stroke-width="2.2" stroke-dasharray="4 4" class="ax-flow"/><g class="ax-orbit" style="transform-origin:42px 42px">'+pt(66,42,4.5,"#fff")+'</g>'+pt(42,42,6,"#ffd166");
  }else if(k==="circuit"){
   g+='<rect x="22" y="24" width="40" height="36" rx="4" fill="none" stroke="#3d5a73" stroke-width="3"/><polyline points="34,24 38,16 44,32 48,16 52,24" fill="none" stroke="#ff7a45" stroke-width="2.8" stroke-linejoin="round"/>'+pt(42,60,4,c,"ax-pulse");
  }else if(k==="digital"){
   g+='<text x="42" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="'+c+'" font-family="ui-monospace,monospace">1 0</text><text x="42" y="58" text-anchor="middle" font-size="15" font-weight="800" fill="#cfe6da" font-family="ui-monospace,monospace">0 1</text>';
  }else if(k==="geiger"){
   g+='<polyline points="18,58 26,58 30,30 34,58 42,58 46,22 50,58 58,58 61,40 64,58" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-linejoin="round"/>';
  }else if(k==="photo"){
   g+='<rect x="54" y="20" width="7" height="44" rx="3" fill="#8d97a3"/>'+ln(20,30,54,38,"#b78cff",2.6)+ln(20,54,54,46,"#6db3f2",2.6)+pt(34,26,3.4,c)+pt(40,60,3.4,c)+'<text x="24" y="24" font-size="11" font-weight="800" fill="'+c+'">e-</text>';
  }else if(k==="fringe"){
   [24,34,44,54].forEach(function(x,i){g+='<rect x="'+x+'" y="20" width="'+(i===1||i===2?6:4)+'" height="44" rx="2" fill="'+c+'" opacity="'+(i===1||i===2?0.95:0.45)+'"/>';});
  }else if(k==="decay"){
   g+='<path d="M20 24 Q 34 24 42 40 T 64 60" fill="none" stroke="'+c+'" stroke-width="2.8" stroke-linecap="round"/>'+ln(20,64,64,64,"#8fa5b8",2)+ln(20,20,20,64,"#8fa5b8",2)+pt(28,28,3,"#fff")+pt(42,42,3,"#fff")+pt(56,55,3,"#fff");
  }else if(k==="heat"){
   g+='<rect x="37" y="18" width="10" height="38" rx="5" fill="#eef1f3"/><rect x="40" y="32" width="4" height="24" rx="2" fill="#d64545" class="ax-thermo" style="transform-origin:42px 56px"/>'+pt(42,60,7,"#d64545");
  }else if(k==="units"){
   g+='<rect x="18" y="52" width="48" height="8" rx="2" fill="#d8c49a"/><rect x="24" y="28" width="34" height="9" rx="3" fill="#8d97a3"/><g class="ax-caliper"><rect x="46" y="24" width="16" height="15" rx="3" fill="#2b3f4a" stroke="'+c+'" stroke-width="2"/></g>';
  }else{ /* choice, marker, generic: the fit line every bench ends with */
   g+=ln(22,20,22,62,"#8fa5b8",2)+ln(22,62,64,62,"#8fa5b8",2)
     +'<path d="M24 56 L62 26" fill="none" stroke="'+c+'" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="46" class="ax-fit"/>'
     +pt(30,50,3.2,"#fff")+pt(40,43,3.2,"#fff")+pt(50,35,3.2,"#fff")+pt(59,28,3.2,"#fff");
  }
  return '<circle cx="'+cx+'" cy="'+cy+'" r="29" fill="rgba(10,22,28,.88)" stroke="'+c+'" stroke-opacity=".55" stroke-width="1.8"/>'
   +'<circle cx="'+cx+'" cy="'+cy+'" r="29" fill="none" stroke="#fff" stroke-opacity=".10" stroke-width="5"/>'+g;
 }
 s+=motif();
 return '<svg viewBox="0 0 320 150" direction="ltr" role="img" aria-label="'+esc(L("تمثيل حي لآلية التخصص","Live representation of the specialty mechanism"))+'" preserveAspectRatio="xMidYMid slice">'+s+'</svg>';
}

/* ---------- styles ---------- */
var css=""
+".ax-card{border-radius:18px;overflow:hidden;border:1px solid var(--line);background:#0d171f;color:#e8f4ee;margin-bottom:12px;box-shadow:0 14px 34px rgba(6,24,18,.28)}"
+".ax-band{display:flex;align-items:center;gap:10px;padding:11px 14px;background:linear-gradient(90deg,var(--axc2),transparent 78%);border-bottom:1px solid rgba(255,255,255,.10)}"
+".ax-band .ax-spec{font-weight:800;font-size:1rem;line-height:1.4}"
+".ax-band .ax-pos{margin-inline-start:auto;font-size:.8rem;font-weight:700;color:#bfe3d4;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);padding:3px 10px;border-radius:999px;white-space:nowrap}"
+".ax-scene{position:relative;line-height:0}.ax-scene svg{width:100%;height:auto;display:block}"
+".ax-cap{padding:10px 14px 2px;font-size:.92rem;line-height:1.65;color:#cfe6da}"
+".ax-facts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px 14px 4px}"
+".ax-fact{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:8px 6px;text-align:center}"
+".ax-fact b{display:block;font-size:1.02rem;color:#fff;line-height:1.3}"
+".ax-fact span{display:block;font-size:.72rem;color:#9fc4b4;margin-top:2px;line-height:1.45}"
+".ax-road{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px 14px;align-items:center}"
+".ax-road .ax-rl{font-size:.78rem;font-weight:800;color:#9fc4b4;margin-inline-end:2px}"
+".ax-chip{font-size:.78rem;font-weight:700;color:#dff2e8;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:4px 10px}"
+".ax-chip i{font-style:normal;color:var(--axc);font-weight:800;margin-inline-end:4px}"
+"@media (max-width:560px){.ax-facts{grid-template-columns:repeat(2,1fr)}}"
+".expcard .ax-strip{line-height:0;border-radius:12px;overflow:hidden;border:1px solid var(--line)}"
+".expcard .ax-strip svg{width:100%;height:52px;display:block}"
+".expcard .ax-strip *{animation:none!important}"
+".expcard .ax-best{font-size:.74rem;font-weight:800;color:#0e5c46;background:#d9f2e6;border:1px solid #a9dcc4;border-radius:999px;padding:2px 9px;white-space:nowrap}"
+"html[data-theme=dark] .expcard .ax-best{color:#8fe6c3;background:#123528;border-color:#1f5c44}"
+"@keyframes axSlide{0%,100%{transform:translateX(-34px)}50%{transform:translateX(38px)}}"
+".ax-slide{animation:axSlide 5s ease-in-out infinite}"
+"@keyframes axNeedle{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(20deg)}}"
+".ax-needle{animation:axNeedle 3.4s ease-in-out infinite}"
+"@keyframes axPulse{0%,100%{opacity:.35}50%{opacity:1}}"
+".ax-pulse{animation:axPulse 1.8s ease-in-out infinite}"
+"@keyframes axFlow{to{stroke-dashoffset:-44}}"
+".ax-flow{animation:axFlow 1.6s linear infinite}"
+"@keyframes axWave{0%,100%{opacity:.25;transform:translateX(-4px)}50%{opacity:1;transform:translateX(5px)}}"
+".ax-wave{animation:axWave 2.7s ease-in-out infinite}"
+"@keyframes axFlame{0%,100%{transform:scale(1)}50%{transform:scale(1.14,.88)}}"
+".ax-flame{animation:axFlame .9s ease-in-out infinite}"
+"@keyframes axSteam{0%,100%{opacity:.35}50%{opacity:.85}}"
+".ax-steam{animation:axSteam 2.6s ease-in-out infinite}"
+"@keyframes axThermo{0%,100%{transform:scaleY(.72)}50%{transform:scaleY(1)}}"
+".ax-thermo{animation:axThermo 4s ease-in-out infinite}"
+"@keyframes axBubble{0%{transform:translateY(0);opacity:.8}100%{transform:translateY(-42px);opacity:0}}"
+".ax-bubble{animation:axBubble 3.2s ease-in infinite}"
+"@keyframes axMano{0%,100%{transform:translateY(3px)}50%{transform:translateY(-3px)}}"
+".ax-mano{animation:axMano 3.6s ease-in-out infinite}"
+"@keyframes axSpring{0%,100%{transform:scaleY(.9)}50%{transform:scaleY(1.07)}}"
+".ax-spring{animation:axSpring 2.8s ease-in-out infinite}"
+"@keyframes axSpin{to{transform:rotate(360deg)}}"
+".ax-spin{animation:axSpin 14s linear infinite}"
+"@keyframes axCaliper{0%,100%{transform:translateX(-16px)}50%{transform:translateX(20px)}}"
+".ax-caliper{animation:axCaliper 4.4s ease-in-out infinite}"
+"@keyframes axSwing{0%,100%{transform:rotate(-17deg)}50%{transform:rotate(17deg)}}"
+".ax-swing{animation:axSwing 2.6s ease-in-out infinite}"
+"@keyframes axOrbit{to{transform:rotate(360deg)}}"
+".ax-orbit{animation:axOrbit 5s linear infinite}"
+"@keyframes axGrow{0%,100%{transform:scaleX(.45)}50%{transform:scaleX(1)}}"
+".ax-grow{transform-origin:50px 42px;animation:axGrow 3.4s ease-in-out infinite}"
+"@keyframes axFit{0%{stroke-dashoffset:46}55%,100%{stroke-dashoffset:0}}"
+".ax-fit{animation:axFit 3.8s ease-in-out infinite}"
+"@media (prefers-reduced-motion:reduce){.ax-card *,.expcard .ax-strip *{animation:none!important}}";
var st=document.createElement("style");st.id="orbArenaCoreCss";st.textContent=css;
document.head.appendChild(st);

/* ---------- entry card ---------- */
var STAGES=[["تجهيز","Set up"],["قياس","Measure"],["جدول","Table"],["رسم","Graph"],["استخراج","Extract"],["إنهاء","Finish"]];
function renderCard(exp){
 var prep=document.getElementById("expPrep");
 if(!prep||!exp)return;
 var sp=specOf(exp),id=sp?sp.id:"mech",SP=SPEC[id]||SPEC.mech;
 var pos=sp?sp.exps.slice().sort(function(a,b){return a-b;}).indexOf(exp.n)+1:0;
 var total=sp?sp.exps.length:0;
 var best=(typeof S!=="undefined"&&S.best&&typeof S.best[exp.n]==="number")?S.best[exp.n]:null;
 var lvl=(typeof LVL!=="undefined"&&LVL[exp.lvl])?LVL[exp.lvl]:String(exp.lvl);
 var topics=(exp.theory&&exp.theory.length)?exp.theory.length:0;
 var el=document.getElementById("orbArenaCard");
 if(!el){el=document.createElement("div");el.id="orbArenaCard";prep.insertBefore(el,prep.firstChild);}
 el.className="ax-card";
 el.style.setProperty("--axc",SP.c);el.style.setProperty("--axc2",SP.c2);
 el.innerHTML='<div class="ax-band"><span class="ax-spec">'+esc(sp?L(sp.ar,sp.en):L("المختبر الافتراضي","Virtual laboratory"))
  +' · '+esc(L("تجربة ","Experiment "))+num(exp.n)+'</span>'
  +(pos?'<span class="ax-pos">'+esc(L("رقم ","No. "))+num(pos)+esc(L(" من "," of "))+num(total)+'</span>':"")
  +'</div><div class="ax-scene">'+scene(id,"e"+exp.n,exp,false)+'</div>'
  +'<p class="ax-cap">'+esc(L(SP.cap[0],SP.cap[1]))+'</p>'
  +'<div class="ax-facts">'
  +'<div class="ax-fact"><b>'+esc(lvl)+'</b><span>'+esc(L("الصعوبة","Difficulty"))+'</span></div>'
  +'<div class="ax-fact"><b>'+(best==null?esc(L("لسه","New")):num(Math.round(best))+" / "+num(100))+'</b><span>'+esc(best==null?L("ما اتجربتش بعد","Not attempted yet"):L("أفضل درجة","Best grade"))+'</span></div>'
  +'<div class="ax-fact"><b>'+num(topics)+'</b><span>'+esc(L("موضوع نظرية","Theory topics"))+'</span></div>'
  +'<div class="ax-fact"><b>'+num(6)+'</b><span>'+esc(L("مراحل مقفولة ببوابات","Gated stages"))+'</span></div>'
  +'</div><div class="ax-road"><span class="ax-rl">'+esc(L("طريقك جوه:","Your road inside:"))+'</span>'
  +STAGES.map(function(s,i){return '<span class="ax-chip"><i>'+num(i+1)+'</i>'+esc(L(s[0],s[1]))+'</span>';}).join("")
  +'</div>';
}

/* ---------- catalogue signature bands + best grade ---------- */
function decorate(){
 var cards=document.querySelectorAll("#expList .expcard");
 cards.forEach(function(card){
  var n=+card.dataset.n,sid=card.dataset.spec||"mech";
  if(!card.querySelector(".ax-strip")){
   var band=document.createElement("div");band.className="ax-strip";band.setAttribute("aria-hidden","true");
   var cexp=(typeof CATALOG!=="undefined")?CATALOG.find(function(e){return e.n===n;}):null;
   band.innerHTML=scene(sid,"c"+n,cexp,true);
   card.insertBefore(band,card.firstChild);
  }
  var best=(typeof S!=="undefined"&&S.best&&typeof S.best[n]==="number")?S.best[n]:null;
  var slot=card.querySelector(".ax-best");
  if(best==null){if(slot)slot.remove();}
  else{
   if(!slot){
    slot=document.createElement("span");slot.className="ax-best";
    var top=card.querySelector(".exptop");if(top)top.appendChild(slot);
   }
   var want=L("أفضل درجة ","Best ")+num(Math.round(best))+" / "+num(100);
   if(slot.textContent!==want)slot.textContent=want;
  }
 });
}

/* ---------- wrap the two shared doors, nothing else ---------- */
if(typeof openExp==="function"){
 var open0=openExp;
 openExp=function(n){
  var r=open0.apply(this,arguments);
  try{
   var exp=(typeof CATALOG!=="undefined")?CATALOG.find(function(e){return e.n===n;}):null;
   if(exp)renderCard(exp);
  }catch(e){}
  return r;
 };
}
if(typeof renderExps==="function"){
 var render0=renderExps;
 renderExps=function(){
  var r=render0.apply(this,arguments);
  try{decorate();}catch(e){}
  return r;
 };
 try{decorate();}catch(e){}
}
/* language or theme flips repaint the card and chips in place */
try{
 var mo=new MutationObserver(function(){
  try{
   if(typeof curExp!=="undefined"&&curExp&&document.getElementById("orbArenaCard"))renderCard(curExp);
   decorate();
  }catch(e){}
 });
 mo.observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir","data-theme"]});
}catch(e){}
window.__orbArenaCore={renderCard:renderCard,decorate:decorate,scene:scene};
})();
