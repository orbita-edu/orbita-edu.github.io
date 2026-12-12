
"use strict";
/* ================= REAL APPARATUS SCENES FOR THE "generic" EXPERIMENTS =================
   27 experiments (the 24 former choice labs converted to marker predictions,
   plus #16/#39/#50) all shared ONE generic gauge drawing in drawScene's else
   branch — a semicircle, a needle and signal bars that belong to no apparatus
   at all. That left the player with
   a question and a bare scale: nothing to look at, nothing to base an estimate
   on. Each of those experiments now paints its OWN apparatus — the setup the
   question describes (transformer windings, syringe, compass under a wire,
   gamma source and lead plate…) — with the player's guess as a ghost indicator
   on the scene itself and the reveal animating the real outcome. The wrapper
   follows the established drawScene override chain and falls through for every
   other experiment, so all existing scenes are untouched. */
function gsTxt(ctx,txt,x,y,o){o=o||{};ctx.fillStyle=o.c||C_INK;ctx.font=(o.b?"bold ":"")+(o.s||12)+"px sans-serif";ctx.textAlign=o.a||"center";ctx.fillText(txt,x,y);}
function gsCap(ctx,w,txt){ctx.save();ctx.fillStyle=C_INK;ctx.font="13px sans-serif";fillCap(ctx,txt,w-16,22,"right",17,w);ctx.restore();}
function gsGhost(ctx,draw){ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;draw();ctx.restore();}
function gsMeter(ctx,cx,cy,r,g,tp,reveal,anim,label){
  ctx.fillStyle="#ffffff";ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.stroke();
  ctx.strokeStyle=C_INK;ctx.lineWidth=1.5;
  for(let i=0;i<=4;i++){const a=Math.PI*.75+i*(Math.PI*1.5)/4;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*(r-6),cy+Math.sin(a)*(r-6));ctx.lineTo(cx+Math.cos(a)*(r-1),cy+Math.sin(a)*(r-1));ctx.stroke();}
  const needle=(frac,col,dash)=>{const a=Math.PI*.75+clamp(frac,0,1)*Math.PI*1.5;ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*(r-9),cy+Math.sin(a)*(r-9));ctx.stroke();ctx.restore();ctx.fillStyle=C_INK;ctx.beginPath();ctx.arc(cx,cy,3.5,0,7);ctx.fill();};
  if(reveal)needle(tp*anim,C_RED,false);
  else if(g!=null)needle(g,C_BLUE,true);
  else gsTxt(ctx,LANG==="en"?"?":"؟",cx,cy+6,{b:1,s:16});
  if(label)gsTxt(ctx,label,cx,cy+r+16,{s:11});
}
function gsFlame(ctx,x,y,s){ctx.fillStyle="rgba(224,138,0,.8)";ctx.beginPath();ctx.moveTo(x-9*s,y);ctx.quadraticCurveTo(x,y-26*s,x+9*s,y);ctx.quadraticCurveTo(x,y-8*s,x-9*s,y);ctx.fill();ctx.fillStyle="rgba(245,197,66,.9)";ctx.beginPath();ctx.moveTo(x-4*s,y);ctx.quadraticCurveTo(x,y-14*s,x+4*s,y);ctx.quadraticCurveTo(x,y-4*s,x-4*s,y);ctx.fill();}
function gsThermo(ctx,x,yT,yB,frac,col,dash){
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(x-5,yT,10,yB-yT);ctx.beginPath();ctx.arc(x,yB+9,10,0,7);ctx.stroke();
  if(frac!=null){const fh=(yB-yT)*clamp(frac,0,1);ctx.save();if(dash)ctx.globalAlpha=.55;ctx.fillStyle=col;ctx.fillRect(x-3,yB-fh,6,fh);ctx.beginPath();ctx.arc(x,yB+9,6.5,0,7);ctx.fill();ctx.restore();}
}
const GSCENE_PAINT={
3(ctx,w,h,anim,g,tp,reveal){ // specific heat: equal masses, same heat — water +10°, iron = ?
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("كتلتان متساويتان على نفس النار — المية طلعت "+P.dTw+" درجات، والمعدن؟","Two equal masses on the same flame — the water rose "+P.dTw+" degrees, and the metal?"):T("كتلتان متساويتان على نفس النار — المية طلعت ١٠ درجات بس","Two equal masses on the same flame — the water rose only 10 degrees"));
  const by=196;
  ctx.fillStyle="#8a5a2b";ctx.fillRect(70,by,150,10);ctx.fillRect(390,by,150,10);
  gsFlame(ctx,145,by,1);gsFlame(ctx,465,by,1);
  ctx.fillStyle="rgba(29,111,209,.45)";ctx.fillRect(95,120,100,66);ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(90,112,110,74);
  gsTxt(ctx,T("ماء","Water"),145,157,{s:12,b:1});
  gsThermo(ctx,238,96,168,P?P.dTw/120:.083,C_BLUE,false);gsTxt(ctx,"+"+(P?P.dTw:10)+"°",238,84,{s:11,c:C_BLUE});
  ctx.fillStyle="#5b6d77";ctx.fillRect(415,128,100,58);ctx.strokeStyle=C_INK;ctx.strokeRect(415,128,100,58);
  ctx.fillStyle="rgba(224,60,0,"+(reveal?.25+.55*tp*anim:.18)+")";ctx.fillRect(415,128,100,58);
  gsTxt(ctx,P?(LANG==="en"?P.metalEn:P.metalAr):T("حديد","Iron"),465,162,{s:12,b:1,c:"#fff"});
  if(!reveal&&g!=null)gsThermo(ctx,556,96,168,g,C_RED,true);
  if(reveal)gsThermo(ctx,556,96,168,tp*anim,C_RED,false);
  if(!reveal&&g==null)gsTxt(ctx,LANG==="en"?"?":"؟",556,84,{b:1,s:15,c:C_RED});
  gsTxt(ctx,P?T("حرارة المعدن؟","Metal's rise?"):T("حرارة الحديد؟","Iron's rise?"),556,62,{s:12,b:1,c:C_RED});
},
7(ctx,w,h,anim,g,tp,reveal){ // drops mounding on a coin
  gsCap(ctx,w,T("قطرات مية بتتكوّم على عملة معدنية — التوتر السطحي ماسكها","Water drops mounding on a coin — surface tension holds them"));
  const P=window.__altPaint||null;const CR=P?P.coinD/25:1;
  const cx=320,cy=168;
  ctx.fillStyle="#d9a441";ctx.beginPath();ctx.ellipse(cx,cy,170*CR,26,0,0,7);ctx.fill();ctx.strokeStyle="#a8742a";ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle="rgba(255,255,255,.35)";ctx.beginPath();ctx.ellipse(cx,cy-4,150*CR,18,0,0,7);ctx.fill();
  const dome=(frac,col,dash)=>{const dh=4+frac*52;ctx.save();if(dash)ctx.setLineDash([6,5]);ctx.strokeStyle=col;ctx.fillStyle="rgba(90,160,230,.30)";ctx.beginPath();ctx.ellipse(cx,cy-8,120*CR,dh,0,Math.PI,2*Math.PI);ctx.closePath();if(!dash)ctx.fill();ctx.lineWidth=2.5;ctx.stroke();ctx.restore();};
  dome(.16,"rgba(29,111,209,.7)",false);
  if(!reveal&&g!=null)dome(g,C_BLUE,true);
  if(reveal)dome(tp*anim,"rgba(29,111,209,.9)",false);
  ctx.fillStyle="#46525a";ctx.fillRect(cx-5,34,10,44);ctx.fillStyle="rgba(90,160,230,.85)";ctx.beginPath();ctx.arc(cx,88,6,0,7);ctx.fill();
  gsTxt(ctx,T("قطّارة","Dropper"),cx+44,52,{s:11});
},
10(ctx,w,h,anim,g,tp,reveal){ // Boyle: syringe compressed to half — new pressure?
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("محقنة اتقفلت واتضغطت لـ"+P.fracAr+" الحجم بالظبط — الحرارة ثابتة","A sealed syringe compressed to exactly "+P.fracEn+" of its volume — temperature fixed"):T("محقنة اتقفلت واتضغطت لنص الحجم بالظبط — الحرارة ثابتة","A sealed syringe compressed to exactly half its volume — temperature fixed"));
  const y=104,bx0=70,bx1=430;
  ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.strokeRect(bx0,y,360,44);
  ctx.fillStyle="rgba(245,197,66,.4)";ctx.fillRect(bx0+3,y+3,Math.round(354*(P?P.ratio:.5)),38);
  const px=bx0+Math.round(360*(P?P.ratio:.5));
  ctx.fillStyle="#46525a";ctx.fillRect(px,y-4,26,52);ctx.fillRect(px+26,y+16,110,12);
  gsTxt(ctx,P?T("المكبس عند "+P.fracAr,"Piston at "+P.fracEn):T("المكبس عند النص","Piston at half"),px+80,88,{s:11});
  gsTxt(ctx,T("غاز محبوس","Trapped gas"),bx0+Math.round(177*(P?P.ratio:.5)),168,{s:12});
  ctx.strokeStyle=C_INK;ctx.beginPath();ctx.moveTo(430,y+22);ctx.lineTo(492,116);ctx.stroke();
  gsMeter(ctx,540,116,40,g,tp,reveal,anim,T("الضغط","Pressure"));
},
13(ctx,w,h,anim,g,tp,reveal){ // Oersted: wire over a compass
  gsCap(ctx,w,T("سلك فيه تيار قوي فوق إبرة بوصلة (أورستد) — الإبرة هتنحرف قد إيه؟","A strong current in a wire above a compass needle (Oersted) — how far will it deflect?"));
  const cx=320,cy=118;
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,64,0,7);ctx.stroke();
  gsTxt(ctx,"N",cx,44,{b:1,s:13});gsTxt(ctx,T("شمال","North"),cx,30,{s:10});
  for(let i=0;i<4;i++){const a=i*Math.PI/2;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*56,cy+Math.sin(a)*56);ctx.lineTo(cx+Math.cos(a)*64,cy+Math.sin(a)*64);ctx.stroke();}
  const needle=(frac,col,dash)=>{const a=-Math.PI/2+frac*Math.PI/2;ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx-Math.cos(a)*46,cy-Math.sin(a)*46);ctx.lineTo(cx+Math.cos(a)*52,cy+Math.sin(a)*52);ctx.stroke();ctx.restore();};
  needle(0,C_RED,false);
  if(!reveal&&g!=null)needle(g,C_BLUE,true);
  if(reveal)needle(tp*anim,C_RED,false);
  ctx.fillStyle=C_INK;ctx.beginPath();ctx.arc(cx,cy,5,0,7);ctx.fill();
  ctx.strokeStyle="#b87333";ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(cx,6);ctx.lineTo(cx,44);ctx.moveTo(cx,192);ctx.lineTo(cx,206);ctx.stroke();
  ctx.fillStyle="#b87333";ctx.beginPath();ctx.moveTo(cx,44);ctx.lineTo(cx-7,58);ctx.lineTo(cx+7,58);ctx.fill();
  gsTxt(ctx,T("التيار ↑","Current ↑"),cx+52,26,{s:11});
  if(window.__altPaint)gsTxt(ctx,"I = "+window.__altPaint.amps+" A",cx+52,44,{b:1,s:12,c:C_RED});
},
14(ctx,w,h,anim,g,tp,reveal){ // electromagnet: 200 turns — how many clips?
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("مغناطيس كهربائي بـ"+P.n2+" لفة — هيشيل كام مشبك؟ ("+P.n1+" لفة شالت "+P.clips1+")","An electromagnet with "+P.n2+" turns — how many clips? ("+P.n1+" turns lifted "+P.clips1+")"):T("مغناطيس كهربائي بـ٢٠٠ لفة — هيشيل كام مشبك؟ (١٠٠ لفة شالت ٦)","An electromagnet with 200 turns — how many clips? (100 turns lifted 6)"));
  ctx.fillStyle="#22303a";ctx.fillRect(56,66,54,34);gsTxt(ctx,T("بطارية","Battery"),83,118,{s:11});
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(110,74);ctx.lineTo(196,74);ctx.moveTo(110,94);ctx.lineTo(196,150);ctx.stroke();
  ctx.fillStyle="#8a5a2b";ctx.fillRect(196,96,250,22);ctx.strokeStyle=C_INK;ctx.strokeRect(196,96,250,22);
  ctx.strokeStyle="#b87333";ctx.lineWidth=3;for(let i=0;i<16;i++){const x=206+i*15;ctx.beginPath();ctx.moveTo(x,92);ctx.lineTo(x+8,122);ctx.stroke();}
  gsTxt(ctx,P?T("قلب حديدي — "+P.n2+" لفة","Iron core — "+P.n2+" turns"):T("قلب حديدي — ٢٠٠ لفة","Iron core — 200 turns"),321,80,{s:12});
  ctx.strokeStyle=C_INK;ctx.beginPath();ctx.moveTo(446,107);ctx.lineTo(540,107);ctx.lineTo(540,150);ctx.stroke();
  const clip=(x,y,rot,col,dash)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot);if(dash)ctx.setLineDash([4,3]);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.strokeRect(-5,-11,10,22);ctx.restore();};
  const hang=(frac,col,dash)=>{const n=Math.round(frac*24);for(let i=0;i<n;i++){const cx2=216+(i%12)*19,cy2=140+Math.floor(i/12)*26;clip(cx2,cy2,(i%2?.16:-.16),col,dash);}};
  hang(P?P.clips1/24:.25,"#7d939e",false); // the known clips of the reference winding
  if(!reveal&&g!=null)hang(g,C_BLUE,true);
  if(reveal)hang(tp*anim,C_TEAL,false);
  gsTxt(ctx,T("مشابك ورق","Paper clips"),560,196,{s:11});
  ctx.fillStyle="#c9ccd1";for(let i=0;i<7;i++)clip(520+i*15,182,(i%3-1)*.5,"#9aa7ad",false);
},
15(ctx,w,h,anim,g,tp,reveal){ // induction: magnet in a coil + galvanometer
  gsCap(ctx,w,T("مغناطيس بيتحرك رايح جاي جوه ملف — مؤشر الجلفانومتر هيوصل لفين؟","A magnet moving in and out of a coil — how far will the galvanometer swing?"));
  ctx.fillStyle=C_RED;ctx.fillRect(52,96,64,30);ctx.fillStyle=C_BLUE;ctx.fillRect(116,96,64,30);
  gsTxt(ctx,"N",84,116,{b:1,s:14,c:"#fff"});gsTxt(ctx,"S",148,116,{b:1,s:14,c:"#fff"});
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(196,96);ctx.lineTo(238,96);ctx.moveTo(196,126);ctx.lineTo(238,126);ctx.stroke();
  ctx.fillStyle=C_INK;ctx.beginPath();ctx.moveTo(238,111);ctx.lineTo(224,104);ctx.lineTo(224,118);ctx.fill();ctx.beginPath();ctx.moveTo(196,111);ctx.lineTo(210,104);ctx.lineTo(210,118);ctx.fill();
  ctx.strokeStyle="#b87333";ctx.lineWidth=3;for(let i=0;i<6;i++){const x=252+i*17;ctx.beginPath();ctx.arc(x+8,111,13,Math.PI*.5,Math.PI*1.5);ctx.stroke();ctx.beginPath();ctx.arc(x+8,111,13,Math.PI*1.5,Math.PI*.5);ctx.stroke();}
  gsTxt(ctx,window.__altPaint?T("ملف — "+window.__altPaint.turns+" لفة","Coil — "+window.__altPaint.turns+" turns"):T("ملف","Coil"),302,160,{s:12});
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(356,90);ctx.lineTo(452,90);ctx.lineTo(452,66);ctx.moveTo(356,132);ctx.lineTo(420,132);ctx.lineTo(420,150);ctx.stroke();
  gsMeter(ctx,486,116,46,g,tp,reveal,anim,T("جلفانومتر","Galvanometer"));
},
16(ctx,w,h,anim,g,tp,reveal){ // capacitor charging at t = tau
  const P=window.__altPaint||null;
  gsCap(ctx,w,(P&&P.tauK!=null)?T("مكثف بيتشحن من بطارية عبر مقاومة — عدّى "+P.tauK+" × الثابت الزمني τ","A capacitor charging from a battery through a resistor — "+P.tauK+" time constants τ have passed"):T("مكثف بيتشحن من بطارية عبر مقاومة — عدّى زمن قدّ الثابت الزمني τ بالظبط","A capacitor charging from a battery through a resistor — exactly one time constant τ has passed"));
  ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.strokeRect(90,58,380,118);
  ctx.fillStyle=C_INK;ctx.fillRect(84,96,5,42);ctx.fillRect(97,106,3,22);gsTxt(ctx,T("بطارية","Battery"),88,196,{s:11});
  ctx.strokeStyle=C_RED;ctx.lineWidth=3;ctx.beginPath();let zx=215;ctx.moveTo(zx,58);for(let i=0;i<6;i++){ctx.lineTo(zx+11,58+(i%2?13:-13));zx+=22;}ctx.lineTo(zx,58);ctx.stroke();gsTxt(ctx,"R",280,36,{s:12});
  ctx.strokeStyle=C_TEAL;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(452,84);ctx.lineTo(452,150);ctx.moveTo(470,84);ctx.lineTo(470,150);ctx.stroke();gsTxt(ctx,"C",461,196,{s:12});
  const shown=reveal?tp*anim:null;
  if(shown!=null){ctx.fillStyle=C_RED;for(let i=0;i<Math.round(shown*6);i++)gsTxt(ctx,"+",440,96+i*10,{s:11,c:C_RED});ctx.fillStyle=C_BLUE;for(let i=0;i<Math.round(shown*6);i++)gsTxt(ctx,"−",482,96+i*10,{s:11,c:C_BLUE});}
  const bar=(frac,col,dash)=>{ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.strokeRect(520,58,26,118);if(!dash){ctx.fillStyle=col;ctx.fillRect(523,58+118*(1-frac),20,118*frac);}ctx.restore();};
  gsTxt(ctx,T("الشحنة","Charge"),533,44,{s:11});
  if(!reveal&&g!=null)bar(g,C_BLUE,true);
  if(reveal)bar(tp*anim,C_TEAL,false);
},
17(ctx,w,h,anim,g,tp,reveal){ // Kirchhoff node: 5 A in, 2 A out one branch
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("تيار "+P.iin+" أمبير وصل لعقدة واتفرّع — فرع خد "+P.i1+" أمبير، والتاني؟","A "+P.iin+" A current reaches a node and branches — one branch took "+P.i1+" A, the other?"):T("تيار ٥ أمبير وصل لعقدة واتفرّع — فرع خد ٢ أمبير، والتاني؟","A 5 A current reaches a node and branches — one branch took 2 A, the other?"));
  const ny=118;
  ctx.strokeStyle=C_INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(36,ny);ctx.lineTo(268,ny);ctx.stroke();
  ctx.fillStyle=C_INK;ctx.beginPath();ctx.moveTo(180,ny);ctx.lineTo(162,ny-7);ctx.lineTo(162,ny+7);ctx.fill();
  gsTxt(ctx,(P?P.iin:5)+" A",110,96,{b:1,s:15});
  ctx.fillStyle=C_TEAL;ctx.beginPath();ctx.arc(280,ny,9,0,7);ctx.fill();gsTxt(ctx,T("عقدة","Node"),280,ny+30,{s:11});
  ctx.strokeStyle=C_INK;ctx.beginPath();ctx.moveTo(288,ny-4);ctx.lineTo(520,52);ctx.stroke();
  ctx.beginPath();ctx.moveTo(288,ny+4);ctx.lineTo(520,184);ctx.stroke();
  ctx.beginPath();ctx.moveTo(430,80);ctx.lineTo(414,76);ctx.lineTo(420,92);ctx.fill();
  gsTxt(ctx,(P?P.i1:2)+" A",470,44,{b:1,s:14,c:C_TEAL});
  if(reveal){gsTxt(ctx,(tp*5).toFixed(1)+" A",470,208,{b:1,s:14,c:C_GOOD});}
  else if(g!=null){gsGhost(ctx,()=>{ctx.beginPath();ctx.moveTo(430,158);ctx.lineTo(414,162);ctx.lineTo(420,146);ctx.stroke();});gsTxt(ctx,LANG==="en"?"? A":"؟ أمبير",470,208,{b:1,s:14,c:C_BLUE});}
  else gsTxt(ctx,LANG==="en"?"? A":"؟ أمبير",470,208,{b:1,s:14});
},
19(ctx,w,h,anim,g,tp,reveal){ // heater energy: 2000 W x 1 h
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("سخان "+P.watts+" واط اشتغل "+P.hoursAr+" — استهلك طاقة قد إيه؟","A "+P.watts+" W heater ran for "+P.hoursEn+" — how much energy did it use?"):T("سخان ٢٠٠٠ واط اشتغل ساعة كاملة — استهلك طاقة قد إيه؟","A 2000 W heater ran for a full hour — how much energy did it use?"));
  ctx.fillStyle="#46525a";ctx.fillRect(96,92,170,84);ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(96,92,170,84);
  ctx.strokeStyle=C_RED;ctx.lineWidth=4;ctx.beginPath();for(let i=0;i<3;i++){const y=112+i*22;ctx.moveTo(112,y);for(let x=0;x<5;x++)ctx.lineTo(112+(x+1)*27,y+(x%2?-6:6));}ctx.stroke();
  gsTxt(ctx,(P?P.watts:2000)+" W",181,196,{b:1,s:14,c:C_RED});
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(356,92,32,0,7);ctx.stroke();
  ctx.beginPath();ctx.moveTo(356,92);ctx.lineTo(356,68);ctx.moveTo(356,92);ctx.lineTo(374,100);ctx.stroke();
  ctx.strokeStyle=C_AMBER;ctx.lineWidth=3;ctx.beginPath();ctx.arc(356,92,26,-Math.PI/2,-Math.PI/2+ (reveal?anim:1)*(P?Math.min(P.hours,1):1)*Math.PI*2);ctx.stroke();
  gsTxt(ctx,P?(LANG==="en"?P.hoursEn:P.hoursAr):T("ساعة كاملة","One full hour"),356,148,{s:11});
  const bar=(frac,col,dash)=>{ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.strokeRect(448,66,120,26);if(!dash){ctx.fillStyle=col;ctx.fillRect(451,69,114*frac,20);}ctx.restore();};
  gsTxt(ctx,T("عداد الطاقة","Energy meter"),508,52,{s:11});
  if(!reveal&&g!=null)bar(g,C_BLUE,true);
  if(reveal)bar(tp*anim,C_TEAL,false);
  gsTxt(ctx,"Wh",508,116,{s:12});
},
20(ctx,w,h,anim,g,tp,reveal){ // motor: battery reversed — new rotation direction/strength
  gsCap(ctx,w,T("محرك DC — عكسنا أقطاب البطارية فالتيار انعكس. الدوران الجديد اتجاهه وقوته؟","A DC motor — we reversed the battery so the current flipped. The new rotation: direction and strength?"));
  ctx.fillStyle=C_RED;ctx.fillRect(70,66,54,104);gsTxt(ctx,"N",97,124,{b:1,s:18,c:"#fff"});
  ctx.fillStyle=C_BLUE;ctx.fillRect(516,66,54,104);gsTxt(ctx,"S",543,124,{b:1,s:18,c:"#fff"});
  const rot=(frac,col,dash)=>{const a=(frac-.5)*2*1.05;ctx.save();ctx.translate(320,118);ctx.rotate(a);if(dash)ctx.setLineDash([6,5]);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.strokeRect(-58,-26,116,52);ctx.beginPath();ctx.moveTo(-58,0);ctx.lineTo(58,0);ctx.stroke();ctx.restore();};
  rot(.5,C_INK,false);
  if(!reveal&&g!=null)rot(g,C_BLUE,true);
  if(reveal)rot(.5+(tp-.5)*anim,C_TEAL,false);
  const dirA=tp>=.5?1:-1;
  if(reveal){ctx.strokeStyle=C_TEAL;ctx.lineWidth=3;ctx.beginPath();ctx.arc(320,118,86,dirA>0?-.4:Math.PI-.9,dirA>0?.9:Math.PI+.4,dirA<0);ctx.stroke();}
  /* the battery box lives at the TOP-left, clear of the axis band at the
     bottom of the scene: the result markers' triangles ride that axis at
     their true positions and can never strike the box there */
  ctx.fillStyle="#22303a";ctx.fillRect(40,34,96,26);gsTxt(ctx,"−  +",88,52,{b:1,s:13,c:"#7fd4ff"});
  gsTxt(ctx,window.__altPaint?T("بطارية معكوسة — التيار "+window.__altPaint.str+"٪ من الأصلي","Battery reversed — current "+window.__altPaint.str+"% of the original"):T("بطارية معكوسة الأقطاب","Battery reversed"),148,52,{s:11,a:"left"});
},
23(ctx,w,h,anim,g,tp,reveal){ // friction: box sliding to a stop on rough carpet
  gsCap(ctx,w,T("صندوق اتزحلق على سجادة خشنة — هيقف بعد مسافة قد إيه؟","A box sliding on a rough carpet — how far before it stops?"));
  const P=window.__altPaint||null;
  const gy=184,x0=64,span=500;
  ctx.fillStyle="#9c6b34";ctx.fillRect(30,gy,580,14);
  ctx.strokeStyle="rgba(0,0,0,.25)";ctx.lineWidth=1.5;for(let x=40;x<600;x+=16){ctx.beginPath();ctx.moveTo(x,gy+12);ctx.lineTo(x+8,gy+2);ctx.stroke();}
  if(P)gsTxt(ctx,T("سجادة خشنة — معامل الاحتكاك μ = "+P.mu.toFixed(2),"Rough carpet — friction coefficient μ = "+P.mu.toFixed(2)),440,gy+11,{b:1,s:12,c:"#fff"});
  const bx=reveal?x0+tp*anim*span:x0;
  if(reveal){ctx.strokeStyle="rgba(70,82,90,.5)";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x0,gy-2);ctx.lineTo(bx,gy-2);ctx.stroke();}
  ctx.fillStyle="#b07a3f";ctx.fillRect(bx,gy-40,46,40);ctx.strokeStyle="#5f3d17";ctx.lineWidth=2;ctx.strokeRect(bx,gy-40,46,40);
  if(!reveal){ctx.strokeStyle=C_TEAL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x0+56,gy-58);ctx.lineTo(x0+104,gy-58);ctx.stroke();ctx.fillStyle=C_TEAL;ctx.beginPath();ctx.moveTo(x0+104,gy-58);ctx.lineTo(x0+92,gy-64);ctx.lineTo(x0+92,gy-52);ctx.fill();gsTxt(ctx,P?T("السرعة الابتدائية v = "+P.v+" م/ث","Initial speed v = "+P.v+" m/s"):T("سرعة ابتدائية","Initial speed"),x0+80,gy-70,{s:11,c:C_TEAL});}
  const flag=(frac,col,dash)=>{const fx=x0+frac*span;ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(fx,gy);ctx.lineTo(fx,gy-56);ctx.stroke();ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(fx,gy-56);ctx.lineTo(fx+20,gy-48);ctx.lineTo(fx,gy-40);ctx.fill();ctx.restore();};
  if(!reveal&&g!=null)flag(g,C_BLUE,true);
  if(reveal)flag(tp,C_GOOD,false);
},
26(ctx,w,h,anim,g,tp,reveal){ // inductive reactance: frequency doubled
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("ملف حثي — تردد المصدر بقى "+P.k+" أضعاف. الممانعة الحثية الجديدة؟","An inductor — the source frequency is now "+P.k+"×. The new inductive reactance?"):T("ملف حثي — ضاعفنا تردد المصدر للضعف. الممانعة الحثية الجديدة؟","An inductor — we doubled the source frequency. The new inductive reactance?"));
  ctx.strokeStyle="rgba(125,147,158,.6)";ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<=150;x+=5){const y=64+Math.sin(x/150*Math.PI*2)*13;x===0?ctx.moveTo(56+x,y):ctx.lineTo(56+x,y);}ctx.stroke();gsTxt(ctx,"f",130,34,{s:12});
  ctx.strokeStyle=C_TEAL;ctx.lineWidth=2.5;ctx.beginPath();for(let x=0;x<=150;x+=5){const y=118+Math.sin(x/150*Math.PI*2*(P?P.k:2))*13;x===0?ctx.moveTo(56+x,y):ctx.lineTo(56+x,y);}ctx.stroke();gsTxt(ctx,(P?P.k:2)+"f",130,152,{b:1,s:13,c:C_TEAL});
  gsTxt(ctx,T("مصدر متردد","AC source"),130,178,{s:11});
  ctx.strokeStyle="#b87333";ctx.lineWidth=3.5;for(let i=0;i<5;i++){const x=268+i*24;ctx.beginPath();ctx.arc(x+12,104,15,Math.PI*.5,Math.PI*1.5);ctx.stroke();ctx.beginPath();ctx.arc(x+12,104,15,Math.PI*1.5,Math.PI*.5);ctx.stroke();}
  gsTxt(ctx,T("ملف حثي L","Inductor L"),328,152,{s:12});
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(206,104);ctx.lineTo(262,104);ctx.moveTo(392,104);ctx.lineTo(452,104);ctx.stroke();
  gsMeter(ctx,520,104,44,g,tp,reveal,anim,T("الممانعة Xᴸ","Reactance Xᴸ"));
},
28(ctx,w,h,anim,g,tp,reveal){ // transformer 100:500, 220 V in
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("محوّل: ابتدائي "+NV(P.n1)+" لفة وثانوي "+NV(P.n2)+" لفة، والدخل "+NV(P.vin)+" فولت — الخرج؟","A transformer: "+P.n1+" primary turns, "+P.n2+" secondary, "+P.vin+" V in — the output?"):T("محوّل: ابتدائي ١٠٠ لفة وثانوي ٥٠٠ لفة، والدخل ٢٢٠ فولت — الخرج؟","A transformer: 100 primary turns, 500 secondary, 220 V in — the output?"));
  ctx.strokeStyle=C_INK;ctx.lineWidth=3;ctx.strokeRect(252,52,136,118);
  ctx.strokeStyle="#b87333";ctx.lineWidth=3;for(let i=0;i<5;i++){const y=66+i*22;ctx.beginPath();ctx.arc(252,y+8,11,Math.PI*.5,Math.PI*1.5);ctx.stroke();}
  const NL2=P?Math.max(4,Math.round(11*(P.n2/P.n1)/5)):11;for(let i=0;i<NL2;i++){const y=58+i*(110/NL2);ctx.beginPath();ctx.arc(388,y+5,Math.min(7,55/NL2+2),Math.PI*1.5,Math.PI*.5);ctx.stroke();}
  gsTxt(ctx,P?T("ابتدائي "+NV(P.n1)+" لفة","Primary "+P.n1+" turns"):T("ابتدائي ١٠٠ لفة","Primary 100 turns"),196,44,{s:12});gsTxt(ctx,P?T("ثانوي "+NV(P.n2)+" لفة","Secondary "+P.n2+" turns"):T("ثانوي ٥٠٠ لفة","Secondary 500 turns"),452,44,{s:12});
  ctx.fillStyle="rgba(245,197,66,.85)";ctx.beginPath();ctx.arc(150,111,20,0,7);ctx.fill();ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.stroke();gsTxt(ctx,(P?P.vin:220)+" V",150,180,{b:1,s:13});
  ctx.strokeStyle=C_INK;ctx.beginPath();ctx.moveTo(170,111);ctx.lineTo(238,111);ctx.moveTo(402,111);ctx.lineTo(452,96);ctx.stroke();
  gsMeter(ctx,516,104,42,g,tp,reveal,anim,T("جهد الخرج","Output voltage"));
},
29(ctx,w,h,anim,g,tp,reveal){ // diode threshold: I-V knee
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("دايود "+P.matAr+" في الانحياز الأمامي — التيار بيبدأ يزيد بجد عند أي جهد؟","A diode ("+P.matEn+") in forward bias — at what voltage does the current really take off?"):T("دايود سيليكون في الانحياز الأمامي — التيار بيبدأ يزيد بجد عند أي جهد؟","A silicon diode in forward bias — at what voltage does the current really take off?"));
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(44,30,120,58);
  ctx.fillStyle=C_INK;ctx.fillRect(52,52,5,14);ctx.fillRect(62,56,2,7);
  ctx.strokeStyle=C_INK;ctx.beginPath();ctx.moveTo(86,59);ctx.lineTo(104,59);ctx.stroke();ctx.beginPath();ctx.moveTo(104,48);ctx.lineTo(104,70);ctx.lineTo(122,59);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(122,48);ctx.lineTo(122,70);ctx.stroke();ctx.beginPath();ctx.moveTo(122,59);ctx.lineTo(150,59);ctx.stroke();
  gsTxt(ctx,T("دايود","Diode"),104,104,{s:11});
  const ax=200,ay=196,aw=380,ah=130;
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax+aw,ay);ctx.moveTo(ax,ay);ctx.lineTo(ax,ay-ah);ctx.stroke();
  gsTxt(ctx,T("الجهد","Voltage"),ax+aw-16,ay+18,{s:11});gsTxt(ctx,T("التيار","Current"),ax+22,ay-ah+6,{s:11});
  const curve=(frac,col,dash)=>{ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax+frac*aw,ay);for(let i=1;i<=20;i++){const p=i/20;ctx.lineTo(ax+frac*aw+p*(aw-frac*aw)*.55,ay-Math.pow(p,2.2)*ah*.92);}ctx.stroke();ctx.restore();};
  curve(.35,"rgba(125,147,158,.55)",false);
  if(!reveal&&g!=null)gsGhost(ctx,()=>{const x=ax+g*aw;ctx.beginPath();ctx.moveTo(x,ay);ctx.lineTo(x,ay-ah);ctx.stroke();});
  if(reveal){curve(tp,C_RED,false);const x=ax+tp*aw;ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(x,ay,5,0,7);ctx.fill();gsTxt(ctx,T("جهد العتبة","Threshold"),x,ay-ah-8,{s:11,c:C_RED});}
},
35(ctx,w,h,anim,g,tp,reveal){ // Franck-Hertz: first current drop
  const P=window.__altPaint||null;
  gsCap(ctx,w,(P&&P.drop===2)?T("أنبوبة فرانك–هيرتز (بخار زئبق) — التيار بيهبط فجأة تاني مرة عند أي جهد؟","A Franck–Hertz tube (mercury vapour) — at what voltage does the current drop suddenly for the second time?"):T("أنبوبة فرانك–هيرتز (بخار زئبق) — التيار بيهبط فجأة أول مرة عند أي جهد؟","A Franck–Hertz tube (mercury vapour) — at what voltage does the current first drop suddenly?"));
  ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(70,84);ctx.lineTo(400,84);ctx.quadraticCurveTo(424,84,424,112);ctx.quadraticCurveTo(424,140,400,140);ctx.lineTo(70,140);ctx.quadraticCurveTo(46,140,46,112);ctx.quadraticCurveTo(46,84,70,84);ctx.stroke();
  ctx.strokeStyle=C_RED;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(66,96);ctx.lineTo(66,128);ctx.stroke();gsTxt(ctx,T("مهبط","Cathode"),66,160,{s:10});
  ctx.strokeStyle=C_INK;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(268,84);ctx.lineTo(268,140);ctx.stroke();ctx.setLineDash([]);gsTxt(ctx,T("شبكة","Grid"),268,160,{s:10});
  ctx.fillStyle=C_INK;ctx.fillRect(388,88,6,48);gsTxt(ctx,T("مصعد","Anode"),391,160,{s:10});
  ctx.fillStyle="rgba(125,147,158,.7)";for(let i=0;i<14;i++){ctx.beginPath();ctx.arc(100+((i*53)%260),96+((i*37)%36),2.4,0,7);ctx.fill();}
  const ax=452,ay=180,aw=150,ah=104;
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax+aw,ay);ctx.moveTo(ax,ay);ctx.lineTo(ax,ay-ah);ctx.stroke();
  gsTxt(ctx,T("التيار × الجهد","Current × voltage"),ax+aw/2,ay+18,{s:10});
  const curve=(frac,col)=>{ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(ax,ay);for(let i=1;i<=30;i++){const p=i/30;const x=ax+p*frac*aw;const y=ay-(p*ah*.8)*(1-.35*Math.max(0,p-.92)/.08);ctx.lineTo(x,y);}ctx.stroke();};
  curve(.55,"rgba(125,147,158,.55)");
  if(!reveal&&g!=null)gsGhost(ctx,()=>{const x=ax+g*aw;ctx.beginPath();ctx.moveTo(x,ay);ctx.lineTo(x,ay-ah);ctx.stroke();});
  if(reveal){curve(Math.max(tp,.03),C_RED);const x=ax+tp*aw;ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(x,ay-ah*.8,5,0,7);ctx.fill();gsTxt(ctx,(P&&P.drop===2)?T("تاني هبوط","Second drop"):T("أول هبوط","First drop"),x,ay-ah-8,{s:10,c:C_RED});}
},
37(ctx,w,h,anim,g,tp,reveal){ // Bohr: n=3 to n=2 photon wavelength
  const P=window.__altPaint||null;
  const NF=P?P.nf:3,NT=P?P.nt:2;
  gsCap(ctx,w,P?T("إلكترون هيدروجين نزل من المستوى "+NF+" للمستوى "+NT+" — لون الفوتون المنبعث؟","A hydrogen electron fell from level "+NF+" to level "+NT+" — the emitted photon's colour?"):T("إلكترون هيدروجين نزل من المستوى ٣ للمستوى ٢ — لون الفوتون المنبعث؟","A hydrogen electron fell from level 3 to level 2 — the emitted photon's colour?"));
  const cx=225,cy=112;
  const RR=n=>P?(18+64*(n-1)/(NF-1)):([30,56,82][n-1]);
  ctx.strokeStyle="rgba(125,147,158,.65)";ctx.lineWidth=1.5;for(let n=1;n<=NF;n++){ctx.beginPath();ctx.arc(cx,cy,RR(n),0,7);ctx.stroke();}
  ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(cx,cy,10,0,7);ctx.fill();gsTxt(ctx,"H",cx,cy+4,{b:1,s:11});
  gsTxt(ctx,"n="+NF,cx+RR(NF)+10,cy-RR(NF)+10,{s:11});gsTxt(ctx,"n="+NT,cx+RR(NT)+10,cy-RR(NT)+10,{s:11});
  const eR=reveal?RR(NT):RR(NF),eA2=reveal?-.5:-.7;
  ctx.fillStyle=C_BLUE;ctx.beginPath();ctx.arc(cx+eR*Math.cos(eA2),cy+eR*Math.sin(eA2),6,0,7);ctx.fill();
  ctx.strokeStyle=C_TEAL;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx+RR(NF)-6,cy-30);ctx.lineTo(cx+RR(NT)+4,cy-16);ctx.stroke();ctx.fillStyle=C_TEAL;ctx.beginPath();ctx.moveTo(cx+RR(NT)+4,cy-16);ctx.lineTo(cx+RR(NT)+12,cy-14);ctx.lineTo(cx+RR(NT)+6,cy-24);ctx.fill();
  const hue=tp2=>Math.round((1-tp2)*270);
  const wave=(frac,col)=>{ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=170;x+=6){const y=112+Math.sin(x/13)*10;x===0?ctx.moveTo(360+x,y):ctx.lineTo(360+x,y);}ctx.stroke();};
  if(reveal)wave(tp,"hsl("+hue(tp)+",85%,50%)");
  else wave(0,"rgba(125,147,158,.6)");
  gsTxt(ctx,T("فوتون منبعث","Emitted photon"),445,84,{s:11});
  if(!reveal&&g!=null)gsTxt(ctx,T("تقديرك: ","Your guess: ")+Math.round(380+g*320)+" nm",445,150,{s:11,c:C_BLUE});
  if(reveal)gsTxt(ctx,Math.round(380+tp*320)+" nm",445,150,{b:1,s:13,c:C_GOOD});
},
39(ctx,w,h,anim,g,tp,reveal){ // LDR in bright light — its resistance?
  gsCap(ctx,w,T("مقاومة ضوئية LDR تحت نور قوي — مقاومتها هتبقى قد إيه؟","An LDR under bright light — what will its resistance be?"));
  ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(84,58,19,0,7);ctx.fill();
  ctx.strokeStyle="rgba(224,138,0,.85)";ctx.lineWidth=2.5;for(let i=0;i<5;i++){const a=.25+i*.32;ctx.beginPath();ctx.moveTo(84+Math.cos(a)*25,58+Math.sin(a)*25);ctx.lineTo(196+Math.cos(a)*30,104+Math.sin(a)*22);ctx.stroke();}
  gsTxt(ctx,T("نور قوي","Bright light"),84,100,{s:11,c:C_AMBER});
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(150,138,290,54);
  ctx.fillStyle=C_INK;ctx.fillRect(146,156,4,18);ctx.fillRect(157,160,2,10);gsTxt(ctx,T("بطارية","Battery"),150,210,{s:10});
  ctx.fillStyle="#ffffff";ctx.beginPath();ctx.arc(295,138,17,0,7);ctx.fill();ctx.strokeStyle=C_TEAL;ctx.lineWidth=2.5;ctx.stroke();ctx.beginPath();ctx.moveTo(283,138);ctx.lineTo(307,138);ctx.stroke();
  gsTxt(ctx,"LDR",295,142,{b:1,s:9,c:C_TEAL});
  ctx.strokeStyle=C_AMBER;ctx.lineWidth=2;for(let i=0;i<2;i++){ctx.beginPath();ctx.moveTo(272+i*13,110);ctx.lineTo(284+i*13,122);ctx.stroke();ctx.beginPath();ctx.moveTo(284+i*13,122);ctx.lineTo(278+i*13,120);ctx.moveTo(284+i*13,122);ctx.lineTo(283+i*13,115);ctx.stroke();}
  ctx.strokeStyle=C_INK;ctx.beginPath();ctx.moveTo(440,165);ctx.lineTo(472,146);ctx.stroke();
  gsMeter(ctx,518,138,42,g,tp,reveal,anim,T("المقاومة","Resistance"));
},
38(ctx,w,h,anim,g,tp,reveal){ // transistor: IC = beta x IB
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("ترانزستور β = "+P.beta+" وتيار قاعدته "+P.ib+" مللي أمبير — تيار المجمّع؟","A transistor with β = "+P.beta+" and base current "+P.ib+" mA — the collector current?"):T("ترانزستور β = 100 وتيار قاعدته 0.2 مللي أمبير — تيار المجمّع؟","A transistor with β = 100 and base current 0.2 mA — the collector current?"));
  ctx.fillStyle="#22303a";ctx.fillRect(52,84,48,30);gsTxt(ctx,T("بطارية","Battery"),76,132,{s:10});
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(100,99);ctx.lineTo(196,99);ctx.stroke();
  ctx.strokeStyle=C_RED;ctx.lineWidth=2.5;ctx.beginPath();let zx=130;ctx.moveTo(zx,99);for(let i=0;i<4;i++){ctx.lineTo(zx+8,99+(i%2?9:-9));zx+=16;}ctx.lineTo(zx,99);ctx.stroke();
  gsTxt(ctx,"IB = "+(P?P.ib:0.2)+" mA",150,74,{s:11,c:C_RED});
  ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(268,112,30,0,7);ctx.stroke();
  ctx.beginPath();ctx.moveTo(238,112);ctx.lineTo(258,112);ctx.moveTo(258,92);ctx.lineTo(284,74);ctx.moveTo(258,132);ctx.lineTo(284,150);ctx.stroke();
  gsTxt(ctx,"β = "+(P?P.beta:100),268,168,{b:1,s:12});
  ctx.beginPath();ctx.moveTo(284,74);ctx.lineTo(380,74);ctx.lineTo(380,66);ctx.moveTo(238,112);ctx.lineTo(120,112);ctx.lineTo(120,196);ctx.lineTo(430,196);ctx.stroke();
  gsMeter(ctx,452,74,40,g,tp,reveal,anim,T("تيار المجمّع IC","Collector current IC"));
},
40(ctx,w,h,anim,g,tp,reveal){ // Malus: polarizer at 45 degrees
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("ضوء مستقطب عدى من مرشح مدوّر "+P.deg+"° — كام في المية هينفذ؟ (مالوس)","Polarized light through a filter rotated "+P.deg+"° — what percentage gets through? (Malus)"):T("ضوء مستقطب عدى من مرشح مدوّر ٤٥° — كام في المية هينفذ؟ (مالوس)","Polarized light through a filter rotated 45° — what percentage gets through? (Malus)"));
  ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(52,112,17,0,7);ctx.fill();gsTxt(ctx,T("مصدر","Source"),52,150,{s:10});
  ctx.strokeStyle="rgba(224,138,0,.75)";ctx.lineWidth=2.5;ctx.beginPath();for(let x=0;x<110;x+=6){const y=112+Math.sin(x/9)*8;x===0?ctx.moveTo(76+x,y):ctx.lineTo(76+x,y);}ctx.stroke();
  const pol=(x,deg)=>{ctx.save();ctx.translate(x,112);ctx.fillStyle="rgba(29,111,209,.16)";ctx.beginPath();ctx.arc(0,0,42,0,7);ctx.fill();ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;ctx.stroke();ctx.rotate(deg);ctx.lineWidth=1.6;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*11,-38);ctx.lineTo(i*11,38);ctx.stroke();}ctx.restore();};
  pol(232,0);pol(368,(P?P.deg:45)*Math.PI/180);
  gsTxt(ctx,T("مستقطِب أول","First polarizer"),232,180,{s:10});gsTxt(ctx,P?T("مدوّر "+P.deg+"°","Rotated "+P.deg+"°"):T("مدوّر ٤٥°","Rotated 45°"),368,180,{s:10});
  const bright=reveal?tp*anim:(g!=null?g*.8:.1);
  ctx.fillStyle="rgba(245,197,66,"+bright+")";ctx.fillRect(492,62,72,100);ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(492,62,72,100);
  if(!reveal&&g!=null)gsGhost(ctx,()=>{ctx.strokeRect(488,58,80,108);});
  gsTxt(ctx,T("الشاشة","Screen"),528,180,{s:10});
},
43(ctx,w,h,anim,g,tp,reveal){ // binding energy curve, Fe-56 at the peak
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("منحنى طاقة الربط لكل نيوكليون — "+P.nucAr+" مشار إليها على المنحنى. قيمتها؟","The binding-energy-per-nucleon curve — "+P.nucEn+" is marked on the curve. Its value?"):T("منحنى طاقة الربط لكل نيوكليون — الحديد-56 عند القمة. قيمته؟","The binding-energy-per-nucleon curve — iron-56 sits at the peak. Its value?"));
  const ax=90,ay=188,aw=470,ah=128;
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax+aw,ay);ctx.moveTo(ax,ay);ctx.lineTo(ax,ay-ah);ctx.stroke();
  gsTxt(ctx,T("الكتلة العددية","Mass number"),ax+aw-30,ay+18,{s:10});gsTxt(ctx,"MeV",ax+16,ay-ah-4,{s:10});
  const pts=[[.02,.12],[.1,.55],[.2,.78],[.3,.92],[.38,1],[.5,.97],[.7,.9],[1,.8]];
  ctx.strokeStyle=C_TEAL;ctx.lineWidth=3;ctx.beginPath();pts.forEach((p,i)=>{const x=ax+p[0]*aw,y=ay-p[1]*ah;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);});ctx.stroke();
  const feX=P?ax+P.a*aw:ax+.38*aw,feY=ay-ah;
  ctx.fillStyle=C_INK;(P?[[.1,.55,"He"],[P.a,tp,P.nucEn],[.92,.83,"U"]]:[[.1,.55,"He"],[.38,1,"Fe-56"],[.92,.83,"U"]]).forEach(m=>{ctx.beginPath();ctx.arc(ax+m[0]*aw,ay-m[1]*ah,4.5,0,7);ctx.fill();gsTxt(ctx,m[2],ax+m[0]*aw,ay-m[1]*ah-12,{s:11,b:1});});
  const hline=(frac,col,dash)=>{const y=ay-frac*ah;ctx.save();if(dash)ctx.setLineDash([6,5]);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,y);ctx.lineTo(feX,y);ctx.stroke();ctx.restore();};
  if(!reveal&&g!=null)hline(g,C_BLUE,true);
  if(reveal)hline(tp*anim,C_GOOD,false);
},
44(ctx,w,h,anim,g,tp,reveal){ // gamma through thin lead
  gsCap(ctx,w,window.__altPaint?T("أشعة جاما بتعدي من لوح رصاص "+window.__altPaint.mm+" مم — كام في المية هيوصل للكاشف؟","Gamma rays crossing a "+window.__altPaint.mm+" mm lead plate — what percentage reaches the detector?"):T("أشعة جاما بتعدي من لوح رصاص رفيع — كام في المية هيوصل للكاشف؟","Gamma rays crossing a thin lead plate — what percentage reaches the detector?"));
  ctx.fillStyle="#46525a";ctx.fillRect(52,78,58,74);ctx.fillStyle=C_AMBER;ctx.font="bold 26px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText("☢",81,124);
  gsTxt(ctx,T("مصدر جاما","Gamma source"),81,172,{s:11});
  const P=window.__altPaint||null;const LW=P?8+2*P.mm:20,plateR=302+LW;
  ctx.fillStyle="#5b6d77";ctx.fillRect(300,44,LW,150);ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(300,44,LW,150);gsTxt(ctx,P?T("رصاص "+P.mm+" مم","Lead "+P.mm+" mm"):T("رصاص رفيع","Thin lead"),300+LW/2,214,{s:11});
  const ray=(y,pass,col,dash)=>{ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();for(let x=0;x<=184;x+=8){const yy=y+Math.sin(x/10)*5;x===0?ctx.moveTo(112+x,yy):ctx.lineTo(112+x,yy);}ctx.stroke();if(pass){ctx.beginPath();for(let x=0;x<=150;x+=8){const yy=y+Math.sin(x/10)*5;x===0?ctx.moveTo(plateR+x,yy):ctx.lineTo(plateR+x,yy);}ctx.stroke();}ctx.restore();};
  const rows=[70,100,130,160,186];
  rows.forEach(y=>ray(y,false,C_AMBER,false));
  const passN=reveal?Math.round(tp*5):(g!=null?Math.round(g*5):-1);
  rows.forEach((y,i)=>{if(i<passN)ray(y,true,reveal?C_TEAL:C_BLUE,!reveal);});
  ctx.fillStyle="#22303a";ctx.fillRect(486,74,84,84);gsTxt(ctx,reveal?T("وصل!","Detected!"):(LANG==="en"?"?":"؟"),528,124,{b:1,s:15,c:"#7fd4ff"});gsTxt(ctx,T("كاشف","Detector"),528,178,{s:11});
},
47(ctx,w,h,anim,g,tp,reveal){ // laser spot after 100 m
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("شعاع ليزر سافر "+P.dist+" متر — قطر بقعته على الشاشة بقى قد إيه؟","A laser beam travelled "+P.dist+" metres — how wide is its spot on the screen now?"):T("شعاع ليزر سافر ١٠٠ متر — قطر بقعته على الشاشة بقى قد إيه؟","A laser beam travelled 100 metres — how wide is its spot on the screen now?"));
  ctx.fillStyle="#46525a";ctx.fillRect(46,94,72,40);ctx.fillStyle=C_RED;ctx.fillRect(112,106,10,16);gsTxt(ctx,T("ليزر","Laser"),82,156,{s:11});
  const spread=P?.16*P.div:.16;
  ctx.strokeStyle="rgba(211,56,44,.75)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(122,114);ctx.lineTo(548,114-170*spread);ctx.moveTo(122,114);ctx.lineTo(548,114+170*spread);ctx.stroke();
  ctx.fillStyle="rgba(211,56,44,.1)";ctx.beginPath();ctx.moveTo(122,114);ctx.lineTo(548,114-170*spread);ctx.lineTo(548,114+170*spread);ctx.closePath();ctx.fill();
  gsTxt(ctx,(P?P.dist:100)+" m",330,196,{s:12});
  ctx.fillStyle="#ece5cf";ctx.fillRect(548,44,14,140);ctx.strokeStyle=C_INK;ctx.strokeRect(548,44,14,140);
  const spot=(frac,col,dash)=>{const r=3+frac*30;ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.fillStyle="rgba(211,56,44,.35)";ctx.beginPath();ctx.ellipse(555,114,7,r,0,0,7);if(!dash)ctx.fill();ctx.lineWidth=2;ctx.stroke();ctx.restore();};
  if(!reveal&&g!=null)spot(g,C_BLUE,true);
  if(reveal)spot(tp*anim,C_RED,false);
  gsTxt(ctx,T("الشاشة","Screen"),555,204,{s:10});
},
48(ctx,w,h,anim,g,tp,reveal){ // optical fibre critical angle
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("ليف ضوئي: قلب "+NV(P.n1,2)+" وغلاف "+NV(P.n2,2)+" — الزاوية الحرجة للانعكاس الكلي؟","An optical fibre: core "+P.n1+", cladding "+P.n2+" — the critical angle for total internal reflection?"):T("ليف ضوئي: قلب ١٫٤٨ وغلاف ١٫٤٦ — الزاوية الحرجة للانعكاس الكلي؟","An optical fibre: core 1.48, cladding 1.46 — the critical angle for total internal reflection?"));
  ctx.fillStyle="rgba(125,147,158,.35)";ctx.fillRect(46,84,548,66);
  ctx.fillStyle="rgba(127,212,255,.35)";ctx.fillRect(46,100,548,34);
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.strokeRect(46,84,548,66);ctx.beginPath();ctx.moveTo(46,100);ctx.lineTo(594,100);ctx.moveTo(46,134);ctx.lineTo(594,134);ctx.stroke();
  gsTxt(ctx,P?T("غلاف "+NV(P.n2,2),"Cladding "+P.n2):T("غلاف ١٫٤٦","Cladding 1.46"),110,76,{s:10});gsTxt(ctx,P?T("قلب "+NV(P.n1,2),"Core "+P.n1):T("قلب ١٫٤٨","Core 1.48"),110,121,{s:10});
  ctx.strokeStyle=C_RED;ctx.lineWidth=2.5;ctx.beginPath();let x=52,y=117,up=false;ctx.moveTo(x,y);while(x<560){x+=54;y=up?134:100;up=!up;ctx.lineTo(x,y);}ctx.stroke();
  const ix=470,iy=168;
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(ix,iy,44,0,7);ctx.stroke();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(ix,iy,43,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(ix-40,iy);ctx.lineTo(ix+40,iy);ctx.stroke();gsTxt(ctx,T("حدّ القلب والغلاف","Core–cladding boundary"),ix,iy+62,{s:10});
  ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(ix,iy-40);ctx.lineTo(ix,iy+16);ctx.stroke();ctx.setLineDash([]);gsTxt(ctx,T("العمودي","Normal"),ix+22,iy-30,{s:9});
  const rayA=(frac,col,dash)=>{const a=frac*Math.PI/2;ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(ix,iy);ctx.lineTo(ix-Math.sin(a)*38,iy-Math.cos(a)*38);ctx.stroke();ctx.restore();};
  if(!reveal&&g!=null)rayA(g,C_BLUE,true);
  if(reveal)rayA(tp,C_RED,false);
},
50(ctx,w,h,anim,g,tp,reveal){ // galvanometer: coil between magnet poles
  gsCap(ctx,w,T("تيار صغير جدًا في ملف بين قطبي مغناطيس — مؤشر الجلفانومتر هينحرف قد إيه؟","A tiny current in a coil between magnet poles — how far will the galvanometer needle deflect?"));
  ctx.fillStyle=C_RED;ctx.fillRect(196,36,66,44);gsTxt(ctx,"N",229,66,{b:1,s:16,c:"#fff"});
  ctx.fillStyle=C_BLUE;ctx.fillRect(378,36,66,44);gsTxt(ctx,"S",411,66,{b:1,s:16,c:"#fff"});
  ctx.strokeStyle="rgba(125,147,158,.5)";ctx.lineWidth=1.5;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(262,44+i*10);ctx.lineTo(378,44+i*10);ctx.stroke();}
  const coil=(frac,col,dash)=>{ctx.save();ctx.translate(320,86);ctx.rotate((frac-.5)*.5);if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.strokeRect(-34,-6,68,58);ctx.restore();};
  coil(.5,"#b87333",false);
  if(!reveal&&g!=null)coil(g,C_BLUE,true);
  if(reveal)coil(.5+(tp-.5)*anim,C_TEAL,false);
  ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(320,196,120,Math.PI*1.15,Math.PI*1.85);ctx.stroke();
  for(let i=0;i<=6;i++){const a=Math.PI*1.15+i*(Math.PI*.7)/6;ctx.beginPath();ctx.moveTo(320+Math.cos(a)*112,196+Math.sin(a)*112);ctx.lineTo(320+Math.cos(a)*120,196+Math.sin(a)*120);ctx.stroke();}
  const needle=(frac,col,dash)=>{const a=Math.PI*1.5+(frac-.5)*Math.PI*.7;ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(320,196);ctx.lineTo(320+Math.cos(a)*104,196+Math.sin(a)*104);ctx.stroke();ctx.restore();};
  needle(.5,C_RED,false);
  if(!reveal&&g!=null)needle(g,C_BLUE,true);
  if(reveal)needle(.5+(tp-.5)*anim,C_RED,false);
  ctx.fillStyle=C_INK;ctx.beginPath();ctx.arc(320,196,5,0,7);ctx.fill();
},
56(ctx,w,h,anim,g,tp,reveal){ // Meissner: field inside the superconductor
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?(P.below?T("موصل فائق اتبرّد تحت حرارته الحرجة جوه مجال مغناطيسي — المجال جواه؟","A superconductor cooled below its critical temperature inside a magnetic field — the field inside it?"):T("مادة فائقة التوصيل لسه أسخن من حرارتها الحرجة جوه مجال مغناطيسي — المجال جواها؟","A superconductor still above its critical temperature inside a magnetic field — the field inside it?")):T("موصل فائق اتبرّد تحت حرارته الحرجة جوه مجال مغناطيسي — المجال جواه؟","A superconductor cooled below its critical temperature inside a magnetic field — the field inside it?"));
  ctx.fillStyle=C_RED;ctx.fillRect(258,26,60,34);ctx.fillStyle=C_BLUE;ctx.fillRect(318,26,60,34);
  gsTxt(ctx,"N",288,50,{b:1,s:14,c:"#fff"});gsTxt(ctx,"S",348,50,{b:1,s:14,c:"#fff"});
  ctx.strokeStyle="rgba(29,111,209,.55)";ctx.lineWidth=2;
  for(let i=-2;i<=2;i++){const off=i*36;ctx.beginPath();ctx.moveTo(318+off*.4,60);ctx.bezierCurveTo(318+off*1.7,96,318+off*1.7,120,318+off*.9,132);ctx.stroke();ctx.beginPath();ctx.moveTo(318+off*.9,182);ctx.lineTo(318+off*.9,204);ctx.stroke();}
  ctx.fillStyle="rgba(127,212,255,.5)";ctx.beginPath();ctx.moveTo(222,132);ctx.lineTo(414,132);ctx.lineTo(428,182);ctx.lineTo(208,182);ctx.closePath();ctx.fill();ctx.strokeStyle=C_INK;ctx.lineWidth=2;ctx.stroke();
  gsTxt(ctx,P?((LANG==="en"?P.matEn:P.matAr)+(P.below?T(" — أبرد من Tc"," — below Tc"):T(" — أسخن من Tc"," — above Tc"))):T("موصل فائق — أبرد من Tc","Superconductor — below Tc"),318,168,{b:1,s:12});
  gsTxt(ctx,"❄",240,152,{s:14});gsTxt(ctx,"❄",392,152,{s:14});
  if(!reveal&&g!=null&&g>.04)gsGhost(ctx,()=>{const n=Math.max(1,Math.round(g*4));for(let i=0;i<n;i++){const x=262+i*36;ctx.beginPath();ctx.moveTo(x,136);ctx.lineTo(x,178);ctx.stroke();}});
  if(reveal&&tp>.04){ctx.strokeStyle="rgba(29,111,209,.5)";for(let i=0;i<Math.max(1,Math.round(tp*4));i++){const x=280+i*36;ctx.beginPath();ctx.moveTo(x,136);ctx.lineTo(x,178);ctx.stroke();}}
  gsTxt(ctx,T("خطوط المجال بتنحني حوالين الموصل — وجواه؟","The field lines bend around the block — and inside it?"),318,222,{s:11});
},
58(ctx,w,h,anim,g,tp,reveal){ // gold nanoparticles: absorption peak
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("محلول جسيمات ذهب نانوية ("+P.d+" نانومتر) — لونه أحمر ياقوتي. بيمتص أي لون بقوة؟","A gold-nanoparticle solution ("+P.d+" nm) — ruby red. Which colour does it absorb strongly?"):T("محلول جسيمات ذهب نانوية (٢٠ نانومتر) — لونه أحمر ياقوتي. بيمتص أي لون بقوة؟","A gold-nanoparticle solution (20 nm) — ruby red. Which colour does it absorb strongly?"));
  const sx=110,sw=420,sy=36;
  const grad=ctx.createLinearGradient(sx,0,sx+sw,0);["#7a4fd0","#1d6fd1","#3fae5a","#f5c542","#e08a00","#e0483c"].forEach((c,i,a)=>grad.addColorStop(i/(a.length-1),c));
  ctx.fillStyle=grad;ctx.fillRect(sx,sy,sw,16);ctx.strokeStyle=C_INK;ctx.strokeRect(sx,sy,sw,16);
  gsTxt(ctx,T("الطيف المرئي","Visible spectrum"),sx+sw/2,sy-8,{s:10});
  const dip=(frac,col,dash)=>{const x=sx+frac*sw;ctx.save();if(dash)ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x-9,sy);ctx.lineTo(x,sy+15);ctx.lineTo(x+9,sy);ctx.stroke();ctx.restore();};
  if(!reveal&&g!=null)dip(g,C_BLUE,true);
  if(reveal)dip(tp,C_INK,false);
  ctx.strokeStyle=C_INK;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(238,96);ctx.lineTo(402,96);ctx.lineTo(388,186);ctx.lineTo(252,186);ctx.closePath();ctx.stroke();
  ctx.fillStyle="rgba(176,32,52,.65)";ctx.fillRect(254,120,132,62);
  ctx.strokeStyle=P?("hsl("+Math.round((1-tp)*270)+",75%,42%)"):"rgba(63,174,90,.9)";ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(120,140);ctx.lineTo(252,140);ctx.stroke();
  ctx.strokeStyle=P?("hsla("+Math.round((1-tp)*270)+",75%,42%,.25)"):"rgba(63,174,90,.25)";ctx.beginPath();ctx.moveTo(388,140);ctx.lineTo(470,140);ctx.stroke();
  gsTxt(ctx,P?T("الشعاع الممتص بيتوهن جوه المحلول","The absorbed beam fading inside the solution"):T("شعاع أخضر بيتوهن جوه المحلول","A green beam fading inside the solution"),320,208,{s:11});
},
60(ctx,w,h,anim,g,tp,reveal){ // entanglement: correlation of paired measurements
  const P=window.__altPaint||null;
  gsCap(ctx,w,P?T("زوج فوتونات متشابك — بنقيس الاتنين باتجاهين بينهما "+P.ang+"°. النتيجتين هيتفقوا كام مرة؟","An entangled photon pair — both measured along directions "+P.ang+"° apart. How often will the results agree?"):T("زوج فوتونات متشابك — بنقيس الاتنين بنفس الاتجاه. النتيجتين هيتفقوا كام مرة؟","An entangled photon pair — both measured in the same direction. How often will the results agree?"));
  ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.moveTo(320,74);ctx.lineTo(338,96);ctx.lineTo(320,118);ctx.lineTo(302,96);ctx.closePath();ctx.fill();gsTxt(ctx,T("مصدر التشابك","Entanglement source"),320,140,{s:10});
  const wv=(x0,x1,y,col)=>{ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();for(let x=0;x<=x1-x0;x+=6){const yy=y+Math.sin(x/11)*7;x===0?ctx.moveTo(x0+x,yy):ctx.lineTo(x0+x,yy);}ctx.stroke();};
  wv(150,296,96,C_TEAL);wv(344,490,96,C_TEAL);
  const det=(x,rot)=>{ctx.fillStyle="rgba(29,111,209,.16)";ctx.beginPath();ctx.arc(x,96,30,0,7);ctx.fill();ctx.strokeStyle=C_BLUE;ctx.lineWidth=2;ctx.stroke();ctx.save();ctx.translate(x,96);ctx.rotate(rot||0);for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*9,-26);ctx.lineTo(i*9,26);ctx.stroke();}ctx.restore();};
  det(118,0);det(522,P?P.ang*Math.PI/180:0);gsTxt(ctx,T("كاشف أ","Detector A"),118,148,{s:10});gsTxt(ctx,T("كاشف ب","Detector B"),522,148,{s:10});
  const row=(frac,col,dash)=>{const match=Math.round(frac*10);for(let i=0;i<10;i++){const x=170+i*32;const same=i<match;ctx.save();if(dash)ctx.setLineDash([4,3]);ctx.fillStyle=same?col:"#c9ccd1";ctx.beginPath();ctx.arc(x,192,8,0,7);ctx.fill();ctx.fillStyle=same?col:C_RED;ctx.beginPath();ctx.arc(x+13,192,8,0,7);ctx.fill();ctx.restore();}};
  gsTxt(ctx,T("١٠ قياسات: كل زوج نقطتين","10 measurements: each pair is two dots"),320,168,{s:10});
  if(!reveal&&g!=null)row(g,C_BLUE,true);
  else if(reveal)row(tp*anim,C_TEAL,false);
  else{ctx.fillStyle=C_INK;for(let i=0;i<10;i++){gsTxt(ctx,"؟",170+i*32+6,198,{s:12});}}
}
};
const _drawSceneGsPrev=drawScene;
drawScene=function(exp,ctx,w,h,anim,guessPct,truePct,reveal){
  const P=(exp&&exp.scene==="generic")?GSCENE_PAINT[exp.n]:null;
  if(P){
    ctx.clearRect(0,0,w,h);
    /* the painter runs inside its own save/restore, restored in a finally:
       a painter that throws mid-draw can never leak canvas state (a pending
       transform, dash or alpha) into the axis or into the next frame */
    ctx.save();try{P(ctx,w,h,anim,guessPct,truePct,reveal,exp);}catch(e){}finally{ctx.restore();}
    drawAxis(ctx,w,h,exp.min,exp.max,exp.unit,guessPct,reveal?truePct:null);
    return;
  }
  return _drawSceneGsPrev(exp,ctx,w,h,anim,guessPct,truePct,reveal);
};
