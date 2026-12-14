
"use strict";
/* ============================================================
   LAB ENGINE v1 (Phase 1): descriptor-driven hands-on benches.
   A lab is DATA (an entry in LAB_DEFS) plus registered parts:
   a scene renderer (LAB_SCENES) and instruments (LAB_INSTRUMENTS).
   The engine renders the bench into the existing lab stage:
   scene area, instrument area, controls, record button, then a
   table and graph section that grows with the learner's own
   readings. Completion flows through the existing completeExp,
   so XP, progress and daily rewards behave exactly as before.
   ============================================================ */

/* ---------- Instrument kit v1 (registry, built to grow) ---------- */
/* Perfection-pass drawing helpers: a slotted screw head, a mirror-strip
   arc and a glass-reflection crescent for the analog dials. Angles are
   measured from the top of the dial, clockwise, as in the meter kit. */
function ppScrew(x,y){return `<g><circle class="pp-screw" cx="${x}" cy="${y}" r="2.6"/><line class="pp-screwslot" x1="${(x-1.8).toFixed(1)}" y1="${y}" x2="${(x+1.8).toFixed(1)}" y2="${y}"/></g>`;}
function ppArc(cx,cy,r,a0,a1){const p=a=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];const st=p(a0),en=p(a1);return `M ${st[0].toFixed(1)} ${st[1].toFixed(1)} A ${r} ${r} 0 ${(a1-a0)>180?1:0} 1 ${en[0].toFixed(1)} ${en[1].toFixed(1)}`;}
function ppGlassArc(cx,cy){return `M ${(cx-80).toFixed(1)} ${(cy-56).toFixed(1)} Q ${(cx-22).toFixed(1)} ${(cy-98).toFixed(1)} ${(cx+34).toFixed(1)} ${(cy-76).toFixed(1)} Q ${(cx-24).toFixed(1)} ${(cy-66).toFixed(1)} ${(cx-80).toFixed(1)} ${(cy-56).toFixed(1)} Z`;}
const LAB_INSTRUMENTS={
  /* Stopwatch: operated entirely by the learner's own taps. It runs on
     real elapsed time (performance.now) and displays centiseconds.
     The bench animation loop calls update() to repaint the display. */
  stopwatch(){
    let running=false,t0=0,acc=0;
    const el=document.createElement("div");el.className="lab-sw";
    el.innerHTML=`<div class="lab-sw-disp" dir="ltr">00:00.00</div>
      <div class="lab-sw-btns">
        <button type="button" class="btn primary lab-sw-main"></button>
        <button type="button" class="btn lab-sw-reset"></button>
      </div>`;
    const disp=el.querySelector(".lab-sw-disp");
    const main=el.querySelector(".lab-sw-main");
    const rst=el.querySelector(".lab-sw-reset");
    const labels=()=>{main.textContent=running?T("إيقاف","Stop"):T("ابدأ","Start");rst.textContent=T("تصفير","Reset");};
    const fmt=ms=>{const cs=Math.max(0,Math.floor(ms/10));const m=Math.floor(cs/6000),s=Math.floor(cs/100)%60,c=cs%100;
      return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")+"."+String(c).padStart(2,"0");};
    const val=()=>running?acc+(performance.now()-t0):acc;
    const paint=()=>{disp.textContent=fmt(val());};
    main.onclick=()=>{if(running){acc+=performance.now()-t0;running=false;}else{t0=performance.now();running=true;}labels();paint();};
    rst.onclick=()=>{running=false;acc=0;labels();paint();};
    labels();paint();
    return {el,update:paint,value:()=>val()/1000,isRunning:()=>running,
      reset(){running=false;acc=0;labels();paint();}};
  },
  /* Scaled stopwatch: the same hand-operated stopwatch, but its display
     and its value() run on EXPERIMENT time, which advances factor times
     faster than real time. Benches whose model runs on a compressed
     time scale use it so the learner reads experiment time directly
     from the instrument. start() and stop() let the bench drive the
     same clock the learner sees. */
  stopwatchScaled(factor){
    let running=false,t0=0,acc=0;
    const el=document.createElement("div");el.className="lab-sw";
    el.innerHTML=`<div class="lab-sw-disp" dir="ltr">00:00.0</div>
      <div class="lab-sw-btns">
        <button type="button" class="btn primary lab-sw-main"></button>
        <button type="button" class="btn lab-sw-reset"></button>
      </div>`;
    const disp=el.querySelector(".lab-sw-disp");
    const main=el.querySelector(".lab-sw-main");
    const rst=el.querySelector(".lab-sw-reset");
    const labels=()=>{main.textContent=running?T("إيقاف","Stop"):T("ابدأ","Start");rst.textContent=T("تصفير","Reset");};
    /* Display rounding is done ONCE, in tenths, before the
       string is built: the shipped formatter padded the seconds
       by hand from the UNROUNDED value and then appended
       s.toFixed(1), so for s in [9.95, 10) the rounded text was
       already "10.0" while the hand pad still fired, printing
       "00:010.0" (and "00:60.0" for s in [59.95, 60)). Building
       minutes and seconds from the single rounded tenth count
       makes both rollovers exact. value() is untouched, so no
       bench's timing or gating changes. */
    const fmt=ms=>{const t10=Math.max(0,Math.round(ms*factor/100));const m=Math.floor(t10/600),st=t10-m*600;
      return String(m).padStart(2,"0")+":"+String(Math.floor(st/10)).padStart(2,"0")+"."+(st%10);};
    const valMs=()=>running?acc+(performance.now()-t0):acc;
    const paint=()=>{disp.textContent=fmt(valMs());};
    const start=()=>{if(!running){t0=performance.now();running=true;labels();paint();}};
    const stop=()=>{if(running){acc+=performance.now()-t0;running=false;labels();paint();}};
    main.onclick=()=>{if(running)stop();else start();};
    rst.onclick=()=>{running=false;acc=0;labels();paint();};
    labels();paint();
    return {el,update:paint,value:()=>valMs()*factor/1000,isRunning:()=>running,start,stop,
      reset(){running=false;acc=0;labels();paint();}};
  },
  /* Ruler: an SVG graduated scale drawn against the measured object, so
     lengths are set and read against real graduations.
     opts: x, y0 (pixel row of the zero mark), pxPerM, maxM, minorM
     (the smallest graduation, in metres). Returns an SVG group string. */
  ruler(o){
    const steps=Math.round(o.maxM/o.minorM);
    let s=`<g class="lab-ruler"><rect x="${o.x}" y="${o.y0}" width="16" height="${(o.maxM*o.pxPerM).toFixed(1)}" rx="2"/>`;
    for(let i=0;i<=steps;i++){
      const v=i*o.minorM,y=o.y0+v*o.pxPerM;
      const half=Math.abs(v*2-Math.round(v*2))<1e-9, tenth=Math.abs(v*10-Math.round(v*10))<1e-9;
      const len=half?14:(tenth?10:6);
      s+=`<line x1="${o.x+16}" y1="${y.toFixed(1)}" x2="${o.x+16-len}" y2="${y.toFixed(1)}"/>`;
      if(half)s+=`<text x="${o.x-5}" y="${(y+4).toFixed(1)}" text-anchor="end">${v.toFixed(1)}</text>`;
    }
    return s+"</g>";
  },
  /* Ruler and bar: a metal bar lying on a horizontal millimetre ruler.
     The bar starts exactly at the zero mark; its far edge sits exactly on
     the true value's graduation (whole millimetres, LC = 1 mm). */
  rulerBar(v){
    const X0=24,px=2.2;let ticks="";
    for(let m=0;m<=150;m++){
      const x=X0+m*px,len=m%10===0?16:(m%5===0?11:6);
      ticks+=`<line class="${m%10===0?"ins-tick-l":"ins-tick"}" x1="${x.toFixed(1)}" y1="94" x2="${x.toFixed(1)}" y2="${94+len}"/>`;
      if(m%10===0)ticks+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="140" text-anchor="middle">${m/10}</text>`;
    }
    return `<svg viewBox="0 0 360 168" role="img" aria-label="${T("قضيب معدني على مسطرة مدرجة","A metal bar on a graduated ruler")}">
    <rect class="pp-bench" x="0" y="146" width="360" height="7"/>
    <rect class="pp-benchfront" x="0" y="153" width="360" height="15"/>
    <rect class="ins-obj" x="${X0}" y="58" width="${(v*px).toFixed(1)}" height="36"/>
    <rect class="pp-shade" x="${X0}" y="58" width="${(v*px).toFixed(1)}" height="9"/>
    <rect class="pp-shade-d" x="${X0}" y="86" width="${(v*px).toFixed(1)}" height="8"/>
    <rect class="ins-plate" x="14" y="94" width="342" height="30"/>
    <rect class="pp-shade" x="14" y="94" width="342" height="6"/>
    ${ticks}
    ${ppScrew(21,116)}${ppScrew(349,116)}
    <text class="ins-lc" x="180" y="165" text-anchor="middle">LC = 1 mm</text>
  </svg>`;
  },
  /* Dial balance: a 0 to 500 g dial over a 270 degree arc. Minor ticks
     every 5 g (the least count, stated on the dial), numbered every 50 g.
     The needle stops exactly on the true value's tick. */
  balance(v){
    const cx=180,cy=162,R=90;
    const pt=(val,r)=>{const a=(-135+270*val/500)*Math.PI/180;return [cx+r*Math.sin(a),cy-r*Math.cos(a)];};
    let s="";
    for(let g=0;g<=500;g+=5){
      const major=g%50===0,mid=g%25===0;
      const p1=pt(g,R-3),p2=pt(g,R-(major?21:(mid?15:10)));
      s+=`<line class="${major?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
      if(major){const pn=pt(g,R-38);s+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle">${g}</text>`;}
    }
    const nd=pt(v,R-24);
    return `<svg viewBox="0 0 360 280" role="img" aria-label="${T("ميزان قرصي عليه جسم","A dial balance with an object on its pan")}">
    <rect class="pp-bench" x="20" y="266" width="320" height="7"/>
    <rect class="pp-benchfront" x="20" y="273" width="320" height="7"/>
    <rect class="pp-cab" x="78" y="60" width="204" height="206" rx="16"/>
    <rect class="ins-metal" x="172" y="36" width="16" height="38"/>
    <path class="ins-plate" d="M116 36 Q180 54 244 36 L244 27 Q180 43 116 27 Z"/>
    <rect class="ins-obj" x="152" y="6" width="56" height="22" rx="3"/>
    <rect class="pp-shade" x="152" y="6" width="56" height="6" rx="3"/>
    <circle class="ins-face" cx="${cx}" cy="${cy}" r="${R}"/>
    <path class="pp-glass" d="M 128 122 Q 158 92 196 104 Q 160 110 128 122 Z"/>
    ${s}
    ${ppScrew(92,74)}${ppScrew(268,74)}${ppScrew(92,252)}${ppScrew(268,252)}
    <text class="ins-unit" x="${cx}" y="${cy-42}" text-anchor="middle">g</text>
    <line class="ins-needle" x1="${cx}" y1="${cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}"/>
    <circle class="ins-hub" cx="${cx}" cy="${cy}" r="6"/>
    <text class="ins-lc" x="${cx}" y="${cy+58}" text-anchor="middle">LC = 5 g</text>
    <rect class="ins-stand" x="98" y="254" width="164" height="12" rx="4"/>
  </svg>`;
  },
  /* Liquid-in-glass thermometer standing in a beaker of liquid. Scale
     from -10 to 110 degrees, minor ticks every 1 degree (the least
     count, stated on the instrument). The top of the red column sits
     exactly on the true value's tick. */
  thermometer(v){
    const yOf=t=>306-(t+10)*(260/120);
    let ticks="";
    for(let t=-10;t<=110;t++){
      const y=yOf(t),len=t%10===0?16:(t%5===0?11:6.5);
      ticks+=`<line class="${t%10===0?"ins-tick-l":"ins-tick"}" x1="159" y1="${y.toFixed(1)}" x2="${(159+len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
      if(t%10===0)ticks+=`<text class="ins-num" x="181" y="${(y+3.5).toFixed(1)}">${t}</text>`;
    }
    return `<svg viewBox="0 0 300 384" role="img" aria-label="${T("ترمومتر زجاجي في كأس به سائل","A glass thermometer standing in a beaker of liquid")}">
    <rect class="pp-bench" x="36" y="360" width="228" height="9"/>
    <rect class="pp-benchfront" x="36" y="369" width="228" height="9"/>
    <path class="ins-water" d="M70 288 L70 346 Q70 356 80 356 L220 356 Q230 356 230 346 L230 288 Z"/>
    <path class="ins-glass" d="M66 234 L66 348 Q66 360 78 360 L222 360 Q234 360 234 348 L234 234"/>
    <rect class="pp-glass" x="76" y="244" width="10" height="100" rx="5"/>
    <rect class="ins-plate" x="112" y="34" width="92" height="284" rx="8"/>
    <rect class="pp-shade" x="112" y="34" width="92" height="10" rx="5"/>
    ${ppScrew(124,52)}${ppScrew(124,302)}
    <rect class="ins-glass" x="143" y="40" width="14" height="268" rx="7"/>
    <rect class="pp-glass" x="144" y="48" width="2.6" height="238" rx="1.3"/>
    <circle class="ins-glass" cx="150" cy="318" r="17"/>
    <circle class="ins-liquid" cx="150" cy="318" r="11"/>
    <rect class="ins-liquid" x="146.5" y="${yOf(v).toFixed(1)}" width="7" height="${(318-yOf(v)).toFixed(1)}"/>
    ${ticks}
    <text class="ins-unit" x="150" y="22" text-anchor="middle">°C</text>
    <text class="ins-lc" x="150" y="378" text-anchor="middle">LC = 1 °C</text>
  </svg>`;
  },
  /* Vernier caliper: main scale in millimetres (numbered in centimetres)
     with a 20-division vernier, least count 0.05 mm. The block sits
     between the jaw faces; the vernier zero sits at the true value, and
     exactly one vernier line (division k, where the fraction is k times
     0.05 mm) coincides with a main scale line. Nothing is highlighted:
     the learner finds the coinciding line by eye. */
  vernier(v){
    const X0=46,px=4.6,vz=X0+v*px;
    let main="",vern="";
    for(let m=0;m<=64;m++){
      const x=X0+m*px,len=m%10===0?15:(m%5===0?11:8);
      main+=`<line class="${m%10===0?"ins-tick-l":"ins-tick"}" x1="${x.toFixed(1)}" y1="82" x2="${x.toFixed(1)}" y2="${82+len}"/>`;
      if(m%10===0)main+=`<text class="ins-num" x="${x.toFixed(1)}" y="46" text-anchor="middle">${m/10}</text>`;
    }
    for(let j=0;j<=20;j++){
      const x=vz+j*0.95*px,len=j%5===0?14:10;
      vern+=`<line class="${j%5===0?"ins-tick-l":"ins-tick"}" x1="${x.toFixed(1)}" y1="98" x2="${x.toFixed(1)}" y2="${98-len}"/>`;
      if(j%5===0)vern+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="142" text-anchor="middle">${j}</text>`;
    }
    return `<svg viewBox="0 0 360 190" role="img" aria-label="${T("فرجار فيرنير يقيس قطعة صغيرة","A vernier caliper measuring a small block")}">
    <rect class="pp-bench" x="0" y="152" width="360" height="8"/>
    <rect class="pp-benchfront" x="0" y="160" width="360" height="16"/>
    <rect class="ins-plate" x="16" y="54" width="328" height="28"/>
    <rect class="pp-shade" x="16" y="54" width="328" height="7"/>
    ${main}
    <rect class="ins-slider" x="${(vz-8).toFixed(1)}" y="98" width="${(19*px+18).toFixed(1)}" height="30"/>
    <rect class="pp-shade-d" x="${(vz-8).toFixed(1)}" y="121" width="${(19*px+18).toFixed(1)}" height="7"/>
    <rect class="ins-metal" x="${(vz+19*px-4).toFixed(1)}" y="90" width="13" height="44" rx="3"/>
    <line class="pp-knurl" x1="${(vz+19*px-0.5).toFixed(1)}" y1="93" x2="${(vz+19*px-0.5).toFixed(1)}" y2="131"/>
    <line class="pp-knurl" x1="${(vz+19*px+3.5).toFixed(1)}" y1="93" x2="${(vz+19*px+3.5).toFixed(1)}" y2="131"/>
    <g><circle class="pp-screw" cx="${(vz+12).toFixed(1)}" cy="113" r="2.6"/><line class="pp-screwslot" x1="${(vz+10.2).toFixed(1)}" y1="113" x2="${(vz+13.8).toFixed(1)}" y2="113"/></g>
    <rect class="ins-metal" x="28" y="54" width="18" height="98"/>
    <rect class="pp-shade" x="28" y="54" width="6" height="98"/>
    <rect class="ins-metal" x="${vz.toFixed(1)}" y="98" width="16" height="54"/>
    <rect class="pp-shade" x="${vz.toFixed(1)}" y="98" width="5" height="54"/>
    <rect class="ins-obj" x="${X0}" y="106" width="${(v*px).toFixed(1)}" height="42"/>
    <rect class="pp-shade" x="${X0}" y="106" width="${(v*px).toFixed(1)}" height="9"/>
    ${vern}
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.05 mm</text>
  </svg>`;
  },
  /* Micrometer screw gauge: sleeve with millimetre marks above the
     datum line and half-millimetre marks below it, thimble with 50
     divisions (least count 0.01 mm, stated on the instrument). The
     thimble edge uncovers exactly the sleeve reading of the true value,
     and the thimble division on the datum line is its hundredths part.
     The sheet sits between the anvil and the spindle tip. */
  micrometer(v,opts){
    const xs=132,px=17,dy=104;
    const exposed=Math.floor(v*2)/2,edge=xs+exposed*px,cur=Math.round((v-exposed)*100),tip=36+v*px;
    let sl="",th="";
    for(let m=0;m<=9;m++){
      const x=xs+m*px;
      if(x<=edge+0.5){sl+=`<line class="ins-tick-l" x1="${x}" y1="${dy}" x2="${x}" y2="${dy-13}"/><text class="ins-num" x="${x}" y="58" text-anchor="middle">${m}</text>`;}
      const xh=xs+(m+0.5)*px;
      if(m<9&&xh<=edge+0.5)sl+=`<line class="ins-tick" x1="${xh.toFixed(1)}" y1="${dy}" x2="${xh.toFixed(1)}" y2="${dy+11}"/>`;
    }
    for(let o=-6;o<=6;o++){
      const d=((cur+o)%50+50)%50,y=dy+o*6.2,len=d%5===0?22:14;
      th+=`<line class="ins-tick" x1="${(edge+3).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(edge+3+len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
      if(d%5===0)th+=`<text class="ins-num-sm" x="${(edge+29).toFixed(1)}" y="${(y+3.5).toFixed(1)}">${d}</text>`;
    }
    /* Optional spindle lock (opts.lock is a boolean): a small lever on a
       bracket under the sleeve, just before the thimble edge. Engaged,
       the lever flips up against the thimble in red and a red wash bands
       the thimble edge; released, it flips down away in teal. Callers
       that pass no opts get the plain instrument, byte for byte. */
    let lockSvg="";
    if(opts&&opts.lock!==undefined){
      const locked=!!opts.lock,lx=(edge-13).toFixed(1),ly=130;
      const col=locked?"var(--red)":"var(--teal)";
      lockSvg=`<rect class="ins-metal" x="${(edge-17).toFixed(1)}" y="116" width="8" height="15"/>
    ${locked?`<rect x="${edge.toFixed(1)}" y="66" width="9" height="76" fill="var(--red)" opacity=".30"/>`:""}
    <g id="microLock" role="button" aria-label="${T("قفل مغزل الميكرومتر: المس الذراع لتحرير القفل أو إقفاله","Micrometer spindle lock: tap the lever to release or engage the lock")}" style="cursor:pointer">
     <circle cx="${lx}" cy="${ly}" r="18" fill="#ffffff" opacity="0"/>
     <g transform="translate(${lx} ${ly}) rotate(${locked?55:-125})">
      <rect x="-3.4" y="-19" width="6.8" height="21" rx="3.4" fill="${col}" stroke="var(--ink)" stroke-width=".8"/>
      <circle cx="0" cy="-19" r="4.8" fill="${col}" stroke="var(--ink)" stroke-width=".8"/>
     </g>
     <circle cx="${lx}" cy="${ly}" r="5" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.2"/>
     <circle cx="${lx}" cy="${ly}" r="1.7" fill="var(--ink)"/>
    </g>`;
    }
    return `<svg viewBox="0 0 360 216" role="img" aria-label="${T("ميكرومتر يقيس سماكة صفيحة معدنية","A micrometer measuring the thickness of a metal sheet")}">
    <path class="ins-frame" d="M27 118 L27 164 Q27 188 51 188 L210 188"/>
    <rect class="ins-metal" x="200" y="120" width="9" height="68"/>
    <rect class="ins-metal" x="20" y="90" width="16" height="28"/>
    <rect class="ins-obj" x="36" y="92" width="${(v*px).toFixed(1)}" height="24"/>
    <rect class="ins-metal" x="${tip.toFixed(1)}" y="99" width="${Math.max(0,120-tip).toFixed(1)}" height="10"/>
    <rect class="pp-bench" x="0" y="192" width="360" height="8"/>
    <rect class="pp-benchfront" x="0" y="200" width="360" height="12"/>
    <rect class="ins-plate" x="118" y="88" width="184" height="32"/>
    <rect class="pp-shade" x="118" y="88" width="184" height="6"/>
    <line class="ins-datum" x1="124" y1="${dy}" x2="${edge.toFixed(1)}" y2="${dy}"/>
    ${sl}
    <rect class="ins-thimble" x="${edge.toFixed(1)}" y="66" width="${(338-edge).toFixed(1)}" height="76"/>
    <rect class="pp-shade" x="${edge.toFixed(1)}" y="66" width="${(338-edge).toFixed(1)}" height="8"/>
    <line class="ins-datum" x1="${edge.toFixed(1)}" y1="66" x2="${edge.toFixed(1)}" y2="142"/>
    ${th}
    <rect class="ins-metal" x="338" y="92" width="16" height="24" rx="3"/>
    <line class="pp-knurl" x1="342" y1="94" x2="342" y2="114"/>
    <line class="pp-knurl" x1="346" y1="94" x2="346" y2="114"/>
    <line class="pp-knurl" x1="350" y1="94" x2="350" y2="114"/>
    ${lockSvg}
    <text class="ins-lc" x="180" y="208" text-anchor="middle">LC = 0.01 mm</text>
  </svg>`;
  },
  /* Graduated cylinders, a before/after immersion pair: 0 to 100 mL,
     minor ticks every 2 mL (the least count, stated on the scene). The
     liquid surface is a meniscus whose lowest point sits exactly on the
     true level's graduation. The second cylinder holds the stone. */
  cylinders(v1,v2){
    const Y=ml=>262-ml*2.2;
    const cyl=(cx,level,stone)=>{
      let ticks="";
      for(let ml=0;ml<=100;ml+=2){
        const y=Y(ml),len=ml%10===0?13:7;
        ticks+=`<line class="${ml%10===0?"ins-tick-l":"ins-tick"}" x1="${cx+42}" y1="${y.toFixed(1)}" x2="${cx+42+len}" y2="${y.toFixed(1)}"/>`;
        if(ml%10===0)ticks+=`<text class="ins-num-sm" x="${cx+59}" y="${(y+3).toFixed(1)}">${ml}</text>`;
      }
      return `<path class="ins-glass" d="M ${cx-42} 36 L ${cx-42} 256 Q ${cx-42} 268 ${cx-30} 268 L ${cx+30} 268 Q ${cx+42} 268 ${cx+42} 256 L ${cx+42} 36"/>
    <rect class="pp-glass" x="${cx-34}" y="48" width="9" height="190" rx="4"/>
    <rect class="pp-bench" x="${cx-48}" y="268" width="96" height="7" rx="2"/>
    ${stone?`<polygon class="ins-stone" points="${cx-29},266 ${cx-27},243 ${cx-13},231 ${cx+7},229 ${cx+25},239 ${cx+30},253 ${cx+27},266"/>`:""}
    <path class="ins-water" d="M ${cx-38} ${(Y(level)-3).toFixed(1)} Q ${cx} ${(Y(level)+4).toFixed(1)} ${cx+38} ${(Y(level)-3).toFixed(1)} L ${cx+38} 254 Q ${cx+38} 264 ${cx+28} 264 L ${cx-28} 264 Q ${cx-38} 264 ${cx-38} 254 Z"/>
    <path class="ins-meniscus" d="M ${cx-38} ${(Y(level)-3).toFixed(1)} Q ${cx} ${(Y(level)+4).toFixed(1)} ${cx+38} ${(Y(level)-3).toFixed(1)}"/>
    ${ticks}`;
    };
    return `<svg viewBox="0 0 360 308" role="img" aria-label="${T("أسطوانتان مدرجتان قبل غمر حجر وبعده","Two graduated cylinders, before and after immersing a stone")}">
    <text class="ins-lc" x="180" y="18" text-anchor="middle">LC = 2 mL</text>
    <rect class="pp-bench" x="0" y="275" width="360" height="8"/>
    <rect class="pp-benchfront" x="0" y="283" width="360" height="11"/>
    ${cyl(98,v1,false)}
    ${cyl(262,v2,true)}
    <text class="ins-lc" x="98" y="294" text-anchor="middle">${T("قبل الغمر","Before immersion")}</text>
    <text class="ins-lc" x="262" y="294" text-anchor="middle">${T("بعد الغمر","After immersion")}</text>
  </svg>`;
  },
  /* Single graduated cylinder: the same 0 to 100 mL cylinder as the
     immersion pair above, on its own, for collecting a volume of
     liquid. Minor ticks every 2 mL (the least count, stated on the
     instrument); the lowest point of the meniscus sits exactly on
     the true collected volume's graduation. */
  cylinder(v){
    const Y=ml=>262-ml*2.2,cx=180;
    let ticks="";
    for(let ml=0;ml<=100;ml+=2){
      const y=Y(ml),len=ml%10===0?13:7;
      ticks+=`<line class="${ml%10===0?"ins-tick-l":"ins-tick"}" x1="${cx+42}" y1="${y.toFixed(1)}" x2="${cx+42+len}" y2="${y.toFixed(1)}"/>`;
      if(ml%10===0)ticks+=`<text class="ins-num-sm" x="${cx+59}" y="${(y+3).toFixed(1)}">${ml}</text>`;
    }
    return `<svg viewBox="0 0 360 308" role="img" aria-label="${T("أسطوانة مدرجة يُجمع فيها سائل","A graduated cylinder collecting liquid")}">
    <text class="ins-lc" x="180" y="18" text-anchor="middle">LC = 2 mL</text>
    <rect class="pp-bench" x="0" y="275" width="360" height="8"/>
    <rect class="pp-benchfront" x="0" y="283" width="360" height="11"/>
    <path class="ins-glass" d="M ${cx-42} 36 L ${cx-42} 256 Q ${cx-42} 268 ${cx-30} 268 L ${cx+30} 268 Q ${cx+42} 268 ${cx+42} 256 L ${cx+42} 36"/>
    <rect class="pp-glass" x="${cx-34}" y="48" width="9" height="190" rx="4"/>
    <rect class="pp-bench" x="${cx-48}" y="268" width="96" height="7" rx="2"/>
    <path class="ins-water" d="M ${cx-38} ${(Y(v)-3).toFixed(1)} Q ${cx} ${(Y(v)+4).toFixed(1)} ${cx+38} ${(Y(v)-3).toFixed(1)} L ${cx+38} 254 Q ${cx+38} 264 ${cx+28} 264 L ${cx-28} 264 Q ${cx-38} 264 ${cx-38} 254 Z"/>
    <path class="ins-meniscus" d="M ${cx-38} ${(Y(v)-3).toFixed(1)} Q ${cx} ${(Y(v)+4).toFixed(1)} ${cx+38} ${(Y(v)-3).toFixed(1)}"/>
    ${ticks}
    <text class="ins-lc" x="180" y="294" text-anchor="middle">mL</text>
  </svg>`;
  },
  /* Dial gauge (micrometer dial indicator): the plunger stem touches the
     end face of the measured object. The large needle makes exactly one
     full revolution per 1 mm of plunger travel, and the dial carries 100
     divisions per revolution, so one division is 0.01 mm (the least
     count, stated on the instrument). A small inner dial counts whole
     revolutions, that is whole millimetres: its needle advances one
     division per millimetre and makes one revolution per 10 mm. The
     total reading is the counter's whole millimetres plus the large
     needle's divisions times 0.01 mm. v is the true displacement in
     millimetres, already at 0.01 mm granularity, and both needles rest
     exactly on its divisions. Nothing is highlighted: the learner
     combines the two dials by eye. */
  dialGauge(v){
    const cx=126,cy=102,R=74;
    const pt=(a,r)=>[cx+r*Math.sin(a),cy-r*Math.cos(a)];
    let ticks="";
    for(let d=0;d<100;d++){
      const a=d*3.6*Math.PI/180,maj=d%10===0;
      const p1=pt(a,R-2),p2=pt(a,R-(maj?15:8));
      ticks+=`<line class="${maj?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
      if(maj){const pn=pt(a,R-27);ticks+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+3.5).toFixed(1)}" text-anchor="middle">${d}</text>`;}
    }
    const scx=cx,scy=cy+33,sr=16;
    let ct="";
    for(let k=0;k<10;k++){
      const a=k*36*Math.PI/180;
      const p1=[scx+sr*Math.sin(a),scy-sr*Math.cos(a)],p2=[scx+(sr-5)*Math.sin(a),scy-(sr-5)*Math.cos(a)];
      ct+=`<line class="ins-tick" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
      const pn=[scx+(sr-11.5)*Math.sin(a),scy-(sr-11.5)*Math.cos(a)];
      ct+=`<text x="${pn[0].toFixed(1)}" y="${(pn[1]+2.2).toFixed(1)}" text-anchor="middle" style="font-size:6.5px" class="ins-num-sm">${k}</text>`;
    }
    const na=(((v%1)+1)%1)*2*Math.PI,nd=pt(na,R-19),tl=pt(na+Math.PI,13);
    const ca=(v%10)*36*Math.PI/180,cnd=[scx+(sr-3.5)*Math.sin(ca),scy-(sr-3.5)*Math.cos(ca)];
    return `<svg viewBox="0 0 360 252" role="img" aria-label="${T("مقياس قرصي مكبسه يلامس طرف قضيب معدني","A dial gauge whose plunger touches the end of a metal rod")}">
    <rect class="ins-stand" x="14" y="214" width="332" height="9" rx="3"/>
    <rect class="ins-metal" x="34" y="22" width="9" height="192"/>
    <rect class="ins-metal" x="34" y="22" width="94" height="9"/>
    <circle class="ins-hub" cx="${cx}" cy="31" r="5"/>
    <rect class="ins-metal" x="272" y="110" width="12" height="104"/>
    <rect class="ins-metal" x="322" y="110" width="12" height="104"/>
    <rect class="ins-obj" x="256" y="94" width="92" height="16"/>
    <rect class="ins-metal" x="198" y="98" width="60" height="8"/>
    <circle class="ins-metal" cx="${cx}" cy="${cy}" r="${R+6}"/>
    <circle class="ins-face" cx="${cx}" cy="${cy}" r="${R}"/>
    <path class="pp-glass" d="M ${(cx-46).toFixed(1)} ${(cy-34).toFixed(1)} Q ${(cx-14).toFixed(1)} ${(cy-56).toFixed(1)} ${(cx+22).toFixed(1)} ${(cy-44).toFixed(1)} Q ${(cx-14).toFixed(1)} ${(cy-38).toFixed(1)} ${(cx-46).toFixed(1)} ${(cy-34).toFixed(1)} Z"/>
    ${ppScrew(cx-54,cy-48)}${ppScrew(cx+54,cy-48)}
    ${ticks}
    <circle class="ins-face" cx="${scx}" cy="${scy}" r="${sr}"/>
    ${ct}
    <line class="ins-needle" x1="${cnd[0].toFixed(1)}" y1="${cnd[1].toFixed(1)}" x2="${scx}" y2="${scy}" style="stroke-width:1.6"/>
    <text class="ins-num-sm" x="${scx}" y="${scy+sr+11}" text-anchor="middle">mm</text>
    <line class="ins-needle" x1="${tl[0].toFixed(1)}" y1="${tl[1].toFixed(1)}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}"/>
    <circle class="ins-hub" cx="${cx}" cy="${cy}" r="5.5"/>
    <text class="ins-lc" x="180" y="242" text-anchor="middle">LC = 0.01 mm</text>
  </svg>`;
  }
};

/* ---------- Scene renderers (registry) ---------- */
const LAB_SCENES={
  /* Simple pendulum: a portal-frame stand with feet, braced posts and a
     bosshead clamp at the pivot; string and bob swinging with the true
     model period T = 2π√(L/g), small-angle motion. The ruler scale stands
     beside the string, an amber mark on it shows the set length, and the
     bob can be dragged up or down to change the length against the
     graduations. A release clamp rides on the right post: while
     session.clampHeld is true its amber jaws grip the bob at its
     displaced start position (phase 0) and the bob cannot swing; tapping
     the clamp calls session.toggleClamp (wired by the bench) to release
     it, and tapping again re-grips, which stops the swing and resets
     the run. The clamp anchor freezes where the bob was released, so
     the open jaws stay beside the swing path until the next grip. */
  pendulum(mount,session){
    const P={x:196,y:36},PXM=118,TH=session.def.model.thetaMax;
    const pL=session.def.params[0];
    if(session.clampHeld===undefined)session.clampHeld=true;
    mount.innerHTML=`<svg viewBox="0 0 360 330" role="img" aria-label="${T("بندول بسيط يتأرجح","A swinging simple pendulum")}">
      <rect class="pp-bench" x="0" y="314" width="360" height="7"/>
      <rect class="pp-benchfront" x="0" y="321" width="360" height="9"/>
      <rect class="lab-stand" x="40" y="300" width="54" height="14" rx="3"/>
      <rect class="lab-stand" x="266" y="300" width="54" height="14" rx="3"/>
      <rect class="lab-stand" x="60" y="34" width="13" height="268" rx="3"/>
      <rect class="lab-stand" x="287" y="34" width="13" height="268" rx="3"/>
      <rect class="lab-stand" x="52" y="21" width="256" height="14" rx="3"/>
      <line class="lab-stand" x1="73" y1="88" x2="106" y2="35"/>
      <line class="lab-stand" x1="287" y1="88" x2="254" y2="35"/>
      ${ppScrew(66,28)}${ppScrew(294,28)}
      <rect class="ins-metal" x="183" y="23" width="26" height="26" rx="4"/>
      ${ppScrew(188,28)}${ppScrew(204,44)}
      ${LAB_INSTRUMENTS.ruler({x:104,y0:P.y,pxPerM:PXM,maxM:2,minorM:0.05})}
      <line id="labSetMark" class="lab-setmark" x1="98" y1="154" x2="126" y2="154"/>
      <line class="lab-rest" x1="${P.x}" y1="${P.y}" x2="${P.x}" y2="${P.y+2*PXM}"/>
      <path id="labArc" class="lab-arc" d=""/>
      <circle id="labLowPt" class="lab-lowpt" r="4.5"/>
      <g id="labClamp">
        <rect id="labClampBlock" class="lab-clampblock" x="286" y="0" width="15" height="19" rx="2"/>
        <rect id="labClampArm" class="lab-clamparm" x="0" y="0" width="10" height="6" rx="2"/>
        <g id="labJawT"><rect class="lab-clampjaw" x="-26" y="-14" width="26" height="6" rx="3"/></g>
        <g id="labJawB"><rect class="lab-clampjaw" x="-26" y="8" width="26" height="6" rx="3"/></g>
        <rect id="labClampHit" class="lab-clamphit" x="0" y="0" width="10" height="10"/>
      </g>
      <line id="labString" class="lab-string" x1="${P.x}" y1="${P.y}" x2="${P.x}" y2="${P.y+PXM}"/>
      <circle class="lab-pivot" cx="${P.x}" cy="${P.y}" r="5"/>
      <g id="labBobG">
        <circle class="lab-bobhit" r="27"/>
        <rect class="lab-bobstem" x="-2.5" y="-22" width="5" height="8"/>
        <circle class="lab-bobring" cx="0" cy="-19" r="3.6"/>
        <circle class="lab-bob" r="15"/>
        <circle class="lab-bobshine" r="5" cx="-5" cy="-5"/>
      </g>
    </svg>`;
    const svg=mount.querySelector("svg");
    const q=id=>mount.querySelector("#"+id);
    const str=q("labString"),bob=q("labBobG"),arc=q("labArc"),low=q("labLowPt"),mark=q("labSetMark");
    const cBlock=q("labClampBlock"),cArm=q("labClampArm"),jawT=q("labJawT"),jawB=q("labJawB"),cHit=q("labClampHit");
    let lastL=null,anchor=null;
    function draw(){
      const L=session.params.L,Lpx=L*PXM,th=TH*Math.cos(session.phase);
      const bx=P.x+Math.sin(th)*Lpx,by=P.y+Math.cos(th)*Lpx;
      str.setAttribute("x2",bx.toFixed(1));str.setAttribute("y2",by.toFixed(1));
      bob.setAttribute("transform",`translate(${bx.toFixed(1)} ${by.toFixed(1)})`);
      low.setAttribute("cx",P.x);low.setAttribute("cy",(P.y+Lpx).toFixed(1));
      if(L!==lastL){lastL=L;
        mark.setAttribute("y1",(P.y+Lpx).toFixed(1));mark.setAttribute("y2",(P.y+Lpx).toFixed(1));
        const x1=P.x+Math.sin(-TH)*Lpx,y1=P.y+Math.cos(-TH)*Lpx,x2=P.x+Math.sin(TH)*Lpx,y2=P.y+Math.cos(TH)*Lpx;
        arc.setAttribute("d",`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${Lpx.toFixed(1)} ${Lpx.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`);
      }
      if(session.clampHeld||!anchor)anchor={x:P.x+Math.sin(TH)*Lpx,y:P.y+Math.cos(TH)*Lpx};
      const tx=anchor.x+21,ty=anchor.y;
      cArm.setAttribute("x",tx.toFixed(1));cArm.setAttribute("y",(ty-3).toFixed(1));cArm.setAttribute("width",Math.max(4,288-tx).toFixed(1));
      cBlock.setAttribute("y",(ty-9.5).toFixed(1));
      jawT.setAttribute("transform",`translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${session.clampHeld?-10:26})`);
      jawB.setAttribute("transform",`translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${session.clampHeld?10:-26})`);
      cHit.setAttribute("x",(tx-28).toFixed(1));cHit.setAttribute("y",(ty-24).toFixed(1));cHit.setAttribute("width",(305-(tx-28)).toFixed(1));cHit.setAttribute("height","48");
    }
    q("labClamp").addEventListener("click",()=>{if(session.toggleClamp)session.toggleClamp();});
    /* Round 5 drag audit: the bob drag used to map the pointer
       ABSOLUTELY to the length (a grab on the bob's hit circle,
       up to 27 units from the bob's standing centre, snapped L
       on pointerdown alone) and the release point was discarded.
       Now the grab offset is preserved in the shipped mapping's
       own terms and the release point is applied at pointerup. */
    let dragging=false,dragOff=0;
    const setFromEvent=e=>{
      const r=svg.getBoundingClientRect();if(!r.height)return;
      const y=(e.clientY-r.top)*(330/r.height);
      let L=(y-dragOff-P.y)/PXM;
      L=Math.round(L/pL.step)*pL.step;
      L=Math.max(pL.min,Math.min(pL.max,+L.toFixed(2)));
      session.params.L=L;
      if(session.onParam)session.onParam("L");
    };
    bob.addEventListener("pointerdown",e=>{dragging=true;try{svg.setPointerCapture(e.pointerId);}catch(err){}
      const r=svg.getBoundingClientRect();
      dragOff=r.height?((e.clientY-r.top)*(330/r.height))-(P.y+session.params.L*PXM):0;
      e.preventDefault();});
    svg.addEventListener("pointermove",e=>{if(dragging)setFromEvent(e);});
    svg.addEventListener("pointerup",e=>{if(dragging)setFromEvent(e);dragging=false;});
    svg.addEventListener("pointercancel",()=>{dragging=false;});
    draw();
    return {draw,
      update(dt){
        if(session.running&&!dragging){
          const Tper=2*Math.PI*Math.sqrt(session.params.L/session.def.model.g);
          session.phase+=2*Math.PI*dt/Tper;
        }
        draw();
      }};
  }
};

/* ---------- Shared bench materials (Exps 3 and 5) ----------
   c is the accepted specific heat in J/(kg K); alpha is the accepted
   linear expansion coefficient in units of 10^-6 /K; mass is the sample
   mass range in grams used by the calorimeter bench. The accepted
   values stay hidden from the learner until the extraction panel. */
const LAB_MATS={
  aluminium:{ar:"ألومنيوم",en:"Aluminium",c:900,alpha:23,mass:[100,180]},
  copper:{ar:"نحاس",en:"Copper",c:385,alpha:17,mass:[230,400]},
  iron:{ar:"حديد",en:"Iron",c:450,alpha:12,mass:[200,350]},
  brass:{ar:"نحاس أصفر",en:"Brass",c:380,alpha:19,mass:[240,420]}
};
/* Exp 2 vessels: each vessel type has its own cooling constant k
   (per experiment second), hidden until the extraction panel. */
const LAB_COOL_VESSELS={
  bare:{ar:"معدني مكشوف",en:"Bare metal",k:0.0060},
  insulated:{ar:"معزول",en:"Insulated",k:0.0030},
  double:{ar:"مزدوج الجدران",en:"Double-walled",k:0.0016}
};
/* Exp 4 (Searle) bar metals: k is the accepted thermal conductivity
   in W/(m K), hidden until the extraction panel. */
const LAB_SEARLE_MATS={
  copper:{ar:"نحاس",en:"Copper",k:401},
  aluminium:{ar:"ألومنيوم",en:"Aluminium",k:237},
  iron:{ar:"حديد",en:"Iron",k:80},
  steel:{ar:"صلب",en:"Steel",k:50}
};
function labMatChips(cur){
  return Object.keys(LAB_MATS).map(k=>`<button type="button" class="lab-chip${k===cur?" on":""}" data-mat="${k}">${LANG==="en"?LAB_MATS[k].en:LAB_MATS[k].ar}</button>`).join("");
}

/* ---------- Lab descriptors ---------- */
const LAB_DEFS={
  /* Experiment 1: THE INSTRUMENTS ACADEMY. A multi-station lab
     (kind:"stations"): each station is one instrument from the kit and
     several objects in turn (reads per station, three everywhere and
     two at the cylinders, whose every reading is itself a difference
     of two levels), each with its own hidden true value generated
     fresh on every session entry at the instrument's real physical
     granularity, all targets within one station distinct. The learner
     reads each scale by eye and types the reading; at the end of a
     station the learner's own readings combine into one calculated
     result (res:"mean", or res:"sum" at the cylinders), checked in
     the station summary against the same combination of the true
     values. The individual true values and percentage errors are
     revealed only in the final review, after all seven stations are
     recorded. tol is the full-score tolerance (one least count,
     wider for the hand-timed station); zero is the error at which a
     reading's score reaches 0. A station's score is the mean of its
     readings' scores and the experiment score is the mean of the
     seven station scores, the same aggregation as the single-reading
     academy this deepening round extends.
     FINAL ROUND REBUILD (2026-12-07): the bench is now the
     dedicated direct-manipulation buildAcademyBench, registered
     in LAB_BENCH_BUILDERS[1] and proven at the registration
     below. The descriptor itself (stations, generators,
     tolerances, zero points, reads counts, res combinations and
     scoring) is unchanged from the shipped one; only the
     instructions text was rewritten, because the interaction
     changed from typing a reading to moving the instrument by
     hand and stamping its standing reading. */
  1:{
    n:1,kind:"stations",
    formula:"\\%\\ \\text{error}=\\frac{|\\text{reading}-\\text{true value}|}{\\text{true value}}\\times 100",
    stations:[
      {key:"rulerBar",nameAr:"طول قضيب معدني",nameEn:"Length of a metal bar",instAr:"مسطرة مدرجة",instEn:"Graduated ruler",unit:"mm",unitAr:"مم",lc:"1",dec:0,tol:1,zero:8,reads:3,res:"mean",resAr:"متوسط أطوال القضبان الثلاثة",resEn:"Mean length of the three bars",gen:()=>ri(68,146)},
      {key:"vernier",nameAr:"طول قطعة صغيرة",nameEn:"Length of a small block",instAr:"فرجار فيرنير",instEn:"Vernier caliper",unit:"mm",unitAr:"مم",lc:"0.05",dec:2,tol:0.05,zero:0.6,reads:3,res:"mean",resAr:"متوسط أطوال القطع الثلاث",resEn:"Mean length of the three blocks",gen:()=>+(ri(14,44)+0.05*ri(1,19)).toFixed(2)},
      {key:"micrometer",nameAr:"سماكة صفيحة معدنية",nameEn:"Thickness of a metal sheet",instAr:"ميكرومتر",instEn:"Micrometer screw gauge",unit:"mm",unitAr:"مم",lc:"0.01",dec:2,tol:0.01,zero:0.12,reads:3,res:"mean",resAr:"متوسط سماكة الصفائح الثلاث",resEn:"Mean thickness of the three sheets",gen:()=>(120+ri(0,360))/100},
      {key:"balance",nameAr:"كتلة جسم على الميزان",nameEn:"Mass of an object",instAr:"ميزان قرصي",instEn:"Dial balance",unit:"g",unitAr:"جم",lc:"5",dec:0,tol:5,zero:60,reads:3,res:"mean",resAr:"متوسط كتل الأجسام الثلاثة",resEn:"Mean mass of the three objects",gen:()=>5*ri(7,93)},
      {key:"thermometer",nameAr:"حرارة سائل في كأس",nameEn:"Temperature of a liquid",instAr:"ترمومتر زجاجي",instEn:"Glass thermometer",unit:"°C",unitAr:"°م",lc:"1",dec:0,tol:1,zero:10,reads:3,res:"mean",resAr:"متوسط حرارة السوائل الثلاثة",resEn:"Mean temperature of the three liquids",gen:()=>ri(21,84)},
      {key:"cylinders",nameAr:"حجم حجر غير منتظم",nameEn:"Volume of an irregular stone",instAr:"أسطوانة مدرجة",instEn:"Graduated cylinder",unit:"mL",unitAr:"مل",lc:"2",dec:0,tol:2,zero:16,reads:2,res:"sum",resAr:"الحجم الكلي للحجرين",resEn:"Total volume of the two stones",gen:()=>2*ri(5,13),genExtra:()=>({v1:2*ri(15,24)})},
      {key:"stopwatch",nameAr:"زمن عبور كرة",nameEn:"Crossing time of a ball",instAr:"ساعة إيقاف",instEn:"Stopwatch",unit:"s",unitAr:"ث",lc:"0.01",dec:2,tol:0.3,zero:2,reads:3,res:"mean",resAr:"متوسط زمن العبور من قياساتك الثلاثة",resEn:"Mean crossing time of your three timings",gen:()=>(220+ri(0,240))/100}
    ],
    instructions:{
      ar:{
        works:"العين البشرية تقارن وتقدّر، لكنها لا تقيس: لا تستطيع العين أن تخبرك أن طول قضيب يساوي ٩٣ مم بالضبط، ولا أن كتلة جسم تساوي ٢٤٠ جم. لهذا اخترع الإنسان أدوات القياس، فكل أداة تحوّل الكمية الفيزيائية إلى موضع على تدريج مدرّج، ومهمتك أنت أن تقرأ هذا الموضع قراءة صحيحة. ولكل أداة أصغر تدريج (Least Count)، وهو أصغر قيمة تستطيع الأداة تمييزها، وقراءتك لا يمكن أن تكون أدق من أداتك أبدًا. في هذه الأكاديمية سبع محطات، في كل محطة أداة واحدة تقيس بها عدة أجسام على التوالي، لكل جسم قيمة حقيقية مخفية عنك تقرؤها بعينك وتسجّلها. وفي نهاية كل محطة تجمع قراءاتك أنت في نتيجة واحدة محسوبة، كمتوسط قراءاتك، وتُقارن نتيجتك بالقيمة المقبولة للمحطة في ملخصها. أما القيم الحقيقية لكل قراءة على حدة ونسبة خطأها فلا تُكشف إلا في المراجعة النهائية بعد إتمام المحطات السبع كلها.",
        moves:"المسطرة: القضيب نفسه بين يديك: اسحبه يمينًا ويسارًا على حافة المسطرة حتى ينطبق طرفه الأيسر على صفر التدريج تمامًا وعينك عمودية على نقطة القراءة، فتُقرأ قيمته من التدريج الواقف عند طرفه الأيمن، وأصغر تدريج فيها ١ مم. الفرجار: اسحب المنزلق بيدك حتى يلامس وجه الفك المتحرك وجه القطعة تمامًا من غير ضغط زائد ولا فجوة، وقراءته جزآن: عدد الملليمترات الكاملة على التدريج الرئيسي قبل صفر الورنية مباشرة، ثم رقم خط الورنية الوحيد الذي يطابق خطًا من خطوط التدريج الرئيسي تمامًا مضروبًا في ٠٫٠٥ مم، والشريط المكبّر أسفل المشهد يعرض التدريجين عند موضعهما الواقف لتجد الخط المطابق بعينك. الميكرومتر: مغزله يتحرك بتدوير الجلبة، وكل لفة كاملة تساوي ٠٫٥ مم: اسحب الجلبة رأسيًا بيدك، إلى أسفل فيقترب المغزل من الصفيحة، وإلى أعلى فيبتعد عنها، حتى يلامس طرفه الصفيحة برفق. وقراءته ثلاث قراءات: الملليمترات الكاملة على الكمّ أعلى الخط، وإن ظهرت علامة النصف ملليمتر أسفل الخط فأضف ٠٫٥ مم، ثم رقم تدريج الجلبة الذي يقابل الخط مضروبًا في ٠٫٠١ مم، والشريط المكبّر يعرض الكمّ والجلبة عند خط الأساس. وتبدأ محطة الميكرومتر وقفل مغزله مقفل، وكل صفيحة جديدة تبدأ والقفل مقفل من جديد: المس ذراع القفل الصغيرة على هيكل الميكرومتر لتحرير المغزل قبل القياس، والمسها مرة أخرى لقفل المغزل عند فتحته الحالية. الميزان القرصي: الجسم على المنصة بجانب الميزان، اسحبه بيدك وضعه على الكفة، وانتظر حتى تستقر الإبرة تمامًا واقرأ التدريج الذي تقف عنده وأنت على مستوى عينك مع القرص، فالإبرة المتأرجحة قراءتها خطأ متحرك. الترمومتر: اسحبه بيدك من حامله وأنزله في الكأس حتى يغمر السائل بصيلته، وانتظر حتى يستقر عمود السائل الأحمر، وتُقرأ قيمته عند قمة العمود بالضبط. الأسطوانة المدرجة: الحجر بجانب الأسطوانة، اسحبه بيدك إلى فوهتها وأفلته فيها، وضع عينك في مستوى سطح الماء واقرأ أسفل المنحنى الهلالي: حجم الحجر هو مستوى ما بعد الغمر ناقص مستوى ما قبله، والمنصة تختم الفرق من المستويين الواقفين. ساعة الإيقاف: هي في يدك أنت، شغّلها لحظة إفلات الكرة وأوقفها لحظة عبورها البوابة البعيدة، وزمن رد فعلك جزء حقيقي من قياسك، وستقيس العبور ثلاث مرات ويكون متوسط أزمنتك الثلاثة هو نتيجة المحطة.",
        steps:[
          "اعمل في المحطات بالترتيب من ١ إلى ٧، وتستطيع التنقل بينها في أي وقت بالشرائح المرقمة أعلى المنصة. في كل محطة عدة أجسام تقيسها واحدًا بعد الآخر، وتنتقل بين قياسات المحطة الواحدة بالنقاط المرقمة أسفل عنوانها، وبعد تسجيل آخر قياس في المحطة يظهر ملخصها: نتيجة محسوبة من قراءاتك أنت مقارنة بالقيمة المقبولة، وزر ينقلك إلى «المحطة التالية». ولا توجد في هذه الأكاديمية أي خانة كتابة ولا أي منزلق: كل قراءة تُختم من موضع الأداة الواقف لحظة ضغطك زر «تسجيل القراءة»، فما تقف عليه الأداة هو ما يُسجَّل.",
          "المحطة ١: لكل قضيب من القضبان الثلاثة: اسحب القضيب بيدك على المسطرة حتى ينطبق طرفه الأيسر على الصفر تمامًا (ونقرات الضبط الدقيق ±١ مم تحت المشهد تنقله ملليمترًا واحدًا في كل نقرة)، ثم اضغط «تسجيل القراءة» فتُختم القراءة من موضع الطرف الأيمن، ومتوسط أطوالك الثلاثة هو نتيجة المحطة.",
          "المحطة ٢: لكل قطعة من القطع الثلاث: اسحب منزلق الفرجار بيدك حتى يلامس وجه فكّه وجه القطعة، واضبط اللمسة الأخيرة بنقرات الضبط الدقيق ±٠٫٠٥ مم، وتأكد من الشريط المكبّر أن صفر الورنية وخطها المطابق عند موضعهما الصحيح، ثم سجّل، فتُختم القراءة كما تقرؤها العين من التدريجين.",
          "المحطة ٣: يبدأ الميكرومتر وقفل مغزله مقفل، وكل صفيحة من الصفائح الثلاث تبدأ مقفلة من جديد، فالمس ذراع القفل الصغيرة على هيكله لتحريره أولًا في كل مرة. ثم اسحب الجلبة الدوارة رأسيًا بيدك لتدويرها: إلى أسفل فيقترب المغزل حتى يلامس الصفيحة، وإلى أعلى فيبتعد عنها، واضبط اللمسة الأخيرة بنقرات الضبط الدقيق ±٠٫٠١ مم، وراقب الكمّ والجلبة في الشريط المكبّر، ثم سجّل فتُختم القراءة من موضعهما الواقف.",
          "المحطة ٤: لكل جسم من الأجسام الثلاثة: اسحب الجسم بيدك وضعه على كفة الميزان، وانتظر حتى تستقر الإبرة تمامًا من غير تأرجح، ثم سجّل فتُختم كتلته من موضع الإبرة الواقف على القرص بالجرام.",
          "المحطة ٥: لكل كأس من الأكواب الثلاثة: اسحب الترمومتر بيدك من حامله وأنزله في الكأس حتى يغمر السائل بصيلته، وانتظر حتى يستقر عمود السائل الأحمر، ثم سجّل فتُختم الحرارة من قمة العمود الواقفة بالدرجة المئوية.",
          "المحطة ٦: لحجرين على التوالي: اسحب الحجر بيدك إلى فوهة الأسطوانة وأفلته فيها، وانتظر استقرار سطح الماء، ثم سجّل: تُختم القراءة فرقَ مستوى الماء بعد الغمر وقبله عند أسفل المنحنى الهلالي، وهو حجم الحجر بالملليلتر، ومجموع حجمي الحجرين هو نتيجة المحطة.",
          "المحطة ٧: اضغط زر إفلات الكرة، وشغّل ساعة الإيقاف بضغطتك لحظة الإفلات وأوقفها بضغطتك لحظة عبور الكرة البوابة البعيدة، ثم اضغط «تسجيل القراءة» فيُختم الزمن الواقف على شاشة الساعة نفسها بالثانية، وكرر ذلك في ثلاث مرات عبور، فمتوسط أزمنتك الثلاثة هو نتيجة المحطة.",
          "بعد تسجيل المحطات السبع كلها تظهر المراجعة النهائية في الجدول: القيمة الحقيقية لكل قراءة ونسبة خطأك فيها، ودرجة التجربة هي متوسط دقة قراءاتك في المحطات السبع."
        ]},
      en:{
        works:"The human eye compares and guesses, but it does not measure: your eye cannot tell you that a bar is exactly 93 mm long, or that an object has a mass of exactly 240 g. That is why human beings invented measuring instruments. Every instrument turns a physical quantity into a position on a graduated scale, and your job is to read that position correctly. Every instrument also has a least count, the smallest value it can distinguish, and your reading can never be more precise than your instrument. This academy has seven stations. At each station one instrument measures several objects in turn, each with its own true value hidden from you; you read each one by eye and record it. At the end of a station your own readings combine into one calculated result, such as the mean of your readings, and your result is checked against the station's accepted value in its summary. The individual true values and percentage errors are revealed only in the final review, after all seven stations are recorded.",
        moves:"The ruler: the bar itself is in your hand: drag it left and right along the ruler's edge until its left end sits exactly on the scale's zero, with your eye perpendicular to the reading point; its value is read from the graduation standing at its right end, and the ruler's least count is 1 mm. The vernier caliper: drag the slider with your hand until the moving jaw's face just touches the block, with no extra pressure and no gap. Its reading has two parts: the whole millimetres on the main scale just before the vernier zero, then the number of the one vernier line that coincides exactly with a main scale line, multiplied by 0.05 mm; the magnified strip below the scene shows both scales at their standing position so you can find the coinciding line by eye. The micrometer: its spindle moves by rotating the thimble, and one full turn is 0.5 mm: drag the thimble vertically with your hand, downward and the spindle advances toward the sheet, upward and it retreats, until its tip just touches the sheet. Its reading has three parts: the whole millimetres on the sleeve above the datum line; if the half-millimetre mark below the line is exposed, add 0.5 mm; then the thimble division that meets the datum line, multiplied by 0.01 mm; the magnified strip shows the sleeve and thimble at the datum line. The micrometer station starts with its spindle lock engaged, and every new sheet starts locked again: tap the small lock lever on the micrometer frame to release the spindle before you measure, and tap it again to lock the spindle at its current opening. The dial balance: the object rests on the bench beside the balance; drag it with your hand and place it on the pan, wait until the needle settles completely, and read the graduation it stands on with your eye level with the dial, because a swinging needle is a moving error. The thermometer: drag it with your hand from its stand and lower it into the beaker until the liquid covers its bulb, wait until the red liquid column settles, and its value is read exactly at the top of the column. The graduated cylinder: the stone rests beside the cylinder; drag it with your hand to the cylinder's mouth and let go, put your eye at the level of the water surface and read the bottom of the meniscus: the stone's volume is the after-immersion level minus the before-immersion level, and the bench stamps the difference from the two standing levels. The stopwatch: it is in your own hands, start it at the instant the ball is released and stop it at the instant it crosses the far gate; your reaction time is a genuine part of your measurement, and you will time the crossing three times, so the mean of your three timings is the station's result.",
        steps:[
          "Work through the stations in order, from 1 to 7; you can move between them at any time with the numbered chips above the bench. At each station you measure several objects one after another, moving between the measurements of one station with the numbered dots under its title; after you record the last measurement of a station, its summary appears: a result calculated from your own readings, checked against the accepted value, and a button that takes you to the next station. There is no typing box and no slider anywhere in this academy: every reading is stamped from the instrument's standing position at the moment you press «Record reading», so where the instrument stands is what is recorded.",
          "Station 1: for each of the three bars: drag the bar with your hand along the ruler until its left end sits exactly on the zero (the ±1 mm fine step pads under the scene nudge it one millimetre per tap), then press «Record reading» and the reading is stamped from the position of the right end. The mean of your three lengths is the station's result.",
          "Station 2: for each of the three blocks: drag the caliper slider with your hand until its jaw face just touches the block, refine the final touch with the ±0.05 mm fine step pads, check in the magnified strip that the vernier zero and its coinciding line stand where they should, then record: the reading is stamped exactly as the eye reads it from the two scales.",
          "Station 3: the micrometer starts with its spindle lock engaged, and each of the three sheets starts locked again, so tap the small lock lever on its frame to release it first, every time. Then drag the thimble vertically with your hand to rotate it: downward and the spindle advances until it touches the sheet, upward and it retreats; refine the final touch with the ±0.01 mm fine step pads, watch the sleeve and thimble in the magnified strip, then record and the reading is stamped from their standing position.",
          "Station 4: for each of the three objects: drag the object with your hand and place it on the balance pan, wait until the needle settles completely with no swing left, then record: its mass is stamped from the needle's standing position on the dial, in grams.",
          "Station 5: for each of the three beakers: drag the thermometer with your hand from its stand and lower it into the beaker until the liquid covers its bulb, wait until the red liquid column settles, then record: the temperature is stamped from the top of the standing column, in degrees Celsius.",
          "Station 6: for two stones in turn: drag the stone with your hand to the cylinder's mouth and let go of it inside, wait for the water surface to settle, then record: the reading is stamped as the difference of the water level after immersion and before it, at the bottom of the meniscus, which is the stone's volume in millilitres, and the total volume of the two stones is the station's result.",
          "Station 7: press «Release the ball», start the stopwatch with your own tap at the instant of release and stop it with your own tap at the instant the ball crosses the far gate, then press «Record reading» and the time standing on the watch's own display is stamped, in seconds. Repeat for three crossings: the mean of your three times is the station's result.",
          "Once all seven stations are recorded, the final review appears in the table: the true value of every reading and the percentage error of each, and your experiment score is the mean accuracy of your readings across the seven stations."
        ]}
    }
  },
  /* Experiment 21: THE SIMPLE PENDULUM. MECHANICS ROUND EC1
     REBUILD (2026-12-07): the Phase 1 generic descriptor bench
     (renderBench + LAB_SCENES.pendulum, with an HTML length
     slider) is replaced by a dedicated unified-workspace bench,
     buildPendBench, registered in LAB_BENCH_BUILDERS below. The
     shipped physics, generator space, gates, tolerances and
     scoring are UNCHANGED: g = 9.81, 10 oscillations per timing,
     release angle 0.21 rad, lengths 0.20 to 2.00 m in 0.05 m
     steps (37 lengths), the record storing the stopwatch's own
     displayed value floor(t x 100)/100, the gate of 5 distinct
     lengths, the free-intercept least squares fit of T squared
     against L (the shared labFit), g = 4 pi squared / slope and
     score = round(100 - percentage error). What changed is the
     interaction only: the length is set by dragging the bob
     itself along the ruler (no slider, no typed input anywhere
     on this bench: the recorded time is the standing displayed
     value of the hand stopwatch, captured as it stands), and
     the swing phase and the stopwatch share the one
     performance.now clock: the phase is a pure function of the
     elapsed wall time since release at the period of the length
     at release, never an accumulated frame delta, clamped or
     otherwise (the Experiment 20 lesson; the old generic loop
     advanced the phase by a frame delta clamped at 0.05 s
     against the watch's wall clock, so under frame jank the
     swing and the watch could drift apart). The bob can be
     dragged only while the clamp grips it: a length is set,
     then measured, exactly as on the real stand.
     ACCURACY AUDIT (Node, 2026-12-07, exhaustive over the full
     generatable space under the shipped record path): worst
     per-row period error over all 37 lengths 0.070 percent
     (L = 0.30 m); worst extracted g error over all 435,897
     five-length subsets 0.437 percent, over 200,000 random
     5-to-12-length subsets 0.123 percent, and 0.023 percent
     for the full 37-length set, all inside the 3.5 percent
     rule with no extra gate needed.
     SAMPLES: none by nature. The unknown of this experiment is
     the universal constant g itself, as with sigma in
     Experiment 71 and J in Experiment 73; the lengths are
     measurement settings the learner chooses, not samples, so
     there is one table, one graph and one extraction.
     All constants and geometry live ONCE in LAB_PEND below:
     the scene drawing, the drag conversion, the row stamps and
     the extraction all read them. */
  21:{
    n:21,kind:"bench",
    formula:"T = 2\\pi\\sqrt{\\frac{L}{g}}",
    init(session){
      session.bench={L:1.00,held:true,relT0:0,phase:0,bobX:0,bobY:0,ax:0,ay:0,dragBob:false,tab:"t"};
    },
    instructions:{
      ar:{
        aim:"تستخرج عجلة الجاذبية الأرضية g بنفسك من قياساتك على بندول بسيط: اضبط طول الخيط بسحب الكرة بيدك على طول المسطرة، وأفلتها من ماسك الإفلات، ووقّت عشر ذبذبات كاملة بساعة الإيقاف وبضغطاتك عند خمسة أطوال مختلفة على الأقل. ثم ارسم مربع الزمن الدوري T² مقابل الطول L، فميل خط أفضل مطابقة يساوي 4π²/g، ومنه تستخرج g وتقارنها بالقيمة المقبولة 9.81 m/s².",
        idea:"زمن ذبذبة البندول البسيط يعتمد على طول الخيط فقط: لا كتلة الكرة تغيّره، ولا سعة الاهتزاز ما دامت صغيرة. فإذا قست الزمن الدوري عند أطوال مختلفة ثم رسمت مربع الزمن T² مقابل الطول L، حصلت على خط مستقيم ميله يساوي 4π²/g، ومن هذا الميل تستخرج عجلة الجاذبية الأرضية g بنفسك من قياساتك وحدها. وقياس عشر ذبذبات دفعة واحدة بدل ذبذبة واحدة يقسم أثر زمن رد فعلك عند تشغيل الساعة وإيقافها على عشرة، ولهذا تُبنى كل قراءة في هذه التجربة على عشر ذبذبات كاملة.",
        steps:[
          "اضبط طول الخيط بيدك: اسحب كرة البندول نفسها إلى أعلى أو إلى أسفل في المشهد، فينزلق موضعها على تدريج المسطرة المرسومة بجوار الخيط (من 0.20 m إلى 2.00 m بخطوات 0.05 m)، وتتحرك علامة الضبط على المسطرة معها ويظهر الطول المضبوط L بجانبها. السحب يعمل في الاتجاهين، ولا توجد منزلقات ولا خانات كتابة في هذه المنصة إطلاقًا.",
          "في بداية كل قياس يمسك ماسك الإفلات الأصفر الكرة عند وضع بدايتها المزاح فلا تتأرجح، وساعة الإيقاف لا تبدأ وهي ممسوكة. المس الماسك الأصفر على الكرة في المشهد، أو اضغط زر «إفلات البندول»، فتتحرر الكرة وتبدأ التأرجح المنتظم بزاوية البداية نفسها في كل مرة.",
          "شغّل ساعة الإيقاف بضغطتك في اللحظة التي تمر فيها الكرة بأدنى نقطة في مسارها (النقطة المعلّمة أسفل القوس)، فالمرور بأدنى نقطة هو أوضح لحظات الحركة وأدقها توقيتًا.",
          "عُدّ عشر ذبذبات كاملة، والذبذبة الواحدة هي ذهاب الكرة وإيابها حتى تعود إلى الوضع نفسه، وأوقف الساعة بضغطتك عند مرور الكرة بأدنى نقطة بعد إتمام الذبذبة العاشرة مباشرة.",
          "اضغط زر «تسجيل القراءة»: تُضاف إلى الجدول قيمة الطول المضبوط، وزمن العشر ذبذبات كما تعرضه شاشة الساعة واقفًا بالضبط (الساعة تعرض الزمن مقصوصًا إلى أجزاء المئة من الثانية، والقيمة المسجلة هي قيمة العرض نفسها)، والزمن الدوري T، ومربعه T². ويعيد الماسك إمساك الكرة عند وضع البداية استعدادًا للقياس التالي. لا يوجد ما تكتبه بيدك في هذه التجربة: القراءة تُلتقط من الساعة كما تقف.",
          "إن أردت إبطال تشغيل جارٍ دون تسجيل: المس الماسك الأصفر في المشهد مرة أخرى، أو اضغط زر إعادة الإمساك، فتتوقف الكرة عند وضع البداية ويتصفّر هذا التشغيل وساعة الإيقاف معًا.",
          "غيّر الطول بسحب الكرة وكرر القياس حتى تحصل على قراءات عند خمسة أطوال مختلفة على الأقل، ووزّع الأطوال على المدى كله من القصير إلى الطويل حتى تستقيم نقاط رسمك.",
          "افتح تبويب «الرسم والاستخراج» أسفل المنصة: اقرأ خطوة الميل الصريحة (تغيّر T² على خطك عبر مدى أطوالك مقسومًا على هذا المدى)، واستخرج g من العلاقة g = 4π² ÷ الميل، وقارن نتيجتك بالقيمة المقبولة 9.81 m/s² ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من صفوفك أنت ترسم المنصة مربع الزمن الدوري T² مقابل الطول L، وتضع خط أفضل مطابقة بالمربعات الصغرى على نقاطك، وتُظهر خطوة الميل صراحة: تغيّر T² على طول الخط عبر مدى أطوال صفوفك مقسومًا على مدى الأطوال نفسه يساوي الميل بوحدة s²/m. ولأن الميل يساوي 4π²/g، تكون عجلة الجاذبية التي استخرجتها g = 4π² ÷ الميل، وتُقارن بالقيمة المقبولة 9.81 m/s² وتُعرض نسبة خطئك ودرجتك.",
        watch:"أخطاء شائعة: محاولة تشغيل ساعة الإيقاف والكرة ما زالت ممسوكة بالماسك: المنصة ترفضها وتخبرك أن تفلت الكرة أولًا، لأن التوقيت يبدأ من مرور حقيقي بأدنى نقطة. وعدّ الذهاب وحده أو الإياب وحده ذبذبة كاملة: الذبذبة هي الذهاب والإياب معًا حتى تعود الكرة إلى الوضع نفسه. وإيقاف الساعة عند نقطة الانقلاب في طرف القوس بدل أدنى نقطة: الحركة عند الانقلاب بطيئة ولحظتها غامضة، أما أدنى نقطة فالكرة فيها أسرع ما تكون ولحظة مرورها أحدّ. ومحاولة سحب الكرة أثناء تأرجحها لضبط الطول: السحب يعمل والماسك ممسك فقط، لأن الطول يجب أن يثبت طوال التوقيت؛ إن أردت تغييره فأعد إمساك الكرة بالماسك أولًا. وتسجيل القراءة والساعة ما زالت تعمل: أوقفها أولًا، فالقيمة المسجلة هي ما تقف عليه شاشة الساعة."
      },
      en:{
        aim:"Extract the gravitational acceleration g yourself from your own measurements on a simple pendulum: set the string length by dragging the bob by hand along the ruler, release it from the release clamp, and time ten complete oscillations with the stopwatch and your own taps at at least five different lengths. Then plot the period squared T² against the length L: the slope of the best fit line equals 4π²/g, and from it you extract g and compare it with the accepted value of 9.81 m/s².",
        idea:"The period of a simple pendulum depends on the length of the string only: the mass of the bob does not change it, and neither does the swing amplitude as long as it stays small. If you measure the period at several lengths and then plot the period squared, T², against the length L, you obtain a straight line whose slope equals 4π²/g. From that slope you extract the gravitational acceleration g yourself, from your own measurements alone. Timing ten oscillations at once instead of one divides the effect of your reaction time at starting and stopping the watch by ten, which is why every reading in this experiment is built on ten complete oscillations.",
        steps:[
          "Set the string length by hand: drag the pendulum bob itself up or down in the scene, and its position slides along the graduations of the ruler drawn beside the string (from 0.20 m to 2.00 m in steps of 0.05 m), the set mark on the ruler moves with it, and the set length L is shown beside it. The drag works in both directions, and there are no sliders and no typing boxes anywhere on this bench.",
          "At the start of every measurement the amber release clamp grips the bob at its displaced start position, so it cannot swing, and the stopwatch cannot start while it is held. Tap the amber clamp on the bob in the scene, or press the Release the pendulum button, and the bob is freed and starts its steady swing at the same starting angle every time.",
          "Start the stopwatch with your own tap at the instant the bob passes the lowest point of its path (the marked point below the arc), because the passage through the lowest point is the clearest and most precisely timed moment of the motion.",
          "Count ten complete oscillations; one oscillation is the bob going and returning to the same position, and stop the watch with your tap as the bob passes the lowest point right after completing the tenth oscillation.",
          "Press «Record reading»: the table gains the set length, the time of the ten oscillations exactly as the stopwatch display stands (the watch displays its time truncated to hundredths of a second, and the recorded value is exactly that displayed value), the period T, and its square T². The clamp then grips the bob again at its start position, ready for the next measurement. There is nothing to type in this experiment: the reading is captured from the watch as it stands.",
          "If you want to void a run in progress without recording it: tap the amber clamp in the scene again, or press the re-grip button, and the bob stops at its start position and this run and the stopwatch reset together.",
          "Change the length by dragging the bob and repeat the measurement until you have readings at at least five different lengths, spread over the whole range from short to long so your graph points line up well.",
          "Open the graph and extraction tab below the bench: read the explicit slope step (the change of T² along your line across the span of your lengths, divided by that span), extract g from g = 4π² / slope, compare your result with the accepted value of 9.81 m/s² and your percentage error, then press the finish button."
        ],
        extract:"From your own rows the bench plots the period squared T² against the length L, lays the least squares best fit line over your points, and shows the slope step explicitly: the change of T² along the line across the length span of your rows, divided by that same length span, equals the slope in s²/m. Because the slope equals 4π²/g, the gravitational acceleration you extracted is g = 4π² / slope, compared with the accepted value of 9.81 m/s², with your percentage error and your score displayed.",
        watch:"Common mistakes: trying to start the stopwatch while the clamp still grips the bob: the bench refuses and tells you to release the bob first, because the timing starts from a real passage through the lowest point. Counting the outward swing alone, or the return alone, as a complete oscillation: one oscillation is the going and the returning together, until the bob is back at the same position. Stopping the watch at the turning point at the end of the arc instead of the lowest point: at the turning point the motion is slow and its instant is vague, while at the lowest point the bob is at its fastest and the instant of its passage is sharp. Trying to drag the bob while it is swinging to adjust the length: dragging works only while the clamp grips it, because the length must stay fixed throughout the timing; if you want to change it, re-grip the bob with the clamp first. And recording a reading while the watch is still running: stop it first, for the recorded value is the one the watch display stands on."
      }
    }
  },
  /* Experiment 2: HEAT AND HEAT TRANSFER, a Newton's law of cooling
     bench (kind:"bench"). A vessel of hot liquid cools toward the
     stated ambient temperature Ta: T = Ta + (T0 - Ta) e^(-k t). Each
     vessel type (bare metal, insulated, double-walled) has its own
     hidden cooling constant k, revealed only at extraction. The bench
     runs at a stated time scale: experiment time advances
     model.timeScale times faster than real time, and the stopwatch
     instrument on the bench displays experiment time, which is also
     the model's clock. The learner starts the run, reads the liquid
     temperature on the THERMOMETER instrument at moments of their own
     choosing, and records rows pairing the stopwatch time with their
     typed temperature. At least 6 rows unlock the graph of
     ln(T - Ta) against t, whose least squares slope is minus k,
     provided the first row sits within 4 degrees of T0, the rows
     span at least 40 degrees, and no row comes closer than 12
     degrees to Ta: the extraction gate widened in the perfection
     pass so whole degree reading granularity alone cannot push a
     perfect learner's k past the calibration rule. */
  2:{
    n:2,kind:"bench",
    formula:"\\ln\\,(T - T_a) = \\ln\\,(T_0 - T_a) - k\\,t",
    model:{timeScale:8},
    init(session){
      session.bench={vessel:"bare",Tamb:ri(20,26),T0:ri(78,90),dispT:0,immersed:false};
      session.bench.dispT=session.bench.T0;
    },
    instructions:{
      ar:{
        works:"حين يترك سائل ساخن في وسط أبرد منه، يفقد الحرارة إلى الوسط المحيط بمعدل يتناسب مع الفرق بين حرارته وحرارة الوسط، وهذا هو قانون نيوتن للتبريد. نتيجة ذلك أن الفرق بين حرارة السائل وحرارة الوسط يتناقص أسيًا مع الزمن: ينخفض بسرعة في البداية، ثم يبطؤ انخفاضه كلما اقترب السائل من حرارة الوسط. وإذا أخذت اللوغاريتم الطبيعي لهذا الفرق، أي ln(T ناقص Ta)، ورسمته مقابل الزمن، تحول المنحنى الأسي إلى خط مستقيم ميله يساوي سالب ثابت التبريد k. اللوغاريتم إذن هو ما يحوّل الانحناء إلى استقامة يمكن قياس ميلها. وثابت k ليس واحدًا لكل الأوعية: الوعاء المعدني المكشوف يبرد أسرع من المعزول، والمعزول أسرع من مزدوج الجدران، ولكل نوع ثابت تبريد خاص به يظل مخفيًا عنك حتى لوحة الاستخراج. مهمتك أن تقيس بنفسك: تشغّل التجربة، وتقرأ حرارة السائل على الترمومتر في لحظات تختارها أنت، وتسجّل كل قراءة مع زمن ساعة الإيقاف، ثم تستخرج k من ميل خطك أنت.",
        moves:"زمن هذه المنصة مضغوط بمقياس معلن أعلى المنصة: كل ثانية حقيقية تمر عليك تساوي ٨ ثوانٍ من زمن التجربة، وساعة الإيقاف المعروضة على المنصة تعرض زمن التجربة لا الزمن الحقيقي، وزمن التبريد في النموذج هو زمن الساعة نفسه. اختر نوع الوعاء من الشرائح أعلى المنصة قبل بدء التشغيل، فتغيير النوع بعد ذلك يبدأ تجربة جديدة ويمسح الصفوف المسجلة. زر بدء التشغيل يشغّل ساعة الإيقاف ويبدأ التبريد معًا، وإيقاف الساعة من زرها أو من زر الإيقاف المؤقت يعلّق الاثنين معًا. الترمومتر أصغر تدريج فيه درجة واحدة، فاقرأ قمة عمود السائل الأحمر على مستوى عينك واكتب قراءتك في خانة الحرارة، ثم اضغط زر تسجيل الصف فيُقترن زمن الساعة في تلك اللحظة تلقائيًا بقراءتك. ويبدأ الترمومتر خارج السائل واقفًا في حامله بجانب الوعاء ويقرأ حرارة الوسط: المس الترمومتر لإنزاله في السائل عبر الغطاء قبل أي قراءة، والمسه مرة أخرى لرفعه إلى حامله، وما دام خارج السائل يعرض حرارة الوسط ويُرفض تسجيل أي صف.",
        steps:[
          "اختر نوع الوعاء من الشرائح أعلى المنصة، ولاحظ حرارة الوسط المعلنة Ta وحرارة السائل الابتدائية T0 ومقياس الزمن المعلن.",
          "المس الترمومتر الواقف في حامله بجانب الوعاء لإنزاله في السائل عبر الغطاء: ما دام خارج السائل فهو يقرأ حرارة الوسط، ولا يمكن تسجيل أي صف حتى تغمره.",
          "اضغط زر بدء التشغيل لبدء التبريد وتشغيل ساعة الإيقاف التي تعرض زمن التجربة.",
          "راقب عمود الترمومتر وهو ينخفض، وفي لحظة تختارها أوقف التشغيل مؤقتًا إن أردت أن تقرأ على مهل، فالتبريد يقف مع الساعة معًا، ثم اقرأ حرارة السائل على الترمومتر واكتبها في خانة قراءة الحرارة، واستأنف التشغيل بعد التسجيل.",
          "اضغط زر «تسجيل الصف»: يضيف الصف زمن الساعة الحالي وقراءتك للحرارة وقيمة ln(T ناقص Ta) المحسوبة من قراءتك أنت.",
          "كرر القراءة والتسجيل في لحظات متباعدة حتى تحصل على ٦ صفوف على الأقل، ووزّعها على مدى واسع من الحرارة، من قرب البداية حتى ينخفض فرق الحرارة كثيرًا، فتوزيع النقاط على مدى واسع هو ما يجعل الميل المستخرج دقيقًا.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك أولًا منحنى التبريد من قراءاتك أنت، فرق الحرارة T ناقص Ta مقابل زمن التجربة t، ثم اللوغاريتم ln(T ناقص Ta) مقابل الزمن نفسه مع خط أفضل مطابقة بالمربعات الصغرى ومعادلته.",
          "اقرأ خطوة الميل في لوحة الاستخراج: الميل يساوي تغيّر اللوغاريتم Δln مقسومًا على المدى الزمني لقراءاتك Δt، وثابت التبريد الذي قسته هو k ويساوي سالب الميل، وقارنه بالقيمة المقبولة لنوع وعائك ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ]},
      en:{
        works:"When a hot liquid is left in cooler surroundings, it loses heat to those surroundings at a rate proportional to the difference between its temperature and the ambient temperature. That is Newton's law of cooling. As a result, the difference between the liquid temperature and the ambient temperature decays exponentially with time: it falls quickly at first, then more slowly as the liquid approaches the ambient temperature. If you take the natural logarithm of that difference, ln(T minus Ta), and plot it against time, the exponential curve becomes a straight line whose slope equals minus the cooling constant k. The logarithm is what straightens the curve so its slope can be measured. The constant k is not the same for every vessel: a bare metal vessel cools faster than an insulated one, and an insulated one faster than a double-walled one, and each type has its own cooling constant, hidden from you until the extraction panel. Your job is to measure it yourself: start the run, read the liquid temperature on the thermometer at moments you choose, record each reading together with the stopwatch time, then extract k from the slope of your own line.",
        moves:"Time on this bench is compressed by a scale stated above the bench: one real second that passes for you equals 8 experiment seconds, the stopwatch shown on the bench displays experiment time rather than real time, and the cooling model's clock is that same stopwatch time. Choose the vessel type from the chips above the bench before starting the run; changing the type afterwards starts a new run and clears the recorded rows. The Start the run button starts the stopwatch and the cooling together, and stopping the watch, from its own button or from the Pause button, holds both together. The thermometer has a least count of one degree, so read the top of the red liquid column at eye level, type your reading into the temperature box, then press Record row: the stopwatch time at that instant is paired with your reading automatically. The thermometer starts out of the liquid, resting in its stand beside the vessel and reading the ambient temperature: tap the thermometer to lower it into the liquid through the lid before any reading, and tap it again to lift it back into its stand; while it is out, its display shows the ambient temperature and recording a row is refused.",
        steps:[
          "Choose the vessel type from the chips above the bench, and note the stated ambient temperature Ta, the initial liquid temperature T0, and the stated time scale.",
          "Tap the thermometer standing in its stand beside the vessel to lower it into the liquid through the lid: while it is out of the liquid it reads the ambient temperature, and no row can be recorded until it is immersed.",
          "Press Start the run to begin the cooling and start the stopwatch, which displays experiment time.",
          "Watch the thermometer column fall, and at a moment you choose, pause the run if you want to read at leisure, because the cooling holds together with the watch; then read the liquid temperature on the thermometer, type it into the temperature reading box, and resume the run after recording.",
          "Press «Record row»: the row adds the current stopwatch time, your temperature reading, and the value of ln(T minus Ta) computed from your own reading.",
          "Repeat the reading and recording at well separated moments until you have at least 6 rows, spread over a wide temperature range, from near the start until the temperature difference has fallen a long way, because spreading the points over a wide range is what makes the extracted slope accurate.",
          "Go down to the graph and extraction section: it first plots your cooling curve, the temperature excess T minus Ta against experiment time t, then the logarithm ln(T minus Ta) against the same time with a least squares best fit line and its equation.",
          "Read the slope step in the extraction panel: the slope equals the change of the logarithm, Δln, divided by the time span of your readings, Δt, and the cooling constant you measured is k, equal to minus the slope. Compare it with the accepted value for your vessel type and your percentage error, then press the finish button."
        ]}
    }
  },
  /* Experiment 3: SPECIFIC HEAT, a calorimeter bench (kind:"bench").
     Each metal has ONE sample of a fixed mass (generated once per
     metal per session, read on the BALANCE instrument). A series of
     runs heats that same sample at different learner-set times, so
     the delivered energy Q = P t varies from run to run; the
     temperature rise of the sample is read on the THERMOMETER
     instrument (initial and final). Recording a row stores the run's
     time, energy Q and rise dT from the learner's own typed readings.
     The graph plots the learner's own dT against Q for one metal;
     because dT = Q/(m c) the fitted line passes through the origin
     with slope 1/(m c), and the extraction takes c = 1/(m x slope)
     from the slope of the learner's own fit. The true specific heat
     of each metal stays hidden until extraction, which unlocks at 5
     runs of one metal at 5 different energies.
     DEEPENING ROUND ACCURACY AUDIT (exhaustive over the full
     generatable space: 4 metals x every mass at the 5 g least count
     x every slider time, perfect learner readings at instrument
     granularity, the standing 15 degree record gate kept): a free
     intercept least squares fit FAILS the calibration rule badly
     (worst extracted c error 41.0 percent on clustered times, still
     6.6 percent with a 2400 J energy span gate), because one-degree
     rounding levered through a free intercept tilts the slope. The
     fit is therefore the through-origin least squares slope
     sum(Q dT)/sum(Q^2), the physically exact line here (no energy,
     no rise): worst extracted c error over every recordable set of
     5 or 6 distinct energies is 2.60 percent (copper, 320 g, times
     75 to 95 s), and 1.87 percent over 105k adversarial larger sets,
     duplicate-weighted multisets and structured time grids, inside
     the 3.5 percent rule with no span gate needed. Every generatable
     sample reaches 5 distinct in-gate energies (its allowed times
     number 20 to 29), so every session stays completable. The
     previous per-row extraction was re-verified on the same space
     before replacement: worst single-row c error 3.28 percent
     (brass, 265 g, 65 s), exactly the perfection pass figure. */
  3:{
    n:3,kind:"bench",
    formula:"Q = P\\,t = m\\,c\\,\\Delta T",
    model:{power:24},
    init(session){
      session.bench={mat:"aluminium",tSec:120,heated:false,heating:false,T1:0,T2:null,tUsed:0,dispT:0,xMat:null,powerOn:false,massByMat:{}};
      newCal2Sample(session);
    },
    instructions:{
      ar:{
        works:"حين يعمل سخان كهربائي قدرته P لمدة t ثانية فإنه يسلّم طاقة حرارية Q = P × t. في هذه التجربة تذهب هذه الطاقة إلى عينة معدن كتلتها m فترتفع حرارتها بمقدار ΔT، وكمية الطاقة اللازمة لذلك هي Q = m × c × ΔT، حيث c هي الحرارة النوعية للمعدن: الطاقة اللازمة لرفع كيلوجرام واحد منه بمقدار درجة واحدة. المعادن تختلف في قيم c اختلافًا واضحًا، فالألومنيوم يحتاج طاقة أكبر بكثير من النحاس لتحقيق الارتفاع نفسه، ولهذا تستطيع من قياس c أن تميّز المعدن. ولن تكتفي هنا بتشغيل واحد: العينة نفسها من المعدن تُسخَّن مرات عدة بأزمنة تسخين مختلفة، فتختلف الطاقة المسلمة من تشغيل لآخر، وتسجّل في كل تشغيل الطاقة Q وارتفاع الحرارة ΔT. ولأن ΔT تساوي Q مقسومة على (m × c)، فإن رسم ارتفاع الحرارة مقابل الطاقة يعطي خطًا مستقيمًا يمر بنقطة الأصل، ميله يساوي ١ ÷ (m × c)، ومن ميل خطك أنت تستخرج c. أنت هنا من يقيس: تقرأ الكتلة على الميزان، وتتحكم في زمن التسخين، وتقرأ الحرارة الابتدائية والنهائية على الترمومتر.",
        moves:"اختر معدن العينة من الشرائح أعلى المنصة: لكل معدن عينة واحدة ثابتة الكتلة تستخدمها في كل تشغيلات هذا المعدن، فيعرض الميزان كتلتها ويعرض الترمومتر حرارة العينة الابتدائية. مصدر الطاقة الذي يغذي السخان يبدأ مطفأ: لمبته مطفأة، ومنزلق زمن التسخين معطّل، وحرارة العينة ثابتة عند قيمتها الابتدائية، ويُرفض تسجيل أي صف. شغّله بلمس مفتاحه المتأرجح على واجهة المصدر فتضيء لمبته ويعمل المنزلق وزر السخان، ولمسه مرة أخرى يطفئه فيتوقف التسخين وتثبت حرارة العينة حيث هي ويتوقف التسجيل من جديد. الميزان أصغر تدريج فيه ٥ جم والترمومتر أصغر تدريج فيه درجة واحدة، فاقرأ كل أداة على مستوى عينك واكتب قراءتك في خاناتها. حرّك منزلق زمن التسخين لتختار الزمن، فزمن التشغيل هو ما يغيّر الطاقة المسلمة Q = P × t من تشغيل لآخر، ثم اضغط زر تشغيل السخان وراقب عمود الترمومتر وهو يصعد حتى يستقر عند الحرارة النهائية. زر تشغيل جديد يلغي التشغيل الحالي ويعيد العينة نفسها إلى حرارة ابتدائية جديدة، فتبقى العينة وكتلتها كما هما. وتبديل المعدن ينقلك إلى عينة ذلك المعدن وكتلتها، وصفوف كل معدن محفوظة في الجدول.",
        steps:[
          "اختر معدن العينة من الشرائح أعلى المنصة، ولاحظ أن كل تشغيلات هذا المعدن ستستخدم العينة نفسها وبالكتلة نفسها.",
          "شغّل مصدر الطاقة بلمس مفتاحه المتأرجح على واجهة المصدر، وتأكد أن لمبته أضاءت.",
          "اقرأ كتلة العينة على الميزان القرصي واكتبها في خانة الكتلة بالجرام.",
          "اقرأ حرارة العينة الابتدائية على الترمومتر واكتبها في خانة الحرارة الابتدائية.",
          "اختر زمن التسخين بالمنزلق، وتذكّر أن الطاقة المسلمة Q تساوي قدرة السخان الثابتة مضروبة في الزمن الذي اخترته، وأن تغيير الزمن من تشغيل لآخر هو ما يعطيك الطاقات المختلفة.",
          "اضغط زر تشغيل السخان وانتظر حتى يستقر عمود الترمومتر عند الحرارة النهائية، ثم اقرأها واكتبها في خانة الحرارة النهائية.",
          "اضغط زر «تسجيل الصف»: يحسب الصف الطاقة Q وارتفاع الحرارة ΔT من قراءاتك أنت، ثم تبرد العينة نفسها وتجهز ل«تشغيل جديد».",
          "كرّر القياس على المعدن نفسه حتى تسجّل ٥ تشغيلات على الأقل بطاقات مختلفة، أي بأزمنة تسخين مختلفة. وتذكّر أن الصف لا يُسجَّل إلا إذا كان ارتفاع الحرارة ١٥ درجة على الأقل، فاختر أزمنة طويلة بما يكفي للوصول إلى هذا الارتفاع.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك ارتفاع الحرارة ΔT مقابل الطاقة Q من صفوفك أنت، مع خط أفضل مطابقة يمر بنقطة الأصل. واقرأ خطوة الميل في لوحة الاستخراج: الميل يساوي تغيّر ارتفاع الحرارة Δ(ΔT) مقسومًا على مدى الطاقة ΔQ لتشغيلاتك، والحرارة النوعية التي قستها هي c وتساوي ١ ÷ (الكتلة × الميل). قارنها بالقيمة المقبولة لمعدنك ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ]},
      en:{
        works:"When an electric heater of power P runs for t seconds it delivers thermal energy Q = P × t. In this experiment that energy goes into a metal sample of mass m and raises its temperature by ΔT, and the energy needed for that is Q = m × c × ΔT, where c is the specific heat of the metal: the energy needed to raise one kilogram of it by one degree. Metals differ clearly in their c values: aluminium needs far more energy than copper for the same rise, which is why measuring c can identify a metal. Here you will not stop at a single run: the same sample of the metal is heated several times at different heating times, so the energy delivered differs from run to run, and for every run you record the energy Q and the temperature rise ΔT. Because ΔT equals Q divided by (m × c), plotting the temperature rise against the energy gives a straight line through the origin whose slope equals 1 / (m × c), and from the slope of your own line you extract c. Here you are the one who measures: you read the mass on the balance, you control the heating time, and you read the initial and final temperatures on the thermometer.",
        moves:"Choose the sample metal from the chips above the bench: each metal has one sample of a fixed mass that you use for every run of that metal, so the balance shows its mass and the thermometer shows the initial temperature of the sample. The power supply feeding the heater starts switched off: its lamp is dark, the heating time slider is disabled, the sample temperature stays at its initial value, and recording a row is refused. Switch it on by tapping the rocker switch on the front of the supply: its lamp lights and the slider and the heater button work; tapping the switch again turns it off, heating stops, the sample temperature holds where it is, and recording is refused again. The balance has a least count of 5 g and the thermometer a least count of 1 degree, so read each instrument at eye level and type your reading into its box. Move the heating time slider to choose the time, because the run time is what changes the energy delivered, Q = P × t, from run to run, then press Switch on the heater and watch the thermometer column climb until it settles at the final temperature. The New run button discards the current run and brings the same sample back to a fresh initial temperature, so the sample and its mass stay exactly as they are. Switching the metal takes you to that metal's sample and mass, and every metal's rows stay in the table.",
        steps:[
          "Choose the sample metal from the chips above the bench, and note that every run of this metal will use the same sample with the same mass.",
          "Switch the power supply on by tapping the rocker switch on its front, and check that its lamp has lit.",
          "Read the mass of the sample on the dial balance and type it into the mass box, in grams.",
          "Read the initial temperature of the sample on the thermometer and type it into the initial temperature box.",
          "Choose the heating time with the slider, and remember that the energy delivered, Q, equals the fixed heater power multiplied by the time you chose, and that changing the time from run to run is what gives you the different energies.",
          "Press Switch on the heater and wait until the thermometer column settles at the final temperature, then read it and type it into the final temperature box.",
          "Press «Record row»: the row computes the energy Q and the temperature rise ΔT from your own readings, and the same sample then cools and is ready for a new run.",
          "Repeat the measurement on the same metal until you have recorded at least 5 runs at different energies, that is, at different heating times. Remember that a row is recorded only if the temperature rise is at least 15 degrees, so choose times long enough to reach that rise.",
          "Go down to the graph and extraction section: it plots your temperature rise ΔT against the energy Q from your own rows, with a best fit line through the origin. Read the slope step in the extraction panel: the slope equals the change of the temperature rise, Δ(ΔT), divided by the energy span of your runs, ΔQ, and the specific heat you measured is c, equal to 1 / (mass × slope). Compare it with the accepted value for your metal and your percentage error, then press the finish button."
        ]}
    }
  },
  /* Experiment 4: THERMAL CONDUCTION, a Searle-style bar bench
     (kind:"bench"). A metal bar joins a steam chest to a water-cooled
     end. The bar length L between the two thermometer points and the
     bar cross-section A are stated on the bench, and the true
     conductivity k of the chosen metal stays hidden until extraction.
     DEEPENING ROUND: the bench now runs a SERIES of steady states.
     A steam supply level control (low, medium, high) sets the steam
     pressure; each level is its own steady state with its own whole
     degree bar temperatures T1 and T2, its own bar difference and
     its own heat rate, all generated per metal so that both sides
     agree exactly at every level: the bar difference at the medium
     and low levels is 0.80 and 0.62 of the high level difference
     (rounded to whole degrees, always three distinct values), T1
     falls by 8 to 12 degrees per level, and at each level the water
     flow rate is derived from that level's bar side heat rate and
     its whole degree water rise. At steady state the learner reads
     the two bar temperatures on two THERMOMETER instruments, the
     cooling water inlet and outlet temperatures on two more
     thermometer readings (entering the rise they work out
     themselves), and the water flow rate by collecting a volume in
     the GRADUATED CYLINDER over a STOPWATCH interval. Each recorded
     row computes the conducted heat rate from the water side,
     Q = m_dot x cw x rise with cw stated on the bench, and then the
     row's k from the bar gradient formula. Four rows for one metal
     covering all three steam levels unlock the graph and
     extraction: the learner's own Q is plotted against their own
     bar difference (T1 - T2), a through-origin least squares line
     is fitted (no gradient, no heat flow), and k comes from the
     slope of their own fit, k = slope x L / A, with the slope step
     shown explicitly, as in Experiments 2 and 3. Each metal's
     generated state is cached for the session, so switching metals
     away and back returns the same bar, the same geometry and the
     same three steady states, and every row stores its metal's L
     and A so the extraction groups rows by one consistent geometry.
     PERFECTION PASS ACCURACY AUDIT (kept, re-verified in the
     deepening round over the whole generatable space: 4 metals x
     every L, diameter, T1 and bar temperature difference, 6174
     sessions, crossed with every collection choice): every
     generated temperature is a whole degree, so a perfect learner's
     thermometer readings and water rise are exact, and the flow
     rate is derived from the rounded whole-degree water rise, so
     the two sides agree exactly. The one granularity that bites is
     the cylinder's 2 mL least count: a perfect learner's row k
     error is the volume rounding ratio, up to 33% on a 3 mL
     collection and still 4.8% at 21 mL. The bench therefore
     carries a RECORD GATE, stated on the bench in both languages:
     no row is recorded with a collected volume below 40 mL.
     Re-audited under the gate (typed volume 40 to 100 mL, true
     volume adversarially a full half least count off, stopwatch
     display truncated to centiseconds), the worst row k and row Q
     error over every generatable session is 2.60% (aluminium,
     L = 0.25 m, d = 26 mm, 40 mL typed over a true 39 mL), inside
     the 3.5% calibration rule, and a valid in-gate collection
     exists for every session (rates run 0.70 to 1.79 mL/s, so
     40 mL takes 22 to 57 s of the 100 mL cylinder).
     DEEPENING ROUND ACCURACY AUDIT (exhaustive over the new
     generatable space: 4 metals x every L, diameter, high level
     T1 and bar difference, inlet temperature and both T1 drops,
     1,080,450 session variants x 3 steam levels): the three bar
     differences are always distinct, T2 always stays above the
     inlet temperature, every water rise is a whole number of
     degrees from 1 to 8 (the clamp minimum is 1, reached only by
     the lowest heat rate level and metal combinations; the rise
     is a difference of two whole degree thermometer readings, so
     it stays exact for a perfect learner), and the level flow
     rates run 0.83 to 2.10 mL/s, so 40 mL takes at most 48 s at
     every level of every session and no level fills the 100 mL
     cylinder in under 47 s. The through-origin slope error of a
     perfect learner is a weighted mean of the row errors with
     weights (T1 - T2) squared, so it cannot exceed the worst row
     error, 2.60%; confirmed directly on 7,872 adversarial row
     sets (4 to 6 rows covering all three levels, typed volumes
     40 to 100 mL, every row's true volume pushed a full half
     least count in the slope-worsening direction): worst
     extracted k error 2.55%, inside the 3.5% calibration rule,
     and every generatable session reaches four in-gate rows
     covering all three levels, so every session stays
     completable. */
  4:{
    n:4,kind:"bench",
    formula:"Q = k\\,A\\,\\frac{T_1 - T_2}{L} = \\dot{m}\\,c_w\\,\\Delta T_w",
    model:{cw:4186},
    init(session){
      session.bench={mat:"copper",xMat:null,vol:0,collecting:false,valveOpen:false,level:1,levelKey:"med",states:{}};
      newSearleState(session);
    },
    instructions:{
      ar:{
        works:"في جهاز سيرل لقياس التوصيل الحراري يصل قضيب معدني بين صندوق بخار ساخن وطرف يبرَّد بماء جارٍ. عند الوصول إلى الحالة المستقرة تستقر درجات الحرارة على القضيب فلا تتغير أي قراءة مع الزمن، وتسري الحرارة عبر القضيب بمعدل ثابت واحد. قانون فورييه يعطي معدل الحرارة الموصلة عبر القضيب: Q يساوي معامل التوصيل k في مساحة المقطع A في فرق الحرارة بين نقطتين على القضيب (T1 ناقص T2)، مقسومًا على المسافة L بين النقطتين. وهذه الحرارة نفسها هي التي يمتصها ماء التبريد الجاري عند الطرف البارد، فمعدلها يساوي أيضًا معدل تدفق كتلة الماء مضروبًا في حرارته النوعية cw في ارتفاع حرارته ΔTw. ولأن الجانبين يقيسان معدل الحرارة نفسه، يجب أن يتفقا تمامًا. ولن تكتفي هنا بحالة مستقرة واحدة: تستطيع تغيير ضغط البخار المغذي للصندوق بين ثلاثة مستويات، وكل مستوى يعطي حالة مستقرة مختلفة، حرارتا قضيب مختلفتين وفرق حرارة مختلفًا ومعدل حرارة Q مختلفًا، بينما يبقى k ثابت المعدن نفسه في المستويات كلها. ولأن Q تتناسب مع فرق الحرارة (T1 ناقص T2) تناسبًا طرديًا، فإن رسم Q التي تقيسها من جهة الماء مقابل فرق الحرارة الذي تقرؤه على القضيب يعطي خطًا مستقيمًا يمر بنقطة الأصل، ميله يساوي k في A مقسومًا على L، ومن ميل خطك أنت تستخرج معامل التوصيل k لمعدن القضيب، وهو ثابت يظل مخفيًا عنك حتى لوحة الاستخراج.",
        moves:"صمام البخار ذو العجلة أعلى صندوق البخار يبدأ مغلقًا: ما دام مغلقًا لا يصل بخار إلى القضيب، فتقرأ كل الترمومترات حرارة الوسط المحيط، وتبقى أسطوانة الجمع فارغة، ويُرفض تسجيل أي صف، فالمس عجلة الصمام لفتحه قبل أي قياس. وحين يكون الصمام مفتوحًا تصل المنصة إلى الحالة المستقرة فتثبت قراءات كل الترمومترات ولا تتغير، ولمس العجلة مرة أخرى يغلق الصمام فتعود المنصة إلى حالتها الباردة. وتحت شرائح المعدن شرائح مستوى البخار الثلاثة: منخفض ومتوسط وعالٍ، وهي تضبط ضغط البخار الواصل إلى الصندوق، وترى أثرها في إبرة مقياس الضغط على الصندوق وفي قراءات الترمومترات. كل مستوى حالة مستقرة كاملة بقراءاتها الثابتة الخاصة بها، وتبديل المستوى يبدأ جمعًا جديدًا فيفرّغ الأسطوانة، أما الصفوف المسجلة فتبقى في الجدول معلّمة بمستواها. وتبديل معدن القضيب ينقلك إلى قضيب ذلك المعدن بحالاته المستقرة الثلاث الخاصة به، والعودة إلى معدن سابق تعيد قضيبه نفسه بحالاته نفسها. ترمومتران على القضيب يعرضان T1 عند النقطة القريبة من صندوق البخار وT2 عند النقطة البعيدة عنه، وترمومتران آخران يعرضان حرارة ماء التبريد عند دخوله وخروجه، وارتفاع حرارة الماء هو الفرق بين قراءتيك لهما وتحسبه وتكتبه أنت بنفسك. ومعدل تدفق الماء تقيسه بجمع الماء: افتح الصنبور فيبدأ الماء يملأ الأسطوانة المدرجة بمعدل ثابت، وشغّل ساعة الإيقاف بيدك في اللحظة نفسها تقريبًا، وبعد زمن تختاره أغلق الصنبور وأوقف الساعة، ثم اقرأ الحجم المجموع عند أسفل المنحنى الهلالي واكتب الحجم والزمن اللذين قرأتهما. المعطيات المعلنة على المنصة: طول القضيب L بين نقطتي الترمومترين، وقطر القضيب الذي تحسب منه مساحة المقطع A، والحرارة النوعية للماء cw وتساوي 4186 جول/(كجم·K).",
        steps:[
          "اختر معدن القضيب من الشرائح أعلى المنصة، ولاحظ المعطيات المعلنة: الطول L بين نقطتي القياس، وقطر القضيب ومساحة مقطعه A، والحرارة النوعية للماء cw.",
          "افتح صمام البخار بلمس عجلته أعلى صندوق البخار، وتأكد أن قراءات الترمومترات استقرت عند قيم الحالة المستقرة وأن البخار يتصاعد من الصندوق.",
          "اختر مستوى البخار من الشرائح تحت شرائح المعدن: منخفض أو متوسط أو عالٍ، فكل مستوى حالة مستقرة مختلفة بحرارتي قضيب خاصتين به.",
          "اقرأ حرارة النقطة الساخنة T1 وحرارة النقطة الباردة T2 على ترمومتري القضيب واكتبهما في خانتيهما.",
          "اقرأ حرارة ماء التبريد عند الدخول وعند الخروج على الترمومترين، واحسب ارتفاع حرارة الماء ΔTw بنفسك واكتبه في خانة الارتفاع.",
          "اضغط زر فتح الصنبور لبدء جمع الماء في الأسطوانة المدرجة، وشغّل ساعة الإيقاف بيدك في اللحظة نفسها تقريبًا.",
          "اجمع ٤٠ مل على الأقل، ثم أغلق الصنبور وأوقف ساعة الإيقاف، واقرأ الحجم المجموع في الأسطوانة عند أسفل المنحنى الهلالي.",
          "اكتب الحجم المجموع بالملليلتر وزمن الجمع بالثانية في خانتيهما، ثم اضغط زر «تسجيل الصف»: يحسب الصف معدل الحرارة Q من جهة الماء، ثم معامل التوصيل k من صيغة تدرج القضيب عند هذا المستوى.",
          "بدّل مستوى البخار وكرر القياس عند المستويات الثلاثة كلها حتى تسجل ٤ صفوف على الأقل لمعدن واحد تغطي المستويات الثلاثة، فكل مستوى يعطيك نقطة مختلفة على الرسم: فرق حرارة مختلف وQ مختلفة.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك Q مقابل فرق الحرارة (T1 ناقص T2) من صفوفك أنت، مع خط أفضل مطابقة يمر بنقطة الأصل. واقرأ خطوة الميل في لوحة الاستخراج: الميل يساوي تغيّر Q على مدى فروق الحرارة لصفوفك مقسومًا على هذا المدى، ومعامل التوصيل الذي قسته هو k ويساوي الميل مضروبًا في L ومقسومًا على A. قارنه بالقيمة المقبولة لمعدنك ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ]},
      en:{
        works:"In Searle's apparatus for measuring thermal conductivity, a metal bar joins a steam chest to an end cooled by running water. Once the steady state is reached, the temperatures along the bar settle and no reading changes with time, and heat flows through the bar at one constant rate. Fourier's law gives the rate of heat conducted through the bar: Q equals the conductivity k times the cross-sectional area A times the temperature difference between two points on the bar (T1 minus T2), divided by the distance L between the points. That same heat is what the cooling water carries away at the cold end, so its rate also equals the mass flow rate of the water times its specific heat cw times its temperature rise ΔTw. Because both sides measure the same heat rate, they must agree exactly. Here you will not stop at a single steady state: you can change the pressure of the steam feeding the chest between three levels, and each level gives a different steady state, with different bar temperatures, a different temperature difference and a different heat rate Q, while k stays the same constant of the metal at every level. Because Q is directly proportional to the temperature difference (T1 minus T2), plotting the Q you measure from the water side against the temperature difference you read on the bar gives a straight line through the origin whose slope equals k times A divided by L, and from the slope of your own line you extract the conductivity k of the bar metal, a constant that stays hidden from you until the extraction panel.",
        moves:"The steam valve, a wheel on top of the steam chest, starts closed: while it is closed no steam reaches the bar, every thermometer reads the ambient temperature, the collecting cylinder stays empty, and recording any row is refused, so tap the valve wheel to open it before you measure. With the valve open the bench reaches the steady state and every thermometer reading stays constant; tapping the wheel again closes the valve and the bench returns to its cold state. Below the metal chips are the three steam level chips, low, medium and high, which set the pressure of the steam reaching the chest; you can see their effect in the needle of the pressure gauge on the chest and in the thermometer readings. Each level is a complete steady state with its own constant readings, and switching the level starts a fresh collection, so the cylinder empties, while recorded rows stay in the table marked with their level. Switching the bar metal takes you to that metal's bar with its own three steady states, and returning to an earlier metal brings back the same bar with the same states. Two thermometers on the bar show T1 at the point near the steam chest and T2 at the point further from it, and two more thermometers show the cooling water temperature at its inlet and its outlet; the water temperature rise is the difference between your two readings, which you work out and enter yourself. You measure the water flow rate by collecting water: open the tap and the water starts filling the graduated cylinder at a steady rate, start the stopwatch with your own hand at about the same instant, and after a time of your choosing close the tap and stop the watch, then read the collected volume at the bottom of the meniscus and type the volume and the time you read. The data stated on the bench: the bar length L between the two thermometer points, the bar diameter from which the cross-section A follows, and the specific heat of water cw, equal to 4186 J/(kg K).",
        steps:[
          "Choose the bar metal from the chips above the bench, and note the stated data: the length L between the measuring points, the bar diameter and its cross-section A, and the specific heat of water cw.",
          "Open the steam valve by tapping its wheel on top of the steam chest, and check that the thermometer readings have settled at their steady state values and steam is drifting from the chest.",
          "Choose the steam level from the chips below the metal chips: low, medium or high, because each level is a different steady state with its own pair of bar temperatures.",
          "Read the hot point temperature T1 and the cold point temperature T2 on the two bar thermometers and type them into their boxes.",
          "Read the cooling water temperature at the inlet and at the outlet on their thermometers, work out the water temperature rise ΔTw yourself, and type it into the rise box.",
          "Press Open the tap to start collecting water in the graduated cylinder, and start the stopwatch with your own hand at about the same instant.",
          "Collect at least 40 mL, then close the tap and stop the stopwatch, and read the collected volume in the cylinder at the bottom of the meniscus.",
          "Type the collected volume in millilitres and the collection time in seconds into their boxes, then press «Record row»: the row computes the heat rate Q from the water side, then the conductivity k from the bar gradient formula at this level.",
          "Change the steam level and repeat the measurement at all three levels until you have recorded at least 4 rows for one metal covering all three levels, because each level gives you a different point on the graph: a different temperature difference and a different Q.",
          "Go down to the graph and extraction section: it plots your Q against the temperature difference (T1 minus T2) from your own rows, with a best fit line through the origin. Read the slope step in the extraction panel: the slope equals the change of Q across the temperature difference span of your rows divided by that span, and the conductivity you measured is k, equal to the slope multiplied by L and divided by A. Compare it with the accepted value for your metal and your percentage error, then press the finish button."
        ]}
    }
  },
  /* Experiment 5: LINEAR THERMAL EXPANSION, a metal rod bench
     (kind:"bench"). The rod length L0 = 1.000 m and the initial
     temperature T0 are stated. The learner sets a temperature rise,
     reads the final temperature on the THERMOMETER instrument and the
     length increase on the DIAL GAUGE instrument, and records rows of
     material, dT and dL. Five rows at different dT for one material
     unlock the graph of dL against dT; the slope of the best fit line
     is alpha times L0, from which the learner's alpha is extracted.
     The true alpha of each metal stays hidden until extraction. */
  5:{
    n:5,kind:"bench",
    formula:"\\Delta L = \\alpha\\,L_0\\,\\Delta T",
    model:{L0:1.000},
    init(session){
      session.bench={mat:"aluminium",gMat:null,rise:40,heated:false,heating:false,T0:ri(18,24),T2:null,dL:null,dispL:0,valveOpen:false};
    },
    instructions:{
      ar:{
        works:"حين ترتفع حرارة قضيب معدني تتباعد ذراته فيزداد طوله بمقدار ΔL يتناسب مع طوله الأصلي L0 ومع ارتفاع الحرارة ΔT، وفق العلاقة ΔL = α × L0 × ΔT. الثابت α هو معامل التمدد الطولي للمعدن، وهو صغير جدًا، من مرتبة 0.00001 لكل درجة، فاستطالة قضيب طوله متر كامل عند تسخينه عشرات الدرجات لا تتجاوز ملليمترين اثنين. لهذا لا تصلح المسطرة العادية هنا، وتُقاس الاستطالة بمقياس قرصي دقيق أصغر تدريج فيه 0.01 مم. في هذه التجربة تسخّن القضيب بمقادير مختلفة من ΔT وتقرأ الاستطالة بنفسك، ثم ترسم ΔL مقابل ΔT، فيكون ميل خط أفضل مطابقة مساويًا α × L0، ومن هذا الميل تستخرج α لمعدنك وتقارنه بالقيمة المقبولة.",
        moves:"المقياس القرصي في نهاية القضيب: مكبسه يلامس الطرف الحر للقضيب، فكلما تمدد القضيب دفع المكبس. الإبرة الكبيرة تدور دورة كاملة كلما تحرك المكبس ١ مم واحد، والقرص مقسم إلى ١٠٠ قسم متساوٍ، فكل قسم يساوي 0.01 مم. القرص الصغير داخل القرص الكبير يعدّ الدورات الكاملة للإبرة، أي الملليمترات الكاملة. القراءة الكلية إذن تساوي الملليمترات الكاملة على القرص الصغير زائد عدد أقسام الإبرة الكبيرة مضروبًا في 0.01 مم: فإذا كان القرص الصغير عند ١ والإبرة الكبيرة عند القسم ٨٤ فالاستطالة 1.84 مم. حرارة القضيب الابتدائية T0 معلنة أعلى المنصة ويعرضها الترمومتر قبل التسخين، وبعد التسخين يعرض الترمومتر الحرارة النهائية، وارتفاع الحرارة ΔT هو الفرق بين قراءتك النهائية وبين T0.",
        steps:[
          "اختر معدن القضيب من الشرائح أعلى المنصة، ولاحظ الحرارة الابتدائية المعلنة T0 وطول القضيب L0 = 1.000 م.",
          "افتح صمام البخار بلمس عجلته على مدخل البخار أعلى غلاف البخار، وتأكد أن العجلة دارت ربع دورة: من دون بخار يبقى القضيب باردًا والمقياس عند الصفر، ولا يمكن تسجيل أي صف.",
          "اختر ارتفاع الحرارة المستهدف بمنزلق التسخين.",
          "اضغط زر تسخين القضيب وانتظر حتى يستقر الترمومتر عند الحرارة النهائية وتستقر إبرة المقياس القرصي.",
          "اقرأ الحرارة النهائية على الترمومتر واكتبها في خانة الحرارة النهائية.",
          "اقرأ الاستطالة ΔL على المقياس القرصي: الملليمترات الكاملة من القرص الصغير، زائد أقسام الإبرة الكبيرة مضروبة في 0.01 مم، واكتب الناتج في خانة الاستطالة.",
          "اضغط زر «تسجيل الصف»: يحسب الصف ارتفاع الحرارة ΔT من قراءتك للحرارة النهائية ناقص T0، ويضيف الصف إلى الجدول، ثم يبرد القضيب تلقائيًا استعدادًا للمحاولة التالية.",
          "كرّر القياس عند ارتفاعات حرارة مختلفة حتى تسجّل ٥ صفوف على الأقل لمعدن واحد، واحرص أن تكون ارتفاعات الحرارة مختلفة ومتباعدة لتكون نقطة الرسم موزعة جيدًا.",
          "في قسم «الرسم والاستخراج» اختر المعدن، واقرأ ميل خط أفضل مطابقة، واستخرج α من العلاقة α = الميل ÷ L0، وقارن نتيجتك بالقيمة المقبولة لمعدنك ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ]},
      en:{
        works:"When the temperature of a metal rod rises, its atoms move further apart and its length grows by ΔL, in proportion to its original length L0 and to the temperature rise ΔT, according to ΔL = α × L0 × ΔT. The constant α is the linear expansion coefficient of the metal, and it is very small, of the order of 0.00001 per degree, so a rod a full metre long heated by tens of degrees lengthens by no more than about two millimetres. An ordinary ruler is useless here, and the expansion is measured with a precision dial gauge whose least count is 0.01 mm. In this experiment you heat the rod by several different amounts ΔT and read the expansion yourself, then plot ΔL against ΔT: the slope of the best fit line equals α × L0, and from that slope you extract α for your metal and compare it with the accepted value.",
        moves:"The dial gauge sits at the end of the rod: its plunger touches the free end of the rod, so as the rod expands it pushes the plunger in. The large needle makes one full revolution for every 1 mm of plunger travel, and the dial is divided into 100 equal divisions, so each division is 0.01 mm. The small dial inside the large one counts the needle's whole revolutions, that is the whole millimetres. The total reading is therefore the whole millimetres on the small dial plus the large needle's divisions multiplied by 0.01 mm: if the small dial stands at 1 and the large needle at division 84, the expansion is 1.84 mm. The rod's initial temperature T0 is stated above the bench and the thermometer shows it before heating; after heating the thermometer shows the final temperature, and the rise ΔT is your final reading minus T0.",
        steps:[
          "Choose the rod metal from the chips above the bench, and note the stated initial temperature T0 and the rod length L0 = 1.000 m.",
          "Open the steam valve by tapping its wheel on the steam inlet above the steam jacket, and check that the wheel has turned a quarter turn: without steam the rod stays cold, the gauge stays at zero, and no row can be recorded.",
          "Choose the target temperature rise with the heating slider.",
          "Press Heat the rod and wait until the thermometer settles at the final temperature and the dial gauge needle comes to rest.",
          "Read the final temperature on the thermometer and type it into the final temperature box.",
          "Read the expansion ΔL on the dial gauge: the whole millimetres from the small dial, plus the large needle's divisions multiplied by 0.01 mm, and type the result into the expansion box.",
          "Press «Record row»: the row works out the temperature rise ΔT from your final temperature reading minus T0, adds the row to the table, and the rod then cools automatically, ready for the next run.",
          "Repeat the measurement at different temperature rises until you have at least 5 rows for one metal, and keep the rises different and well spread out so the graph points are well distributed.",
          "In the graph and extraction section, choose the metal, read the slope of the best fit line, extract α from α = slope / L0, compare your result with the accepted value for your metal and your percentage error, then press the finish button."
        ]}
    }
  }
};

/* ---------- Bench engine ---------- */
let LAB_SESSION=null;
function startBenchLab(exp){
  if(LAB_SESSION)LAB_SESSION.alive=false;
  const def=LAB_DEFS[exp.n];if(!def)return;
  const session={exp,def,params:{},running:false,hasRun:false,phase:0,rows:[],sw:null,sceneApi:null,alive:true,view:"bench",finished:false,onParam:null};
  (def.params||[]).forEach(p=>{session.params[p.key]=p.def;});
  LAB_SESSION=session;
  /* Multi-station labs: generate every station's hidden true values now,
     once per session entry, at the instrument's real granularity. Each
     station holds several targets (descriptor reads count), all distinct
     within the station, and the learner works through them in turn. */
  if(def.kind==="stations"){
    session.curStation=0;
    session.stations=def.stations.map(sd=>{
      const cnt=sd.reads||1,used=new Set(),targets=[];
      for(let k=0;k<cnt;k++){
        let v=sd.gen(),guard=0;
        while(used.has(v)&&guard++<60)v=sd.gen();
        used.add(v);
        const tg={trueV:v,reading:null};
        if(sd.genExtra)tg.extra=sd.genExtra();
        targets.push(tg);
      }
      const st={def:sd,targets:targets,cur:0,ballT0:null,ballDone:false};
      /* The micrometer station's spindle lock starts engaged; the state
         lives on the station object and survives repaints. */
      if(sd.key==="micrometer")st.locked=true;
      return st;
    });
  }
  /* Run benches (kind:"bench") keep their apparatus state in
     session.bench, initialised by the descriptor itself. */
  if(def.kind==="bench"&&def.init)def.init(session);
  /* Instructions-once: the instructions view opens automatically the first
     time this learner enters this lab; the flag is per experiment. */
  let seen=false;
  try{seen=localStorage.getItem("il_lab_instr_"+exp.n)==="1";}catch(e){}
  if(!seen){
    try{localStorage.setItem("il_lab_instr_"+exp.n,"1");}catch(e){}
    renderLabInstructions(session,false);
  }else{
    renderLabHome(session);
  }
}
/* Returning from the instructions panel to the bench: the bench
   is rebuilt from the standing session state (rows, captures and
   stage progress all live on the session object, so nothing is
   reset by the round trip). If the first rebuild somehow leaves
   the instructions panel in place, retry once — a return button
   that does nothing must never strand the learner on the panel. */
function labReturnToBench(session){
  try{renderLabHome(session);}catch(e){}
  const st=document.getElementById("expStage");
  if(st&&st.querySelector("#labStartBtn")){try{renderLabHome(session);}catch(e){}}
}
function renderLabInstructions(session,resume){
  session.view="instr";
  const def=session.def;
  const ins=LANG==="en"?def.instructions.en:def.instructions.ar;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.classList.remove("ws-on");
  stage.innerHTML=`
   <h2>${T("تعليمات التجربة","Experiment instructions")}</h2>
   <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
   <h3>${T("كيف تعمل التجربة","How the experiment works")}</h3>
   <p>${ins.works||ins.aim||""}</p>
   <h3>${T("كيف تتحرك الأشياء وتُشغَّل","How things move and operate")}</h3>
   <p>${ins.moves||ins.idea||""}</p>
   <h3>${T("خطوات التنفيذ","What to do, step by step")}</h3>
   <ol class="lab-steps">${(ins.steps||[]).map(s=>`<li>${s}</li>`).join("")}</ol>
   ${ins.extract?`<h3>${T("الاستخراج","Extraction")}</h3><p>${ins.extract}</p>`:""}
   ${ins.watch?`<h3>${T("انتبه","Watch out")}</h3><p>${ins.watch}</p>`:""}
   ${[2,3,4,5,6,7,8,9,10,13,14,15,20,21,22,24,25,28,31,32,40,43,45,46,47,48,49,59,62,63,64,65,66,67,68,69,71,72,73,74,75,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100].indexOf(session.exp)>=0?`<h3>${T("القراءات المكتوبة والتصحيح","Typed readings and marking")}</h3><p>${T("كل قراءة على هذه المنصة تقرأها بنفسك من التدريج أو العلامة أو العداد وتكتبها بلوحة مفاتيح أوربيتا عند التسجيل، وتتسجل كما كتبتها في الجدول والرسم والاستخراج؛ القراءة الخاطئة المعقولة تنقص درجتك، ولا تُرفض إلا القراءة المستحيلة خارج مدى الجهاز وبسبب مسمّى. أقل عدد قراءات محسوبة ست، والتصحيح من 100 بفئات الانحراف: الدرجة الكاملة حتى 1.5٪ ثم 95 و90 و80 و65 و50 و35 و20 كلما كبر الانحراف.","Every reading on this bench you read yourself from the scale, marker or meter and type on the Orbita keypad when recording; it is recorded exactly as typed in the table, graph and extraction. A wrong-but-plausible reading costs marks, and only an impossible reading outside the instrument range is rejected, by name. At least six counted readings are required, and marking is out of 100 by deviation bands: full marks within 1.5%, then 95, 90, 80, 65, 50, 35 and 20 as deviation grows.")}</p>`:""}
   <button class="btn primary block" id="labStartBtn" style="min-height:54px">${resume?T("العودة إلى المنصة","Back to the bench"):T("ابدأ التجربة","Start the experiment")}</button>`;
  try{typesetInlineTex(stage);}catch(e){}
  document.getElementById("labStartBtn").onclick=()=>labReturnToBench(session);
  window.scrollTo(0,0);
}
function renderBench(session){
  session.view="bench";
  const exp=session.exp,def=session.def;
  const stage=document.getElementById("expStage");if(!stage)return;
  if(!session.sw&&def.instruments.indexOf("stopwatch")>=0)session.sw=LAB_INSTRUMENTS.stopwatch();
  const osc=def.model.oscillations;
  const paramHtml=def.params.map(p=>`
    <label class="fldlbl" for="labP-${p.key}">${LANG==="en"?p.en:p.ar}: <b id="labPV-${p.key}"></b></label>
    <input type="range" id="labP-${p.key}" min="${p.min}" max="${p.max}" step="${p.step}" value="${session.params[p.key]}">`).join("");
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-scene" id="labScene" dir="ltr"></div>
   <p class="small" id="labClampNote" style="margin-top:8px"></p>
   <div id="labInst"></div>
   ${paramHtml}
   <button class="btn primary block" id="labRelBtn" style="margin-top:6px"></button>
   <button class="btn amber block" id="labRecord" style="margin-top:10px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="labHint"></p>
   <div id="labTableCard" style="display:none">
     <h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
     <div id="labTableWrap"></div>
   </div>
   <div id="labGraphCard">
     <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>
     <div id="labGraphBody"></div>
   </div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  if(session.sw)stage.querySelector("#labInst").appendChild(session.sw.el);
  /* Release-clamp gate: while the clamp grips the bob, the stopwatch
     cannot be started. The watch itself is the shared kit instrument,
     so the gate lives here on the pendulum bench only: a capture-phase
     listener refuses a Start tap and says why, in the bench hint. */
  if(session.sw)session.sw.el.addEventListener("click",e=>{
    if(!session.clampHeld)return;
    if(e.target.closest&&e.target.closest(".lab-sw-main")&&!session.sw.isRunning()){
      e.preventDefault();e.stopPropagation();
      const h=stage.querySelector("#labHint");
      if(h)h.textContent=T("ساعة الإيقاف لا تبدأ والكرة ممسوكة بالماسك: أفلت الكرة أولًا، ثم شغّل الساعة عند مرورها بأدنى نقطة.","The stopwatch cannot start while the clamp holds the bob: release the bob first, then start the watch as it passes the lowest point.");
    }
  },true);
  session.sceneApi=LAB_SCENES[def.scene](stage.querySelector("#labScene"),session);
  const relBtn=stage.querySelector("#labRelBtn");
  const clampNote=stage.querySelector("#labClampNote");
  const paintClamp=()=>{
    relBtn.textContent=session.clampHeld?T("إفلات البندول","Release the pendulum"):T("إعادة إمساك الكرة وتصفير هذا التشغيل","Re-grip the bob and reset this run");
    clampNote.textContent=session.clampHeld
      ?T("ماسك الإفلات ممسك بالكرة عند وضع بدايتها المزاح: الكرة لا تتأرجح، وساعة الإيقاف لا تبدأ وهي ممسوكة. المس الماسك الأصفر على الكرة، أو اضغط زر الإفلات، لتحريرها.","The release clamp is gripping the bob at its displaced start position: the bob cannot swing, and the stopwatch cannot start while it is held. Tap the amber clamp on the bob, or press the Release button, to let it go.")
      :T("الماسك مفتوح والكرة تتأرجح. المس الماسك، أو اضغط زر إعادة الإمساك، فتتوقف الكرة عند وضع البداية ويتصفّر هذا التشغيل وساعة الإيقاف معًا.","The clamp is open and the bob is swinging. Tap the clamp, or press the re-grip button, and the bob stops at its start position and this run and the stopwatch reset together.");
    if(session.sceneApi&&session.sceneApi.draw)session.sceneApi.draw();
  };
  const toggleClamp=()=>{
    const h=stage.querySelector("#labHint");
    if(session.clampHeld){
      session.clampHeld=false;session.running=true;session.hasRun=true;
      if(h)h.textContent=T("أُفلتت الكرة وهي تتأرجح الآن: شغّل ساعة الإيقاف عند مرورها بأدنى نقطة، وعُدّ ١٠ ذبذبات كاملة ثم أوقفها عند المرور نفسه.","The bob is released and swinging now: start the stopwatch as it passes the lowest point, count 10 full oscillations, then stop it at the same passing.");
    }else{
      session.clampHeld=true;session.running=false;session.phase=0;
      if(session.sw)session.sw.reset();
      if(h)h.textContent=T("أُعيد إمساك الكرة عند وضع البداية وتصفّرت ساعة الإيقاف، فانتهى هذا التشغيل دون تسجيل. عدّل الطول إن أردت، ثم أفلت الكرة من جديد.","The bob is gripped again at its start position and the stopwatch is reset, so this run ended without recording. Adjust the length if you wish, then release the bob again.");
    }
    paintClamp();
  };
  session.toggleClamp=toggleClamp;
  relBtn.onclick=toggleClamp;
  paintClamp();
  def.params.forEach(p=>{
    const inp=stage.querySelector("#labP-"+p.key),val=stage.querySelector("#labPV-"+p.key);
    const paint=()=>{val.textContent=(+session.params[p.key]).toFixed(2)+" "+(LANG==="en"?p.unit:p.unitAr);};
    paint();
    inp.addEventListener("input",()=>{session.params[p.key]=+inp.value;paint();});
    session.onParam=()=>{inp.value=session.params[p.key];paint();};
  });
  stage.querySelector("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  const hint=stage.querySelector("#labHint");
  stage.querySelector("#labRecord").onclick=()=>{
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا، ثم سجّل القراءة.","Stop the stopwatch first, then record the reading.");return;}
    const t=session.sw.value();
    if(!(t>0)){hint.textContent=T("لا توجد قراءة زمن بعد: شغّل ساعة الإيقاف وقِس زمن الذبذبات أولًا.","No time measured yet: run the stopwatch and time the oscillations first.");return;}
    /* The stored time is the stopwatch's own displayed value: the kit
       watch truncates its display to centiseconds, so the record takes
       floor(t x 100)/100 and the table, the fit and the extraction all
       work on exactly the number the learner read off the display. */
    const tRec=Math.floor(t*100)/100;
    session.rows.push(def.rowFrom(session.params.L,tRec,def.model.oscillations));
    session.sw.reset();
    /* Recording ends the run: the clamp grips the bob again at its
       displaced start position, ready for the next length. */
    session.clampHeld=true;session.running=false;session.phase=0;
    hint.textContent=T("سُجّلت القراءة في الجدول، وأعاد الماسك إمساك الكرة عند وضع البداية. غيّر الطول وأفلت الكرة لقياس جديد.","Reading recorded in the table, and the clamp has gripped the bob again at its start position. Change the length and release the bob for a new measurement.");
    paintClamp();
    renderLabData(session);
  };
  renderLabData(session);
  /* One animation loop drives the scene and the instruments. It uses the
     app-wide window.__raf slot, so stopTimers() halts it on navigation. */
  let last=performance.now();
  const loop=now=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    const dt=Math.min(0.05,(now-last)/1000);last=now;
    if(session.sceneApi)session.sceneApi.update(dt);
    if(session.sw)session.sw.update();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function renderLabData(session){
  const def=session.def,stage=document.getElementById("expStage");if(!stage)return;
  const rows=session.rows;
  const tCard=stage.querySelector("#labTableCard"),tWrap=stage.querySelector("#labTableWrap");
  if(!tCard||!tWrap)return;
  if(rows.length){
    tCard.style.display="block";
    const head=def.columns.map(c=>`<th>${LANG==="en"?c.en:c.ar}</th>`).join("");
    const body=rows.map((r,i)=>`<tr>${def.columns.map(c=>`<td>${(+r[c.field]).toFixed(c.dec)}</td>`).join("")}<td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف القراءة","Delete reading")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    tWrap.innerHTML=`<table class="tt"><thead><tr>${head}<th></th></tr></thead><tbody>${body}</tbody></table>`;
    tWrap.querySelectorAll("button[data-i]").forEach(b=>{b.onclick=()=>{session.rows.splice(+b.dataset.i,1);renderLabData(session);};});
  }else{
    tCard.style.display="none";tWrap.innerHTML="";
  }
  renderLabGraph(session);
}
function labFit(rows,xf,yf){
  const n=rows.length;let sx=0,sy=0,sxx=0,sxy=0;
  rows.forEach(r=>{const x=r[xf],y=r[yf];sx+=x;sy+=y;sxx+=x*x;sxy+=x*y;});
  const den=n*sxx-sx*sx;
  if(!den)return null;
  const slope=(n*sxy-sx*sy)/den;
  return {slope,inter:(sy-slope*sx)/n};
}
function renderLabGraph(session){
  const def=session.def,g=def.graph,stage=document.getElementById("expStage");if(!stage)return;
  const body=stage.querySelector("#labGraphBody");if(!body)return;
  const rows=session.rows;
  const distinct=new Set(rows.map(r=>r[g.xField])).size;
  if(distinct<g.minDistinct){
    body.innerHTML=`<p class="small" style="margin:0">${T("سجّل قراءات عند "+AR(g.minDistinct)+" أطوال مختلفة على الأقل لفتح الرسم والاستخراج. عندك الآن "+AR(distinct)+" من "+AR(g.minDistinct)+".","Record readings at at least "+g.minDistinct+" different lengths to unlock the graph and extraction. You currently have "+distinct+" of "+g.minDistinct+".")}</p>`;
    return;
  }
  const fit=labFit(rows,g.xField,g.yField);
  if(!fit||!(fit.slope>0)){
    body.innerHTML=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    return;
  }
  const slope=fit.slope,inter=fit.inter;
  const gVal=g.extractFromSlope(slope);
  const pctErr=Math.abs(gVal-g.accepted)/g.accepted*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let mx=0,my=0;rows.forEach(r=>{mx=Math.max(mx,r[g.xField]);my=Math.max(my,r[g.yField]);});
  const xMax=Math.max(0.5,Math.ceil(mx*1.15*2)/2),yMax=Math.max(0.5,Math.ceil(my*1.15*10)/10);
  const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMax*i/4,yv=yMax*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(1)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(1)}</text>`;
  }
  const pts=rows.map(r=>`<circle class="lab-pt" cx="${X(r[g.xField]).toFixed(1)}" cy="${Y(r[g.yField]).toFixed(1)}" r="4.5"/>`).join("");
  const eq=`T² = ${slope.toFixed(3)} · L ${inter<0?"−":"+"} ${Math.abs(inter).toFixed(3)}`;
  body.innerHTML=`
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم مربع الزمن الدوري مقابل الطول مع خط أفضل مطابقة","Scatter graph of period squared against length with the best fit line")}">
     <defs><clipPath id="labClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#labClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(inter).toFixed(1)}" x2="${X(xMax)}" y2="${Y(inter+slope*xMax).toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${LANG==="en"?g.xEn:g.xAr}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${LANG==="en"?g.yEn:g.yAr}</text>
   </svg></div>
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة","Slope of the best fit line")}</span><b dir="ltr">${slope.toFixed(3)} s²/m</b></div>
     <div class="lab-xrow"><span>${LANG==="en"?g.extractEn:g.extractAr}</span><b dir="ltr">${gVal.toFixed(2)} ${g.extractUnit}</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">g = 4π² / slope</p>
     <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${g.accepted.toFixed(2)} ${g.extractUnit}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="labFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const fb=body.querySelector("#labFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "رسمت مربع الزمن الدوري T² مقابل الطول L من قراءاتك أنت، فجاء ميل خط أفضل مطابقة "+slope.toFixed(3)+" ث²/م. ومن العلاقة g = 4π² / الميل استخرجت g = "+gVal.toFixed(2)+" م/ث²، مقابل القيمة المقبولة "+g.accepted.toFixed(2)+" م/ث²، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. مصدر الخطأ الأكبر هنا هو زمن رد فعلك عند تشغيل الساعة وإيقافها، وقياس ١٠ ذبذبات دفعة واحدة يقسم أثر هذا الخطأ على عشرة، ولهذا جاءت نتيجتك بهذه الدقة.",
      "You plotted period squared T² against length L from your own readings, and the slope of the best fit line came out as "+slope.toFixed(3)+" s²/m. From g = 4π² / slope you extracted g = "+gVal.toFixed(2)+" m/s², against the accepted value of "+g.accepted.toFixed(2)+" m/s², a percentage error of "+pctErr.toFixed(1)+"%. The largest error source here is your reaction time when starting and stopping the watch, and timing 10 oscillations at once divides the effect of that error by ten, which is why your result reached this accuracy.");
    completeExp(session.exp,score,explain);
  };
}

/* ============================================================
   MULTI-STATION BENCH (kind:"stations", first used by Exp 1, the
   Instruments Academy). One station at a time under a row of numbered
   chips. FINAL ROUND REBUILD (2026-12-07): Exp 1 now renders through
   its registered dedicated builder, buildAcademyBench (direct
   manipulation only, no reading input anywhere); the dispatch above
   prefers the registered builder and this legacy renderer remains
   only as the fallback for a stations entry with no builder.
   Each station holds several targets, worked through in turn under a
   row of measurement dots; recording the last one opens the station
   summary, whose calculated result comes from the learner's own
   readings. The readings collect in a table that shows only their own
   values; the true value and the percentage error of each reading are
   revealed only in the final review, once all stations are recorded,
   and completion flows through completeExp with the mean accuracy.
   ============================================================ */
function renderLabHome(session){
  if(session.def.kind==="stations"&&LAB_BENCH_BUILDERS[session.def.n])LAB_BENCH_BUILDERS[session.def.n](session);
  else if(session.def.kind==="stations")renderStationsBench(session);
  else if(session.def.kind==="bench")LAB_BENCH_BUILDERS[session.def.n](session);
  else renderBench(session);
  try{applyWorkspace(session);}catch(e){}
}
function parseReading(s){
  if(s==null)return NaN;
  s=(""+s).replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace(/٫/g,".").replace(/,/g,"").trim();
  if(!s)return NaN;
  const v=parseFloat(s);
  return isFinite(v)?v:NaN;
}
function stationScore(st){
  const d=st.def,err=Math.abs(st.reading-st.trueV);
  if(err<=d.tol)return 100;
  return Math.max(0,Math.round(100*(1-(err-d.tol)/(d.zero-d.tol))));
}
function stationPctErr(st){return Math.abs(st.reading-st.trueV)/st.trueV*100;}
/* Multi-reading stations: a station holds several targets; its score is
   the mean of its readings' scores (stationScore above, unchanged), and
   its calculated result combines the learner's own readings the way the
   descriptor states (res:"mean", or res:"sum" at the cylinders), with
   the accepted result the same combination of the true values. A
   perfect learner's result error is therefore 0 at every station,
   because every target is generated at exact instrument granularity. */
function stationDone(st){return st.targets.every(t=>t.reading!=null);}
function firstOpenTarget(st){const k=st.targets.findIndex(t=>t.reading==null);return k>=0?k:Math.min(st.cur||0,st.targets.length-1);}
function stationCalc(st,vals){return st.def.res==="sum"?vals.reduce((a,b)=>a+b,0):vals.reduce((a,b)=>a+b,0)/vals.length;}
function stationResult(st){return stationCalc(st,st.targets.map(t=>t.reading));}
function stationAccepted(st){return stationCalc(st,st.targets.map(t=>t.trueV));}
function stationResultPct(st){const a=stationAccepted(st);return Math.abs(stationResult(st)-a)/a*100;}
function stationScoreAvg(st){return Math.round(st.targets.reduce((a,t)=>a+stationScore({def:st.def,trueV:t.trueV,reading:t.reading}),0)/st.targets.length);}
function fmtRes(v){const s=(Math.round(v*100)/100).toFixed(2);return s.indexOf(".")>=0?s.replace(/\.?0+$/,""):s;}
function stationTrackSVG(){
  return `<svg viewBox="0 0 360 160" role="img" aria-label="${T("كرة تعبر مسارًا بين بوابتين","A ball crossing a track between two gates")}">
    <rect class="pp-bench" x="0" y="132" width="360" height="7"/>
    <rect class="pp-benchfront" x="0" y="139" width="360" height="12"/>
    <line x1="20" y1="128" x2="340" y2="128" class="ins-datum" opacity=".35"/>
    <rect x="30" y="118" width="300" height="7" rx="3" class="ins-plate"/>
    <line x1="44" y1="82" x2="44" y2="118" class="ins-post"/>
    <polygon class="ins-flag" points="44,82 60,88.5 44,95"/>
    <line x1="316" y1="82" x2="316" y2="118" class="ins-post"/>
    <polygon class="ins-flag" points="316,82 300,88.5 316,95"/>
    <g id="stBall" transform="translate(44 105)"><circle class="ins-ball" r="13"/><circle cx="-5" cy="-5" r="4" fill="rgba(255,255,255,.4)"/></g>
  </svg>`;
}
/* ============================================================
   EXP 1 REBUILD (FINAL ROUND, 2026-12-07): THE INSTRUMENTS
   ACADEMY as a dedicated direct-manipulation bench,
   buildAcademyBench, registered in LAB_BENCH_BUILDERS below
   and reached from renderLabHome ahead of the legacy stations
   renderer. The shipped LAB_DEFS[1] descriptor is UNCHANGED in
   its stations data, generators, tolerances (tol), zero points,
   reads counts, result combinations (res mean/sum) and scoring
   (stationScore / stationScoreAvg / the mean of the seven
   station scores): only the interaction changed. There is NO
   typed input and NO slider anywhere on this bench: the learner
   moves the instrument itself (drags the bar along the ruler,
   drags the caliper slider, drags the micrometer thimble up and
   down to rotate it, drags the object onto the balance pan,
   drags the thermometer into the beaker, drags the stone into
   the cylinder, and works the kit stopwatch by hand at the
   crossing station), and «Record» stamps the reading the EYE
   would take from the instrument's standing position, computed
   by the acadEye* functions below from the very same standing
   value the scene is drawn from.
   SINGLE SOURCE OF TRUTH: LAB_ACAD holds every measurement
   geometry constant of this bench (origins, pixel-per-unit
   scales, least counts, drag ranges, settle time constants)
   exactly once; the scene drawings, the magnified strips, the
   hit tests and the stamped readings all read it. Values are
   kept at full internal precision; rounding happens only in
   the acadEye* reading step, at the real instrument's
   resolution (ruler 1 mm, vernier 0.05 mm, micrometer 0.01 mm,
   balance 5 g, thermometer 1 °C, cylinder 2 mL, stopwatch
   centiseconds as displayed). One time base, performance.now(),
   drives the balance needle, the thermometer column, the
   cylinder rise, the crossing ball and the kit stopwatch.
   SAMPLES: the academy's own design is its samples: 3 targets
   per station (2 at the cylinders), each generated fresh per
   session from the shipped generators, all distinct within a
   station, each with its preserved row in the readings table
   and its station summary; completing all seven stations
   finishes the experiment, exactly as shipped.
   ============================================================ */
const LAB_ACAD={
  ruler:{W:360,H:168,X0:24,px:2.2,maxMm:150,offMin:-8,offMax:44},
  vernier:{W:360,H:190,X0:46,px:4.6,LC:0.05,jawMin:0,jawMax:56,stripPx:11,stripX0:30},
  micro:{W:360,H:216,xs:132,px:17,dy:104,LC:0.01,openMin:0,openMax:7,pxPerRev:140,stripPx:34,stripEdge:210},
  balance:{W:360,H:280,cx:180,cy:162,R:90,max:500,LC:5,tau:450,per:850,restX:284,restY:244,panX:152,panY:6},
  thermo:{W:360,H:384,amb:20,tau:800,restX:92,immX:242,yOf:t=>306-(t+10)*(260/120)},
  cyl:{W:360,H:308,cx:150,LC:2,riseMs:450,yOf:ml=>262-ml*2.2},
  track:{W:360,H:160}
};
/* The eye's reading of each instrument at its standing position.
   These are the ONLY rounding points on the bench, and the record
   stamps exactly what they return. */
function acadEyeRuler(off,trueV){return Math.round(off+trueV);}
function acadEyeVernier(jaw){const LC=LAB_ACAD.vernier.LC;let main=Math.floor(jaw+1e-9);let k=Math.round((jaw-main)/LC);if(k===20){main+=1;k=0;}if(k<0)k=0;return +(main+k*LC).toFixed(2);}
function acadEyeMicro(open){let mm=Math.floor(open+1e-9);const rem=open-mm;let half=rem>=0.5?0.5:0;let div=Math.round((rem-half)*100);if(div===50){div=0;half+=0.5;if(half>=1){mm+=1;half=0;}}return +(mm+half+div/100).toFixed(2);}
function acadEyeBalance(v){const G=LAB_ACAD.balance;return Math.max(0,Math.min(G.max,Math.round(v/G.LC)*G.LC));}
function acadEyeThermo(t){return Math.round(t);}
function acadEyeCyl(level){return Math.round(level/LAB_ACAD.cyl.LC)*LAB_ACAD.cyl.LC;}
/* The standing physical value of the time-evolving instruments,
   as a pure function of the one performance.now() time base. The
   animation tick and the Record stamp both read these. */
function acadBalVal(tg,m,now){const G=LAB_ACAD.balance;if(!m.placed)return 0;const dt=Math.max(0,now-m.t0);return tg.trueV*(1-Math.exp(-dt/G.tau)*Math.cos(2*Math.PI*dt/G.per));}
function acadThermoVal(tg,m,now){const G=LAB_ACAD.thermo;if(m.immersed){const dt=Math.max(0,now-m.t0);return tg.trueV-(tg.trueV-m.fromT)*Math.exp(-dt/G.tau);}if(m.outT!=null){const dt=Math.max(0,now-m.outT);return G.amb+(m.outTemp-G.amb)*Math.exp(-dt/G.tau);}return G.amb;}
function acadCylLevel(tg,m,now){const v1=tg.extra.v1;if(!m.dropped)return v1;const p=Math.min(1,Math.max(0,(now-m.t0)/LAB_ACAD.cyl.riseMs));return v1+tg.trueV*p;}
function acadBalPt(v,r){const G=LAB_ACAD.balance;const a=(-135+270*v/G.max)*Math.PI/180;return [G.cx+r*Math.sin(a),G.cy-r*Math.cos(a)];}
/* Per-target manipulation state, created lazily and preserved on
   the station object across repaints. A target already recorded
   starts with its instrument standing at the recorded reading
   (or settled on the true state for the placement stations), so
   a re-measurement begins from the standing instrument, exactly
   as re-typing did in the shipped bench. */
function acadManip(st){
  if(!st.manips)st.manips={};
  if(st.manips[st.cur])return st.manips[st.cur];
  const key=st.def.key,tg=st.targets[st.cur],rec=tg.reading;
  let m;
  if(key==="rulerBar")m={off:rec!=null?+(rec-tg.trueV).toFixed(3):9+((tg.trueV*7)%23)+0.35*(st.cur+1),drag:null};
  else if(key==="vernier")m={jaw:rec!=null?rec:Math.min(54,tg.trueV+5.5+(st.cur%3)*1.35),drag:null};
  else if(key==="micrometer")m={open:rec!=null?rec:Math.min(6.8,tg.trueV+1.15+(st.cur%3)*0.41),drag:null};
  else if(key==="balance")m={placed:rec!=null,t0:performance.now()-10000,ox:rec!=null?LAB_ACAD.balance.panX:LAB_ACAD.balance.restX,oy:rec!=null?LAB_ACAD.balance.panY:LAB_ACAD.balance.restY,drag:null};
  else if(key==="thermometer")m={immersed:rec!=null,fromT:LAB_ACAD.thermo.amb,t0:performance.now()-10000,outT:null,outTemp:LAB_ACAD.thermo.amb,dx:rec!=null?LAB_ACAD.thermo.immX-LAB_ACAD.thermo.restX:0,drag:null};
  else if(key==="cylinders")m={dropped:rec!=null,t0:performance.now()-10000,sx:0,sy:0,drag:null};
  else m={};
  st.manips[st.cur]=m;return m;
}
/* The standing reading Record will stamp, per station. */
function acadStanding(session,st,tg,m){
  const key=st.def.key,now=performance.now();
  switch(key){
    case "rulerBar":return acadEyeRuler(m.off,tg.trueV);
    case "vernier":return acadEyeVernier(m.jaw);
    case "micrometer":return acadEyeMicro(m.open);
    case "balance":return acadEyeBalance(acadBalVal(tg,m,now));
    case "thermometer":return acadEyeThermo(acadThermoVal(tg,m,now));
    case "cylinders":return acadEyeCyl(acadCylLevel(tg,m,now))-tg.extra.v1;
    case "stopwatch":return session.sw?Math.floor(session.sw.value()*100)/100:NaN;
  }
  return NaN;
}
/* ---------- Academy scenes: drawn from LAB_ACAD and the manip
   state only, at the instrument's standing position. ---------- */
function acadRulerSVG(tg,m){
  const G=LAB_ACAD.ruler,X0=G.X0,px=G.px,bx=X0+m.off*px,bw=tg.trueV*px;
  let ticks="";
  for(let mm=0;mm<=G.maxMm;mm++){
    const x=X0+mm*px,len=mm%10===0?16:(mm%5===0?11:6);
    ticks+=`<line class="${mm%10===0?"ins-tick-l":"ins-tick"}" x1="${x.toFixed(1)}" y1="94" x2="${x.toFixed(1)}" y2="${94+len}"/>`;
    if(mm%10===0)ticks+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="140" text-anchor="middle">${mm/10}</text>`;
  }
  return `<svg viewBox="0 0 ${G.W} ${G.H}" role="img" aria-label="${T("قضيب معدني على مسطرة مدرجة: اسحب القضيب حتى ينطبق طرفه الأيسر على صفر المسطرة","A metal bar on a graduated ruler: drag the bar until its left end sits exactly on the ruler zero")}">
    <rect class="pp-bench" x="0" y="146" width="360" height="7"/>
    <rect class="pp-benchfront" x="0" y="153" width="360" height="15"/>
    ${m.drag?`<rect class="acad-hl" x="${(bx-5).toFixed(1)}" y="52" width="${(bw+10).toFixed(1)}" height="48" rx="4"/>`:""}
    <rect class="ins-obj" x="${bx.toFixed(1)}" y="58" width="${bw.toFixed(1)}" height="36"/>
    <rect class="pp-shade" x="${bx.toFixed(1)}" y="58" width="${bw.toFixed(1)}" height="9"/>
    <rect class="pp-shade-d" x="${bx.toFixed(1)}" y="86" width="${bw.toFixed(1)}" height="8"/>
    <rect class="ins-plate" x="14" y="94" width="342" height="30"/>
    <rect class="pp-shade" x="14" y="94" width="342" height="6"/>
    ${ticks}
    ${ppScrew(21,116)}${ppScrew(349,116)}
    <text class="ins-lc" x="180" y="165" text-anchor="middle">LC = 1 mm</text>
  </svg>`;
}
function acadVernierSVG(tg,m){
  const G=LAB_ACAD.vernier,X0=G.X0,px=G.px,vz=X0+m.jaw*px;
  let main="",vern="";
  for(let mm=0;mm<=64;mm++){
    const x=X0+mm*px,len=mm%10===0?15:(mm%5===0?11:8);
    main+=`<line class="${mm%10===0?"ins-tick-l":"ins-tick"}" x1="${x.toFixed(1)}" y1="82" x2="${x.toFixed(1)}" y2="${82+len}"/>`;
    if(mm%10===0)main+=`<text class="ins-num" x="${x.toFixed(1)}" y="46" text-anchor="middle">${mm/10}</text>`;
  }
  for(let j=0;j<=20;j++){
    const x=vz+j*0.95*px,len=j%5===0?14:10;
    vern+=`<line class="${j%5===0?"ins-tick-l":"ins-tick"}" x1="${x.toFixed(1)}" y1="98" x2="${x.toFixed(1)}" y2="${98-len}"/>`;
    if(j%5===0)vern+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="142" text-anchor="middle">${j}</text>`;
  }
  return `<svg viewBox="0 0 ${G.W} ${G.H}" role="img" aria-label="${T("فرجار فيرنير يقيس قطعة صغيرة: اسحب المنزلق حتى يلامس فكُّه وجه القطعة","A vernier caliper measuring a small block: drag the slider until its jaw face touches the block")}">
    <rect class="pp-bench" x="0" y="152" width="360" height="8"/>
    <rect class="pp-benchfront" x="0" y="160" width="360" height="16"/>
    <rect class="ins-plate" x="16" y="54" width="328" height="28"/>
    <rect class="pp-shade" x="16" y="54" width="328" height="7"/>
    ${main}
    ${m.drag?`<rect class="acad-hl" x="${(vz-13).toFixed(1)}" y="50" width="${(19*px+38).toFixed(1)}" height="104" rx="5"/>`:""}
    <rect class="ins-slider" x="${(vz-8).toFixed(1)}" y="98" width="${(19*px+18).toFixed(1)}" height="30"/>
    <rect class="pp-shade-d" x="${(vz-8).toFixed(1)}" y="121" width="${(19*px+18).toFixed(1)}" height="7"/>
    <rect class="ins-metal" x="${(vz+19*px-4).toFixed(1)}" y="90" width="13" height="44" rx="3"/>
    <line class="pp-knurl" x1="${(vz+19*px-0.5).toFixed(1)}" y1="93" x2="${(vz+19*px-0.5).toFixed(1)}" y2="131"/>
    <line class="pp-knurl" x1="${(vz+19*px+3.5).toFixed(1)}" y1="93" x2="${(vz+19*px+3.5).toFixed(1)}" y2="131"/>
    <g><circle class="pp-screw" cx="${(vz+12).toFixed(1)}" cy="113" r="2.6"/><line class="pp-screwslot" x1="${(vz+10.2).toFixed(1)}" y1="113" x2="${(vz+13.8).toFixed(1)}" y2="113"/></g>
    <rect class="ins-metal" x="28" y="54" width="18" height="98"/>
    <rect class="pp-shade" x="28" y="54" width="6" height="98"/>
    <rect class="ins-metal" x="${vz.toFixed(1)}" y="98" width="16" height="54"/>
    <rect class="pp-shade" x="${vz.toFixed(1)}" y="98" width="5" height="54"/>
    <rect class="ins-obj" x="${X0}" y="106" width="${(tg.trueV*px).toFixed(1)}" height="42"/>
    <rect class="pp-shade" x="${X0}" y="106" width="${(tg.trueV*px).toFixed(1)}" height="9"/>
    ${vern}
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.05 mm</text>
  </svg>`;
}
/* Magnified vernier strip: the main scale and the vernier scale
   around the vernier zero, enlarged from the same standing jaw
   position (LAB_ACAD.vernier.stripPx per millimetre). */
function acadVernierStripSVG(m){
  const G=LAB_ACAD.vernier,px=G.stripPx,X0=G.stripX0,w0=Math.floor(m.jaw)-3;
  let main="",vern="";
  for(let mm=w0;mm<=w0+27;mm++){
    if(mm<0)continue;
    const x=X0+(mm-w0)*px,len=mm%10===0?17:(mm%5===0?12:8);
    main+=`<line class="${mm%10===0?"ins-tick-l":"ins-tick"}" x1="${x.toFixed(1)}" y1="16" x2="${x.toFixed(1)}" y2="${16+len}"/>`;
    if(mm%5===0)main+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="12" text-anchor="middle">${mm}</text>`;
  }
  const vz=X0+(m.jaw-w0)*px;
  for(let j=0;j<=20;j++){
    const x=vz+j*0.95*px,len=j%5===0?16:11;
    vern+=`<line class="${j%5===0?"ins-tick-l":"ins-tick"}" x1="${x.toFixed(1)}" y1="52" x2="${x.toFixed(1)}" y2="${52+len}"/>`;
    if(j%5===0)vern+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="84" text-anchor="middle">${j}</text>`;
  }
  return `<svg viewBox="0 0 360 92" role="img" aria-label="${T("شريط مكبّر لتدريج الفرجار الرئيسي والورنية عند صفر الورنية","Magnified strip of the caliper main scale and vernier scale at the vernier zero")}">
    <rect class="ins-plate" x="6" y="16" width="348" height="24"/>
    ${main}
    <rect class="ins-slider" x="${(vz-5).toFixed(1)}" y="46" width="${(19*px+10).toFixed(1)}" height="26"/>
    ${vern}
  </svg>`;
}
function acadMicroSVG(tg,m,locked){
  const G=LAB_ACAD.micro,xs=G.xs,px=G.px,dy=G.dy,open=m.open;
  const exposed=Math.floor(open*2)/2,edge=xs+exposed*px,cur=Math.round((open-exposed)*100),tip=36+open*px;
  let sl="",th="";
  for(let mm=0;mm<=9;mm++){
    const x=xs+mm*px;
    if(x<=edge+0.5)sl+=`<line class="ins-tick-l" x1="${x}" y1="${dy}" x2="${x}" y2="${dy-13}"/><text class="ins-num" x="${x}" y="58" text-anchor="middle">${mm}</text>`;
    const xh=xs+(mm+0.5)*px;
    if(mm<9&&xh<=edge+0.5)sl+=`<line class="ins-tick" x1="${xh.toFixed(1)}" y1="${dy}" x2="${xh.toFixed(1)}" y2="${dy+11}"/>`;
  }
  for(let o=-6;o<=6;o++){
    const d=((cur+o)%50+50)%50,y=dy+o*6.2,len=d%5===0?22:14;
    th+=`<line class="ins-tick" x1="${(edge+3).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(edge+3+len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(d%5===0)th+=`<text class="ins-num-sm" x="${(edge+29).toFixed(1)}" y="${(y+3.5).toFixed(1)}">${d}</text>`;
  }
  const lx=(edge-13).toFixed(1),ly=130,col=locked?"var(--red)":"var(--teal)";
  const lockSvg=`<rect class="ins-metal" x="${(edge-17).toFixed(1)}" y="116" width="8" height="15"/>
    ${locked?`<rect x="${edge.toFixed(1)}" y="66" width="9" height="76" fill="var(--red)" opacity=".30"/>`:""}
    <g id="microLock" role="button" aria-label="${T("قفل مغزل الميكرومتر: المس الذراع لتحرير القفل أو إقفاله","Micrometer spindle lock: tap the lever to release or engage the lock")}">
     <circle cx="${lx}" cy="${ly}" r="18" fill="#ffffff" opacity="0"/>
     <g transform="translate(${lx} ${ly}) rotate(${locked?55:-125})">
      <rect x="-3.4" y="-19" width="6.8" height="21" rx="3.4" fill="${col}" stroke="var(--ink)" stroke-width=".8"/>
      <circle cx="0" cy="-19" r="4.8" fill="${col}" stroke="var(--ink)" stroke-width=".8"/>
     </g>
     <circle cx="${lx}" cy="${ly}" r="5" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.2"/>
     <circle cx="${lx}" cy="${ly}" r="1.7" fill="var(--ink)"/>
    </g>`;
  return `<svg viewBox="0 0 ${G.W} ${G.H}" role="img" aria-label="${T("ميكرومتر يقيس سماكة صفيحة معدنية: اسحب الجلبة الدوارة رأسيًا لتدويرها حتى يلامس المغزل الصفيحة","A micrometer measuring the thickness of a metal sheet: drag the thimble vertically to rotate it until the spindle touches the sheet")}">
    <path class="ins-frame" d="M27 118 L27 164 Q27 188 51 188 L210 188"/>
    <rect class="ins-metal" x="200" y="120" width="9" height="68"/>
    <rect class="ins-metal" x="20" y="90" width="16" height="28"/>
    <rect class="ins-obj" x="36" y="92" width="${(tg.trueV*px).toFixed(1)}" height="24"/>
    <rect class="ins-metal" x="${tip.toFixed(1)}" y="99" width="${Math.max(0,120-tip).toFixed(1)}" height="10"/>
    <rect class="pp-bench" x="0" y="192" width="360" height="8"/>
    <rect class="pp-benchfront" x="0" y="200" width="360" height="12"/>
    <rect class="ins-plate" x="118" y="88" width="184" height="32"/>
    <rect class="pp-shade" x="118" y="88" width="184" height="6"/>
    <line class="ins-datum" x1="124" y1="${dy}" x2="${edge.toFixed(1)}" y2="${dy}"/>
    ${sl}
    ${m.drag?`<rect class="acad-hl" x="${(edge-3).toFixed(1)}" y="62" width="${(341-edge).toFixed(1)}" height="84" rx="5"/>`:""}
    <rect class="ins-thimble" x="${edge.toFixed(1)}" y="66" width="${(338-edge).toFixed(1)}" height="76"/>
    <rect class="pp-shade" x="${edge.toFixed(1)}" y="66" width="${(338-edge).toFixed(1)}" height="8"/>
    <line class="ins-datum" x1="${edge.toFixed(1)}" y1="66" x2="${edge.toFixed(1)}" y2="142"/>
    ${th}
    <rect class="ins-metal" x="338" y="92" width="16" height="24" rx="3"/>
    <line class="pp-knurl" x1="342" y1="94" x2="342" y2="114"/>
    <line class="pp-knurl" x1="346" y1="94" x2="346" y2="114"/>
    <line class="pp-knurl" x1="350" y1="94" x2="350" y2="114"/>
    ${lockSvg}
    <text class="ins-lc" x="180" y="208" text-anchor="middle">LC = 0.01 mm</text>
  </svg>`;
}
/* Magnified micrometer strip: the exposed sleeve marks and the
   thimble divisions around the datum line, enlarged from the
   same standing opening (LAB_ACAD.micro.stripPx per millimetre,
   the thimble edge standing at stripEdge). */
function acadMicroStripSVG(m){
  const G=LAB_ACAD.micro,px=G.stripPx,edge=G.stripEdge,dy=58,open=m.open;
  const exposed=Math.floor(open*2)/2,cur=Math.round((open-exposed)*100);
  let sl="",th="";
  for(let v=Math.max(0,Math.floor(open)-1);v<=Math.floor(open)+2;v++){
    const x=edge-(open-v)*px;
    if(x<8||x>352)continue;
    if(v<=exposed+0.001)sl+=`<line class="ins-tick-l" x1="${x.toFixed(1)}" y1="${dy}" x2="${x.toFixed(1)}" y2="${dy-20}"/><text class="ins-num" x="${x.toFixed(1)}" y="${dy-26}" text-anchor="middle">${v}</text>`;
    const xh=edge-(open-(v+0.5))*px;
    if(v+0.5<=exposed+0.001&&xh>=8&&xh<=352)sl+=`<line class="ins-tick" x1="${xh.toFixed(1)}" y1="${dy}" x2="${xh.toFixed(1)}" y2="${dy+16}"/>`;
  }
  for(let o=-6;o<=6;o++){
    const d=((cur+o)%50+50)%50,y=dy+o*8.5,len=d%5===0?30:19;
    th+=`<line class="ins-tick" x1="${edge+4}" y1="${y.toFixed(1)}" x2="${edge+4+len}" y2="${y.toFixed(1)}"/>`;
    if(d%5===0)th+=`<text class="ins-num-sm" x="${edge+40}" y="${(y+3.5).toFixed(1)}">${d}</text>`;
  }
  return `<svg viewBox="0 0 360 118" role="img" aria-label="${T("شريط مكبّر لكمّ الميكرومتر وجلبته عند خط الأساس","Magnified strip of the micrometer sleeve and thimble at the datum line")}">
    <rect class="ins-plate" x="6" y="38" width="200" height="40"/>
    <line class="ins-datum" x1="10" y1="${dy}" x2="${edge}" y2="${dy}"/>
    ${sl}
    <rect class="ins-thimble" x="${edge}" y="8" width="146" height="100"/>
    <line class="ins-datum" x1="${edge}" y1="8" x2="${edge}" y2="108"/>
    ${th}
  </svg>`;
}
function acadBalanceSVG(tg,m,now){
  const G=LAB_ACAD.balance,cx=G.cx,cy=G.cy,R=G.R;
  let s="";
  for(let g=0;g<=G.max;g+=5){
    const major=g%50===0,mid=g%25===0;
    const p1=acadBalPt(g,R-3),p2=acadBalPt(g,R-(major?21:(mid?15:10)));
    s+=`<line class="${major?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
    if(major){const pn=acadBalPt(g,R-38);s+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle">${g}</text>`;}
  }
  const v=Math.max(0,Math.min(G.max+20,acadBalVal(tg,m,now))),nd=acadBalPt(v,R-24);
  return `<svg viewBox="0 0 ${G.W} ${G.H}" role="img" aria-label="${T("ميزان قرصي: اسحب الجسم بيدك وضعه على الكفة ثم انتظر ثبات الإبرة","A dial balance: drag the object onto the pan with your hand, then wait for the needle to settle")}">
    <rect class="pp-bench" x="20" y="266" width="320" height="7"/>
    <rect class="pp-benchfront" x="20" y="273" width="320" height="7"/>
    <rect class="pp-cab" x="78" y="60" width="204" height="206" rx="16"/>
    <rect class="ins-metal" x="172" y="36" width="16" height="38"/>
    <path class="ins-plate" d="M116 36 Q180 54 244 36 L244 27 Q180 43 116 27 Z"/>
    <circle class="ins-face" cx="${cx}" cy="${cy}" r="${R}"/>
    <path class="pp-glass" d="M 128 122 Q 158 92 196 104 Q 160 110 128 122 Z"/>
    ${s}
    ${ppScrew(92,74)}${ppScrew(268,74)}${ppScrew(92,252)}${ppScrew(268,252)}
    <text class="ins-unit" x="${cx}" y="${cy-42}" text-anchor="middle">g</text>
    <line class="ins-needle" id="acadNeedle" x1="${cx}" y1="${cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}"/>
    <circle class="ins-hub" cx="${cx}" cy="${cy}" r="6"/>
    <text class="ins-lc" x="${cx}" y="${cy+58}" text-anchor="middle">LC = 5 g</text>
    <rect class="ins-stand" x="98" y="254" width="164" height="12" rx="4"/>
    ${m.drag?`<rect class="acad-hl" x="${(m.ox-5).toFixed(1)}" y="${(m.oy-5).toFixed(1)}" width="66" height="32" rx="4"/>`:""}
    <rect class="ins-obj" x="${m.ox.toFixed(1)}" y="${m.oy.toFixed(1)}" width="56" height="22" rx="3"/>
    <rect class="pp-shade" x="${m.ox.toFixed(1)}" y="${m.oy.toFixed(1)}" width="56" height="6" rx="3"/>
  </svg>`;
}
function acadThermoSVG(tg,m,now){
  const G=LAB_ACAD.thermo,yOf=G.yOf,temp=acadThermoVal(tg,m,now),tx=G.restX+m.dx;
  let ticks="";
  for(let t=-10;t<=110;t++){
    const y=yOf(t),len=t%10===0?16:(t%5===0?11:6.5);
    ticks+=`<line class="${t%10===0?"ins-tick-l":"ins-tick"}" x1="9" y1="${y.toFixed(1)}" x2="${(9+len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(t%10===0)ticks+=`<text class="ins-num" x="31" y="${(y+3.5).toFixed(1)}">${t}</text>`;
  }
  const colY=yOf(temp);
  return `<svg viewBox="0 0 ${G.W} ${G.H}" role="img" aria-label="${T("ترمومتر زجاجي وكأس به سائل: اسحب الترمومتر بيدك وأنزله في الكأس ثم انتظر ثبات العمود","A glass thermometer and a beaker of liquid: drag the thermometer into the beaker with your hand, then wait for the column to settle")}">
    <rect class="pp-bench" x="36" y="360" width="288" height="9"/>
    <rect class="pp-benchfront" x="36" y="369" width="288" height="9"/>
    <rect class="ins-stand" x="8" y="352" width="46" height="10" rx="3"/>
    <rect class="ins-metal" x="28" y="58" width="8" height="296"/>
    <rect class="ins-metal" x="28" y="58" width="66" height="8"/>
    <path class="ins-water" d="M202 288 L202 346 Q202 356 212 356 L272 356 Q282 356 282 346 L282 288 Z"/>
    <path class="ins-glass" d="M198 234 L198 348 Q198 360 210 360 L274 360 Q286 360 286 348 L286 234"/>
    <rect class="pp-glass" x="206" y="244" width="10" height="100" rx="5"/>
    <g id="acadThermo" transform="translate(${tx.toFixed(1)} 0)">
    ${m.drag?`<rect class="acad-hl" x="-52" y="28" width="104" height="298" rx="9"/>`:""}
    <rect class="ins-plate" x="-46" y="34" width="92" height="284" rx="8"/>
    <rect class="pp-shade" x="-46" y="34" width="92" height="10" rx="5"/>
    ${ppScrew(-26,52)}${ppScrew(-26,302)}
    <rect class="ins-glass" x="-7" y="40" width="14" height="268" rx="7"/>
    <rect class="pp-glass" x="-6" y="48" width="2.6" height="238" rx="1.3"/>
    <circle class="ins-glass" cx="0" cy="318" r="17"/>
    <circle class="ins-liquid" cx="0" cy="318" r="11"/>
    <rect class="ins-liquid" id="acadThCol" x="-3.5" y="${colY.toFixed(1)}" width="7" height="${(318-colY).toFixed(1)}"/>
    ${ticks}
    <text class="ins-unit" x="0" y="22" text-anchor="middle">°C</text>
    </g>
    <text class="ins-lc" x="180" y="378" text-anchor="middle">LC = 1 °C</text>
  </svg>`;
}
function acadCylWaterD(cx,level){
  const Y=LAB_ACAD.cyl.yOf(level);
  return `M ${cx-38} ${(Y-3).toFixed(1)} Q ${cx} ${(Y+4).toFixed(1)} ${cx+38} ${(Y-3).toFixed(1)} L ${cx+38} 254 Q ${cx+38} 264 ${cx+28} 264 L ${cx-28} 264 Q ${cx-38} 264 ${cx-38} 254 Z`;
}
function acadCylMenD(cx,level){
  const Y=LAB_ACAD.cyl.yOf(level);
  return `M ${cx-38} ${(Y-3).toFixed(1)} Q ${cx} ${(Y+4).toFixed(1)} ${cx+38} ${(Y-3).toFixed(1)}`;
}
function acadCylSVG(tg,m,now){
  const G=LAB_ACAD.cyl,cx=G.cx,level=acadCylLevel(tg,m,now);
  let ticks="";
  for(let ml=0;ml<=100;ml+=2){
    const y=G.yOf(ml),len=ml%10===0?13:7;
    ticks+=`<line class="${ml%10===0?"ins-tick-l":"ins-tick"}" x1="${cx+42}" y1="${y.toFixed(1)}" x2="${cx+42+len}" y2="${y.toFixed(1)}"/>`;
    if(ml%10===0)ticks+=`<text class="ins-num-sm" x="${cx+59}" y="${(y+3).toFixed(1)}">${ml}</text>`;
  }
  const stoneIn=`<polygon class="ins-stone" points="${cx-29},266 ${cx-27},243 ${cx-13},231 ${cx+7},229 ${cx+25},239 ${cx+30},253 ${cx+27},266"/>`;
  const stoneOut=`<g transform="translate(${m.sx.toFixed(1)} ${m.sy.toFixed(1)})">${m.drag?`<circle class="acad-hl" cx="272" cy="250" r="30"/>`:""}<polygon class="ins-stone" points="243,268 245,247 259,237 279,235 297,245 302,257 299,268"/></g>`;
  return `<svg viewBox="0 0 ${G.W} ${G.H}" role="img" aria-label="${T("أسطوانة مدرجة وحجر غير منتظم: اسحب الحجر بيدك وأسقطه في الأسطوانة","A graduated cylinder and an irregular stone: drag the stone with your hand and drop it into the cylinder")}">
    <text class="ins-lc" x="180" y="18" text-anchor="middle">LC = 2 mL</text>
    <rect class="pp-bench" x="0" y="275" width="360" height="8"/>
    <rect class="pp-benchfront" x="0" y="283" width="360" height="11"/>
    <path class="ins-glass" d="M ${cx-42} 36 L ${cx-42} 256 Q ${cx-42} 268 ${cx-30} 268 L ${cx+30} 268 Q ${cx+42} 268 ${cx+42} 256 L ${cx+42} 36"/>
    <rect class="pp-glass" x="${cx-34}" y="48" width="9" height="190" rx="4"/>
    <rect class="pp-bench" x="${cx-48}" y="268" width="96" height="7" rx="2"/>
    ${m.dropped?stoneIn:""}
    <path class="ins-water" id="acadWater" d="${acadCylWaterD(cx,level)}"/>
    <path class="ins-meniscus" id="acadMen" d="${acadCylMenD(cx,level)}"/>
    ${ticks}
    ${m.dropped?"":stoneOut}
    <text class="ins-lc" x="${cx}" y="294" text-anchor="middle">mL</text>
  </svg>`;
}
function acadSceneSVG(key,st,tg,m){
  const now=performance.now();
  switch(key){
    case "rulerBar":return acadRulerSVG(tg,m);
    case "vernier":return acadVernierSVG(tg,m);
    case "micrometer":return acadMicroSVG(tg,m,!!st.locked);
    case "balance":return acadBalanceSVG(tg,m,now);
    case "thermometer":return acadThermoSVG(tg,m,now);
    case "cylinders":return acadCylSVG(tg,m,now);
    case "stopwatch":return stationTrackSVG();
  }
  return "";
}
/* Fine step pads per station: the step is exactly one least
   count, applied at pointerdown. dir gives the direction of the
   instrument's own value change per pad. */
const ACAD_PADS={
  rulerBar:{field:"off",steps:[-1,1],fmt:v=>(v>0?"+":"−")+"1 mm",label:T("نقرات ضبط دقيق للقضيب بمقدار ١ مم","Fine nudges of the bar, 1 mm each")},
  vernier:{field:"jaw",steps:[-0.05,0.05],fmt:v=>(v>0?"+":"−")+"0.05 mm",label:T("نقرات ضبط دقيق للفك بمقدار ٠٫٠٥ مم","Fine nudges of the jaw, 0.05 mm each")},
  micrometer:{field:"open",steps:[-0.01,0.01],fmt:v=>(v>0?"+":"−")+"0.01 mm",label:T("نقرات ضبط دقيق للمغزل بمقدار ٠٫٠١ مم","Fine nudges of the spindle, 0.01 mm each")}
};
const ACAD_HINT0={
  rulerBar:T("اسحب القضيب المعدني بيدك حتى ينطبق طرفه الأيسر على صفر المسطرة تمامًا، ثم اضغط «تسجيل القراءة»: تُختم قراءتك من موضع الطرف الأيمن على التدريج، من غير أن تكتب رقمًا.","Drag the metal bar with your hand until its left end sits exactly on the ruler's zero, then press «Record reading»: your reading is stamped from the position of the right end on the scale, with nothing to type."),
  vernier:T("اسحب منزلق الفرجار بيدك حتى يلامس وجه فكّه وجه القطعة تمامًا، وراقب التطابق في الشريط المكبّر بالأسفل، ثم سجّل: تُختم القراءة من موضع صفر الورنية وخطّها المطابق كما تقرؤهما العين.","Drag the caliper slider with your hand until its jaw face just touches the block, watch the coincidence in the magnified strip below, then record: the reading is stamped from the vernier zero and its coinciding line, exactly as the eye reads them."),
  micrometer:T("حرّر قفل المغزل أولًا بلمس ذراع القفل الصغيرة على الهيكل، ثم اسحب الجلبة الدوارة رأسيًا بيدك لتدويرها حتى يلامس طرف المغزل الصفيحة، وراقب الكمّ والجلبة في الشريط المكبّر، ثم سجّل.","Release the spindle lock first by tapping the small lock lever on the frame, then drag the thimble vertically with your hand to rotate it until the spindle tip just touches the sheet, watch the sleeve and thimble in the magnified strip, then record."),
  balance:T("اسحب الجسم بيدك وضعه على كفة الميزان، وانتظر حتى تستقر الإبرة تمامًا، ثم سجّل: تُختم القراءة من موضع الإبرة الواقف على القرص.","Drag the object with your hand and place it on the balance pan, wait until the needle settles completely, then record: the reading is stamped from the needle's standing position on the dial."),
  thermometer:T("اسحب الترمومتر بيدك وأنزله داخل الكأس حتى يغمر السائل بصيلته، وانتظر حتى يستقر عمود السائل، ثم سجّل: تُختم القراءة من قمة العمود الواقفة.","Drag the thermometer with your hand and lower it into the beaker until the liquid covers its bulb, wait until the liquid column settles, then record: the reading is stamped from the top of the standing column."),
  cylinders:T("اسحب الحجر بيدك وأسقطه في الأسطوانة، وانتظر استقرار سطح الماء، ثم سجّل: تُختم القراءة فرقَ المستوى بعد الغمر وقبله عند أسفل المنحنى الهلالي.","Drag the stone with your hand and drop it into the cylinder, wait for the water surface to settle, then record: the reading is stamped as the difference of the level after immersion and before it, at the bottom of the meniscus."),
  stopwatch:T("اضغط «إفلات الكرة»، وشغّل ساعة الإيقاف بضغطتك لحظة الإفلات وأوقفها لحظة عبور الكرة البوابة البعيدة، ثم سجّل: تُختم القراءة من الزمن الواقف على شاشة الساعة نفسها.","Press «Release the ball», start the stopwatch with your own tap at the instant of release and stop it at the instant the ball crosses the far gate, then record: the reading is stamped from the time standing on the watch's own display.")
};
function buildAcademyBench(session){
  session.view="bench";
  const stage=document.getElementById("expStage");if(!stage)return;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatch();
  stage.innerHTML=`
   <div class="lab-top">
     <span class="small">${T("٧ محطات قياس، أداة مختلفة في كل محطة وعدة قراءات في كل منها","7 measuring stations, a different instrument at each one and several readings at each")}</span>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-chips" id="stChips"></div>
   <div id="stBody"></div>
   <div id="stTableCard" style="display:none">
     <h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
     <div id="stTableWrap"></div>
     <div id="stFinish"></div>
   </div>
   ${feedbackBox()}`;
  stage.querySelector("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  renderStationChips(session);
  renderStation(session);
  renderStationTable(session);
  /* One animation loop, on the app-wide window.__raf slot exactly
     like the pendulum bench, drives the stopwatch display, the
     crossing ball and the settling instruments (session.acadTick)
     from the one performance.now() time base. */
  const loop=now=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw&&session.swOn)session.sw.update();
    if(session.ballTick)session.ballTick(now);
    if(session.acadTick)session.acadTick(now);
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
/* Legacy name kept as a one-line delegate: renderLabHome routes
   Exp 1 to buildAcademyBench through LAB_BENCH_BUILDERS, and any
   other stations-kind entry (none ship) falls back to here. */
function renderStationsBench(session){buildAcademyBench(session);}
function renderStationChips(session){
  const wrap=document.getElementById("stChips");if(!wrap)return;
  wrap.innerHTML=session.stations.map((st,i)=>`<button type="button" class="lab-chip${i===session.curStation?" on":""}${stationDone(st)?" done":""}" data-i="${i}" aria-label="${T("المحطة ","Station ")}${i+1}">${AR(i+1)}</button>`).join("");
  wrap.querySelectorAll("button[data-i]").forEach(b=>{b.onclick=()=>{
    session.curStation=+b.dataset.i;
    const nst=session.stations[session.curStation];
    nst.cur=firstOpenTarget(nst);
    /* Landing on a fresh micrometer sheet: the spindle lock is engaged
       again, exactly as a new sheet starts locked on the bench (the
       same reset the measurement dots apply). */
    if(nst.def.key==="micrometer"&&nst.targets[nst.cur].reading==null)nst.locked=true;
    if(nst.def.key==="stopwatch"){nst.ballT0=null;nst.ballDone=false;if(session.sw)session.sw.reset();}
    renderStationChips(session);renderStation(session);
  };});
}
function renderStation(session){
  const body=document.getElementById("stBody");if(!body)return;
  const i=session.curStation,st=session.stations[i],d=st.def;
  if(d.key==="micrometer"&&st.locked===undefined)st.locked=true;
  if(st.cur==null||st.cur<0||st.cur>=st.targets.length)st.cur=firstOpenTarget(st);
  const tg=st.targets[st.cur];
  const m=acadManip(st);
  session.swOn=(d.key==="stopwatch");
  session.ballTick=null;
  session.acadTick=null;
  const doneSt=stationDone(st);
  const dots=st.targets.map((t,j)=>`<button type="button" class="lab-tdot${j===st.cur?" on":""}${t.reading!=null?" done":""}" data-j="${j}" aria-label="${T("القياس ","Measurement ")}${j+1}">${AR(j+1)}</button>`).join("");
  let summary="";
  if(doneSt){
    const res=stationResult(st),acc=stationAccepted(st),rpct=stationResultPct(st);
    summary=`<div class="lab-extract" id="stSummary">
     <div class="lab-xrow"><span>${LANG==="en"?d.resEn:d.resAr}</span><b dir="ltr">${fmtRes(res)} ${d.unit}</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${fmtRes(acc)} ${d.unit}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${rpct.toFixed(1)}%</b></div>
     <p class="small" style="margin:8px 0 0">${T("قراءاتك: ","Your readings: ")}<span dir="ltr">${st.targets.map(t=>(+t.reading).toFixed(d.dec)).join(", ")}</span> ${LANG==="en"?d.unit:d.unitAr}</p>
     ${i<session.stations.length-1?`<button class="btn primary block" id="stNextBtn" style="margin-top:10px;min-height:50px">${T("المحطة التالية","Next station")}: ${LANG==="en"?session.stations[i+1].def.nameEn:session.stations[i+1].def.nameAr}</button>`:`<button class="btn primary block" id="stNextBtn" style="margin-top:10px;min-height:50px">${T("إلى المراجعة النهائية","To the final review")}</button>`}
    </div>`;
  }
  const padDef=ACAD_PADS[d.key];
  const pads=padDef?`<div class="acad-pads" dir="ltr"><span class="small">${padDef.label}</span>${padDef.steps.map(s=>`<button type="button" class="btn ghost sm acad-pad" data-step="${s}"${d.key==="micrometer"&&st.locked?" disabled":""}>${padDef.fmt(s)}</button>`).join("")}</div>`:"";
  const strip=(d.key==="vernier"||d.key==="micrometer")?`<div class="acad-strip">${d.key==="vernier"?acadVernierStripSVG(m):acadMicroStripSVG(m)}</div><p class="small" style="margin:4px 0 0">${d.key==="vernier"?T("شريط مكبّر: التدريج الرئيسي بالأعلى والورنية بالأسفل عند موضعهما الواقف","Magnified strip: the main scale above and the vernier below, at their standing position"):T("شريط مكبّر: الكمّ على اليسار والجلبة على اليمين عند خط الأساس","Magnified strip: the sleeve on the left and the thimble on the right, at the datum line")}</p>`:"";
  body.innerHTML=`
   <div class="lab-sthead"><b>${T("المحطة ","Station ")}${AR(i+1)}: ${LANG==="en"?d.nameEn:d.nameAr}</b>
     <span class="tag">${LANG==="en"?d.instEn:d.instAr}</span>
     <span class="tag" dir="ltr">LC = ${d.lc} ${d.unit}</span>
     <span class="tag">${T("القياس ","Measurement ")}${AR(st.cur+1)} ${T("من ","of ")}${AR(st.targets.length)}</span>${d.key==="micrometer"?`<span class="tag" id="stLockTag">${st.locked?T("القفل: مقفل","Lock: engaged"):T("القفل: محرَّر","Lock: released")}</span>`:""}</div>
   <div class="lab-tdots"><span class="small">${T("قياسات المحطة:","Station measurements:")}</span>${dots}</div>
   <div class="lab-scene" id="acadScene" dir="ltr" tabindex="0">${acadSceneSVG(d.key,st,tg,m)}${strip}</div>
   ${d.key==="stopwatch"?`<button class="btn primary block" id="stRelease" style="margin-top:10px">${T("إفلات الكرة","Release the ball")}</button><div id="stSwMount"></div>`:""}
   ${pads}
   <button class="btn amber block" id="stRecord" style="margin-top:10px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="stHint">${ACAD_HINT0[d.key]||""}</p>
   ${summary}`;
  const hint=body.querySelector("#stHint");
  const sceneBox=body.querySelector("#acadScene");
  const paintScene=()=>{
    if(!sceneBox)return;
    const stripEl=sceneBox.querySelector(".acad-strip");
    sceneBox.querySelector("svg").outerHTML=acadSceneSVG(d.key,st,tg,m);
    if(stripEl)stripEl.innerHTML=d.key==="vernier"?acadVernierStripSVG(m):acadMicroStripSVG(m);
  };
  /* Animation tick for the settling instruments: only the moving
     part is repainted, from the same standing-value functions the
     Record stamp reads. */
  if(d.key==="balance"){
    session.acadTick=now=>{
      const nd=sceneBox.querySelector("#acadNeedle");if(!nd)return;
      const v=Math.max(0,Math.min(LAB_ACAD.balance.max+20,acadBalVal(tg,m,now))),p=acadBalPt(v,LAB_ACAD.balance.R-24);
      nd.setAttribute("x2",p[0].toFixed(1));nd.setAttribute("y2",p[1].toFixed(1));
    };
  }else if(d.key==="thermometer"){
    session.acadTick=now=>{
      const col=sceneBox.querySelector("#acadThCol");if(!col)return;
      const y=LAB_ACAD.thermo.yOf(acadThermoVal(tg,m,now));
      col.setAttribute("y",y.toFixed(1));col.setAttribute("height",(318-y).toFixed(1));
    };
  }else if(d.key==="cylinders"){
    session.acadTick=now=>{
      const w=sceneBox.querySelector("#acadWater"),mn=sceneBox.querySelector("#acadMen");if(!w||!mn)return;
      const lv=acadCylLevel(tg,m,now);
      w.setAttribute("d",acadCylWaterD(LAB_ACAD.cyl.cx,lv));
      mn.setAttribute("d",acadCylMenD(LAB_ACAD.cyl.cx,lv));
    };
  }
  body.querySelectorAll(".lab-tdot").forEach(b=>{b.onclick=()=>{
    const j=+b.dataset.j;
    if(j===st.cur)return;
    st.cur=j;
    /* Landing on a fresh micrometer sheet: the spindle lock is engaged
       again, exactly as a new sheet starts locked on the bench. */
    if(d.key==="micrometer"&&st.targets[j].reading==null)st.locked=true;
    if(d.key==="stopwatch"){st.ballT0=null;st.ballDone=false;if(session.sw)session.sw.reset();}
    renderStation(session);
  };});
  const nx=body.querySelector("#stNextBtn");
  if(nx)nx.onclick=()=>{
    if(i<session.stations.length-1){
      session.curStation=i+1;
      session.stations[i+1].cur=firstOpenTarget(session.stations[i+1]);
      renderStationChips(session);renderStation(session);
      const ch=document.getElementById("stChips");if(ch)ch.scrollIntoView({block:"start"});
    }else{
      const card=document.getElementById("stTableCard");if(card)card.scrollIntoView({block:"start"});
    }
  };
  /* Fine step pads: one least count per tap, applied at
     pointerdown itself, never on release. */
  body.querySelectorAll(".acad-pad").forEach(b=>{
    b.addEventListener("pointerdown",e=>{
      e.preventDefault();
      if(session.finished)return;
      if(d.key==="micrometer"&&st.locked){hint.textContent=T("قفل المغزل مقفل: حرّر القفل أولًا بلمس ذراع القفل الصغيرة على هيكل الميكرومتر.","The spindle lock is engaged: release the lock first by tapping the small lock lever on the micrometer frame.");return;}
      const f=ACAD_PADS[d.key].field;
      m[f]=+((m[f]+(+b.dataset.step)).toFixed(3));
      if(d.key==="rulerBar")m.off=Math.max(LAB_ACAD.ruler.offMin,Math.min(LAB_ACAD.ruler.offMax,m.off));
      if(d.key==="vernier")m.jaw=Math.max(LAB_ACAD.vernier.jawMin,Math.min(LAB_ACAD.vernier.jawMax,m.jaw));
      if(d.key==="micrometer")m.open=Math.max(LAB_ACAD.micro.openMin,Math.min(LAB_ACAD.micro.openMax,m.open));
      paintScene();
    });
  });
  if(d.key==="stopwatch"){
    const mount=body.querySelector("#stSwMount");
    if(session.sw)mount.appendChild(session.sw.el);
    const ball=()=>sceneBox.querySelector("#stBall");
    const rel=body.querySelector("#stRelease");
    session.ballTick=now=>{
      const bEl=ball();if(!bEl)return;
      if(st.ballT0==null)return;
      let p=(now-st.ballT0)/(tg.trueV*1000);
      if(p>=1){p=1;st.ballT0=null;st.ballDone=true;rel.textContent=T("إفلات الكرة من جديد","Release the ball again");}
      bEl.setAttribute("transform",`translate(${(44+p*272).toFixed(1)} 105)`);
    };
    rel.onclick=()=>{st.ballT0=performance.now();st.ballDone=false;const bEl=ball();if(bEl)bEl.setAttribute("transform","translate(44 105)");rel.textContent=T("إفلات الكرة من جديد","Release the ball again");};
    if(st.ballDone){const bEl=ball();if(bEl)bEl.setAttribute("transform","translate(316 105)");}
  }
  /* Direct manipulation on the scene: handlers live on the
     persistent scene container and hit-test by coordinates
     converted through the letterbox-aware conversion for this
     station's viewBox (meet scale plus centred offsets), so taps
     and drags land on the drawn controls at every workspace fit.
     Taps (the micrometer lock lever) apply at pointerdown itself.
     Every drag is tracked by pointer id and ends only at
     pointerup or pointercancel: a move that reports buttons = 0
     never cancels it. Hit areas cover the whole drawing of each
     control, with a small margin. */
  if(sceneBox&&d.key!=="stopwatch"){
    const ACAD_GKEY={rulerBar:"ruler",vernier:"vernier",micrometer:"micro",balance:"balance",thermometer:"thermo",cylinders:"cyl"};
    const G=LAB_ACAD[ACAD_GKEY[d.key]];
    const svgPt=e=>{
      const svg=sceneBox.querySelector("svg");if(!svg)return null;
      const r=svg.getBoundingClientRect();if(!r.width||!r.height)return null;
      const s=Math.min(r.width/G.W,r.height/G.H),ox=(r.width-G.W*s)/2,oy=(r.height-G.H*s)/2;
      return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
    };
    sceneBox.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      const p=svgPt(e);if(!p)return;
      if(d.key==="rulerBar"){
        const bx=LAB_ACAD.ruler.X0+m.off*LAB_ACAD.ruler.px,bw=tg.trueV*LAB_ACAD.ruler.px;
        if(p.x>=bx-6&&p.x<=bx+bw+6&&p.y>=50&&p.y<=102){
          m.drag={id:e.pointerId,sx:p.x,soff:m.off};
          try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
          paintScene();e.preventDefault();
        }
      }else if(d.key==="vernier"){
        const vz=LAB_ACAD.vernier.X0+m.jaw*LAB_ACAD.vernier.px;
        if(p.x>=vz-13&&p.x<=vz+19*LAB_ACAD.vernier.px+25&&p.y>=48&&p.y<=158){
          m.drag={id:e.pointerId,sx:p.x,sjaw:m.jaw};
          try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
          paintScene();e.preventDefault();
        }
      }else if(d.key==="micrometer"){
        const edge=LAB_ACAD.micro.xs+Math.floor(m.open*2)/2*LAB_ACAD.micro.px;
        if(Math.hypot(p.x-(edge-13),p.y-130)<=21){
          st.locked=!st.locked;
          const tag=body.querySelector("#stLockTag");if(tag)tag.textContent=st.locked?T("القفل: مقفل","Lock: engaged"):T("القفل: محرَّر","Lock: released");
          body.querySelectorAll(".acad-pad").forEach(x=>{x.disabled=st.locked;});
          paintScene();
          hint.textContent=st.locked?T("أُقفل المغزل: تجمّدت الجلبة عند فتحتها الحالية.","Spindle locked: the thimble is frozen at its current opening."):T("حُرّر القفل: المغزل حر الآن، اسحب الجلبة رأسيًا لتدويرها حتى تلامس الصفيحة.","Lock released: the spindle is free now. Drag the thimble vertically to rotate it until it touches the sheet.");
          e.preventDefault();return;
        }
        if(p.x>=edge-2&&p.x<=356&&p.y>=58&&p.y<=150){
          if(st.locked){hint.textContent=T("قفل المغزل مقفل: حرّر القفل أولًا بلمس ذراع القفل الصغيرة على هيكل الميكرومتر، فالمغزل مقفل ولا يمكن القياس وهو مقفل.","The spindle lock is engaged: release the lock first by tapping the small lock lever on the micrometer frame, because the spindle is locked and no measurement is possible while it is locked.");return;}
          m.drag={id:e.pointerId,sy:p.y,sopen:m.open};
          try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
          paintScene();e.preventDefault();
        }
      }else if(d.key==="balance"){
        if(p.x>=m.ox-7&&p.x<=m.ox+63&&p.y>=m.oy-7&&p.y<=m.oy+29){
          m.drag={id:e.pointerId,gx:p.x-m.ox,gy:p.y-m.oy};
          try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
          paintScene();e.preventDefault();
        }
      }else if(d.key==="thermometer"){
        const tx=LAB_ACAD.thermo.restX+m.dx;
        if(p.x>=tx-54&&p.x<=tx+54&&p.y>=26&&p.y<=336){
          m.drag={id:e.pointerId,sx:p.x,sdx:m.dx};
          try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
          paintScene();e.preventDefault();
        }
      }else if(d.key==="cylinders"){
        if(!m.dropped&&p.x>=235+m.sx&&p.x<=310+m.sx&&p.y>=228+m.sy&&p.y<=276+m.sy){
          m.drag={id:e.pointerId,gx:p.x-m.sx,gy:p.y-m.sy};
          try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
          paintScene();e.preventDefault();
        }
      }
    });
    /* The drag math, factored out so the release point can be run
       through it at pointerup BEFORE the drop-zone verdicts in
       endDrag (Round 5 drag audit): every station drag is relative
       already, but a final segment arriving with the pointerup was
       judged at the pre-release position — the stone snapped back
       instead of dropping, the object missed the pan. */
    const applyDrag=p=>{
      if(d.key==="rulerBar"){
        m.off=Math.max(LAB_ACAD.ruler.offMin,Math.min(LAB_ACAD.ruler.offMax,+(m.drag.soff+(p.x-m.drag.sx)/LAB_ACAD.ruler.px).toFixed(3)));
      }else if(d.key==="vernier"){
        m.jaw=Math.max(LAB_ACAD.vernier.jawMin,Math.min(LAB_ACAD.vernier.jawMax,+(m.drag.sjaw+(p.x-m.drag.sx)/LAB_ACAD.vernier.px).toFixed(3)));
      }else if(d.key==="micrometer"){
        m.open=Math.max(LAB_ACAD.micro.openMin,Math.min(LAB_ACAD.micro.openMax,+(m.drag.sopen-(p.y-m.drag.sy)*(0.5/LAB_ACAD.micro.pxPerRev)).toFixed(4)));
      }else if(d.key==="balance"){
        m.ox=+(p.x-m.drag.gx).toFixed(1);m.oy=+(p.y-m.drag.gy).toFixed(1);
      }else if(d.key==="thermometer"){
        m.dx=Math.max(-70,Math.min(190,+(m.drag.sdx+(p.x-m.drag.sx)).toFixed(1)));
      }else if(d.key==="cylinders"){
        m.sx=+(p.x-m.drag.gx).toFixed(1);m.sy=+(p.y-m.drag.gy).toFixed(1);
      }
      paintScene();
    };
    sceneBox.addEventListener("pointermove",e=>{
      if(!m.drag||e.pointerId!==m.drag.id)return;
      const p=svgPt(e);if(!p)return;
      applyDrag(p);
    });
    const endDrag=e=>{
      if(!m.drag||e.pointerId!==m.drag.id)return;
      if(e.type==="pointerup"){const p=svgPt(e);if(p)applyDrag(p);}
      m.drag=null;
      if(d.key==="balance"){
        const cxo=m.ox+28,cyo=m.oy+11;
        if(cxo>=104&&cxo<=256&&cyo>=-6&&cyo<=76){
          if(!m.placed){m.placed=true;m.t0=performance.now();}
          m.ox=LAB_ACAD.balance.panX;m.oy=LAB_ACAD.balance.panY;
          hint.textContent=T("وُضع الجسم على الكفة: انتظر حتى تستقر الإبرة تمامًا ثم سجّل.","The object is on the pan: wait until the needle settles completely, then record.");
        }else{
          if(m.placed){m.placed=false;}
          m.ox=LAB_ACAD.balance.restX;m.oy=LAB_ACAD.balance.restY;
        }
      }else if(d.key==="thermometer"){
        const tx=LAB_ACAD.thermo.restX+m.dx,now=performance.now();
        if(tx>=180){
          if(!m.immersed){m.fromT=acadThermoVal(tg,m,now);m.t0=now;m.immersed=true;}
          m.dx=LAB_ACAD.thermo.immX-LAB_ACAD.thermo.restX;
          hint.textContent=T("الترمومتر في الكأس: انتظر حتى يستقر عمود السائل ثم سجّل.","The thermometer is in the beaker: wait until the liquid column settles, then record.");
        }else{
          if(m.immersed){m.outTemp=acadThermoVal(tg,m,now);m.outT=now;m.immersed=false;}
          m.dx=0;
        }
      }else if(d.key==="cylinders"){
        const cxs=272+m.sx,cys=250+m.sy;
        if(cxs>=LAB_ACAD.cyl.cx-52&&cxs<=LAB_ACAD.cyl.cx+52&&cys<=272){
          m.dropped=true;m.t0=performance.now();m.sx=0;m.sy=0;
          hint.textContent=T("غُمر الحجر: انتظر استقرار سطح الماء ثم سجّل.","The stone is immersed: wait for the water surface to settle, then record.");
        }else{m.sx=0;m.sy=0;}
      }
      paintScene();
    };
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",endDrag);
  }
  body.querySelector("#stRecord").onclick=()=>{
    if(session.finished)return;
    if(d.key==="micrometer"&&st.locked){hint.textContent=T("قفل المغزل مقفل: حرّر القفل أولًا بلمس ذراع القفل الصغيرة على هيكل الميكرومتر، فالمغزل مقفل ولا يمكن القياس أو التسجيل وهو مقفل.","The spindle lock is engaged: release the lock first by tapping the small lock lever on the micrometer frame, because the spindle is locked and no measurement or recording is possible while it is locked.");return;}
    if(d.key==="balance"&&!m.placed){hint.textContent=T("ضع الجسم على كفة الميزان أولًا: اسحبه بيدك إلى الكفة أعلى القرص.","Place the object on the balance pan first: drag it with your hand onto the pan above the dial.");return;}
    if(d.key==="thermometer"&&!m.immersed){hint.textContent=T("أنزل الترمومتر في الكأس أولًا: اسحبه بيدك حتى يغمر السائل بصيلته.","Lower the thermometer into the beaker first: drag it with your hand until the liquid covers its bulb.");return;}
    if(d.key==="cylinders"&&!m.dropped){hint.textContent=T("أسقط الحجر في الأسطوانة أولًا: اسحبه بيدك إلى فوهتها وأفلته.","Drop the stone into the cylinder first: drag it with your hand to its mouth and let go.");return;}
    if(d.key==="stopwatch"){
      if(!session.sw)return;
      if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا، ثم سجّل القراءة.","Stop the stopwatch first, then record the reading.");return;}
      if(!(session.sw.value()>0)){hint.textContent=T("لا توجد قراءة زمن بعد: أفلت الكرة ووقّت عبورها بساعة الإيقاف أولًا.","No time measured yet: release the ball and time its crossing with the stopwatch first.");return;}
    }
    tg.reading=acadStanding(session,st,tg,m);
    /* Advance to the next unrecorded target of this station, if any: a
       fresh micrometer sheet starts locked again, and the stopwatch
       station resets its ball and watch for the next crossing. */
    const nxt=st.targets.findIndex(t=>t.reading==null);
    if(nxt>=0&&nxt!==st.cur){
      st.cur=nxt;
      if(d.key==="micrometer")st.locked=true;
      if(d.key==="stopwatch"){st.ballT0=null;st.ballDone=false;if(session.sw)session.sw.reset();}
    }
    renderStationChips(session);
    renderStation(session);
    renderStationTable(session);
    const h2=document.querySelector("#stBody #stHint");
    if(h2)h2.textContent=stationDone(st)?T("اكتملت المحطة: نتيجتك المحسوبة من قراءاتك في ملخص المحطة بالأسفل.","Station complete: your calculated result, from your own readings, is in the station summary below."):T("سُجّلت القراءة. الهدف التالي في المحطة جاهز للقياس.","Reading recorded. The next target at this station is ready to measure.");
  };
}
function renderStationTable(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const card=stage.querySelector("#stTableCard"),wrap=stage.querySelector("#stTableWrap"),fin=stage.querySelector("#stFinish");
  if(!card||!wrap||!fin)return;
  const sts=session.stations;
  const done=sts.filter(stationDone);
  const anyRead=sts.some(st=>st.targets.some(t=>t.reading!=null));
  if(!anyRead){card.style.display="none";wrap.innerHTML="";fin.innerHTML="";return;}
  card.style.display="block";
  const allDone=done.length===sts.length;
  const head=`<th>${T("المحطة","Station")}</th><th>${T("الأداة","Instrument")}</th><th>${T("القياس","Meas.")}</th><th>${T("قراءتك","Your reading")}</th>${allDone?`<th>${T("القيمة الحقيقية","True value")}</th><th>${T("نسبة الخطأ","Error %")}</th>`:""}`;
  const rowsHtml=sts.map((st,i)=>{
    const d=st.def;
    return st.targets.map((t,j)=>{
      if(t.reading==null)return "";
      return `<tr><td>${AR(i+1)}</td><td>${LANG==="en"?d.instEn:d.instAr}</td><td>${AR(j+1)}</td><td dir="ltr">${(+t.reading).toFixed(d.dec)} ${d.unit}</td>${allDone?`<td dir="ltr">${(+t.trueV).toFixed(d.dec)} ${d.unit}</td><td dir="ltr">${stationPctErr(t).toFixed(1)}%</td>`:""}</tr>`;
    }).join("");
  }).join("");
  wrap.innerHTML=`<table class="tt"><thead><tr>${head}</tr></thead><tbody>${rowsHtml}</tbody></table>`;
  if(allDone&&!session.finished){
    const mean=Math.round(sts.reduce((a,st)=>a+stationScoreAvg(st),0)/sts.length);
    fin.innerHTML=`<p class="small" style="margin:10px 0 0">${T("اكتملت المحطات السبع: ظهرت القيم الحقيقية ونسبة خطأ كل قراءة في الجدول.","All seven stations are recorded: the true values and the percentage error of every reading are now shown in the table.")}</p>
    <button class="btn primary block" id="stFinishBtn" style="margin-top:10px;min-height:52px">${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    fin.querySelector("#stFinishBtn").onclick=()=>{
      if(session.finished)return;
      session.finished=true;
      const fb2=fin.querySelector("#stFinishBtn");if(fb2)fb2.disabled=true;
      let worst=null,worstPct=-1;
      sts.forEach(st=>{st.targets.forEach(t=>{const p=stationPctErr(t);if(p>worstPct){worstPct=p;worst=st;}});});
      const explain=T(
        "قرأت سبع أدوات قياس بعينك: مسطرة وفرجار وميكرومتر وميزان قرصي وترمومتر وأسطوانة مدرجة وساعة إيقاف، عدة قياسات في كل محطة، وانتهت كل محطة بنتيجة محسوبة من قراءاتك أنت، وجاء متوسط دقة قراءاتك "+mean+"٪. أكبر نسبة خطأ كانت في محطة "+worst.def.nameAr+" ("+worstPct.toFixed(1)+"٪). تذكّر أن قراءة أي أداة لا يمكن أن تتجاوز دقتها أصغر تدريج فيها، فالدقة تبدأ من اختيار الأداة المناسبة وقراءة تدريجها على مستوى العين.",
        "You read seven measuring instruments by eye: a ruler, a vernier caliper, a micrometer, a dial balance, a thermometer, a graduated cylinder and a stopwatch, several measurements at every station, and each station ended with a result calculated from your own readings. The mean accuracy of your readings was "+mean+"%. Your largest percentage error was at the "+worst.def.nameEn+" station ("+worstPct.toFixed(1)+"%). Remember that no reading can ever be more precise than the least count of its instrument, so accuracy starts with choosing the right instrument and reading its scale at eye level.");
      completeExp(session.exp,mean,explain);
    };
  }else{
    fin.innerHTML=allDone?"":`<p class="small" style="margin:10px 0 0">${T("أتممت "+AR(done.length)+" من "+AR(sts.length)+" محطات. القيم الحقيقية ونسب الخطأ تظهر بعد إتمام المحطات السبع كلها.","You have completed "+done.length+" of "+sts.length+" stations. True values and percentage errors appear once all seven stations are recorded.")}</p>`;
  }
}

/* ============================================================
   RUN BENCHES (kind:"bench"): one apparatus, one run per recorded
   row. Exp 3 (calorimeter) and Exp 5 (linear expansion) share the
   pattern: choose a material, set up a run, read the instruments
   by eye, type the readings, record the row. The true constants
   stay hidden until the extraction panel unlocks, and completion
   flows through completeExp with an accuracy-derived score.
   ============================================================ */
const LAB_BENCH_BUILDERS={4:buildSearleBench,5:buildExpBench};
/* FINAL REBUILD ROUND (2026-12-07): Experiment 1, the Instruments
   Academy, registered to its dedicated direct-manipulation bench
   (buildAcademyBench, defined with the stations engine above).
   Registration proof: LAB_DEFS[1] exists and is method-form with
   full ar/en instructions, and this line makes
   LAB_BENCH_BUILDERS[1] a function, so renderLabHome routes Exp 1
   to the real bench and never to the legacy stations renderer. */
LAB_BENCH_BUILDERS[1]=buildAcademyBench;

/* Sample tint table for the metal samples, shared shell data:
   the Exp 3 module scene (labs/exp3.v1.js) and the Exp 4 and
   Exp 5 benches read it, so it stays in the shell. The
   superseded first-generation calorimeter bench that used to
   sit here (newCalSample, calSceneSVG, buildCalBench,
   paintCalData) was removed in the Lab System V2 conversion
   of Experiment 3: the shipped registration had already
   replaced it with buildCal2Bench, and grep proof at build
   time showed zero references to those names outside their
   own span once the initial LAB_BENCH_BUILDERS entry stopped
   naming buildCalBench and the superseded descriptor init was
   pointed at newCal2Sample. */
const CAL_SAMP_TINT={aluminium:["#dde1e6","#969ea6"],copper:["#e0a061","#9c5a24"],iron:["#aeb4ba","#5f666d"],brass:["#e8cb6a","#a87f1f"]};

/* ---------- Exp 5: linear expansion bench ---------- */
/* Accuracy re-audit (perfection pass): a perfect learner reads the
   thermometer exactly (the final temperature is a whole number of
   degrees and T0 is stated) and reads the dial gauge exactly at its
   0.01 mm least count, so every recorded row is (rise, round to
   0.01 mm of alpha x rise / 1000) with rise in {15,20,...,85}. The
   only learner-visible comparison is the extracted alpha from the
   least squares slope of the learner's own rows (alpha = slope / L0,
   L0 = 1000 mm), whose percentage error equals the slope's. Audited
   exhaustively over every recordable set of at least 5 distinct
   rises per material, and adversarially over duplicate-weighted row
   multisets: worst extracted-alpha errors are aluminium 1.19 percent,
   copper 1.53 percent, brass 1.44 percent and iron exactly 0 percent
   (alpha 12 makes every expansion an exact multiple of 0.01 mm at
   the 5 K slider steps). All are well inside the 3.5 percent
   calibration rule, so no record gate or generator constraint is
   needed on this bench, and a valid session exists for every
   generatable combination of material and rises. */
/* Expansion bench scene (perfection pass): the rod inside its steam
   jacket, seen through a cutaway window in the jacket wall, its left
   end against the fixed stop screw and its free end pushing the
   plunger of the dial gauge in its stand; a thermometer dips into
   the jacket from above, and steam hoses feed the jacket ports. The
   readable thermometer and dial gauge stay the shared kit
   instruments below the scene; the scene gauge needle and the scene
   thermometer column only present the same state qualitatively (the
   needle turns with the true fractional millimetre, the rod's free
   end shift is exaggerated so the motion can be seen, and no scale
   in the scene can be read as a measurement). Steam, the rod's heat
   glow and the column all follow the bench state (dispL against the
   run's dL), repainted during the heating animation.
   TOUCHES SWEEP: the steam inlet carries a valve wheel in the same
   detailed style as the Searle bench steam chest (id expValveTap).
   The bench starts with the valve CLOSED (bench state valveOpen):
   no steam, no heat glow, the rod at its initial length, the scene
   and kit gauge needles at zero and the kit thermometer at T0, and
   heating and recording are both refused with a bilingual note.
   Tapping the wheel turns it a quarter turn and the bench then
   behaves exactly as audited; tapping again closes it and returns
   the bench to its cold state, recorded rows untouched. The
   generated expansion, the reading geometry, the least count and
   the extraction are unchanged.
   DEEPENING ROUND (fresh error hunt): three findings, all fixed.
   (1) L0 was stated in the header, the generation formula and the
   extraction as three separate hard-coded numbers (1.000 m in the
   header, an implicit 1000 mm in alpha x 1e-3 x rise, slope / 1000
   in the extraction); they agreed numerically, but were not one
   source. All three now derive from def.model.L0, so the displayed
   length and the used length cannot drift apart. (2) The kit
   thermometer jumped to the final temperature on the first frame
   of heating while the gauge was still animating; it now follows
   the same easing as the expansion (bench state dispT, whole
   degrees at its 1 degree least count) and settles on T2 exactly
   when the needle settles. Recording stays blocked while heating,
   so no recorded value changes. (3) The extraction panel showed
   the slope and alpha but not the slope step itself; it now shows
   the change of the fitted expansion across the learner's own rise
   span divided by that span, then alpha = slope / L0 with the L0
   used printed, in the pattern of Experiments 2 to 4, and the
   table gained the learner's final temperature column so each
   row's rise is visibly T2 minus the stated T0. The generation
   keeps its exact audited multiplication chain with the model L0
   folded in (alpha x L0 x 1e-3 x rise, L0 = 1), so every generated
   expansion is bit-identical to the perfection pass values; this
   matters because several expansions sit exactly on a half least
   count boundary, where reordering the multiplication would flip
   the rounding. Checked clean with
   evidence: the expansion model (alpha x L0 x rise at the gauge's
   0.01 mm granularity), the thermometer range (the hottest
   generatable final temperature is 24 + 85 = 109 degrees, inside
   its -10 to 110 scale, and every final temperature is a whole
   degree), the dial gauge geometry (one revolution per millimetre,
   100 divisions, the counter counting whole millimetres, exactly
   the kit instrument, untouched), the valve in both states (closed
   refuses heating and recording and holds both instruments at the
   cold state; closing mid-run aborts the run and keeps the rows),
   a metal switch mid-session (rows of other metals stay, the run
   resets), scoring (round of 100 minus the extracted alpha's
   percentage error, unchanged) and both language texts (the works
   text's two millimetre bound holds: aluminium at the largest rise
   expands 1.96 mm). The fit is untouched and every generated
   value is bit-identical to the perfection pass code, and the
   calibration was re-audited exhaustively in this round with the
   exact shipped arithmetic: over every recordable set of at
   least 5 distinct rises per metal the worst extracted-alpha
   errors are aluminium 1.74, copper 0.97, brass 2.11 and iron
   0.00 percent, and over every duplicate-weighted multiset of
   5 to 8 rows the worst are 2.17, 1.25, 2.63 and 0.00 percent,
   all inside the 3.5 percent rule, with a valid positive-slope
   fit for every set, so every generatable session completes.
   Note: the figures recorded for the perfection pass (1.19,
   1.53, 1.44) do not reproduce under the shipped floating point
   chain, because several expansions sit exactly on a half least
   count boundary and the rounding direction depends on the
   multiplication order used to compute them; the numbers above
   are the ones the shipped code actually produces, and the rule
   holds under both. */
function expSceneSVG(session){
  const b=session.bench;
  let f=0;
  if(b.dL&&b.dL>0)f=Math.max(0,Math.min(1,b.dispL/b.dL));
  else if(b.heated)f=1;
  if(b.valveOpen===false)f=0;
  const tint=CAL_SAMP_TINT[b.mat]||CAL_SAMP_TINT.aluminium;
  const temp=b.T0+f*((b.T2||b.T0)-b.T0);
  const cf=Math.max(0,Math.min(1,(temp+10)/120));
  const colTop=104-cf*58;
  const shift=(f*(b.dL||0)*5).toFixed(1);
  const rodEnd=244+ +shift;
  const ph=performance.now()/1000;
  let steam="";
  if(f>0.12){
    steam=[104,124].map((x,i)=>{
      const oy=(Math.sin(ph*1.4+i*2.2)*3).toFixed(1);
      const op=(0.5*f*(0.65+0.35*Math.sin(ph*1.4+i*2.2))).toFixed(2);
      return `<path d="M${x} 66 q7 -12 0 -23 q-7 -11 0 -21" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linecap="round" opacity="${op}" transform="translate(0 ${oy})"/>`;
    }).join("");
  }
  const na=(((b.dispL%1)+1)%1)*2*Math.PI;
  const ndx=(302+37*Math.sin(na)).toFixed(1),ndy=(150-37*Math.cos(na)).toFixed(1);
  const tlx=(302-9*Math.sin(na)).toFixed(1),tly=(150+9*Math.cos(na)).toFixed(1);
  const ca=(b.dispL%10)*36*Math.PI/180;
  const cnx=(302+8*Math.sin(ca)).toFixed(1),cny=(176-8*Math.cos(ca)).toFixed(1);
  let gticks="";
  for(let d=0;d<20;d++){
    const a=d*18*Math.PI/180,maj=d%5===0,r1=maj?35:39;
    gticks+=`<line class="${maj?"ins-tick-l":"ins-tick"}" x1="${(302+r1*Math.sin(a)).toFixed(1)}" y1="${(150-r1*Math.cos(a)).toFixed(1)}" x2="${(302+43*Math.sin(a)).toFixed(1)}" y2="${(150-43*Math.cos(a)).toFixed(1)}"/>`;
  }
  return `<svg viewBox="0 0 360 300" role="img" aria-label="${T("قضيب معدني داخل غلاف بخار، طرفه الحر يدفع مكبس مقياس قرصي على حامل، وترمومتر يغوص في الغلاف","A metal rod inside a steam jacket, its free end pushing the plunger of a dial gauge on a stand, with a thermometer dipping into the jacket")}">
   <defs>
    <linearGradient id="expJacketG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d7dde1"/><stop offset=".45" stop-color="#a7b0b6"/><stop offset="1" stop-color="#79838a"/>
    </linearGradient>
    <linearGradient id="expRodG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${tint[0]}"/><stop offset="1" stop-color="${tint[1]}"/>
    </linearGradient>
    <linearGradient id="expBezelG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e3e8eb"/><stop offset="1" stop-color="#8b959c"/>
    </linearGradient>
    <linearGradient id="expPostG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#79838a"/><stop offset=".5" stop-color="#c3cbcf"/><stop offset="1" stop-color="#79838a"/>
    </linearGradient>
   </defs>
   <ellipse cx="150" cy="266" rx="130" ry="6" fill="#000" opacity=".10"/>
   <ellipse cx="312" cy="266" rx="44" ry="5" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="262" width="344" height="9"/>
   <rect class="pp-benchfront" x="8" y="271" width="344" height="11"/>
   ${steam}
   <path d="M112 92 C112 66 84 62 66 62" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>
   <path d="M182 186 C182 224 214 232 238 240" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>
   <g id="expValveTap" role="button" aria-label="${T("صمام البخار على مدخل غلاف البخار: المس العجلة لفتحه أو إغلاقه","Steam valve on the steam jacket inlet: tap the wheel to open or close it")}" style="cursor:pointer">
    <circle cx="112" cy="74" r="19" fill="#ffffff" opacity="0"/>
    <g transform="rotate(${b.valveOpen?90:0} 112 74)">
     <circle cx="112" cy="74" r="12" fill="var(--surface)" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.6"/>
     <line x1="112" y1="74" x2="112" y2="63.2" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <line x1="112" y1="74" x2="121.4" y2="79.4" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <line x1="112" y1="74" x2="102.6" y2="79.4" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <circle cx="112" cy="64.6" r="2" fill="${b.valveOpen?"var(--teal)":"var(--red)"}"/>
    </g>
    <circle class="ins-hub" cx="112" cy="74" r="3"/>
   </g>
   <rect class="ins-metal" x="108" y="84" width="8" height="12"/>
   <rect x="24" y="238" width="34" height="24" rx="3" fill="url(#expPostG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="36" y="168" width="9" height="72" fill="url(#expPostG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="30" y="130" width="13" height="40" rx="2" fill="url(#expBezelG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="12" y="145" width="20" height="9" rx="3" fill="url(#expPostG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="40" y="142" width="${(rodEnd-40).toFixed(1)}" height="16" fill="url(#expRodG)"/>
   <rect x="40" y="142" width="${(rodEnd-40).toFixed(1)}" height="16" fill="#e8762c" opacity="${(0.45*f).toFixed(2)}"/>
   <rect x="40" y="144" width="${(rodEnd-40).toFixed(1)}" height="4" fill="#ffffff" opacity=".25"/>
   <rect x="58" y="116" width="182" height="68" rx="10" fill="url(#expJacketG)" stroke="var(--ink)" stroke-width="1.5"/>
   <rect x="58" y="116" width="182" height="68" rx="10" fill="#e8762c" opacity="${(0.10*f).toFixed(2)}"/>
   <rect x="98" y="128" width="102" height="44" rx="5" fill="#20262b"/>
   <rect x="98" y="140" width="102" height="20" fill="url(#expRodG)"/>
   <rect x="98" y="140" width="102" height="20" fill="#e8762c" opacity="${(0.45*f).toFixed(2)}"/>
   <rect x="104" y="132" width="8" height="34" rx="4" fill="#ffffff" opacity=".16"/>
   <rect x="66" y="112" width="10" height="76" rx="3" fill="url(#expBezelG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="222" y="112" width="10" height="76" rx="3" fill="url(#expBezelG)" stroke="var(--ink)" stroke-width="1"/>
   ${ppScrew(71,124)}${ppScrew(71,176)}${ppScrew(227,124)}${ppScrew(227,176)}
   <rect x="106" y="94" width="12" height="24" rx="3" fill="url(#expBezelG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="176" y="182" width="12" height="22" rx="3" fill="url(#expBezelG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="206" y="26" width="17" height="92" rx="6" class="ins-plate"/>
   <rect x="211.5" y="34" width="6" height="74" rx="3" class="ins-glass"/>
   <rect x="213.2" y="${colTop.toFixed(1)}" width="2.6" height="${(108-colTop).toFixed(1)}" class="ins-liquid"/>
   <circle cx="214.5" cy="112" r="6" class="ins-glass"/>
   <circle cx="214.5" cy="112" r="3.6" class="ins-liquid"/>
   <line class="ins-tick" x1="217" y1="44" x2="221" y2="44"/><line class="ins-tick" x1="217" y1="64" x2="221" y2="64"/><line class="ins-tick" x1="217" y1="84" x2="221" y2="84"/>
   <rect x="290" y="252" width="60" height="10" rx="3" fill="url(#expBezelG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="328" y="158" width="9" height="96" fill="url(#expPostG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="302" y="140" width="35" height="9" fill="url(#expPostG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="${rodEnd}" y="147" width="${(258-rodEnd).toFixed(1)}" height="6" fill="url(#expPostG)"/>
   <rect x="252" y="143" width="14" height="14" rx="2" fill="url(#expPostG)" stroke="var(--ink)" stroke-width="1"/>
   <circle cx="302" cy="150" r="46" fill="url(#expBezelG)" stroke="var(--ink)" stroke-width="1.5"/>
   <circle class="ins-face" cx="302" cy="150" r="43"/>
   <path class="pp-glass" d="M 272 128 Q 290 109 312 117 Q 292 119 272 128 Z"/>
   ${ppScrew(274,122)}${ppScrew(330,122)}
   ${gticks}
   <circle class="ins-face" cx="302" cy="176" r="11"/>
   <line class="ins-needle" x1="302" y1="176" x2="${cnx}" y2="${cny}" style="stroke-width:1.4"/>
   <line class="ins-needle" x1="${tlx}" y1="${tly}" x2="${ndx}" y2="${ndy}"/>
   <circle class="ins-hub" cx="302" cy="150" r="4.5"/>
   <text class="ins-lc" x="180" y="294" text-anchor="middle">${T("قضيب ","Rod: ")}${LANG==="en"?LAB_MATS[b.mat].en:LAB_MATS[b.mat].ar}</text>
 </svg>`;
}
function resetExpRun(session){
  const b=session.bench;
  b.heated=false;b.heating=false;b.T2=null;b.dL=null;b.dispL=0;b.dispT=b.T0;
}
function buildExpBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* L0 single source (deepening round): the rod length lives only in
     def.model.L0 (metres). The header display, the generated expansion
     and the extraction in paintExpData all derive their L0 from that
     one value, so the length the learner is shown can never drift
     from the length the physics uses. */
  const L0M=def.model.L0,L0MM=def.model.L0*1000;
  if(b.valveOpen===undefined)b.valveOpen=false;
  if(b.dispT===undefined)b.dispT=b.T0;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("معدن القضيب:","Rod metal:")}</p>
   <div class="lab-matrow" id="exMats"></div>
   <p class="small" style="margin:0 0 10px">${T("طول القضيب ","Rod length ")}<b dir="ltr">L0 = ${def.model.L0.toFixed(3)} m</b>${T(" · الحرارة الابتدائية المعلنة "," · stated initial temperature ")}<b dir="ltr">T0 = ${b.T0} °C</b></p>
   <div id="exScene" style="margin:0 auto 10px;max-width:520px"></div>
   <div class="lab-duo">
     <div id="exTh"></div>
     <div id="exDg"></div>
   </div>
   <p class="small" id="exState" style="margin-top:8px"></p>
   <label class="fldlbl" for="exRise">${T("ارتفاع الحرارة المستهدف ΔT","Target temperature rise ΔT")}: <b id="exRiseV" dir="ltr"></b></label>
   <input type="range" id="exRise" min="15" max="85" step="5" value="${b.rise}">
   <div class="ctlrow" style="margin-top:10px">
     <button class="btn primary" id="exHeat" style="flex:1;min-height:52px"></button>
     <button class="btn ghost" id="exCool" style="min-height:52px">${T("تبريد القضيب","Cool the rod")}</button>
   </div>
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" for="exInT2">${T("قراءة الترمومتر: الحرارة النهائية","Thermometer reading: final temperature")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="exInT2" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">°C</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="exInDL">${T("قراءة المقياس القرصي: الاستطالة ΔL","Dial gauge reading: expansion ΔL")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="exInDL" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
   </div>
   <button class="btn amber block" id="exRecord" style="margin-top:12px;min-height:52px">${T("تسجيل الصف","Record row")}</button>
   <p class="small lab-hint" id="exHint"></p>
   <div id="exData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#exHint");
  const clearInputs=()=>{["#exInT2","#exInDL"].forEach(s=>{const el=q(s);if(el)el.value="";});};
  const paintChips=()=>{
    const w=q("#exMats");if(!w)return;
    w.innerHTML=labMatChips(b.mat);
    w.querySelectorAll("button[data-mat]").forEach(x=>{x.onclick=()=>{if(b.heating)return;b.mat=x.dataset.mat;resetExpRun(session);clearInputs();paintAll();};});
  };
  const paintScene=()=>{
    const th=q("#exTh"),dg=q("#exDg");if(!th||!dg)return;
    const sc=q("#exScene");if(sc)sc.innerHTML=expSceneSVG(session);
    th.innerHTML=LAB_INSTRUMENTS.thermometer(!b.valveOpen?b.T0:(b.heated?b.T2:(b.heating?Math.round(b.dispT):b.T0)));
    dg.innerHTML=LAB_INSTRUMENTS.dialGauge(b.valveOpen?+b.dispL.toFixed(2):0);
  };
  const paintState=()=>{
    const st=q("#exState"),hb=q("#exHeat");if(!st||!hb)return;
    if(!b.valveOpen){st.textContent=T("صمام البخار مغلق: القضيب بارد، والترمومتر يعرض الحرارة الابتدائية المعلنة، وإبرة المقياس القرصي عند الصفر. افتح الصمام بلمس عجلته على مدخل البخار أعلى الغلاف قبل التسخين.","The steam valve is closed: the rod is cold, the thermometer shows the stated initial temperature, and the dial gauge needle rests at zero. Open the valve by tapping its wheel on the steam inlet above the jacket before you heat.");hb.textContent=T("تسخين القضيب","Heat the rod");hb.disabled=false;return;}
    if(b.heating){st.textContent=T("القضيب يسخن: راقب إبرة المقياس القرصي وهي تتحرك مع التمدد.","The rod is heating: watch the dial gauge needle move as it expands.");hb.textContent=T("جارٍ التسخين...","Heating...");hb.disabled=true;}
    else if(b.heated){st.textContent=T("استقر القضيب عند حرارته النهائية: اقرأ الترمومتر والمقياس القرصي واكتب قراءتيك ثم سجّل الصف.","The rod has settled at its final temperature: read the thermometer and the dial gauge, type your two readings, then record the row.");hb.textContent=T("تم التسخين","Heated");hb.disabled=true;}
    else{st.textContent=T("اختر ارتفاع الحرارة المستهدف ثم اضغط زر تسخين القضيب. الترمومتر يعرض الحرارة الابتدائية المعلنة الآن.","Choose the target temperature rise, then press Heat the rod. The thermometer now shows the stated initial temperature.");hb.textContent=T("تسخين القضيب","Heat the rod");hb.disabled=false;}
  };
  const paintAll=()=>{paintChips();paintScene();paintState();paintExpData(session);};
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Steam valve wheel toggle: the state lives on the bench object
     and survives repaints. The scene is repainted during the heating
     animation, so the tap is caught by delegation on the scene
     container, which itself is never replaced. Closing the valve
     returns the run to its cold state (and aborts a heating run in
     progress through the stepFn guard below); recorded rows are
     untouched. */
  const toggleValve=()=>{
    b.valveOpen=!b.valveOpen;
    if(!b.valveOpen)resetExpRun(session);
    paintScene();paintState();
    hint.textContent=b.valveOpen?T("فُتح صمام البخار: وصل البخار إلى غلاف القضيب، ويمكنك التسخين والقياس والتسجيل كالمعتاد.","The steam valve is open: steam has reached the rod's jacket, and you can heat, measure and record as usual."):T("أُغلق صمام البخار: عادت المنصة إلى حالتها الباردة، والترمومتر عند الحرارة الابتدائية وإبرة المقياس عند الصفر، والتسجيل متوقف حتى تفتح الصمام.","The steam valve is closed: the bench is back to its cold state, the thermometer at the initial temperature and the gauge needle at zero, and recording is paused until you open the valve.");
  };
  const exScWrap=q("#exScene");
  if(exScWrap)exScWrap.addEventListener("click",e=>{let n=e.target;while(n&&n.id!=="expValveTap")n=n.parentNode;if(n)toggleValve();});
  const rInp=q("#exRise"),rVal=q("#exRiseV");
  const paintR=()=>{rVal.textContent=b.rise+" K";};
  paintR();
  rInp.addEventListener("input",()=>{b.rise=+rInp.value;paintR();});
  q("#exCool").onclick=()=>{if(b.heating)return;resetExpRun(session);clearInputs();paintAll();hint.textContent=T("برد القضيب وعاد المقياس إلى الصفر.","The rod has cooled and the gauge is back to zero.");};
  q("#exHeat").onclick=()=>{
    if(!b.valveOpen){hint.textContent=T("صمام البخار مغلق: افتحه أولًا بلمس عجلته على مدخل البخار أعلى الغلاف، فمن دون بخار لا يسخن القضيب ولا يتمدد.","The steam valve is closed: open it first by tapping its wheel on the steam inlet above the jacket, because without steam the rod does not heat up or expand.");return;}
    if(b.heated||b.heating)return;
    b.T2=b.T0+b.rise;
    b.dL=Math.round(LAB_MATS[b.mat].alpha*L0M*1e-3*b.rise*100)/100;
    b.dispT=b.T0;
    b.heating=true;paintScene();paintState();
    const t0=performance.now(),to=b.dL,T0c=b.T0,dTc=b.T2-b.T0;
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      if(!b.heating)return;
      const dg=q("#exDg");if(!dg)return;
      const p=Math.min(1,(now-t0)/850),ease=1-Math.pow(1-p,2);
      b.dispL=to*ease;
      b.dispT=T0c+dTc*ease;
      dg.innerHTML=LAB_INSTRUMENTS.dialGauge(Math.round(b.dispL*100)/100);
      const th=q("#exTh");if(th)th.innerHTML=LAB_INSTRUMENTS.thermometer(Math.round(b.dispT));
      const sc=q("#exScene");if(sc)sc.innerHTML=expSceneSVG(session);
      if(p<1){window.__raf=requestAnimationFrame(stepFn);}
      else{b.heating=false;b.heated=true;b.dispL=to;b.dispT=b.T2;paintScene();paintState();}
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  q("#exRecord").onclick=()=>{
    if(!b.valveOpen){hint.textContent=T("صمام البخار مغلق: افتح الصمام بلمس عجلته على مدخل البخار أولًا، فالقضيب بارد من دون بخار ولا يمكن تسجيل أي صف.","The steam valve is closed: open the valve by tapping its wheel on the steam inlet first, because without steam the rod is cold and no row can be recorded.");return;}
    if(b.heating){hint.textContent=T("انتظر حتى ينتهي التسخين وتستقر الإبرة.","Wait until the heating finishes and the needle settles.");return;}
    if(!b.heated){hint.textContent=T("سخّن القضيب أولًا وانتظر استقرار القراءات، ثم سجّل الصف.","Heat the rod first and wait for the readings to settle, then record the row.");return;}
    const t2=parseReading(q("#exInT2").value),dl=parseReading(q("#exInDL").value);
    if(isNaN(t2)){hint.textContent=T("اكتب قراءة الحرارة النهائية من الترمومتر أولًا.","Type the final temperature reading from the thermometer first.");return;}
    const dT=t2-b.T0;
    if(dT<1){hint.textContent=T("الحرارة النهائية يجب أن تكون أعلى من الابتدائية المعلنة T0. راجع قراءتك.","The final temperature must be higher than the stated initial temperature T0. Check your reading.");return;}
    if(isNaN(dl)||!(dl>0)){hint.textContent=T("اكتب قراءة الاستطالة من المقياس القرصي بالملليمتر.","Type the expansion reading from the dial gauge, in millimetres.");return;}
    session.rows.push({mat:b.mat,T2:t2,dT:dT,dL:dl});
    resetExpRun(session);clearInputs();paintAll();
    hint.textContent=T("سُجّل الصف في الجدول وبرد القضيب. غيّر ارتفاع الحرارة أو المعدن وكرّر القياس.","Row recorded in the table and the rod has cooled. Change the rise or the metal and measure again.");
  };
  paintAll();
}
function paintExpData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#exData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const head=`<th>${T("المعدن","Metal")}</th><th>${T("الحرارة النهائية T2 (°م)","Final temperature T2 (°C)")}</th><th>${T("ارتفاع الحرارة ΔT (K)","Rise ΔT (K)")}</th><th>${T("الاستطالة ΔL (مم)","Expansion ΔL (mm)")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td>${LANG==="en"?LAB_MATS[r.mat].en:LAB_MATS[r.mat].ar}</td><td dir="ltr">${(+r.T2).toFixed(0)}</td><td dir="ltr">${(+r.dT).toFixed(0)}</td><td dir="ltr">${(+r.dL).toFixed(2)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  const mats=Object.keys(LAB_MATS).filter(mk=>rows.some(r=>r.mat===mk));
  if(!b.gMat||mats.indexOf(b.gMat)<0){
    let best=mats[0],bn=0;
    mats.forEach(mk=>{const c=rows.filter(r=>r.mat===mk).length;if(c>bn){bn=c;best=mk;}});
    b.gMat=best;
  }
  html+=`<div class="lab-matrow" id="exGMats">${mats.map(mk=>`<button type="button" class="lab-chip${mk===b.gMat?" on":""}" data-gmat="${mk}">${LANG==="en"?LAB_MATS[mk].en:LAB_MATS[mk].ar} (${rows.filter(r=>r.mat===mk).length})</button>`).join("")}</div>`;
  const rs=rows.filter(r=>r.mat===b.gMat);
  const distinct=new Set(rs.map(r=>r.dT)).size;
  if(distinct<5){
    html+=`<p class="small" style="margin:0">${T("سجّل "+AR(5)+" صفوف على الأقل لمعدن واحد بارتفاعات حرارة مختلفة لفتح الرسم والاستخراج. معدنك المختار له الآن "+AR(distinct)+" من "+AR(5)+" ارتفاعات مختلفة.","Record at least 5 rows for one metal at different temperature rises to unlock the graph and extraction. Your selected metal currently has "+distinct+" of 5 different rises.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const fit=labFit(rs,"dT","dL");
    if(!fit||!(fit.slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const slope=fit.slope,inter=fit.inter;
      const L0MM=session.def.model.L0*1000;
      const alpha=slope/L0MM,alphaU=alpha*1e6,accU=LAB_MATS[b.gMat].alpha;
      /* The slope step made explicit, as in Experiments 2 to 4: the
         change of the fitted expansion across the learner's own
         temperature rise span, divided by that span, is the slope
         the extraction uses. */
      let tMin=Infinity,tMax=-Infinity;rs.forEach(r=>{tMin=Math.min(tMin,r.dT);tMax=Math.max(tMax,r.dT);});
      const tSpan=tMax-tMin,dExp=slope*tSpan;
      const tSpanTxt=(tSpan%1===0?tSpan.toFixed(0):tSpan.toFixed(1));
      const mnL=LANG==="en"?LAB_MATS[b.gMat].en:LAB_MATS[b.gMat].ar;
      const pctErr=Math.abs(alphaU-accU)/accU*100;
      const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
      let mx=0,my=0;rs.forEach(r=>{mx=Math.max(mx,r.dT);my=Math.max(my,r.dL);});
      const xMax=Math.max(20,Math.ceil(mx*1.15/5)*5),yMax=Math.max(0.5,Math.ceil(my*1.15*10)/10);
      const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
      let grid="";
      for(let i=0;i<=4;i++){
        const xv=xMax*i/4,yv=yMax*i/4;
        grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(1)}</text>`;
      }
      const pts=rs.map(r=>`<circle class="lab-pt" cx="${X(r.dT).toFixed(1)}" cy="${Y(r.dL).toFixed(1)}" r="4.5"/>`).join("");
      const eq="ΔL = "+slope.toFixed(4)+" · ΔT "+(inter<0?"−":"+")+" "+Math.abs(inter).toFixed(3);
      html+=`
   <p class="small" style="margin:0 0 6px">${T("رسمك من قراءاتك أنت: الاستطالة ΔL مقابل ارتفاع الحرارة ΔT لقضيب "+mnL+"، مع خط أفضل مطابقة لصفوفك. ميل هذا الخط هو α × L0، ومنه تستخرج α في اللوحة بالأسفل.","Your graph, from your own readings: the expansion ΔL against the temperature rise ΔT for your "+mnL+" rod, with a best fit line through your rows. The slope of this line is α × L0, and α is extracted from it in the panel below.")}</p>
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم الاستطالة مقابل ارتفاع الحرارة مع خط أفضل مطابقة","Scatter graph of expansion against temperature rise with the best fit line")}">
     <defs><clipPath id="exClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#exClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(inter).toFixed(1)}" x2="${X(xMax)}" y2="${Y(inter+slope*xMax).toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("ارتفاع الحرارة ΔT (K)","Temperature rise ΔT (K)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("الاستطالة ΔL (مم)","Expansion ΔL (mm)")}</text>
   </svg></div>
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("تغيّر الاستطالة على مدى ارتفاعاتك Δ(ΔL)","Change of the expansion across your rises, Δ(ΔL)")}</span><b dir="ltr">${dExp.toFixed(3)} mm</b></div>
     <div class="lab-xrow"><span>${T("مدى ارتفاع الحرارة لصفوفك Δ(ΔT)","Temperature rise span of your rows, Δ(ΔT)")}</span><b dir="ltr">${tSpanTxt} K</b></div>
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δ(ΔL) ÷ Δ(ΔT)","Slope of the best fit line = Δ(ΔL) ÷ Δ(ΔT)")}</span><b dir="ltr">${dExp.toFixed(3)} ÷ ${tSpanTxt} = ${slope.toFixed(4)} mm/K</b></div>
     <div class="lab-xrow"><span>${T("معامل التمدد α الذي استخرجته","Your extracted α")}</span><b dir="ltr">${alphaU.toFixed(1)} ×10⁻⁶/K</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">α = slope / L0, L0 = ${L0MM} mm</p>
     <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${accU} ×10⁻⁶/K</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="exFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#exFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const mn=LANG==="en"?LAB_MATS[b.gMat].en:LAB_MATS[b.gMat].ar;
        const explain=T(
          "رسمت الاستطالة ΔL مقابل ارتفاع الحرارة ΔT من قراءاتك أنت على المقياس القرصي والترمومتر، فجاء ميل خط أفضل مطابقة "+slope.toFixed(4)+" مم/K. ولأن الميل يساوي α × L0 وطول القضيب L0 يساوي "+L0MM+" مم، استخرجت α لمعدن "+mn+" مساويًا "+alphaU.toFixed(1)+" ×10⁻⁶/K، مقابل القيمة المقبولة "+accU+" ×10⁻⁶/K، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. دقة قراءة المقياس القرصي إلى جزء من مئة الملليمتر، وتوزيع ارتفاعات الحرارة على مدى واسع، هما ما يجعلان الميل المستخرج دقيقًا.",
          "You plotted the expansion ΔL against the temperature rise ΔT from your own dial gauge and thermometer readings, and the slope of the best fit line came out as "+slope.toFixed(4)+" mm/K. Because the slope equals α × L0 and the rod length L0 is "+L0MM+" mm, you extracted α for "+mn+" as "+alphaU.toFixed(1)+" ×10⁻⁶/K, against the accepted value of "+accU+" ×10⁻⁶/K, a percentage error of "+pctErr.toFixed(1)+"%. Reading the dial gauge to a hundredth of a millimetre, and spreading the temperature rises over a wide range, are what make the extracted slope accurate.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-gmat]").forEach(x=>{x.onclick=()=>{b.gMat=x.dataset.gmat;paintExpData(session);};});
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintExpData(session);};});
}

/* ============================================================
   Exp 4: SEARLE-STYLE THERMAL CONDUCTION BENCH. Each metal's
   session state holds THREE steady states, one per steam supply
   level, generated so both sides agree exactly at every level:
   the bar side heat rate Q = k A (T1 - T2) / L fixes the water
   mass flow rate through that level's whole degree water
   temperature rise, and the cylinder fills at exactly that rate,
   so a learner who reads every instrument perfectly recovers the
   hidden k at every level. Each recorded row computes Q from the
   water side and k from the bar gradient formula, using the
   learner's own typed readings throughout, and stores its steam
   level and its metal's L and A. A metal's state is generated
   once per session and cached on the bench, so switching metals
   away and back returns the same bar and the same three steady
   states. The extraction groups one metal's rows by their stored
   geometry and fits Q against (T1 - T2) through the origin.
   ============================================================ */
const SEA_LEVELS=[
  {key:"low",ar:"منخفض",en:"Low",ratio:0.62},
  {key:"med",ar:"متوسط",en:"Medium",ratio:0.80},
  {key:"high",ar:"عالٍ",en:"High",ratio:1}
];
function seaLevelName(key){
  const d=SEA_LEVELS.find(l=>l.key===key)||SEA_LEVELS[1];
  return LANG==="en"?d.en:d.ar;
}
function newSearleState(session){
  const b=session.bench,m=LAB_SEARLE_MATS[b.mat];
  if(!b.states)b.states={};
  let st=b.states[b.mat];
  if(!st){
    const lowK=(b.mat==="iron"||b.mat==="steel");
    const L=lowK?[0.15,0.18,0.20][ri(0,2)]:[0.18,0.20,0.22,0.25][ri(0,3)];
    const dMm=lowK?[28,30,32][ri(0,2)]:[24,26,28,30][ri(0,3)];
    const A=Math.PI*Math.pow(dMm/2000,2);
    const Tin=ri(17,23);
    const T1H=ri(88,96),dTH=lowK?ri(38,52):ri(26,38);
    const drop1=ri(8,12),drop2=ri(8,12);
    const mdotT=lowK?0.0011:0.0014;
    const T1s={high:T1H,med:T1H-drop1,low:T1H-drop1-drop2};
    const levels=SEA_LEVELS.map(ld=>{
      const dT=Math.round(dTH*ld.ratio);
      const Q=m.k*A*dT/L;
      let dTw=Math.round(Q/(4186*mdotT));
      dTw=Math.max(1,Math.min(8,dTw));
      return {key:ld.key,T1:T1s[ld.key],T2:T1s[ld.key]-dT,dT:dT,Q:Q,dTw:dTw,Tout:Tin+dTw,rate:Q/(4186*dTw)*1000};
    });
    st={L:L,dMm:dMm,A:A,Tin:Tin,levels:levels,level:1};
    b.states[b.mat]=st;
  }
  b.L=st.L;b.dMm=st.dMm;b.A=st.A;b.Tin=st.Tin;
  seaApplyLevel(session);
  b.vol=0;b.collecting=false;
}
function seaApplyLevel(session){
  const b=session.bench,st=b.states&&b.states[b.mat];
  if(!st)return;
  const lv=st.levels[st.level];
  b.level=st.level;b.levelKey=lv.key;
  b.T1=lv.T1;b.T2=lv.T2;b.dTw=lv.dTw;b.Tout=lv.Tout;b.rate=lv.rate;
}
function seaSetLevel(session,idx){
  const b=session.bench,st=b.states&&b.states[b.mat];
  if(!st||st.level===idx)return false;
  st.level=idx;seaApplyLevel(session);
  b.vol=0;b.collecting=false;
  return true;
}
/* The single source of bar geometry: each metal's generated state
   on the bench (b.states) holds its L, diameter and A, and every
   display and computation of geometry reads from here and nowhere
   else: the givens line, the recorded rows and the extraction
   alike. The numbers on the learner's screen and the numbers
   inside k = slope x L / A are therefore the same numbers by
   construction, in every session and after every switch. */
function seaGeom(session,mk){
  const b=session.bench,st=b.states&&b.states[mk];
  if(st)return {L:st.L,dMm:st.dMm,A:st.A};
  if(mk===b.mat)return {L:b.L,dMm:b.dMm,A:b.A};
  return {L:0,dMm:0,A:0};
}
/* One metal's extraction group: all of its rows, fitted with the
   geometry from the bench state (seaGeom), the same source the
   givens line displays for that metal. With the per-session state
   cache every row of a metal was recorded under that one geometry,
   so fitting all of the metal's rows is the same set the modal
   grouping used to select. */
function seaGroup(session,mk){
  const rs=session.rows.filter(r=>r.mat===mk);
  const gm=seaGeom(session,mk);
  let L=gm.L,A=gm.A;
  if(!(L>0)&&rs.length){L=rs[0].L;A=rs[0].A;}
  return {rows:rs,levels:new Set(rs.map(r=>r.level)).size,L:L,A:A};
}
/* The bench flow at a glance: five steps (open the steam valve,
   steady state, collect and read, record, graph and extract) with
   the current step highlighted from the live bench state. */
function seaStepsHTML(session){
  const b=session.bench;
  const unlocked=Object.keys(LAB_SEARLE_MATS).some(mk=>{const g=seaGroup(session,mk);return g.rows.length>=4&&g.levels>=3;});
  let cur;
  if(unlocked)cur=4;
  else if(!b.valveOpen)cur=0;
  else if(b.collecting)cur=2;
  else if(b.vol>0)cur=3;
  else cur=2;
  const labels=[
    T("افتح صمام البخار","Open the steam valve"),
    T("الحالة المستقرة","Steady state"),
    T("اجمع واقرأ","Collect and read"),
    T("سجّل الصف","Record the row"),
    T("الرسم والاستخراج","Graph and extract")];
  return labels.map((lb,i)=>{
    if(i<cur||(unlocked&&i<4))return `<span style="display:inline-flex;align-items:center;gap:5px;border:1.5px solid var(--teal);color:var(--teal-d);border-radius:999px;padding:3px 10px;font-size:.78rem;font-weight:700">✓ ${lb}</span>`;
    if(i===cur)return `<span style="display:inline-flex;align-items:center;gap:5px;background:var(--teal);color:var(--bg);border:1.5px solid var(--teal);border-radius:999px;padding:3px 10px;font-size:.78rem;font-weight:700">${AR(i+1)} · ${lb}</span>`;
    return `<span style="display:inline-flex;align-items:center;gap:5px;background:var(--surface2);color:var(--muted);border:1.5px solid var(--line);border-radius:999px;padding:3px 10px;font-size:.78rem;font-weight:700">${AR(i+1)} · ${lb}</span>`;
  }).join("");
}
/* Exp 4 bench scene: the whole Searle apparatus composed in one
   drawing at the approved instrument standard: a flanged steam chest
   with a valve wheel, a small pressure gauge and drifting steam; the
   metal bar in its own material shading with a temperature tint that
   fades from the hot end to the cold end; the two bar thermometers
   standing in brass wells, each with a printed scale (ticks every
   10 degrees, numerals every 20) and a red column at the session
   temperature; the stated length L dimensioned between the wells;
   and a glass water cooling jacket with its coil, inlet and outlet
   pipes with their own small thermometers, and an outlet spout that
   pours into a collecting jug on the bench while the tap is open
   (the jug level and the stream are driven by the bench loop, ids
   seaJugWater and seaStream). Composition only: the readings are
   taken on the kit instruments below, which keep their rendering.
   TOUCHES SWEEP: the valve wheel on top of the steam chest is a
   real control (id seaValveTap). The bench starts with the valve
   CLOSED (bench state valveOpen): no steam wisps, no heat tint on
   the bar, the pressure gauge needle at rest, and every thermometer
   in the scene and on the kit panel reads the ambient temperature
   (the inlet water temperature). Tapping the wheel turns it a
   quarter turn and the scene takes its audited hot state; tapping
   again returns it to the cold state. The generated steady state,
   the flow model and the 40 mL record gate are unchanged.
   DEEPENING ROUND: the pressure gauge needle now also follows the
   selected steam level (low, medium, high) while the valve is
   open, and the scene caption names the current level; both are
   qualitative scene state, the readings stay on the kit
   instruments below. */
const SEA_BAR_COLS={
  copper:["#8a4b1f","#d99a5b","#b87333","#7c3f16"],
  aluminium:["#8d979d","#e6ebee","#b9c2c7","#79838a"],
  iron:["#2f3237","#767b83","#4c5057","#26282d"],
  steel:["#626c77","#ccd4dc","#98a3ae","#59636e"]
};
function searleSceneSVG(b){
  const cols=SEA_BAR_COLS[b.mat]||SEA_BAR_COLS.copper;
  const hot=!!b.valveOpen,amb=b.Tin;
  const eT1=hot?b.T1:amb,eT2=hot?b.T2:amb,eTout=hot?b.Tout:amb;
  const thBar=(x,Tv,lab)=>{
    const yOf=t=>156-t*1.045;
    let ticks="";
    for(let t=0;t<=110;t+=10){
      const y=yOf(t),len=t%20===0?7:4.5;
      ticks+=`<line class="ins-tick" x1="${x+5}" y1="${y.toFixed(1)}" x2="${(x+5+len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
      if(t%20===0)ticks+=`<text class="sea-scale" x="${x+13.5}" y="${(y+2.5).toFixed(1)}">${t}</text>`;
    }
    return `<rect class="ins-plate" x="${x-14}" y="34" width="36" height="128" rx="4"/>
   <rect class="pp-shade" x="${x-14}" y="34" width="36" height="6" rx="3"/>
   <rect class="ins-glass" x="${x-3}" y="40" width="6" height="118" rx="3"/>
   <rect class="pp-glass" x="${x-2.2}" y="46" width="1.6" height="100" rx="0.8"/>
   <rect class="ins-liquid" x="${x-1.4}" y="${yOf(Tv).toFixed(1)}" width="2.8" height="${(160-yOf(Tv)).toFixed(1)}"/>
   <circle class="ins-glass" cx="${x}" cy="163" r="7"/><circle class="ins-liquid" cx="${x}" cy="163" r="4"/>
   ${ticks}
   <text class="sea-txt" x="${x}" y="24" text-anchor="middle">${lab}</text>
   <rect class="sea-brass" x="${x-10}" y="167" width="20" height="11" rx="3"/>`;
  };
  const thWater=(x,yTop,Tv,lab)=>{
    const yOf=t=>yTop+50-t*1.1;
    let ticks="";
    for(let t=0;t<=40;t+=10){
      const y=yOf(t);
      ticks+=`<line class="ins-tick" x1="${x+4}" y1="${y.toFixed(1)}" x2="${x+9}" y2="${y.toFixed(1)}"/>`;
      ticks+=`<text class="sea-scale" x="${x+10.5}" y="${(y+2.5).toFixed(1)}" style="font-size:6.5px">${t}</text>`;
    }
    return `<rect class="ins-plate" x="${x-11}" y="${yTop}" width="30" height="58" rx="4"/>
   <rect class="pp-shade" x="${x-11}" y="${yTop}" width="30" height="5" rx="2.5"/>
   <rect class="ins-glass" x="${x-2.5}" y="${yTop+5}" width="5" height="48" rx="2.5"/>
   <rect class="ins-liquid" x="${x-1.1}" y="${yOf(Tv).toFixed(1)}" width="2.2" height="${(yTop+54-yOf(Tv)).toFixed(1)}"/>
   <circle class="ins-glass" cx="${x}" cy="${yTop+56}" r="5.5"/><circle class="ins-liquid" cx="${x}" cy="${yTop+56}" r="3.2"/>
   ${ticks}
   <text class="sea-txt" x="${x}" y="${yTop-6}" text-anchor="middle" style="font-size:10px">${lab}</text>`;
  };
  let gauge="";
  for(let a=-120;a<=120;a+=30){
    const r1=12.5,r2=a%60===0?8.5:10.5,rd=a*Math.PI/180;
    gauge+=`<line class="ins-tick" x1="${(50+r1*Math.sin(rd)).toFixed(1)}" y1="${(170-r1*Math.cos(rd)).toFixed(1)}" x2="${(50+r2*Math.sin(rd)).toFixed(1)}" y2="${(170-r2*Math.cos(rd)).toFixed(1)}"/>`;
  }
  const na=(hot?[-80,-52,-26][b.level==null?1:b.level]:-115)*Math.PI/180;
  gauge+=`<line class="ins-needle" style="stroke-width:2" x1="50" y1="170" x2="${(50+10*Math.sin(na)).toFixed(1)}" y2="${(170-10*Math.cos(na)).toFixed(1)}"/><circle class="ins-hub" cx="50" cy="170" r="2.6"/>`;
  const jugH=Math.max(0,Math.min(25,25*b.vol/100));
  return `<svg viewBox="0 0 360 306" role="img" aria-label="${T("جهاز سيرل: صندوق بخار وقضيب معدني وسترة تبريد بالماء","Searle's apparatus: a steam chest, a metal bar and a water cooling jacket")}">
   <defs>
    <linearGradient id="seaBarG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${cols[0]}"/><stop offset=".35" stop-color="${cols[1]}"/><stop offset=".7" stop-color="${cols[2]}"/><stop offset="1" stop-color="${cols[3]}"/>
    </linearGradient>
    <linearGradient id="seaChestG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#77828a"/><stop offset=".3" stop-color="#c3ccd2"/><stop offset=".58" stop-color="#98a3ab"/><stop offset="1" stop-color="#68737b"/>
    </linearGradient>
    <linearGradient id="seaTempG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#d3382c" stop-opacity=".30"/><stop offset=".55" stop-color="#d3382c" stop-opacity="0"/><stop offset="1" stop-color="#1d6fd1" stop-opacity=".26"/>
    </linearGradient>
    <linearGradient id="seaGlassG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#cfe4ea" stop-opacity=".55"/><stop offset=".5" stop-color="#eef7fa" stop-opacity=".28"/><stop offset="1" stop-color="#b9d2dc" stop-opacity=".55"/>
    </linearGradient>
    <linearGradient id="seaWaterG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5b9bd5" stop-opacity=".5"/><stop offset="1" stop-color="#1d6fd1" stop-opacity=".62"/>
    </linearGradient>
   </defs>
   <ellipse cx="180" cy="270" rx="152" ry="6" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="262" width="344" height="9"/>
   <rect class="pp-benchfront" x="8" y="271" width="344" height="11"/>
   ${hot?`<path class="sea-steam" d="M38 44 q5 -9 0 -17 q-5 -8 0 -15" fill="none" stroke="var(--muted)" stroke-width="2.5" stroke-linecap="round"/>
   <path class="sea-steam" d="M62 46 q5 -9 0 -17 q-5 -8 0 -13" fill="none" stroke="var(--muted)" stroke-width="2.5" stroke-linecap="round" style="animation-delay:1.1s"/>`:""}
   <g id="seaValveTap" role="button" aria-label="${T("صمام البخار على صندوق البخار: المس العجلة لفتحه أو إغلاقه","Steam valve on the steam chest: tap the wheel to open or close it")}" style="cursor:pointer">
    <circle cx="50" cy="56" r="19" fill="#ffffff" opacity="0"/>
    <g transform="rotate(${hot?90:0} 50 56)">
     <circle cx="50" cy="56" r="12" fill="var(--surface)" stroke="${hot?"var(--teal)":"var(--red)"}" stroke-width="2.6"/>
     <line x1="50" y1="56" x2="50" y2="45.2" stroke="${hot?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <line x1="50" y1="56" x2="59.4" y2="61.4" stroke="${hot?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <line x1="50" y1="56" x2="40.6" y2="61.4" stroke="${hot?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <circle cx="50" cy="46.6" r="2" fill="${hot?"var(--teal)":"var(--red)"}"/>
    </g>
    <circle class="ins-hub" cx="50" cy="56" r="3"/>
   </g>
   <rect class="ins-metal" x="44" y="68" width="12" height="42"/>
   <path d="M18 118 Q50 94 82 118 L82 124 L18 124 Z" fill="url(#seaChestG)" stroke="var(--ink)" stroke-width="1.5"/>
   <rect x="18" y="118" width="64" height="134" fill="url(#seaChestG)" stroke="var(--ink)" stroke-width="1.5"/>
   <rect class="pp-shade" x="24" y="124" width="9" height="122" rx="4"/>
   <rect class="ins-metal" x="13" y="112" width="74" height="10" rx="4"/>
   <rect class="ins-metal" x="13" y="250" width="74" height="11" rx="4"/>
   ${ppScrew(21,117)}${ppScrew(79,117)}${ppScrew(21,255.5)}${ppScrew(79,255.5)}
   <circle class="ins-face" cx="50" cy="170" r="16"/>
   ${gauge}
   <rect class="ins-plate" x="30" y="200" width="40" height="15" rx="3"/>
   <text class="sea-txt-sm" x="50" y="211" text-anchor="middle" style="fill:var(--ink)">${T("بخار","Steam")}</text>
   <rect class="ins-metal" x="265" y="210" width="11" height="52"/>
   <rect class="ins-metal" x="288" y="104" width="11" height="44"/>
   <rect class="ins-metal" x="288" y="99" width="54" height="11"/>
   <rect class="ins-metal" x="336" y="99" width="11" height="97"/>
   <rect x="74" y="168" width="260" height="20" fill="url(#seaBarG)" stroke="var(--ink)" stroke-width="1.2"/>
   ${hot?`<rect x="74" y="168" width="260" height="20" fill="url(#seaTempG)"/>`:""}
   <rect class="pp-shade" x="74" y="168" width="260" height="5"/>
   <rect x="262" y="146" width="66" height="64" rx="12" fill="url(#seaWaterG)"/>
   <path d="M272 178 c4 -12 10 -12 14 0 c4 12 10 12 14 0 c4 -12 10 -12 14 0" fill="none" stroke="#1d6fd1" stroke-width="3" opacity=".55"/>
   <rect x="262" y="146" width="66" height="64" rx="12" fill="url(#seaGlassG)" stroke="var(--muted)" stroke-width="2"/>
   <path d="M270 154 L276 202" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".20"/>
   <rect class="ins-metal" x="326" y="141" width="9" height="74" rx="3"/>
   ${thBar(138,eT1,"T1")}
   ${thBar(226,eT2,"T2")}
   <line x1="138" y1="216" x2="226" y2="216" stroke="var(--muted)" stroke-width="1"/>
   <line x1="138" y1="210" x2="138" y2="222" stroke="var(--muted)" stroke-width="1"/>
   <line x1="226" y1="210" x2="226" y2="222" stroke="var(--muted)" stroke-width="1"/>
   <text class="sea-txt-sm" x="182" y="207" text-anchor="middle" style="fill:var(--ink)">L = ${b.L.toFixed(2)} m</text>
   ${thWater(292,50,eTout,T("خروج","Out"))}
   <path d="M246 256 L264 246" stroke="var(--muted)" stroke-width="2.5"/>
   ${thWater(246,198,b.Tin,T("دخول","In"))}
   <text class="sea-txt-sm" x="307" y="226" text-anchor="middle">${T("ماء التبريد","Cooling water")}</text>
   <g id="seaStream" style="display:${b.collecting&&hot?"":"none"}">
     <line x1="341.5" y1="196" x2="341.5" y2="230" stroke="#1d6fd1" stroke-width="3" opacity=".7" stroke-linecap="round"/>
     <circle cx="341.5" cy="238" r="2.2" fill="#1d6fd1" opacity=".6"/>
   </g>
   <rect class="ins-glass" x="325" y="228" width="33" height="34" rx="3"/>
   <rect id="seaJugWater" x="328" y="${(259-jugH).toFixed(1)}" width="27" height="${jugH.toFixed(1)}" fill="#1d6fd1" opacity=".45"/>
   <rect class="pp-glass" x="328" y="232" width="5" height="24" rx="2.5"/>
   <text class="sea-txt-sm" x="180" y="298" text-anchor="middle">${LANG==="en"?LAB_SEARLE_MATS[b.mat].en+" bar":("قضيب "+LAB_SEARLE_MATS[b.mat].ar)} · ${T("جهاز سيرل","Searle's apparatus")} · ${T("بخار ","Steam ")}${seaLevelName(b.levelKey||"med")}</text>
 </svg>`;
}
function buildSearleBench(session){
  session.view="bench";
  const def=session.def,b=session.bench,cw=def.model.cw;
  if(b.valveOpen===undefined)b.valveOpen=false;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatch();
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div id="seaSteps" style="display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px"></div>
   <p class="small" style="margin:0 0 6px">${T("معدن القضيب:","Bar metal:")}</p>
   <div class="lab-matrow" id="seaMats"></div>
   <p class="small" style="margin:0 0 6px">${T("مستوى البخار:","Steam level:")}</p>
   <div class="lab-matrow" id="seaLevels"></div>
   <p class="small" id="seaGivens" style="margin:0 0 4px"></p>
   <p class="small" style="margin:0 0 6px">${T("الحرارة النوعية للماء ","Specific heat of water ")}<b dir="ltr">cw = ${cw} J/(kg·K)</b>${T(" · مع فتح صمام البخار تكون المنصة في الحالة المستقرة: كل القراءات ثابتة."," · with the steam valve open the bench is in the steady state: every reading is constant.")}</p>
   <div id="seaScene"></div>
   <p class="small" style="margin:0 0 4px"><b>${T("ترمومترا القضيب:","Bar thermometers:")}</b> ${T("الأول عند النقطة القريبة من صندوق البخار، والثاني عند النقطة البعيدة عنه.","the first at the point near the steam chest, the second at the point further from it.")}</p>
   <div class="lab-duo">
     <div id="seaTh1"></div>
     <div id="seaTh2"></div>
   </div>
   <p class="small" style="margin:10px 0 4px"><b>${T("ترمومترا ماء التبريد:","Cooling water thermometers:")}</b> ${T("الأول عند دخول الماء، والثاني عند خروجه.","the first at the water inlet, the second at the outlet.")}</p>
   <div class="lab-duo">
     <div id="seaThIn"></div>
     <div id="seaThOut"></div>
   </div>
   <p class="small" id="seaState" style="margin-top:10px"></p>
   <div class="lab-duo">
     <div id="seaCyl"></div>
     <div>
       <button class="btn primary block" id="seaTap" style="min-height:52px"></button>
       <div id="seaSw" style="margin-top:10px"></div>
     </div>
   </div>
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" for="seaInT1">${T("قراءة الترمومتر: T1","Thermometer reading: T1")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="seaInT1" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">°C</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="seaInT2">${T("قراءة الترمومتر: T2","Thermometer reading: T2")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="seaInT2" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">°C</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="seaInRise">${T("ارتفاع حرارة الماء ΔTw","Water temperature rise ΔTw")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="seaInRise" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">K</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="seaInV">${T("قراءة الأسطوانة: الحجم V","Cylinder reading: volume V")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="seaInV" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mL</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="seaInT">${T("قراءة الساعة: زمن الجمع t","Stopwatch reading: collection time t")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="seaInT" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">s</span></div></div>
   </div>
   <button class="btn amber block" id="seaRecord" style="margin-top:12px;min-height:52px">${T("تسجيل الصف","Record row")}</button>
   <p class="small lab-hint" id="seaHint"></p>
   <div id="seaData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#seaHint");
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  if(session.sw)q("#seaSw").appendChild(session.sw.el);
  const clearInputs=()=>{["#seaInT1","#seaInT2","#seaInRise","#seaInV","#seaInT"].forEach(s=>{const el=q(s);if(el)el.value="";});};
  const paintChips=()=>{
    const w=q("#seaMats");if(!w)return;
    w.innerHTML=Object.keys(LAB_SEARLE_MATS).map(k=>`<button type="button" class="lab-chip${k===b.mat?" on":""}" data-mat="${k}">${LANG==="en"?LAB_SEARLE_MATS[k].en:LAB_SEARLE_MATS[k].ar}</button>`).join("");
    w.querySelectorAll("button[data-mat]").forEach(x=>{x.onclick=()=>{
      if(x.dataset.mat===b.mat)return;
      b.mat=x.dataset.mat;newSearleState(session);b.xMat=b.mat;if(session.sw)session.sw.reset();clearInputs();paintAll();
      hint.textContent=T("قضيب المعدن المختار بحالاته المستقرة الثلاث عند مستويات البخار: أعد قراءة كل الأدوات.","The chosen metal's bar, with its three steady states at the steam levels: read every instrument again.");
    };});
  };
  const paintLevels=()=>{
    const w=q("#seaLevels");if(!w)return;
    w.innerHTML=SEA_LEVELS.map((ld,i)=>`<button type="button" class="lab-chip${i===b.level?" on":""}" data-lvl="${i}">${LANG==="en"?ld.en:ld.ar}</button>`).join("");
    w.querySelectorAll("button[data-lvl]").forEach(x=>{x.onclick=()=>{
      if(!seaSetLevel(session,+x.dataset.lvl))return;
      if(session.sw)session.sw.reset();clearInputs();paintAll();
      hint.textContent=T("مستوى بخار جديد: وصلت المنصة إلى حالته المستقرة الخاصة به، فأعد قراءة الترمومترات واجمع حجمًا جديدًا لهذا المستوى.","A new steam level: the bench has reached this level's own steady state, so read the thermometers again and collect a fresh volume for this level.");
    };});
  };
  /* The stated geometry line is repainted with the bench: it names
     the CURRENT metal's L, diameter and cross-section, read from
     the bench state through seaGeom, the single geometry source
     the extraction also uses, and the current steam level's steady
     state values follow on the instruments. The cross-section is
     stated in cm² and again in the exact m² form the extraction
     line prints inside k = slope x L / A, so the learner can
     reproduce that arithmetic digit for digit from this line.
     (Deepening round fix: this line used to be rendered once with
     the first metal's geometry and went stale after a metal
     switch, while the bar and the extraction had already moved
     to the new metal.) */
  const paintGivens=()=>{
    const g=q("#seaGivens");if(!g)return;
    const gm=seaGeom(session,b.mat);
    g.innerHTML=`${T("طول القضيب بين نقطتي القياس ","Bar length between the measuring points ")}<b dir="ltr">L = ${gm.L.toFixed(2)} m</b>${T(" · قطر القضيب "," · bar diameter ")}<b dir="ltr">d = ${gm.dMm} mm</b>${T(" · مساحة المقطع "," · cross-section ")}<b dir="ltr">A = ${(gm.A*1e4).toFixed(2)} cm² = ${gm.A.toExponential(2)} m²</b>`;
  };
  const paintSteps=()=>{
    const s=q("#seaSteps");if(s)s.innerHTML=seaStepsHTML(session);
  };
  const paintScene=()=>{
    const t1=q("#seaTh1"),t2=q("#seaTh2"),ti=q("#seaThIn"),to=q("#seaThOut"),cy=q("#seaCyl");
    if(!t1||!t2||!ti||!to||!cy)return;
    const sc=q("#seaScene");if(sc)sc.innerHTML=searleSceneSVG(b);
    /* Steam valve wheel toggle: the state lives on the bench object
       and survives repaints. Closing the valve also stops any
       collection in progress; the volume already collected and every
       recorded row are untouched. */
    const vv=sc?sc.querySelector("#seaValveTap"):null;
    if(vv)vv.onclick=()=>{b.valveOpen=!b.valveOpen;if(!b.valveOpen)b.collecting=false;paintScene();paintState();hint.textContent=b.valveOpen?T("فُتح صمام البخار: وصل البخار إلى القضيب واستقرت الترمومترات عند قيم الحالة المستقرة، ويمكنك القياس والتسجيل كالمعتاد.","The steam valve is open: steam has reached the bar, the thermometers have settled at their steady state values, and you can measure and record as usual."):T("أُغلق صمام البخار: عادت المنصة إلى حالتها الباردة وكل الترمومترات تقرأ حرارة الوسط، والتسجيل متوقف حتى تفتح الصمام.","The steam valve is closed: the bench is back to its cold state, every thermometer reads the ambient temperature, and recording is paused until you open the valve.");};
    t1.innerHTML=LAB_INSTRUMENTS.thermometer(b.valveOpen?b.T1:b.Tin);
    t2.innerHTML=LAB_INSTRUMENTS.thermometer(b.valveOpen?b.T2:b.Tin);
    ti.innerHTML=LAB_INSTRUMENTS.thermometer(b.Tin);
    to.innerHTML=LAB_INSTRUMENTS.thermometer(b.valveOpen?b.Tout:b.Tin);
    cy.innerHTML=LAB_INSTRUMENTS.cylinder(Math.round(b.vol*50)/50);
  };
  const paintState=()=>{
    const st=q("#seaState"),tb=q("#seaTap");if(!st||!tb)return;
    paintSteps();
    if(!b.valveOpen){st.textContent=T("صمام البخار مغلق: القضيب بارد وكل الترمومترات تقرأ حرارة الوسط المحيط. افتح الصمام بلمس عجلته أعلى صندوق البخار قبل أي قياس.","The steam valve is closed: the bar is cold and every thermometer reads the ambient temperature. Open the valve by tapping its wheel on top of the steam chest before you measure.");tb.textContent=b.vol>0?T("فتح الصنبور من جديد","Open the tap again"):T("فتح الصنبور","Open the tap");return;}
    if(b.collecting){st.textContent=T("الصنبور مفتوح والماء يُجمع في الأسطوانة: أغلق الصنبور بعد زمن تقيسه بساعة الإيقاف.","The tap is open and water is collecting in the cylinder: close the tap after a time you measure with the stopwatch.");tb.textContent=T("إغلاق الصنبور","Close the tap");}
    else if(b.vol>0){st.textContent=T("أغلقت الصنبور: اقرأ الحجم المجموع عند أسفل المنحنى الهلالي واكتب قراءاتك الخمس ثم سجّل الصف.","The tap is closed: read the collected volume at the bottom of the meniscus, type your five readings, then record the row.");tb.textContent=T("فتح الصنبور من جديد","Open the tap again");}
    else{st.textContent=T("افتح الصنبور لبدء جمع الماء، وشغّل ساعة الإيقاف بيدك في اللحظة نفسها تقريبًا.","Open the tap to start collecting water, and start the stopwatch with your own hand at about the same instant.");tb.textContent=T("فتح الصنبور","Open the tap");}
  };
  const paintAll=()=>{paintChips();paintLevels();paintGivens();paintScene();paintState();paintSteps();paintSearleData(session);};
  q("#seaTap").onclick=()=>{
    if(b.collecting){b.collecting=false;paintState();return;}
    if(!b.valveOpen){hint.textContent=T("صمام البخار مغلق: افتحه أولًا بلمس عجلته أعلى صندوق البخار، فمن دون بخار لا تصل حرارة إلى ماء التبريد ولا يُجمع ماء للقياس.","The steam valve is closed: open it first by tapping its wheel on top of the steam chest, because without steam no heat reaches the cooling water and no water is collected to measure.");return;}
    if(b.vol>=100){hint.textContent=T("الأسطوانة ممتلئة: سجّل الصف الحالي أولًا أو أعد القياس بعد تسجيله.","The cylinder is full: record the current row first.");return;}
    b.collecting=true;paintState();
  };
  q("#seaRecord").onclick=()=>{
    if(!b.valveOpen){hint.textContent=T("صمام البخار مغلق: افتح الصمام بلمس عجلته أعلى صندوق البخار أولًا، فالقضيب بارد من دون بخار ولا يمكن تسجيل أي صف.","The steam valve is closed: open the valve by tapping its wheel on top of the steam chest first, because without steam the bar is cold and no row can be recorded.");return;}
    if(b.collecting){hint.textContent=T("أغلق الصنبور أولًا وانتظر قراءة الحجم النهائية، ثم سجّل الصف.","Close the tap first and take the final volume reading, then record the row.");return;}
    const t1=parseReading(q("#seaInT1").value),t2=parseReading(q("#seaInT2").value),rise=parseReading(q("#seaInRise").value),V=parseReading(q("#seaInV").value),tt=parseReading(q("#seaInT").value);
    if(isNaN(t1)||isNaN(t2)){hint.textContent=T("اكتب قراءتي ترمومتري القضيب T1 وT2 أولًا.","Type the two bar thermometer readings, T1 and T2, first.");return;}
    if(!(t1>t2)){hint.textContent=T("حرارة النقطة الساخنة T1 يجب أن تكون أعلى من T2. راجع قراءتيك.","The hot point temperature T1 must be higher than T2. Check your two readings.");return;}
    if(isNaN(rise)||!(rise>0)){hint.textContent=T("اكتب ارتفاع حرارة الماء الذي حسبته من قراءتي الدخول والخروج.","Type the water temperature rise you worked out from the inlet and outlet readings.");return;}
    if(isNaN(V)||!(V>0)){hint.textContent=T("اكتب الحجم المجموع من الأسطوانة المدرجة بالملليلتر.","Type the collected volume from the graduated cylinder, in millilitres.");return;}
    if(V<40){hint.textContent=T("اجمع "+AR(40)+" مل على الأقل في كل قياس: أصغر تدريج في الأسطوانة "+AR(2)+" مل، فالحجم الأصغر من ذلك يجعل خطأ قراءة الحجم النسبي كبيرًا ويفسد قيمة k ولو كانت كل قراءاتك مثالية. افتح الصنبور واملأ الأسطوانة أكثر قبل التسجيل.","Collect at least 40 mL in every measurement: the cylinder's least count is 2 mL, so a smaller volume makes the relative volume reading error large and spoils k even if all your readings are perfect. Open the tap and fill the cylinder further before recording.");return;}
    if(isNaN(tt)||!(tt>0)){hint.textContent=T("اكتب زمن الجمع الذي قرأته على ساعة الإيقاف بالثانية.","Type the collection time you read on the stopwatch, in seconds.");return;}
    const mdot=(V/1000)/tt;
    const Q=mdot*cw*rise;
    const gm=seaGeom(session,b.mat);
    const kk=Q*gm.L/(gm.A*(t1-t2));
    session.rows.push({mat:b.mat,level:b.levelKey,L:gm.L,A:gm.A,T1:t1,T2:t2,dTw:rise,V:V,t:tt,Q:Q,k:kk});
    b.vol=0;b.collecting=false;
    /* The cylinder restarts empty for the next collection, so the
       stopwatch restarts with it: the two instruments of one
       collection stay paired, and a learner who forgets to reset
       the watch by hand cannot carry a previous interval into the
       next row's time. */
    if(session.sw)session.sw.reset();
    clearInputs();paintAll();
    hint.textContent=T("سُجّل الصف في الجدول معلّمًا بمستوى بخاره. بدّل مستوى البخار وكرر القياس حتى تغطي المستويات الثلاثة بأربعة صفوف على الأقل لمعدن واحد، فيفتح الرسم والاستخراج.","Row recorded in the table, marked with its steam level. Change the steam level and repeat the measurement until one metal has at least four rows covering all three levels, and the graph and extraction will unlock.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: it fills
     the cylinder at the model's exact volumetric rate while the tap
     is open, and keeps the stopwatch display fresh. */
  let last=performance.now();
  const loop=now=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    const dt=Math.min(0.05,(now-last)/1000);last=now;
    if(session.sw)session.sw.update();
    const jw=q("#seaJugWater"),stm=q("#seaStream");
    if(jw){const jh=Math.max(0,Math.min(25,25*b.vol/100));jw.setAttribute("y",(259-jh).toFixed(1));jw.setAttribute("height",jh.toFixed(1));}
    if(stm)stm.style.display=(b.collecting&&b.valveOpen)?"":"none";
    if(b.collecting&&b.valveOpen){
      b.vol=Math.min(100,b.vol+b.rate*dt);
      if(b.vol>=100){b.collecting=false;paintState();hint.textContent=T("امتلأت الأسطوانة: أوقف ساعة الإيقاف واقرأ الحجم.","The cylinder is full: stop the stopwatch and read the volume.");}
      const cy=q("#seaCyl");
      if(cy)cy.innerHTML=LAB_INSTRUMENTS.cylinder(Math.round(b.vol*50)/50);
    }
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintSearleData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#seaData");if(!wrap)return;
  const ss=stage.querySelector("#seaSteps");if(ss)ss.innerHTML=seaStepsHTML(session);
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const head=`<th>${T("المعدن","Metal")}</th><th>${T("البخار","Steam")}</th><th dir="ltr">T1 (°C)</th><th dir="ltr">T2 (°C)</th><th dir="ltr">ΔTw (K)</th><th dir="ltr">V (mL)</th><th dir="ltr">t (s)</th><th dir="ltr">Q (W)</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td>${LANG==="en"?LAB_SEARLE_MATS[r.mat].en:LAB_SEARLE_MATS[r.mat].ar}</td><td>${seaLevelName(r.level)}</td><td dir="ltr">${(+r.T1).toFixed(0)}</td><td dir="ltr">${(+r.T2).toFixed(0)}</td><td dir="ltr">${(+r.dTw).toFixed(0)}</td><td dir="ltr">${(+r.V).toFixed(0)}</td><td dir="ltr">${(+r.t).toFixed(2)}</td><td dir="ltr">${(+r.Q).toFixed(1)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <style>#seaData table.tt th,#seaData table.tt td{padding:5px 3px;font-size:.78rem}#seaData table.tt .btn{padding:3px 6px;min-height:30px;font-size:.78rem}</style>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <p class="small" style="margin:4px 0 0">${T("كل صف: Q من جهة الماء (معدل التدفق × cw × الارتفاع) عند مستوى بخاره، وفرق حرارة قضيبه (T1 ناقص T2) هو إحداثي نقطته على الرسم في الأسفل.","Each row: Q from the water side (mass flow rate × cw × rise) at its steam level, and its bar temperature difference (T1 minus T2) is the coordinate of its point on the graph below.")}</p>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  const mats=Object.keys(LAB_SEARLE_MATS).filter(mk=>rows.some(r=>r.mat===mk));
  /* The extraction panel presents the bench's current metal: the
     metal chip handler moves b.xMat with every bench metal switch,
     so the L and A inside the extraction line are always the ones
     the givens line states for the bar on the bench. Only a first
     render with no selection yet falls back to a metal that has
     rows, preferring the bench metal on a tie. A selected metal
     with no rows yet keeps the panel in its locked state below
     instead of silently showing another metal's extraction with
     that metal's different L and A. */
  if(!b.xMat||!LAB_SEARLE_MATS[b.xMat]){
    let best=mats.indexOf(b.mat)>=0?b.mat:mats[0];
    let bn=rows.filter(r=>r.mat===best).length;
    mats.forEach(mk=>{const c=rows.filter(r=>r.mat===mk).length;if(c>bn){bn=c;best=mk;}});
    b.xMat=best;
  }
  const chipMats=mats.slice();
  if(b.xMat&&chipMats.indexOf(b.xMat)<0)chipMats.push(b.xMat);
  html+=`<div class="lab-matrow" id="seaXMats">${chipMats.map(mk=>`<button type="button" class="lab-chip${mk===b.xMat?" on":""}" data-xmat="${mk}">${LANG==="en"?LAB_SEARLE_MATS[mk].en:LAB_SEARLE_MATS[mk].ar} (${rows.filter(r=>r.mat===mk).length})</button>`).join("")}</div>`;
  const grp=seaGroup(session,b.xMat),rs=grp.rows;
  if(rs.length<4||grp.levels<3){
    html+=`<p class="small" style="margin:0">${T("سجّل "+AR(4)+" صفوف على الأقل لمعدن واحد تغطي مستويات البخار الثلاثة كلها لفتح الرسم والاستخراج. معدنك المختار له الآن "+AR(rs.length)+" من "+AR(4)+" صفوف، وتغطي "+AR(grp.levels)+" من "+AR(3)+" مستويات.","Record at least 4 rows for one metal covering all three steam levels to unlock the graph and extraction. Your selected metal currently has "+rs.length+" of 4 rows, covering "+grp.levels+" of 3 levels.")}</p>`;
    wrap.innerHTML=html;
  }else{
    /* Through-origin least squares fit of the learner's own rows:
       slope = sum((T1 - T2) x Q) / sum((T1 - T2)^2), the line the
       physics fixes, because no temperature difference means no
       heat flow. k then follows from the slope of the learner's
       own fit: k = slope x L / A for the group's bench state
       geometry (seaGeom, the givens line's own source).
       A free intercept fit is not used, exactly as in Experiment
       3: one least count of volume rounding levered through a free
       intercept tilts the slope, while this fit's worst perfect
       learner error over the full generatable space is 2.55%
       (see LAB_DEFS[4]). */
    let sxx=0,sxy=0;rs.forEach(r=>{const x=r.T1-r.T2;sxx+=x*x;sxy+=x*r.Q;});
    const slope=sxx?sxy/sxx:0;
    if(!(slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const kVal=slope*grp.L/grp.A,acc=LAB_SEARLE_MATS[b.xMat].k;
      const pctErr=Math.abs(kVal-acc)/acc*100;
      const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      const mn=LANG==="en"?LAB_SEARLE_MATS[b.xMat].en:LAB_SEARLE_MATS[b.xMat].ar;
      const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
      let mx=0,my=0;rs.forEach(r=>{mx=Math.max(mx,r.T1-r.T2);my=Math.max(my,r.Q);});
      const xMax=Math.max(20,Math.ceil(mx*1.15/10)*10),yMax=Math.max(20,Math.ceil(my*1.15/10)*10);
      const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
      let grid="";
      for(let i=0;i<=4;i++){
        const xv=xMax*i/4,yv=yMax*i/4;
        grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(0)}</text>`;
      }
      const pts=rs.map(r=>`<circle class="lab-pt" cx="${X(r.T1-r.T2).toFixed(1)}" cy="${Y(r.Q).toFixed(1)}" r="4.5"/>`).join("");
      const eq="Q = "+slope.toFixed(3)+" · (T1 − T2)";
      /* The slope step made explicit, as in Experiments 2 and 3:
         the change of the fitted heat rate across the learner's
         own bar difference span, divided by that span, is the
         slope the extraction uses. */
      let xMin=Infinity,xMaxR=0;rs.forEach(r=>{const x=r.T1-r.T2;xMin=Math.min(xMin,x);xMaxR=Math.max(xMaxR,x);});
      const xSpan=xMaxR-xMin,dQ=slope*xSpan;
      html+=`
   <p class="small" style="margin:0 0 6px">${T("رسمك من قراءاتك أنت: معدل الحرارة Q مقابل فرق حرارة القضيب (T1 ناقص T2) لقضيب "+mn+" عند مستويات البخار الثلاثة، مع خط أفضل مطابقة يمر بنقطة الأصل، لأن فرق حرارة صفرًا يعني معدل حرارة صفرًا.","Your graph, from your own readings: the heat rate Q against the bar temperature difference (T1 minus T2) for your "+mn+" bar at the three steam levels, with a best fit line through the origin, because a zero temperature difference means a zero heat rate.")}</p>
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم معدل الحرارة مقابل فرق حرارة القضيب مع خط أفضل مطابقة يمر بنقطة الأصل","Scatter graph of heat rate against bar temperature difference with a best fit line through the origin")}">
     <defs><clipPath id="seaClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#seaClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(0).toFixed(1)}" x2="${X(xMax)}" y2="${Y(slope*xMax).toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("فرق حرارة القضيب T1 − T2 (K)","Bar temperature difference T1 − T2 (K)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("معدل الحرارة Q (واط)","Heat rate Q (W)")}</text>
   </svg></div>
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("مدى فرق حرارة القضيب لصفوفك Δ(T1 − T2)","Bar temperature difference span of your rows, Δ(T1 − T2)")}</span><b dir="ltr">${xSpan.toFixed(0)} K</b></div>
     <div class="lab-xrow"><span>${T("تغيّر Q على هذا المدى ΔQ","Change of Q across that span, ΔQ")}</span><b dir="ltr">${dQ.toFixed(1)} W</b></div>
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = ΔQ ÷ Δ(T1 − T2)","Slope of the best fit line = ΔQ ÷ Δ(T1 − T2)")}</span><b dir="ltr">${dQ.toFixed(1)} ÷ ${xSpan.toFixed(0)} = ${slope.toFixed(3)} W/K</b></div>
     <div class="lab-xrow"><span>${T("معامل التوصيل k الذي استخرجته: ","Your extracted conductivity k for ")}${mn}</span><b dir="ltr">${kVal.toFixed(0)} W/(m·K)</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">k = slope × L / A = ${slope.toFixed(3)} × ${grp.L.toFixed(2)} / ${grp.A.toExponential(2)}</p>
     <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${acc} W/(m·K)</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="seaFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#seaFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const explain=T(
          "قست التوصيل الحراري بجهاز سيرل بنفسك عبر سلسلة من الحالات المستقرة: عند كل مستوى من مستويات البخار الثلاثة قرأت حرارتي نقطتي القضيب على الترمومترين، وحسبت ارتفاع حرارة ماء التبريد من قراءتي الدخول والخروج، وقست معدل تدفق الماء بجمع حجم معلوم في الأسطوانة المدرجة على زمن قسته بساعة الإيقاف. ثم رسمت معدل الحرارة Q مقابل فرق حرارة القضيب (T1 ناقص T2) من صفوفك أنت، فجاء ميل خط أفضل مطابقة المار بنقطة الأصل "+slope.toFixed(3)+" واط/K. ولأن الميل يساوي k في A مقسومًا على L، استخرجت k لمعدن "+mn+" مساوية "+kVal.toFixed(0)+" واط/(م·K)، مقابل القيمة المقبولة "+acc+" واط/(م·K)، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. اتفاق الجانبين عند كل مستوى هو قلب طريقة سيرل: الحرارة التي تعبر القضيب هي نفسها التي يحملها الماء بعيدًا، وثبات k نفسه عبر المستويات الثلاثة هو ما جعل خطك مستقيمًا.",
          "You measured thermal conductivity with Searle's apparatus yourself through a series of steady states: at each of the three steam levels you read the two bar point temperatures on the thermometers, worked out the cooling water temperature rise from the inlet and outlet readings, and measured the water flow rate by collecting a known volume in the graduated cylinder over a time you measured with the stopwatch. You then plotted the heat rate Q against the bar temperature difference (T1 minus T2) from your own rows, and the slope of the best fit line through the origin came out as "+slope.toFixed(3)+" W/K. Because the slope equals k times A divided by L, you extracted k for "+mn+" as "+kVal.toFixed(0)+" W/(m·K), against the accepted value of "+acc+" W/(m·K), a percentage error of "+pctErr.toFixed(1)+"%. The agreement of the two sides at every level is the heart of Searle's method: the heat that crosses the bar is exactly the heat the water carries away, and k staying the same across the three levels is what made your line straight.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-xmat]").forEach(x=>{x.onclick=()=>{b.xMat=x.dataset.xmat;paintSearleData(session);};});
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintSearleData(session);};});
}
/* ============================================================
   PHASE 2 BATCH 4: Experiments 6, 7 and 8 as hands-on benches on
   the same lab engine, reusing the kit instruments (balance,
   graduated cylinder, ruler, stopwatch, micrometer). Descriptors
   are merged into LAB_DEFS and builders into LAB_BENCH_BUILDERS
   below, so the existing routing in startExp and renderLabHome
   picks them up with no other system change. True constants stay
   hidden until each bench's extraction panel, exactly as in the
   earlier benches.
   ============================================================ */

/* Exp 6 materials: rho is the accepted density in g/cm3, hidden
   until extraction. The values are the standard textbook densities
   of the pure materials (aluminium 2.70, copper 8.96, iron 7.87,
   brass 8.50, wood 0.65), re-verified in the deepening round. */
const LAB_DENSITY_MATS={
  aluminium:{ar:"ألومنيوم",en:"Aluminium",rho:2.70},
  copper:{ar:"نحاس",en:"Copper",rho:8.96},
  iron:{ar:"حديد",en:"Iron",rho:7.87},
  brass:{ar:"نحاس أصفر",en:"Brass",rho:8.50},
  wood:{ar:"خشب",en:"Wood",rho:0.65}
};
/* Exp 6 piece sets (deepening round): every sample comes as THREE
   pieces of the same material at different sizes, so the learner
   weighs and displaces several pieces of one material, plots their
   own mass against volume, and takes the density from the slope of
   the line through the origin. A piece set is generatable only if,
   at the real instrument granularity (balance least count 5 g, so
   every piece mass is a multiple of 5 g; cylinder least count
   2 mL, so every piece volume is an even number of millilitres,
   and the piece masses stay on the 0 to 500 g dial), each piece's
   own implied density is within 3 percent of the accepted density
   and the through-origin least squares slope of the three pieces
   is within 1.5 percent of it, with at least 10 mL between
   consecutive piece volumes so the graph points spread. The
   generator enumerates every such set for the material and picks
   one at random, so the calibration audit in LAB_DEFS[6] covers
   the whole selectable space by construction. The widening
   fallbacks below exist only so a session stays completable if
   the material constants are ever changed; with the shipped
   constants the strict set is non-empty for all five materials. */
function denPieceSets(rho){
  const cand=[];
  for(let V=16;V<=80;V+=2){
    const mg=5*Math.round(rho*V/5);
    if(mg<25||mg>480)continue;
    if(Math.abs(mg/V-rho)/rho>0.03)continue;
    cand.push({V:V,massG:mg});
  }
  const collect=maxSlopeErr=>{
    const sets=[];
    for(let i=0;i<cand.length;i++)for(let j=i+1;j<cand.length;j++)for(let k=j+1;k<cand.length;k++){
      const t=[cand[i],cand[j],cand[k]];
      if(t[1].V-t[0].V<10||t[2].V-t[1].V<10)continue;
      let sxy=0,sxx=0;t.forEach(p=>{sxy+=p.massG*p.V;sxx+=p.V*p.V;});
      if(Math.abs(sxy/sxx-rho)/rho>maxSlopeErr)continue;
      sets.push(t);
    }
    return sets;
  };
  let sets=collect(0.015);
  if(!sets.length)sets=collect(0.03);
  if(!sets.length)sets=collect(1);
  return sets;
}
/* The rows of one sample, the through-origin least squares slope
   of the learner's own mass against volume points (the density
   the graphical method extracts), and whether a sample is
   complete: all three pieces recorded and a material guess made. */
function denSampleRows(session,label){return session.rows.filter(r=>r.sample===label);}
function denSlope(rows){let sxy=0,sxx=0;rows.forEach(r=>{sxy+=r.m*r.V;sxx+=r.V*r.V;});return sxx?sxy/sxx:0;}
function denComplete(session,s){return denSampleRows(session,s.label).length>=3&&!!session.bench.guesses[s.label];}
/* Exp 7 liquids: rho in kg/m3, gamma is the accepted surface
   tension in N/m, hidden until extraction. */
const LAB_CAP_LIQUIDS={
  water:{ar:"ماء",en:"Water",rho:1000,gamma:0.0728},
  ethanol:{ar:"إيثانول",en:"Ethanol",rho:789,gamma:0.0223}
};
const LAB_CAP_RADII=[0.30,0.45,0.60,0.80,1.10];
function capRiseMm(liqKey,rMm){
  const L=LAB_CAP_LIQUIDS[liqKey];
  return 2*L.gamma/(L.rho*9.81*(rMm/1000))*1000;
}
/* Exp 8 oil and balls: castor oil with stated density, hidden
   accepted viscosity; steel balls of stated diameters in mm. */
const LAB_VISC={rhoOil:961,rhoSteel:7800,eta:0.68,fallM:0.40,entryM:0.10,ballsD:[2.5,3.0,4.0,5.0]};
function viscVel(rMm){
  const r=rMm/1000;
  return 2*r*r*9.81*(LAB_VISC.rhoSteel-LAB_VISC.rhoOil)/(9*LAB_VISC.eta);
}
function viscEta(rMm,v){
  const r=rMm/1000;
  return 2*r*r*9.81*(LAB_VISC.rhoSteel-LAB_VISC.rhoOil)/(9*v);
}
/* Through-origin least squares slope of v against r squared, the
   line the physics fixes (a ball of zero radius has zero terminal
   velocity): slope = sum(v x r2) / sum(r2^2), with r in mm, so the
   slope carries units of (m/s) per mm2. */
function viscSlope(rows){let sxy=0,sxx=0;rows.forEach(r=>{const x=r.r*r.r;sxy+=r.v*x;sxx+=x*x;});return sxx?sxy/sxx:0;}

Object.assign(LAB_DEFS,{
  /* Experiment 6: DENSITY. Five unknown samples, each a different
     material from LAB_DENSITY_MATS in a shuffled order, and each
     sample comes as THREE pieces of the same material at different
     sizes (denPieceSets). For every piece the learner reads the
     mass on the BALANCE and the water levels before and after
     immersion in the GRADUATED CYLINDER pair and records the
     piece. Three recorded pieces of a sample unlock its graph:
     the learner's own mass against volume points with the best
     fit line through the origin, whose slope is the sample's
     density, shown with the explicit slope step. The learner then
     guesses the material from that slope density. Four completed
     samples (three pieces and a guess each) unlock the
     extraction: slope density beside the true material and its
     accepted density, the percentage error per sample, and the
     identification score. The score formula is unchanged from the
     single-piece bench: 0.7 of the mean density accuracy plus 0.3
     of the identification fraction, only the density now comes
     from the learner's own fitted slope instead of one piece.
     DEEPENING ROUND ACCURACY AUDIT (exhaustive over the whole
     selectable space, by construction of denPieceSets): a perfect
     learner reads every piece exactly, because every generated
     mass is a multiple of the balance's 5 g least count and every
     generated level is an even number of millilitres at the
     cylinder's 2 mL least count, so the only error in any
     extraction is the generator's own rounding, bounded by the
     set constraints. Enumerating every selectable set per
     material (aluminium 2020 sets, copper 165, iron 455, brass
     286, wood 16): the worst slope density error over all of them
     is 1.49 percent (aluminium), the worst single piece density
     error is 2.88 percent (aluminium), and in every selectable
     set the slope density stays closest to its own material's
     accepted density, so no identification verdict can flip for a
     perfect learner: zero flips in the whole space. All figures
     sit well inside the 3.5 percent calibration rule, and every
     material has selectable sets, so every session is completable.
     FRESH ERROR HUNT (deepening round): the five constants were
     re-checked against standard textbook values and are exact;
     the balance and cylinder least counts and the generated
     granularity agree (5 g masses, even millilitre levels, v2
     never above 96 mL in the 100 mL cylinder, masses never above
     480 g on the 500 g dial); the immersion refusal, the scene
     levels and the instrument pair all read the one generated
     piece object, so every number displayed is the number the
     calculations use; the scoring weights and the finish flow are
     untouched. No numerical error was found in the shipped model;
     the changes in this round are the three-piece graphical
     method and the bench polish only. */
  6:{
    n:6,kind:"bench",
    formula:"\\rho = \\frac{m}{V}",
    init(session){
      const keys=Object.keys(LAB_DENSITY_MATS);
      for(let i=keys.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const tmp=keys[i];keys[i]=keys[j];keys[j]=tmp;}
      const samples=keys.map((mk,idx)=>{
        const M=LAB_DENSITY_MATS[mk];
        const sets=denPieceSets(M.rho);
        const set=sets.length?sets[Math.floor(Math.random()*sets.length)]:[];
        const pieces=set.map(p=>{
          const v1=2*ri(8,Math.max(9,Math.floor((96-p.V)/2)));
          return {V:p.V,v1:v1,v2:v1+p.V,massG:p.massG};
        });
        return {label:String.fromCharCode(65+idx),mat:mk,pieces:pieces};
      });
      session.bench={samples:samples,cur:0,piece:0,guess:null,guesses:{},immersed:false,gSample:null};
    },
    instructions:{
      ar:{
        works:"الكثافة هي كتلة وحدة الحجوم من المادة: ρ تساوي الكتلة m مقسومة على الحجم V. وهي بصمة مميزة للمادة النقية، فالألومنيوم كثافته 2.70 جم/سم³ تقريبًا بينما النحاس 8.96 جم/سم³، وبينهما الحديد والنحاس الأصفر، والخشب أخف من الماء فيطفو عليه. العينات الصلبة غير المنتظمة لا يقاس حجمها بمسطرة، بل بطريقة الإزاحة: حين يغمر جسم في ماء الأسطوانة المدرجة يرتفع مستوى الماء بمقدار يساوي حجم الجسم بالضبط، لأن الجسم يزيح حجمًا من الماء يساوي حجمه. في هذه التجربة خمس عينات مجهولة، كل واحدة من مادة مختلفة من خمس مواد، وكل عينة تأتي في ثلاث قطع مختلفة الأحجام من المادة نفسها، وكثافاتها الحقيقية مخفية عنك حتى لوحة الاستخراج. ولأن قطع المادة الواحدة تتناسب كتلتها مع حجمها، فإذا رسمت كتلة كل قطعة مقابل حجمها حصلت على خط مستقيم يمر بنقطة الأصل، وميل هذا الخط هو كثافة المادة نفسها: هذه هي الطريقة الرسومية لقياس الكثافة، وهي أمتن من قياس قطعة واحدة لأنها تجمع قياساتك الثلاث في ميل واحد. مهمتك أن تقيس قطع كل عينة بنفسك من قراءاتك، وتأخذ كثافتها من ميل خطك، ثم تقدّر مادتها من كثافة الميل قبل أن تكشف الحقيقة.",
        moves:"الميزان القرصي أصغر تدريج فيه 5 جم، فاقرأ موضع الإبرة على مستوى عينك. الأسطوانة المدرجة أصغر تدريج فيها 2 مل، وسطح الماء فيها ينحني على شكل هلال: ضع عينك في مستوى سطح الماء تمامًا واقرأ أسفل المنحنى الهلالي، فالقراءة من أعلى أو من أسفل تزيح القيمة. على المنصة أسطوانتان: الأولى بالماء قبل الغمر والثانية بعد غمر القطعة، فاقرأ المستويين واكتبهما، وحجم القطعة هو الفرق بينهما. لكل عينة ثلاث قطع مرقمة من 1 إلى 3 بأحجام مختلفة، اختر القطعة من شرائح القطع أسفل شرائح العينات، والميزان والأسطوانتان يعرضان دائمًا القطعة المختارة حاليًا. وبعد إكمال قطع العينة الثلاث ورؤية كثافتها من ميل خطك في قسم الرسم، اختر تقديرك للمادة من شرائح المواد، لأن التقدير جزء من نتيجتك ويكمل العينة.",
        steps:[
          "اختر العينة من الشرائح المرقمة بالحروف أعلى المنصة، ثم اختر قطعتها الأولى من شرائح القطع.",
          "المس العينة (أو مشبك الحامل) لإنزال القطعة على خيطها في الماء داخل الأسطوانة: ما دامت القطعة على المنصة بجانب الأسطوانة يعرض الماء مستواه الابتدائي فقط، ولا يمكن تسجيل حجمها حتى تغمرها، أما وزنها على الميزان فيعمل في الحالتين.",
          "اقرأ كتلة القطعة على الميزان القرصي واكتبها في خانة الكتلة بالجرام.",
          "اقرأ مستوى الماء في الأسطوانة الأولى (قبل الغمر) عند أسفل المنحنى الهلالي واكتبه في خانة المستوى قبل الغمر.",
          "اقرأ مستوى الماء في الأسطوانة الثانية (بعد الغمر) بالطريقة نفسها واكتبه في خانة المستوى بعد الغمر.",
          "اضغط زر «تسجيل القطعة»: يحسب الصف حجم القطعة بالإزاحة وكثافتها من قراءاتك أنت وحدها، وينقلك إلى القطعة التالية من العينة نفسها.",
          "كرر القياس مع قطع العينة الثلاث كلها، فلكل قطعة وزنها ومستوياها وتسجيلها.",
          "انزل إلى قسم «الرسم والاستخراج» أسفل الجدول: يرسم لك الكتلة m مقابل الحجم V لقطع العينة الثلاث من صفوفك أنت، مع خط أفضل مطابقة يمر بنقطة الأصل، واقرأ خطوة الميل هناك: كثافة العينة هي ميل خطك.",
          "قارن كثافة الميل بما تعرفه عن كثافات المواد الخمس، ثم اختر تقديرك لمادة العينة من شرائح المواد أعلى المنصة لتكتمل العينة.",
          "كرر مع باقي العينات حتى تكمل 4 عينات على الأقل من الخمس، ولكل عينة قطعها الثلاث وتقديرها.",
          "في لوحة الاستخراج ترى كثافة الميل لكل عينة بجانب مادتها الحقيقية وكثافتها المقبولة ونسبة خطئك، وعدد العينات التي عرفتها صح من تقديرك، ثم اضغط زر إنهاء التجربة."
        ]},
      en:{
        works:"Density is the mass per unit volume of a material: rho equals the mass m divided by the volume V. It is a fingerprint of a pure material: aluminium has a density of about 2.70 g/cm3 while copper has 8.96 g/cm3, with iron and brass in between, and wood is lighter than water so it floats. The volume of an irregular solid cannot be measured with a ruler; it is measured by displacement. When a body is immersed in the water of a graduated cylinder, the water level rises by exactly the volume of the body, because the body displaces a volume of water equal to its own volume. This bench holds five unknown samples, each made of a different one of five materials, and each sample comes as three pieces of different sizes of the same material, with their true densities hidden from you until the extraction panel. Because the pieces of one material have masses proportional to their volumes, plotting the mass of each piece against its volume gives a straight line through the origin, and the slope of that line is the density of the material itself: this is the graphical method for density, and it is sturdier than measuring a single piece because it gathers your three measurements into one slope. Your job is to measure the pieces of each sample yourself, from your own readings, take its density from the slope of your line, and then guess its material from that slope density before the truth is revealed.",
        moves:"The dial balance has a least count of 5 g, so read the needle position at eye level. The graduated cylinder has a least count of 2 mL, and its water surface curves into a meniscus: put your eye exactly at the level of the water surface and read the bottom of the meniscus, because reading from above or below shifts the value. The bench shows two cylinders, the first with the water before immersion and the second after the piece is immersed; read both levels and type them in, and the volume of the piece is the difference between them. Each sample has three pieces numbered 1 to 3 at different sizes; choose the piece from the piece chips below the sample chips, and the balance and the two cylinders always show the currently selected piece. After completing a sample's three pieces and seeing its density from the slope of your line in the graph section, pick your material guess from the material chips, because the guess is part of your result and completes the sample.",
        steps:[
          "Choose a sample from the lettered chips above the bench, then choose its first piece from the piece chips.",
          "Tap the sample (or the stand clamp) to lower the piece on its thread into the water in the cylinder: while the piece rests on the bench beside the cylinder the water shows only its initial level, and its volume cannot be recorded until it is immersed, while weighing it on the balance works in either state.",
          "Read the mass of the piece on the dial balance and type it into the mass box, in grams.",
          "Read the water level in the first cylinder (before immersion) at the bottom of the meniscus and type it into the level before immersion box.",
          "Read the water level in the second cylinder (after immersion) in the same way and type it into the level after immersion box.",
          "Press «Record piece»: the row computes the displaced volume and the density of the piece from your own readings alone, and moves you to the next piece of the same sample.",
          "Repeat the measurement with all three pieces of the sample; every piece has its own weighing, its own two levels and its own recording.",
          "Go down to the graph and extraction section below the table: it plots the mass m against the volume V for the sample's three pieces from your own rows, with a best fit line through the origin, and read the slope step there: the density of the sample is the slope of your line.",
          "Compare the slope density with what you know about the densities of the five materials, then choose your guess for the sample's material from the material chips above the bench to complete the sample.",
          "Repeat with the remaining samples until you have completed at least 4 of the 5 samples, each with its three pieces and its guess.",
          "In the extraction panel you will see the slope density of each sample beside its true material and accepted density, your percentage error, and how many samples you identified correctly from your guesses. Then press the finish button."
        ]}
    }
  },
  /* Experiment 7: SURFACE TENSION BY CAPILLARY RISE. Five tubes of
     stated radii stand in the chosen liquid; the rise in each tube
     follows Jurin's law h = 2 gamma / (rho g r) with perfect
     wetting. The learner reads h for each tube on the RULER scale
     beside the tubes. Five rows at different radii for one liquid
     unlock the graph of h against 1/r; its least squares slope is
     2 gamma / (rho g), from which gamma is extracted with the
     stated liquid density.
     PERFECTION PASS ACCURACY AUDIT (exhaustive: the generatable
     space is deterministic, 2 liquids x the 5 fixed stated radii,
     and the extraction needs all 5 radii of one liquid, so exactly
     one perfect session exists per liquid): with perfect readings
     at the ruler's real granularity (least count 1 mm, each true
     rise rounded to the nearest millimetre: water 49, 33, 25, 19,
     13 mm and ethanol 19, 13, 10, 7, 5 mm) the extracted gamma
     error is 1.01% for water and 0.19% for ethanol. Cross-checked
     under two harsher reading models: estimating to the nearest
     half millimetre (worst 0.69%, ethanol) and reading the bottom
     of the meniscus exactly as drawn, a systematic 0.51 mm low on
     every column (worst 0.46%, ethanol). The smallest rise in the
     space (ethanol in the widest tube, 5.24 mm, where a millimetre
     is a fifth of the column) is inside every model. No record
     gate or generator constraint is needed: the worst perfect
     learner error, 1.01% on water, sits well inside the 3.5%
     calibration rule, and a valid session exists for every
     generatable combination (both liquids).
     DEEPENING ROUND (fresh error hunt, re-audited from zero):
     the constants were re-checked against standard textbook
     values and are exact (water gamma 0.0728 N/m and rho
     1000 kg/m3; ethanol gamma 0.0223 N/m and rho 789 kg/m3);
     capRiseMm is Jurin's law with perfect wetting, the same
     9.81 in the model and in the extraction; the five radii are
     fixed (no generator), and every place a radius is shown
     (tube chips, the in-scene chips, the state line, the table)
     and every place it is used (the recorded row, its 1/r, the
     fit) reads the one LAB_CAP_RADII array, so the displayed
     radius is the used radius in every tube and state; the
     ruler is the kit ruler untouched (least count 1 mm, zero at
     the reservoir surface Y0 = 252, PPM 3.4), and the bottom of
     each drawn meniscus sits exactly at Y0 - h*PPM, the true
     rise level; the clamp refuses recording while raised and
     restores the exact audited coordinates when lowered, in
     both liquids. No numerical error was found in the shipped
     model, so the model, the fit and the scoring are unchanged
     and the perfection pass audit figures stand (worst perfect
     learner error 1.01% on water, inside the 3.5% rule). The
     changes in this round are presentational only: the table
     now prints 1/r to three decimals so the shown reciprocal
     matches the fitted one to a thousandth, and the extraction
     panel gains the explicit slope step in the pattern of
     Experiments 2 to 6 (the change of the fitted rise across
     the learner's own reciprocal radius span, divided by that
     span, is the slope, and gamma follows from it with the
     density and g = 9.81 printed with their numbers). */
  7:{
    n:7,kind:"bench",
    formula:"h = \\frac{2\\gamma}{\\rho\\,g}\\cdot\\frac{1}{r}",
    init(session){
      session.bench={liq:"water",tube:2,gLiq:null,clampDown:false};
    },
    instructions:{
      ar:{
        works:"سطح السائل يتصرف كغشاء مشدود، وهذا هو التوتر السطحي γ: قوة على وحدة الطول تعمل على تقليص مساحة السطح ما أمكن. حين يغمس أنبوب شعري رفيع في سائل يبلل جدرانه، يلتصق السائل بالجدار ويصعد داخل الأنبوب حتى يتعادل وزن عمود السائل المرتفع مع قوة التوتر السطحي على محيط الأنبوب. قانون جورين يعطي ارتفاع الصعود h: يساوي ضعف التوتر السطحي مقسومًا على كثافة السائل ρ في عجلة الجاذبية g في نصف قطر الأنبوب r. لاحظ أن h يتناسب عكسيًا مع r: الأنبوب الأضيق يصعد فيه السائل أعلى. فإذا رسمت h مقابل مقلوب نصف القطر 1/r حصلت على خط مستقيم ميله يساوي 2γ مقسومة على (ρg)، ومن هذا الميل تستخرج التوتر السطحي بنفسك. مهمتك أن تقرأ ارتفاع الصعود في كل أنبوب على المسطرة المجاورة وتسجله، والسائل الثاني المتاح له كثافة وتوتر سطحي مختلفان تمامًا.",
        moves:"خمسة أنابيب شعرية تقف في حوض السائل، ونصف قطر كل أنبوب معلن على شريحته وفي عنوان المنصة عند اختياره. المسطرة الرأسية بجانب الأنابيب صفرها عند مستوى سطح السائل في الحوض نفسه، وتدريجها بالملليمتر. عمود السائل داخل الأنبوب سطحه هلالي مقعر، فاقرأ ارتفاعه عند أسفل المنحنى الهلالي على مستوى عينك مقابل تدريج المسطرة. اختر الأنبوب من الشرائح ثم اقرأ ارتفاعه واكتبه بالملليمتر وسجله. تغيير السائل من الشرائح العليا يبدل ارتفاعات كل الأنابيب دفعة واحدة، وصفوفك المسجلة لكل سائل محفوظة على حدة. الأنابيب مثبتة في مشبك على حامل، والمشبك يبدأ مرفوعًا: أطراف الأنابيب فوق سطح السائل فلا يوجد أي صعود، والتسجيل مرفوض. المس يد برغي المشبك على عمود الحامل لإنزال الأنابيب في السائل قبل القراءة، ولمسها مرة أخرى يرفع المشبك ويوقف التسجيل حتى تنزله من جديد.",
        steps:[
          "اختر السائل من الشرائح أعلى المنصة، ولاحظ كثافته المعلنة ρ.",
          "المس يد برغي المشبك على حامل الأنابيب لإنزال المشبك: تدخل أطراف الأنابيب السفلى في السائل ويظهر الصعود الشعري في كل أنبوب، فالمشبك يبدأ مرفوعًا ومن دون إنزاله يُرفض التسجيل.",
          "اختر الأنبوب الأول من شرائح الأنابيب ولاحظ نصف قطره المعلن r بالملليمتر.",
          "اقرأ ارتفاع صعود السائل h في هذا الأنبوب على المسطرة الرأسية عند أسفل المنحنى الهلالي، واكتبه في خانة الارتفاع بالملليمتر.",
          "اضغط زر «تسجيل الصف»: يضيف الصف السائل ونصف القطر وقراءتك للارتفاع وقيمة 1/r.",
          "كرر مع الأنابيب الخمسة كلها حتى تحصل على 5 صفوف بأنصاف أقطار مختلفة لسائل واحد.",
          "جرّب السائل الثاني إن شئت وسجل صفوفه أيضًا، فلكل سائل رسمه واستخراجه الخاص.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك h مقابل 1/r مع خط أفضل مطابقة بالمربعات الصغرى لسائل تختاره.",
          "اقرأ خطوة الميل في لوحة الاستخراج: الميل يساوي تغيّر ارتفاع الخط Δh مقسومًا على مدى مقلوبات أنصاف أقطارك Δ(1/r)، والتوتر السطحي الذي استخرجته هو γ ويساوي الميل مضروبًا في ρ في g مقسومًا على 2. قارنه بالقيمة المقبولة لسائلك ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ]},
      en:{
        works:"The surface of a liquid behaves like a stretched membrane, and that is surface tension, gamma: a force per unit length that works to shrink the surface area as much as possible. When a thin capillary tube dips into a liquid that wets its walls, the liquid clings to the wall and climbs inside the tube until the weight of the risen column balances the surface tension force around the tube's rim. Jurin's law gives the rise height h: it equals twice the surface tension divided by the liquid density rho, the gravitational acceleration g and the tube radius r. Notice that h is inversely proportional to r: the narrower the tube, the higher the liquid climbs. So if you plot h against the reciprocal of the radius, 1/r, you get a straight line whose slope equals 2 gamma divided by (rho g), and from that slope you extract the surface tension yourself. Your job is to read the rise height in every tube on the ruler beside the tubes and record it. The second available liquid has a completely different density and surface tension.",
        moves:"Five capillary tubes stand in a reservoir of the liquid, and the radius of each tube is stated on its chip and in the bench heading when you select it. The vertical ruler beside the tubes has its zero at the level of the liquid surface in the reservoir itself, and its graduations are in millimetres. The liquid column inside a tube has a concave meniscus, so read its height at the bottom of the meniscus, at eye level, against the ruler graduations. Choose a tube from the chips, read its height, type it in millimetres and record it. Changing the liquid from the top chips changes the heights in all the tubes at once, and your recorded rows for each liquid are kept separately. The tubes are held in a clamp on the stand, and the clamp starts raised: the tube ends sit above the liquid surface, so there is no rise at all, and recording is refused. Tap the clamp's screw handle on the stand rod to lower the tubes into the liquid before you read, and tapping it again raises the clamp and pauses recording until you lower it again.",
        steps:[
          "Choose the liquid from the chips above the bench, and note its stated density rho.",
          "Tap the clamp's screw handle on the tube stand to lower the clamp: the lower ends of the tubes enter the liquid and the capillary rise appears in every tube, because the clamp starts raised and without lowering it, recording is refused.",
          "Choose the first tube from the tube chips and note its stated radius r in millimetres.",
          "Read the rise height h of the liquid in this tube on the vertical ruler, at the bottom of the meniscus, and type it into the height box in millimetres.",
          "Press «Record row»: the row adds the liquid, the radius, your height reading and the value of 1/r.",
          "Repeat with all five tubes until you have 5 rows at different radii for one liquid.",
          "Try the second liquid if you wish and record its rows too; each liquid has its own graph and extraction.",
          "Go down to the graph and extraction section: it plots h against 1/r with a least squares best fit line for a liquid you choose.",
          "Read the slope step in the extraction panel: the slope equals the change of the line's rise, Δh, divided by the span of your reciprocal radii, Δ(1/r), and the surface tension you extracted is gamma, equal to the slope times rho times g, divided by 2. Compare it with the accepted value for your liquid and your percentage error, then press the finish button."
        ]}
    }
  },
  /* Experiment 8: VISCOSITY BY STOKES' FALLING BALL. A steel ball
     falls through a tall cylinder of castor oil at its terminal
     velocity, where weight, buoyancy and the Stokes drag
     6 pi eta r v balance. The learner reads the ball diameter on
     the MICROMETER, drops the ball, and times it over the stated
     fall distance between the two marks with the STOPWATCH, their
     own taps, so reaction time is real. Four rows with different
     ball sizes unlock the graph of the learner's own terminal
     velocity against the squared radius, with the best fit line
     through the origin the physics fixes (zero radius, zero
     velocity): the viscosity is extracted from the slope of that
     line, eta = 2 g (rhoSteel - rhoOil) / (9 x slope), with the
     slope step shown explicitly, beside the accepted value for
     the oil and the error. The oil and distances are chosen so
     the timed falls take several seconds of real time. */
  8:{
    n:8,kind:"bench",
    formula:"\\eta = \\frac{2\\,r^{2}\\,g\\,(\\rho_{s}-\\rho_{o})}{9\\,v}",
    init(session){
      session.bench={ball:1,falling:false,fallT0:0,ballPos:0,xBall:null,capped:true};
    },
    instructions:{
      ar:{
        works:"حين تسقط كرة صغيرة في سائل لزج تؤثر فيها ثلاث قوى: وزنها إلى أسفل، ودفع السائل عليها إلى أعلى، ومقاومة لزجة إلى أعلى وصفها ستوكس بأنها تساوي 6π في لزوجة السائل η في نصف قطر الكرة r في سرعتها v. في البداية تتسارع الكرة، لكن المقاومة تكبر مع السرعة حتى تتعادل القوى الثلاث تمامًا، ومن تلك اللحظة تسقط الكرة بسرعة ثابتة تسمى السرعة الحدية. من توازن القوى عند السرعة الحدية تأتي العلاقة التي تستخرج بها اللزوجة: η تساوي ضعف مربع نصف القطر في g في فرق كثافتي الكرة والسائل، مقسومًا على 9 في السرعة الحدية. كثافة الزيت وكثافة الصلب معلنتان على المنصة، أما لزوجة الزيت فمخفية حتى لوحة الاستخراج. مهمتك أن تقيس السرعة الحدية بنفسك: تقرأ قطر الكرة على الميكرومتر، وتوقّت سقوطها على مسافة معلنة بين علامتين بساعة الإيقاف وبضغطاتك أنت.",
        moves:"الميكرومتر أصغر تدريج فيه 0.01 مم: اقرأ ملليمترات الكمّ وعلامة النصف ملليمتر إن ظهرت وتدريج الجلبة الذي يقابل خط الأساس، واجمعها فتحصل على قطر الكرة، ونصف قطرها هو نصف هذا القطر. على الأسطوانة علامتان أفقيتان: مسافة السقوط المعلنة بينهما 0.40 م، والمنطقة فوق العلامة العليا هي منطقة الدخول التي تصل فيها الكرة إلى سرعتها الحدية، فلا توقّت فيها. زر إسقاط الكرة يفلتها من سطح الزيت، وساعة الإيقاف في يدك أنت: شغّلها لحظة عبور الكرة العلامة العليا وأوقفها لحظة عبورها العلامة السفلى، وزمن رد فعلك جزء حقيقي من قياسك. سرعات السقوط هنا بطيئة بطبيعتها لأن الزيت شديد اللزوجة، فكل سقوط يستغرق ثواني حقيقية عدة يمكن توقيتها بأمانة. للأسطوانة غطاء يستقر على حافتها، والمنصة تبدأ والغطاء في مكانه فلا يمكن إسقاط الكرة ولا بدء أي توقيت. المس الغطاء لرفعه ووضعه على المنصة بجانب الأسطوانة قبل الإسقاط، ولمسه حيث يستقر يعيده إلى الحافة ويوقف الإسقاط من جديد، أما الكرة التي تسقط بالفعل فتكمل سقوطها.",
        steps:[
          "اختر الكرة من الشرائح أعلى المنصة، ولاحظ قطرها المعلن ثم قسه بنفسك على الميكرومتر المعروض.",
          "المس الغطاء على حافة الأسطوانة لرفعه ووضعه على المنصة بجانبها: ما دام الغطاء في مكانه يُرفض «إسقاط الكرة» ولا يبدأ أي سقوط أو توقيت.",
          "اقرأ قطر الكرة على الميكرومتر واكتبه في خانة القطر بالملليمتر.",
          "اضغط زر «إسقاط الكرة» وراقبها وهي تهبط في الزيت نحو العلامة العليا.",
          "شغّل ساعة الإيقاف بضغطتك لحظة عبور الكرة العلامة العليا، وأوقفها بضغطتك لحظة عبورها العلامة السفلى.",
          "اضغط زر «تسجيل الصف»: يحسب الصف نصف القطر ومربع نصف القطر من قراءتك، والسرعة الحدية من مسافة السقوط المعلنة والزمن الذي قسته، ولزوجة هذا الصف من علاقة ستوكس.",
          "كرر القياس مع الكرات الأربع كلها بأحجامها المختلفة حتى تحصل على 4 صفوف على الأقل.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك سرعتك الحدية v مقابل مربع نصف القطر r² من صفوفك أنت، مع خط أفضل مطابقة يمر بنقطة الأصل.",
          "اقرأ خطوة الميل في لوحة الاستخراج: الميل يساوي تغيّر سرعة الخط Δv مقسومًا على مدى مربعات أنصاف أقطارك Δ(r²)، واللزوجة التي استخرجتها هي η وتساوي ضعف g في فرق الكثافتين مقسومًا على 9 في الميل. قارنها بالقيمة المقبولة لزيت الخروع ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ]},
      en:{
        works:"When a small ball falls through a viscous liquid, three forces act on it: its weight downward, the buoyancy of the liquid upward, and a viscous drag upward that Stokes described as 6 pi times the viscosity eta, times the ball radius r, times its speed v. At first the ball accelerates, but the drag grows with the speed until the three forces balance exactly, and from that moment the ball falls at a constant speed called the terminal velocity. From the force balance at the terminal velocity comes the relation you use to extract the viscosity: eta equals twice the square of the radius, times g, times the difference between the ball and oil densities, divided by 9 times the terminal velocity. The oil density and the steel density are stated on the bench, but the viscosity of the oil stays hidden until the extraction panel. Your job is to measure the terminal velocity yourself: read the ball diameter on the micrometer, and time its fall over a stated distance between two marks with the stopwatch, with your own taps.",
        moves:"The micrometer has a least count of 0.01 mm: read the sleeve millimetres, the half millimetre mark if it is exposed, and the thimble division that meets the datum line, and add them to get the ball diameter; its radius is half of that diameter. The cylinder carries two horizontal marks: the stated fall distance between them is 0.40 m, and the region above the upper mark is the entry zone where the ball reaches its terminal velocity, so do not time there. The Drop the ball button releases it from the oil surface, and the stopwatch is in your hands: start it at the instant the ball crosses the upper mark and stop it at the instant it crosses the lower mark, and your reaction time is a genuine part of your measurement. The falls here are slow by nature because the oil is highly viscous, so every fall takes several real seconds that can be timed honestly. The cylinder carries a cap resting on its rim, and the bench starts with the cap on, so the ball cannot be dropped and no timing can start. Tap the cap to lift it off and set it down on the bench beside the cylinder before you drop, and tapping it where it rests puts it back on the rim and pauses dropping again, while a ball that is already falling finishes its fall.",
        steps:[
          "Choose a ball from the chips above the bench, note its stated diameter, then measure it yourself on the micrometer shown.",
          "Tap the cap on the cylinder rim to lift it off and set it down on the bench beside the cylinder: while the cap is on, dropping the ball is refused and no fall or timing can start.",
          "Read the ball diameter on the micrometer and type it into the diameter box, in millimetres.",
          "Press «Drop the ball» and watch it sink through the oil toward the upper mark.",
          "Start the stopwatch with your own tap at the instant the ball crosses the upper mark, and stop it with your tap at the instant it crosses the lower mark.",
          "Press «Record row»: the row computes the radius and the squared radius from your reading, the terminal velocity from the stated fall distance and the time you measured, and this row's viscosity from the Stokes relation.",
          "Repeat the measurement with all four balls of different sizes until you have at least 4 rows.",
          "Go down to the graph and extraction section: it plots your terminal velocity v against the squared radius r² from your own rows, with a best fit line through the origin.",
          "Read the slope step in the extraction panel: the slope equals the change of the line's velocity, Δv, divided by the span of your squared radii, Δ(r²), and the viscosity you extracted is eta, equal to twice g times the density difference, divided by 9 times the slope. Compare it with the accepted value for castor oil and your percentage error, then press the finish button."
        ]}
    }
  }
});
/* ============================================================
   Exp 6: DENSITY BENCH. One unknown sample at a time, worked piece
   by piece: each of its three pieces is weighed on the balance
   instrument and its volume taken by displacement in the cylinder
   pair. Every row is computed from the learner's own typed
   readings. Three recorded pieces of a sample open its graph of
   mass against volume, and the sample's density is the slope of
   the learner's own fit line through the origin; the material
   guess is then picked from that slope density. True materials
   and densities appear only in the extraction panel, at 4 or
   more completed samples.
   ============================================================ */
/* Density bench scene (perfection pass, deepening round): the five
   unknown samples rest in a tray on the bench, each a shaded solid
   of a different shape (cube, cylinder, sphere, bar, rock) in one
   neutral stone grey, so nothing about the scene hints at any
   sample's hidden material. The selected sample's current piece
   hangs on a thin thread from a retort stand arm, fully immersed
   in a tall glass cylinder of water whose surface stands at that
   piece's own after-immersion level, so the immersion and the
   rise read at a glance and follow the bench state; the piece is
   drawn a little larger for each bigger piece size. This scene is
   presentation only: the readings themselves are taken on the
   shared balance and the shared graduated cylinder pair below it,
   whose rendering and reading geometry are untouched. A green
   tick marks every sample already completed in the table.
   TOUCHES SWEEP: the selected piece starts OUT of the water
   (bench state immersed), resting on the bench beside the tall
   cylinder, which then shows only its initial water level v1.
   Tapping the sample, or the stand clamp at the end of the arm
   (tap group id denSampleTap), lowers it on its thread into the
   cylinder: the piece hangs submerged and the level stands at
   exactly that piece's audited after-immersion level v2, with
   the bubbles as drawn. Tapping again lifts it out and the level
   returns to v1. Recording the piece's volume is refused while
   it is out; weighing it on the balance works in either state,
   and switching samples or pieces resets the new piece to out of
   the water. The generated levels, the reading geometry, the
   least counts and the extraction are unchanged. */
function denShape(idx,cx,baseY,k,letter,done){
  const inner=[
    `<rect x="-16" y="-28" width="32" height="28" fill="url(#denShapeG)" stroke="var(--ink)" stroke-width="1.2"/><polygon points="-16,-28 -8,-36 24,-36 16,-28" fill="#e9edf0" stroke="var(--ink)" stroke-width="1.2"/><polygon points="16,-28 24,-36 24,-8 16,0" fill="#7e868d" stroke="var(--ink)" stroke-width="1.2"/><rect x="-16" y="-28" width="7" height="28" fill="#ffffff" opacity=".18"/>`,
    `<rect x="-14" y="-30" width="28" height="30" fill="url(#denShapeG)" stroke="var(--ink)" stroke-width="1.2"/><ellipse cx="0" cy="-30" rx="14" ry="5" fill="#e9edf0" stroke="var(--ink)" stroke-width="1.2"/><rect x="-9" y="-28" width="5" height="26" fill="#ffffff" opacity=".20"/>`,
    `<circle cx="0" cy="-16" r="16" fill="url(#denShapeG)" stroke="var(--ink)" stroke-width="1.2"/><circle cx="-6" cy="-23" r="5" fill="#ffffff" opacity=".38"/>`,
    `<rect x="-22" y="-15" width="36" height="15" fill="url(#denShapeG)" stroke="var(--ink)" stroke-width="1.2"/><polygon points="-22,-15 -14,-22 22,-22 14,-15" fill="#e9edf0" stroke="var(--ink)" stroke-width="1.2"/><polygon points="14,-15 22,-22 22,-7 14,0" fill="#7e868d" stroke="var(--ink)" stroke-width="1.2"/>`,
    `<polygon points="-18,0 -20,-12 -12,-25 -2,-31 10,-27 18,-16 20,-4" fill="url(#denShapeG)" stroke="var(--ink)" stroke-width="1.2"/><polyline points="-12,-25 0,-12 10,-27" fill="none" stroke="rgba(0,0,0,.20)" stroke-width="1.4"/><polygon points="-12,-25 0,-12 -2,-31" fill="#ffffff" opacity=".14"/>`
  ][idx%5];
  const by=[-38,-37,-34,-24,-33][idx%5];
  const tick=done?`<g transform="translate(-17 ${by+2})"><circle r="7" fill="#15803d" stroke="var(--surface)" stroke-width="1.6"/><path d="M-3.4 0 L-1 2.4 L3.6 -2.4" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`:"";
  return `<g transform="translate(${cx} ${baseY}) scale(${k})">${inner}${tick}<g transform="translate(17 ${by})"><circle r="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/><text y="3.6" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">${letter}</text></g></g>`;
}
function denSceneSVG(session){
  const b=session.bench,s=b.samples[b.cur],cp=s.pieces[b.piece||0];
  const yLvl=206-(b.immersed?cp.v2:cp.v1)*1.68;
  const pk=[0.84,0.92,1.0][b.piece||0],tops=[-36,-35,-32,-22,-31];
  const recorded=lbl=>{const sm=b.samples.find(x=>x.label===lbl);return sm?denComplete(session,sm):false;};
  const traySlots=[212,248,284,320];
  let ti=0,tray="";
  b.samples.forEach((sm,i)=>{
    if(i===b.cur)return;
    tray+=denShape(i,traySlots[ti++],194,0.72,sm.label,recorded(sm.label));
  });
  return `<svg viewBox="0 0 360 252" role="img" aria-label="${b.immersed?T("قطعة من عينة مجهولة مغمورة في الماء على خيط، وباقي العينات في صينية على المنصة","A piece of an unknown sample immersed in water on a thread, with the other samples in a tray on the bench"):T("قطعة من عينة مجهولة خارج الماء على المنصة بجانب أسطوانة طويلة ماؤها عند مستواه الابتدائي","A piece of an unknown sample out of the water on the bench beside a tall cylinder whose water stands at its initial level")}">
   <defs>
    <linearGradient id="denShapeG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d3d8dc"/><stop offset="1" stop-color="#878f96"/>
    </linearGradient>
    <linearGradient id="denWaterG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgb(150,195,225)"/><stop offset="1" stop-color="rgb(100,160,205)"/>
    </linearGradient>
    <linearGradient id="denTrayG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c2c8cd"/><stop offset="1" stop-color="#868e95"/>
    </linearGradient>
    <linearGradient id="denRodG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/>
    </linearGradient>
   </defs>
   <ellipse cx="108" cy="216" rx="62" ry="5" fill="#000" opacity=".10"/>
   <ellipse cx="268" cy="216" rx="86" ry="5" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="212" width="344" height="9"/>
   <rect class="pp-benchfront" x="8" y="221" width="344" height="11"/>
   <rect x="24" y="204" width="42" height="8" rx="2" fill="url(#denTrayG)" stroke="var(--ink)" stroke-width="1.1"/>
   <rect x="41" y="16" width="6" height="190" fill="url(#denRodG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="41" y="10" width="74" height="7" rx="3" fill="url(#denRodG)" stroke="var(--ink)" stroke-width="1"/>
   <circle cx="44" cy="13.5" r="3.4" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>
   <path class="ins-glass" d="M70 30 L70 198 Q70 210 82 210 L134 210 Q146 210 146 198 L146 30"/>
   <path d="M74 ${yLvl.toFixed(1)} Q108 ${(yLvl+5).toFixed(1)} 142 ${yLvl.toFixed(1)} L142 196 Q142 206 132 206 L84 206 Q74 206 74 196 Z" fill="url(#denWaterG)" opacity=".5"/>
   ${b.immersed?denShape(b.cur,108,204,pk,s.label,recorded(s.label)):""}
   <path d="M74 ${yLvl.toFixed(1)} Q108 ${(yLvl+5).toFixed(1)} 142 ${yLvl.toFixed(1)} L142 196 Q142 206 132 206 L84 206 Q74 206 74 196 Z" fill="url(#denWaterG)" opacity=".38"/>
   <path class="ins-meniscus" d="M74 ${yLvl.toFixed(1)} Q108 ${(yLvl+5).toFixed(1)} 142 ${yLvl.toFixed(1)}"/>
   ${b.immersed?`<circle cx="88" cy="${(yLvl+26).toFixed(1)}" r="2.2" fill="#ffffff" opacity=".55"/>
   <circle cx="126" cy="${(yLvl+40).toFixed(1)}" r="1.7" fill="#ffffff" opacity=".5"/>
   <circle cx="97" cy="${(yLvl+52).toFixed(1)}" r="1.4" fill="#ffffff" opacity=".45"/>
   <line x1="108" y1="17" x2="108" y2="${(204+tops[b.cur%5]*pk+2).toFixed(1)}" stroke="var(--ink)" stroke-width="1.1" opacity=".65"/>`:""}
   <rect class="pp-glass" x="78" y="44" width="8" height="148" rx="4"/>
   <rect class="pp-glass" x="131" y="52" width="4" height="110" rx="2"/>
   <path d="M188 194 L348 194 L342 212 L194 212 Z" fill="url(#denTrayG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="186" y="188" width="164" height="7" rx="3" fill="url(#denTrayG)" stroke="var(--ink)" stroke-width="1.1"/>
   ${tray}
   ${b.immersed?"":denShape(b.cur,166,212,pk*0.87,s.label,recorded(s.label))}
   <g id="denSampleTap" role="button" aria-label="${T("العينة ومشبك الحامل: المس العينة لإنزالها في الماء على خيطها أو لرفعها منه","The sample and the stand clamp: tap the sample to lower it into the water on its thread or to lift it out")}" style="cursor:pointer">
    <circle cx="${b.immersed?108:166}" cy="${b.immersed?187:197}" r="27" fill="#ffffff" opacity="0"/>
    <rect x="92" y="3" width="32" height="21" rx="4" fill="#ffffff" opacity="0"/>
   </g>
   <text class="ins-lc" x="180" y="244" text-anchor="middle">${T("العينة ","Sample ")}${s.label} · ${T("القطعة ","piece ")}${(b.piece||0)+1} ${T("من 3","of 3")}${b.immersed?T(" مغمورة في الماء على خيط رفيع، وباقي العينات في الصينية"," immersed in the water on a thin thread, the other samples in the tray"):T(" خارج الماء على المنصة بجانب الأسطوانة، والمسها لإنزالها"," out of the water on the bench beside the cylinder; tap it to lower it in")}</text>
 </svg>`;
}
function buildDensityBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.immersed===undefined)b.immersed=false;
  if(b.piece===undefined)b.piece=0;
  if(!b.guesses)b.guesses={};
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("العينة المجهولة:","Unknown sample:")}</p>
   <div class="lab-matrow" id="denSamples"></div>
   <p class="small" style="margin:0 0 6px">${T("قطعة العينة (ثلاث قطع من المادة نفسها، بأحجام مختلفة):","Sample piece (three pieces of the same material, at different sizes):")}</p>
   <div class="lab-matrow" id="denPieces"></div>
   <div class="lab-scene" id="denScene" dir="ltr" style="margin:0 auto 10px;max-width:520px"></div>
   <div class="lab-duo">
     <div id="denBal"></div>
     <div id="denCyl"></div>
   </div>
   <p class="small" id="denState" style="margin-top:8px"></p>
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" for="denInM">${T("قراءة الميزان: الكتلة m","Balance reading: mass m")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="denInM" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">g</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="denInV1">${T("مستوى الماء قبل الغمر","Water level before immersion")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="denInV1" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mL</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="denInV2">${T("مستوى الماء بعد الغمر","Water level after immersion")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="denInV2" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mL</span></div></div>
   </div>
   <button class="btn amber block" id="denRecord" style="margin-top:4px;min-height:52px">${T("تسجيل القطعة","Record piece")}</button>
   <p class="small lab-hint" id="denHint"></p>
   <p class="small" style="margin:12px 0 6px">${T("تقديرك لمادة هذه العينة من كثافة ميل خطك (بعد إكمال قطعها الثلاث):","Your guess for this sample's material, from the density of your line's slope (after completing its three pieces):")}</p>
   <div class="lab-matrow" id="denGuess"></div>
   <div id="denData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#denHint");
  const cur=()=>b.samples[b.cur];
  const cpiece=()=>cur().pieces[b.piece||0];
  const firstOpenPiece=s=>{for(let i=0;i<3;i++)if(!session.rows.some(r=>r.sample===s.label&&r.piece===i+1))return i;return 0;};
  const clearInputs=()=>{["#denInM","#denInV1","#denInV2"].forEach(s=>{const el=q(s);if(el)el.value="";});};
  const paintChips=()=>{
    const w=q("#denSamples");if(!w)return;
    w.innerHTML=b.samples.map((s,i)=>`<button type="button" class="lab-chip${i===b.cur?" on":""}${denComplete(session,s)?" done":""}" data-s="${i}">${s.label}</button>`).join("");
    w.querySelectorAll("button[data-s]").forEach(x=>{x.onclick=()=>{b.cur=+x.dataset.s;b.piece=firstOpenPiece(cur());b.guess=b.guesses[cur().label]||null;b.immersed=false;clearInputs();paintAll();};});
    const pw=q("#denPieces");if(!pw)return;
    const s=cur();
    pw.innerHTML=[0,1,2].map(i=>`<button type="button" class="lab-chip${i===(b.piece||0)?" on":""}${session.rows.some(r=>r.sample===s.label&&r.piece===i+1)?" done":""}" data-p="${i}">${T("القطعة ","Piece ")}${i+1}</button>`).join("");
    pw.querySelectorAll("button[data-p]").forEach(x=>{x.onclick=()=>{b.piece=+x.dataset.p;b.immersed=false;clearInputs();paintAll();};});
    const g=q("#denGuess");if(!g)return;
    g.innerHTML=Object.keys(LAB_DENSITY_MATS).map(k=>`<button type="button" class="lab-chip${k===b.guess?" on":""}" data-g="${k}">${LANG==="en"?LAB_DENSITY_MATS[k].en:LAB_DENSITY_MATS[k].ar}</button>`).join("");
    g.querySelectorAll("button[data-g]").forEach(x=>{x.onclick=()=>{b.guess=x.dataset.g;b.guesses[cur().label]=x.dataset.g;paintAll();};});
  };
  const paintScene=()=>{
    const bal=q("#denBal"),cy=q("#denCyl"),st=q("#denState");if(!bal||!cy||!st)return;
    const s=cur(),cp=cpiece(),pn=(b.piece||0)+1;
    const sc=q("#denScene");if(sc)sc.innerHTML=denSceneSVG(session);
    bal.innerHTML=LAB_INSTRUMENTS.balance(cp.massG);
    cy.innerHTML=LAB_INSTRUMENTS.cylinders(cp.v1,cp.v2);
    st.textContent=b.immersed?T("القطعة "+pn+" من العينة "+s.label+" على الميزان وفي أسطوانة الغمر: اقرأ الكتلة والمستويين واكتب قراءاتك الثلاث ثم سجّل القطعة، فكل قطعة تضيف نقطة إلى رسم العينة.","Piece "+pn+" of sample "+s.label+" is on the balance and in the immersion cylinder: read the mass and the two levels, type your three readings, then record the piece; every piece adds a point to the sample's graph."):T("القطعة "+pn+" من العينة "+s.label+" خارج الماء على المنصة بجانب الأسطوانة، والماء عند مستواه الابتدائي: يمكنك وزنها على الميزان الآن، لكن المس العينة أو مشبك الحامل لإنزالها على خيطها في الماء قبل قراءة المستويين وتسجيل حجمها.","Piece "+pn+" of sample "+s.label+" is out of the water on the bench beside the cylinder, and the water stands at its initial level: you can weigh it on the balance now, but tap the sample or the stand clamp to lower it on its thread into the water before you read the two levels and record its volume.");
  };
  const paintAll=()=>{paintChips();paintScene();paintDensityData(session);};
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Piece immersion toggle: the state lives on the bench object
     and survives repaints. The scene is repainted by paintScene,
     so the tap is caught by delegation on the scene container,
     which itself is never replaced. Weighing on the balance is
     independent of the state; switching samples or pieces resets
     the new piece to out of the water. */
  const toggleSample=()=>{
    b.immersed=!b.immersed;
    const s=cur(),pn=(b.piece||0)+1;
    paintScene();
    hint.textContent=b.immersed?T("أُنزلت القطعة "+pn+" من العينة "+s.label+" على خيطها في الماء: ارتفع مستوى الماء بمقدار حجمها، ويمكنك الآن قراءة المستويين وتسجيل القطعة كالمعتاد.","Piece "+pn+" of sample "+s.label+" is lowered on its thread into the water: the water level has risen by its volume, and you can now read the two levels and record the piece as usual."):T("رُفعت القطعة "+pn+" من العينة "+s.label+" من الماء إلى المنصة: عاد مستوى الماء إلى علامته الابتدائية، وتسجيل الحجم متوقف حتى تنزلها من جديد.","Piece "+pn+" of sample "+s.label+" is lifted out of the water onto the bench: the water level is back at its initial mark, and volume recording is paused until you lower it again.");
  };
  const denScWrap=q("#denScene");
  if(denScWrap)denScWrap.addEventListener("click",e=>{let n=e.target;while(n&&n.id!=="denSampleTap")n=n.parentNode;if(n)toggleSample();});
  q("#denRecord").onclick=()=>{
    const s=cur(),pn=(b.piece||0)+1;
    if(!b.immersed){hint.textContent=T("القطعة "+pn+" من العينة "+s.label+" خارج الماء: أنزلها في الماء أولًا بلمس العينة أو مشبك الحامل، فما دامت على المنصة لا يوجد مستوى بعد الغمر ولا يمكن تسجيل حجمها.","Piece "+pn+" of sample "+s.label+" is out of the water: lower it into the water first by tapping the sample or the stand clamp, because while it rests on the bench there is no after-immersion level and its volume cannot be recorded.");return;}
    const m=parseReading(q("#denInM").value),v1=parseReading(q("#denInV1").value),v2=parseReading(q("#denInV2").value);
    if(isNaN(m)||!(m>0)){hint.textContent=T("اكتب قراءة الكتلة من الميزان بالجرام أولًا.","Type the mass reading from the balance, in grams, first.");return;}
    if(isNaN(v1)||isNaN(v2)){hint.textContent=T("اكتب قراءتي مستوى الماء قبل الغمر وبعده من الأسطوانة المدرجة.","Type the water level readings before and after immersion from the graduated cylinder.");return;}
    const V=v2-v1;
    if(!(V>0)){hint.textContent=T("مستوى ما بعد الغمر يجب أن يكون أعلى من مستوى ما قبله: راجع قراءتيك.","The after-immersion level must be higher than the before level: check your two readings.");return;}
    const row={sample:s.label,piece:pn,mat:s.mat,m:m,v1:v1,v2:v2,V:V,rho:m/V};
    const ix=session.rows.findIndex(r=>r.sample===s.label&&r.piece===pn);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    const doneN=denSampleRows(session,s.label).length;
    b.immersed=false;clearInputs();
    if(doneN<3){b.piece=firstOpenPiece(s);paintAll();hint.textContent=T("سُجلت القطعة "+pn+" من العينة "+s.label+" في الجدول. انتقلت بك المنصة إلى القطعة التالية من العينة نفسها: أنزلها وازِنها واقرأ مستوييها وسجلها.","Piece "+pn+" of sample "+s.label+" recorded in the table. The bench has moved you to the next piece of the same sample: lower it in, weigh it, read its two levels and record it.");}
    else{b.gSample=s.label;paintAll();hint.textContent=b.guesses[s.label]?T("اكتملت العينة "+s.label+": قطعها الثلاث مسجلة وتقديرك محفوظ. انزل إلى رسمها في قسم الرسم والاستخراج لترى كثافة ميل خطك، ثم انتقل إلى عينة أخرى.","Sample "+s.label+" is complete: its three pieces are recorded and your guess is saved. Go down to its graph in the graph and extraction section to see the density of your line's slope, then move to another sample."):T("سُجلت قطع العينة "+s.label+" الثلاث كلها. انزل إلى قسم الرسم والاستخراج لترى رسم الكتلة مقابل الحجم وكثافة ميل خطك، ثم ارجع إلى شرائح المواد واختر تقديرك لمادة هذه العينة لتكتمل.","All three pieces of sample "+s.label+" are recorded. Go down to the graph and extraction section to see the mass against volume graph and the density of your line's slope, then come back to the material chips and choose your guess for this sample's material to complete it.");}
  };
  paintAll();
}
function paintDensityData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#denData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const order={};b.samples.forEach((s,i)=>{order[s.label]=i;});
  const sorted=rows.slice().sort((a,c)=>(order[a.sample]-order[c.sample])||(a.piece-c.piece));
  const head=`<th>${T("العينة","Sample")}</th><th>${T("القطعة","Piece")}</th><th>${T("الكتلة m (جم)","Mass m (g)")}</th><th>${T("الحجم V (مل)","Volume V (mL)")}</th><th>${T("كثافة القطعة ρ (جم/سم³)","Piece density ρ (g/cm3)")}</th><th></th>`;
  const body=sorted.map(r=>`<tr><td>${r.sample}</td><td dir="ltr">${r.piece}</td><td dir="ltr">${(+r.m).toFixed(0)}</td><td dir="ltr">${(+r.V).toFixed(0)}</td><td dir="ltr">${(+r.rho).toFixed(2)}</td><td><button class="btn ghost sm" data-i="${rows.indexOf(r)}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الرسم: الكتلة مقابل الحجم","Graph: mass against volume")}</h3>`;
  const full=b.samples.filter(s=>denSampleRows(session,s.label).length>=3);
  if(!full.length){
    html+=`<p class="small" style="margin:0">${T("أكمل قطع عينة واحدة الثلاث لتفتح رسمها: نقاط كتلتك مقابل حجمك من صفوفك أنت، وميل خطها هو كثافة العينة. أكملت حتى الآن قطع "+AR(b.samples.reduce((a,s)=>a+denSampleRows(session,s.label).length,0))+" من "+AR(15)+".","Complete all three pieces of one sample to unlock its graph: your own mass against volume points, and the slope of its line is the sample's density. So far you have completed "+b.samples.reduce((a,s)=>a+denSampleRows(session,s.label).length,0)+" pieces of 15.")}</p>`;
  }else{
    if(!b.gSample||!full.some(s=>s.label===b.gSample))b.gSample=full[full.length-1].label;
    html+=`<div class="lab-matrow" id="denGSamples">${full.map(s=>`<button type="button" class="lab-chip${s.label===b.gSample?" on":""}" data-gs="${s.label}">${T("العينة ","Sample ")}${s.label}</button>`).join("")}</div>`;
    const rs=denSampleRows(session,b.gSample).slice().sort((a,c)=>a.V-c.V);
    /* Through-origin least squares fit of the learner's own rows:
       slope = sum(m x V) / sum(V^2), the line the physics fixes,
       because a piece of zero volume has zero mass. The density of
       the sample is this slope. */
    const slope=denSlope(rs);
    if(!(slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    }else{
      const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
      let mx=0,my=0;rs.forEach(r=>{mx=Math.max(mx,r.V);my=Math.max(my,r.m);});
      const xMax=Math.max(20,Math.ceil(mx*1.15/20)*20),yMax=Math.max(50,Math.ceil(my*1.15/50)*50);
      const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
      let grid="";
      for(let i=0;i<=4;i++){
        const xv=xMax*i/4,yv=yMax*i/4;
        grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(0)}</text>`;
      }
      const pts=rs.map(r=>`<circle class="lab-pt" cx="${X(r.V).toFixed(1)}" cy="${Y(r.m).toFixed(1)}" r="4.5"/>`).join("");
      const eq="m = "+slope.toFixed(3)+" · V";
      /* The slope step made explicit, as in Experiments 3 to 5: the
         change of the fitted mass across the learner's own volume
         span, divided by that span, is the slope the extraction
         uses, and here the slope itself is the density. */
      const vSpan=rs[rs.length-1].V-rs[0].V,dMass=slope*vSpan;
      html+=`
   <p class="small" style="margin:0 0 6px">${T("رسمك من قراءاتك أنت: كتلة قطع العينة ","Your graph, from your own readings: the mass of the pieces of sample ")}${b.gSample}${T(" مقابل أحجامها، مع خط أفضل مطابقة يمر بنقطة الأصل، لأن قطعة حجمها صفر كتلتها صفر."," against their volumes, with a best fit line through the origin, because a piece of zero volume has zero mass.")}</p>
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم الكتلة مقابل الحجم مع خط أفضل مطابقة يمر بنقطة الأصل","Scatter graph of mass against volume with a best fit line through the origin")}">
     <defs><clipPath id="denClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#denClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(0).toFixed(1)}" x2="${X(xMax)}" y2="${Y(slope*xMax).toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("الحجم V (مل)","Volume V (mL)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("الكتلة m (جم)","Mass m (g)")}</text>
   </svg></div>
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("تغيّر كتلة الخط على مدى أحجامك Δm","Change of the line's mass across your volumes, Δm")}</span><b dir="ltr">${dMass.toFixed(1)} g</b></div>
     <div class="lab-xrow"><span>${T("مدى أحجام قطعك ΔV","Volume span of your pieces, ΔV")}</span><b dir="ltr">${vSpan.toFixed(1)} mL</b></div>
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δm ÷ ΔV","Slope of the best fit line = Δm ÷ ΔV")}</span><b dir="ltr">${dMass.toFixed(1)} ÷ ${vSpan.toFixed(1)} = ${slope.toFixed(3)} g/cm3</b></div>
     <div class="lab-xrow"><span>${T("كثافة العينة "+b.gSample+" من ميل خطك ρ","Density of sample "+b.gSample+" from your line's slope, ρ")}</span><b dir="ltr">${slope.toFixed(3)} g/cm3</b></div>
   </div>
   <p class="small" style="margin:6px 0 0">${T("قارن هذه الكثافة بما تعرفه عن كثافات المواد الخمس، واختر تقديرك لمادة العينة "+b.gSample+" من شرائح المواد أعلى المنصة.","Compare this density with what you know about the densities of the five materials, and choose your guess for the material of sample "+b.gSample+" from the material chips above the bench.")}</p>`;
    }
  }
  html+=`<h3 style="margin-top:14px">${T("الاستخراج","Extraction")}</h3>`;
  const completed=b.samples.filter(s=>denComplete(session,s));
  if(completed.length<4){
    html+=`<p class="small" style="margin:0">${T("أكمل "+AR(4)+" عينات على الأقل (ثلاث قطع وتقدير مادة لكل عينة) لكشف المواد الحقيقية والاستخراج. أكملت الآن "+AR(completed.length)+" من "+AR(4)+".","Complete at least 4 samples (three pieces and a material guess each) to reveal the true materials and unlock the extraction. You currently have "+completed.length+" of 4 completed.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const lines=completed.map(s=>{
      const rs=denSampleRows(session,s.label),rhoS=denSlope(rs);
      const acc=LAB_DENSITY_MATS[s.mat].rho,err=Math.abs(rhoS-acc)/acc*100,ok=b.guesses[s.label]===s.mat;
      return {s:s,rho:rhoS,acc:acc,err:err,ok:ok};
    });
    const idOk=lines.filter(l=>l.ok).length;
    const meanAcc=lines.reduce((a,l)=>a+Math.max(0,100-l.err),0)/lines.length;
    const score=Math.max(0,Math.min(100,Math.round(0.7*meanAcc+0.3*(idOk/lines.length*100))));
    const xrows=lines.map(l=>`<div class="lab-xrow"><span>${T("العينة ","Sample ")}${l.s.label}: ${T("كثافة ميلك ","your slope density ")}<b dir="ltr">${l.rho.toFixed(2)}</b> ${T("والمادة الحقيقية ","and the true material is ")}<b>${LANG==="en"?LAB_DENSITY_MATS[l.s.mat].en:LAB_DENSITY_MATS[l.s.mat].ar}</b> (${l.acc.toFixed(2)})</span><b dir="ltr">${l.err.toFixed(1)}% ${l.ok?T("· عرفتها صح","· identified"):T("· تقديرك: ","· your guess: ")+(LANG==="en"?LAB_DENSITY_MATS[b.guesses[l.s.label]].en:LAB_DENSITY_MATS[b.guesses[l.s.label]].ar)}</b></div>`).join("");
    html+=`<div class="lab-extract">${xrows}
     <div class="lab-xrow"><span>${T("نتيجة التعرف على المواد","Identification score")}</span><b dir="ltr">${idOk} / ${lines.length}</b></div>
     <div class="lab-xrow"><span>${T("متوسط دقة كثافاتك","Mean accuracy of your densities")}</span><b dir="ltr">${meanAcc.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="denFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    wrap.innerHTML=html;
    const fb=wrap.querySelector("#denFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "قست كثافة عينات مجهولة بالطريقة الرسومية: وزنت قطع كل عينة الثلاث على الميزان وقست حجم كل قطعة بالإزاحة من فرق مستويي الماء في الأسطوانة المدرجة، ثم رسمت الكتلة مقابل الحجم من صفوفك أنت وأخذت كثافة كل عينة من ميل خط أفضل مطابقة المار بنقطة الأصل. وعرفت المادة الحقيقية لـ "+idOk+" عينات من "+lines.length+" من تقديراتك المبنية على كثافات الميل، وجاء متوسط دقة كثافاتك "+meanAcc.toFixed(1)+"٪. أكبر مصادر الخطأ هنا هما قراءة أسفل المنحنى الهلالي بدقة، وأصغر تدريج الميزان البالغ 5 جم، والميل المستخرج من ثلاث قطع يوزع أثر هذه الأخطاء فتفوق دقته دقة أي قطعة منفردة.",
        "You measured the density of unknown samples by the graphical method: you weighed the three pieces of each sample on the balance and measured each piece's volume by displacement from the difference of the two water levels in the graduated cylinder, then plotted mass against volume from your own rows and took each sample's density from the slope of the best fit line through the origin. You correctly identified the true material of "+idOk+" of "+lines.length+" samples from guesses based on your slope densities, and the mean accuracy of your densities was "+meanAcc.toFixed(1)+"%. The largest error sources here are reading the bottom of the meniscus precisely and the 5 g least count of the balance, and the slope taken from three pieces spreads the effect of those errors, so its accuracy beats that of any single piece.");
      completeExp(session.exp,score,explain);
    };
  }
  wrap.querySelectorAll("button[data-gs]").forEach(x=>{x.onclick=()=>{b.gSample=x.dataset.gs;paintDensityData(session);};});
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);buildDensityBench(session);};});
}

/* ============================================================
   Exp 7: CAPILLARY RISE BENCH. Five tubes of stated radii in the
   chosen liquid, a millimetre ruler with its zero at the reservoir
   surface. The learner reads the rise in each tube by eye. Five
   rows at different radii for one liquid unlock the graph of h
   against 1/r and the extraction of gamma from its slope.
   ============================================================ */
function capSceneSVG(b){
  /* Perfection pass scene: the reading geometry is EXACTLY as built:
     PPM = 3.4 px per mm, the ruler zero (datum) at Y0 = 252 on the
     reservoir surface, ruler ticks at x = 34 running left, tube
     centres at 86 + i*56, and every column height from capRiseMm.
     What changed is the rendering only: shaded glass reservoir and
     tubes with reflections, a clamp stand holding the tubes, a
     mounted ruler plate, a bench surface, and liquid whose colour
     follows the chosen liquid. One honesty fix inside the geometry:
     the BOTTOM of each meniscus curve now sits exactly at the true
     rise level (the curve's lowest point is Y0 - h*PPM), which is
     the point the instructions tell the learner to read. The bore
     width of each tube is drawn wider for wider stated radii; the
     heights, the only read quantity, stay true.
     TOUCHES SWEEP: the tubes hang in a clamp on the stand rod and
     the clamp starts RAISED (bench state clampDown): the whole
     tube group stands 44 px higher and the clamp hardware (bar,
     collars, screw knob) 24 px higher, so the tube lower ends
     clear the reservoir surface, no liquid column or meniscus is
     drawn in any tube, and recording is refused until the learner
     taps the clamp's screw handle (tap group id capClampTap, the
     knob on the rod boss) to lower the clamp. In the lowered
     state dy and hy are both zero, so every coordinate renders
     exactly as audited; raising the clamp again hides the rises
     and pauses recording, and recorded rows are untouched. */
  const PPM=3.4,Y0=252;
  const liqG=b.liq==="ethanol"?"capLiqE":"capLiqW";
  const down=!!b.clampDown,dy=down?0:-44,hy=down?0:-24;
  let ticks="";
  for(let mm=0;mm<=60;mm++){
    const y=Y0-mm*PPM,len=mm%10===0?13:(mm%5===0?9:5);
    ticks+=`<line class="${mm%10===0?"ins-tick-l":"ins-tick"}" x1="34" y1="${y.toFixed(1)}" x2="${(34-len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(mm%10===0)ticks+=`<text class="ins-num-sm" x="17" y="${(y+3).toFixed(1)}" text-anchor="middle">${mm}</text>`;
  }
  let tubes="",collars="",chips="";
  LAB_CAP_RADII.forEach((r,i)=>{
    const cx=86+i*56,h=capRiseMm(b.liq,r),menY=Y0-h*PPM,edge=menY-2.2;
    const sel=i===b.tube;
    const iw=2.2+r*2.6,ow=iw+2.4;
    const wall=sel?`stroke="var(--amber)" stroke-width="2.4"`:`stroke="var(--muted)" stroke-width="1.6"`;
    tubes+=`${sel?`<rect x="${(cx-ow-3.5).toFixed(1)}" y="${(27+dy).toFixed(1)}" width="${(2*ow+7).toFixed(1)}" height="264" rx="5" fill="var(--amber)" opacity=".08"/>`:""}
    <rect x="${(cx-ow).toFixed(1)}" y="${(30+dy).toFixed(1)}" width="${(2*ow).toFixed(1)}" height="258" fill="url(#capGlassG)"/>
    ${down?`<rect x="${(cx-iw).toFixed(1)}" y="${edge.toFixed(1)}" width="${(2*iw).toFixed(1)}" height="${(288-edge).toFixed(1)}" fill="url(#${liqG})" opacity=".92"/>
    <path class="ins-meniscus" d="M ${(cx-iw).toFixed(1)} ${edge.toFixed(1)} Q ${cx} ${(menY+2.2).toFixed(1)} ${(cx+iw).toFixed(1)} ${edge.toFixed(1)}"/>`:""}
    <line x1="${(cx-ow).toFixed(1)}" y1="${(30+dy).toFixed(1)}" x2="${(cx-ow).toFixed(1)}" y2="${(288+dy).toFixed(1)}" ${wall}/>
    <line x1="${(cx+ow).toFixed(1)}" y1="${(30+dy).toFixed(1)}" x2="${(cx+ow).toFixed(1)}" y2="${(288+dy).toFixed(1)}" ${wall}/>
    <ellipse cx="${cx}" cy="${(30+dy).toFixed(1)}" rx="${ow.toFixed(1)}" ry="2.6" fill="none" ${wall}/>
    ${down?"":`<ellipse cx="${cx}" cy="${(288+dy).toFixed(1)}" rx="${ow.toFixed(1)}" ry="2.6" fill="none" ${wall}/>`}
    <rect x="${(cx-ow+1.3).toFixed(1)}" y="${(42+dy).toFixed(1)}" width="1.8" height="196" rx=".9" fill="#ffffff" opacity=".20"/>`;
    collars+=`<rect x="${(cx-ow-1.6).toFixed(1)}" y="${(36.4+hy).toFixed(1)}" width="${(2*ow+3.2).toFixed(1)}" height="9.2" rx="2" fill="none" stroke="var(--ink)" stroke-width="1" opacity=".5"/>`;
    chips+=`<rect x="${cx-17}" y="6" width="34" height="17" rx="8.5" fill="var(--surface)" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1.2}"/>
    <text class="ins-num-sm" x="${cx}" y="18.6" text-anchor="middle" ${sel?`style="fill:var(--amber);font-weight:700"`:""}>${r.toFixed(2)}</text>`;
  });
  return `<svg viewBox="0 0 360 330" role="img" aria-label="${down?T("أنابيب شعرية بأنصاف أقطار مختلفة تقف في سائل بجانبها مسطرة","Capillary tubes of different radii standing in a liquid, with a ruler beside them"):T("أنابيب شعرية مرفوعة في مشبك فوق سطح السائل فلا يوجد فيها صعود، وبجانبها مسطرة","Capillary tubes raised in a clamp above the liquid surface so there is no rise in them, with a ruler beside them")}">
   <defs>
    <linearGradient id="capGlassG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".34"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".07"/><stop offset="1" stop-color="#ffffff" stop-opacity=".24"/>
    </linearGradient>
    <linearGradient id="capLiqW" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgb(150,195,225)"/><stop offset="1" stop-color="rgb(84,150,205)"/>
    </linearGradient>
    <linearGradient id="capLiqE" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgb(240,219,150)"/><stop offset="1" stop-color="rgb(216,175,84)"/>
    </linearGradient>
    <linearGradient id="capMetalG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/>
    </linearGradient>
   </defs>
   <ellipse cx="190" cy="308" rx="142" ry="4.5" fill="#000" opacity=".10"/>
   <ellipse cx="38" cy="308" rx="24" ry="3.4" fill="#000" opacity=".08"/>
   <rect class="pp-bench" x="8" y="306" width="344" height="8"/>
   <rect class="pp-benchfront" x="8" y="314" width="344" height="10"/>
   <rect x="343" y="14" width="5" height="292" fill="url(#capMetalG)" stroke="var(--ink)" stroke-width=".8"/>
   <rect x="326" y="300" width="30" height="6" rx="2" fill="url(#capMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="36" y="258" width="5" height="48" fill="url(#capMetalG)"/>
   <rect x="24" y="300" width="30" height="6" rx="2" fill="url(#capMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <rect class="ins-plate" x="4" y="36" width="37" height="222" rx="3"/>
   <rect class="pp-shade" x="6" y="38" width="7" height="218" rx="3"/>
   <rect class="pp-shade-d" x="33" y="38" width="6" height="218" rx="3"/>
   ${ticks}
   <text class="ins-lc" x="20" y="28" text-anchor="middle">mm</text>
   <path d="M56 ${Y0} Q 190 ${(Y0+5).toFixed(1)} 324 ${Y0} L324 290 Q324 302 312 302 L68 302 Q56 302 56 290 Z" fill="url(#${liqG})" opacity=".55"/>
   <path class="ins-glass" d="M52 234 L52 292 Q52 306 66 306 L314 306 Q328 306 328 292 L328 234"/>
   <path d="M52 234 Q190 241 328 234" fill="none" stroke="var(--muted)" stroke-width="2"/>
   <path d="M56 ${Y0} Q 190 ${(Y0+5).toFixed(1)} 324 ${Y0} L324 290 Q324 302 312 302 L68 302 Q56 302 56 290 Z" fill="url(#${liqG})" opacity=".30"/>
   <path class="ins-meniscus" d="M56 ${Y0} Q 190 ${(Y0+5).toFixed(1)} 324 ${Y0}"/>
   <circle cx="92" cy="${Y0+24}" r="2.1" fill="#ffffff" opacity=".5"/>
   <circle cx="238" cy="${Y0+34}" r="1.6" fill="#ffffff" opacity=".45"/>
   <circle cx="150" cy="${Y0+40}" r="1.3" fill="#ffffff" opacity=".4"/>
   <rect class="pp-glass" x="62" y="244" width="8" height="50" rx="4"/>
   <rect class="pp-glass" x="308" y="248" width="4" height="38" rx="2"/>
   <line class="ins-datum" x1="40" y1="${Y0}" x2="328" y2="${Y0}" opacity=".5"/>
   ${tubes}
   <rect x="52" y="${(38+hy).toFixed(1)}" width="291" height="6" rx="3" fill="url(#capMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <circle cx="345.5" cy="${(41+hy).toFixed(1)}" r="6.5" fill="url(#capMetalG)" stroke="var(--ink)" stroke-width="1.1"/>
   <g transform="rotate(${down?90:0} 345.5 ${(41+hy).toFixed(1)})"><line x1="340.3" y1="${(41+hy).toFixed(1)}" x2="350.7" y2="${(41+hy).toFixed(1)}" stroke="var(--ink)" stroke-width="1.7" stroke-linecap="round"/></g>
   <circle cx="345.5" cy="${(41+hy).toFixed(1)}" r="1.7" fill="var(--surface2)" stroke="var(--ink)" stroke-width=".8"/>
   ${collars}
   ${chips}
   <text class="ins-num-sm" transform="rotate(-90 336 150)" x="336" y="150" text-anchor="middle" style="font-size:8.5px">${T("برغي المشبك","clamp screw")}</text>
   <g id="capClampTap" role="button" aria-label="${down?T("يد برغي المشبك: المشبك منخفض والأنابيب في السائل، المس اليد لرفع المشبك من جديد","The clamp screw handle: the clamp is lowered and the tubes are in the liquid, tap the handle to raise the clamp again"):T("يد برغي المشبك: المشبك مرفوع والأنابيب خارج السائل، المس اليد لإنزال الأنابيب في السائل","The clamp screw handle: the clamp is raised and the tubes are out of the liquid, tap the handle to lower the tubes into the liquid")}" style="cursor:pointer">
    <rect x="322" y="${(26+hy).toFixed(1)}" width="38" height="30" fill="#ffffff" opacity="0"/>
    <circle cx="345.5" cy="${(41+hy).toFixed(1)}" r="16" fill="#ffffff" opacity="0"/>
   </g>
  </svg>`;
}
function buildCapBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.clampDown===undefined)b.clampDown=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("السائل:","Liquid:")}</p>
   <div class="lab-matrow" id="capLiqs"></div>
   <p class="small" id="capState" style="margin:0 0 6px"></p>
   <div class="lab-scene" id="capScene" dir="ltr" style="margin:0 auto;max-width:520px"></div>
   <p class="small" style="margin:8px 0 6px">${T("الأنبوب (نصف القطر المعلن r بالمليمتر):","Tube (stated radius r in millimetres):")}</p>
   <div class="lab-matrow" id="capTubes"></div>
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" for="capInH">${T("قراءة المسطرة: ارتفاع الصعود h","Ruler reading: rise height h")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="capInH" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
   </div>
   <button class="btn amber block" id="capRecord" style="margin-top:12px;min-height:52px">${T("تسجيل الصف","Record row")}</button>
   <p class="small lab-hint" id="capHint"></p>
   <div id="capData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#capHint");
  const paintChips=()=>{
    const w=q("#capLiqs");if(!w)return;
    w.innerHTML=Object.keys(LAB_CAP_LIQUIDS).map(k=>`<button type="button" class="lab-chip${k===b.liq?" on":""}" data-liq="${k}">${LANG==="en"?LAB_CAP_LIQUIDS[k].en:LAB_CAP_LIQUIDS[k].ar}</button>`).join("");
    w.querySelectorAll("button[data-liq]").forEach(x=>{x.onclick=()=>{b.liq=x.dataset.liq;const inp=q("#capInH");if(inp)inp.value="";paintAll();};});
    const tw=q("#capTubes");if(!tw)return;
    tw.innerHTML=LAB_CAP_RADII.map((r,i)=>`<button type="button" class="lab-chip${i===b.tube?" on":""}${session.rows.some(rw=>rw.liq===b.liq&&rw.r===r)?" done":""}" data-t="${i}">${r.toFixed(2)}</button>`).join("");
    tw.querySelectorAll("button[data-t]").forEach(x=>{x.onclick=()=>{b.tube=+x.dataset.t;const inp=q("#capInH");if(inp)inp.value="";paintAll();};});
  };
  const paintScene=()=>{
    const sc=q("#capScene"),st=q("#capState");if(!sc||!st)return;
    sc.innerHTML=capSceneSVG(b);
    const L=LAB_CAP_LIQUIDS[b.liq];
    const doneN=new Set(session.rows.filter(r=>r.liq===b.liq).map(r=>r.r)).size;
    st.innerHTML=T("السائل: ","Liquid: ")+"<b>"+(LANG==="en"?L.en:L.ar)+"</b>"+T(" · كثافته المعلنة "," · its stated density ")+"<b dir=\"ltr\">ρ = "+L.rho+" kg/m³</b>"+T(" · الأنبوب المختار نصف قطره "," · the selected tube has radius ")+"<b dir=\"ltr\">r = "+LAB_CAP_RADII[b.tube].toFixed(2)+" mm</b>"+T(" · المشبك: "," · clamp: ")+(b.clampDown?T("منخفض، والأنابيب في السائل","lowered, the tubes are in the liquid"):T("مرفوع، والأنابيب خارج السائل","raised, the tubes are out of the liquid"))+T(" · سجلت "+AR(doneN)+" من "+AR(5)+" أنابيب لهذا السائل"," · recorded "+doneN+" of 5 tubes for this liquid");
  };
  const paintAll=()=>{paintChips();paintScene();paintCapData(session);};
  /* Clamp toggle: the state lives on the bench object and survives
     repaints. The scene is repainted by paintScene, so the tap is
     caught by delegation on the scene container, which itself is
     never replaced. Raising the clamp never touches recorded rows. */
  const toggleClamp=()=>{
    b.clampDown=!b.clampDown;
    paintScene();
    hint.textContent=b.clampDown?T("أُنزل المشبك: دخلت أطراف الأنابيب في السائل وظهر الصعود الشعري في كل أنبوب، ويمكنك القراءة والتسجيل كالمعتاد.","The clamp is lowered: the tube ends are in the liquid and the capillary rise has appeared in every tube, and you can read and record as usual."):T("رُفع المشبك: خرجت أطراف الأنابيب من السائل واختفى الصعود، والتسجيل متوقف حتى تنزل المشبك من جديد.","The clamp is raised: the tube ends are out of the liquid and the rises have vanished, and recording is paused until you lower the clamp again.");
  };
  const capScWrap=q("#capScene");
  if(capScWrap)capScWrap.addEventListener("click",e=>{let n=e.target;while(n&&n.id!=="capClampTap")n=n.parentNode;if(n)toggleClamp();});
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#capRecord").onclick=()=>{
    if(!b.clampDown){hint.textContent=T("المشبك مرفوع والأنابيب خارج السائل: أنزلها أولًا بلمس يد برغي المشبك على الحامل، فما دامت الأطراف فوق السطح فلا يوجد صعود شعري يمكن قراءته ولا يمكن تسجيل أي صف.","The clamp is raised and the tubes are out of the liquid: lower them first by tapping the clamp's screw handle on the stand, because while the ends sit above the surface there is no capillary rise to read and no row can be recorded.");return;}
    const h=parseReading(q("#capInH").value);
    if(isNaN(h)||!(h>0)){hint.textContent=T("اكتب قراءة ارتفاع الصعود من المسطرة بالملليمتر أولًا.","Type the rise height reading from the ruler, in millimetres, first.");return;}
    const r=LAB_CAP_RADII[b.tube];
    const row={liq:b.liq,r:r,h:h,inv:1/r};
    const ix=session.rows.findIndex(rw=>rw.liq===row.liq&&rw.r===row.r);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    const inp=q("#capInH");if(inp)inp.value="";
    paintAll();
    hint.textContent=T("سُجل الصف في الجدول. اختر الأنبوب التالي واقرأ ارتفاعه.","Row recorded in the table. Choose the next tube and read its height.");
  };
  paintAll();
}
function paintCapData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#capData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const head=`<th>${T("السائل","Liquid")}</th><th>${T("نصف القطر r (مم)","Radius r (mm)")}</th><th>${T("الارتفاع h (مم)","Height h (mm)")}</th><th dir="ltr">1/r (mm⁻¹)</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td>${LANG==="en"?LAB_CAP_LIQUIDS[r.liq].en:LAB_CAP_LIQUIDS[r.liq].ar}</td><td dir="ltr">${(+r.r).toFixed(2)}</td><td dir="ltr">${(+r.h).toFixed(1)}</td><td dir="ltr">${(+r.inv).toFixed(3)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  const liqs=Object.keys(LAB_CAP_LIQUIDS).filter(lk=>rows.some(r=>r.liq===lk));
  if(!b.gLiq||liqs.indexOf(b.gLiq)<0){
    let best=liqs[0],bn=0;
    liqs.forEach(lk=>{const c=new Set(rows.filter(r=>r.liq===lk).map(r=>r.r)).size;if(c>bn){bn=c;best=lk;}});
    b.gLiq=best;
  }
  html+=`<div class="lab-matrow" id="capGLiqs">${liqs.map(lk=>`<button type="button" class="lab-chip${lk===b.gLiq?" on":""}" data-gliq="${lk}">${LANG==="en"?LAB_CAP_LIQUIDS[lk].en:LAB_CAP_LIQUIDS[lk].ar} (${new Set(rows.filter(r=>r.liq===lk).map(r=>r.r)).size})</button>`).join("")}</div>`;
  const rs=rows.filter(r=>r.liq===b.gLiq);
  const distinct=new Set(rs.map(r=>r.r)).size;
  if(distinct<5){
    html+=`<p class="small" style="margin:0">${T("سجّل صفوفًا عند "+AR(5)+" أنصاف أقطار مختلفة لسائل واحد لفتح الرسم والاستخراج. سائلك المختار له الآن "+AR(distinct)+" من "+AR(5)+".","Record rows at 5 different radii for one liquid to unlock the graph and extraction. Your selected liquid currently has "+distinct+" of 5.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const frs=rs.map(r=>({x:r.inv,y:r.h}));
    const fit=labFit(frs,"x","y");
    if(!fit||!(fit.slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const slope=fit.slope,inter=fit.inter,L=LAB_CAP_LIQUIDS[b.gLiq];
      const gamma=slope*1e-6*L.rho*9.81/2,acc=L.gamma;
      /* The slope step made explicit, as in Experiments 2 to 6:
         the change of the fitted line's rise across the learner's
         own reciprocal radius span, divided by that span, is the
         slope the extraction uses, and gamma follows from that
         slope with the stated density and g = 9.81. */
      const xs=frs.map(p=>p.x),xLo=Math.min.apply(null,xs),xHi=Math.max.apply(null,xs);
      const dInv=xHi-xLo,dH=slope*dInv;
      const pctErr=Math.abs(gamma-acc)/acc*100;
      const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
      let mx=0,my=0;frs.forEach(r=>{mx=Math.max(mx,r.x);my=Math.max(my,r.y);});
      const xMax=Math.max(1,Math.ceil(mx*1.15*2)/2),yMax=Math.max(10,Math.ceil(my*1.15/5)*5);
      const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
      let grid="";
      for(let i=0;i<=4;i++){
        const xv=xMax*i/4,yv=yMax*i/4;
        grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(1)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(0)}</text>`;
      }
      const pts=frs.map(r=>`<circle class="lab-pt" cx="${X(r.x).toFixed(1)}" cy="${Y(r.y).toFixed(1)}" r="4.5"/>`).join("");
      const eq="h = "+slope.toFixed(2)+" · (1/r) "+(inter<0?"-":"+")+" "+Math.abs(inter).toFixed(2);
      html+=`
   <p class="small" style="margin:0 0 6px">${T("رسمك من قراءاتك أنت: ارتفاع الصعود h مقابل مقلوب نصف القطر 1/r لصفوف ","Your graph, from your own readings: the rise height h against the reciprocal radius 1/r for your ")}${LANG==="en"?L.en:L.ar}${T("، مع خط أفضل مطابقة بالمربعات الصغرى."," rows, with a least squares best fit line.")}</p>
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم ارتفاع الصعود مقابل مقلوب نصف القطر مع خط أفضل مطابقة","Scatter graph of rise height against the reciprocal of the radius with the best fit line")}">
     <defs><clipPath id="capClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#capClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(inter).toFixed(1)}" x2="${X(xMax)}" y2="${Y(inter+slope*xMax).toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">1/r (mm⁻¹)</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("ارتفاع الصعود h (مم)","Rise height h (mm)")}</text>
   </svg></div>
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("تغيّر ارتفاع خطك على مدى مقلوبات أنصاف أقطارك Δh","Change of your line's rise across your reciprocal radii, Δh")}</span><b dir="ltr">${dH.toFixed(2)} mm</b></div>
     <div class="lab-xrow"><span>${T("مدى مقلوبات أنصاف أقطارك Δ(1/r)","Span of your reciprocal radii, Δ(1/r)")}</span><b dir="ltr">${dInv.toFixed(3)} mm⁻¹</b></div>
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δh ÷ Δ(1/r)","Slope of the best fit line = Δh ÷ Δ(1/r)")}</span><b dir="ltr">${dH.toFixed(2)} ÷ ${dInv.toFixed(3)} = ${slope.toFixed(2)} mm²</b></div>
     <div class="lab-xrow"><span>${T("التوتر السطحي γ الذي استخرجته","Your extracted surface tension γ")}</span><b dir="ltr">${gamma.toFixed(4)} N/m</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">γ = slope × ρ × g / 2 = ${slope.toFixed(2)}×10⁻⁶ m² × ${L.rho} kg/m³ × 9.81 m/s² / 2</p>
     <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${acc.toFixed(4)} N/m</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="capFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#capFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const ln=LANG==="en"?L.en:L.ar;
        const explain=T(
          "رسمت ارتفاع الصعود h مقابل مقلوب نصف القطر 1/r من قراءاتك أنت على المسطرة، فجاء ميل خط أفضل مطابقة "+slope.toFixed(2)+" مم². ولأن الميل يساوي 2γ مقسومة على (ρg) وكثافة "+ln+" المعلنة تساوي "+L.rho+" كجم/م³، استخرجت التوتر السطحي مساويًا "+gamma.toFixed(4)+" نيوتن/م، مقابل القيمة المقبولة "+acc.toFixed(4)+" نيوتن/م، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. دقة قراءة أسفل المنحنى الهلالي لكل عمود، واستخدام الأنابيب الخمسة كلها بأنصاف أقطارها المختلفة، هما ما يجعلان الميل المستخرج دقيقًا.",
          "You plotted the rise height h against the reciprocal of the radius, 1/r, from your own ruler readings, and the slope of the best fit line came out as "+slope.toFixed(2)+" mm². Because the slope equals 2 gamma divided by (rho g), and the stated density of "+ln+" is "+L.rho+" kg/m3, you extracted the surface tension as "+gamma.toFixed(4)+" N/m, against the accepted value of "+acc.toFixed(4)+" N/m, a percentage error of "+pctErr.toFixed(1)+"%. Reading the bottom of the meniscus of every column precisely, and using all five tubes at their different radii, are what make the extracted slope accurate.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-gliq]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq;paintCapData(session);};});
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintCapData(session);buildCapBench(session);};});
}
/* ============================================================
   Exp 8: STOKES FALLING BALL BENCH. The ball falls in real time
   at its terminal velocity from the moment it is dropped: an
   entry zone of 0.10 m above the upper mark, then the stated
   0.40 m timing zone between the marks, then a short run to the
   bottom. The stopwatch is the learner's own, so their reaction
   time at the two marks is a genuine part of every row. Each row
   takes the radius from the learner's micrometer reading of the
   diameter and the velocity from the stated distance over their
   measured time.
   PERFECTION PASS ACCURACY AUDIT (exhaustive: the generatable
   space is deterministic, one oil of accepted viscosity 0.68
   Pa s x the 4 fixed stated ball diameters, and the extraction
   needs all 4 balls, so exactly one perfect session exists):
   the micrometer least count is 0.01 mm and every stated
   diameter (2.5, 3.0, 4.0, 5.0 mm) sits exactly on a graduation,
   so a perfect learner's diameter and radius readings are exact.
   The one granularity that bites is the stopwatch display,
   truncated to centiseconds: the true falls over the stated
   0.40 m take 11.68, 8.11, 4.56 and 2.92 s, the displayed times
   floor to 11.67, 8.10, 4.56 and 2.91 s, and because each row's
   viscosity is proportional to its timed t, the row errors are
   0.05, 0.10, 0.02 and 0.31 percent, worst on the fastest fall
   (the 5.0 mm ball), and the extracted mean viscosity error is
   0.12 percent. Cross-checked adversarially: a full centisecond
   of timing error on the fastest fall costs 0.34 percent, and a
   half least count diameter misread (beyond a perfect reading)
   costs at most 0.85 percent on the smallest ball. The Reynolds
   numbers of the four falls run 0.12 to 0.97, inside the Stokes
   regime the bench states. No record gate or generator
   constraint is needed: the worst perfect learner error, 0.31
   percent on a single row and 0.12 percent on the extracted
   mean, sits well inside the 3.5 percent calibration rule, and
   a valid session exists for the one generatable combination
   (all four balls, every fall several real seconds long).
   DEEPENING ROUND (fresh error hunt, re-audited from zero):
   the constants were re-checked (castor oil rho 961 kg/m3 and
   accepted eta 0.68 Pa s, steel rho 7800 kg/m3, g = 9.81 in the
   model, in every row and in the extraction alike); the true
   falls recompute to 11.68, 8.11, 4.56 and 2.92 s and the
   Reynolds numbers rhoOil v d / eta to 0.12, 0.21, 0.50 and
   0.97, inside the Stokes regime; every displayed number reads
   the one LAB_VISC object (the ball chips, the micrometer, the
   scene ball and the fall animation all take ballsD, the stated
   L on the bench, in the scene dimension and in every row is
   fallM, and the two densities printed on the bench are the
   rhoOil and rhoSteel the formulas use), so the displayed
   number is the used number in every ball and state; the cap
   refuses Drop while on, toggling it mid-fall leaves fallT0 and
   the falling flag untouched so the fall finishes, and recorded
   rows are never disturbed. Two small defects were found and
   fixed: the Drop control could be pressed again mid-fall,
   silently restarting the fall and resetting the stopwatch
   (it is now refused with a bench note until the fall ends),
   and the instructions called the stated diameter "rough"
   although the chips and the micrometer state it exactly (the
   word is gone in both languages). The learning shape is now
   the graphical one of Experiments 2 to 7: the table gains the
   r squared column, the graph plots the learner's own terminal
   velocity against the squared radius with a best fit line
   through the origin, and the viscosity comes from the slope
   of that fit with the slope step shown explicitly (the change
   of the line's velocity across the squared radius span,
   divided by that span, is the slope, and eta follows from it
   with the two densities and g = 9.81 printed). Re-audit of
   the slope extraction at real granularity (exact diameters,
   stopwatch times truncated to centiseconds: 11.67, 8.10, 4.56
   and 2.91 s): the through origin slope is 0.021971 (m/s)/mm2
   and the extracted eta is 0.6786 Pa s, an error of 0.21
   percent; a free intercept fit would give 0.37 percent, and
   the worst single row stays 0.31 percent, all inside the 3.5
   percent rule; an adversarial plus or minus one centisecond
   on every fall moves the slope eta by at most 0.49 percent.
   The score keeps its form (100 minus the percentage error)
   with the error now taken from the slope viscosity, the one
   change the new extraction forces. The reading geometry
   (PPM 620, Y0 58, marks at entryM and fallM), the micrometer
   and stopwatch least counts and the cap behaviour are
   untouched. */
/* Viscosity bench scene (perfection pass): the reading geometry
   is EXACTLY as built: PPM = 620 px per metre, the oil surface at
   Y0 = 58, the timing marks at Y0 + 0.10 m and a further 0.40 m
   down, the ball centre on x = 180 moving only through the
   #viscBall transform the animation loop rewrites, and the drawn
   ball radius br = max(4, d x 1.7) unchanged, so the instant the
   ball's centre crosses each mark line is the same instant as
   before. What changed is the rendering only: a clamped glass
   cylinder with rim, reflections and a rounded base standing in
   a steel base plate on the bench, castor oil with a golden
   depth gradient, a surface meniscus and a tint pass over the
   ball so it reads as immersed, red timing bands centred on the
   exact mark lines with their labels and the 0.40 m dimension,
   the ball as a shaded steel ball bearing with a specular
   highlight, and two spare balls resting on the bench. The
   micrometer and stopwatch are the shared kit instruments,
   untouched.
   TOUCHES SWEEP: the cylinder carries a cap on its rim (bench
   state capped, drawn last in the scene in the same steel style).
   The bench starts with the cap ON: the cap covers the rim and
   the Drop control is refused with a bench note, so no fall or
   timing can start. Tapping the cap (tap group id viscCapTap)
   sets it down on the bench at the left of the base plate, and
   tapping it there puts it back on the rim. A ball already
   falling finishes its fall, and recorded rows are untouched.
   The oil surface, the timing marks, the ball centre x = 180,
   PPM and Y0 are exactly as audited in both cap states. */
function viscSceneSVG(b){
  const PPM=620,Y0=58;
  const yTop=Y0+LAB_VISC.entryM*PPM,yBot=yTop+LAB_VISC.fallM*PPM,yEnd=Y0+0.58*PPM;
  const d=LAB_VISC.ballsD[b.ball],br=Math.max(4,d*1.7);
  const by=Y0+b.ballPos*PPM;
  const oilBot=(yEnd+8).toFixed(0);
  return `<svg viewBox="0 0 360 448" role="img" aria-label="${T("أسطوانة طويلة من زيت الخروع تسقط فيها كرة صلب بين علامتين","A tall cylinder of castor oil with a steel ball falling between two marks")}">
   <defs>
    <linearGradient id="viscOilG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f2d47e"/><stop offset=".45" stop-color="#e7b84e"/><stop offset="1" stop-color="#cf8f22"/>
    </linearGradient>
    <radialGradient id="viscBallG" cx=".35" cy=".3" r=".95">
      <stop offset="0" stop-color="#f7f9fa"/><stop offset=".35" stop-color="#c3cbd1"/><stop offset=".72" stop-color="#79838b"/><stop offset="1" stop-color="#454d53"/>
    </radialGradient>
    <linearGradient id="viscSteelG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9cfd4"/><stop offset="1" stop-color="#78828a"/>
    </linearGradient>
   </defs>
   <ellipse cx="180" cy="437" rx="86" ry="4.5" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="436" width="344" height="6"/>
   <rect class="pp-benchfront" x="8" y="442" width="344" height="6"/>
   <rect x="109" y="30" width="6" height="406" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="109" y="47" width="24" height="7" rx="3" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1"/>
   <circle cx="112" cy="50.5" r="3.6" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>
   <rect x="106" y="428" width="148" height="9" rx="3" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1.1"/>
   <path d="M132 ${Y0} L132 ${(yEnd-2).toFixed(0)} Q132 ${oilBot} 144 ${oilBot} L216 ${oilBot} Q228 ${oilBot} 228 ${(yEnd-2).toFixed(0)} L228 ${Y0} Z" fill="url(#viscOilG)" opacity=".52"/>
   <rect x="132" y="${Y0}" width="96" height="${(yTop-Y0).toFixed(0)}" fill="#ffffff" opacity=".10"/>
   <ellipse cx="180" cy="${Y0}" rx="46" ry="4.5" fill="#f8e3a1" opacity=".75"/>
   <path d="M134 ${Y0} Q180 ${(Y0+5).toFixed(0)} 226 ${Y0}" fill="none" stroke="#b97e14" stroke-width="1.2" opacity=".7"/>
   <circle cx="140" cy="${(yBot+34).toFixed(0)}" r="2" fill="#ffffff" opacity=".5"/>
   <circle cx="222" cy="${(yTop+52).toFixed(0)}" r="1.6" fill="#ffffff" opacity=".45"/>
   <circle cx="143" cy="${(yTop+120).toFixed(0)}" r="1.3" fill="#ffffff" opacity=".4"/>
   <g id="viscBall" transform="translate(180 ${by.toFixed(1)})"><circle r="${br.toFixed(1)}" fill="url(#viscBallG)" stroke="#3c4349" stroke-width="1.1"/><circle cx="${(-br*0.34).toFixed(1)}" cy="${(-br*0.38).toFixed(1)}" r="${(br*0.30).toFixed(1)}" fill="#ffffff" opacity=".85"/><circle cx="${(br*0.30).toFixed(1)}" cy="${(br*0.34).toFixed(1)}" r="${(br*0.16).toFixed(1)}" fill="#ffffff" opacity=".18"/></g>
   <path d="M132 ${Y0} L132 ${(yEnd-2).toFixed(0)} Q132 ${oilBot} 144 ${oilBot} L216 ${oilBot} Q228 ${oilBot} 228 ${(yEnd-2).toFixed(0)} L228 ${Y0} Z" fill="url(#viscOilG)" opacity=".16"/>
   <rect x="120" y="${(yTop-3).toFixed(0)}" width="120" height="6" fill="var(--red)" opacity=".55"/>
   <rect x="120" y="${(yBot-3).toFixed(0)}" width="120" height="6" fill="var(--red)" opacity=".55"/>
   <path class="ins-glass" d="M128 ${Y0-14} L128 ${yEnd.toFixed(0)} Q128 ${(yEnd+12).toFixed(0)} 142 ${(yEnd+12).toFixed(0)} L218 ${(yEnd+12).toFixed(0)} Q232 ${(yEnd+12).toFixed(0)} 232 ${yEnd.toFixed(0)} L232 ${Y0-14}"/>
   <ellipse cx="180" cy="${Y0-14}" rx="52" ry="5.5" fill="var(--surface)" fill-opacity=".35" stroke="var(--muted)" stroke-width="1.6"/>
   <rect class="pp-glass" x="136" y="62" width="7" height="${(yEnd-96).toFixed(0)}" rx="3.5"/>
   <rect class="pp-glass" x="219" y="76" width="4" height="150" rx="2"/>
   <line class="ins-datum" x1="112" y1="${yTop.toFixed(0)}" x2="248" y2="${yTop.toFixed(0)}" style="stroke:var(--red);stroke-width:2"/>
   <line class="ins-datum" x1="112" y1="${yBot.toFixed(0)}" x2="248" y2="${yBot.toFixed(0)}" style="stroke:var(--red);stroke-width:2"/>
   <text class="ins-num-sm" x="254" y="${(yTop+3).toFixed(0)}">${T("العلامة العليا","Upper mark")}</text>
   <text class="ins-num-sm" x="254" y="${(yBot+3).toFixed(0)}">${T("العلامة السفلى","Lower mark")}</text>
   <text class="ins-num-sm" x="60" y="${(((yTop+yBot)/2)+3).toFixed(0)}">0.40 m</text>
   <line class="ins-datum" x1="100" y1="${yTop.toFixed(0)}" x2="100" y2="${yBot.toFixed(0)}" opacity=".6"/>
   <line class="ins-datum" x1="95" y1="${yTop.toFixed(0)}" x2="105" y2="${yTop.toFixed(0)}" opacity=".6"/>
   <line class="ins-datum" x1="95" y1="${yBot.toFixed(0)}" x2="105" y2="${yBot.toFixed(0)}" opacity=".6"/>
   <g><circle cx="294" cy="429" r="7" fill="url(#viscBallG)" stroke="#3c4349" stroke-width="1"/><circle cx="291.6" cy="426.4" r="2.1" fill="#ffffff" opacity=".85"/><circle cx="313" cy="431" r="5" fill="url(#viscBallG)" stroke="#3c4349" stroke-width="1"/><circle cx="311.3" cy="429.1" r="1.5" fill="#ffffff" opacity=".85"/></g>
   ${b.capped!==false?`<g id="viscCapTap" role="button" aria-label="${T("غطاء الأسطوانة على حافتها: المس الغطاء لرفعه ووضعه على المنصة بجانب الأسطوانة","The cylinder cap on its rim: tap the cap to lift it off and set it down on the bench beside the cylinder")}" style="cursor:pointer">
    <rect x="130" y="38" width="100" height="14" rx="3" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <ellipse cx="180" cy="38" rx="50" ry="6" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <rect x="172" y="25" width="16" height="7" rx="2.5" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1"/>
    <circle cx="180" cy="21" r="6" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <circle cx="177.8" cy="18.8" r="1.8" fill="#ffffff" opacity=".8"/>
    <line x1="136" y1="45" x2="224" y2="45" stroke="#ffffff" stroke-width="1.4" opacity=".35"/>
    <rect x="116" y="8" width="128" height="48" fill="#ffffff" opacity="0"/>
   </g>`:`<g id="viscCapTap" role="button" aria-label="${T("غطاء الأسطوانة على المنصة بجانبها: المس الغطاء لإعادته إلى حافة الأسطوانة","The cylinder cap on the bench beside the cylinder: tap the cap to put it back on the cylinder rim")}" style="cursor:pointer">
    <rect x="8" y="422" width="100" height="14" rx="3" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <ellipse cx="58" cy="422" rx="50" ry="6" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <rect x="50" y="409" width="16" height="7" rx="2.5" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1"/>
    <circle cx="58" cy="405" r="6" fill="url(#viscSteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <circle cx="55.8" cy="402.8" r="1.8" fill="#ffffff" opacity=".8"/>
    <line x1="14" y1="429" x2="102" y2="429" stroke="#ffffff" stroke-width="1.4" opacity=".35"/>
    <rect x="0" y="392" width="116" height="46" fill="#ffffff" opacity="0"/>
   </g>`}
  </svg>`;
}
function buildViscBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.capped===undefined)b.capped=true;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatch();
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 4px">${T("زيت الخروع: كثافته المعلنة ","Castor oil: its stated density ")}<b dir="ltr">ρo = ${LAB_VISC.rhoOil} kg/m³</b>${T(" · كثافة الصلب المعلنة "," · stated steel density ")}<b dir="ltr">ρs = ${LAB_VISC.rhoSteel} kg/m³</b></p>
   <p class="small" style="margin:0 0 10px">${T("مسافة السقوط بين العلامتين ","Fall distance between the marks ")}<b dir="ltr">L = ${LAB_VISC.fallM.toFixed(2)} m</b>${T("، والمنطقة فوق العلامة العليا هي منطقة الدخول ولا تُوقّت."," and the region above the upper mark is the entry zone and is not timed.")}</p>
   <p class="small" style="margin:0 0 6px">${T("الكرة (قطرها التقريبي المعلن):","Ball (its roughly stated diameter):")}</p>
   <div class="lab-matrow" id="viscBalls"></div>
   <div class="lab-duo">
     <div id="viscScene"></div>
     <div>
       <div id="viscMicro"></div>
       <button class="btn primary block" id="viscDrop" style="margin-top:8px;min-height:52px">${T("إسقاط الكرة","Drop the ball")}</button>
       <div id="viscSw" style="margin-top:10px"></div>
     </div>
   </div>
   <p class="small" id="viscState" style="margin-top:8px"></p>
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" for="viscInD">${T("قراءة الميكرومتر: قطر الكرة d","Micrometer reading: ball diameter d")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="viscInD" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="viscInT">${T("قراءة ساعة الإيقاف: زمن السقوط t","Stopwatch reading: fall time t")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="viscInT" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">s</span></div></div>
   </div>
   <button class="btn amber block" id="viscRecord" style="margin-top:12px;min-height:52px">${T("تسجيل الصف","Record row")}</button>
   <p class="small lab-hint" id="viscHint"></p>
   <div id="viscData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#viscHint");
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  if(session.sw)q("#viscSw").appendChild(session.sw.el);
  const paintChips=()=>{
    const w=q("#viscBalls");if(!w)return;
    w.innerHTML=LAB_VISC.ballsD.map((d,i)=>`<button type="button" class="lab-chip${i===b.ball?" on":""}${session.rows.some(r=>r.ball===i)?" done":""}" data-b="${i}">${d.toFixed(1)} mm</button>`).join("");
    w.querySelectorAll("button[data-b]").forEach(x=>{x.onclick=()=>{if(b.falling)return;b.ball=+x.dataset.b;b.ballPos=0;const inp=q("#viscInD");if(inp)inp.value="";paintAll();};});
  };
  const paintScene=()=>{
    const sc=q("#viscScene"),mi=q("#viscMicro"),st=q("#viscState");if(!sc||!mi||!st)return;
    sc.innerHTML=viscSceneSVG(b);
    mi.innerHTML=LAB_INSTRUMENTS.micrometer(LAB_VISC.ballsD[b.ball]);
    if(b.falling)st.textContent=T("الكرة تهبط: شغّل ساعة الإيقاف لحظة عبورها العلامة العليا وأوقفها لحظة عبورها العلامة السفلى.","The ball is sinking: start the stopwatch at the instant it crosses the upper mark and stop it at the instant it crosses the lower mark.");
    else if(b.ballPos>0)st.textContent=T("وصلت الكرة إلى القاع: اكتب قراءة الميكرومتر والزمن الذي قرأته على الساعة، ثم سجّل الصف، أو أسقط الكرة من جديد.","The ball has reached the bottom: type the micrometer reading and the time you read on the stopwatch, then record the row, or drop the ball again.");
    else st.textContent=T("اقرأ قطر الكرة على الميكرومتر أولًا، ثم أسقط الكرة ووقّت سقوطها بين العلامتين بساعة الإيقاف وبضغطاتك.","Read the ball diameter on the micrometer first, then drop the ball and time its fall between the marks with the stopwatch, with your own taps.");
    st.textContent+=T(" · الغطاء: "," · cap: ")+(b.capped?T("على حافة الأسطوانة، المسه لرفعه","on the cylinder rim, tap it to lift it off"):T("على المنصة بجانب الأسطوانة","on the bench beside the cylinder"));
    st.textContent+=T(" · الكرات المسجلة: "," · balls recorded: ")+session.rows.length+" / 4";
  };
  const paintAll=()=>{paintChips();paintScene();paintViscData(session);};
  /* Cylinder cap toggle: the state lives on the bench object and
     survives repaints. The scene is repainted by paintScene, so
     the tap is caught by delegation on the scene container, which
     itself is never replaced. Putting the cap back on never
     disturbs a fall already running or any recorded row. */
  const toggleCap=()=>{
    b.capped=!b.capped;
    paintScene();
    hint.textContent=b.capped?T("أُعيد الغطاء إلى حافة الأسطوانة: إسقاط الكرة متوقف حتى ترفعه من جديد بلمسه.","The cap is back on the cylinder rim: dropping the ball is paused until you lift it off again by tapping it."):T("رُفع الغطاء عن الأسطوانة ووُضع على المنصة بجانبها: يمكنك الآن إسقاط الكرة والتوقيت والتسجيل كالمعتاد.","The cap is lifted off the cylinder and set on the bench beside it: you can now drop the ball, time it and record as usual.");
  };
  const vscWrap=q("#viscScene");
  if(vscWrap)vscWrap.addEventListener("click",e=>{let n=e.target;while(n&&n.id!=="viscCapTap")n=n.parentNode;if(n)toggleCap();});
  q("#viscDrop").onclick=()=>{
    if(b.capped){hint.textContent=T("الأسطوانة مغطاة: ارفع الغطاء أولًا بلمسه على حافة الأسطوانة وضعه على المنصة، فما دام الغطاء في مكانه لا يمكن إسقاط الكرة ولا يبدأ أي سقوط أو توقيت.","The cylinder is capped: lift the cap off first by tapping it on the cylinder rim and set it on the bench, because while the cap is on, the ball cannot be dropped and no fall or timing can start.");return;}
    if(b.falling){hint.textContent=T("الكرة تهبط بالفعل: انتظر حتى تصل إلى القاع قبل إسقاطها من جديد، حتى لا يضيع توقيتك الحالي.","The ball is already falling: wait until it reaches the bottom before dropping it again, so your current timing is not lost.");return;}
    b.ballPos=0;b.falling=true;b.fallT0=performance.now();
    if(session.sw)session.sw.reset();
    paintScene();
    hint.textContent=T("سقطت الكرة: راقب العلامة العليا وشغّل الساعة عند عبورها.","The ball is dropped: watch the upper mark and start the watch as it crosses.");
  };
  q("#viscRecord").onclick=()=>{
    if(b.falling){hint.textContent=T("انتظر حتى تصل الكرة إلى القاع ويكتمل السقوط.","Wait until the ball reaches the bottom and the fall is complete.");return;}
    const d=parseReading(q("#viscInD").value),t=parseReading(q("#viscInT").value);
    if(isNaN(d)||!(d>0)){hint.textContent=T("اكتب قراءة قطر الكرة من الميكرومتر بالملليمتر أولًا.","Type the ball diameter reading from the micrometer, in millimetres, first.");return;}
    if(isNaN(t)||!(t>0.5)){hint.textContent=T("اكتب الزمن الذي قرأته على ساعة الإيقاف بالثانية.","Type the time you read on the stopwatch, in seconds.");return;}
    const rMm=d/2,v=LAB_VISC.fallM/t,eta=viscEta(rMm,v);
    const row={ball:b.ball,d:d,r:rMm,L:LAB_VISC.fallM,t:t,v:v,eta:eta};
    const ix=session.rows.findIndex(rw=>rw.ball===row.ball);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    ["#viscInD","#viscInT"].forEach(s=>{const el=q(s);if(el)el.value="";});
    paintAll();
    hint.textContent=T("سُجل الصف في الجدول. اختر كرة أخرى بحجم مختلف وكرر القياس.","Row recorded in the table. Choose another ball of a different size and repeat the measurement.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: it moves
     the ball at its true terminal velocity in real time and keeps
     the stopwatch display fresh. */
  const loop=now=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){session._viscLoop=false;return;}
    if(session.sw)session.sw.update();
    if(b.falling){
      const v=viscVel(LAB_VISC.ballsD[b.ball]/2);
      b.ballPos=v*(now-b.fallT0)/1000;
      if(b.ballPos>=0.56){b.ballPos=0.56;b.falling=false;paintScene();}
      const sc=q("#viscScene");
      if(sc){
        const ball=sc.querySelector("#viscBall");
        if(ball)ball.setAttribute("transform","translate(180 "+(58+b.ballPos*620).toFixed(1)+")");
        else sc.innerHTML=viscSceneSVG(b);
      }
    }
    window.__raf=requestAnimationFrame(loop);
  };
  if(!session._viscLoop){session._viscLoop=true;window.__raf=requestAnimationFrame(loop);}
}
function paintViscData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#viscData");if(!wrap)return;
  const rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const head=`<th>${T("نصف القطر r (مم)","Radius r (mm)")}</th><th dir="ltr">r² (mm²)</th><th>${T("المسافة L (م)","Distance L (m)")}</th><th>${T("الزمن t (ث)","Time t (s)")}</th><th>${T("السرعة v (م/ث)","Velocity v (m/s)")}</th><th>${T("لزوجة الصف η (Pa·s)","Row viscosity η (Pa·s)")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.r).toFixed(2)}</td><td dir="ltr">${(r.r*r.r).toFixed(3)}</td><td dir="ltr">${(+r.L).toFixed(2)}</td><td dir="ltr">${(+r.t).toFixed(2)}</td><td dir="ltr">${(+r.v).toFixed(3)}</td><td dir="ltr">${(+r.eta).toFixed(3)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  const distinct=new Set(rows.map(r=>r.ball)).size;
  if(rows.length<4||distinct<4){
    html+=`<p class="small" style="margin:0">${T("سجّل "+AR(4)+" صفوف على الأقل بأحجام كرات مختلفة لفتح الرسم والاستخراج: سرعتك الحدية مقابل مربع نصف القطر، ولزوجتك من ميل خطها. عندك الآن "+AR(rows.length)+" صفوف عند "+AR(distinct)+" من "+AR(4)+" أحجام مختلفة.","Record at least 4 rows with different ball sizes to unlock the graph and extraction: your terminal velocity against the squared radius, and your viscosity from the slope of its line. You currently have "+rows.length+" rows at "+distinct+" of 4 different sizes.")}</p>`;
    wrap.innerHTML=html;
  }else{
    /* The viscosity comes from the slope of the learner's own fit:
       v against r squared, best fit through the origin, because a
       ball of zero radius has zero terminal velocity. The slope in
       (m/s) per mm2 converts to SI by 10^6, and eta follows from
       eta = 2 g (rhoSteel - rhoOil) / (9 x slope). */
    const rs=rows.slice().sort((a,c)=>(a.r*a.r)-(c.r*c.r));
    const slope=viscSlope(rs);
    if(!(slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const slopeSI=slope*1e6;
      const eta=2*9.81*(LAB_VISC.rhoSteel-LAB_VISC.rhoOil)/(9*slopeSI),acc=LAB_VISC.eta;
      const pctErr=Math.abs(eta-acc)/acc*100;
      const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      /* The slope step made explicit, as in Experiments 2 to 7:
         the change of the fitted line's velocity across the
         learner's own squared radius span, divided by that span,
         is the slope, and eta follows from it with the two stated
         densities and g = 9.81 printed with their numbers. */
      const xLo=rs[0].r*rs[0].r,xHi=rs[rs.length-1].r*rs[rs.length-1].r;
      const dR2=xHi-xLo,dV=slope*dR2;
      const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
      let mx=0,my=0;rs.forEach(r=>{mx=Math.max(mx,r.r*r.r);my=Math.max(my,r.v);});
      const xMax=Math.max(1,Math.ceil(mx*1.15)),yMax=Math.max(0.05,Math.ceil(my*1.15/0.05)*0.05);
      const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
      let grid="";
      for(let i=0;i<=4;i++){
        const xv=xMax*i/4,yv=yMax*i/4;
        grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(1)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(2)}</text>`;
      }
      const pts=rs.map(r=>`<circle class="lab-pt" cx="${X(r.r*r.r).toFixed(1)}" cy="${Y(r.v).toFixed(1)}" r="4.5"/>`).join("");
      const eq="v = "+slope.toFixed(5)+" · r²";
      html+=`
   <p class="small" style="margin:0 0 6px">${T("رسمك من قراءاتك أنت: سرعتك الحدية v مقابل مربع نصف القطر r² لكراتك الأربع، مع خط أفضل مطابقة يمر بنقطة الأصل، لأن كرة نصف قطرها صفر سرعتها الحدية صفر.","Your graph, from your own readings: your terminal velocity v against the squared radius r² for your four balls, with a best fit line through the origin, because a ball of zero radius has zero terminal velocity.")}</p>
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم السرعة الحدية مقابل مربع نصف القطر مع خط أفضل مطابقة يمر بنقطة الأصل","Scatter graph of terminal velocity against squared radius with a best fit line through the origin")}">
     <defs><clipPath id="viscClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#viscClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(0).toFixed(1)}" x2="${X(xMax)}" y2="${Y(slope*xMax).toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">r² (mm²)</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("السرعة الحدية v (م/ث)","Terminal velocity v (m/s)")}</text>
   </svg></div>
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("تغيّر سرعة خطك على مدى مربعات أنصاف أقطارك Δv","Change of your line's velocity across your squared radii, Δv")}</span><b dir="ltr">${dV.toFixed(3)} m/s</b></div>
     <div class="lab-xrow"><span>${T("مدى مربعات أنصاف أقطارك Δ(r²)","Span of your squared radii, Δ(r²)")}</span><b dir="ltr">${dR2.toFixed(3)} mm²</b></div>
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δv ÷ Δ(r²)","Slope of the best fit line = Δv ÷ Δ(r²)")}</span><b dir="ltr">${dV.toFixed(3)} ÷ ${dR2.toFixed(3)} = ${slope.toFixed(5)} (m/s)/mm²</b></div>
     <div class="lab-xrow"><span>${T("اللزوجة η التي استخرجتها من ميل خطك","Your viscosity η, extracted from your line's slope")}</span><b dir="ltr">${eta.toFixed(3)} Pa·s</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">η = 2 g (ρs − ρo) / (9 × slope) = 2 × 9.81 × (${LAB_VISC.rhoSteel} − ${LAB_VISC.rhoOil}) / (9 × ${slopeSI.toFixed(0)})</p>
     <div class="lab-xrow"><span>${T("القيمة المقبولة لزيت الخروع","Accepted value for castor oil")}</span><b dir="ltr">${acc.toFixed(2)} Pa·s</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="viscFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#viscFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const explain=T(
          "قست لزوجة زيت الخروع بطريقة ستوكس بنفسك: قرأت قطر كل كرة على الميكرومتر، ووقّتّ سقوطها على مسافة 0.40 م بين العلامتين بساعة الإيقاف وبضغطاتك، وحسبت سرعتها الحدية من قراءاتك، ثم رسمت السرعة الحدية مقابل مربع نصف القطر من صفوفك أنت فجاء ميل خط أفضل مطابقة المار بنقطة الأصل مساويًا "+slope.toFixed(5)+" (م/ث)/مم². ولأن الميل يساوي 2g في فرق الكثافتين مقسومًا على 9η، وكثافة الصلب المعلنة "+LAB_VISC.rhoSteel+" كجم/م³ وكثافة الزيت المعلنة "+LAB_VISC.rhoOil+" كجم/م³، استخرجت اللزوجة مساوية "+eta.toFixed(3)+" Pa·s، مقابل القيمة المقبولة "+acc.toFixed(2)+" Pa·s، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. أكبر مصادر الخطأ هنا هما زمن رد فعلك عند العلامتين، ودقة قراءة القطر لأن السرعة تعتمد على مربع نصف القطر، ولهذا تحسّن الكرات الأبطأ سقوطًا الميل لأن توقيتها أصدق.",
          "You measured the viscosity of castor oil by Stokes' method yourself: you read the diameter of every ball on the micrometer, timed its fall over the 0.40 m between the marks with the stopwatch and your own taps, and computed its terminal velocity from your readings, then plotted the terminal velocity against the squared radius from your own rows, and the slope of the best fit line through the origin came out as "+slope.toFixed(5)+" (m/s)/mm². Because the slope equals 2 g times the density difference divided by 9 eta, and the stated steel density is "+LAB_VISC.rhoSteel+" kg/m3 and the stated oil density is "+LAB_VISC.rhoOil+" kg/m3, you extracted the viscosity as "+eta.toFixed(3)+" Pa·s, against the accepted value of "+acc.toFixed(2)+" Pa·s, a percentage error of "+pctErr.toFixed(1)+"%. The largest error sources here are your reaction time at the two marks and the precision of the diameter reading, because the velocity depends on the square of the radius, which is why the slower falling balls improve the slope: their timing is more honest.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintViscData(session);buildViscBench(session);};});
}

/* Register the batch 4 builders with the existing bench engine. */
LAB_BENCH_BUILDERS[6]=buildDensityBench;
LAB_BENCH_BUILDERS[7]=buildCapBench;
LAB_BENCH_BUILDERS[8]=buildViscBench;

/* ============================================================
   PHASE 2 BATCH 5: two new instruments join the kit, and
   Experiments 9, 22 and 23 are rebuilt as hands-on benches on
   the same lab engine. Descriptors are merged into LAB_DEFS and
   builders into LAB_BENCH_BUILDERS below, so the existing
   routing in startExp and renderLabHome picks them up with no
   other system change. True constants stay hidden until each
   bench's extraction panel, exactly as in the earlier benches.
   ============================================================ */

/* ---------- New instrument 1: U-TUBE MANOMETER ----------
   A U-shaped glass tube partly filled with a dense liquid. One
   arm connects to the pressure probe, the other is open to the
   air, so a gauge pressure pushes the near column down and the
   far column up. A millimetre scale stands between the arms:
   minor ticks every 1 mm (the least count, stated on the
   instrument), numbered every 10 mm, on an absolute scale whose
   values grow upward. dh is the TRUE height difference in
   millimetres, already at 1 mm granularity: the two surfaces
   rest exactly dh millimetres apart on the scale, symmetrically
   about the equal level mark of 40 mm, and the learner reads
   both levels and subtracts. Nothing is highlighted. Perfection pass: the tube now stands
   on a shaded mounting board with glass reflections, gradient
   mercury and a hose collar; every reading coordinate is
   exactly as stated above. */
Object.assign(LAB_INSTRUMENTS,{
  manometer(dh){
    dh=Math.round(dh);
    const PPM=2.6,YB=262,H0=40;
    const yOf=v=>YB-v*PPM;
    const yL=yOf(H0-dh/2),yR=yOf(H0+dh/2);
    let ticks="";
    for(let mm=0;mm<=80;mm++){
      const y=yOf(mm),len=mm%10===0?15:(mm%5===0?10:5.5);
      ticks+=`<line class="${mm%10===0?"ins-tick-l":"ins-tick"}" x1="160" y1="${y.toFixed(1)}" x2="${(160+len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
      if(mm%10===0)ticks+=`<text class="ins-num-sm" x="190" y="${(y+3).toFixed(1)}" text-anchor="middle">${mm}</text>`;
    }
    return `<svg viewBox="0 0 360 314" role="img" aria-label="${T("مانومتر أنبوبي على شكل U بسائل كثيف وتدريج ملليمتري بين ذراعيه","A U-tube manometer with a dense liquid and a millimetre scale between its arms")}">
    <defs>
      <linearGradient id="manHgG" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#79828a"/><stop offset=".3" stop-color="#d9dee3"/><stop offset=".58" stop-color="#a7aeb4"/><stop offset="1" stop-color="#6e757c"/>
      </linearGradient>
      <linearGradient id="manGlassG" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".30"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".05"/><stop offset="1" stop-color="#ffffff" stop-opacity=".20"/>
      </linearGradient>
      <linearGradient id="manMetalG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ccd1d6"/><stop offset="1" stop-color="#7d848b"/>
      </linearGradient>
    </defs>
    <ellipse cx="180" cy="300" rx="106" ry="3.2" fill="#000" opacity=".10"/>
    <rect x="82" y="38" width="196" height="254" rx="6" fill="var(--surface2)" stroke="var(--line)" stroke-width="1.5"/>
    <rect class="pp-shade" x="86" y="42" width="7" height="246" rx="3.5"/>
    <rect class="pp-shade-d" x="267" y="42" width="7" height="246" rx="3.5"/>
    <circle class="pp-screw" cx="93" cy="49" r="3.4"/><line class="pp-screwslot" x1="90.6" y1="49" x2="95.4" y2="49"/>
    <circle class="pp-screw" cx="267" cy="49" r="3.4"/><line class="pp-screwslot" x1="264.6" y1="49" x2="269.4" y2="49"/>
    <circle class="pp-screw" cx="93" cy="281" r="3.4"/><line class="pp-screwslot" x1="90.6" y1="281" x2="95.4" y2="281"/>
    <circle class="pp-screw" cx="267" cy="281" r="3.4"/><line class="pp-screwslot" x1="264.6" y1="281" x2="269.4" y2="281"/>
    <rect x="106" y="292" width="30" height="6" rx="2" fill="url(#manMetalG)" stroke="var(--ink)" stroke-width=".9"/>
    <rect x="224" y="292" width="30" height="6" rx="2" fill="url(#manMetalG)" stroke="var(--ink)" stroke-width=".9"/>
    <path d="M107 54 L107 34 L36 34" fill="none" stroke="var(--muted)" stroke-width="3"/>
    <text class="ins-num-sm" x="30" y="24">${T("إلى المجس","To the probe")}</text>
    <text class="ins-num-sm" x="330" y="24" text-anchor="end">${T("مفتوح للهواء","Open to air")}</text>
    <path d="M100 54 L100 256 Q100 284 128 284 L232 284 Q260 284 260 256 L260 54 M114 54 L114 254 Q114 266 132 266 L228 266 Q246 266 246 254 L246 54" style="fill:none" class="ins-glass"/>
    <path fill="url(#manHgG)" d="M100 ${yL.toFixed(1)} L100 256 Q100 284 128 284 L232 284 Q260 284 260 256 L260 ${yR.toFixed(1)} L246 ${yR.toFixed(1)} L246 254 Q246 266 228 266 L132 266 Q114 266 114 254 L114 ${yL.toFixed(1)} Z"/>
    <path d="M100 54 L100 256 Q100 284 128 284 L232 284 Q260 284 260 256 L260 54 M114 54 L114 254 Q114 266 132 266 L228 266 Q246 266 246 254 L246 54" fill="url(#manGlassG)" stroke="none"/>
    <rect x="102.4" y="62" width="3" height="182" rx="1.5" fill="#ffffff" opacity=".20"/>
    <rect x="248.4" y="62" width="3" height="182" rx="1.5" fill="#ffffff" opacity=".20"/>
    <line class="ins-meniscus" x1="100" y1="${yL.toFixed(1)}" x2="114" y2="${yL.toFixed(1)}"/>
    <line class="ins-meniscus" x1="246" y1="${yR.toFixed(1)}" x2="260" y2="${yR.toFixed(1)}"/>
    <rect x="97" y="45" width="20" height="11" rx="2.5" fill="url(#manMetalG)" stroke="var(--ink)" stroke-width="1.1"/>
    <ellipse cx="253" cy="54" rx="7.5" ry="2.3" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
    <rect class="ins-plate" x="154" y="46" width="52" height="224" rx="3"/>
    ${ticks}
    <text class="ins-num-sm" x="180" y="284" text-anchor="middle">mm</text>
    <line class="ins-datum" x1="92" y1="${yOf(H0).toFixed(1)}" x2="268" y2="${yOf(H0).toFixed(1)}" opacity=".3"/>
    <text class="ins-lc" x="180" y="306" text-anchor="middle">LC = 1 mm</text>
  </svg>`;
  },
  /* ---------- New instrument 2: SPRING FORCE METER ----------
     A horizontal dynamometer: a casing with a newton scale along
     the top, 0 to 10 N, minor ticks every 0.1 N (the least count,
     stated on the instrument), numbered every 1 N. Inside, a
     spring fixed at the left stretches as the pull grows, and a
     slider with a red pointer travels along the scale. F is the
     TRUE force in newtons, already at 0.1 N granularity: the
     pointer rests exactly on its graduation. Nothing else moves
     on the scale, so the learner reads the pointer position. */
  forceMeter(F){
    F=Math.round(F*10)/10;
    const X0=52,PPM=26;
    const xOf=v=>X0+v*PPM;
    let ticks="";
    for(let d=0;d<=100;d++){
      const v=d/10,x=xOf(v),len=d%10===0?14:(d%5===0?10:6);
      ticks+=`<line class="${d%10===0?"ins-tick-l":"ins-tick"}" x1="${x.toFixed(1)}" y1="46" x2="${x.toFixed(1)}" y2="${(46+len).toFixed(1)}"/>`;
      if(d%10===0)ticks+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="36" text-anchor="middle">${v}</text>`;
    }
    const px=xOf(F);
    const sx=24,ex=Math.max(sx+34,px-16);
    let pts=sx+",94";
    for(let i=1;i<16;i++){const x=sx+(ex-sx)*i/16;pts+=" "+x.toFixed(1)+","+(i%2?84:104);}
    pts+=" "+ex.toFixed(1)+",94";
    return `<svg viewBox="0 0 360 162" role="img" aria-label="${T("مقياس قوة زنبركي أفقي بتدريج نيوتن ومؤشر منزلق","A horizontal spring force meter with a newton scale and a sliding pointer")}">
    <rect class="ins-plate" x="14" y="42" width="332" height="84" rx="10"/>
    ${ticks}
    <text class="ins-unit" x="330" y="36" text-anchor="end">N</text>
    <rect class="ins-metal" x="18" y="86" width="10" height="16" rx="2"/>
    <polyline points="${pts}" fill="none" stroke="var(--ink)" stroke-width="2"/>
    <line x1="${(px-16).toFixed(1)}" y1="94" x2="${px.toFixed(1)}" y2="94" stroke="var(--ink)" stroke-width="2"/>
    <rect class="ins-metal" x="${(px-5).toFixed(1)}" y="80" width="10" height="28" rx="2"/>
    <line class="ins-needle" x1="${px.toFixed(1)}" y1="46" x2="${px.toFixed(1)}" y2="120"/>
    <line x1="${px.toFixed(1)}" y1="94" x2="338" y2="94" stroke="var(--ink)" stroke-width="2"/>
    <path d="M338 94 q10 -8 14 0 q-4 8 -14 0" fill="none" stroke="var(--ink)" stroke-width="2"/>
    <text class="ins-lc" x="180" y="152" text-anchor="middle">LC = 0.1 N</text>
  </svg>`;
  }
});

/* ---------- Exp 9 constants ----------
   The two tank liquids have STATED densities that the hidden
   model uses exactly. The manometer fluid is mercury with a
   stated density of 13600 kg/m3: a gauge pressure P at depth h
   in the tank liquid, P = rho g h, shows as a height difference
   dh = P / (rho_mano g), rendered at 1 mm granularity.
   DEEPENING RE-AUDIT (2026-12-01): the full generatable space
   was re-enumerated from the shipped formulas (all 1,486
   subsets of 5 or more of the 11 slider depths, per liquid,
   2,972 in all, perfect readings at the 1 mm granularity):
   worst extracted density error water 2.97%, glycerine 2.86%,
   inside the 3.5% calibration rule, and every subset still
   completes. Two record-path defects were found and fixed in
   the same round: the old acceptance cap of 90 mm exceeded the
   manometer scale's real 80 mm span, and a fractional typed
   reading used to be stored and used for the pressure while
   the table displayed it rounded, so displayed and used could
   differ; readings are now rounded to the 1 mm granularity at
   record time and capped at 80 mm. */
const LAB_PRESS={g:9.81,manoRho:13600,
  liquids:{
    water:{ar:"ماء",en:"Water",rho:1000},
    glycerine:{ar:"جليسرين",en:"Glycerine",rho:1260}
  }};
function pressDhMm(liq,h){return Math.round(LAB_PRESS.liquids[liq].rho*h/LAB_PRESS.manoRho*1000);}

/* ---------- Exp 23 constants ----------
   Each surface has a hidden friction coefficient pair. The
   session jitters each pair slightly around its textbook value,
   so the accepted pair revealed at extraction is this session's
   true pair. g is stated on the bench, and the true peak and
   steady forces are rendered at 0.1 N granularity.
   PERFECTION PASS GENERATOR CONSTRAINT (2026-12-01, full audit
   at LAB_DEFS 23): the session's block mass and coefficient
   pairs are admitted only through fricPairOK below, which
   replays the bench's own record path (true forces at 0.1 N,
   stored N rounded once to 0.01 N) and the through-origin
   extraction, and admits a (block mass, pair) combination only
   when a perfect learner's worst per-row error and worst
   extracted coefficient error for it stay within 3.0 percent,
   inside the 3.5 percent calibration rule. */
const LAB_FRIC={g:9.81,added:[0,120,240,360,480,600],
  surfaces:{
    wood:{ar:"خشب",en:"Wood",mus:0.45,muk:0.32},
    glass:{ar:"زجاج",en:"Glass",mus:0.25,muk:0.18},
    rough:{ar:"لوح خشن",en:"Rough board",mus:0.65,muk:0.50}
  },
  /* EC2 drag geometry, defined ONCE here and read by the
     scene drawing, the drag conversion and the state line:
     RISE is the pointer travel in scene units over which the
     cord stretches and the force climbs from zero to the
     static peak while the block stays still; SLIDE is the
     furthest the block itself then slides, in scene units.
     METER is the force meter scale geometry of fricMeterSVG
     (zero at X0 px, PPN px per newton, 0 to 10 N). */
  RISE:46,SLIDE:110,METER:{X0:52,PPN:26}};
function fricTrueForces(coeff,massKg){
  const N=massKg*LAB_FRIC.g;
  /* per-session seeded scatter at the meter's 0.1 N granularity */
  var scS=(typeof orbScatter==="function")?orbScatter("fr23s:"+coeff.mus+":"+massKg.toFixed(3),0.005):0;
  var scK=(typeof orbScatter==="function")?orbScatter("fr23k:"+coeff.muk+":"+massKg.toFixed(3),0.005):0;
  return {Fs:Math.round(coeff.mus*N*(1+scS)*10)/10,Fk:Math.round(coeff.muk*N*(1+scK)*10)/10};
}
/* The five jittered pairs a surface can generate: mus within
   0.02 of its textbook value at 0.01 granularity, muk derived
   from mus by the surface's textbook ratio, exactly as the
   session generator has always drawn them. */
function fricJitterPairs(S){
  const out=[];
  for(let d=-2;d<=2;d++){
    const mus=Math.round((S.mus+d/100)*100)/100;
    out.push({mus:mus,muk:Math.round(mus*(S.muk/S.mus)*100)/100});
  }
  return out;
}
/* Admission test for one (coefficient pair, block mass): build
   the four rows a perfect learner would record (total mass is
   the block plus each added mass; the stored N is the total
   times g rounded once to 0.01 N, the precision the readings
   table displays), then require every per-row implied
   coefficient and both through-origin extracted coefficients
   to sit within FRIC_ADMIT_PCT of the pair. */
const FRIC_ADMIT_PCT=3.0;
function fricPairOK(coeff,baseMass){
  const rows=[];
  for(const ad of LAB_FRIC.added){
    const mKg=(baseMass+ad)/1000;
    const tf=fricTrueForces(coeff,mKg);
    const N=Math.round(mKg*LAB_FRIC.g*100)/100;
    if(Math.abs(tf.Fs-coeff.mus*N)/(coeff.mus*N)*100>FRIC_ADMIT_PCT)return false;
    if(Math.abs(tf.Fk-coeff.muk*N)/(coeff.muk*N)*100>FRIC_ADMIT_PCT)return false;
    rows.push({N:N,Fs:tf.Fs,Fk:tf.Fk});
  }
  let sxy=0,sxx=0,kxy=0;
  rows.forEach(r=>{sxy+=r.N*r.Fs;kxy+=r.N*r.Fk;sxx+=r.N*r.N;});
  if(!sxx)return false;
  if(Math.abs(sxy/sxx-coeff.mus)/coeff.mus*100>FRIC_ADMIT_PCT)return false;
  if(Math.abs(kxy/sxx-coeff.muk)/coeff.muk*100>FRIC_ADMIT_PCT)return false;
  return true;
}

Object.assign(LAB_DEFS,{
  /* Experiment 9: PRESSURE IN LIQUIDS. A tank of the chosen
     liquid (density stated) holds a pressure probe the learner
     lowers to depths set against the depth scale. The probe
     connects to the U-TUBE MANOMETER: the learner reads the
     height difference dh on its millimetre scale and records
     the depth, their dh reading, and the row's gauge pressure,
     which the bench computes from the stated manometer fluid
     density as P = rho_mano g dh. Five depths for one liquid
     unlock the graph of P against h; its least squares slope
     is rho g, so the learner's liquid density is slope / g. */
  9:{
    n:9,kind:"bench",
    formula:"P = \\rho\\,g\\,h",
    init(session){
      session.bench={liq:"water",depth:0.30,gLiq:null,valveOpen:false};
    },
    instructions:{
      ar:{
        works:"ضغط السائل عند نقطة داخله لا يأتي من وزن عمود الهواء فوقه، بل من وزن السائل نفسه فوق تلك النقطة: كلما نزلت أعمق زاد ارتفاع عمود السائل فوقك، فيزداد الضغط بالعلاقة P يساوي ρ في g في h، حيث ρ كثافة السائل وh العمق تحت السطح الحر. الضغط إذن يتناسب طرديًا مع العمق، ورسم P مقابل h يعطي خطًا مستقيمًا ميله يساوي ρ في g. لكن كيف نقيس ضغطًا داخل سائل؟ المانومتر الأنبوبي على شكل U يحوّل الضغط إلى فرق ارتفاع تراه عينك: يوصل أحد ذراعيه بمجس الضغط الغائص في السائل، ويترك الذراع الآخر مفتوحًا للهواء، فيدفع ضغط السائل عمود سائل المانومتر الكثيف إلى أسفل في ذراع المجس وإلى أعلى في الذراع المفتوح، ويستقر فرق الارتفاع Δh بحيث يساوي الضغط المقاس ρ المانومتر في g في Δh. مهمتك أن تغوص بالمجس إلى أعماق تختارها، وتقرأ فرق الارتفاع على تدريج المانومتر بالملليمتر، وتسجل قراءاتك، ثم تستخرج كثافة السائل من ميل خطك أنت وتقارنها بالكثافة المعلنة.",
        moves:"ذراعا المانومتر بينهما تدريج ملليمتري أصغر قسم فيه ١ مم، وقيم التدريج تكبر إلى أعلى. اقرأ مستوى سطح السائل في كل ذراع على حدة مقابل التدريج، وفرق الارتفاع Δh يساوي قراءة الذراع المفتوح (الأعلى) ناقص قراءة ذراع المجس (الأدنى). سائل المانومتر هو الزئبق وكثافته المعلنة 13600 كجم/م³، ولهذا تكون فروق الارتفاع صغيرة نسبيًا وتحتاج قراءة دقيقة على مستوى العين. عمق المجس تضبطه بالمنزلق أسفل الخزان، وتدريج العمق المرسوم بجانب الخزان صفره عند سطح السائل، والمجس داخل السائل يتحرك مع المنزلق والمانومتر يستجيب في اللحظة نفسها. وقبل أي قياس انتبه إلى الصمام ذي العجلة اليدوية على الخرطوم بين المجس والمانومتر: يبدأ مغلقًا، وما دام مغلقًا يبقى عمودا المانومتر متساويين ويُرفض تسجيل أي صف، فالمس العجلة لفتح الصمام قبل أن تقيس، ولمسها مرة أخرى يغلقه فيعود العمودان إلى التساوي. كثافة سائل الخزان معلنة أعلى المنصة: الماء 1000 كجم/م³ والجليسرين 1260 كجم/م³، وتبديل السائل يبدل استجابة المانومتر عند العمق نفسه، وصفوف كل سائل محفوظة على حدة.",
        steps:[
          "اختر سائل الخزان من الشرائح أعلى المنصة، ولاحظ كثافته المعلنة وكثافة سائل المانومتر المعلنة.",
          "افتح الصمام بلمس عجلته على الخرطوم، ثم حرّك منزلق العمق حتى يصل المجس إلى عمق تختاره، وقارن موضعه بتدريج العمق بجانب الخزان.",
          "اقرأ مستوى سائل المانومتر في الذراعين على التدريج الملليمتري، واحسب فرق الارتفاع Δh بنفسك: قراءة الذراع المفتوح ناقص قراءة ذراع المجس.",
          "اكتب قراءتك لفرق الارتفاع Δh بالملليمتر في خانته، ثم اضغط زر «تسجيل الصف»: يضيف الصف العمق وقراءتك والضغط المحسوب منها بصيغة ρ المانومتر في g في Δh.",
          "كرر القياس عند أعماق مختلفة حتى تحصل على ٥ صفوف على الأقل بأعماق مختلفة لسائل واحد، ووزّع الأعماق على مدى واسع من الضحل إلى العميق.",
          "جرّب السائل الثاني إن شئت وسجل صفوفه أيضًا، فلكل سائل رسمه واستخراجه الخاص.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك الضغط P مقابل العمق h مع خط أفضل مطابقة بالمربعات الصغرى لسائل تختاره.",
          "اقرأ خطوة الميل في لوحة الاستخراج: تغيّر الضغط ΔP على خطك مقسومًا على مدى عمق صفوفك يعطي الميل، وكثافة السائل التي استخرجتها تساوي الميل مقسومًا على g، وقارنها بالكثافة المعلنة لسائلك ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ]},
      en:{
        works:"The pressure at a point inside a liquid does not come from the air above it; it comes from the weight of the liquid itself above that point. The deeper you go, the taller the column of liquid above you, and the pressure grows according to P equals rho times g times h, where rho is the density of the liquid and h is the depth below the free surface. Pressure is therefore directly proportional to depth, and plotting P against h gives a straight line whose slope equals rho times g. But how do you measure a pressure inside a liquid? The U-tube manometer turns pressure into a height difference your eye can read: one arm connects to the pressure probe immersed in the liquid and the other arm is left open to the air, so the liquid pressure pushes the dense manometer liquid down in the probe arm and up in the open arm, and the height difference dh settles so that the measured pressure equals rho of the manometer liquid times g times dh. Your job is to lower the probe to depths you choose, read the height difference on the manometer scale in millimetres, record your readings, then extract the density of the liquid from the slope of your own line and compare it with the stated density.",
        moves:"Between the two arms of the manometer stands a millimetre scale whose smallest division is 1 mm, and its values grow upward. Read the liquid surface level in each arm separately against the scale, and the height difference dh is the reading of the open arm (the higher one) minus the reading of the probe arm (the lower one). The manometer liquid is mercury, with a stated density of 13600 kg/m3, so the height differences are fairly small and need a careful reading at eye level. You set the probe depth with the slider below the tank; the depth scale drawn beside the tank has its zero at the liquid surface, the probe inside the liquid moves with the slider, and the manometer responds at the same instant. Before any measurement, notice the tap with a handwheel on the hose between the probe and the manometer: it starts closed, and while it is closed the manometer columns stay level and recording any row is refused, so tap the wheel to open the tap before you measure; tapping it again closes it and the columns return to level. The density of the tank liquid is stated above the bench: water is 1000 kg/m3 and glycerine is 1260 kg/m3. Changing the liquid changes the manometer response at the same depth, and the rows of each liquid are kept separately.",
        steps:[
          "Choose the tank liquid from the chips above the bench, and note its stated density and the stated density of the manometer liquid.",
          "Open the valve by tapping its wheel on the hose, then move the depth slider until the probe reaches a depth you choose, and check its position against the depth scale beside the tank.",
          "Read the manometer liquid level in both arms on the millimetre scale, and work out the height difference dh yourself: the open arm reading minus the probe arm reading.",
          "Type your height difference reading dh, in millimetres, into its box, then press «Record row»: the row adds the depth, your reading, and the pressure computed from it as rho of the manometer liquid times g times dh.",
          "Repeat the measurement at different depths until you have at least 5 rows at different depths for one liquid, and spread the depths over a wide range, from shallow to deep.",
          "Try the second liquid if you wish and record its rows too; each liquid has its own graph and extraction.",
          "Go down to the graph and extraction section: it plots the pressure P against the depth h with a least squares best fit line for a liquid you choose.",
          "Read the slope step in the extraction panel: the change of pressure ΔP along your line divided by the depth span of your rows gives the slope, and the liquid density you extracted equals the slope divided by g. Compare it with the stated density of your liquid and your percentage error, then press the finish button."
        ]}
    }
  },
  /* Experiment 22: FREE FALL. A drop tower with heights read on
     its scale. The bench runs at a stated SLOW time scale:
     experiment time advances at one quarter of real time, and
     the scaled stopwatch displays experiment time, exactly the
     inverse of the Experiment 2 pattern. The learner picks a
     drop height, releases the ball, and times the fall with
     their own stopwatch taps, so reaction time is real error.
     Rows store h, t and t squared. Five heights unlock the
     graph of h against t squared; its slope is g/2.
     PERFECTION PASS ACCURACY AUDIT (exhaustive over the full
     generatable space: heights 0.40 to 2.00 m in 0.05 m steps,
     33 heights, the default 1.00 m included; a perfect learner
     starts and stops the stopwatch exactly at the release and
     at the landing, so the watch value is the true fall time
     sqrt(2h/9.81), and the record stores that value rounded
     once to 0.01 s, the precision the readings table itself
     displays, with t squared derived from the stored time
     alone, so the table, the graph and the extraction all work
     on exactly the numbers shown): the short heights are the
     corner, because the timing granularity doubles into any
     per-row g through the inverse square of the time. Worst
     per-row errors over all 33 heights sit at h = 0.40 m: the
     time 1.55 percent, t squared 3.01 percent, the implied g
     2.92 percent, inside the 3.5 percent rule. The shipped
     extraction failed the rule on its own, though: its free
     intercept least squares fit of h against t squared lets
     the 0.01 s granularity lever clustered heights into a
     tilted slope (14,430 of 237,336 five-height subsets over
     the rule, worst 14.35 percent on the cluster 1.70 to
     1.90 m). The fit is therefore the through-origin least
     squares slope sum(t2 h)/sum(t2^2), the physically exact
     line here (zero time, zero height fallen), as in
     Experiment 3: re-audited exhaustively, every five, six and
     seven height subset passes (worst 2.03 percent), as does
     every contiguous height window and 400,000 random larger
     subsets (worst 2.01 percent), and the full 33 height set
     gives 0.49 percent. No gate is needed, and with 33 heights
     available every session completes.
     MECHANICS ROUND EC1 RE-AUDIT (Node, 2026-12-07, the same
     shipped record path and fit): all 237,336 five-height
     subsets, worst extracted g error 2.033 percent (heights
     0.45, 0.55, 0.65, 0.80, 1.15 m); 200,000 random 5-to-12
     height subsets, worst 1.783 percent; worst per-row implied
     g error 3.033 percent at h = 0.40 m; the full 33-height
     set gives 0.485 percent. All inside the 3.5 percent rule.
     Heights come from the single source session.bench.h, set
     by dragging the carriage itself and snapped to the 0.05 m
     step of the tower scale, so the carriage position, the set
     mark, the state line, the table and the fit all use the
     exact number shown. The time scale, g and every
     measurement-geometry value live ONCE in LAB_FF below.
     SAMPLES: none by nature. The unknown of this experiment
     is the universal constant g itself, as with sigma in
     Experiment 71 and J in Experiment 73; the heights are
     measurement settings the learner chooses, not samples, so
     there is one table, one graph and one extraction.
     INTERACTIVE TOUCH: an electromagnet drawn in the scene
     holds the ball against its side at the chosen height.
     While it is on, the ball cannot fall and the stopwatch
     cannot start (a capture-phase gate on the watch, the
     Experiment 21 clamp pattern, with a bilingual bench note);
     tapping the magnet in the scene, or the release button,
     cuts it and the ball falls on the shipped model, and
     tapping again re-arms it, returns the ball to the chosen
     height and resets the run and the stopwatch together.
     Recording a row re-arms the magnet for the next height,
     and changing the height while a timed fall stands
     unrecorded voids that run the same way, so a stored time
     can only ever pair with the height of the fall it timed.
     The magnet state lives in session.bench and survives
     repaints. */
  22:{
    n:22,kind:"bench",
    formula:"h = \\frac{1}{2}\\,g\\,t^{2}",
    init(session){
      session.bench={h:1.00,falling:false,fallT0:0,landed:false,pos:0,magnet:true,tab:"t"};
    },
    instructions:{
      ar:{
        aim:"تسقط كرة من ارتفاعات تقرؤها على تدريج البرج (من 0.40 m إلى 2.00 m) وتوقّت كل سقوط بساعة الإيقاف وبضغطاتك أنت، عند ستة ارتفاعات مختلفة على الأقل. ثم ترسم الارتفاع h مقابل مربع الزمن t² وتستخرج عجلة الجاذبية g من ميل خط أفضل مطابقة المار بنقطة الأصل، فهي ضعف الميل، وتقارنها بالقيمة المقبولة 9.81 m/s².",
        idea:"حين يفلت جسم من السكون ويسقط سقوطًا حرًا، تزداد سرعته بعجلة ثابتة هي عجلة الجاذبية g، والمسافة التي يقطعها بعد زمن t من العلاقة h تساوي نصف g في مربع t. لاحظ أن h لا يتناسب مع t نفسه، بل مع مربع الزمن: مضاعفة الزمن تربع المسافة. فإذا رسمت h مقابل t لوجدت منحنى، أما إذا رسمت h مقابل مربع الزمن t² فستحصل على خط مستقيم ميله يساوي نصف g بالضبط، وهذا هو سبب اختيار محور الرسم: التربيع هو ما يحوّل المنحنى إلى خط يمكن قياس ميله. مهمتك أن تسقط الكرة من ارتفاعات مختلفة تقرؤها على تدريج البرج، وتوقّت كل سقوط بساعة الإيقاف وبضغطاتك أنت، ثم تستخرج g من ميل خطك: g تساوي ضعف الميل.",
        steps:[
          "زمن هذه المنصة يجري ببطء بمقياس معلن أعلى المنصة: كل ثانية من زمن التجربة تستغرق ٤ ثوانٍ حقيقية، لأن سقوطًا حرًا حقيقيًا من مترين ينتهي في نحو ٠٫٦٤ ثانية فقط، وهو أقصر من أن يوقّت بيد بشرية بأمانة. ساعة الإيقاف المعروضة تعرض زمن التجربة لا الزمن الحقيقي، وحركة الكرة نفسها تجري بزمن التجربة، فما تراه عينك وما تقيسه الساعة متفقان تمامًا، لأنهما يعملان على ساعة واحدة.",
          "اضبط ارتفاع الإسقاط بيدك: اسحب عربة المغناطيس والكرة في المشهد إلى أعلى أو إلى أسفل على طول البرج، فينزلق موضعهما على تدريج البرج (من 0.40 m إلى 2.00 m بخطوات 0.05 m) وتتحرك علامة الضبط معهما ويظهر الارتفاع المضبوط h في سطر الحالة. السحب يعمل في الاتجاهين، ولا توجد منزلقات ولا خانات كتابة في هذه المنصة.",
          "صفّر ساعة الإيقاف إن كانت تحمل قراءة قديمة، وجهّز إصبعك على زرها: ما دامت الكرة ممسوكة بالمغناطيس لا تبدأ الساعة ولو ضغطت زرها. أصغر تدريج في الساعة 0.01 ثانية من زمن التجربة، والقيمة التي تراها على شاشتها هي نفسها التي تُسجَّل في الجدول وتدخل في الرسم والاستخراج.",
          "المس المغناطيس الكهربائي نفسه في المشهد، أو اضغط زر «قطع المغناطيس وإفلات الكرة»، فتسقط الكرة، وشغّل ساعة الإيقاف بضغطتك في لحظة الإفلات نفسها قدر استطاعتك: الساعة في يدك بالكامل، لا تشغيل تلقائي ولا إيقاف تلقائي، فزمن رد فعلك عند الإفلات وعند اللمس جزء حقيقي من قياسك.",
          "راقب الكرة وهي تهبط بزمن التجربة البطيء، وأوقف الساعة بضغطتك في لحظة ملامستها الأرض.",
          "اضغط زر «تسجيل القراءة»: يضيف الصف الارتفاع المضبوط وزمن الساعة الذي قسته كما يقف على شاشتها ومربع هذا الزمن، ويعيد المغناطيس إمساك الكرة عند الارتفاع استعدادًا للقياس التالي. وإن لمس المغناطيس أو سحبت العربة قبل التسجيل أُبطل هذا التشغيل وتصفّرت الساعة، فلا يقترن زمن إلا بالارتفاع الذي قيس عنده.",
          "غيّر الارتفاع بسحب العربة وكرر القياس حتى تحصل على قراءات عند ستة ارتفاعات مختلفة على الأقل، ووزّعها من القصير إلى الطويل على مدى البرج كله.",
          "افتح تبويب «الرسم والاستخراج» أسفل المنصة: اقرأ خطوة الميل الصريحة (تغيّر الارتفاع على خطك عبر مدى مربعات أزمنتك مقسومًا على هذا المدى)، واستخرج g فهي تساوي ضعف الميل، وقارنها بالقيمة المقبولة 9.81 m/s² ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من صفوفك أنت ترسم المنصة الارتفاع h مقابل مربع الزمن t²، وتضع خط أفضل مطابقة بالمربعات الصغرى يمر بنقطة الأصل، لأن زمنًا صفريًا يعني ارتفاع سقوط صفريًا، وتُظهر خطوة الميل صراحة: تغيّر الارتفاع على طول الخط عبر مدى مربعات أزمنة صفوفك مقسومًا على مدى المربعات نفسه يساوي الميل بوحدة m/s². ولأن الميل يساوي نصف g، تكون عجلة الجاذبية التي استخرجتها g تساوي ضعف الميل، وتُقارن بالقيمة المقبولة 9.81 m/s² وتُعرض نسبة خطئك ودرجتك.",
        watch:"أخطاء شائعة: محاولة تشغيل ساعة الإيقاف والكرة ما زالت ممسوكة بالمغناطيس: المنصة ترفضها وتخبرك أن تقطع المغناطيس أولًا. وتأخير إيقاف الساعة بعد ملامسة الكرة الأرض أو إيقافها قبلها: لحظة اللمس هي نهاية السقوط كله، وزمن التجربة البطيء موجود أصلًا ليجعل هذه اللحظة قابلة للإمساك بيد بشرية. وسحب العربة لتغيير الارتفاع بعد توقيت سقوط لم تسجّله: يُبطل هذا التشغيل ويصفّر الساعة، لأن زمنًا قيس عند ارتفاع لا يجوز أن يُسجَّل عند ارتفاع آخر. وتكديس الارتفاعات كلها في مدى قصير من البرج: كلما اتسع مدى ارتفاعاتك استقام خطك وثبت ميله، والارتفاعات القصيرة وحدها تجعل خطأ التوقيت الصغير كبيرًا نسبيًا لأن الزمن يدخل مربعًا."
      },
      en:{
        aim:"Drop a ball from heights you read on the tower scale (from 0.40 m to 2.00 m) and time each fall with the stopwatch and your own taps, at at least six different heights. Then plot the height h against the square of the time t squared and extract the gravitational acceleration g from the slope of the best fit line through the origin, which is twice the slope, and compare it with the accepted value of 9.81 m/s².",
        idea:"When a body is released from rest and falls freely, its speed grows at a constant acceleration, the gravitational acceleration g, and the distance it covers after a time t follows h equals one half g times t squared. Notice that h is not proportional to t itself but to the square of the time: doubling the time quadruples the distance. So if you plot h against t you get a curve, but if you plot h against the square of the time, t squared, you get a straight line whose slope is exactly one half of g, and that is why this graph axis is chosen: squaring is what turns the curve into a line whose slope can be measured. Your job is to drop the ball from different heights, read on the tower scale, time every fall with the stopwatch and your own taps, then extract g from the slope of your line: g equals twice the slope.",
        steps:[
          "Time on this bench runs slowly, at a scale stated above the bench: one experiment second takes four real seconds, because a real free fall from two metres ends in only about 0.64 seconds, far too short to time honestly by hand. The stopwatch shown displays experiment time, not real time, and the ball itself moves in experiment time, so what your eye sees and what the watch measures agree exactly, because they run on one and the same clock.",
          "Set the drop height by hand: drag the magnet carriage and the ball in the scene up or down along the tower, and their position slides along the tower scale (from 0.40 m to 2.00 m in steps of 0.05 m), the set mark moves with them, and the set height h appears in the state line. The drag works in both directions, and there are no sliders on this bench, and the height and time are typed on the keypad when you record.",
          "Reset the stopwatch if it still holds an old reading, and get your finger ready on its button: while the magnet holds the ball, the watch cannot start even if you press its button. The watch has a least count of 0.01 s of experiment time, and the value you see on its display is exactly the value recorded in the table and used in the graph and the extraction.",
          "Tap the electromagnet itself in the scene, or press the «Cut the magnet and release the ball» button, so the ball falls, and start the stopwatch with your own tap as close as you can to the instant of release: the watch is entirely in your hands, with no automatic start and no automatic stop, so your reaction time at the release and at the landing is a genuine part of your measurement.",
          "Watch the ball descend in slow experiment time, and stop the watch with your tap at the instant it touches the ground.",
          "Press «Record reading»: the row adds the set height, the stopwatch time you measured exactly as it stands on its display, and the square of that time, and the magnet holds the ball at the height again, ready for the next measurement. If you tap the magnet or drag the carriage before recording, that run is voided and the watch is reset, so a time can only ever pair with the height at which it was measured.",
          "Change the height by dragging the carriage and repeat the measurement until you have readings at at least six different heights, spread from short to tall over the whole tower.",
          "Open the graph and extraction tab below the bench: read the explicit slope step (the change of height along your line across the span of your squared times, divided by that span), extract g, which equals twice the slope, compare it with the accepted value of 9.81 m/s² and your percentage error, then press the finish button."
        ],
        extract:"From your own rows the bench plots the height h against the square of the time t squared, lays the least squares best fit line through the origin over your points, because a zero time means a zero height fallen, and shows the slope step explicitly: the change of height along the line across the span of the squared times of your rows, divided by that same span, equals the slope in m/s². Because the slope equals one half of g, the gravitational acceleration you extracted is g, equal to twice the slope, compared with the accepted value of 9.81 m/s², with your percentage error and your score displayed.",
        watch:"Common mistakes: trying to start the stopwatch while the magnet still holds the ball: the bench refuses and tells you to cut the magnet first. Stopping the watch late, after the ball has touched the ground, or early, before it: the instant of contact is the end of the whole fall, and the slow experiment time exists precisely to make that instant catchable by a human hand. Dragging the carriage to change the height after timing a fall you have not recorded: that run is voided and the watch reset, because a time measured at one height may not be recorded at another. And bunching all your heights into a short stretch of the tower: the wider the span of your heights, the straighter your line and the steadier its slope, and short heights alone make a small timing error large in proportion, because the time enters squared."
      }
    }
  },
  /* Experiment 23: FRICTION. A block rests on a selectable
     surface, each surface with a hidden friction coefficient
     pair. The learner reads the mass of the BLOCK ALONE on the
     BALANCE and adds the stamped value of the slotted masses
     on the block to get the total mass, then pulls with the
     SPRING FORCE METER: the pull force climbs to a peak at the
     instant of slipping (the static force), then settles to a
     steady value while the block slides (the kinetic force).
     Rows record N = m g with g stated, the static force and
     the kinetic force. Four different masses for one surface
     unlock the graph of friction force against N for both
     series; the two slopes are the learner's mus and muk.
     PERFECTION PASS ACCURACY AUDIT (exhaustive over the full
     generatable space as originally shipped: 3 surfaces times
     5 jittered pairs times 41 block masses, 615 sessions, a
     perfect learner reading the balance and the meter exactly
     at their granularity): three defects failed the 3.5
     percent calibration rule. First, the balance showed the
     TOTAL mass, up to 1100 g, on a dial whose scale ends at
     500 g, so in all 615 sessions the largest rows sat off the
     end of the scale and could not be read at all; the balance
     now weighs the block alone (300 to 500 g, always on its
     scale) and the added masses are slotted masses stamped
     with their values, which the learner adds to the balance
     reading, the standard school laboratory procedure. Second,
     at the small-load corner one 0.1 N meter division is a
     large fraction of the friction force (worst per-row error
     9.02 percent, glass at a 330 g block with no added mass,
     kinetic; 190 of 615 sessions breached the rule on some
     row). Third, the shipped extraction fitted both series
     with a FREE INTERCEPT, which lets the 0.1 N granularity
     lever the four bunched points into a tilted slope (worst
     extracted error 7.30 percent, muk for glass; 91 sessions
     breached). The friction law passes through the origin, so
     the extraction is now the through-origin least squares
     slope sum(N f) / sum(N squared), as in Experiments 3 and
     22. On top of the fit fix, the generator is constrained at
     session init by fricPairOK (at LAB_FRIC): the block mass
     is drawn only from the masses for which every surface has
     at least one admissible pair, and each surface's pair is
     drawn only from the pairs admissible at that block mass,
     where admissible means a perfect learner's worst per-row
     error and both extracted errors stay within 3.0 percent.
     Re-audited exhaustively over the whole admitted space (11
     admissible block masses, every admitted pair for every
     surface at each of them): worst per-row error 2.99
     percent, worst extracted coefficient error 1.94 percent,
     every force inside the meter's 0 to 10 N span, every block
     mass inside the balance's 0 to 500 g span, and every
     session can still complete, because the four added masses
     of any surface are always recordable. The record path
     rounds each typed reading once, at record time, to the
     granularity of its instrument (mass to the balance's 5 g,
     forces to the meter's 0.1 N) and stores N rounded once to
     0.01 N, the precision the table displays, so the number
     shown is the number stored is the number the graph and
     the extraction use (the trap Experiments 9, 10, 21 and 22
     caught: a fractional typed force used to be stored and
     fitted raw while the table displayed it rounded).
     INTERACTIVE TOUCH: the sliding surface sits in a TRAY the
     learner slides by tapping it in the scene (the surface
     chips start the same slide): the tray carries the current
     surface out and the next surface in over about a second,
     and while it is mid-change the block cannot be pulled and
     any unrecorded readings are cleared, so a row can only
     ever carry the surface it was measured on. The tray state
     lives in session.bench and survives repaints.
     MECHANICS ROUND EC2 REBUILD (2026-12-07). REGISTRATION
     PROOF (checked against the built page before this
     rebuild): LAB_DEFS[23] exists, is method-form
     (init(session){...}, not a return-style init), carried
     full Arabic and English instructions, and
     LAB_BENCH_BUILDERS[23] was already registered to
     buildFricBench, so the experiment never fell back to the
     legacy estimation game; what failed the paradigm was the
     bench itself: the total mass and both forces were TYPED
     into input boxes from memory after a button-run pull
     script, and the table and graph sat inline instead of
     behind the tabs. The rebuild keeps the shipped generator
     (the fricPairOK admission above), fricTrueForces, the
     through-origin extraction and the scoring exactly, and
     changes only the interaction: the learner now DRAGS THE
     BLOCK ITSELF to the right in the scene; over the first
     LAB_FRIC.RISE scene units of travel the cord stretches
     and the force climbs from zero to the static peak while
     the block stays still, then the block slips and slides
     with the drag (up to LAB_FRIC.SLIDE units) at the steady
     kinetic force. The force meter is drawn with a red
     peak-hold marker (the drag pointer of a real spring
     balance): at the slip it stands at the static peak, and
     when the learner releases the block after a clear slide
     the two readings STAND HELD on the meter, the needle at
     the kinetic value and the red marker at the static peak.
     The record button stamps exactly those standing displayed
     values at the meter's 0.1 N granularity, and stamps the
     total mass from the balance's standing reading (the block
     alone) plus the stamped added mass, so no typed input
     remains anywhere on the bench. Releasing before the slip,
     or before a 20-unit slide, holds nothing. Changing the
     surface or the added mass clears any held readings, as
     before. The table and the graph/extraction moved behind
     the standard tabs below the workspace, and the
     instructions moved to the five-part schema naming every
     control. No model change. ACCURACY: the record path is
     numerically the shipped one (the held forces are
     fricTrueForces at 0.1 N; N is the total mass times g
     rounded once to 0.01 N), so the perfection-pass audit
     above stands; re-run in Node at this rebuild over the
     whole admitted space (11 block masses, 124 admitted
     sessions): worst per-row error 2.99 percent, worst
     extracted coefficient error 1.94 percent, inside the
     3.5 percent rule. SAMPLES: the three surfaces are the
     samples, each with its own hidden coefficient pair, its
     own preserved rows, graph and extraction; completing ONE
     surface (four masses) satisfies the goal. */
  23:{
    n:23,kind:"bench",
    formula:"f = \\mu\\,N",
    init(session){
      /* Admitted generator (audit above): block masses for
         which every surface keeps at least one admissible
         pair, then one admissible pair per surface at the
         drawn block mass. The fallback values are the textbook
         pairs at a 480 g block, themselves admissible. */
      const bases=[];
      for(let bm=300;bm<=500;bm+=5){
        if(Object.keys(LAB_FRIC.surfaces).every(k=>fricJitterPairs(LAB_FRIC.surfaces[k]).some(c=>fricPairOK(c,bm))))bases.push(bm);
      }
      const baseMass=bases.length?bases[ri(0,bases.length-1)]:480;
      const coeff={};
      Object.keys(LAB_FRIC.surfaces).forEach(k=>{
        const ok=fricJitterPairs(LAB_FRIC.surfaces[k]).filter(c=>fricPairOK(c,baseMass));
        coeff[k]=ok.length?ok[ri(0,ok.length-1)]:{mus:LAB_FRIC.surfaces[k].mus,muk:LAB_FRIC.surfaces[k].muk};
      });
      session.bench={surf:"wood",added:240,baseMass:baseMass,coeff:coeff,pulling:false,pullT0:0,F:0,slide:0,done:false,gSurf:null,trayBusy:false,trayFrom:null,trayT0:0,trayP:0};
    },
    instructions:{
      ar:{
        aim:"اسحب قالبًا بيدك على سطح تختاره حتى ينزلق وينساب، واقرأ قمة مقياس القوة وقيمته المستقرة عند ست كتل كلية مختلفة، ثم ارسم قوتي الاحتكاك مقابل قوة التماس العمودية N واستخرج معامل الاحتكاك الساكن μs والحركي μk من ميلي خطي أفضل مطابقة المارين بنقطة الأصل، وقارنهما بالزوج المقبول لسطحك الذي يُكشف عند الاستخراج.",
        idea:"حين يرقد جسم على سطح، يقاوم الاحتكاك أي محاولة لتحريكه. اسحب الجسم بقوة صغيرة فلن يتحرك: الاحتكاك الساكن يكبر مع قوة سحبك ويساويها تمامًا، حتى يصل إلى حد أقصى عند لحظة الانزلاق يساوي μs في قوة التماس العمودية N. هذه القمة التي تراها على مقياس القوة في لحظة بدء الحركة هي أهم قراءة في التجربة، لأنها وحدها التي تعطي معامل الاحتكاك الساكن. فإذا انزلق الجسم فعلًا واستمررت في سحبه بسرعة ثابتة، استقرت القوة على قيمة أصغر هي قوة الاحتكاك الحركي، وتساوي μk في N، فمعامل الاحتكاك الحركي أصغر دائمًا من الساكن. وقوة التماس العمودية على سطح أفقي تساوي وزن الجسم: N تساوي m في g، فكلما زدت الكتلة بكتل مضافة كبرت N وكبرت معها قوتا الاحتكاك بنفس النسبة. لهذا ترسم قوة الاحتكاك مقابل N فتحصل على خط مستقيم ميله هو معامل الاحتكاك نفسه، خط للساكن وخط للحركي. مهمتك أن تسحب القالب بيدك وتقيس القوتين بنفسك لست كتل مختلفة على سطح واحد، ثم تستخرج المعاملين من ميلي خطيك.",
        steps:[
          "اختر سطح التجربة: المس صينية الأسطح في المشهد، أو استخدم شرائح الأسطح أعلى المنصة، وانتظر حتى تستقر الصينية على سطحك (نحو ثانية)، ثم اختر الكتلة المضافة من شرائح الكتل: ٠ أو ١٢٠ أو ٢٤٠ أو ٣٦٠ أو ٤٨٠ أو ٦٠٠ جم، وهي القيم المختومة على أقراص الكتل المرسومة على القالب في المشهد.",
          "اقرأ كتلة القالب وحده على الميزان القرصي (أصغر تدريج ٥ جم): يعرض الميزان القالب بمفرده لأن الكتلة الكلية بأكبر الكتل المضافة تتجاوز نهاية تدريجه البالغة ٥٠٠ جم. الكتلة الكلية التي سيدخل بها صفك هي قراءة الميزان زائد القيمة المختومة للكتلة المضافة، وتظهر محسوبة في سطر الحالة: لا توجد منزلقات في هذه المنصة، وكتلة القالب والقوتان تُكتب على لوحة المفاتيح عند التسجيل.",
          "اسحب القالب نفسه في المشهد بإصبعك إلى اليمين: ما دام القالب ساكنًا يمتد الحبل وتتصاعد قراءة مقياس القوة الزنبركي (أصغر تدريج 0.1 N) مع سحبك، ويتحرك على تدريجه مؤشر قمة أحمر صغير يبقى عند أعلى قيمة بلغها المؤشر، كمؤشر الجر في موازين الزنبرك الحقيقية. والسحب يعمل في الاتجاهين: الرجوع يسارًا قبل الانزلاق يخفف القوة من جديد.",
          "واصل السحب حتى ينزلق القالب: عند لحظة الانزلاق يبلغ المؤشر قمته، وهي قوة الاحتكاك الساكن، ويثبت المؤشر الأحمر عندها، ثم يهبط المؤشر إلى قيمة أصغر ثابتة، وهي قوة الاحتكاك الحركي، ما دام القالب ينساب مع سحبك. اترك القالب ينساب مسافة واضحة على الصينية.",
          "أفلت القالب: تثبت القراءتان واقفتين على المقياس، المؤشر عند القيمة الحركية والمؤشر الأحمر عند القمة الساكنة، ويعرض سطر الحالة القراءتين والكتلة الكلية. وإن أفلت قبل الانزلاق أو قبل انسياب واضح لا تثبت أي قراءة، فاسحب من جديد أبعد: الشد قابل للتكرار بالقيم نفسها للكتلة والسطح نفسيهما.",
          "اضغط زر «تسجيل الصف»: يختم الصف الكتلة الكلية من قراءة الميزان والقيمة المختومة كما تقفان، وقوتي الاحتكاك من مؤشري المقياس الواقفين بدقة 0.1 N، ويحسب قوة التماس N بصيغة N تساوي m في g. وتغيير السطح أو الكتلة المضافة يمسح أي قراءات واقفة لم تسجلها، لأن كل صف يحمل السطح والكتلة اللذين قيس عندهما.",
          "غيّر الكتلة المضافة واسحب وسجّل حتى تحصل على ٦ صفوف بكتل مختلفة لسطح واحد، وجرّب سطحًا آخر إن شئت وسجل صفوفه أيضًا: لكل سطح صفوفه المحفوظة ورسمه واستخراجه الخاص بمعامليه المخفيين، وإكمال سطح واحد يكفي لهدف التجربة.",
          "افتح تبويب «الرسم والاستخراج» أسفل المنصة: اقرأ خطوتي الميل الصريحتين من أرقامك، واستخرج μs وμk، وقارنهما بالزوج المقبول لسطحك ونسبتي خطئك، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من صفوفك أنت ترسم المنصة قوتي الاحتكاك مقابل قوة التماس العمودية N، وتضع لكل سلسلة خط أفضل مطابقة بالمربعات الصغرى يمر بنقطة الأصل، لأن قوة تماس صفرية تعني احتكاكًا صفريًا، وتُظهر خطوة كل ميل صراحة: تغيّر القوة على طول الخط عبر مدى قوى تماس صفوفك مقسومًا على هذا المدى نفسه. ولأن قانون الاحتكاك f يساوي μ في N، يكون ميل خط الاحتكاك الساكن هو μs الذي استخرجته وميل خط الاحتكاك الحركي هو μk، ويُقارن كل منهما بالقيمة المقبولة لسطحك التي تُكشف عند الاستخراج، وتُعرض نسبتا خطئك ودرجتك.",
        watch:"أخطاء شائعة: إفلات القالب قبل أن ينزلق: لا تثبت أي قراءة لأن القوة لم تبلغ قمة الاحتكاك الساكن بعد، فاسحب أبعد حتى ترى القالب يتحرك وينساب بوضوح. والاعتماد على ذاكرتك البصرية للقمة: لا حاجة لذلك، فالمؤشر الأحمر يثبت عند القمة من لحظة الانزلاق حتى تسجل أو تسحب من جديد. ومحاولة التسجيل بعد تغيير السطح أو الكتلة المضافة: المنصة تمسح القراءات الواقفة عند أي تغيير، فلا يحمل صف إلا السطح والكتلة اللذين قيس عندهما فعلًا. وقراءة الميزان على أنها الكتلة الكلية: الميزان يزن القالب وحده، والكتلة الكلية هي قراءته زائد القيمة المختومة على الكتلة المضافة كما يعرضها سطر الحالة. وتكديس الصفوف عند كتل متقاربة: الاستخراج يحتاج الكتل المضافة الست كلها حتى يتوزع مدى N ويثبت ميلا الخطين."
      },
      en:{
        aim:"Drag a block by hand across a surface you choose until it slips and slides, and read the force meter peak and its steady value at six different total masses. Then plot both friction forces against the normal force N and extract the static coefficient mus and the kinetic coefficient muk from the slopes of the two best fit lines through the origin, comparing them with the accepted pair for your surface, revealed at extraction.",
        idea:"When a body rests on a surface, friction resists any attempt to move it. Pull the body with a small force and it will not move: static friction grows with your pull and matches it exactly, until it reaches a maximum at the instant of slipping, equal to mus times the normal contact force N. That peak, which you see on the force meter at the instant the motion starts, is the most important reading in the experiment, because it alone gives the coefficient of static friction. Once the body is actually sliding and you keep pulling it at a steady speed, the force settles to a smaller value, the kinetic friction force, equal to muk times N, because the coefficient of kinetic friction is always smaller than the static one. On a horizontal surface the normal force equals the weight of the body: N equals m times g, so as you increase the mass with added masses, N grows and both friction forces grow in the same proportion. That is why you plot the friction force against N and obtain a straight line whose slope is the friction coefficient itself, one line for static and one for kinetic. Your job is to drag the block by hand and measure both forces yourself, for six different masses on one surface, then extract the two coefficients from the slopes of your two lines.",
        steps:[
          "Choose the experiment surface: tap the surface tray in the scene, or use the surface chips above the bench, and wait until the tray settles on your surface (about a second). Then choose the added mass from the mass chips: 0, 120, 240, 360, 480 or 600 g, the values stamped on the mass discs drawn on the block in the scene.",
          "Read the mass of the block alone on the dial balance (least count 5 g): the balance shows the block by itself because the total mass with the largest added masses would run past the end of its 500 g scale. The total mass your row will carry is the balance reading plus the stamped value of the added mass, shown worked out in the state line: there are no sliders on this bench, and the block mass and both forces are typed on the keypad when you record.",
          "Drag the block itself in the scene to the right with your finger: while the block stays still the cord stretches and the reading of the spring force meter (least count 0.1 N) climbs with your drag, and a small red peak marker travels along its scale and stays at the highest value the pointer reached, like the drag pointer of a real spring balance. The drag works in both directions: dragging back to the left before the slip eases the force down again.",
          "Keep dragging until the block slips: at the instant of slipping the pointer reaches its peak, the static friction force, and the red marker stays there; the pointer then drops to a smaller steady value, the kinetic friction force, for as long as the block slides with your drag. Let the block slide a clear distance along the tray.",
          "Release the block: the two readings stand held on the meter, the pointer at the kinetic value and the red marker at the static peak, and the state line shows both readings and the total mass. If you release before the slip, or before a clear slide, nothing is held, so drag again further: the pull can be repeated with the same values for the same mass and surface.",
          "Press «Record row»: the row stamps the total mass from the balance reading and the stamped value exactly as they stand, and both friction forces from the meter's two standing pointers at 0.1 N, and computes the normal force as N equals m times g. Changing the surface or the added mass clears any held readings you have not recorded, because every row carries the surface and the mass it was measured at.",
          "Change the added mass, drag and record until you have 6 rows at different masses for one surface, and try another surface if you wish and record its rows too: each surface keeps its own rows, graph and extraction with its own hidden coefficient pair, and completing one surface is enough for the goal of the experiment.",
          "Open the graph and extraction tab below the bench: read the two explicit slope steps from your own numbers, extract mus and muk, compare them with the accepted pair for your surface and your two percentage errors, then press the finish button."
        ],
        extract:"From your own rows the bench plots both friction forces against the normal force N and lays over each series the least squares best fit line through the origin, because a zero normal force means zero friction, and shows the step of each slope explicitly: the change of the force along the line across the span of the normal forces of your rows, divided by that same span. Because the friction law is f equals mu times N, the slope of the static line is the mus you extracted and the slope of the kinetic line is muk; each is compared with the accepted value for your surface, revealed at extraction, and your two percentage errors and your score are displayed.",
        watch:"Common mistakes: releasing the block before it slips: nothing is held, because the force never reached the static friction peak, so drag further until you see the block move and slide clearly. Relying on your visual memory for the peak: there is no need, for the red marker stays at the peak from the instant of slipping until you record or drag again. Trying to record after changing the surface or the added mass: the bench clears the held readings at any change, so a row can only ever carry the surface and the mass it was actually measured at. Reading the balance as the total mass: the balance weighs the block alone, and the total mass is its reading plus the stamped value of the added mass, as the state line shows. And bunching the rows at close masses: the extraction needs all six added masses so that the span of N is wide and both line slopes are steady."
      }
    }
  }
});

/* ============================================================
   Exp 9: PRESSURE IN LIQUIDS BENCH. A tank with a depth scale
   and a movable probe on one side, the U-tube manometer on the
   other. The manometer answers the set depth instantly with the
   true height difference at 1 mm granularity; the learner reads
   both levels, subtracts, and records. Each row's pressure is
   computed from the learner's own dh reading with the stated
   manometer fluid density.
   ============================================================ */
/* Pressure bench scene (perfection pass): the reading geometry is
   EXACTLY as built: PPM = 356 px per metre, the liquid surface
   (depth zero) at YS = 64, depth ticks at x = 56 running left with
   labels every 0.10 m, the probe centred at x = 200 with its
   sensing point on the setmark line at the true depth. What
   changed is the rendering only: a shaded glass tank with
   reflections standing on a bench surface, gradient liquid whose
   surface rests at the true zero, a mounted depth scale plate,
   and a shaded metal probe on its rod with a hose fitting running
   to the manometer. */
function pressSceneSVG(b){
  const PPM=356,YS=64;
  const yOf=h=>YS+h*PPM;
  let scale="";
  for(let i=0;i<=12;i++){
    const v=i*0.05,y=yOf(v),len=i%2===0?13:8;
    scale+=`<line class="${i%2===0?"ins-tick-l":"ins-tick"}" x1="56" y1="${y.toFixed(1)}" x2="${(56-len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(i%2===0)scale+=`<text class="ins-num-sm" x="34" y="${(y+3).toFixed(1)}" text-anchor="middle">${v.toFixed(1)}</text>`;
  }
  const py=yOf(b.depth);
  const liqG=b.liq==="water"?"prsWatG":"prsGlyG";
  return `<svg viewBox="0 0 360 300" role="img" aria-label="${T("خزان سائل فيه مجس ضغط على عمق يقاس بتدريج عمق بجانب الخزان","A tank of liquid with a pressure probe at a depth read on a depth scale beside the tank")}">
   <defs>
    <linearGradient id="prsWatG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgb(150,195,225)"/><stop offset="1" stop-color="rgb(84,150,205)"/>
    </linearGradient>
    <linearGradient id="prsGlyG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgb(243,203,110)"/><stop offset="1" stop-color="rgb(217,164,65)"/>
    </linearGradient>
    <linearGradient id="prsGlassG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".30"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".06"/><stop offset="1" stop-color="#ffffff" stop-opacity=".22"/>
    </linearGradient>
    <linearGradient id="prsMetalG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/>
    </linearGradient>
   </defs>
   <ellipse cx="186" cy="289" rx="126" ry="4" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="286" width="344" height="7"/>
   <rect class="pp-benchfront" x="8" y="293" width="344" height="7"/>
   <rect class="ins-plate" x="14" y="50" width="48" height="234" rx="3"/>
   <rect class="pp-shade" x="16.5" y="53" width="6" height="228" rx="3"/>
   <rect class="pp-shade-d" x="53.5" y="53" width="6" height="228" rx="3"/>
   <line class="ins-datum" x1="56" y1="${YS}" x2="56" y2="${yOf(0.6).toFixed(1)}" opacity=".4"/>
   ${scale}
   <text class="ins-num-sm" x="34" y="${YS-8}" text-anchor="middle">m</text>
   <path d="M74 ${YS} Q185 ${(YS+4).toFixed(1)} 296 ${YS} L296 270 Q296 282 284 282 L86 282 Q74 282 74 270 Z" fill="url(#${liqG})" opacity=".55"/>
   <path class="ins-glass" d="M70 40 L70 272 Q70 286 84 286 L286 286 Q300 286 300 272 L300 40"/>
   <path d="M70 40 L70 272 Q70 286 84 286 L286 286 Q300 286 300 272 L300 40" fill="url(#prsGlassG)" stroke="none"/>
   <path d="M74 ${YS} Q185 ${(YS+4).toFixed(1)} 296 ${YS} L296 270 Q296 282 284 282 L86 282 Q74 282 74 270 Z" fill="url(#${liqG})" opacity=".30"/>
   <path class="ins-meniscus" d="M74 ${YS} Q185 ${(YS+4).toFixed(1)} 296 ${YS}"/>
   <circle cx="112" cy="${YS+72}" r="2" fill="#ffffff" opacity=".5"/>
   <circle cx="252" cy="${YS+118}" r="1.5" fill="#ffffff" opacity=".45"/>
   <circle cx="164" cy="${YS+158}" r="1.2" fill="#ffffff" opacity=".4"/>
   <line class="ins-datum" x1="70" y1="${YS}" x2="300" y2="${YS}" opacity=".5"/>
   <path d="M70 40 Q185 33 300 40" fill="none" stroke="var(--muted)" stroke-width="2"/>
   <rect class="pp-glass" x="79" y="54" width="8" height="196" rx="4"/>
   <rect class="pp-glass" x="284" y="62" width="4" height="150" rx="2"/>
   <line class="lab-setmark" x1="56" y1="${py.toFixed(1)}" x2="182" y2="${py.toFixed(1)}"/>
   <rect x="197.6" y="30" width="4.8" height="${(py-39).toFixed(1)}" fill="url(#prsMetalG)"/>
   <path d="M209 28 L336 28" fill="none" stroke="var(--muted)" stroke-width="3"/>
   <rect x="269.2" y="17" width="5.6" height="5" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width=".8"/>
   <rect x="258.5" y="20.5" width="27" height="15" rx="3.5" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="261.5" y="23" width="4" height="10" rx="2" fill="#ffffff" opacity=".25"/>
   <g id="prsValve" role="button" aria-label="${T("صمام على الخرطوم بين المجس والمانومتر: المس العجلة للفتح أو الإغلاق","Valve on the hose between the probe and the manometer: tap the wheel to open or close it")}" style="cursor:pointer">
    <circle cx="272" cy="11" r="16" fill="#ffffff" opacity="0"/>
    <g transform="rotate(${b.valveOpen?90:0} 272 11)">
     <circle cx="272" cy="11" r="9.5" fill="var(--surface)" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.6"/>
     <line x1="272" y1="11" x2="272" y2="2.8" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <line x1="272" y1="11" x2="279.1" y2="15.1" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <line x1="272" y1="11" x2="264.9" y2="15.1" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <circle cx="272" cy="3.9" r="1.9" fill="${b.valveOpen?"var(--teal)":"var(--red)"}"/>
    </g>
    <circle cx="272" cy="11" r="2.7" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width=".9"/>
   </g>
   <rect x="191" y="23.5" width="18" height="9" rx="2" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="184" y="${(py-9).toFixed(1)}" width="32" height="18" rx="8" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width="1.4"/>
   <rect x="188.5" y="${(py-6).toFixed(1)}" width="5" height="12" rx="2.5" fill="#ffffff" opacity=".25"/>
   <circle cx="200" cy="${py.toFixed(1)}" r="3.6" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num-sm" x="354" y="52" text-anchor="end">${T("إلى المانومتر","To the manometer")}</text>
  </svg>`;
}
function buildPressBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.valveOpen===undefined)b.valveOpen=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("سائل الخزان:","Tank liquid:")}</p>
   <div class="lab-matrow" id="prsLiqs"></div>
   <p class="small" id="prsState" style="margin:0 0 10px"></p>
   <div class="lab-duo">
     <div class="lab-scene" id="prsTank" dir="ltr"></div>
     <div class="lab-scene" id="prsMano" dir="ltr"></div>
   </div>
   <label class="fldlbl" for="prsDepth">${T("عمق المجس h","Probe depth h")}: <b id="prsDepthV" dir="ltr"></b></label>
   <input type="range" id="prsDepth" min="0.10" max="0.60" step="0.05" value="${b.depth}">
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" for="prsInDh">${T("قراءة المانومتر: فرق الارتفاع Δh","Manometer reading: height difference Δh")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="prsInDh" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
   </div>
   <button class="btn amber block" id="prsRecord" style="margin-top:12px;min-height:52px">${T("تسجيل الصف","Record row")}</button>
   <p class="small lab-hint" id="prsHint"></p>
   <div id="prsData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#prsHint");
  const paintChips=()=>{
    const w=q("#prsLiqs");if(!w)return;
    w.innerHTML=Object.keys(LAB_PRESS.liquids).map(k=>`<button type="button" class="lab-chip${k===b.liq?" on":""}" data-liq="${k}">${LANG==="en"?LAB_PRESS.liquids[k].en:LAB_PRESS.liquids[k].ar}</button>`).join("");
    w.querySelectorAll("button[data-liq]").forEach(x=>{x.onclick=()=>{b.liq=x.dataset.liq;const inp=q("#prsInDh");if(inp)inp.value="";paintAll();};});
  };
  const paintScene=()=>{
    const tk=q("#prsTank"),mn=q("#prsMano"),st=q("#prsState"),dv=q("#prsDepthV");if(!tk||!mn||!st)return;
    tk.innerHTML=pressSceneSVG(b);
    const vv=tk.querySelector("#prsValve");
    if(vv)vv.onclick=()=>{b.valveOpen=!b.valveOpen;paintScene();hint.textContent=b.valveOpen?T("فُتح الصمام: يستجيب المانومتر الآن لعمق المجس، ويمكنك تسجيل الصفوف كالمعتاد.","Valve opened: the manometer now responds to the probe depth, and you can record rows as usual."):T("أُغلق الصمام: عاد عمودا المانومتر متساويين، والتسجيل متوقف حتى تفتح الصمام.","Valve closed: the manometer columns are level again, and recording is paused until you open the valve.");};
    mn.innerHTML=LAB_INSTRUMENTS.manometer(b.valveOpen?pressDhMm(b.liq,b.depth):0);
    const L=LAB_PRESS.liquids[b.liq];
    st.innerHTML=T("سائل الخزان: ","Tank liquid: ")+"<b>"+(LANG==="en"?L.en:L.ar)+"</b>"+T(" · كثافته المعلنة "," · its stated density ")+"<b dir=\"ltr\">ρ = "+L.rho+" kg/m³</b>"+T(" · سائل المانومتر: زئبق، كثافته المعلنة "," · manometer liquid: mercury, stated density ")+"<b dir=\"ltr\">ρ = "+LAB_PRESS.manoRho+" kg/m³</b>"+T(" · اقرأ مستويي الذراعين واطرحهما لتحصل على Δh."," · read both arm levels and subtract them to get Δh.")+T(" · الصمام: "," · valve: ")+"<b>"+(b.valveOpen?T("مفتوح","Open"):T("مغلق","Closed"))+"</b>";
    if(dv)dv.textContent=b.depth.toFixed(2)+" m";
  };
  const paintAll=()=>{paintChips();paintScene();paintPressData(session);};
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  const dInp=q("#prsDepth");
  dInp.addEventListener("input",()=>{b.depth=+dInp.value;paintScene();});
  q("#prsRecord").onclick=()=>{
    if(!b.valveOpen){hint.textContent=T("الصمام مغلق: افتح الصمام بلمس عجلته على الخرطوم أولًا، لأن المانومتر لا يستقبل ضغط المجس والصمام مغلق، فلا يمكن تسجيل أي صف.","The valve is closed: open the valve by tapping its wheel on the hose first, because the manometer receives no probe pressure while the valve is closed, so no row can be recorded.");return;}
    const dhIn=parseReading(q("#prsInDh").value);
    if(isNaN(dhIn)){hint.textContent=T("اكتب قراءتك لفرق الارتفاع Δh من المانومتر بالملليمتر أولًا.","Type your height difference reading Δh from the manometer, in millimetres, first.");return;}
    /* The manometer's least count is 1 mm and its scale spans 0 to
       80 mm (the two levels rest at 40 ± dh/2 on that scale), so a
       recordable reading is a whole number of millimetres inside
       that span. Rounding to the granularity here keeps the dh
       shown in the table identical to the dh the row's pressure
       is computed from: displayed and used are one number. */
    const dh=Math.round(dhIn);
    if(!(dh>0)){hint.textContent=T("اكتب قراءتك لفرق الارتفاع Δh من المانومتر بالملليمتر أولًا.","Type your height difference reading Δh from the manometer, in millimetres, first.");return;}
    if(dh>80){hint.textContent=T("قراءتك أكبر من مدى تدريج المانومتر: راجع قراءة المستويين وطرحهما.","Your reading is larger than the manometer scale range: check the two level readings and their subtraction.");return;}
    const row={liq:b.liq,h:b.depth,dh:dh,P:LAB_PRESS.manoRho*LAB_PRESS.g*dh/1000};
    const ix=session.rows.findIndex(rw=>rw.liq===row.liq&&rw.h===row.h);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    const inp=q("#prsInDh");if(inp)inp.value="";
    paintAll();
    hint.textContent=T("سُجل الصف في الجدول. غيّر العمق بالمنزلق وكرر القياس.","Row recorded in the table. Change the depth with the slider and repeat the measurement.");
  };
  paintAll();
}
function paintPressData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#prsData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const head=`<th>${T("السائل","Liquid")}</th><th>${T("العمق h (م)","Depth h (m)")}</th><th>${T("فرق الارتفاع Δh (مم)","Height difference Δh (mm)")}</th><th>${T("الضغط P (Pa)","Pressure P (Pa)")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td>${LANG==="en"?LAB_PRESS.liquids[r.liq].en:LAB_PRESS.liquids[r.liq].ar}</td><td dir="ltr">${(+r.h).toFixed(2)}</td><td dir="ltr">${(+r.dh).toFixed(0)}</td><td dir="ltr">${(+r.P).toFixed(0)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <p class="small" style="margin:4px 0 0">${T("ضغط كل صف محسوب من قراءتك أنت لفرق الارتفاع: P تساوي كثافة سائل المانومتر في g في Δh.","Each row's pressure is computed from your own height difference reading: P equals the manometer liquid density times g times Δh.")}</p>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  const liqs=Object.keys(LAB_PRESS.liquids).filter(lk=>rows.some(r=>r.liq===lk));
  if(!b.gLiq||liqs.indexOf(b.gLiq)<0){
    let best=liqs[0],bn=0;
    liqs.forEach(lk=>{const c=new Set(rows.filter(r=>r.liq===lk).map(r=>r.h)).size;if(c>bn){bn=c;best=lk;}});
    b.gLiq=best;
  }
  html+=`<div class="lab-matrow" id="prsGLiqs">${liqs.map(lk=>`<button type="button" class="lab-chip${lk===b.gLiq?" on":""}" data-gliq="${lk}">${LANG==="en"?LAB_PRESS.liquids[lk].en:LAB_PRESS.liquids[lk].ar} (${new Set(rows.filter(r=>r.liq===lk).map(r=>r.h)).size})</button>`).join("")}</div>`;
  const rs=rows.filter(r=>r.liq===b.gLiq);
  const distinct=new Set(rs.map(r=>r.h)).size;
  if(distinct<5){
    html+=`<p class="small" style="margin:0">${T("سجّل صفوفًا عند "+AR(5)+" أعماق مختلفة لسائل واحد لفتح الرسم والاستخراج. سائلك المختار له الآن "+AR(distinct)+" من "+AR(5)+".","Record rows at 5 different depths for one liquid to unlock the graph and extraction. Your selected liquid currently has "+distinct+" of 5.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const fit=labFit(rs,"h","P");
    if(!fit||!(fit.slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const slope=fit.slope,inter=fit.inter,L=LAB_PRESS.liquids[b.gLiq];
      const rho=slope/LAB_PRESS.g,acc=L.rho;
      /* The slope step made explicit, as in Experiments 2 to 7:
         the change of pressure along the fitted line across the
         learner's own depth span, divided by that span, is the
         slope the extraction uses, and rho follows from that
         slope with g printed from the same LAB_PRESS source. */
      const hs=rs.map(r=>r.h),hLo=Math.min.apply(null,hs),hHi=Math.max.apply(null,hs);
      const dDepth=hHi-hLo,dP=slope*dDepth;
      const pctErr=Math.abs(rho-acc)/acc*100;
      const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      const W=360,H=300,ml=52,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
      let mx=0,my=0;rs.forEach(r=>{mx=Math.max(mx,r.h);my=Math.max(my,r.P);});
      const xMax=Math.max(0.2,Math.ceil(mx*1.15*10)/10),yMax=Math.max(1000,Math.ceil(my*1.15/1000)*1000);
      const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
      let grid="";
      for(let i=0;i<=4;i++){
        const xv=xMax*i/4,yv=yMax*i/4;
        grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(2)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(0)}</text>`;
      }
      const pts=rs.map(r=>`<circle class="lab-pt" cx="${X(r.h).toFixed(1)}" cy="${Y(r.P).toFixed(1)}" r="4.5"/>`).join("");
      const eq="P = "+slope.toFixed(0)+" · h "+(inter<0?"-":"+")+" "+Math.abs(inter).toFixed(0);
      html+=`
   <p class="small" style="margin:0 0 6px">${T("رسمك من قراءاتك أنت: الضغط P مقابل العمق h لصفوف ","Your graph, from your own readings: the pressure P against the depth h for your ")}${LANG==="en"?L.en:L.ar}${T("، مع خط أفضل مطابقة بالمربعات الصغرى."," rows, with a least squares best fit line.")}</p>
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم الضغط مقابل العمق مع خط أفضل مطابقة","Scatter graph of pressure against depth with the best fit line")}">
     <defs><clipPath id="prsClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#prsClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(inter).toFixed(1)}" x2="${X(xMax)}" y2="${Y(inter+slope*xMax).toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("العمق h (م)","Depth h (m)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("الضغط P (Pa)","Pressure P (Pa)")}</text>
   </svg></div>
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("تغيّر الضغط على خطك عبر مدى أعماقك ΔP","Change of pressure along your line across your depths, ΔP")}</span><b dir="ltr">${dP.toFixed(0)} Pa</b></div>
     <div class="lab-xrow"><span>${T("مدى العمق لصفوفك","Depth span of your rows")}</span><b dir="ltr">${dDepth.toFixed(2)} m</b></div>
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = ΔP ÷ مدى العمق","Slope of the best fit line = ΔP ÷ depth span")}</span><b dir="ltr">${dP.toFixed(0)} ÷ ${dDepth.toFixed(2)} = ${slope.toFixed(0)} Pa/m</b></div>
     <div class="lab-xrow"><span>${T("كثافة السائل التي استخرجتها","Your extracted liquid density")}</span><b dir="ltr">${rho.toFixed(0)} kg/m³</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">ρ = slope / g = ${slope.toFixed(0)} Pa/m / ${LAB_PRESS.g} m/s² = ${rho.toFixed(0)} kg/m³</p>
     <div class="lab-xrow"><span>${T("الكثافة المعلنة","Stated density")}</span><b dir="ltr">${acc} kg/m³</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="prsFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#prsFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const ln=LANG==="en"?L.en:L.ar;
        const explain=T(
          "رسمت الضغط P مقابل العمق h من قراءاتك أنت على المانومتر، فجاء ميل خط أفضل مطابقة "+slope.toFixed(0)+" Pa/م. ولأن الميل يساوي ρ في g، استخرجت كثافة "+ln+" مساوية "+rho.toFixed(0)+" كجم/م³، مقابل الكثافة المعلنة "+acc+" كجم/م³، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. المانومتر حوّل كل ضغط إلى فرق ارتفاع قرأته بعينك على تدريج الملليمتر، ودقة طرحك لمستويي الذراعين وتوزيع أعماقك على مدى واسع هما ما جعلا الميل المستخرج دقيقًا.",
          "You plotted the pressure P against the depth h from your own manometer readings, and the slope of the best fit line came out as "+slope.toFixed(0)+" Pa/m. Because the slope equals rho times g, you extracted the density of "+ln+" as "+rho.toFixed(0)+" kg/m3, against the stated density of "+acc+" kg/m3, a percentage error of "+pctErr.toFixed(1)+"%. The manometer turned every pressure into a height difference that you read by eye on the millimetre scale, and the care of your subtraction of the two arm levels, together with spreading your depths over a wide range, is what made the extracted slope accurate.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-gliq]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq;paintPressData(session);};});
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintPressData(session);buildPressBench(session);};});
}


/* ---------- Exp 21 bench code (moved to labs/exp21.v1.js) ----------
   The simple pendulum bench engine (LAB_PEND, pendT, pendPos,
   pendSceneSVG, buildPendBench, paintPendData) lives in
   labs/exp21.v1.js (Lab System V2) and is loaded on demand
   by the Lab System V2 loader for experiment 21 in this
   file, exactly as the fourteen optics benches live in their
   own modules (Experiment 48's in labs/exp48.v1.js, and so on
   back to Experiment 83's in labs/exp83.v1.js). With this
   split the mechanics specialty opens: Experiment 21 is the
   first mechanics module. What stays in this monolith for
   Experiment 21, and why: the LAB_DEFS[21] descriptor above,
   with its init and instructions (platform registry data; its
   init is self-contained, carrying no LAB_PEND reference, and
   runs only through startBenchLab, which the loader wraps, so
   LAB_PEND exists by then), the theory, quiz and numeric
   content for 21, and the fs21 workspace shell, accordion
   prep contract and prediction, free play, sound and Orbi
   guidance blocks, which read the bench's functions at run
   time behind their existing typeof guards, exactly as the
   optics shells read their modules' functions. Shared pieces
   also stay in this monolith: ppScrew, the shared screw glyph
   defined in the monolith above, is called directly by other
   experiments' benches (Experiment 22's drop tower scenes
   among them) as well as by Experiment 21's own pendulum
   scenes, so it remains a monolith global and the Exp 21
   module's scenes read it at run time; and LAB_INSTRUMENTS,
   the platform instrument registry (its stopwatch and ruler
   among it), stays in the monolith as registry data, together
   with the shared bench plumbing the builder calls at run
   time (b15TabsHTML, b15WireTabs, feedbackBox, labFit,
   typesetInlineTex, renderLabInstructions, completeExp). */

/* ---------- Exp 22 bench code (moved to labs/exp22.v1.js) ----------
   The free fall bench engine (LAB_FF, ffSceneSVG, buildFFBench,
   paintFFData) lives in assets/labs/exp22.v1.js (Lab System V2) and is
   loaded on demand by the Lab System V2 loader for experiment
   22 in this file, chained on the Experiment 21 loader, exactly
   as Experiment 21's bench lives in assets/labs/exp21.v1.js. What stays
   in this monolith for Experiment 22, and why: the LAB_DEFS[22]
   descriptor above, with its init and instructions (platform
   registry data; its init is self-contained, carrying no LAB_FF
   reference, and runs only through startBenchLab, which the
   loader wraps, so LAB_FF exists by then), the theory, quiz and
   numeric content for 22, and the fs22 workspace shell,
   accordion prep contract and prediction, free play, sound and
   Orbi guidance blocks, which read the bench's functions at run
   time behind their existing typeof guards, exactly as the fs21
   shell reads its module's functions. Shared pieces also stay
   in this monolith: ppScrew, the shared screw glyph defined in
   the monolith above, called directly by other experiments'
   benches (Experiment 21's pendulum scene among them) as well
   as by Experiment 22's own drop tower scene before the move,
   so it remains a monolith global and the Exp 22 module's
   scenes read it at run time; and LAB_INSTRUMENTS, the platform
   instrument registry (its scaled stopwatch among it), stays in
   the monolith as registry data, together with the shared bench
   plumbing the builder calls at run time (b15TabsHTML,
   b15WireTabs, feedbackBox, typesetInlineTex,
   renderLabInstructions, completeExp). */

/* ============================================================
   Exp 23: FRICTION BENCH (Mechanics round EC2 rebuild). The
   learner DRAGS THE BLOCK ITSELF to the right in the scene:
   over the first LAB_FRIC.RISE scene units of pointer travel
   the cord stretches and the force on fricMeterSVG climbs
   from zero to the true static force while the block stays
   still; at the slip the block starts to slide with the drag
   (up to LAB_FRIC.SLIDE units) and the force stands at the
   true kinetic force. The meter carries a red peak-hold
   marker, the drag pointer of a real spring balance, which
   stays at the static peak from the slip on. Releasing the
   block after a clear slide (20 units or more) HOLDS the two
   readings standing on the meter, needle at the kinetic
   value and red marker at the static peak, and the record
   button stamps exactly those standing displayed values;
   both true forces sit at the meter's 0.1 N granularity
   (fricTrueForces), so a careful drag recovers them exactly.
   The total mass is stamped from the balance's standing
   reading (the block alone) plus the stamped added mass:
   there are no typed inputs and no sliders on this bench.
   The row's N is stored at 0.01 N, so the table, the graph
   and the extraction all use exactly the numbers shown
   (audit at LAB_DEFS 23). The sliding surface sits in a tray:
   tapping the tray in the scene, or a surface chip, slides
   the current surface out and the next one in; while the
   tray is moving the block cannot be dragged, and starting a
   slide clears any held readings, so a row's surface tag is
   always the surface its forces were measured on. Scene
   pointer handling is coordinate based through a
   letterbox-aware conversion, the block drag is tracked by
   pointer id under pointer capture and ends only at
   pointerup or pointercancel.
   ============================================================ */
/* ---------- Exp 23 bench code (moved to labs/exp23.v1.js) ----------
   The friction bench engine (fricTraySVG, fricSceneSVG,
   fricMeterSVG, buildFricBench, paintFricData) lives in
   labs/exp23.v1.js (Lab System V2) and is loaded on demand
   by the Lab System V2 loader for experiment 23 in this
   file, chained on the Experiment 22 loader, exactly as
   Experiment 22's bench lives in assets/labs/exp22.v1.js. What stays
   in this monolith for Experiment 23, and why: LAB_FRIC with
   fricTrueForces, fricJitterPairs, fricPairOK and
   FRIC_ADMIT_PCT (the session generator source, read by the
   LAB_DEFS[23] descriptor's init above, which is platform
   registry data and stays here with its instructions), the
   theory, quiz and numeric content for 23, and the fs23
   workspace shell, accordion prep contract and prediction,
   free play, sound and Orbi guidance blocks, which read the
   bench's functions at run time behind their existing typeof
   guards, exactly as the fs22 shell reads its module's
   functions. Shared pieces also stay in this monolith:
   LAB_INSTRUMENTS, the platform instrument registry (its
   dial balance among it), stays as registry data, together
   with the shared bench plumbing the builder calls at run
   time (b15TabsHTML, b15WireTabs, feedbackBox,
   typesetInlineTex, renderLabInstructions, completeExp). */
/* Register the batch 5 builders with the existing bench engine. */
LAB_BENCH_BUILDERS[9]=buildPressBench;
/* LAB_BENCH_BUILDERS[23] is registered by labs/exp23.v1.js (Lab System V2). */

/* ============================================================
   PHASE 2 BATCH 6: two new instruments join the kit, and
   Experiments 10, 24 and 25 are rebuilt as hands-on benches on
   the same lab engine. Descriptors are merged into LAB_DEFS and
   builders into LAB_BENCH_BUILDERS below, so the existing
   routing in startExp picks them up with no other system
   change. True constants stay hidden until each bench's
   extraction panel, exactly as in the earlier benches.
   ============================================================ */

/* ---------- New instrument 1: PRESSURE GAUGE ----------
   A round Bourdon-style dial in kilopascals, 0 to 150 kPa over
   a 270 degree arc. Minor ticks every 1 kPa (the least count,
   stated on the instrument), longer ticks every 5 and 10 kPa,
   numbers every 25 kPa. P is the TRUE pressure in kilopascals,
   already at 1 kPa granularity: the needle rests exactly on
   its graduation. Nothing is highlighted. */
Object.assign(LAB_INSTRUMENTS,{
  pressureGauge(P){
    P=Math.round(P);
    const cx=180,cy=158,R=126;
    const pt=(v,r)=>{const a=(-135+270*v/150)*Math.PI/180;return [cx+r*Math.sin(a),cy-r*Math.cos(a)];};
    let ticks="";
    for(let k=0;k<=150;k++){
      const p1=pt(k,R-2),p2=pt(k,R-2-(k%10===0?17:(k%5===0?12:7)));
      ticks+=`<line class="${k%10===0?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
    }
    let nums="";
    for(let v=0;v<=150;v+=25){const pn=pt(v,R-42);nums+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle">${v}</text>`;}
    const nd=pt(P,R-28);
    const tailA=(-135+270*P/150+180)*Math.PI/180;
    const tx=cx+20*Math.sin(tailA),ty=cy-20*Math.cos(tailA);
    return `<svg viewBox="0 0 360 322" role="img" aria-label="${T("مقياس ضغط دائري من طراز بوردون بتدريج كيلوباسكال وإبرة","A round Bourdon style pressure gauge with a kilopascal scale and a needle")}">
    <rect class="pp-cab" x="30" y="14" width="300" height="288" rx="20"/>
    <rect class="pp-bench" x="10" y="302" width="340" height="7"/>
    <rect class="pp-benchfront" x="10" y="309" width="340" height="9"/>
    <rect class="ins-metal" x="168" y="${cy+R-4}" width="24" height="22" rx="3"/>
    <circle cx="${cx}" cy="${cy}" r="${R+7}" style="fill:none;stroke:var(--muted);stroke-width:3"/>
    <circle class="ins-face" cx="${cx}" cy="${cy}" r="${R}"/>
    <path class="pp-mirror" d="${ppArc(cx,cy,R-33,-120,120)}" stroke-width="7"/>
    <path class="pp-glass" d="${ppGlassArc(cx,cy)}"/>
    ${ppScrew(48,32)}${ppScrew(312,32)}${ppScrew(48,286)}${ppScrew(312,286)}
    <circle class="ins-metal" cx="70" cy="284" r="6"/>
    <circle class="ins-metal" cx="290" cy="284" r="6"/>
    ${ticks}
    ${nums}
    <text class="ins-unit" x="${cx}" y="${cy+54}" text-anchor="middle">kPa</text>
    <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>
    <line class="ins-needle" x1="${cx}" y1="${cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}"/>
    <circle class="ins-hub" cx="${cx}" cy="${cy}" r="7"/>
    <text class="ins-lc" x="180" y="314" text-anchor="middle">LC = 1 kPa</text>
  </svg>`;
  },
  /* ---------- New instrument 2: SOUND LEVEL METER ----------
     A meter body with an arc decibel scale, 40 to 100 dB over a
     124 degree sweep. Minor ticks every 1 dB (the least count,
     stated on the instrument), longer ticks every 5 dB, numbers
     every 10 dB, and a red zone above 85 dB. db is the TRUE
     sound level in decibels, already at 1 dB granularity: the
     needle rests exactly on its graduation. */
  soundMeter(db){
    db=Math.max(40,Math.min(100,Math.round(db)));
    const cx=180,cy=172,R=122;
    const pt=(v,r)=>{const a=(-62+124*(v-40)/60)*Math.PI/180;return [cx+r*Math.sin(a),cy-r*Math.cos(a)];};
    let ticks="";
    for(let v=40;v<=100;v++){
      const p1=pt(v,R-2),p2=pt(v,R-2-(v%10===0?16:(v%5===0?11:7)));
      ticks+=`<line class="${v%10===0?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
    }
    let nums="";
    for(let v=40;v<=100;v+=10){const pn=pt(v,R-40);nums+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle">${v}</text>`;}
    const zs=pt(85,R-4),ze=pt(100,R-4);
    const nd=pt(db,R-24);
    return `<svg viewBox="0 0 360 238" role="img" aria-label="${T("مقياس مستوى صوت بتدريج ديسيبل وإبرة","A sound level meter with a decibel scale and a needle")}">
    <rect class="ins-plate" x="12" y="10" width="336" height="198" rx="14"/>
    <path d="M ${zs[0].toFixed(1)} ${zs[1].toFixed(1)} A ${R-4} ${R-4} 0 0 1 ${ze[0].toFixed(1)} ${ze[1].toFixed(1)}" fill="none" stroke="var(--red)" stroke-width="5" opacity=".55"/>
    ${ticks}
    ${nums}
    <text class="ins-unit" x="${cx}" y="${cy-34}" text-anchor="middle">dB</text>
    <line class="ins-needle" x1="${cx}" y1="${cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}"/>
    <circle class="ins-hub" cx="${cx}" cy="${cy}" r="7"/>
    <text class="ins-lc" x="180" y="228" text-anchor="middle">LC = 1 dB</text>
  </svg>`;
  }
});

/* ---------- Exp 10 constants ----------
   The trapped gas obeys P x V = C at the stated temperature
   T = 298 K. C is the session's hidden constant in kPa mL,
   randomised per session; the true pressure at a set volume is
   C / V rendered at 1 kPa granularity on the pressure gauge.
   Patm is the atmospheric pressure the gauge reads while the
   inlet tap is open to the room, at the same 1 kPa granularity.
   PERFECTION PASS AUDIT (2026-12-01): the full generatable
   space was enumerated exhaustively: C in {5400..6000 step 100},
   every recordable subset of 6 or more distinct volumes out of
   the 17 slider volumes 40..120 step 5, perfect readings at the
   1 kPa least count (851,690 subsets). Single row products stay
   within 1.06% of C and mean products within 0.59%, but the
   least squares slope over subsets bunched at the large volume
   end alone reaches 5.33% error (worst C = 5700, volumes 90 to
   120), because there the pressures are low and close together
   and the free intercept fit is dominated by the 1 kPa rounding.
   The bench therefore carries an honest extraction gate, stated
   on the bench in both languages: the recorded rows must span
   the range, with at least one volume of 60 mL or less and one
   of 100 mL or more. Re-audited under the gate, the worst
   extracted constant over all 816,606 admissible subsets is
   1.97% (C = 5500), inside the 3.5% calibration rule, and every
   session can still complete: the slider reaches both ends.
   DEEPENING ROUND (2026-12-01): the fresh audit re-ran the
   whole enumeration and reproduced every perfection pass
   number exactly (851,690 subsets; worst single row product
   1.05%, worst mean product 0.59%, worst ungated slope 5.33%,
   worst gated slope 1.97% at C = 5500), and the gauge geometry
   was rechecked: true pressures span 45 kPa (C = 5400, V = 120)
   to exactly 150 kPa (C = 6000, V = 40), inside the 0 to 150
   scale, with Patm = 101 on scale. Two real defects were found
   and fixed in the record path, neither touching the model,
   the gate or the fit: (1) the typed pressure was stored raw,
   so a typing finer than the gauge's 1 kPa least count (say
   74.64) was fitted and multiplied as typed while the table
   displayed it rounded to one decimal (74.6): displayed and
   used were two different numbers, the trap Experiment 9's
   hunt caught. The record handler now rounds the typing to
   the 1 kPa granularity before storing, exactly as Exp 9
   rounds its manometer reading, and the table prints the
   stored whole kilopascals. A perfect learner types the needle
   value, already a whole number, so the generatable space and
   the 1.97% worst case are unchanged. (2) The record ceiling
   refused only readings above 160 kPa although the gauge scale
   ends at 150 kPa and the refusal message itself says the
   reading exceeds the scale range; the ceiling is now 150,
   which still accepts the largest true pressure the bench can
   show (150 at C = 6000, V = 40). The extraction panel also
   gained the explicit slope step of Experiments 2 to 9: the
   change of pressure along the fitted line across the learner's
   own inverse volume span, divided by that span, shown with its
   numbers, then the constant as slope times 1000 with its
   numbers. Display only: the fit, the gate, the score and the
   completion flow are untouched. */
const LAB_BOYLE={T:298,R:8.314,vMin:40,vMax:120,Patm:101};
function boyleTrueP(C,V){return Math.round(C/V);}
function boyleShownP(b){return b.tapOpen?LAB_BOYLE.Patm:boyleTrueP(b.C,b.V);}

/* ---------- Exp 24 constants ----------
   Each object has a textbook density (hidden) and a session
   volume at 2 mL granularity, matching the graduated cylinder's
   least count. The tank liquids have STATED densities that the
   hidden model uses exactly. True weights are rendered on the
   spring force meter at 0.1 N granularity. */
const LAB_ARCH={g:9.81,
  liquids:{
    water:{ar:"ماء",en:"Water",rho:1000},
    salt:{ar:"محلول ملحي",en:"Salt solution",rho:1200}
  },
  objects:{
    brass:{ar:"نحاس أصفر",en:"Brass",rho:8500},
    aluminium:{ar:"ألومنيوم",en:"Aluminium",rho:2700},
    steel:{ar:"صلب",en:"Steel",rho:7800},
    lead:{ar:"رصاص",en:"Lead",rho:11300}
  }};
function archTrueW(objKey,liqKey,Vml){
  const rhoO=LAB_ARCH.objects[objKey].rho;
  const rhoEff=liqKey?rhoO-LAB_ARCH.liquids[liqKey].rho:rhoO;
  return Math.round(rhoEff*Vml*1e-6*LAB_ARCH.g*10)/10;
}
/* PERFECTION PASS GENERATOR CONSTRAINT (2026-12-01, full audit
   at LAB_DEFS 24): a candidate volume is admitted for an object
   only when archVolOK passes. It replays the bench's own record
   path for BOTH liquids (true weights at the meter's 0.1 N
   granularity, the buoyant force as the difference of the two
   readings, the predicted force from the learner's exact
   displaced volume) and admits the volume only when a perfect
   learner's per-row error stays within 3.0 percent for both
   liquids, inside the 3.5 percent calibration rule. */
function archVolOK(k,V){
  for(const lk of Object.keys(LAB_ARCH.liquids)){
    const W=archTrueW(k,null,V),Wa=archTrueW(k,lk,V);
    const Fb=Math.round((W-Wa)*100)/100;
    const Fpred=Math.round(LAB_ARCH.liquids[lk].rho*LAB_ARCH.g*V*1e-6*1000)/1000;
    if(!(Fpred>0)||Math.abs(Fb-Fpred)/Fpred*100>3.0)return false;
  }
  return true;
}
function archObjVol(k){
  /* Even volumes from 40 to 88 mL, admitted per object by
     archVolOK above (brass, aluminium and steel admit 42, 50,
     52, 60 and 84 mL; lead, whose two weight readings round
     against each other at most volumes, admits only 52 and
     84 mL). Every admitted volume keeps the heaviest weight
     (lead at 84 mL, 9.3 N) inside the meter's 10 N span, and
     the bench pairs it with a starting cylinder level that
     keeps the displaced level inside the 100 mL cylinder. */
  const adm=[];
  for(let V=40;V<=88;V+=2)if(archVolOK(k,V))adm.push(V);
  return adm.length?adm[ri(0,adm.length-1)]:52;
}
/* Hoist geometry, shared by the scene and the force model so
   the drawn body and the meter can never disagree: pos runs
   0 (body in air) to 1 (fully immersed, hanging clear of the
   tank floor) to ARC_POS_BOT (resting on the floor, cord
   slack). The body's top edge sits at ARC_TOP_AIR in air and
   travels ARC_TRAVEL px to the immersed detent, then drops
   the remaining distance to the floor. */
const ARC_SURF=178,ARC_TOP_AIR=92,ARC_TRAVEL=98,ARC_BODY_H=42,ARC_FLOOR=280,ARC_POS_BOT=1.18;
function arcTopY(pos){
  if(pos<=1)return ARC_TOP_AIR+pos*ARC_TRAVEL;
  return ARC_TOP_AIR+ARC_TRAVEL+(pos-1)/(ARC_POS_BOT-1)*(ARC_FLOOR-ARC_BODY_H-(ARC_TOP_AIR+ARC_TRAVEL));
}
/* The single source of the force the meter shows: the true
   weight in air less the buoyant force of the submerged part
   of the body at the current hoist position, unrounded (the
   instrument itself renders at its 0.1 N granularity, so at
   the two detents this is exactly archTrueW). While the body
   rests on the tank floor the cord is slack and the meter
   reads zero: the floor, not the liquid, carries the body. */
function archForceAt(b){
  if(b.pos>1.05)return 0;
  const V=b.vols[b.obj],rhoO=LAB_ARCH.objects[b.obj].rho,rhoL=LAB_ARCH.liquids[b.liq].rho;
  const sub=Math.max(0,Math.min(ARC_BODY_H,arcTopY(b.pos)+ARC_BODY_H-ARC_SURF));
  return (rhoO-(sub/ARC_BODY_H)*rhoL)*V*1e-6*LAB_ARCH.g;
}

/* ---------- Exp 25 constants ----------
   The session's true speed of sound is the accepted 343 m/s.
   For a fork of frequency f the true resonance lengths of the
   closed tube are L1 = lambda/4 and L2 = 3 lambda/4 with
   lambda = 343 / f. The sound level model peaks sharply at
   those lengths and sits near the background level elsewhere,
   rendered at 1 dB granularity on the sound level meter.
   PERFECTION PASS RE-AUDIT (2026-12-01): the full generatable
   space of this bench is small and fixed: the three forks
   (288, 384, 480 Hz), the accepted v = 343 m/s, and the slider
   grid of air column lengths, 5 to 95 cm in 0.5 cm steps (the
   default session opens on the 384 Hz fork at L = 30 cm).
   Replaying the hunt exactly as the learner works it, with
   resLevel as the single source of the meter reading at its
   1 dB granularity: at every one of the six resonance peaks
   the maximal meter reading (88 dB at the first resonance,
   86 dB at the second) is attained at exactly ONE slider
   step, and that step is the nearest step to the true peak
   (worst peak location error 0.226 cm, at the 288 Hz first
   resonance). A perfect learner's recorded lengths are
   therefore the nearest grid steps, and the errors that
   follow stay far inside the 3.5 percent calibration rule:
   the worst per-fork speed error is 0.64 percent (480 Hz:
   recorded L1 18.0 and L2 53.5 against the true 17.86 and
   53.59, so the recorded difference 35.5 cm against the true
   35.73 cm), and the worst mean over the three forks is
   0.36 percent. The extraction is a plain mean of the three
   per-fork speeds, with no fitted line and no free intercept,
   and it unlocks only on the full set of three forks, so no
   bunched subset can be extracted at all. Displayed equals
   stored equals used: the length label, the ruler setmark and
   the water surface all render the same bench L that the
   captures store, lengths live on the 0.5 cm slider grid
   (the drain tap of this pass moves the level along the same
   grid), there are no typed readings to round, and the table
   and the extraction read the stored row alone. No generator
   constraint or calibration gate is needed on this bench;
   the only record gate this pass adds is the tap validity
   gate in buildResBench. */
const LAB_RES={v:343,forks:[288,384,480]};
function resTrueLengths(f){const lam=LAB_RES.v/f;return {L1:lam*25,L2:lam*75};}
function resLevel(L,f){
  const t=resTrueLengths(f);
  return Math.round(52+36*Math.exp(-Math.pow((L-t.L1)/2.2,2))+34*Math.exp(-Math.pow((L-t.L2)/2.2,2)));
}

Object.assign(LAB_DEFS,{
  /* Experiment 10: BOYLE'S LAW. A sealed gas tube with a
     piston: the learner sets the volume against the tube's
     graduated scale and reads the pressure on the PRESSURE
     GAUGE. Rows store V, their pressure reading P, 1000/V and
     the product P x V. Six volumes unlock the graph of P
     against 1/V; its least squares slope gives the session's
     P x V constant, compared with the hidden accepted constant
     of the session's amount of gas at the stated temperature. */
  10:{
    n:10,kind:"bench",
    formula:"P\\,V = k",
    init(session){
      session.bench={C:ri(54,60)*100,V:80,tapOpen:true};
    },
    instructions:{
      ar:{
        works:"قانون بويل: عند ثبات درجة الحرارة، يتناسب ضغط كمية ثابتة من الغاز عكسيًا مع حجمها، أي إن حاصل ضرب الضغط في الحجم يبقى ثابتًا مهما تغير الحجم: P في V يساوي ثابتًا. فإذا ضغطت الغاز إلى نصف حجمه تضاعف ضغطه، وإذا وسعت الحجم إلى الضعف انخفض الضغط إلى النصف. وسبب ذلك في النموذج الحركي أن جزيئات الغاز في حجم أصغر تصطدم بالجدران بمعدل أعلى فيزداد الضغط. العلاقة بين P وV نفسها منحنى، لكن إذا رسمت P مقابل مقلوب الحجم 1/V تحولت العلاقة إلى خط مستقيم يمر بالأصل وميله يساوي ثابت بويل نفسه، ولهذا نرسم بهذه الطريقة: الميل هو الكمية التي نريد استخراجها. الغاز في هذه المنصة محبوس بكمية ثابتة عند حرارة معلنة، ومهمتك أن تضبط الحجم على تدريج الأنبوبة، وتقرأ الضغط على مقياس الضغط الدائري، وتسجل أزواج القراءات، ثم تستخرج الثابت من ميل خطك وتقارنه بالثابت المقبول لجلستك.",
        moves:"الحجم تضبطه بالمنزلق، والمكبس داخل الأنبوبة الزجاجية يتحرك معه في اللحظة نفسها: اقرأ الحجم على تدريج الأنبوبة المدرج بالملليلتر، فموضع الوجه السفلي للمكبس مقابل التدريج هو حجم الغاز المحبوس تحته. مقياس الضغط الدائري من طراز بوردون موصول بالأنبوبة ويعرض ضغط الغاز بالكيلوباسكال: تدريجه من 0 إلى 150 كيلوباسكال، وأصغر قسم فيه 1 كيلوباسكال، فاقرأ موضع الإبرة على التدريج عند مستوى العين. اكتب قراءتك للضغط في خانته ثم اضغط تسجيل الصف: يحسب الصف حاصل الضرب P في V من قراءتك أنت وقيمة مقلوب الحجم تلقائيًا. كمية الغاز وحرارته ثابتتان طوال الجلسة، فكل صف جديد هو نقطة أخرى على الخط نفسه. على الأنبوبة الجانبية الخارجة من أسفل المحقنة صنبور دخول يصل الغاز بالهواء الخارجي: تبدأ المنصة والصنبور مفتوح، فيعرض المقياس الضغط الجوي مهما حركت المكبس ولا يقبل أي تسجيل، ولمس الصنبور يدير مقبضه ربع لفة فيغلق وينحبس الغاز داخل المحقنة وتبدأ القياسات، ولمسه من جديد يعيد فتحه، وصفوفك المسجلة تبقى محفوظة في الحالتين.",
        steps:[
          "لاحظ درجة الحرارة المعلنة أعلى المنصة، وكمية الغاز المحبوسة ثابتة لا تتغير طوال الجلسة.",
          "أغلق صنبور الدخول بلمسه على الأنبوبة الجانبية أسفل المحقنة حتى يدور مقبضه ربع لفة: وهو مفتوح يصل الغاز بالهواء الخارجي فيبقى الضغط عند الضغط الجوي مهما حركت المكبس ولا يقبل أي تسجيل، فأغلقه أولًا لحبس الغاز قبل أي قياس.",
          "حرك منزلق الحجم حتى يقف وجه المكبس عند حجم تختاره على تدريج الأنبوبة.",
          "اقرأ ضغط الغاز على مقياس الضغط الدائري بالكيلوباسكال عند مستوى العين، مستخدمًا أصغر تدريج فيه وهو 1 كيلوباسكال.",
          "اكتب قراءتك للضغط في خانته واضغط زر «تسجيل الصف»: يظهر في الجدول الحجم وقراءتك وحاصل الضرب P في V وقيمة مقلوب الحجم.",
          "كرر القياس عند أحجام مختلفة حتى تحصل على 6 صفوف على الأقل بأحجام مختلفة، ووزع الأحجام على المدى كله: يجب أن تشمل صفوفك حجمًا عند 60 مل أو أقل وحجمًا عند 100 مل أو أكثر، وإلا بقي الاستخراج مغلقًا، لأن الميل المستخرج من أحجام متقاربة عند الطرف الكبير وحده تهيمن عليه أخطاء قراءة الإبرة على تدريج الكيلوباسكال الواحد.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك الضغط P مقابل مقلوب الحجم 1/V مع خط أفضل مطابقة بالمربعات الصغرى.",
          "اقرأ خطوة الميل في لوحة الاستخراج: تغيّر الضغط ΔP على خطك مقسومًا على مدى مقلوب الحجم لصفوفك يعطي الميل، وثابت بويل الذي استخرجته يساوي هذا الميل مضروبًا في 1000، وقارن متوسط حاصل الضرب P في V من صفوفك ونسبة تشتته بالثابت المقبول لجلستك.",
          "اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"Boyle's law: at constant temperature, the pressure of a fixed amount of gas is inversely proportional to its volume, so the product of pressure and volume stays constant however the volume changes: P times V equals a constant. Compress the gas to half its volume and its pressure doubles; expand the volume to twice and the pressure halves. The kinetic model explains it: in a smaller volume the gas molecules strike the walls more often, so the pressure rises. The relation between P and V itself is a curve, but if you plot P against the inverse of the volume, 1/V, the relation becomes a straight line through the origin whose slope is Boyle's constant itself, and that is why we plot it this way: the slope is the quantity we want to extract. The gas on this bench is sealed in a fixed amount at a stated temperature, and your job is to set the volume on the tube scale, read the pressure on the round pressure gauge, record pairs of readings, then extract the constant from the slope of your line and compare it with the accepted constant of your session.",
        moves:"You set the volume with the slider, and the piston inside the glass tube moves with it at the same instant: read the volume on the tube's graduated scale in millilitres, because the position of the lower face of the piston against the scale is the volume of the gas trapped beneath it. The round Bourdon pressure gauge is connected to the tube and shows the gas pressure in kilopascals: its scale runs from 0 to 150 kPa and its smallest division is 1 kPa, so read the needle position on the scale at eye level. Type your pressure reading into its box and press Record row: the row computes the product P times V from your own reading, and the value of the inverse volume, automatically. The amount of gas and its temperature stay fixed throughout the session, so every new row is another point on the same line. On the side tube leaving the bottom of the syringe there is an inlet tap connecting the gas to the outside air: the bench starts with the tap open, so the gauge shows atmospheric pressure whatever you do with the piston and no recording is accepted, and tapping the tap turns its handle a quarter turn and closes it, trapping the gas inside the syringe so measurements can begin; tapping it again reopens it, and your recorded rows are kept either way.",
        steps:[
          "Note the stated temperature above the bench; the trapped amount of gas does not change during the session.",
          "Close the inlet tap by tapping it on the side tube below the syringe until its handle turns a quarter turn: while it is open it connects the gas to the outside air, so the pressure stays at atmospheric pressure whatever you do with the piston and no recording is accepted, so close it first to trap the gas before you measure.",
          "Move the volume slider until the piston face stands at a volume you choose on the tube scale.",
          "Read the gas pressure on the round pressure gauge, in kilopascals, at eye level, using its smallest division of 1 kPa.",
          "Type your pressure reading into its box and press «Record row»: the table shows the volume, your reading, the product P times V, and the value of the inverse volume.",
          "Repeat the measurement at different volumes until you have at least 6 rows at different volumes, spread over the whole range: your rows must include a volume of 60 mL or less and a volume of 100 mL or more, otherwise the extraction stays locked, because a slope fitted to volumes bunched at the large end alone is dominated by needle reading errors on the 1 kPa scale.",
          "Go down to the graph and extraction section: it plots the pressure P against the inverse volume 1/V with a least squares best fit line.",
          "Read the slope step in the extraction panel: the change of pressure ΔP along your line divided by the inverse volume span of your rows gives the slope, and the Boyle constant you extracted equals that slope times 1000. Compare the mean product P times V of your rows and its percentage spread with the accepted constant of your session.",
          "Press the finish button to save your result."
        ]}
    }
  },
  /* Experiment 24: ARCHIMEDES' PRINCIPLE. An object hangs from
     the SPRING FORCE METER: the learner reads its weight in air,
     lowers it into the tank liquid (density stated) and reads
     the apparent weight immersed, then reads its volume by
     displacement in the GRADUATED CYLINDER pair. Rows store the
     object, both weights, the buoyant force from their own
     readings, the displaced volume, and the predicted buoyant
     force rho g V from the stated density and their volume.
     Three objects unlock the extraction: measured against
     predicted per object, with the mean error as the score.
     PERFECTION PASS ACCURACY AUDIT (exhaustive over the full
     generatable space as originally shipped: 4 objects times
     2 liquids times the 7 even volumes 48 to 60 mL, perfect
     readings at the instruments' real granularity, the meter's
     0.1 N and the cylinders' 2 mL): the buoyant force is a
     small difference of two larger meter readings, and at the
     small-volume corners one 0.1 N division is a large fraction
     of it: 34 of the 56 combinations breached the 3.5 percent
     calibration rule, worst 18.53 percent (lead in water at
     50 mL: readings 5.5 and 5.1 N give a measured force of
     0.4 N against a predicted 0.491 N). The generator is now
     constrained at session init by archVolOK (at LAB_ARCH):
     each object's volume is drawn only from the even volumes
     40 to 88 mL for which a perfect learner's per-row error
     stays within 3.0 percent in BOTH liquids (brass, aluminium
     and steel admit 42, 50, 52, 60 and 84 mL; lead admits only
     52 and 84 mL). Re-audited exhaustively over the whole
     admitted space: worst per-row error 2.91 percent, worst
     mean error over a full eight-row session 2.91 percent,
     every weight inside the meter's 0 to 10 N span (heaviest
     9.3 N, lead at 84 mL), every apparent weight positive
     (smallest 0.6 N), and every displaced level inside the
     100 mL cylinder, because each starting level is drawn at
     or below 100 mL minus the object's volume; every session
     can still complete, since all four objects keep at least
     two admitted volumes. The record path also carried the
     displayed-versus-used trap (Experiments 9, 10, 21 and 22):
     a fractional typed reading used to be stored and used raw
     while the table displayed it rounded to the instrument's
     granularity. Each typed reading is now rounded once, at
     record time, to the granularity of its instrument (weights
     to the meter's 0.1 N, cylinder levels to the cylinders'
     2 mL) and checked against that instrument's span (10 N,
     100 mL), so the number shown is the number stored is the
     number the extraction uses.
     INTERACTIVE TOUCH: the body hangs from a HOIST on the
     stand arm, worked by the hoist button or by tapping the
     crank in the scene. The hoist travels for about a second
     and a half between its detents (in air, fully immersed
     hanging clear of the tank floor, and resting on the floor);
     while it is travelling the immersion is only partial, so
     the meter reading is not a valid weighing, and while the
     body rests on the floor the cord is slack and the meter
     reads zero, because the floor carries the body. Recording
     is refused in both states with a bilingual note, and a row
     can only be recorded once the body has settled fully
     immersed during that measurement; every row stores that
     immersion state (st:"imm") and shows it in the table. The
     hoist state lives in session.bench and survives repaints. */
  24:{
    n:24,kind:"bench",
    formula:"F_b = \\rho\\,g\\,V",
    init(session){
      const vols={},v1s={};
      Object.keys(LAB_ARCH.objects).forEach(k=>{
        vols[k]=archObjVol(k);
        /* The starting level is paired with the object's
           volume so the displaced level v1 + V never runs past
           the cylinder's 100 mL end: v1 stays in the shipped
           28 to 38 mL band whenever the volume leaves room. */
        const hi=Math.min(19,Math.floor((100-vols[k])/2));
        v1s[k]=2*ri(Math.min(14,hi),hi);
      });
      session.bench={liq:"water",obj:"brass",hoist:"air",pos:0,travelling:false,posFrom:0,posTo:0,hoistT0:0,dest:"air",waArmed:false,vols:vols,v1s:v1s};
    },
    instructions:{
      ar:{
        works:"حين يغمر جسم في سائل، يدفعه السائل إلى أعلى بقوة تسمى قوة الطفو. مصدرها فرق الضغط: ضغط السائل عند أسفل الجسم أكبر منه عند أعلاه لأن العمق أكبر، فيكون دفع السائل إلى أعلى أكبر من دفعه إلى أسفل، والفرق بينهما هو قوة الطفو. وقاعدة أرخميدس تقول إن قوة الطفو تساوي وزن السائل الذي أزاحه الجسم: F تساوي ρ في g في V، حيث ρ كثافة السائل وV حجم الجسم المغمور، وهو هنا حجم الجسم كله لأننا نغمره بالكامل. ولهذا ينقص الوزن الظاهري للجسم وهو مغمور بمقدار قوة الطفو بالضبط: الوزن الظاهري يساوي الوزن في الهواء ناقص قوة الطفو. مهمتك أن تقيس بنفسك الفرق بين الوزنين على مقياس القوة، وأن تقيس حجم الجسم بالإزاحة في الأسطوانة المدرجة، ثم تقارن قوة الطفو التي قستها بالقوة المتوقعة من كثافة السائل المعلنة وحجمك المقيس.",
        moves:"الجسم يتدلى من رافعة على ذراع الحامل فوق الحوض مربوطًا بحبل، ومقياس القوة الزنبركي يعرض وزنه: أصغر تدريج في المقياس 0.1 نيوتن. اقرأ الوزن أولًا والجسم في الهواء واكتبه، ثم شغّل الرافعة بزرها أو بلمس ذراع التدوير في المشهد: يسافر الجسم على الرافعة نحو ثانية ونصف حتى يستقر مغمورًا بالكامل ومعلّقًا بعيدًا عن قاع الحوض، فاقرأ وزنه الظاهري الجديد على المقياس نفسه واكتبه. وأثناء سفر الجسم يكون غمره جزئيًا فقراءة المقياس ليست وزنًا صالحًا، ولا يقبل التسجيل حتى يستقر. وزر ثانٍ ينزل الجسم أكثر حتى يرتاح على قاع الحوض: عندها يرتخي الحبل ويقرأ المقياس صفرًا لأن القاع هو الذي يحمل الجسم، فهذه ليست قراءة وزن ظاهري، والتسجيل مرفوض والجسم على القاع أيضًا، فارفعه حتى يتدلى مغمورًا بالكامل من جديد. وكل صف تسجله يحفظ حالة الغمر التي قيس فيها وزنه الظاهري. حجم الجسم تقيسه بالأسطوانتين المدرجتين أسفل المنصة: الأولى فيها ماء قبل غمر الجسم والثانية بعد غمره، وأصغر تدريج في الأسطوانة 2 مل، فاقرأ المستوى عند قاع السطح الهلالي في كلتيهما واكتب قراءتيك، فالقراءات المكتوبة تُحفظ بتدريج الجهاز الذي قرئت عليه بالضبط. كثافة سائل الحوض معلنة أعلى المنصة: الماء 1000 كجم/م³ والمحلول الملحي 1200 كجم/م³، وتبديل السائل أو الجسم يبدل القراءات ويمسح أي قراءات لم تسجلها، وصفوف كل جسم وسائل محفوظة في الجدول.",
        steps:[
          "اختر سائل الحوض من الشرائح أعلى المنصة ولاحظ كثافته المعلنة، ثم اختر الجسم من شرائح الأجسام.",
          "اقرأ وزن الجسم في الهواء على مقياس القوة الزنبركي واكتبه في خانة الوزن في الهواء.",
          "شغّل الرافعة بزرها أو بلمس ذراع التدوير في المشهد وانتظر أثناء سفر الجسم حتى يستقر مغمورًا بالكامل ومعلّقًا بعيدًا عن قاع الحوض، ثم اقرأ وزنه الظاهري واكتبه في خانته.",
          "اقرأ مستوى الماء في الأسطوانة الأولى قبل الغمر عند قاع السطح الهلالي واكتبه، ثم اقرأ مستوى الأسطوانة الثانية بعد الغمر واكتبه.",
          "اضغط زر «تسجيل الصف»: يحسب الصف قوة الطفو من قراءتيك للوزنين، وحجم الإزاحة من قراءتيك للمستوى، وقوة الطفو المتوقعة ρ في g في V من كثافة السائل المعلنة وحجمك.",
          "ارفع الجسم من السائل، وكرر القياس لأجسام أخرى حتى تسجل 3 أجسام مختلفة على الأقل، وجرب السائل الثاني إن شئت.",
          "انزل إلى قسم الاستخراج: يقارن لكل جسم قوة الطفو التي قستها بالقوة المتوقعة، مع نسبة خطأ كل قياس ومتوسط الخطأ.",
          "اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"When a body is immersed in a liquid, the liquid pushes it upward with a force called the buoyant force. Its origin is the pressure difference: the liquid pressure at the bottom of the body is greater than at its top because the depth is greater, so the upward push of the liquid exceeds its downward push, and the difference between them is the buoyant force. Archimedes' principle states that the buoyant force equals the weight of the liquid displaced by the body: F equals rho times g times V, where rho is the density of the liquid and V is the volume of the immersed body, which here is the whole volume of the body because we immerse it completely. That is why the apparent weight of the body while immersed drops by exactly the buoyant force: the apparent weight equals the weight in air minus the buoyant force. Your job is to measure the difference between the two weights yourself on the force meter, to measure the volume of the body by displacement in the graduated cylinder, and then to compare the buoyant force you measured with the force predicted from the stated density of the liquid and your measured volume.",
        moves:"The body hangs on a cord from a hoist on the stand arm above the tank, and the spring force meter shows its weight: the smallest division of the meter is 0.1 N. Read the weight first with the body in air and type it in, then work the hoist with its button, or by tapping the crank in the scene: the body travels on the hoist for about a second and a half until it settles fully immersed, hanging clear of the bottom of the tank, and you read its new apparent weight on the same meter and type it in. While the body is travelling its immersion is only partial, so the meter reading is not a valid weighing, and no row is accepted until it settles. A second button lowers the body further until it rests on the bottom of the tank: the cord then goes slack and the meter reads zero, because the bottom carries the body, so that is not an apparent weight reading, and recording is refused while the body is on the bottom too; lift it until it hangs fully immersed again. Every row you record stores the immersion state in which its apparent weight was measured. You measure the volume of the body with the two graduated cylinders below the bench: the first holds water before the body is immersed and the second after it is immersed, and the smallest division of the cylinder is 2 mL, so read the level at the bottom of the meniscus in both and type your two readings; typed readings are kept at exactly the granularity of the instrument they were read on. The density of the tank liquid is stated above the bench: water is 1000 kg/m3 and the salt solution is 1200 kg/m3. Changing the liquid or the body changes the readings and clears any readings you have not recorded, and the rows of each body and liquid are kept in the table.",
        steps:[
          "Choose the tank liquid from the chips above the bench and note its stated density, then choose the body from the body chips.",
          "Read the weight of the body in air on the spring force meter and type it into the weight in air box.",
          "Work the hoist with its button, or by tapping the crank in the scene, and wait while the body travels until it settles fully immersed, hanging clear of the bottom of the tank, then read its apparent weight and type it into its box.",
          "Read the water level in the first cylinder, before immersion, at the bottom of the meniscus and type it in, then read the level of the second cylinder, after immersion, and type it in.",
          "Press «Record row»: the row computes the buoyant force from your two weight readings, the displaced volume from your two level readings, and the predicted buoyant force rho times g times V from the stated liquid density and your volume.",
          "Lift the body out of the liquid and repeat the measurement for other bodies until you have recorded at least 3 different bodies; try the second liquid if you wish.",
          "Go down to the extraction section: for each body it compares the buoyant force you measured with the predicted force, with the percentage error of each measurement and the mean error.",
          "Press the finish button to save your result."
        ]}
    }
  },
  /* Experiment 25: WAVES AND SOUND, a resonance tube. A
     vertical tube stands in water with an adjustable water
     level; a tuning fork of stated frequency sounds above it
     and the SOUND LEVEL METER shows the level while the learner
     moves the air column length, read on the RULER scale.
     Resonance is where their meter reading peaks. Rows store
     the fork frequency and the learner's first and second
     resonance lengths L1 and L2. Three forks unlock the
     extraction: lambda = 2 (L2 - L1) and v = f lambda per fork,
     the mean v, the accepted 343 m/s, and the percentage error.
     PERFECTION PASS (2026-12-01): the scene is rebuilt as a
     drawn apparatus (retort stand and clamp, reservoir
     cylinder, brass drain tap) around the untouched reading
     geometry (the ruler scale at 2.42 px per cm from the same
     mouth datum, the kit sound level meter), and the bench
     gains the reservoir drain tap as a real control: opening
     it drains the water so the level falls along the slider
     grid while the meter sweeps, and while it is open no
     capture or record is accepted, because the level is
     moving. The full calibration re-audit is documented at
     LAB_RES above: the shipped model already holds the
     3.5 percent rule at every generatable point (worst
     per-fork error 0.64 percent), so no constant, fork or
     formula changes. */
  25:{
    n:25,kind:"bench",
    formula:"v = f\\,\\lambda",
    init(session){
      session.bench={fork:384,L:30,L1:null,L2:null,tapOpen:false,tblOpen:false,sel:"level"};
    },
    instructions:{
      ar:{
        works:"الأنبوبة المفتوحة من أعلى والمغلقة من أسفل بسطح الماء تسمى أنبوبة رنين مغلقة الطرف: حين تهتز شوكة رنانة فوق فوهتها، تتكون داخل عمود الهواء موجة واقفة، عقدة عند سطح الماء لأن الهواء هناك لا يتحرك، وبطن عند الفوهة المفتوحة. ولا يحدث الرنين القوي إلا إذا كان طول عمود الهواء ربع طول موجي أو ثلاثة أرباعه أو خمسة أرباعه، أي مضاعفات فردية لربع الطول الموجي. ولهذا تتكرر الرنينات كل نصف طول موجي بالضبط: الفرق بين طولي رنينين متتاليين L2 ناقص L1 يساوي نصف الطول الموجي، ومنه الطول الموجي λ يساوي ضعف هذا الفرق، وسرعة الصوت v تساوي التردد f في λ. مهمتك أن تصطاد الرنينين الأول والثاني بنفسك: حرك مستوى الماء ببطء وراقب مقياس مستوى الصوت، فموضع القمة الحادة في قراءة المقياس هو طول الرنين، وسجل الطولين لكل شوكة.",
        moves:"طول عمود الهواء تضبطه بيدك بسحب سطح الماء داخل الأنبوبة رأسيًا: ضع إصبعك على الماء أو الأنبوبة واسحب إلى أعلى أو أسفل، فيتحرك مستوى الماء مع يدك على تدريج المسطرة نفسه (خطوة 0.5 cm)، ويظهر الطول الواقف في كل لحظة في نافذة اللوحة أسفل المشهد، وهو الرقم الذي يُسجَّل عند الالتقاط. ودقق الموضع بوسادات خطوات مستوى الماء المرسومة أسفل المشهد: وسادة ±0.5 cm للخطوة الدقيقة ووسادة ±2 cm للاقتراب السريع، وكل لمسة وسادة عند الضغط عليها مباشرة. اقرأ الطول أيضًا على تدريج المسطرة المرسوم بجانب الأنبوبة بالسنتيمتر، فالطول هو المسافة من فوهة الأنبوبة العليا إلى سطح الماء. مقياس مستوى الصوت يعرض مستوى صوت الشوكة بالديسيبل وأصغر تدريج فيه 1 ديسيبل: بعيدًا عن الرنين تبقى القراءة منخفضة قريبة من مستوى الخلفية، وعند طول الرنين تقفز القراءة إلى قمة حادة. اصطد القمة بأمانة: اسحب ببطء ذهابًا وإيابًا حول الموضع الذي تبلغ فيه القراءة أقصاها، فأنت تبحث عن أعلى قراءة يستطيع المقياس إظهارها، ولا تسجل الطول إلا عند هذه القمة. اضغط زر تسجيل الرنين الأول عند قمة الرنين الأول وزر تسجيل الرنين الثاني عند قمة الرنين الثاني الأطول، ثم اضغط تسجيل الصف. لكل شوكة ترددها المعلن وطولاها الخاصان بها. وللخزان صنبور تصريف نحاسي على واجهته: المسه في المشهد لفتحه وإغلاقه. والصنبور مغلق يثبت مستوى الماء عند الطول الذي ضبطته بيدك. افتحه فيسيل الماء إلى كأس التصريف ويهبط المستوى داخل الأنبوبة بثبات على شبكة 0.5 cm نفسها، فيطول عمود الهواء ويعبر الرنينات أمامك على المقياس، وهي طريقة الصيد الكلاسيكية في هذه التجربة: راقب المقياس أثناء التصريف وأغلق الصنبور بلمسه لحظة بلوغ القمة فيثبت المستوى، ثم دقق الموضع بالسحب أو بوسادات الخطوة ذهابًا وإيابًا. وما دام الصنبور مفتوحًا فالمستوى متحرك، فلا يقبل التقاط رنين ولا تسجيل صف، ويبقى السحب والوسادات مقفلة حتى تغلق الصنبور. ولرفع المستوى من جديد أغلق الصنبور واسحب الماء إلى أعلى بيدك. جدول قراءاتك خلف زر «جدول القراءات» داخل مساحة العمل، والرسم والاستخراج يظهران أسفل مساحة العمل تلقائيًا.",
        steps:[
          "اختر الشوكة الرنانة من الشرائح أعلى المنصة ولاحظ ترددها المعلن بالهرتز.",
          "اسحب سطح الماء بيدك داخل الأنبوبة ببطء من الأطوال القصيرة إلى الطويلة، وراقب قراءة مقياس مستوى الصوت، وقارن طول عمود الهواء بتدريج المسطرة ونافذة الطول الواقف أسفل المشهد. أو المس صنبور الخزان في المشهد ليهبط المستوى بثبات ويعبر الرنينات أمامك على المقياس، وأغلقه بلمسه لحظة بلوغ القمة ليثبت المستوى.",
          "عند أول قمة حادة في قراءة المقياس توقف، ودقق الموضع بالسحب ذهابًا وإيابًا وبوسادة الخطوة الدقيقة ±0.5 cm حتى تبلغ القراءة أقصاها، ثم اضغط زر تسجيل الرنين الأول L1. تأكد قبل الالتقاط أن الصنبور مغلق والمستوى ثابت، فلا التقاط يقبل والمستوى متحرك.",
          "واصل سحب الماء نحو أطوال أكبر حتى تجد القمة الحادة الثانية، ودقق موضعها بالطريقة نفسها، ثم اضغط زر تسجيل الرنين الثاني L2.",
          "اضغط زر «تسجيل الصف»: يظهر الصف في جدول القراءات خلف زر «جدول القراءات» داخل مساحة العمل، ويحمل تردد الشوكة وطوليك اللذين سجلتهما.",
          "كرر الصيد للشوكتين الباقيتين حتى تسجل الشوكات الثلاث كلها.",
          "انزل إلى قسم «الرسم والاستخراج» أسفل مساحة العمل: يرسم الطول الموجي λ مقابل مقلوب التردد 1/f مع خط أفضل مطابقة يمر بالأصل وميله سرعة الصوت، ويحسب لكل شوكة الطول الموجي من ضعف الفرق بين طوليك، وسرعة الصوت من ضربها في التردد، ثم متوسط السرعة ونسبة خطئه مقابل القيمة المقبولة 343 م/ث.",
          "اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"A tube open at the top and closed at the bottom by the water surface is a closed end resonance tube: when a tuning fork vibrates above its mouth, a standing wave forms inside the air column, with a node at the water surface because the air there cannot move, and an antinode at the open mouth. Strong resonance occurs only when the length of the air column is a quarter of a wavelength, or three quarters, or five quarters: odd multiples of a quarter wavelength. That is why the resonances repeat every half wavelength exactly: the difference between two successive resonance lengths, L2 minus L1, equals half a wavelength, so the wavelength lambda equals twice this difference, and the speed of sound v equals the frequency f times lambda. Your job is to hunt the first and second resonances yourself: move the water level slowly and watch the sound level meter, because the sharp peak in the meter reading marks the resonance length, and record both lengths for each fork.",
        moves:"You set the length of the air column by hand, by dragging the water surface inside the tube vertically: put your finger on the water or the tube and drag up or down, and the water level follows your hand on the ruler's own grid (0.5 cm steps), with the standing length shown at every moment in the deck window at the foot of the scene, which is the number a capture records. Refine the position with the water level step pads drawn at the foot of the scene: a ±0.5 cm pad for the fine step and a ±2 cm pad for a quick approach, and every pad tap acts at pointerdown itself. Read the length also on the ruler scale drawn beside the tube, in centimetres, because the length is the distance from the top rim of the tube down to the water surface. The sound level meter shows the sound level of the fork in decibels and its smallest division is 1 dB: away from resonance the reading stays low, near the background level, and at a resonance length the reading jumps to a sharp peak. Hunt the peak honestly: drag slowly back and forth around the position where the reading is at its highest, because you are looking for the largest reading the meter can show, and record the length only at that peak. Press the Record first resonance button at the peak of the first resonance and the Record second resonance button at the peak of the second, longer, resonance, then press Record row. Each fork has its stated frequency and its own two lengths. The reservoir carries a brass drain tap on its front: tap it in the scene to open and close it. While the tap is closed the water level holds at the length you set by hand. Open it and the water runs out into the drain cup and the level inside the tube falls steadily along the same 0.5 cm grid, so the air column grows and sweeps past the resonances in front of you on the meter, which is the classic hunting method in this experiment: watch the meter while it drains and close the tap by tapping it the moment it peaks so the level holds, then refine the position by dragging or with the step pads, back and forth. While the tap is open the level is moving, so no resonance capture and no row recording is accepted, and dragging and the pads stay locked until you close the tap. To raise the level again, close the tap and drag the water upward by hand. Your readings table sits behind the Readings table button inside the workspace, and the graph and extraction appear below the workspace automatically.",
        steps:[
          "Choose the tuning fork from the chips above the bench and note its stated frequency in hertz.",
          "Drag the water surface by hand inside the tube slowly from short lengths to long ones, watch the sound level meter reading, and check the air column length against the ruler scale and the standing length window at the foot of the scene. Or tap the reservoir tap in the scene to let the level fall steadily and sweep past the resonances in front of you on the meter, and close it by tapping it the moment it peaks so the level holds.",
          "At the first sharp peak in the meter reading, stop, refine the position by dragging back and forth and with the fine ±0.5 cm step pad until the reading is at its maximum, then press the Record first resonance L1 button. Before capturing, make sure the tap is closed and the level is steady, because no capture is accepted while the level is moving.",
          "Keep dragging the water toward longer lengths until you find the second sharp peak, refine its position in the same way, then press the Record second resonance L2 button.",
          "Press «Record row»: the row appears in the readings table behind the Readings table button inside the workspace, carrying the fork frequency and the two lengths you recorded.",
          "Repeat the hunt for the remaining two forks until all three forks are recorded.",
          "Go down to the graph and extraction section below the workspace: it plots the wavelength lambda against the reciprocal of the frequency 1/f with a best fit line through the origin whose slope is the speed of sound, computes each fork's wavelength as twice the difference of your two lengths and the speed of sound as that times the frequency, then the mean speed and its percentage error against the accepted value of 343 m/s.",
          "Press the finish button to save your result."
        ]}
    }
  }


});

/* Exp 11 bench code (OHM2, buildOhmBench, paintOhmData) lives in labs/exp11.v1.js (Lab System V2 module split). */

/* ============================================================
   Exp 10: BOYLE'S LAW BENCH. A glass syringe barrel held in a
   retort stand, its piston sliding inside it; the gas trapped
   under the piston shows its volume on the barrel's graduated
   scale and its pressure on the kit Bourdon pressure gauge.
   The gauge answers the set volume instantly with the true
   pressure C / V at 1 kPa granularity; the learner reads the
   needle and records. Each row's product comes from the
   learner's own pressure reading.
   ============================================================ */
/* Boyle bench scene (perfection pass): the reading geometry is
   EXACTLY as built: the volume scale maps yOf(v) = 280 - 1.6 v
   with ticks every 5 mL running left from the barrel wall and
   labels every 20 mL, and the lower face of the piston on the
   setmark line is the volume datum. What changed is the
   rendering only, plus one real control: a shaded glass syringe
   barrel with reflections standing in a clamped retort stand on
   a bench surface, a piston with two rubber seals, a body, a
   handle rod and a thumb plate, gas molecules that crowd as the
   volume shrinks, and a side outlet tube near the closed end
   carrying the inlet tap (id boyTap).
   TOUCHES (extended standard): the inlet tap on the side tube
   is a real control. The bench starts with the tap OPEN (bench
   state tapOpen): the trapped gas is connected to the outside
   air, so the piston still sets the volume on the scale but the
   gauge stays at atmospheric pressure (LAB_BOYLE.Patm) and
   recording any row is refused with a bilingual note. Tapping
   the tap turns its handle a quarter turn and closes it: the
   gas is trapped and the pressure follows Boyle's law exactly
   as audited. Tapping again reopens it, the pressure returns to
   atmospheric, and recorded rows are untouched. The tap state
   lives on the bench object and survives repaints. Handle
   colour follows the lab's standing convention: teal when the
   bench can measure (tap closed, gas trapped), red when it
   cannot (tap open, venting to the room). */
function boyleSceneSVG(b){
  const yOf=v=>280-v*1.6;
  let scale="";
  for(let v=0;v<=130;v+=5){
    const y=yOf(v),len=v%20===0?14:(v%10===0?10:6);
    scale+=`<line class="${v%20===0?"ins-tick-l":"ins-tick"}" x1="150" y1="${y.toFixed(1)}" x2="${(150-len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(v%20===0)scale+=`<text class="ins-num-sm" x="122" y="${(y+3).toFixed(1)}" text-anchor="middle">${v}</text>`;
  }
  const fy=yOf(b.V);
  let dots="";
  const gh=Math.max(10,272-fy);
  for(let i=0;i<12;i++){
    const gx=163+((i*29)%42),gy=fy+8+((i*47)%gh);
    if(gy<278)dots+=`<circle cx="${gx}" cy="${gy.toFixed(1)}" r="1.7" fill="#ffffff" opacity=".45"/>`;
  }
  const tapCol=b.tapOpen?"var(--red)":"var(--teal)";
  return `<svg viewBox="0 0 360 330" role="img" aria-label="${T("محقنة زجاجية على حامل فيها مكبس وغاز محبوس، وعلى أنبوبتها الجانبية صنبور دخول","A glass syringe on a stand with a piston and trapped gas, and an inlet tap on its side tube")}">
   <defs>
    <linearGradient id="boyGlassG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".30"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".06"/><stop offset="1" stop-color="#ffffff" stop-opacity=".22"/>
    </linearGradient>
    <linearGradient id="boyMetalG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/>
    </linearGradient>
    <linearGradient id="boyPistG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d7dde1"/><stop offset=".5" stop-color="#a7b0b6"/><stop offset="1" stop-color="#79838a"/>
    </linearGradient>
    <linearGradient id="boyPostG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#79838a"/><stop offset=".5" stop-color="#c3cbcf"/><stop offset="1" stop-color="#79838a"/>
    </linearGradient>
   </defs>
   <ellipse cx="186" cy="307" rx="142" ry="5" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="303" width="344" height="7"/>
   <rect class="pp-benchfront" x="8" y="310" width="344" height="9"/>
   <rect class="ins-stand" x="18" y="292" width="118" height="10" rx="3"/>
   ${ppScrew(30,297)}${ppScrew(124,297)}
   <rect x="34" y="64" width="9" height="230" fill="url(#boyPostG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="43" y="100" width="107" height="8" fill="url(#boyPostG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="157" y="${fy.toFixed(1)}" width="54" height="${(286-fy).toFixed(1)}" style="fill:var(--amber);opacity:.25"/>
   ${dots}
   <rect x="179" y="21" width="10" height="${Math.max(0,fy-47).toFixed(1)}" fill="url(#boyMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="156" y="12" width="56" height="9" rx="4.5" fill="url(#boyPistG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="176" y="6" width="16" height="7" rx="3.5" fill="url(#boyPistG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="157" y="${(fy-26).toFixed(1)}" width="54" height="26" fill="url(#boyPistG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="161" y="${(fy-23).toFixed(1)}" width="6" height="20" rx="3" fill="#ffffff" opacity=".25"/>
   <rect x="154" y="${(fy-17).toFixed(1)}" width="60" height="6" rx="3" fill="#2f353a"/>
   <rect x="154" y="${(fy-7).toFixed(1)}" width="60" height="6" rx="3" fill="#2f353a"/>
   <path class="ins-glass" d="M150 56 L150 282 Q150 294 162 294 L206 294 Q218 294 218 282 L218 56"/>
   <path d="M150 56 L150 282 Q150 294 162 294 L206 294 Q218 294 218 282 L218 56" fill="url(#boyGlassG)" stroke="none"/>
   <rect class="pp-glass" x="160" y="66" width="7" height="212" rx="3.5"/>
   <rect class="pp-glass" x="202" y="74" width="3.5" height="150" rx="1.75"/>
   <rect x="144" y="46" width="80" height="10" rx="3" fill="url(#boyMetalG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="172" y="42" width="24" height="16" rx="3" fill="url(#boyMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="146" y="98" width="76" height="12" rx="4" fill="url(#boyPistG)" stroke="var(--ink)" stroke-width="1.2"/>
   ${ppScrew(152,104)}${ppScrew(216,104)}
   <line class="ins-datum" x1="150" y1="72" x2="150" y2="280" opacity=".4"/>
   ${scale}
   <text class="ins-num-sm" x="122" y="40" text-anchor="middle">mL</text>
   <line class="lab-setmark" x1="136" y1="${fy.toFixed(1)}" x2="157" y2="${fy.toFixed(1)}"/>
   <rect x="218" y="260" width="118" height="9" fill="url(#boyGlassG)" stroke="var(--muted)" stroke-width="1.4"/>
   <line x1="336" y1="257" x2="336" y2="272" stroke="var(--ink)" stroke-width="2.4"/>
   <rect x="272" y="250" width="20" height="30" rx="5" fill="url(#boyMetalG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="278" y="238" width="8" height="13" fill="url(#boyMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <g id="boyTap" role="button" aria-label="${T("صنبور الدخول على الأنبوبة الجانبية: المس المقبض لفتحه أو إغلاقه","Inlet tap on the side tube: tap the handle to open or close it")}" style="cursor:pointer">
    <circle cx="282" cy="232" r="21" fill="#ffffff" opacity="0"/>
    <g transform="rotate(${b.tapOpen?0:90} 282 232)">
     <rect x="260" y="228" width="44" height="8" rx="4" fill="${tapCol}" stroke="var(--ink)" stroke-width="1"/>
     <circle cx="262" cy="232" r="4.5" fill="${tapCol}" stroke="var(--ink)" stroke-width="1"/>
     <circle cx="302" cy="232" r="4.5" fill="${tapCol}" stroke="var(--ink)" stroke-width="1"/>
    </g>
    <circle class="ins-hub" cx="282" cy="232" r="4"/>
   </g>
   <text class="ins-num-sm" x="352" y="296" text-anchor="end">${T("إلى الهواء الخارجي","To the outside air")}</text>
  </svg>`;
}
function buildBoyleBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.tapOpen===undefined)b.tapOpen=true;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("غاز محبوس بكمية ثابتة عند حرارة معلنة ","A fixed amount of trapped gas at a stated temperature ")}<b dir="ltr">T = ${LAB_BOYLE.T} K (25 °C)</b>${T(" · اقرأ الحجم على تدريج الأنبوبة والضغط على مقياس الضغط الدائري."," · read the volume on the tube scale and the pressure on the round pressure gauge.")}</p>
   <p class="small" id="boyState" style="margin:0 0 10px"></p>
   <div class="lab-duo">
     <div class="lab-scene" id="boyTube" dir="ltr"></div>
     <div class="lab-scene" id="boyGauge" dir="ltr"></div>
   </div>
   <label class="fldlbl" for="boyV">${T("حجم الغاز V","Gas volume V")}: <b id="boyVV" dir="ltr"></b></label>
   <input type="range" id="boyV" min="${LAB_BOYLE.vMin}" max="${LAB_BOYLE.vMax}" step="5" value="${b.V}">
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" for="boyInP">${T("قراءة مقياس الضغط P","Pressure gauge reading P")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="boyInP" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">kPa</span></div></div>
   </div>
   <button class="btn amber block" id="boyRecord" style="margin-top:12px;min-height:52px">${T("تسجيل الصف","Record row")}</button>
   <p class="small lab-hint" id="boyHint"></p>
   <div id="boyData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#boyHint");
  const paintScene=()=>{
    const tb=q("#boyTube"),gg=q("#boyGauge"),vv=q("#boyVV"),st=q("#boyState");if(!tb||!gg)return;
    tb.innerHTML=boyleSceneSVG(b);
    /* Inlet tap toggle: the state lives on the bench object and
       survives repaints; the handler is rebound on the fresh scene
       node at every paint, exactly like the Exp 9 hose valve. */
    const tp=tb.querySelector("#boyTap");
    if(tp)tp.onclick=()=>{b.tapOpen=!b.tapOpen;paintScene();hint.textContent=b.tapOpen?T("فُتح الصنبور: اتصل الغاز بالهواء الخارجي فعاد الضغط إلى الضغط الجوي، والتسجيل متوقف حتى تغلقه. صفوفك المسجلة محفوظة كما هي.","The tap is open: the gas is connected to the outside air and the pressure has returned to atmospheric pressure, and recording is paused until you close it. Your recorded rows are kept as they are."):T("أُغلق الصنبور: الغاز محبوس الآن داخل المحقنة، والضغط يتبع قانون بويل، ويمكنك القياس والتسجيل كالمعتاد.","The tap is closed: the gas is now trapped inside the syringe, the pressure follows Boyle's law, and you can measure and record as usual.");};
    gg.innerHTML=LAB_INSTRUMENTS.pressureGauge(boyleShownP(b));
    if(vv)vv.textContent=b.V+" mL";
    if(st)st.innerHTML=b.tapOpen
      ?T("صنبور الدخول: ","Inlet tap: ")+"<b>"+T("مفتوح على الهواء الخارجي","Open to the outside air")+"</b>"+T(" · المقياس يقرأ الضغط الجوي "," · the gauge reads atmospheric pressure ")+"<b dir=\"ltr\">"+LAB_BOYLE.Patm+" kPa</b>"+T(" مهما حركت المكبس، والتسجيل متوقف حتى تغلق الصنبور لحبس الغاز."," whatever you do with the piston, and recording is paused until you close the tap to trap the gas.")
      :T("صنبور الدخول: ","Inlet tap: ")+"<b>"+T("مغلق، والغاز محبوس","Closed, and the gas is trapped")+"</b>"+T(" · الضغط يتبع قانون بويل ويمكنك القياس والتسجيل كالمعتاد."," · the pressure follows Boyle's law and you can measure and record as usual.");
  };
  const paintAll=()=>{paintScene();paintBoyleData(session);};
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  const vInp=q("#boyV");
  vInp.addEventListener("input",()=>{b.V=+vInp.value;paintScene();});
  q("#boyRecord").onclick=()=>{
    if(b.tapOpen){hint.textContent=T("الصنبور مفتوح: أغلق الصنبور أولًا بلمس مقبضه على الأنبوبة الجانبية لحبس الغاز، فالغاز موصول بالهواء الخارجي الآن وضغطه ثابت عند الضغط الجوي، ولا يمكن تسجيل أي صف.","The tap is open: close the tap first by tapping its handle on the side tube to trap the gas, because the gas is connected to the outside air now and its pressure stays at atmospheric pressure, so no row can be recorded.");return;}
    const pIn=parseReading(q("#boyInP").value);
    if(isNaN(pIn)){hint.textContent=T("اكتب قراءتك لضغط الغاز من مقياس الضغط بالكيلوباسكال أولًا.","Type your gas pressure reading from the pressure gauge, in kilopascals, first.");return;}
    /* The pressure gauge's least count is 1 kPa and its scale spans
       0 to 150 kPa, so a recordable reading is a whole number of
       kilopascals inside that span. Rounding to the granularity
       here keeps the pressure shown in the table identical to the
       pressure the row's product and the fit are computed from:
       displayed and used are one number. */
    const P=Math.round(pIn);
    if(!(P>0)){hint.textContent=T("اكتب قراءتك لضغط الغاز من مقياس الضغط بالكيلوباسكال أولًا.","Type your gas pressure reading from the pressure gauge, in kilopascals, first.");return;}
    if(P>150){hint.textContent=T("قراءتك أكبر من مدى تدريج المقياس: راجع موضع الإبرة على التدريج.","Your reading is larger than the gauge scale range: check the needle position on the scale.");return;}
    const row={V:b.V,P:P,invK:Math.round(100000/b.V)/100,PV:Math.round(P*b.V)};
    const ix=session.rows.findIndex(rw=>rw.V===row.V);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    const inp=q("#boyInP");if(inp)inp.value="";
    paintAll();
    hint.textContent=T("سُجل الصف في الجدول. غيّر الحجم بالمنزلق وكرر القياس.","Row recorded in the table. Change the volume with the slider and repeat the measurement.");
  };
  paintAll();
}
function paintBoyleData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#boyData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const head=`<th>${T("الحجم V (مل)","Volume V (mL)")}</th><th>${T("الضغط P (kPa)","Pressure P (kPa)")}</th><th>${T("مقلوب الحجم 1/V (×10⁻³ مل⁻¹)","Inverse volume 1/V (×10⁻³ mL⁻¹)")}</th><th>${T("حاصل الضرب P × V (kPa·mL)","Product P × V (kPa·mL)")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.V).toFixed(0)}</td><td dir="ltr">${(+r.P).toFixed(0)}</td><td dir="ltr">${(+r.invK).toFixed(2)}</td><td dir="ltr">${(+r.PV).toFixed(0)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <p class="small" style="margin:4px 0 0">${T("حاصل ضرب كل صف محسوب من قراءتك أنت للضغط مضروبة في الحجم المضبوط على تدريج الأنبوبة.","Each row's product is computed from your own pressure reading times the volume set on the tube scale.")}</p>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  const distinct=new Set(rows.map(r=>r.V)).size;
  const mnV=Math.min.apply(null,rows.map(r=>+r.V)),mxV=Math.max.apply(null,rows.map(r=>+r.V));
  if(distinct<6){
    html+=`<p class="small" style="margin:0">${T("سجّل صفوفًا عند "+AR(6)+" أحجام مختلفة على الأقل لفتح الرسم والاستخراج. عندك الآن "+AR(distinct)+" من "+AR(6)+".","Record rows at at least 6 different volumes to unlock the graph and extraction. You currently have "+distinct+" of 6.")}</p>`;
    wrap.innerHTML=html;
  }else if(mnV>60||mxV<100){
    /* Honest span gate (perfection pass audit): a slope fitted to
       volumes bunched at the large end alone is dominated by the
       1 kPa needle rounding and can miss the true constant by
       over 5%, so extraction requires rows spanning the range.
       The note states exactly what is missing and why. */
    const miss=[];
    if(mnV>60)miss.push(T("صفًا عند حجم 60 مل أو أقل","a row at a volume of 60 mL or less"));
    if(mxV<100)miss.push(T("صفًا عند حجم 100 مل أو أكثر","a row at a volume of 100 mL or more"));
    html+=`<p class="small" style="margin:0">${T("الرسم والاستخراج يحتاجان توزيع الأحجام على مدى القياس كله: أضف ","The graph and extraction need the volumes spread over the whole measurement range: add ")+miss.join(T(" و"," and "))+T(" لفتح الاستخراج. الميل المستخرج من أحجام متقاربة عند الطرف الكبير وحده تهيمن عليه أخطاء قراءة الإبرة على تدريج الكيلوباسكال الواحد، فيخرج الثابت بعيدًا عن قيمته الحقيقية."," to unlock the extraction. A slope fitted to volumes bunched at the large end alone is dominated by needle reading errors on the 1 kPa scale, so the constant comes out far from its true value.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const fit=labFit(rows,"invK","P");
    if(!fit||!(fit.slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const slopeK=fit.slope,inter=fit.inter;
      const Cfit=slopeK*1000,Cacc=b.C;
      /* The slope step made explicit, as in Experiments 2 to 9:
         the change of pressure along the fitted line across the
         learner's own inverse volume span, divided by that span,
         is the slope the extraction uses, and Boyle's constant
         follows from that slope times 1000, because the graph's
         inverse volume is plotted in units of 10^-3 per mL. All
         three numbers come from the learner's stored rows and
         the one fit above: display only, the fit is unchanged. */
      const invs=rows.map(r=>r.invK),invLo=Math.min.apply(null,invs),invHi=Math.max.apply(null,invs);
      const dInv=invHi-invLo,dP=slopeK*dInv;
      let mn=Infinity,mxPV=0,sum=0;
      rows.forEach(r=>{mn=Math.min(mn,r.PV);mxPV=Math.max(mxPV,r.PV);sum+=r.PV;});
      const meanPV=sum/rows.length;
      const spread=(mxPV-mn)/meanPV*100;
      const pctErr=Math.abs(Cfit-Cacc)/Cacc*100;
      const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      const nMol=Cacc/1000/(LAB_BOYLE.R*LAB_BOYLE.T)*1000;
      const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
      let mx=0,my=0;rows.forEach(r=>{mx=Math.max(mx,r.invK);my=Math.max(my,r.P);});
      const xMax=Math.max(10,Math.ceil(mx*1.15)),yMax=Math.max(50,Math.ceil(my*1.15/10)*10);
      const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
      let grid="";
      for(let i=0;i<=4;i++){
        const xv=xMax*i/4,yv=yMax*i/4;
        grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(0)}</text>`;
      }
      const pts=rows.map(r=>`<circle class="lab-pt" cx="${X(r.invK).toFixed(1)}" cy="${Y(r.P).toFixed(1)}" r="4.5"/>`).join("");
      const eq="P = "+slopeK.toFixed(2)+" · (10³/V) "+(inter<0?"-":"+")+" "+Math.abs(inter).toFixed(1);
      html+=`
   <p class="small" style="margin:0 0 6px">${T("رسمك من قراءاتك أنت: الضغط P مقابل مقلوب الحجم 1/V من صفوفك، مع خط أفضل مطابقة بالمربعات الصغرى.","Your graph, from your own readings: the pressure P against the inverse volume 1/V from your rows, with a least squares best fit line.")}</p>
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم الضغط مقابل مقلوب الحجم مع خط أفضل مطابقة","Scatter graph of pressure against inverse volume with the best fit line")}">
     <defs><clipPath id="boyClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#boyClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(inter).toFixed(1)}" x2="${X(xMax)}" y2="${Y(inter+slopeK*xMax).toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("مقلوب الحجم 1/V (×10⁻³ مل⁻¹)","Inverse volume 1/V (×10⁻³ mL⁻¹)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("الضغط P (kPa)","Pressure P (kPa)")}</text>
   </svg></div>
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("تغيّر الضغط على خطك عبر مدى مقلوبات أحجامك ΔP","Change of pressure along your line across your inverse volumes, ΔP")}</span><b dir="ltr">${dP.toFixed(1)} kPa</b></div>
     <div class="lab-xrow"><span>${T("مدى مقلوب الحجم لصفوفك Δ(1/V)","Inverse volume span of your rows, Δ(1/V)")}</span><b dir="ltr">${dInv.toFixed(2)} (10⁻³ mL⁻¹)</b></div>
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = ΔP ÷ Δ(1/V)","Slope of the best fit line = ΔP ÷ Δ(1/V)")}</span><b dir="ltr">${dP.toFixed(1)} ÷ ${dInv.toFixed(2)} = ${slopeK.toFixed(2)} kPa / (10⁻³ mL⁻¹)</b></div>
     <div class="lab-xrow"><span>${T("ثابت بويل من ميلك: P × V","Boyle constant from your slope: P × V")}</span><b dir="ltr">${Cfit.toFixed(0)} kPa·mL</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">P × V = slope × 1000 = ${slopeK.toFixed(2)} × 1000 = ${Cfit.toFixed(0)} kPa·mL</p>
     <div class="lab-xrow"><span>${T("متوسط P × V من صفوفك","Mean P × V of your rows")}</span><b dir="ltr">${meanPV.toFixed(0)} kPa·mL</b></div>
     <div class="lab-xrow"><span>${T("تشتت P × V حول متوسطه","Spread of P × V about its mean")}</span><b dir="ltr">${spread.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("الثابت المقبول لكمية غاز هذه الجلسة عند ","Accepted constant for this session's amount of gas at ")}${LAB_BOYLE.T} K</span><b dir="ltr">${Cacc.toFixed(0)} kPa·mL</b></div>
     <div class="lab-xrow"><span>${T("كمية الغاز المحبوسة n","Trapped amount of gas n")}</span><b dir="ltr">${nMol.toFixed(2)} mmol</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="boyFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#boyFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const explain=T(
          "رسمت الضغط P مقابل مقلوب الحجم 1/V من قراءاتك أنت على مقياس الضغط، فجاء ميل خط أفضل مطابقة "+slopeK.toFixed(2)+" kPa لكل 10⁻³ مل⁻¹، أي ثابت بويل P في V يساوي "+Cfit.toFixed(0)+" kPa·مل. ومتوسط حاصل الضرب من صفوفك نفسها "+meanPV.toFixed(0)+" kPa·مل بتشتت "+spread.toFixed(1)+"٪ حول متوسطه، وهو مقياس مباشر لمدى ثبات حاصل الضرب كما يطالب القانون. الثابت المقبول لكمية غاز هذه الجلسة عند 298 K هو "+Cacc.toFixed(0)+" kPa·مل، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. رسم مقلوب الحجم هو ما حول منحنى بويل إلى خط مستقيم يمكن قياس ميله، ودقة قراءتك للإبرة على تدريج الكيلوباسكال الواحد وتوزيع أحجامك على المدى كله هما ما جعلا الميل دقيقًا.",
          "You plotted the pressure P against the inverse volume 1/V from your own pressure gauge readings, and the slope of the best fit line came out as "+slopeK.toFixed(2)+" kPa per 10^-3 mL^-1, that is, a Boyle constant P times V of "+Cfit.toFixed(0)+" kPa mL. The mean product from your own rows is "+meanPV.toFixed(0)+" kPa mL with a spread of "+spread.toFixed(1)+"% about its mean, a direct measure of how constant the product stayed, exactly as the law demands. The accepted constant for this session's amount of gas at 298 K is "+Cacc.toFixed(0)+" kPa mL, a percentage error of "+pctErr.toFixed(1)+"%. Plotting the inverse volume is what turned Boyle's curve into a straight line whose slope can be measured, and the care of your needle readings on the 1 kPa scale, together with spreading your volumes over the whole range, is what made the slope accurate.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintBoyleData(session);};});
}

/* ============================================================
   Exp 24: ARCHIMEDES BENCH. The object hangs on a cord from a
   HOIST on the stand arm over the tank; the spring force meter
   shows its weight in air, and the hoist lowers it into the
   liquid until fully immersed, hanging clear of the tank
   floor, when the meter shows the apparent weight. A further
   lowering rests it on the floor, where the cord goes slack
   and the meter reads zero. The graduated cylinder pair below
   shows the same object displacing its volume. All three
   readings are the learner's own; the row's buoyant force is
   the difference of their two weight readings, and the
   predicted force uses the stated liquid density and their
   displaced volume.
   ============================================================ */
/* Archimedes scene (perfection pass): the reading geometry is
   EXACTLY as built: the liquid surface rests at ARC_SURF, the
   body's top edge travels from ARC_TOP_AIR by ARC_TRAVEL to
   the immersed detent and on to the tank floor at ARC_FLOOR,
   the same constants the force model archForceAt uses, so the
   drawn body and the meter can never disagree. What changed
   is the rendering only: a shaded retort stand with a hoist
   drum and crank on its arm, a glass tank with reflections
   and a meniscus surface standing on a bench surface, and the
   sample drawn as a shaded metal block of its own material
   with an eyelet and a stamped name. */
const ARC_MATS={
  brass:{g:"arcBrassG",ink:"#4a3405"},
  aluminium:{g:"arcAluG",ink:"#2c343a"},
  steel:{g:"arcSteelG",ink:"#22303c"},
  lead:{g:"arcLeadG",ink:"#f2f4f6"}
};
function archSceneSVG(b){
  const O=LAB_ARCH.objects[b.obj],M=ARC_MATS[b.obj];
  const topY=arcTopY(b.pos);
  const sub=Math.max(0,Math.min(ARC_BODY_H,topY+ARC_BODY_H-ARC_SURF));
  const slack=b.pos>1.05;
  const liqG=b.liq==="water"?"arcWatG":"arcSaltG";
  const cordY=topY-8,midY=(45+cordY)/2;
  const cord=slack
    ?`<path d="M200 45 Q172 ${(midY+18).toFixed(1)} 200 ${cordY}" fill="none" stroke="var(--muted)" stroke-width="2"/>`
    :`<line x1="200" y1="45" x2="200" y2="${cordY}" stroke="var(--ink)" stroke-width="2"/>`;
  return `<svg viewBox="0 0 360 300" role="img" aria-label="${T("جسم معدني يتدلى من رافعة على حامل فوق حوض سائل ويمكن إنزاله فيه حتى يرتاح على قاعه","A metal body hanging from a hoist on a stand above a tank of liquid, which can be lowered into it until it rests on its bottom")}">
   <defs>
    <linearGradient id="arcWatG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgb(150,195,225)"/><stop offset="1" stop-color="rgb(84,150,205)"/>
    </linearGradient>
    <linearGradient id="arcSaltG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgb(148,208,192)"/><stop offset="1" stop-color="rgb(64,158,146)"/>
    </linearGradient>
    <linearGradient id="arcGlassG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".30"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".06"/><stop offset="1" stop-color="#ffffff" stop-opacity=".22"/>
    </linearGradient>
    <linearGradient id="arcMetalG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/>
    </linearGradient>
    <linearGradient id="arcStandG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8b939b"/><stop offset="1" stop-color="#565d64"/>
    </linearGradient>
    <linearGradient id="arcBrassG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eed488"/><stop offset="1" stop-color="#b98a2e"/>
    </linearGradient>
    <linearGradient id="arcAluG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eef1f4"/><stop offset="1" stop-color="#a7b0b8"/>
    </linearGradient>
    <linearGradient id="arcSteelG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c3cedb"/><stop offset="1" stop-color="#71808f"/>
    </linearGradient>
    <linearGradient id="arcLeadG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a8087"/><stop offset="1" stop-color="#3a3e44"/>
    </linearGradient>
   </defs>
   <ellipse cx="182" cy="289" rx="150" ry="4" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="286" width="344" height="7"/>
   <rect class="pp-benchfront" x="8" y="293" width="344" height="7"/>
   <rect x="14" y="274" width="78" height="11" rx="3" fill="url(#arcStandG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="45" y="22" width="8" height="254" fill="url(#arcMetalG)" stroke="var(--ink)" stroke-width=".8"/>
   <rect x="45" y="17" width="214" height="9" rx="3" fill="url(#arcStandG)" stroke="var(--ink)" stroke-width="1"/>
   <circle cx="49" cy="21.5" r="4.5" fill="url(#arcMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <path d="M114 ${ARC_SURF} Q220 ${ARC_SURF+4} 326 ${ARC_SURF} L326 268 Q326 280 314 280 L126 280 Q114 280 114 268 Z" fill="url(#${liqG})" opacity=".55"/>
   <path class="ins-glass" d="M110 148 L110 272 Q110 284 122 284 L318 284 Q330 284 330 272 L330 148"/>
   <path d="M110 148 L110 272 Q110 284 122 284 L318 284 Q330 284 330 272 L330 148" fill="url(#arcGlassG)" stroke="none"/>
   <path d="M114 ${ARC_SURF} Q220 ${ARC_SURF+4} 326 ${ARC_SURF} L326 268 Q326 280 314 280 L126 280 Q114 280 114 268 Z" fill="url(#${liqG})" opacity=".28"/>
   <path class="ins-meniscus" d="M114 ${ARC_SURF} Q220 ${ARC_SURF+4} 326 ${ARC_SURF}"/>
   <line class="ins-datum" x1="110" y1="${ARC_SURF}" x2="330" y2="${ARC_SURF}" opacity=".45"/>
   <path d="M106 148 Q220 140 334 148" fill="none" stroke="var(--muted)" stroke-width="2"/>
   <rect class="pp-glass" x="119" y="158" width="8" height="108" rx="4"/>
   <rect class="pp-glass" x="316" y="166" width="4" height="84" rx="2"/>
   <text class="ins-num-sm" x="322" y="168" text-anchor="end">${LANG==="en"?LAB_ARCH.liquids[b.liq].en:LAB_ARCH.liquids[b.liq].ar}</text>
   <rect x="195" y="26" width="10" height="5" fill="url(#arcMetalG)" stroke="var(--ink)" stroke-width=".8"/>
   <circle cx="200" cy="36" r="11" fill="url(#arcMetalG)" stroke="var(--ink)" stroke-width="1.3"/>
   <circle cx="200" cy="36" r="4" fill="none" stroke="var(--ink)" stroke-width="1.1" opacity=".65"/>
   <g transform="rotate(${(b.pos*320).toFixed(1)} 200 36)">
     <line x1="200" y1="36" x2="200" y2="20" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/>
     <circle cx="200" cy="17" r="4.2" class="ins-flag" stroke="var(--ink)" stroke-width="1"/>
   </g>
   <circle cx="200" cy="36" r="2.6" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1"/>
   ${cord}
   <circle cx="200" cy="${(topY-3).toFixed(1)}" r="5" fill="none" stroke="var(--ink)" stroke-width="2"/>
   <rect x="168" y="${topY.toFixed(1)}" width="64" height="${ARC_BODY_H}" rx="5" fill="url(#${M.g})" stroke="var(--ink)" stroke-width="1.3"/>
   <rect x="175" y="${(topY+5).toFixed(1)}" width="9" height="32" rx="4" fill="#ffffff" opacity=".25"/>
   <path d="M168 ${(topY+33).toFixed(1)} L232 ${(topY+33).toFixed(1)} L232 ${(topY+37).toFixed(1)} Q232 ${(topY+42).toFixed(1)} 227 ${(topY+42).toFixed(1)} L173 ${(topY+42).toFixed(1)} Q168 ${(topY+42).toFixed(1)} 168 ${(topY+37).toFixed(1)} Z" fill="#000" opacity=".08"/>
   ${sub>0?`<rect x="168" y="${ARC_SURF}" width="64" height="${(topY+ARC_BODY_H-ARC_SURF).toFixed(1)}" fill="url(#${liqG})" opacity=".35"/>`:""}
   ${sub>=ARC_BODY_H?`<circle cx="183" cy="${(topY+12).toFixed(1)}" r="1.7" fill="#ffffff" opacity=".55"/><circle cx="221" cy="${(topY+22).toFixed(1)}" r="1.3" fill="#ffffff" opacity=".5"/><circle cx="207" cy="${(topY+6).toFixed(1)}" r="1.1" fill="#ffffff" opacity=".45"/>`:""}
   <text x="200" y="${(topY+26).toFixed(1)}" text-anchor="middle" style="fill:${M.ink};font-size:10.5px;font-weight:700">${LANG==="en"?O.en:O.ar}</text>
   <rect id="arcCrankHit" x="170" y="0" width="60" height="58" fill="#ffffff" opacity="0" role="button" aria-label="${T("رافعة الإنزال: المس ذراع التدوير لإنزال الجسم أو رفعه","The lowering hoist: tap the crank to lower or lift the body")}" style="cursor:pointer"/>
  </svg>`;
}
function buildArchBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.pos===undefined){b.pos=b.immersed?1:0;b.hoist=b.immersed?"immersed":"air";b.travelling=false;b.posFrom=b.pos;b.posTo=b.pos;b.dest=b.hoist;b.waArmed=!!b.immersed;}
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("سائل الحوض:","Tank liquid:")}</p>
   <div class="lab-matrow" id="arcLiqs"></div>
   <p class="small" style="margin:0 0 6px">${T("الجسم:","Body:")}</p>
   <div class="lab-matrow" id="arcObjs"></div>
   <p class="small" id="arcState" style="margin:0 0 10px"></p>
   <div class="lab-duo">
     <div class="lab-scene" id="arcScene" dir="ltr"></div>
     <div>
       <div class="lab-scene" id="arcMeter" dir="ltr"></div>
       <button class="btn primary block" id="arcToggle" style="margin-top:10px;min-height:52px"></button>
       <button class="btn ghost block" id="arcBottom" style="margin-top:8px;min-height:44px"></button>
       <p class="small" id="arcMode" style="margin-top:8px"></p>
     </div>
   </div>
   <p class="small" id="arcHoistNote" style="margin-top:8px"></p>
   <div class="lab-scene" id="arcCyl" dir="ltr" style="margin-top:10px"></div>
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" for="arcInW">${T("الوزن في الهواء","Weight in air")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="arcInW" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">N</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="arcInWa">${T("الوزن الظاهري مغمورًا","Apparent weight immersed")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="arcInWa" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">N</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="arcInV1">${T("مستوى الأسطوانة قبل الغمر","Cylinder level before immersion")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="arcInV1" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mL</span></div></div>
     <div class="lab-field"><label class="fldlbl" for="arcInV2">${T("مستوى الأسطوانة بعد الغمر","Cylinder level after immersion")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="arcInV2" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mL</span></div></div>
   </div>
   <button class="btn amber block" id="arcRecord" style="margin-top:12px;min-height:52px">${T("تسجيل الصف","Record row")}</button>
   <p class="small lab-hint" id="arcHint"></p>
   <div id="arcData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#arcHint");
  const clearInputs=()=>{["#arcInW","#arcInWa","#arcInV1","#arcInV2"].forEach(s=>{const el=q(s);if(el)el.value="";});};
  const paintChips=()=>{
    const w=q("#arcLiqs");if(!w)return;
    w.innerHTML=Object.keys(LAB_ARCH.liquids).map(k=>`<button type="button" class="lab-chip${k===b.liq?" on":""}" data-liq="${k}">${LANG==="en"?LAB_ARCH.liquids[k].en:LAB_ARCH.liquids[k].ar}</button>`).join("");
    w.querySelectorAll("button[data-liq]").forEach(x=>{x.onclick=()=>{if(b.travelling||x.dataset.liq===b.liq)return;b.liq=x.dataset.liq;b.waArmed=false;clearInputs();paintAll();};});
    const o=q("#arcObjs");if(!o)return;
    o.innerHTML=Object.keys(LAB_ARCH.objects).map(k=>`<button type="button" class="lab-chip${k===b.obj?" on":""}${session.rows.some(r=>r.obj===k)?" done":""}" data-obj="${k}">${LANG==="en"?LAB_ARCH.objects[k].en:LAB_ARCH.objects[k].ar}</button>`).join("");
    o.querySelectorAll("button[data-obj]").forEach(x=>{x.onclick=()=>{b.obj=x.dataset.obj;b.travelling=false;b.hoist="air";b.pos=0;b.dest="air";b.waArmed=false;clearInputs();paintAll();};});
  };
  /* The hoist travels between its detents over about a second
     and a half. Starting a travel never clears typed readings
     (the weight in air is read before the lowering, and must
     survive it), but changing the body or the liquid does,
     because every reading belongs to the body and liquid it
     was measured on. */
  const startTravel=dest=>{
    if(b.travelling)return;
    b.dest=dest;b.posFrom=b.pos;b.posTo=dest==="immersed"?1:(dest==="bottom"?ARC_POS_BOT:0);
    b.travelling=true;b.hoistT0=performance.now();
    paintScene();
    hint.textContent=T("الرافعة تتحرك: انتظر حتى يستقر الجسم قبل قراءة المقياس أو التسجيل.","The hoist is moving: wait until the body settles before reading the meter or recording.");
  };
  const hoistToggle=()=>{
    if(b.travelling)return;
    if(b.hoist==="air")startTravel("immersed");
    else if(b.hoist==="immersed")startTravel("air");
    else if(b.hoist==="bottom")startTravel("immersed");
  };
  const paintScene=()=>{
    const sc=q("#arcScene"),mt=q("#arcMeter"),cy=q("#arcCyl"),st=q("#arcState"),md=q("#arcMode"),tg=q("#arcToggle"),bt=q("#arcBottom"),nt=q("#arcHoistNote");
    if(!sc||!mt||!cy||!st)return;
    sc.innerHTML=archSceneSVG(b);
    const crank=sc.querySelector("#arcCrankHit");
    if(crank)crank.onclick=hoistToggle;
    mt.innerHTML=LAB_INSTRUMENTS.forceMeter(archForceAt(b));
    cy.innerHTML=LAB_INSTRUMENTS.cylinders(b.v1s[b.obj],b.v1s[b.obj]+b.vols[b.obj]);
    const L=LAB_ARCH.liquids[b.liq];
    st.innerHTML=T("سائل الحوض: ","Tank liquid: ")+"<b>"+(LANG==="en"?L.en:L.ar)+"</b>"+T(" · كثافته المعلنة "," · its stated density ")+"<b dir=\"ltr\">ρ = "+L.rho+" kg/m³</b>"+T(" · عجلة الجاذبية المعلنة "," · stated gravitational acceleration ")+"<b dir=\"ltr\">g = "+LAB_ARCH.g+" m/s²</b>";
    if(tg){
      tg.disabled=b.travelling;
      tg.textContent=b.travelling?T("الجسم يسافر على الرافعة…","The body is travelling on the hoist…")
        :b.hoist==="immersed"?T("رفع الجسم من السائل","Lift the body out of the liquid")
        :b.hoist==="bottom"?T("رفع الجسم عن قاع الحوض","Lift the body off the bottom of the tank")
        :T("إنزال الجسم في السائل بالرافعة","Lower the body into the liquid with the hoist");
    }
    if(bt){
      bt.style.display=(!b.travelling&&b.hoist==="immersed")?"":"none";
      bt.textContent=T("إنزال الجسم حتى يرتاح على قاع الحوض","Lower the body until it rests on the bottom of the tank");
    }
    if(md)md.textContent=b.travelling
      ?(b.dest==="air"
        ?T("الجسم يسافر إلى أعلى على الرافعة: قراءة المقياس أثناء السفر ليست وزنًا صالحًا، فانتظر حتى يستقر في الهواء.","The body is travelling up on the hoist: the meter reading during travel is not a valid weighing, so wait until it settles in air.")
        :T("الجسم يسافر إلى أسفل على الرافعة: غمره جزئي أثناء السفر وقراءة المقياس ليست وزنًا صالحًا، فانتظر حتى يستقر.","The body is travelling down on the hoist: its immersion is only partial during travel and the meter reading is not a valid weighing, so wait until it settles."))
      :b.hoist==="immersed"
      ?T("الجسم مغمور بالكامل الآن ومعلّق بعيدًا عن قاع الحوض: اقرأ وزنه الظاهري على مقياس القوة.","The body is now fully immersed, hanging clear of the bottom of the tank: read its apparent weight on the force meter.")
      :b.hoist==="bottom"
      ?T("الجسم مرتاح على قاع الحوض والحبل مرتخٍ: المقياس يقرأ صفرًا لأن القاع يحمل الجسم، فهذه ليست قراءة وزن ظاهري. ارفع الجسم حتى يتدلى مغمورًا بالكامل بعيدًا عن القاع.","The body is resting on the bottom of the tank and the cord is slack: the meter reads zero because the bottom carries the body, so this is not an apparent weight reading. Lift the body until it hangs fully immersed, clear of the bottom.")
      :T("الجسم في الهواء الآن: اقرأ وزنه على مقياس القوة، ثم أنزله بالرافعة في السائل.","The body is in air now: read its weight on the force meter, then lower it into the liquid with the hoist.");
    if(nt)nt.textContent=b.travelling
      ?T("الرافعة في منتصف السفر: لا يمكن تسجيل أي صف حتى يستقر الجسم عند أحد مواضعه.","The hoist is mid-travel: no row can be recorded until the body settles at one of its positions.")
      :b.hoist==="bottom"
      ?T("الجسم على قاع الحوض: التسجيل مرفوض في هذه الحالة، لأن القاع يحمل الجسم فلا تقيس قوة الطفو شيئًا منه.","The body is on the bottom of the tank: recording is refused in this state, because the bottom carries the body, so the buoyant force carries none of it.")
      :T("كل صف مسجل يحمل حالة الغمر التي قيس فيها وزنه الظاهري: مغمور بالكامل ومعلّق بعيدًا عن قاع الحوض.","Every recorded row carries the immersion state its apparent weight was measured in: fully immersed and hanging clear of the bottom of the tank.");
  };
  const paintAll=()=>{paintChips();paintScene();paintArchData(session);};
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#arcToggle").onclick=hoistToggle;
  q("#arcBottom").onclick=()=>{if(!b.travelling&&b.hoist==="immersed")startTravel("bottom");};
  q("#arcRecord").onclick=()=>{
    /* Hoist gates first: a row is a pair of weighings, and a
       weighing only exists at a settled detent. While the body
       travels its immersion is partial; while it rests on the
       tank floor the floor carries it; and the apparent weight
       must have been measurable during this measurement, with
       the body settled fully immersed, before any row is
       accepted. */
    if(b.travelling){hint.textContent=T("الجسم ما زال يسافر على الرافعة: انتظر حتى يستقر تمامًا قبل التسجيل، فقراءة المقياس أثناء السفر ليست قراءة صالحة.","The body is still travelling on the hoist: wait until it settles completely before recording, because the meter reading during travel is not a valid reading.");return;}
    if(b.hoist==="bottom"){hint.textContent=T("الجسم مرتاح على قاع الحوض والقاع يحمله: ارفعه بالرافعة حتى يتدلى مغمورًا بالكامل بعيدًا عن القاع، ثم اقرأ وزنه الظاهري وسجل الصف.","The body is resting on the bottom of the tank and the bottom carries it: raise it with the hoist until it hangs fully immersed, clear of the bottom, then read its apparent weight and record the row.");return;}
    if(!b.waArmed&&b.hoist!=="immersed"){hint.textContent=T("أنزل الجسم بالرافعة حتى ينغمر بالكامل ويستقر معلّقًا بعيدًا عن القاع واقرأ وزنه الظاهري أولًا، فلا صف يُسجل قبل أن يُقاس الوزن الظاهري في حالة الغمر الكامل.","Lower the body with the hoist until it is fully immersed and settled, hanging clear of the bottom, and read its apparent weight first: no row is recorded before the apparent weight has been measured in the fully immersed state.");return;}
    const wRaw=parseReading(q("#arcInW").value),waRaw=parseReading(q("#arcInWa").value),v1Raw=parseReading(q("#arcInV1").value),v2Raw=parseReading(q("#arcInV2").value);
    if(isNaN(wRaw)||!(wRaw>0)){hint.textContent=T("اكتب قراءة الوزن في الهواء من مقياس القوة بالنيوتن أولًا.","Type the weight in air reading from the force meter, in newtons, first.");return;}
    if(isNaN(waRaw)||!(waRaw>0)){hint.textContent=T("اكتب قراءة الوزن الظاهري والجسم مغمور بالكامل بالنيوتن.","Type the apparent weight reading with the body fully immersed, in newtons.");return;}
    if(isNaN(v1Raw)||isNaN(v2Raw)){hint.textContent=T("اكتب قراءتي مستوى الأسطوانة قبل الغمر وبعده بالملليلتر، فالثانية أكبر دائمًا.","Type the two cylinder level readings, before and after immersion, in millilitres; the second is always the larger.");return;}
    /* Each typed reading is rounded once, here at record time,
       to the granularity of the instrument it was read on (the
       meter's 0.1 N, the cylinders' 2 mL) and checked against
       that instrument's span (10 N, 100 mL): the stored row is
       exactly what the instruments showed, and the table and
       the extraction work on the stored row alone. */
    const W=Math.round(wRaw*10)/10,Wa=Math.round(waRaw*10)/10,v1=Math.round(v1Raw/2)*2,v2=Math.round(v2Raw/2)*2;
    if(!(W>0)){hint.textContent=T("اكتب قراءة الوزن في الهواء من مقياس القوة بالنيوتن أولًا.","Type the weight in air reading from the force meter, in newtons, first.");return;}
    if(!(Wa>0)){hint.textContent=T("اكتب قراءة الوزن الظاهري والجسم مغمور بالكامل بالنيوتن.","Type the apparent weight reading with the body fully immersed, in newtons.");return;}
    if(W>10||Wa>10){hint.textContent=T("قراءة وزن تتجاوز نهاية تدريج مقياس القوة البالغة 10 نيوتن: راجع قراءتك على المقياس.","A weight reading runs past the end of the force meter's 10 N scale: check your reading on the meter.");return;}
    if(v1<0||v2>100){hint.textContent=T("مستوى الأسطوانة يجب أن يقع بين 0 و100 مل على تدريجها: راجع قراءتك.","A cylinder level must lie between 0 and 100 mL on its scale: check your reading.");return;}
    if(Wa>=W){hint.textContent=T("الوزن الظاهري مغمورًا أصغر دائمًا من الوزن في الهواء بمقدار قوة الطفو: راجع قراءتيك.","The apparent weight immersed is always smaller than the weight in air by the buoyant force: check your two readings.");return;}
    if(!(v2>v1)){hint.textContent=T("اكتب قراءتي مستوى الأسطوانة قبل الغمر وبعده بالملليلتر، فالثانية أكبر دائمًا.","Type the two cylinder level readings, before and after immersion, in millilitres; the second is always the larger.");return;}
    const vol=v2-v1;
    const rhoL=LAB_ARCH.liquids[b.liq].rho;
    const row={obj:b.obj,liq:b.liq,st:"imm",W:W,Wa:Wa,Fb:Math.round((W-Wa)*100)/100,V:vol,Fpred:Math.round(rhoL*LAB_ARCH.g*vol*1e-6*1000)/1000};
    const ix=session.rows.findIndex(rw=>rw.obj===row.obj&&rw.liq===row.liq);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    clearInputs();
    b.waArmed=false;
    paintAll();
    hint.textContent=T("سُجل الصف في الجدول. اختر جسمًا آخر وكرر القياس.","Row recorded in the table. Choose another body and repeat the measurement.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: while
     the hoist travels it drives the body position, the crank
     and the meter from the single force model archForceAt;
     on settling at the immersed detent the apparent weight
     becomes measurable for this measurement (waArmed). */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){session._arcLoop=false;return;}
    if(b.travelling){
      const p=Math.min(1,(performance.now()-b.hoistT0)/1500);
      const e=p*p*(3-2*p);
      b.pos=b.posFrom+(b.posTo-b.posFrom)*e;
      if(p>=1){
        b.pos=b.posTo;b.travelling=false;b.hoist=b.dest;
        if(b.dest==="immersed")b.waArmed=true;
        paintScene();
        hint.textContent=b.hoist==="immersed"
          ?T("استقر الجسم مغمورًا بالكامل ومعلّقًا بعيدًا عن القاع: اقرأ وزنه الظاهري الآن.","The body has settled fully immersed, hanging clear of the bottom: read its apparent weight now.")
          :b.hoist==="bottom"
          ?T("الجسم الآن مرتاح على قاع الحوض والحبل مرتخٍ: ارفعه بالرافعة قبل أي قياس.","The body is now resting on the bottom of the tank with the cord slack: lift it with the hoist before any measurement.")
          :T("استقر الجسم في الهواء: اقرأ وزنه، أو أنزله من جديد.","The body has settled in air: read its weight, or lower it again.");
      }else{
        const sc=q("#arcScene"),mt=q("#arcMeter");
        if(sc){sc.innerHTML=archSceneSVG(b);const crank=sc.querySelector("#arcCrankHit");if(crank)crank.onclick=hoistToggle;}
        if(mt)mt.innerHTML=LAB_INSTRUMENTS.forceMeter(archForceAt(b));
      }
    }
    window.__raf=requestAnimationFrame(loop);
  };
  if(!session._arcLoop){session._arcLoop=true;window.__raf=requestAnimationFrame(loop);}
}
function paintArchData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#arcData");if(!wrap)return;
  const rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const head=`<th>${T("الجسم","Body")}</th><th>${T("السائل","Liquid")}</th><th>${T("الوزن في الهواء (N)","Weight in air (N)")}</th><th>${T("الوزن الظاهري (N)","Apparent weight (N)")}</th><th>${T("قوة الطفو من قراءاتك (N)","Buoyant force from your readings (N)")}</th><th>${T("الحجم المزاح (مل)","Displaced volume (mL)")}</th><th>${T("قوة الطفو المتوقعة ρgV (N)","Predicted buoyant force ρgV (N)")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td>${LANG==="en"?LAB_ARCH.objects[r.obj].en:LAB_ARCH.objects[r.obj].ar}${r.st==="imm"?`<div class="small" style="opacity:.75">${T("الوزن الظاهري قيس مغمورًا بالكامل، معلّقًا بعيدًا عن القاع","Apparent weight measured fully immersed, hanging clear of the bottom")}</div>`:""}</td><td>${LANG==="en"?LAB_ARCH.liquids[r.liq].en:LAB_ARCH.liquids[r.liq].ar}</td><td dir="ltr">${(+r.W).toFixed(1)}</td><td dir="ltr">${(+r.Wa).toFixed(1)}</td><td dir="ltr">${(+r.Fb).toFixed(2)}</td><td dir="ltr">${(+r.V).toFixed(0)}</td><td dir="ltr">${(+r.Fpred).toFixed(3)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <p class="small" style="margin:4px 0 0">${T("قوة الطفو في كل صف هي فرق قراءتيك للوزنين، وقوة الطفو المتوقعة محسوبة من كثافة السائل المعلنة وحجم الإزاحة الذي قسته أنت.","The buoyant force in each row is the difference of your two weight readings, and the predicted buoyant force is computed from the stated liquid density and the displaced volume you measured.")}</p>
   <h3 style="margin-top:14px">${T("الاستخراج والمقارنة","Extraction and comparison")}</h3>`;
  const distinct=new Set(rows.map(r=>r.obj)).size;
  if(distinct<3){
    html+=`<p class="small" style="margin:0">${T("سجّل قياسات لـ "+AR(3)+" أجسام مختلفة على الأقل لفتح الاستخراج. عندك الآن "+AR(distinct)+" من "+AR(3)+".","Record measurements for at least 3 different bodies to unlock the extraction. You currently have "+distinct+" of 3.")}</p>`;
    wrap.innerHTML=html;
  }else{
    let sumErr=0;
    const cmpRows=rows.map(r=>{
      const err=Math.abs(r.Fb-r.Fpred)/r.Fpred*100;sumErr+=err;
      return `<tr><td>${LANG==="en"?LAB_ARCH.objects[r.obj].en:LAB_ARCH.objects[r.obj].ar}</td><td>${LANG==="en"?LAB_ARCH.liquids[r.liq].en:LAB_ARCH.liquids[r.liq].ar}</td><td dir="ltr">${(+r.Fb).toFixed(2)}</td><td dir="ltr">${(+r.Fpred).toFixed(3)}</td><td dir="ltr">${err.toFixed(1)}%</td></tr>`;
    }).join("");
    const meanErr=sumErr/rows.length;
    const score=Math.max(0,Math.min(100,Math.round(100-meanErr)));
    html+=`
   <table class="tt"><thead><tr><th>${T("الجسم","Body")}</th><th>${T("السائل","Liquid")}</th><th>${T("قوة الطفو المقيسة (N)","Measured buoyant force (N)")}</th><th>${T("قوة الطفو المتوقعة (N)","Predicted buoyant force (N)")}</th><th>${T("نسبة الخطأ","Error")}</th></tr></thead><tbody>${cmpRows}</tbody></table>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("متوسط نسبة الخطأ في قياساتك","Mean percentage error of your measurements")}</span><b dir="ltr">${meanErr.toFixed(1)}%</b></div>
     <p class="small" style="margin:4px 0 0">${T("قوة الطفو المقيسة هي فرق وزني الجسم في الهواء ومغمورًا كما قرأتهما أنت على مقياس القوة، والمتوقعة هي ρ في g في V من كثافة السائل المعلنة وحجم الإزاحة الذي قسته بالأسطوانة المدرجة.","The measured buoyant force is the difference of the body's weights in air and immersed, as you read them on the force meter, and the predicted one is rho times g times V from the stated liquid density and the displaced volume you measured with the graduated cylinder.")}</p>
   </div>
   <button class="btn primary block" id="arcFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    wrap.innerHTML=html;
    const fb=wrap.querySelector("#arcFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "قست قوة الطفو على "+AR(rows.length)+" قياسات لأجسام مختلفة بفرق قراءتيك على مقياس القوة بين الهواء والغمر الكامل، وقارنت كل قياس بقوة الطفو المتوقعة ρ في g في V من كثافة السائل المعلنة وحجم الإزاحة الذي قسته بالأسطوانة المدرجة، فجاء متوسط نسبة الخطأ "+meanErr.toFixed(1)+"٪. اتفاق الفرق بين وزنين قرأتهما بنفسك مع وزن السائل المزاح المحسوب من حجم قسته بعينك هو التحقق التجريبي نفسه من قاعدة أرخميدس، ومصدر الخطأ الأكبر هو تدريج مقياس القوة 0.1 نيوتن حين تكون قوة الطفو نفسها صغيرة.",
        "You measured the buoyant force in "+rows.length+" measurements of different bodies as the difference of your force meter readings between air and full immersion, and compared each measurement with the predicted buoyant force rho times g times V from the stated liquid density and the displaced volume you measured with the graduated cylinder; the mean percentage error came out as "+meanErr.toFixed(1)+"%. The agreement between a difference of two weights you read yourself and the weight of displaced liquid computed from a volume you read by eye is itself the experimental verification of Archimedes' principle, and the largest error source is the 0.1 N division of the force meter when the buoyant force itself is small.");
      completeExp(session.exp,score,explain);
    };
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintArchData(session);buildArchBench(session);};});
}

/* ============================================================
   Exp 25: RESONANCE TUBE BENCH (perfection pass). A vertical
   tube stands in a tall water reservoir cylinder on a retort
   stand; the slider sets the water level, and with it the air
   column length, read on the ruler scale beside the tube,
   whose reading geometry is untouched (2.42 px per cm from
   the mouth datum at y = 66, ticks on the same x = 130 line,
   the same setmark and L dimension line). The sound level
   meter answers the set length instantly with the true level
   of the fork's sound at 1 dB granularity: near the background
   except at the two resonance lengths of the chosen fork,
   where it peaks sharply. The learner hunts the peaks,
   captures L1 and L2 at them, and records the fork. The pass
   adds the reservoir's brass DRAIN TAP as a real control:
   open, it drains the water into a cup so the level falls
   along the slider grid (0.5 cm steps) while the meter sweeps
   through the resonances; while it is open the level is
   moving, so the capture and record buttons refuse and the
   slider is locked, and closing the tap holds the level. The
   tap state lives in the bench state and survives repaints.
   ============================================================ */
/* RES_GEOM: the ONE measurement-geometry definition of this
   bench (the Experiment 34 rule). The ruler datum and its
   pixel-per-centimetre scale, the water column drag region
   and the level grip drawn on the surface line at its right
   end (part of that same drag target), the drain tap hit
   rectangle and the control deck drawn at
   the foot of the scene (four step pads and the standing
   length window) are defined here once; the scene drawing,
   the vertical drag conversion, every hit test and the
   recorded length all read these numbers and nothing else,
   so the drawn instrument and the recorded value can never
   drift apart. Lengths stand on the shipped 0.5 cm grid. */
const RES_GEOM={W:360,H:380,YT:66,PPC:2.42,
  drag:{x:130,y:54,w:170,h:252},
  grip:{x:286,w:18,dy:-7,h:14},
  tap:{x:235,y:234,w:40,h:55},
  deck:{x:4,y:328,w:352,h:46},
  padM2:{x:12,y:342,w:36,h:22},padM:{x:52,y:342,w:36,h:22},padP:{x:92,y:342,w:36,h:22},padP2:{x:132,y:342,w:36,h:22},
  win:{x:180,y:342,w:168,h:22}};
function resLtoY(L){return RES_GEOM.YT+L*RES_GEOM.PPC;}
function resYtoL(y){return Math.max(5,Math.min(95,Math.round((y-RES_GEOM.YT)/RES_GEOM.PPC*2)/2));}
function resDeckSVG(b){
  const G=RES_GEOM;
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${(g.y+15).toFixed(1)}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:11px;font-weight:700">${label}</text>`;
  const lbl=(x,txt)=>`<text x="${x}" y="339" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${txt}</text>`;
  return `<rect x="${G.deck.x}" y="${G.deck.y}" width="${G.deck.w}" height="${G.deck.h}" rx="7" fill="#232932" stroke="#12161c" stroke-width="0.8"/>
   ${lbl(90,T("خطوات مستوى الماء (cm)","WATER LEVEL STEPS (cm)"))}${lbl(264,T("الطول الواقف L","STANDING LENGTH L"))}
   ${pad(G.padM2,"−2",b.sel==="padM2")}${pad(G.padM,"−0.5",b.sel==="padM")}${pad(G.padP,"+0.5",b.sel==="padP")}${pad(G.padP2,"+2",b.sel==="padP2")}
   <rect x="${G.win.x}" y="${G.win.y}" width="${G.win.w}" height="${G.win.h}" rx="5" fill="#0b1a21" stroke="${b.sel==="level"?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${b.sel==="level"?2.2:1.2}"/>
   <text x="${G.win.x+G.win.w/2}" y="${G.win.y+15}" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:12px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">L = ${b.L.toFixed(1)} cm</text>`;
}
function resSceneSVG(b){
  const G=RES_GEOM,PPC=G.PPC,YT=G.YT;
  const wy=resLtoY(b.L);
  const tapOpen=!!b.tapOpen;
  let scale="";
  for(let cm=0;cm<=95;cm++){
    const y=YT+cm*PPC,len=cm%10===0?13:(cm%5===0?9:5);
    scale+=`<line class="${cm%10===0?"ins-tick-l":"ins-tick"}" x1="${(130-len).toFixed(1)}" y1="${y.toFixed(1)}" x2="130" y2="${y.toFixed(1)}"/>`;
    if(cm%10===0)scale+=`<text class="ins-num-sm" x="106" y="${(y+3).toFixed(1)}" text-anchor="end">${cm}</text>`;
  }
  const jarD="M138 70 L138 284 Q138 296 150 296 L280 296 Q292 296 292 284 L292 70";
  const tubeD="M150 66 L150 280 Q150 290 160 290 L204 290 Q214 290 214 280 L214 66";
  return `<defs>
    <linearGradient id="resWatG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgb(165,205,232)"/><stop offset="1" stop-color="rgb(84,148,203)"/>
    </linearGradient>
    <linearGradient id="resGlassG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".30"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".06"/><stop offset="1" stop-color="#ffffff" stop-opacity=".22"/>
    </linearGradient>
    <linearGradient id="resMetalG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/>
    </linearGradient>
    <linearGradient id="resStandG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8b939b"/><stop offset="1" stop-color="#565d64"/>
    </linearGradient>
    <linearGradient id="resForkG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e8ecf0"/><stop offset="1" stop-color="#98a2ac"/>
    </linearGradient>
    <linearGradient id="resBrassG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eed488"/><stop offset="1" stop-color="#b98a2e"/>
    </linearGradient>
   </defs>
   <ellipse cx="182" cy="309" rx="150" ry="4" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="6" y="304" width="348" height="7"/>
   <rect class="pp-benchfront" x="6" y="311" width="348" height="7"/>
   <rect x="100" y="296" width="244" height="9" rx="3" fill="url(#resStandG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="326" y="34" width="8" height="264" fill="url(#resMetalG)" stroke="var(--ink)" stroke-width=".8"/>
   <circle cx="330" cy="32" r="5" fill="url(#resMetalG)" stroke="var(--ink)" stroke-width=".8"/>
   <rect x="218" y="88" width="110" height="7" fill="url(#resStandG)" stroke="var(--ink)" stroke-width="1"/>
   <circle cx="330" cy="91.5" r="6" fill="url(#resMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <circle cx="330" cy="91.5" r="2.4" fill="var(--surface2)" stroke="var(--ink)" stroke-width=".8"/>
   <rect x="138" y="83" width="12" height="17" rx="2" fill="url(#resStandG)" stroke="var(--ink)" stroke-width=".8"/>
   <rect x="214" y="83" width="10" height="17" rx="2" fill="url(#resStandG)" stroke="var(--ink)" stroke-width=".8"/>
   ${b.sel==="level"?`<rect x="${G.drag.x}" y="${G.drag.y}" width="${G.drag.w}" height="${G.drag.h}" fill="#fbbf24" opacity="0.07"/>`:""}
   <rect x="142" y="${wy.toFixed(1)}" width="146" height="${(292-wy).toFixed(1)}" fill="url(#resWatG)" opacity=".8"/>
   <rect x="142" y="${wy.toFixed(1)}" width="146" height="2.5" fill="#ffffff" opacity=".22"/>
   <path d="${jarD}" fill="url(#resGlassG)" stroke="none"/>
   <path class="ins-glass" d="${jarD}"/>
   <path d="${tubeD}" fill="url(#resGlassG)" stroke="none"/>
   <path class="ins-glass" d="${tubeD}"/>
   <rect class="pp-glass" x="147" y="80" width="9" height="196" rx="4.5"/>
   <rect class="pp-glass" x="157" y="74" width="7" height="200" rx="3.5"/>
   <rect x="135" y="66" width="160" height="6" rx="3" class="ins-plate"/>
   <rect x="114" y="54" width="19" height="250" rx="3" fill="var(--surface2)" stroke="var(--line)" stroke-width="1"/>
   <line class="ins-datum" x1="130" y1="${YT}" x2="130" y2="${(YT+95*PPC).toFixed(1)}" opacity=".4"/>
   ${scale}
   <text class="ins-num-sm" x="106" y="52" text-anchor="end">cm</text>
   <rect class="ins-plate" x="144" y="58" width="76" height="8" rx="2"/>
   <line class="lab-setmark" x1="130" y1="${wy.toFixed(1)}" x2="150" y2="${wy.toFixed(1)}"/>
   <line class="ins-datum" x1="226" y1="${YT}" x2="226" y2="${wy.toFixed(1)}" stroke-dasharray="3 4"/>
   <line class="ins-datum" x1="220" y1="${YT}" x2="232" y2="${YT}" opacity=".6"/>
   <line class="ins-datum" x1="220" y1="${wy.toFixed(1)}" x2="232" y2="${wy.toFixed(1)}" opacity=".6"/>
   <text class="ins-num" x="234" y="${((YT+wy)/2).toFixed(1)}">L</text>
   ${tapOpen
     ?`<path class="ins-meniscus" d="M142 ${wy.toFixed(1)} Q178.5 ${(wy-3).toFixed(1)} 215 ${wy.toFixed(1)} T288 ${wy.toFixed(1)}"/>`
     :`<line class="ins-meniscus" x1="142" y1="${wy.toFixed(1)}" x2="288" y2="${wy.toFixed(1)}"/>`}
   <rect x="${G.grip.x+2}" y="${(wy+G.grip.dy+2).toFixed(1)}" width="${G.grip.w-4}" height="${G.grip.h-4}" rx="3" fill="var(--amber)" stroke="var(--ink)" stroke-width="0.8" opacity="${b.sel==="level"?1:0.75}"/>
   <g>
     <rect x="165" y="10" width="9" height="30" rx="4" fill="url(#resForkG)" opacity=".18"/>
     <rect x="190" y="10" width="9" height="30" rx="4" fill="url(#resForkG)" opacity=".18"/>
     <rect x="169" y="8" width="9" height="33" rx="4" fill="url(#resForkG)" stroke="var(--ink)" stroke-width=".9"/>
     <rect x="186" y="8" width="9" height="33" rx="4" fill="url(#resForkG)" stroke="var(--ink)" stroke-width=".9"/>
     <rect x="169" y="39" width="26" height="8" rx="2" fill="url(#resForkG)" stroke="var(--ink)" stroke-width=".9"/>
     <rect x="178" y="47" width="8" height="11" fill="url(#resForkG)" stroke="var(--ink)" stroke-width=".9"/>
   </g>
   <text class="ins-num" x="206" y="30">${b.fork} Hz</text>
   <rect x="226" y="297" width="58" height="7" rx="3" fill="url(#resStandG)" stroke="var(--ink)" stroke-width=".8"/>
   <rect x="250" y="260" width="10" height="16" fill="url(#resBrassG)" stroke="var(--ink)" stroke-width="1"/>
   <path d="M250 276 L260 276 L257.5 287 L252.5 287 Z" fill="url(#resBrassG)" stroke="var(--ink)" stroke-width="1"/>
   <circle cx="255" cy="257" r="6.5" fill="url(#resBrassG)" stroke="var(--ink)" stroke-width="1"/>
   <g transform="rotate(${tapOpen?48:0} 255 249)">
     <rect x="252.5" y="243" width="5" height="8" fill="url(#resBrassG)" stroke="var(--ink)" stroke-width=".8"/>
     <rect x="237" y="236" width="36" height="7" rx="3.5" fill="#a34a38" stroke="var(--ink)" stroke-width="1"/>
   </g>
   ${tapOpen?`<path d="M255 287 q1.5 5 0 10" stroke="rgb(125,185,230)" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
   <ellipse cx="255" cy="299" rx="8" ry="1.8" fill="rgb(125,185,230)" opacity=".45"/>`:""}
   ${b.sel==="tap"?`<rect x="${G.tap.x}" y="${G.tap.y}" width="${G.tap.w}" height="${G.tap.h}" fill="none" stroke="var(--amber)" stroke-width="2.2" rx="6"/>`:""}
   <text class="ins-num-sm" x="255" y="224" text-anchor="middle">${T("صنبور التصريف (المسه)","drain tap (tap it)")}</text>
   ${resDeckSVG(b)}`;
}

function buildResBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.tapOpen===undefined)b.tapOpen=false;
  /* Migrate a bench saved by the previous build of this
     experiment (an HTML slider for the water level) into the
     unified direct-manipulation shape: the saved fork,
     level, captures and tap state carry over untouched, the
     rows live in session.rows and are preserved as they
     are, and only the new interaction fields are added. */
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="level";
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("الشوكة الرنانة:","Tuning fork:")}</p>
   <div class="lab-matrow" id="resForks"></div>
   <div class="lab-duo">
     <div class="lab-scene" id="resScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل أنبوبة الرنين: أنبوبة رأسية في خزان ماء تُسحب بيدك رأسيًا لتغيير مستوى الماء، وصنبور تصريف يُلمس في المشهد، ولوحة خطوات أسفل المشهد فيها وسادات خطوة للمستوى ونافذة الطول الواقف","The resonance tube workspace: a vertical tube in a water reservoir whose level you drag vertically by hand, a drain tap tapped in the scene, and a step deck at the foot of the scene with level step pads and the standing length window")}"><svg id="resSvg" viewBox="0 0 360 380" role="img" aria-label="${T("أنبوبة رنين رأسية داخل أسطوانة خزان ماء على حامل، بجوارها تدريج مسطرة وفوقها شوكة رنانة وعلى الخزان صنبور تصريف، ولوحة خطوات أسفل المشهد","A vertical resonance tube inside a tall water reservoir cylinder on a stand, with a ruler scale beside it, a tuning fork above it, a drain tap on the reservoir, and a step deck at the foot of the scene")}"></svg></div>
     <div class="lab-scene" id="resMeter" dir="ltr"></div>
   </div>
   <p class="small" id="resTapNote" style="margin-top:8px"></p>
   <p class="small" id="resCap" style="margin:8px 0 0"></p>
   <div style="display:flex;gap:10px;margin-top:10px">
     <button class="btn" id="resSetL1" style="flex:1;min-height:52px">${T("تسجيل الرنين الأول L1 هنا","Record first resonance L1 here")}</button>
     <button class="btn" id="resSetL2" style="flex:1;min-height:52px">${T("تسجيل الرنين الثاني L2 هنا","Record second resonance L2 here")}</button>
   </div>
   <button class="btn amber block" id="resRecord" style="margin-top:10px;min-height:52px">${T("تسجيل صف الشوكة","Record fork row")}</button>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="resTblBtn" style="min-height:52px"></button>
     <span class="lab-chip" id="resStat"></span>
   </div>
   <p class="small lab-hint" id="resHint"></p>
   <div id="resTblPanel" style="display:none"></div>
   <div id="resDataBelow"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#resHint");
  const svg=q("#resSvg");
  const paintChips=()=>{
    const w=q("#resForks");if(!w)return;
    w.innerHTML=LAB_RES.forks.map(f=>`<button type="button" class="lab-chip${f===b.fork?" on":""}${session.rows.some(r=>r.f===f)?" done":""}" data-fork="${f}">${f} Hz</button>`).join("");
    w.querySelectorAll("button[data-fork]").forEach(x=>{x.onclick=()=>{
      b.fork=+x.dataset.fork;
      const row=session.rows.find(r=>r.f===b.fork);
      b.L1=row?row.L1:null;b.L2=row?row.L2:null;
      paintAll();
    };});
  };
  const paintScene=()=>{
    if(svg)svg.innerHTML=resSceneSVG(b);
    const mt=q("#resMeter");if(mt)mt.innerHTML=LAB_INSTRUMENTS.soundMeter(resLevel(b.L,b.fork));
    const nt=q("#resTapNote");
    if(nt)nt.textContent=b.tapOpen
      ?(b.L>=95
        ?T("الصنبور مفتوح وقد فرغت الأنبوبة حتى نهاية التدريج: أغلق الصنبور بلمسه في المشهد ثم ارفع المستوى بسحب الماء بيدك من جديد.","The tap is open and the tube has drained to the end of the scale: close the tap by tapping it in the scene, then raise the level again by dragging the water by hand.")
        :T("الصنبور مفتوح والماء ينساب إلى كأس التصريف: مستوى الماء يهبط وعمود الهواء يطول، والمقياس يعبر الرنينات أمامك. أغلق الصنبور بلمسه عند القمة ليثبت المستوى، فلا التقاط ولا تسجيل يقبل والمستوى متحرك.","The tap is open and the water is running into the drain cup: the water level is falling and the air column growing, and the meter is sweeping past the resonances in front of you. Close the tap by tapping it at the peak to hold the level, because no capture or recording is accepted while the level is moving."))
      :T("الصنبور مغلق ومستوى الماء ثابت عند طولك المضبوط: اسحب سطح الماء بيدك داخل الأنبوبة لتغيير الطول، أو دقق بوسادات الخطوة أسفل المشهد (±0.5 و±2 cm)، أو المس الصنبور في المشهد ليهبط المستوى بثبات ويعبر الرنينات.","The tap is closed and the water level is held at your set length: drag the water surface by hand inside the tube to change the length, or refine it with the step pads at the foot of the scene (±0.5 and ±2 cm), or tap the tap in the scene to let the level fall steadily past the resonances.");
  };
  const paintCap=()=>{
    const cp=q("#resCap");if(!cp)return;
    const f1=b.L1==null?T("لم يُسجل بعد","not recorded yet"):("<b dir=\"ltr\">"+(+b.L1).toFixed(1)+" cm</b>");
    const f2=b.L2==null?T("لم يُسجل بعد","not recorded yet"):("<b dir=\"ltr\">"+(+b.L2).toFixed(1)+" cm</b>");
    cp.innerHTML=T("للشوكة ","For the ")+"<b dir=\"ltr\">"+b.fork+" Hz</b>"+T(" · الرنين الأول L1: "," fork · first resonance L1: ")+f1+T(" · الرنين الثاني L2: "," · second resonance L2: ")+f2;
  };
  const paintAll=()=>{paintChips();paintScene();paintCap();paintResData(session);};
  session._resPaint=paintAll;
  const toggleTap=()=>{
    b.sel="tap";
    b.tapOpen=!b.tapOpen;
    if(b.tapOpen)b.tapLast=performance.now();
    paintScene();
    hint.textContent=b.tapOpen
      ?T("فُتح الصنبور: الماء ينساب إلى كأس التصريف ومستوى الماء يهبط. راقب المقياس وأغلق الصنبور بلمسه عند قمة الرنين.","The tap is open: the water is running into the drain cup and the level is falling. Watch the meter and close the tap by tapping it at the resonance peak.")
      :T("أُغلق الصنبور وثبت مستوى الماء: دقق الموضع بسحب الماء بيدك أو بوسادات الخطوة ثم التقط الرنين.","The tap is closed and the water level is held: refine the position by dragging the water by hand or with the step pads, then capture the resonance.");
  };
  paintAll();
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#resTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#resTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Tap validity gate: while the tap is open the water level
     is moving along the grid, so a length captured or recorded
     then is not a resonance length of a settled column. The
     captures and the row record all refuse until the tap is
     closed and the level is held. */
  const tapMoving=()=>{hint.textContent=T("المستوى متحرك والصنبور مفتوح: أغلق الصنبور بلمسه في المشهد وانتظر ثبات المستوى قبل الالتقاط أو التسجيل، فالقراءة أثناء الحركة ليست طول رنين.","The level is moving with the tap open: close the tap by tapping it in the scene and let the level settle before capturing or recording, because a reading taken during motion is not a resonance length.");};
  q("#resSetL1").onclick=()=>{if(b.tapOpen){tapMoving();return;}b.L1=b.L;paintCap();hint.textContent=T("سُجل L1 عند الطول الواقف "+b.L.toFixed(1)+" cm. واصل التحرك نحو أطوال أكبر لصيد الرنين الثاني.","L1 captured at the standing length of "+b.L.toFixed(1)+" cm. Keep moving toward longer lengths to hunt the second resonance.");};
  q("#resSetL2").onclick=()=>{if(b.tapOpen){tapMoving();return;}b.L2=b.L;paintCap();hint.textContent=T("سُجل L2 عند الطول الواقف "+b.L.toFixed(1)+" cm. اضغط تسجيل صف الشوكة لحفظ الطولين.","L2 captured at the standing length of "+b.L.toFixed(1)+" cm. Press Record fork row to save the two lengths.");};
  q("#resRecord").onclick=()=>{
    if(b.tapOpen){tapMoving();return;}
    if(b.L1==null||b.L2==null){hint.textContent=T("اصطد الرنينين أولًا: سجل L1 عند القمة الأولى وL2 عند القمة الثانية لهذه الشوكة.","Hunt both resonances first: record L1 at the first peak and L2 at the second peak for this fork.");return;}
    if(!(b.L2>b.L1+10)){hint.textContent=T("الرنين الثاني أطول من الأول دائمًا بفارق واضح يقارب نصف الطول الموجي: راجع طوليك.","The second resonance is always clearly longer than the first, by about half a wavelength: check your two lengths.");return;}
    const row={f:b.fork,L1:b.L1,L2:b.L2};
    const ix=session.rows.findIndex(rw=>rw.f===row.f);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    paintAll();
    hint.textContent=T("سُجل صف الشوكة في الجدول خلف زر «جدول القراءات». اختر الشوكة التالية واصطد رنينيها.","Fork row recorded in the table behind the Readings table button. Choose the next fork and hunt its two resonances.");
  };
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or
     its pointer capture. Taps act at pointerdown themselves:
     the drain tap toggles at pointerdown and each step pad
     tap steps the standing length by exactly its step at
     pointerdown. The water level itself is dragged by hand
     vertically inside the tube; drags carry their pointer
     id, end at pointerup or pointercancel, and are never
     cancelled by a pointermove that reports no button held.
     Every conversion reads the one RES_GEOM definition the
     scene itself is drawn from. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/RES_GEOM.W,r.height/RES_GEOM.H);
    const ox=(r.width-RES_GEOM.W*sc)/2,oy=(r.height-RES_GEOM.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  const focusScene=()=>{const sb=q("#resScene");if(sb)sb.focus();};
  const stepL=(d,sel)=>{
    if(b.tapOpen){tapMoving();return;}
    b.sel=sel;b.L=Math.max(5,Math.min(95,Math.round((b.L+d)*2)/2));focusScene();paintScene();
    hint.textContent=T("خطوة مستوى: الطول الواقف في نافذة اللوحة الآن ","Level step: the standing length in the deck window is now ")+b.L.toFixed(1)+T(" cm، وقراءة مقياس الصوت "," cm, and the sound meter reads ")+resLevel(b.L,b.fork)+T(" dB. تابع بسحب الماء بيدك أو بوسادات الخطوة أو بسهمَي لوحة المفاتيح حتى قمة المقياس."," dB. Continue by dragging the water by hand, with the step pads, or with the keyboard arrows, up to the meter peak.");
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e),G=RES_GEOM;
    if(inRect(p,G.tap)){toggleTap();focusScene();return;}
    if(inRect(p,G.padM2)){stepL(-2,"padM2");return;}
    if(inRect(p,G.padM)){stepL(-0.5,"padM");return;}
    if(inRect(p,G.padP)){stepL(0.5,"padP");return;}
    if(inRect(p,G.padP2)){stepL(2,"padP2");return;}
    /* The grip on the right end of the water surface line is
       part of the very same drag target as the line itself:
       a drag starting on it takes the identical path below,
       with the same 0.5 cm grid and the same limits. */
    const wyHit=resLtoY(b.L);
    const onGrip=p.x>=G.grip.x&&p.x<=G.grip.x+G.grip.w&&p.y>=wyHit+G.grip.dy&&p.y<=wyHit+G.grip.dy+G.grip.h;
    if(inRect(p,G.drag)||onGrip){
      if(b.tapOpen){tapMoving();return;}
      /* The grab offset from the standing water line is kept, so a
         grab anywhere in the column never snaps the level: only the
         pointer's travel moves it (Round 5 drag audit). */
      drag={role:"level",pid:e.pointerId,off:p.y-resLtoY(b.L)};
      b.sel="level";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      focusScene();e.preventDefault();paintSoon();
      return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    /* The drag ends at pointerup or pointercancel, never at
       a move: a held move is not trusted to carry the
       buttons bitfield, because some input pipelines
       deliver held moves with buttons unset. A stale drag
       is cleared at the next pointerdown instead. */
    const p=svgPt(e);
    if(drag.role==="level")b.L=resYtoL(p.y-drag.off);
    paintSoon();
  });
  /* The release point is applied before the drag ends, so the final
     segment of a drag is never swallowed (pointercancel applies
     nothing: the drag was aborted, not completed). */
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){
      const p=svgPt(e);
      if(p&&drag.role==="level")b.L=resYtoL(p.y-drag.off);
    }
    drag=null;paintScene();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  q("#resScene").addEventListener("keydown",e=>{
    if(session.finished)return;
    const dn=e.key==="ArrowDown"||e.key==="ArrowRight",up=e.key==="ArrowUp"||e.key==="ArrowLeft";
    if(!dn&&!up)return;
    stepL(dn?0.5:-0.5,"level");
    e.preventDefault();
  });
  /* One animation loop on the app-wide window.__raf slot: while
     the drain tap is open it walks the water level down the
     0.5 cm grid, one step about every 130 ms, repainting the
     scene and the meter from the single bench L, so the level
     the learner sees while it moves is exactly the level a
     capture would store once the tap is closed and it settles.
     Closing the tap stops the walk and holds L where it is. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){session._resLoop=false;return;}
    if(b.tapOpen&&b.L<95){
      const now=performance.now();
      if(b.tapLast==null)b.tapLast=now;
      const steps=Math.floor((now-b.tapLast)/130);
      if(steps>0){
        b.L=Math.min(95,b.L+0.5*steps);
        b.tapLast+=steps*130;
        paintScene();
        if(b.L>=95)hint.textContent=T("فرغت الأنبوبة حتى نهاية التدريج والصنبور ما زال مفتوحًا: أغلقه بلمسه ثم ارفع المستوى بسحب الماء بيدك من جديد.","The tube has drained to the end of the scale and the tap is still open: close it by tapping it, then raise the level again by dragging the water by hand.");
      }
    }
    window.__raf=requestAnimationFrame(loop);
  };
  if(!session._resLoop){session._resLoop=true;window.__raf=requestAnimationFrame(loop);}
}
function paintResData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const b=session.bench;
  const pT=stage.querySelector("#resTblPanel"),pG=stage.querySelector("#resDataBelow");
  if(!pT||!pG)return;
  const tb=stage.querySelector("#resTblBtn");
  if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
  const st=stage.querySelector("#resStat");
  if(st)st.textContent=T("صفوف مسجلة: ","Recorded rows: ")+session.rows.length+T(" من 3 شوكات"," of 3 forks");
  const rows=session.rows;
  /* ----- readings table, behind the table button ----- */
  if(!rows.length){
    pT.innerHTML=`<p class="small" style="margin:8px 0 0">${T("لا صفوف بعد: اصطد رنينَي شوكة وسجّل صفها الأول.","No rows yet: hunt the two resonances of a fork and record its first row.")}</p>`;
  }else{
    const head=`<th>${T("تردد الشوكة f (Hz)","Fork frequency f (Hz)")}</th><th>${T("الرنين الأول L1 (سم)","First resonance L1 (cm)")}</th><th>${T("الرنين الثاني L2 (سم)","Second resonance L2 (cm)")}</th><th></th>`;
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.f}</td><td dir="ltr">${(+r.L1).toFixed(1)}</td><td dir="ltr">${(+r.L2).toFixed(1)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    pT.innerHTML=`<table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintResData(session);buildResBench(session);};});
  /* ----- graph and extraction, below the workspace ----- */
  let html=`<h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  if(rows.length>=2){
    const pts=rows.map(r=>({x:1/r.f,y:2*(r.L2-r.L1)/100})).sort((a,z)=>a.x-z.x);
    let sxy=0,sxx=0;pts.forEach(p=>{sxy+=p.x*p.y;sxx+=p.x*p.x;});
    const slope=sxx>0?sxy/sxx:0;
    html+=labPlot12(pts,{prefix:"resG",aria:T("رسم الطول الموجي λ مقابل مقلوب التردد 1/f من صفوفك، مع خط أفضل مطابقة يمر بالأصل وميله سرعة الصوت","Graph of the wavelength lambda against the reciprocal of the frequency 1/f from your rows, with a best fit line through the origin whose slope is the speed of sound"),xTitle:T("مقلوب التردد 1/f (×10⁻³ s)","Reciprocal frequency 1/f (×10⁻³ s)"),yTitle:T("الطول الموجي λ (m)","Wavelength λ (m)"),xMin:0,yMin:0,xMax:0.004,yMax:1.3,fit:{slope:slope,inter:0},xFmt:v=>(v*1000).toFixed(1),yFmt:v=>v.toFixed(2)});
    html+=`<p class="lab-eq" dir="ltr">λ = ${slope.toFixed(1)} · (1/f)</p>`;
  }
  if(rows.length<3){
    html+=`<p class="small" style="margin:0">${T("سجّل طولي الرنين للشوكات الثلاث كلها لفتح الاستخراج. عندك الآن "+AR(rows.length)+" من "+AR(3)+".","Record the two resonance lengths for all three forks to unlock the extraction. You currently have "+rows.length+" of 3.")}</p>`;
    pG.innerHTML=html;
    return;
  }
  let sumV=0;
  const xrows=rows.map(r=>{
    const lam=2*(r.L2-r.L1)/100,v=r.f*lam;sumV+=v;
    return `<div class="lab-xrow"><span>${T("شوكة ","Fork ")}<span dir="ltr">${r.f} Hz</span>${T(" · الطول الموجي "," · wavelength ")}<span dir="ltr">λ = ${lam.toFixed(3)} m</span></span><b dir="ltr">v = ${v.toFixed(1)} m/s</b></div>`;
  }).join("");
  const meanV=sumV/rows.length,acc=LAB_RES.v;
  const pctErr=Math.abs(meanV-acc)/acc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  const pts=rows.map(r=>({x:1/r.f,y:2*(r.L2-r.L1)/100}));
  let sxy=0,sxx=0;pts.forEach(p=>{sxy+=p.x*p.y;sxx+=p.x*p.x;});
  const slope=sxx>0?sxy/sxx:0;
  html+=`
   <div class="lab-extract">
     ${xrows}
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">λ = 2 (L2 − L1), v = f λ</p>
     <div class="lab-xrow"><span>${T("ميل خط الرسم λ مقابل 1/f (سرعة الصوت من الميل)","Slope of the graph line, lambda against 1/f (the speed of sound from the slope)")}</span><b dir="ltr">${slope.toFixed(1)} m/s</b></div>
     <div class="lab-xrow"><span>${T("متوسط سرعة الصوت من شوكاتك","Mean speed of sound from your forks")}</span><b dir="ltr">${meanV.toFixed(1)} m/s</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${acc} m/s</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="resFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=html;
  const fb=pG.querySelector("#resFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "اصطدت بنفسك طولي الرنين الأول والثاني لثلاث شوكات رنانة بمراقبة قمة مقياس مستوى الصوت، وحسبت لكل شوكة الطول الموجي من ضعف الفرق بين طوليك وسرعة الصوت من ضرب الطول الموجي في التردد، فجاء متوسط سرعة الصوت "+meanV.toFixed(1)+" م/ث، مقابل القيمة المقبولة "+acc+" م/ث، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. الفرق بين رنينين متتاليين هو نصف الطول الموجي دائمًا لأن عقدة سطح الماء وبطن الفوهة لا يسمحان إلا بمضاعفات فردية لربع الطول الموجي، ولهذا تلغي طريقة الفرق أي خطأ ثابت في موضع الصفر. دقة صيدك للقمة على تدريج الديسيبل الواحد هي ما حدد دقة نتيجتك.",
      "You hunted the first and second resonance lengths of three tuning forks yourself by watching the peak of the sound level meter, computed each fork's wavelength as twice the difference of your two lengths and the speed of sound as the wavelength times the frequency, and the mean speed of sound came out as "+meanV.toFixed(1)+" m/s, against the accepted value of "+acc+" m/s, a percentage error of "+pctErr.toFixed(1)+"%. The difference between two successive resonances is always half a wavelength, because the node at the water surface and the antinode at the mouth allow only odd multiples of a quarter wavelength, and that is why the difference method cancels any fixed zero error. The care of your peak hunting on the 1 dB scale is what set the accuracy of your result.");
    completeExp(session.exp,score,explain);
  };
}

/* Register the batch 6 builders with the existing bench engine. */
LAB_BENCH_BUILDERS[10]=buildBoyleBench;
LAB_BENCH_BUILDERS[24]=buildArchBench;
LAB_BENCH_BUILDERS[25]=buildResBench;

/* ============================================================
   PHASE 2 BATCH 7: two new instruments join the kit, the
   ANALOG VOLTMETER and the ANALOG AMMETER, and Experiments
   11, 12 and 19 are rebuilt as hands-on benches on the same
   lab engine. Descriptors are merged into LAB_DEFS and
   builders into LAB_BENCH_BUILDERS below, so the existing
   routing in startExp picks them up with no other system
   change. True constants stay hidden until each bench's
   extraction panel, exactly as in the earlier benches.
   ============================================================ */

/* ---------- New instrument 1: ANALOG VOLTMETER ----------
   A round moving-coil panel meter in volts, 0 to 15 V over a
   270 degree arc. Minor ticks every 0.5 V (the least count,
   stated on the instrument), longer ticks every 1 V, numbers
   every 3 V. v is the TRUE voltage in volts, already at
   0.1 V granularity: the needle rests at its exact position
   between divisions, and the learner estimates the fraction
   of a division to 0.1 V by eye. Nothing is highlighted. */
Object.assign(LAB_INSTRUMENTS,{
  voltmeter(v){
    v=Math.max(0,Math.min(15,Math.round(v*10)/10));
    const cx=180,cy=158,R=126;
    const pt=(val,r)=>{const a=(-135+270*val/15)*Math.PI/180;return [cx+r*Math.sin(a),cy-r*Math.cos(a)];};
    let ticks="";
    for(let k=0;k<=30;k++){
      const val=k*0.5,maj=val%3===0,mid=val%1===0;
      const p1=pt(val,R-2),p2=pt(val,R-2-(maj?17:(mid?12:7)));
      ticks+=`<line class="${maj?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
    }
    let nums="";
    for(let val=0;val<=15;val+=3){const pn=pt(val,R-42);nums+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle">${val}</text>`;}
    const nd=pt(v,R-28);
    const tailA=(-135+270*v/15+180)*Math.PI/180;
    const tx=cx+20*Math.sin(tailA),ty=cy-20*Math.cos(tailA);
    return `<svg viewBox="0 0 360 322" role="img" aria-label="${T("فولتميتر تناظري دائري بتدريج فولت وإبرة","A round analog voltmeter with a volt scale and a needle")}">
    <rect class="pp-cab" x="30" y="14" width="300" height="288" rx="20"/>
    <rect class="pp-bench" x="10" y="302" width="340" height="7"/>
    <rect class="pp-benchfront" x="10" y="309" width="340" height="9"/>
    <rect class="ins-metal" x="168" y="${cy+R-4}" width="24" height="22" rx="3"/>
    <circle cx="${cx}" cy="${cy}" r="${R+7}" style="fill:none;stroke:var(--muted);stroke-width:3"/>
    <circle class="ins-face" cx="${cx}" cy="${cy}" r="${R}"/>
    <path class="pp-mirror" d="${ppArc(cx,cy,R-33,-120,120)}" stroke-width="7"/>
    <path class="pp-glass" d="${ppGlassArc(cx,cy)}"/>
    ${ppScrew(48,32)}${ppScrew(312,32)}${ppScrew(48,286)}${ppScrew(312,286)}
    <circle class="ins-metal" cx="70" cy="284" r="6"/>
    <circle class="ins-metal" cx="290" cy="284" r="6"/>
    ${ticks}
    ${nums}
    <text class="ins-unit" x="${cx}" y="${cy+54}" text-anchor="middle">V</text>
    <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>
    <line class="ins-needle" x1="${cx}" y1="${cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}"/>
    <circle class="ins-hub" cx="${cx}" cy="${cy}" r="7"/>
    <text class="ins-lc" x="180" y="236" text-anchor="middle">LC = 0.5 V</text>
  </svg>`;
  },
  /* ---------- New instrument 2: ANALOG AMMETER ----------
     A round moving-coil panel meter in amperes, 0 to 3 A over
     a 270 degree arc. Minor ticks every 0.05 A (the least
     count, stated on the instrument), longer ticks every
     0.1 A, numbers every 0.5 A. i is the TRUE current in
     amperes, already at 0.02 A granularity: the needle rests
     at its exact position, and the learner reads the nearest
     division and estimates between divisions by eye. Nothing
     is highlighted. */
  ammeter(i){
    i=Math.max(0,Math.min(3,Math.round(i*50)/50));
    const cx=180,cy=158,R=126;
    const pt=(val,r)=>{const a=(-135+270*val/3)*Math.PI/180;return [cx+r*Math.sin(a),cy-r*Math.cos(a)];};
    let ticks="";
    for(let k=0;k<=60;k++){
      const val=k*0.05,maj=k%10===0,mid=k%2===0;
      const p1=pt(val,R-2),p2=pt(val,R-2-(maj?17:(mid?11:6)));
      ticks+=`<line class="${maj?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
    }
    let nums="";
    for(let k=0;k<=6;k++){const val=k*0.5,pn=pt(val,R-42);nums+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle">${val%1===0?val.toFixed(0):val.toFixed(1)}</text>`;}
    const nd=pt(i,R-28);
    const tailA=(-135+270*i/3+180)*Math.PI/180;
    const tx=cx+20*Math.sin(tailA),ty=cy-20*Math.cos(tailA);
    return `<svg viewBox="0 0 360 322" role="img" aria-label="${T("أميتر تناظري دائري بتدريج أمبير وإبرة","A round analog ammeter with an ampere scale and a needle")}">
    <rect class="pp-cab" x="30" y="14" width="300" height="288" rx="20"/>
    <rect class="pp-bench" x="10" y="302" width="340" height="7"/>
    <rect class="pp-benchfront" x="10" y="309" width="340" height="9"/>
    <rect class="ins-metal" x="168" y="${cy+R-4}" width="24" height="22" rx="3"/>
    <circle cx="${cx}" cy="${cy}" r="${R+7}" style="fill:none;stroke:var(--muted);stroke-width:3"/>
    <circle class="ins-face" cx="${cx}" cy="${cy}" r="${R}"/>
    <path class="pp-mirror" d="${ppArc(cx,cy,R-33,-120,120)}" stroke-width="7"/>
    <path class="pp-glass" d="${ppGlassArc(cx,cy)}"/>
    ${ppScrew(48,32)}${ppScrew(312,32)}${ppScrew(48,286)}${ppScrew(312,286)}
    <circle class="ins-metal" cx="70" cy="284" r="6"/>
    <circle class="ins-metal" cx="290" cy="284" r="6"/>
    ${ticks}
    ${nums}
    <text class="ins-unit" x="${cx}" y="${cy+54}" text-anchor="middle">A</text>
    <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>
    <line class="ins-needle" x1="${cx}" y1="${cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}"/>
    <circle class="ins-hub" cx="${cx}" cy="${cy}" r="7"/>
    <text class="ins-lc" x="180" y="236" text-anchor="middle">LC = 0.05 A</text>
  </svg>`;
  }
});

/* ---------- Exps 11, 12 and 19 shared circuit helpers ----------
   The variable supply on all three benches is set with an
   unlabelled slider (0 to 15 V in 0.5 V steps): no number
   anywhere on the bench states the set voltage, so the
   voltage is known only by reading the voltmeter needle,
   exactly as on a real bench whose supply dial is unmarked.
   True currents are rendered on the ammeter at its 0.02 A
   granularity and true voltages on the voltmeter at 0.1 V. */
function elecRoundI(x){return Math.round(x/0.02)*0.02;}
function elecRoundV(x){return Math.round(x*10)/10;}
/* A resistor zigzag along a horizontal wire from x1 to x2 at
   height y, in the schematic style of the circuit scenes. */

Object.assign(LAB_DEFS,{
  /* Experiment 11: OHM'S LAW. A DC circuit with one resistor of
     hidden resistance: a variable supply the learner sets with
     an unlabelled control, a VOLTMETER across the resistor and
     an AMMETER in series with it. The learner reads both
     needles and records their V and their I. Six settings
     unlock the graph of V against I; the least squares slope
     is the learner's R, compared with the hidden accepted R. */
  11:{
    n:11,kind:"bench",
    formula:"V = I\\,R",
    init(session){
      const S=ohm2GenSamples();
      session.bench={Vset:6,R:S[0],samples:S,sampleIx:0,swClosed:false,range:"A"};
    },
    instructions:{
      ar:{
        works:"قانون أوم: في مقاومة معدنية عند حرارة ثابتة، يتناسب التيار المار فيها طرديًا مع فرق الجهد بين طرفيها، وثابت التناسب هو مقلوب مقاومتها: V تساوي I في R. فإذا ضاعفت الجهد تضاعف التيار، وإذا ضاعفت المقاومة عند الجهد نفسه انخفض التيار إلى النصف. ولأن العلاقة خطية، فإن رسم الجهد V مقابل التيار I يعطي خطًا مستقيمًا يمر بالأصل، وميل هذا الخط هو المقاومة R نفسها: كلما كان الخط أكثر انحدارًا كانت المقاومة أكبر. لهذا لا نكتفي بقياس واحد: نسجل أزواجًا من الجهد والتيار عند إعدادات مختلفة للمصدر، ونرسمها، ونستخرج المقاومة من ميل خط أفضل مطابقة، فتتوزع أخطاء قراءة العدادين على النقاط كلها بدل أن يتحملها قياس واحد. قيمة مقاومة العينة المركبة في هذه المنصة مخفية عنك حتى لوحة الاستخراج، ومهمتك أن تقيسها بنفسك من قراءاتك على العدادين الرقميين.",
        moves:"على طاولة المنصة مصدر قدرة تيار مستمر له مفتاح تشغيل وبكرة جهد وشاشة رقمية تعرض الجهد المضبوط، ويبدأ مطفأً: ما دام مطفأً تبقى شاشتا العدادين عند الصفر ولا يمكن تسجيل أي قراءة، فاضغط مفتاح التشغيل على واجهة المصدر لتشغيل الدائرة، واضغطه ثانية متى أردت إطفاءها وتبقى قراءاتك المسجلة كما هي. اسحب بكرة الجهد بحركة دائرية بالماوس أو بإصبعك لضبط جهد المصدر بين صفر و15 فولت كما تعرضه شاشته الرقمية. والدائرة موصلة جاهزة وصحيحة: الأميتر الرقمي على التوالي في الدائرة ويعرض تيارها بدقة 0.02 أمبير، والفولتميتر الرقمي على التوازي عبر المقاومة المجهولة وحدها ويعرض الجهد عليها بدقة 0.1 فولت، وبين المصدر والمقاومة ريوستات منزلق على التوالي: اسحب ممسحته الذهبية على قضيبه فتتغير مقاومته من صفر إلى 50 أوم فيتغير التيار والجهد على المقاومة معًا. الحساب داخل المنصة بدقة كاملة، والتقريب يحدث فقط عند العرض على الشاشات حسب دقة كل عداد. اضغط زر «تسجيل القراءة» فيلتقط الزوج المعروض على الشاشتين في لحظته ويكتبه في الجدول، وتظهر نقطة القراءة فورًا على الرسم أسفل مساحة العمل، ومن قراءتين يرسم خط أفضل مطابقة مار بالأصل ميله هو المقاومة ويتحدث مع كل قراءة. ولا تقبل المنصة قراءة يقل التيار المعروض فيها على الأميتر عن 0.30 أمبير في مدى الأمبير، لأن دقة الأميتر 0.02 أمبير يهيمن خطأ تقريب عرضها على التيارات الصغيرة، فارفع الجهد أو قلّل مقاومة الريوستات حتى يتجاوز التيار هذا الحد. ويشترط فتح الاستخراج أن تسجل 6 قراءات مختلفة على الأقل تشمل قراءة عند جهد 5 فولت أو أقل وقراءة عند 14 فولت أو أكثر، حتى يتوزع خطك على مدى القياس كله. وللأميتر مفتاح مدى دوّار على واجهته تختار به بين مديين: مدى الأمبير A بدقته المعتادة 0.02 أمبير وحدّ تسجيله 0.30 أمبير، ومدى الملي أمبير mA الذي يعرض التيار بالملي أمبير بدقة 1 mA حتى سقف 500 mA وحدّ تسجيله 0.020 أمبير فقط، فتُقاس به التيارات الصغيرة بدقة؛ فإذا تجاوز التيار سقف مدى الملي أمبير عرض الأميتر OL ورُفض التسجيل حتى ترفع المدى إلى الأمبير، والتيار يُحفظ في الجدول والرسم بالأمبير دائمًا أيًا كان المدى الذي قِيس به. وعلى صينية العينات في أعلى المنصة ثلاث عينات مقاومة مختلفة القيم ومرقمة من 1 إلى 3: اضغط أي عينة لتركيبها في الدائرة مكان المركبة، والعدادان يقيسان المركبة وحدها، ولكل عينة جدول قراءاتها ورسمها واستخراجها المحفوظة وحدها فلا يضيع منها شيء عند التبديل، وإكمال استخراج أي عينة واحدة بالكامل يحقق هدف التجربة وباقي العينات تدريب إضافي بنفس الأسلوب.",
        steps:[
          "اضغط مفتاح التشغيل على واجهة مصدر القدرة لتشغيل الدائرة: ما دام المصدر مطفأً تبقى الشاشات عند الصفر ولا يمكن تسجيل أي قراءة.",
          "على صينية العينات ثلاث عينات مقاومة مرقمة من 1 إلى 3، والعينة 1 مركبة عند البداية: اضغط أي عينة أخرى لتركيبها في الدائرة مكانها، فلكل عينة جدولها ورسمها الخاصان بها ويُحفظان عند التبديل.",
          "اسحب بكرة جهد المصدر بحركة دائرية حتى الجهد الذي تريده، وراقب شاشة المصدر الرقمية أثناء اللف.",
          "اسحب ممسحة الريوستات الذهبية على قضيبه إلى موضع تختاره، ولاحظ كيف يتغير التيار على الأميتر والجهد على الفولتميتر معًا.",
          "اقرأ الجهد على شاشة الفولتميتر، وهو الجهد على المقاومة المجهولة وحدها، والتيار على شاشة الأميتر.",
          "اختر مدى الأميتر بمفتاحه الدوّار على واجهته (اضغطه أو اسحبه دائريًا): مدى الأمبير للتيارات الكبيرة، ومدى الملي أمبير للتيارات الصغيرة حتى سقف 500 mA؛ فإذا عرض الأميتر OL فالتيار فوق سقف المدى، فارفع المدى إلى الأمبير قبل التسجيل.",
          "اضغط زر «تسجيل القراءة»: يلتقط الزوج المعروض على الشاشتين في لحظته ويكتبه في الجدول، وتظهر نقطته على الرسم فورًا.",
          "غيّر موضعي البكرة والممسحة وكرر القياس حتى تسجل 6 قراءات مختلفة على الأقل، ووزّعها على المدى كله: احرص أن تشمل قراءة عند 5 فولت أو أقل وقراءة عند 14 فولت أو أكثر، وألا يقل التيار المعروض في أي قراءة عن 0.30 أمبير في مدى الأمبير أو عن 0.020 أمبير في مدى الملي أمبير.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك الجهد V مقابل التيار I تلقائيًا مع خط أفضل مطابقة مار بالأصل، ويتحدث الميل مع كل قراءة جديدة.",
          "اقرأ الميل عند بوابة الاستخراج: هو مقاومتك المستخرجة بالأوم، وقارنها بالمقاومة المقبولة لجلستك ونسبة خطئك.",
          "اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"Ohm's law: in a metal resistor at constant temperature, the current through it is directly proportional to the potential difference across it, and the constant of proportionality is the reciprocal of its resistance: V equals I times R. Double the voltage and the current doubles; double the resistance at the same voltage and the current halves. Because the relation is linear, plotting the voltage V against the current I gives a straight line through the origin, and the slope of that line is the resistance R itself: the steeper the line, the larger the resistance. That is why one measurement is not enough: we record pairs of voltage and current at several settings of the supply, plot them, and extract the resistance from the slope of the best fit line, so the reading errors of the two meters are shared across all the points instead of resting on a single measurement. The resistance of this bench's resistor is hidden from you until the extraction panel, and your job is to measure it yourself from your readings on the two digital meters.",
        moves:"On the bench table sits a DC power supply with a power switch, a voltage knob and a digital display showing the set voltage, and it starts off: while it is off, both meter displays read zero and no reading can be recorded, so press the power switch on the supply's front panel to switch the circuit on, and press it again whenever you want to switch it off, keeping your recorded readings as they are. Drag the voltage knob in a circular motion with the mouse or your finger to set the supply voltage between zero and 15 V, as its digital display shows. The circuit is pre-wired and correct: the digital ammeter is in series in the circuit and shows its current at 0.02 A resolution, the digital voltmeter is in parallel across the unknown resistor alone and shows the voltage across it at 0.1 V resolution, and between the supply and the resistor a sliding rheostat sits in series: drag its golden wiper along its rod and its resistance changes from zero to 50 ohms, so the current and the voltage across the resistor change together. The bench computes at full precision inside, and rounding happens only at the displays, at each meter's own resolution. Press «Record reading» and it captures the pair shown on the two displays at that instant and writes it into the table; the reading's point appears at once on the graph below the workspace, and from two readings a best fit line through the origin is drawn, whose slope is the resistance and which updates with every reading. The bench does not accept a reading whose shown current is below 0.30 A on the amps range, because the ammeter's 0.02 A resolution makes its display rounding error dominate at small currents, so raise the voltage or lower the rheostat resistance until the current passes that limit. Unlocking the extraction also requires at least 6 different readings including one at 5 V or less and one at 14 V or more, so your line is spread over the whole measurement range. The ammeter has a rotary range switch on its front panel offering two ranges: the amps range A at its usual 0.02 A resolution with a 0.30 A recording floor, and the milliamps range mA, which shows the current in milliamperes at 1 mA resolution up to a 500 mA ceiling with a recording floor of only 0.020 A, so small currents can be measured precisely; if the current passes the milliamps ceiling the ammeter shows OL and recording is refused until you raise the range to amps, and the current is always stored in the table and the graph in amperes, whichever range measured it. On the samples tray at the top of the bench sit three resistor samples of different values, numbered 1 to 3: tap any sample to fit it in the circuit in place of the fitted one, the two meters measure the fitted sample alone, and each sample keeps its own readings table, graph and extraction saved separately, so nothing is lost when you switch; completing the extraction of any one sample in full achieves the experiment's goal, and the remaining samples are extra practice in the same style.",
        steps:[
          "Press the power switch on the front of the power supply to switch the circuit on: while the supply is off, the displays read zero and no reading can be recorded.",
          "On the samples tray sit three resistor samples numbered 1 to 3, with sample 1 fitted at the start: tap any other sample to fit it in the circuit in its place; each sample has its own table and graph, kept safe when you switch.",
          "Drag the supply voltage knob in a circular motion to the voltage you want, watching the supply's digital display as you turn.",
          "Drag the rheostat's golden wiper along its rod to a position you choose, and watch how the current on the ammeter and the voltage on the voltmeter change together.",
          "Read the voltage on the voltmeter display, which is the voltage across the unknown resistor alone, and the current on the ammeter display.",
          "Choose the ammeter's range with its rotary switch on its front panel (tap it or drag it in a circle): the amps range for large currents, and the milliamps range for small currents up to a 500 mA ceiling; if the ammeter shows OL, the current is above the range ceiling, so raise the range to amps before recording.",
          "Press «Record reading»: it captures the pair shown on the two displays at that instant, writes it into the table, and its point appears on the graph at once.",
          "Change the positions of the knob and the wiper and repeat the measurement until you have recorded at least 6 different readings, spread over the whole range: make sure they include one at 5 V or less and one at 14 V or more, and that the shown current in every reading is at least 0.30 A on the amps range or 0.020 A on the milliamps range.",
          "Go down to the graph and extraction section: it plots the voltage V against the current I automatically, with a best fit line through the origin, and the slope updates with every new reading.",
          "Read the slope at the extraction gate: it is your extracted resistance in ohms. Compare it with the accepted resistance of your session and your percentage error.",
          "Press the finish button to save your result."
        ]}
    }
  },
  /* Experiment 12: SERIES AND PARALLEL. Two resistors are first
     measured one at a time with the Exp 11 method (one quick
     row each: set a voltage, read V and I, R = V/I from the
     learner's own readings). The bench then wires them in
     series, where the learner reads the total current and the
     voltage across each resistor as the voltmeter moves, and
     in parallel, where the learner reads the total current and
     the branch currents as the ammeter moves. The extraction
     compares the measured series total with R1 + R2 from the
     learner's own individual measurements, the measured
     parallel total with the product over sum of those same
     measurements, and the series voltage split V1 + V2 with
     the supply voltage, each with a percentage difference. */
  12:{
    n:12,kind:"bench",
    formula:"R_s = R_1 + R_2 \\qquad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}",
    init(session){
      /* Calibration (verified as shipped, perfection pass
         re-audit): the pair is redrawn until the sum of the two
         resistances is at most 35 ohms, and the bench starts at
         13 V. The exhaustive re-audit over all 292 generatable
         pairs and every slider setting found that the bench as
         first shipped let a perfect learner reach 71% error on
         the series comparison at small currents, where the
         ammeter's 0.02 A granularity dominates, so three honest
         record gates and one extraction gate now guard it (see
         the bench header below): individual rows need a shown
         current of at least 0.70 A, series rows at least
         0.42 A, parallel rows a shown total of at least 0.80 A,
         and the extraction needs two rows at different settings
         in each connection. Worst surviving visible comparison
         over the full space: 3.13% (the series extraction). */
      let r1,r2;
      do{
        r1=ri(22,40)/2;r2=ri(22,40)/2;
        if(r2===r1)r2=r1+1.5;
      }while(r1+r2>35);
      session.bench={mode:"r1",Vset:13,vmPos:"both",amPos:"total",R1:r1,R2:r2};
    },
    instructions:{
      ar:{
        works:"حين توصل مقاومتان على التوالي يمر التيار نفسه فيهما معًا، لأن لهما مسارًا واحدًا لا بديل له، ويتوزع جهد المصدر عليهما بنسبة مقاومتيهما: نصيب الأكبر أكبر. وتساوي المقاومة الكلية مجموع المقاومتين: R الكلية تساوي R1 زائد R2. أما على التوازي فيأخذ كل فرع جهد المصدر كاملًا لأن طرفي كل فرع موصولان بطرفي المصدر نفسهما، ويتوزع التيار الكلي على الفرعين بنسبة عكس مقاومتيهما: نصيب الأصغر أكبر. والمقاومة الكلية على التوازي تساوي حاصل ضرب المقاومتين مقسومًا على مجموعهما، وهي دائمًا أصغر من أصغر فرع، لأن فتح مسار إضافي للتيار يسهّل مروره لا يعيقه. منهج هذه المنصة على ثلاث مراحل: تقيس أولًا كل مقاومة وحدها بطريقة قانون أوم، صف سريع لكل واحدة: اضبط جهدًا، اقرأ الجهد والتيار، واحسب R من قراءتيك. ثم توصلهما المنصة على التوالي فتقيس الكلي بنفسك وتتحقق من انقسام الجهد، ثم على التوازي فتقيس التيار الكلي وتياري الفرعين. وكل مقارنات الاستخراج مبنية على قياساتك أنت الفردية، لا على قيم جاهزة.",
        moves:"تتم التوصيلة بوصلة نحاسية على شريط التوصيل داخل لوحة التركيب أعلى المشهد: المس زوج مقابس على الشريط فتنتقل الوصلة إليه. الزوج الأول يضع المقاومة الأولى وحدها في الدائرة، والثاني يضع الثانية وحدها، والثالث يوصّل المقاومتين على التوالي، والرابع يوصّلهما على التوازي. موضع الوصلة هو التوصيلة نفسها، والعدادان الرقميان يستجيبان للتوصيلة التي تصنعها الوصلة. وعلى الصينية أعلى يسار المشهد ثلاثة أزواج مقاومات بقيم مختلفة: المس زوجًا لتركيبه على لوحة القياس مكان المركب، ولكل زوج جداوله واستخراجه المحفوظة عند التبديل، وإكمال أي زوج واحد يحقق هدف التجربة. مصدر القدرة له بكرة جهد تُسحب بحركة دائرية وشاشة رقمية تعرض الجهد المضبوط، ودقة الفولتميتر الرقمي 0.1 فولت ودقة الأميتر الرقمي 0.02 أمبير، والحساب داخل المنصة بدقة كاملة والتقريب عند العرض على الشاشات فقط. وللأميتر الرقمي مدى واحد فقط وليس له مفتاح مدى، فلا تبحث عنه هنا. في توصيلة التوالي يتحرك الفولتميتر: المس جسم المقاومة الأولى أو العقدة A فتنتقل أسلاك اختباره عبر الأولى، أو جسم الثانية أو العقدة C فتنتقل عبر الثانية، أو العقدة B الوسطى فينتقل عبر الزوج كله، ثم المس جسم الفولتميتر نفسه لالتقاط قراءته المعروضة في خانة موضعه، بينما يقرأ الأميتر التيار الكلي مرة واحدة لأنه على التوالي في المسار الوحيد ويُلتقط تلقائيًا عند التسجيل. وفي توصيلة التوازي يتحرك الأميتر: على اللوحة ثلاث وحدات قطع معلّمة (الكلي، R1، R2)، المس الوحدة التي تريد إدخاله فيها فيُوصَل إليها بسلكيه وتختفي وصلتها النحاسية، ثم المس جسم الأميتر لالتقاط قراءته في خانة موضعه، والمس جسم الفولتميتر لالتقاط جهد المصدر عبر الزوج. وزر التسجيل يجمع الخانات الملتقطة في صف واحد. لا تقبل المنصة صفًا تياره المعروض على الأميتر أقل من 0.70 أمبير في مرحلتي القياس الفردي، أو أقل من 0.42 أمبير على التوالي، أو تياره الكلي أقل من 0.80 أمبير على التوازي، لأن دقة الأميتر 0.02 أمبير تهيمن عند التيارات الصغيرة على خطأ القراءة، وكل مقارنات الاستخراج مبنية على هذه القراءات. ويحتاج الاستخراج أيضًا إلى صفين عند إعدادين مختلفين في كل من التوالي والتوازي، حتى لا يرتكز أي متوسط على تقريب واحد للعرض.",
        steps:[
          "تبدأ الوصلة في زوج المقابس الأول، فتكون المقاومة الأولى وحدها في الدائرة: اسحب بكرة جهد المصدر بحركة دائرية حتى يتجاوز التيار المعروض على الأميتر 0.70 أمبير، ثم اضغط «تسجيل صف القياس الفردي»: يلتقط الزر قراءتي الشاشتين في لحظتهما ويحسب الصف R1 منهما بقسمة الجهد على التيار.",
          "المس زوج المقابس الثاني على شريط التوصيل لنقل الوصلة ووضع المقاومة الثانية وحدها في الدائرة، وكرر الصف السريع نفسه والتيار المعروض أعلى من 0.70 أمبير لتحصل على R2 من قراءتيك.",
          "المس زوج مقابس التوالي لنقل الوصلة إليه فتتوصّل المقاومتان على التوالي: اسحب البكرة حتى يتجاوز التيار الكلي المعروض على الأميتر 0.42 أمبير.",
          "في توصيلة التوالي انقل أسلاك الفولتميتر: المس العقدة B الوسطى ثم جسم الفولتميتر لالتقاط الجهد الكلي عبر الزوج، ثم المس العقدة A أو جسم المقاومة الأولى ثم الفولتميتر لالتقاط الجهد عبرها، ثم العقدة C أو جسم المقاومة الثانية ثم الفولتميتر لالتقاط الجهد عبرها، ثم اضغط تسجيل صف التوالي. وكرر الصف عند إعداد ثانٍ مختلف: الاستخراج يحتاج إلى صفّي توالي.",
          "المس زوج مقابس التوازي لنقل الوصلة إليه فتتوصّل المقاومتان على التوازي: اسحب البكرة حتى يتجاوز التيار الكلي في الخط الرئيسي 0.80 أمبير، والمس جسم الفولتميتر لالتقاط جهد المصدر عبر الزوج.",
          "في توصيلة التوازي المس وحدة قطع «الكلي» ثم جسم الأميتر لالتقاط التيار الكلي، ثم وحدة قطع الفرع الأول ثم الأميتر لالتقاط تياره، ثم وحدة قطع الفرع الثاني ثم الأميتر لالتقاط تياره، ثم اضغط تسجيل صف التوازي. وكرر الصف عند إعداد ثانٍ مختلف: الاستخراج يحتاج إلى صفّي توازي.",
          "انزل إلى قسم الاستخراج: يقارن مقاومتك الكلية المقيسة على التوالي بمجموع R1 وR2 من قياسيك الفرديين، والمقيسة على التوازي بحاصل الضرب على المجموع منهما، ومجموع V1 وV2 بجهد المصدر، مع نسبة الفرق في كل مقارنة.",
          "اضغط زر إنهاء التجربة لحفظ نتيجتك. وإن أردت مزيدًا من التدريب، ركّب زوجًا آخر من الصينية وأكمل قياساته بالطريقة نفسها."]},
      en:{
        works:"When two resistors are connected in series, the same current passes through both, because they share one single path with no alternative, and the supply voltage divides between them in proportion to their resistances: the larger resistor takes the larger share. The total resistance equals the sum of the two: R total equals R1 plus R2. In parallel, each branch takes the full supply voltage, because the ends of each branch connect to the same two supply terminals, and the total current divides between the branches in inverse proportion to their resistances: the smaller resistor takes the larger share. The total resistance in parallel equals the product of the two resistances divided by their sum, and it is always smaller than the smallest branch, because opening an extra path for the current makes its flow easier, not harder. The method of this bench has three stages: first you measure each resistor on its own by the Ohm's law method, one quick row each: set a voltage, read the voltage and the current, and work out R from your readings. Then the bench wires them in series, where you measure the total yourself and check the voltage split, then in parallel, where you measure the total current and the two branch currents. Every comparison in the extraction is built on your own individual measurements, not on ready made values.",
        moves:"The connection is made by a brass link on the connector strip inside the mounting board at the top of the scene: tap a socket pair on the strip and the link moves into it. The first pair puts the first resistor alone in the circuit, the second pair puts the second alone, the third pair wires the two in series, and the fourth in parallel. The link position is the connection itself, and the two digital meters answer the wiring the link makes. On the tray at the top left of the scene there are three resistor pairs of different values: tap a pair to fit it on the measuring board in place of the fitted one; each pair keeps its own tables and extraction when you switch, and completing any one pair achieves the experiment's goal. The power supply has a voltage knob you drag in a circle and a digital display showing the set voltage; the digital voltmeter's resolution is 0.1 V and the digital ammeter's is 0.02 A, and the bench computes at full precision internally, rounding only at the displays. The digital ammeter has a single range and no range switch. In the series connection the voltmeter moves: tap the body of the first resistor or node A and its test leads move across the first, or the second resistor's body or node C and they move across the second, or the middle node B and they move across the whole pair, then tap the voltmeter body itself to capture its displayed reading into that position's slot, while the ammeter reads the total current once, because it sits in series in the single path, and is captured automatically at record time. In the parallel connection the ammeter moves: on the board there are three labelled break modules (TOTAL, R1, R2); tap the module you want it inserted into and it is wired there by its two leads and that module's brass jumper disappears, then tap the ammeter body to capture its reading into that position's slot, and tap the voltmeter body to capture the supply voltage across the pair. The record button gathers the captured slots into one row. The bench refuses a row whose current shown on the ammeter is below 0.70 A in the individual stages, below 0.42 A in series, or whose total current is below 0.80 A in parallel, because at small currents the ammeter's 0.02 A resolution dominates the reading error, and every comparison in the extraction is built on these readings. The extraction also needs two rows at different settings in each of the series and parallel connections, so that no mean rests on a single rounding of the display.",
        steps:[
          "The link starts in the first socket pair, so the first resistor is alone in the circuit: drag the supply voltage knob in a circle until the current shown on the ammeter passes 0.70 A, then press «Record individual row»: the button captures the two displays at that instant and the row works out R1 from them by dividing the voltage by the current.",
          "Tap the second socket pair on the connector strip to move the link and put the second resistor alone in the circuit, and repeat the same quick row, again with the current shown above 0.70 A, to obtain R2 from your readings.",
          "Tap the series socket pair to move the link into it, so the two resistors are wired in series: drag the knob until the total current shown on the ammeter passes 0.42 A.",
          "In the series connection, move the voltmeter's leads: tap the middle node B, then the voltmeter body, to capture the total voltage across the pair; then tap node A or the first resistor's body, then the voltmeter, to capture the voltage across it; then node C or the second resistor's body, then the voltmeter, to capture its voltage; then press Record series row. Repeat the row at a second, different setting: the extraction needs two series rows.",
          "Tap the parallel socket pair to move the link into it, so the two resistors are wired in parallel: drag the knob until the total current in the main line passes 0.80 A, and tap the voltmeter body to capture the supply voltage across the pair.",
          "In the parallel connection, tap the TOTAL break module, then the ammeter body, to capture the total current; then the branch 1 break module, then the ammeter, to capture its current; then the branch 2 break module, then the ammeter, to capture its current; then press Record parallel row. Repeat the row at a second, different setting: the extraction needs two parallel rows.",
          "Go down to the extraction section: it compares your measured series total resistance with the sum R1 plus R2 from your own individual measurements, your measured parallel total with the product over the sum of the same measurements, and the sum V1 plus V2 with the supply voltage, with the percentage difference of each comparison.",
          "Press the finish button to save your result. If you want more practice, fit another pair from the tray and complete its measurements in the same way."]}
    }
  },
  /* Experiment 19: ELECTRICAL POWER. A small lamp, a resistor
     with a stated rated voltage of 12 V and a hidden
     resistance, runs on the variable supply with a VOLTMETER
     across it and an AMMETER in series. Rows record the
     learner's V, their I, and P = V x I computed from their
     readings. Five settings unlock the graph of P against V
     squared; the slope of the best fit line is 1/R, giving the
     learner's R against the accepted one, and the fit predicts
     the power of the lamp at its rated 12 V, compared with the
     true rated power. */
  19:{
    n:19,kind:"bench",
    formula:"P = V\\,I = \\frac{V^{2}}{R}",
    init(session){
      session.bench={Vset:6,R:ri(16,48)/2,ratedV:12,swClosed:false};
    },
    instructions:{
      ar:{
        works:"القدرة الكهربائية هي معدل تحوّل الطاقة: عدد الجولات التي تتحول كل ثانية داخل الجهاز إلى حرارة وضوء. وحين يمر تيار I في جهاز بين طرفيه جهد V، تتحول الطاقة بمعدل P يساوي V في I. ولهذا المصباح، وهو مقاومة ثابتة R، يعطي قانون أوم I تساوي V مقسومة على R، فتصبح القدرة P تساوي مربع الجهد مقسومًا على المقاومة: مضاعفة الجهد تضاعف القدرة أربع مرات، لا مرتين. وهذه العلاقة التربيعية هي سر الرسم هنا: إذا رسمت القدرة P مقابل مربع الجهد V² تحولت العلاقة إلى خط مستقيم ميله يساوي 1/R، فتستخرج مقاومة المصباح من الميل، وتتنبأ من خطك نفسه بقدرة المصباح عند أي جهد، وأهمها جهده المقنن المعلن 12 فولت. مقاومة المصباح مخفية عنك حتى الاستخراج، والجهد المقنن معلن على لوحة المصباح نفسه، ومهمتك أن تبني الخط من قراءاتك أنت على العدادين.",
        moves:"على الصينية أعلى يسار المشهد ثلاث عينات مصابيح بقيم مقاومة مختلفة: المس عينة لتركيبها على لوحة القياس مكان المركبة، ولكل عينة جدولها ورسمها واستخراجها المحفوظة عند التبديل، وإكمال عينة واحدة يحقق هدف التجربة. المصباح المركب على لوحته أعلى يمين المشهد ويزداد توهجه كلما زادت قدرته. في الخط الرئيسي للدائرة مفتاح سكين يبدأ مفتوحًا: ما دام مفتوحًا تبقى شاشتا العدادين الرقميين عند الصفر ويبقى المصباح باردًا مهما ضبطت المصدر، ولا يمكن تسجيل أي قراءة، فالمس شفرة المفتاح في المشهد لإغلاقه وإكمال الدائرة قبل أي قياس، والمسها ثانية متى أردت فتح الدائرة فتعود الشاشتان إلى الصفر ويبرد المصباح وتبقى قراءاتك المسجلة كما هي. مصدر القدرة له بكرة جهد تُسحب بحركة دائرية وشاشة رقمية تعرض الجهد المضبوط، والجهد عبر المصباح يظهر على الفولتميتر الرقمي الموصول عبر المصباح وحده بدقة 0.1 فولت، والتيار على الأميتر الرقمي الموصول على التوالي بدقة 0.02 أمبير. الأميتر بمدى واحد مقصود هنا، لأن دقته 0.02 أمبير هي نفسها التي بُني عليها حد التسجيل في هذه التجربة. الحساب داخل المنصة بدقة كاملة والتقريب عند العرض على الشاشات فقط. زر «تسجيل القراءة» يلتقط ما تعرضه الشاشتان في لحظته: يحسب الصف القدرة P من حاصل ضرب قراءتيك المعروضتين ومربع الجهد من قراءة الجهد. ولا تقبل المنصة قراءة يقل التيار المعروض فيها على الأميتر عن 0.30 أمبير، لأن دقة الأميتر 0.02 أمبير يهيمن خطأ تقريب عرضها على حاصل ضرب الجهد في التيار عند التيارات الصغيرة، فارفع الجهد ببكرة المصدر حتى يتجاوز التيار هذا الحد. الجهد المقنن للمصباح 12 فولت معلن، ويشترط فتح الاستخراج أن تشمل قراءاتك قراءة عند 7.5 فولت أو أقل وقراءة عند 14 فولت أو أكثر، حتى يتوزع خطك على مدى القياس كله.",
        steps:[
          "لاحظ الجهد المقنن المعلن للمصباح على لوحته: 12 فولت، فهو الجهد الذي ستتنبأ بقدرته عنده في النهاية، ولاحظ أن العينة المركبة الآن هي العينة 1 من ثلاث عينات على الصينية.",
          "المس شفرة مفتاح السكين في الخط الرئيسي أعلى المشهد لإغلاق الدائرة: ما دام المفتاح مفتوحًا تبقى الشاشتان عند الصفر والمصباح باردًا ولا يمكن تسجيل أي قراءة.",
          "اسحب بكرة جهد المصدر بحركة دائرية إلى جهد تختاره: شاشة المصدر تعرض الجهد المضبوط، وشاشتا الفولتميتر والأميتر تستجيبان فورًا ويتوهج المصباح بقدرته.",
          "اقرأ الجهد على شاشة الفولتميتر الرقمي بالفولت والتيار على شاشة الأميتر الرقمي بالأمبير: هما القراءتان اللتان سيلتقطهما زر التسجيل.",
          "اضغط زر «تسجيل القراءة»: يلتقط الزر ما تعرضه الشاشتان في لحظته ويحسب الصف القدرة P من قراءتيك ومربع الجهد V²، وتظهر نقطة الصف على الرسم فورًا.",
          "غيّر موضع البكرة وكرر القياس حتى تسجل 5 قراءات مختلفة على الأقل، موزعة على مدى القياس كله: احرص أن تشمل قراءاتك قراءة عند 7.5 فولت أو أقل وقراءة عند 14 فولت أو أكثر وبعضها قريب من الجهد المقنن 12 فولت، وألا يقل التيار المعروض على الأميتر في أي قراءة عن 0.30 أمبير.",
          "انزل إلى قسم «الرسم والاستخراج»: يُرسم لك تلقائيًا القدرة P مقابل مربع الجهد V² مع خط أفضل مطابقة بالمربعات الصغرى يتحدث مع كل قراءة.",
          "اقرأ الميل: مقلوب المقاومة، فمقاومتك المستخرجة هي 1 مقسومة على الميل، وقارنها بالمقاومة المقبولة ونسبة خطئك، ولاحظ قدرة المصباح المتنبأ بها عند جهده المقنن من خطك مقابل قدرته المقننة الحقيقية.",
          "اضغط زر إنهاء التجربة لحفظ نتيجتك. وإن أردت مزيدًا من التدريب، ركّب عينة مصباح أخرى من الصينية وأكمل قياساتها بالطريقة نفسها."
        ]},
      en:{
        works:"Electrical power is the rate at which energy is converted: the number of joules converted every second inside the device into heat and light. When a current I passes through a device with a voltage V across it, energy is converted at the rate P equals V times I. For this lamp, which is a fixed resistance R, Ohm's law gives I equals V divided by R, so the power becomes P equals the voltage squared divided by the resistance: doubling the voltage multiplies the power by four, not by two. That quadratic relation is the secret of the graph here: if you plot the power P against the voltage squared, V squared, the relation becomes a straight line whose slope equals 1/R, so you extract the resistance of the lamp from the slope, and your own line predicts the power of the lamp at any voltage, above all at its stated rated voltage of 12 V. The resistance of the lamp is hidden from you until the extraction, the rated voltage is stated on the lamp's own rating plate, and your job is to build the line from your own readings on the two meters.",
        moves:"On the tray at the top left of the scene there are three lamp samples of different resistance values: tap a sample to fit it on the measuring board in place of the fitted one; each sample keeps its own table, graph and extraction when you switch, and completing any one sample achieves the experiment's goal. The fitted lamp sits on its board at the top right of the scene and glows more strongly as its power grows. In the main line of the circuit there is a knife switch that starts open: while it is open, both digital meter displays rest at zero and the lamp stays cold whatever you set the supply to, and no reading can be recorded, so tap the switch blade in the scene to close it and complete the circuit before any measurement, and tap it again whenever you want to open the circuit, which returns the displays to zero, lets the lamp cool and keeps your recorded readings as they are. The power supply has a voltage knob you drag in a circle and a digital display showing the set voltage; the voltage across the lamp appears on the digital voltmeter connected across the lamp alone at 0.1 V resolution, and the current on the digital ammeter connected in series at 0.02 A resolution. The ammeter has a single range here on purpose, because its 0.02 A resolution is itself what this experiment's recording floor is built on. The bench computes at full precision internally, rounding only at the displays. The «Record reading» button captures what the two displays show at that instant: the row computes the power P from the product of your two displayed readings, and the voltage squared from your voltage reading. The bench does not accept a reading whose current shown on the ammeter is below 0.30 A, because the ammeter's 0.02 A display rounding dominates the error of the product of voltage and current at small currents, so raise the voltage with the supply knob until the current passes that limit. The rated voltage of the lamp, 12 V, is stated, and unlocking the extraction also requires your readings to include a reading at 7.5 V or less and a reading at 14 V or more, so your line is spread over the whole measurement range.",
        steps:[
          "Note the stated rated voltage of the lamp on its board: 12 V. It is the voltage at which you will finally predict its power, and note that the sample now fitted is sample 1 of three lamp samples on the tray.",
          "Tap the blade of the knife switch in the main line at the top of the scene to close the circuit: while the switch is open, both displays rest at zero, the lamp stays cold and no reading can be recorded.",
          "Drag the supply voltage knob in a circle to a voltage you choose: the supply display shows the set voltage, both the voltmeter and ammeter displays respond at once, and the lamp glows with its power.",
          "Read the voltage on the digital voltmeter display, in volts, and the current on the digital ammeter display, in amperes: they are the two readings the record button will capture.",
          "Press «Record reading»: the button captures what the two displays show at that instant and the row computes the power P from your readings and the voltage squared, V squared, and the row's point appears on the graph at once.",
          "Change the position of the knob and repeat the measurement until you have recorded at least 5 different readings, spread over the whole measurement range: make sure your readings include a reading at 7.5 V or less and a reading at 14 V or more, with some of them close to the rated voltage of 12 V, and that the current shown on the ammeter in every reading is at least 0.30 A.",
          "Go down to the graph and extraction section: it automatically plots the power P against the voltage squared with a least squares best fit line that updates with every reading.",
          "Read the slope: it is the reciprocal of the resistance, so your extracted resistance is 1 divided by the slope. Compare it with the accepted resistance and your percentage error, and note the power predicted for the lamp at its rated voltage from your line, against its true rated power.",
          "Press the finish button to save your result. If you want more practice, fit another lamp sample from the tray and complete its measurements in the same way."
        ]}
    }
  }
});

/* Exp 12 bench code (SP2, buildSPBench, paintSPData) lives in labs/exp12.v1.js (Lab System V2 module split). */

/* Exp 19 bench code (pow2 helpers, buildPowBench, paintPowData) lives in labs/exp19.v1.js (Lab System V2 module split). The bench header note that stood here moved with it. */
/* Register the batch 7 builders with the existing bench engine. */
/* Exp 11 bench registration lives in labs/exp11.v1.js (Lab System V2 module split). */
/* Exp 12 bench registration lives in labs/exp12.v1.js (Lab System V2 module split). */
/* Exp 19 bench registration lives in labs/exp19.v1.js (Lab System V2 module split). */

/* ============================================================
   PHASE 2 BATCH 8: Experiments 13, 14 and 17 are rebuilt as
   hands-on benches on the same lab engine, reusing the kit
   instruments (the analog ammeter and voltmeter of batch 7
   and the spring force meter of batch 5). Descriptors are
   merged into LAB_DEFS and builders into LAB_BENCH_BUILDERS
   below, so the existing routing in startExp picks them up
   with no other system change. True constants stay hidden
   until each bench's extraction panel, exactly as in the
   earlier benches.

   CALIBRATION (audited over the full generatable parameter
   space, perfect readings at the instruments' real
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent):
   Exp 13: the compass distance is fixed at r = 1.2 cm, the
   hidden horizontal field Bh is drawn from 24.0 to 30.0 uT,
   and the current control offers exactly six settings, 1.0
   to 3.0 A in 0.4 A steps, so the only dataset that can
   unlock the graph is the full spread of six currents; the
   audited worst error of the extracted Bh over all 61
   generatable Bh values is 2.45 percent. Perfection pass
   re-audit (with the reversing switch of the extended
   standard): the full recordable space was enumerated again
   with perfect readings at the real granularity (current
   exact on the ammeter's 0.02 A steps, angle to the nearest
   degree on the compass dial), over all 61 Bh values, every
   per-row tangent comparison (worst 2.07 percent, at the
   smallest deflection: 1.0 A against Bh = 28.3 uT, a true
   30.5 degrees read as 30) and every extraction-eligible
   dataset: six currents present, each recorded forward,
   reversed, or both (up to twelve rows), with at least one
   row in each switch position as the extraction gate now
   requires. Duplicated currents weight the least squares
   fit, and the worst extracted Bh error over the whole
   space is 3.27 percent (Bh = 28.3 uT), inside the 3.5
   percent rule; the plain six row fit keeps its audited
   2.45 percent worst case.
   Exp 14: the hidden constant c is drawn from 0.0055 to
   0.0070 N per (turn A). Series A fixes the turns at 600 and
   offers five currents, 0.7 to 1.9 A in 0.3 A steps; series
   B fixes the current at 2.0 A and offers five turn counts,
   200 to 600. Over all 16 generatable c values and every
   recordable subset of four or more rows in each series,
   the audited worst errors are 2.36 percent (constant from
   the F against I slope), 1.79 percent (from the F against
   N slope), 3.29 percent (the visible consistency
   difference between the two constants) and 1.94 percent
   (the combined constant against the accepted value). All
   holding forces stay between 2.2 and 8.4 N, inside the
   force meter's 0 to 10 N range.
   Perfection pass re-audit (extended standard): the full
   space was enumerated again, all 16 c values, every
   recordable subset of four or five rows in each series
   (576 fit combinations), perfect readings at the real
   granularity (currents exact, being multiples of the
   ammeter's 0.02 A step; forces at the force meter's
   0.1 N). The shipped worst cases were reproduced exactly:
   2.36, 1.79, 3.29 and 1.94 percent, and the worst single
   row rounding is 2.04 percent at the smallest corner
   (c = 0.0056, series A at 0.7 A: a true 2.352 N read as
   2.4 N). No corner fails, so no generator constraint and
   no record gate was needed for the iron core law. The
   sliding iron core touch adds an air core state whose
   holding force is the same model at 0.12 of the constant
   (0.3 to 1.0 N over the whole space, rendered by the same
   rounded model value the meter rests at); recording is
   refused in that state, stated bilingually on the bench,
   so no air core row can enter either fit and both core
   states stay inside this audit.
   Exp 17: the supplies are stated at E1 = 12 V and E2 = 9 V,
   and each set draws R1 and R3 from 5.0 to 10.0 ohm and the
   middle R2 from 3.0 to 6.0 ohm in 0.5 ohm steps. Over all
   847 generatable sets, with currents read at 0.02 A and
   voltages at 0.1 V, the audited worst closures from a
   perfect learner's own readings are 2.08 percent (junction
   rule), 0.83 percent (left loop) and 1.11 percent (right
   loop), and every branch current and resistor voltage
   stays inside the meters' ranges.
   ============================================================ */

/* ---------- Batch 8 shared graph helper ----------
   A scatter graph with a least squares line, in the same
   visual language as the earlier benches' graphs. Returns
   the fit together with the SVG markup, or null when the
   rows cannot be fitted. */
/* The drawn segment of a fit line, clipped geometrically to the
   plot rectangle (Liang–Barsky). The graph renderers already wrap
   their fit lines in a clipPath group; the endpoints are ALSO
   clamped here, so the drawn line stops exactly at the plot
   boundary in every browser, whatever its clip-path behaviour.
   Slope and extraction are always computed from the fit
   coefficients, never from the drawn endpoints, so points, slope
   and extraction are unchanged. A segment lying wholly outside
   the plot keeps its original endpoints (the clipPath group
   still hides it). */
function fitClipSeg(x1,y1,x2,y2,rx,ry,rw,rh){
  let t0=0,t1=1;const dx=x2-x1,dy=y2-y1;
  const P=[-dx,dx,-dy,dy],Q=[x1-rx,rx+rw-x1,y1-ry,ry+rh-y1];
  for(let i=0;i<4;i++){
    if(P[i]===0){if(Q[i]<0)return [x1,y1,x2,y2];}
    else{const t=Q[i]/P[i];
      if(P[i]<0){if(t>t1)return [x1,y1,x2,y2];if(t>t0)t0=t;}
      else{if(t<t0)return [x1,y1,x2,y2];if(t<t1)t1=t;}}
  }
  return [x1+t0*dx,y1+t0*dy,x1+t1*dx,y1+t1*dy];
}
function b8Graph(rows,xf,yf,prefix,aria,xTitle,yTitle,xDec,yDec){
  const fit=labFit(rows,xf,yf);
  if(!fit)return null;
  const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let mx=0,my=0;rows.forEach(r=>{mx=Math.max(mx,r[xf]);my=Math.max(my,r[yf]);});
  const xMax=Math.max(1,Math.ceil(mx*1.2*2)/2),yMax=Math.max(1,Math.ceil(my*1.2*2)/2);
  const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMax*i/4,yv=yMax*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(xDec)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(yDec)}</text>`;
  }
  const pts=rows.map(r=>`<circle class="lab-pt" cx="${X(r[xf]).toFixed(1)}" cy="${Y(r[yf]).toFixed(1)}" r="4.5"/>`).join("");
  const fs=fitClipSeg(X(0),Y(fit.inter),X(xMax),Y(fit.inter+fit.slope*xMax),ml,mt,pw,ph);
  const svg=`<div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">
     <defs><clipPath id="${prefix}Clip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#${prefix}Clip)">
       <line class="lab-fit" x1="${fs[0].toFixed(1)}" y1="${fs[1].toFixed(1)}" x2="${fs[2].toFixed(1)}" y2="${fs[3].toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${xTitle}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${yTitle}</text>
   </svg></div>`;
  return {fit:fit,svg:svg};
}

/* ---------- Exp 13 constants ----------
   The compass stands due north of the vertical wire at the
   stated distance r = 1.2 cm, where the wire's field points
   due west, perpendicular to the Earth's horizontal field.
   kTan = mu0 / (2 pi r) is the wire's field per ampere at
   the compass, in microtesla per ampere. The session's true
   Bh is hidden until the extraction. The current control
   offers exactly the six settings listed here. */
const LAB_TAN={r:0.012,currents:[1.0,1.4,1.8,2.2,2.6,3.0]};
function tanK(){return 2e-7/LAB_TAN.r*1e6;}

Object.assign(LAB_DEFS,{
  /* Experiment 13: MAGNETIC FIELD AROUND A WIRE, by the
     tangent deflection method of the SCU catalog's tangent
     galvanometer model. A vertical wire carries a current
     the learner sets with an unlabelled control and reads on
     the AMMETER; a compass at the stated distance r deflects
     through an angle the learner reads on a protractor scale
     of 1 degree granularity rendered in the scene. Rows store
     their I, their theta and tan theta computed from their
     theta. Six currents unlock the graph of tan theta against
     I; the slope is (mu0 / 2 pi r) / Bh, so the extraction
     gives the learner's horizontal component of the Earth's
     field against the bench's accepted value. */
  13:{
    n:13,kind:"bench",
    formula:"\\tan\\theta = \\frac{\\mu_0\\,I}{2\\pi r\\,B_h}",
    init(session){
      session.bench={Iset:1.8,Bh:ri(240,300)/10,rev:false};
    },
    instructions:{
      ar:{
        works:"يحيط بالسلك المستقيم الطويل الذي يمر فيه تيار مجال مغناطيسي على هيئة دوائر متحدة المركز حول السلك، وقوة هذا المجال على بعد r من السلك تساوي B تساوي μ0 في I مقسومة على 2π في r، واتجاهه عند كل نقطة هو مماس الدائرة المارة بها. وإبرة البوصلة مغناطيس صغير يدور حتى يستقر على اتجاه المجال المغناطيسي الكلي عند موضعه. على هذه المنصة تقف البوصلة شمال السلك تمامًا، وعند هذا الموضع يشير مجال السلك إلى الغرب تمامًا، أي عموديًا على المركبة الأفقية لمجال الأرض التي تشير إلى الشمال. فتستقر الإبرة على محصلة مجالين متعامدين: مركبة الأرض الأفقية B_h نحو الشمال ومجال السلك نحو الغرب، ومن مثلث القائمتين يكون ظل زاوية الانحراف هو نسبة المجالين: tan θ تساوي مجال السلك على B_h، أي μ0 في I على 2π في r في B_h. ولأن r ثابتة ومعلنة، يتناسب tan θ طرديًا مع التيار، فيكون رسم tan θ مقابل I خطًا مستقيمًا يمر بالأصل ميله يساوي μ0 على 2π في r، مقسومًا على B_h. فقياس هذا الميل هو في الحقيقة قياس للمركبة الأفقية لمجال الأرض نفسها، وهي قيمة تبقى مخفية عنك حتى لوحة الاستخراج.",
        moves:"التيار تضبطه بسحب ممسحة الريوستات الذهبية في المشهد يمينًا ويسارًا: للممسحة ستة مواضع ثابتة فقط تنجذب إليها، والتيار الحقيقي تعرفه فقط من الأميتر التناظري الدائري الموصول على التوالي مع السلك في المشهد نفسه، وأصغر قسم في تدريجه 0.05 أمبير وتقف إبرته عند التيار الحقيقي بدقة 0.02 أمبير. والمصدر له مفتاح تشغيل حقيقي على واجهته: وهو مطفأ لا تيار في السلك وتقف إبرة البوصلة على الشمال والأميتر على الصفر ولا يُسجَّل شيء. تقف البوصلة على البعد المعلن r يساوي 1.2 سم شمال السلك، ومنقلتها مدرجة بدرجات مفردة من 0 إلى 90 نحو الغرب والشرق معًا، فتنحرف الإبرة إلى الجانب الذي يحدده اتجاه التيار. اقرأ الإبرة حيث تعبر تدريج المنقلة، لأقرب درجة، وعينك عمودية على قرص البوصلة. ومن غير تيار تشير الإبرة إلى الشمال على الخط المتقطع صفر. اضغط زر «تسجيل القراءة» فيلتقط الصف قراءة الأميتر كما تُعرض وزاوية المنقلة لأقرب درجة كما تُعرض، ويحسب ظل زاويتك من زاويتك المعروضة. وبجوار الأميتر مفتاح عكس تيار حقيقي بجسر نحاسي وبوضعين معلّمين: أمامي وعكسي. المس جسره فينعكس التيار في السلك: تنحرف الإبرة إلى الجانب المقابل بالزاوية نفسها تمامًا، ويبقى الأميتر على مقدار القراءة نفسه لأن مقدار التيار لم يتغير. كل صف تسجله يُوسم بوضع المفتاح الذي أُخذ فيه، والاستخراج يشترط صفًا واحدًا على الأقل في كل وضع: فعكس التيار وقياس الانحراف على الجانبين يلغي أثر أي ميل صفري بسيط في استقامة الإبرة، كما في التجربة الحقيقية. وتنبيه: تسجيل التيار نفسه مرة أخرى في وضع المفتاح نفسه مرفوض، فاختر موضعًا آخر للممسحة أو اقلب المفتاح. القيمة المقبولة لمركبة الأرض الأفقية في جلستك مخفية حتى الاستخراج.",
        steps:[
          "لاحظ البعد المعلن بين البوصلة والسلك أعلى المنصة: r تساوي 1.2 سم، فهو البعد الذي سيدخل في حساب الاستخراج.",
          "تأكد أن مفتاح تشغيل المصدر في وضع التشغيل، ثم اسحب ممسحة الريوستات في المشهد إلى أحد مواضعها الستة، وانتظر استقرار إبرة الأميتر وإبرة البوصلة.",
          "اقرأ التيار على الأميتر بالأمبير وعينك عمودية على وجهه.",
          "اقرأ زاوية انحراف إبرة البوصلة على المنقلة بالدرجات، لأقرب درجة مفردة، من خط الصفر الشمالي نحو الغرب.",
          "اضغط زر «تسجيل القراءة»: يلتقط الصف التيار كما يعرضه الأميتر والزاوية كما تعرضها المنقلة، ويظهر بتيارك وزاويتك وظل زاويتك.",
          "كرر القياس عند المواضع الستة كلها للممسحة، موضعًا بعد موضع، حتى تكتمل ستة صفوف بستة تيارات مختلفة.",
          "المس جسر مفتاح عكس التيار في المشهد لعكس التيار في السلك: تنحرف الإبرة إلى الجانب المقابل بالزاوية نفسها ويبقى الأميتر على قراءته نفسها. سجّل صفًا واحدًا على الأقل والمفتاح في الوضع العكسي، فالاستخراج يحتاج صفًا في كل وضع، وعكس التيار يلغي أي خطأ صفري بسيط في استقامة الإبرة.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك tan θ مقابل I مع خط أفضل مطابقة بالمربعات الصغرى.",
          "اقرأ الميل: منه تستخرج المنصة مركبتك الأفقية لمجال الأرض B_h بالميكروتسلا، وقارنها بالقيمة المقبولة لجلستك ونسبة خطئك، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"A long straight wire carrying a current is surrounded by a magnetic field in the form of concentric circles around the wire, and the strength of that field at a distance r from the wire is B equals mu0 times I divided by 2 pi r, directed along the tangent to the circle through that point. A compass needle is a small magnet that turns until it settles along the total magnetic field at its position. On this bench the compass stands due north of the wire, and at that position the wire's field points due west, exactly perpendicular to the horizontal component of the Earth's field, which points north. The needle therefore settles along the resultant of two perpendicular fields: the Earth's horizontal component B_h to the north and the wire's field to the west. From the right angled triangle of the two fields, the tangent of the deflection angle is the ratio of the two fields: tan theta equals the wire's field over B_h, that is mu0 times I over 2 pi r B_h. Because r is fixed and stated, tan theta is directly proportional to the current, so a graph of tan theta against I is a straight line through the origin whose slope is mu0 over 2 pi r, divided by B_h. Measuring that slope is therefore a measurement of the horizontal component of the Earth's field itself, a value that stays hidden from you until the extraction panel.",
        moves:"You set the current by dragging the gold rheostat wiper in the scene left and right: the wiper snaps to only six fixed detents, and the true current is known only from the round analog ammeter connected in series with the wire in the same scene, whose smallest division is 0.05 A and whose needle rests at the true current at 0.02 A granularity. The supply carries a real power switch on its front panel: while it is off there is no current in the wire, the compass needle stands at north, the ammeter reads zero and nothing can be recorded. The compass stands at the stated distance r of 1.2 cm north of the wire, and its protractor is graduated in single degrees from 0 to 90 toward both the west and the east, so the needle deflects to the side set by the direction of the current. Read the needle where it crosses the protractor scale, to the nearest degree, with your eye perpendicular to the compass disc. With no current the needle points north along the dashed zero line. Press the Record reading button and the row captures the ammeter value exactly as displayed and the protractor angle to the nearest degree exactly as displayed, and computes the tangent of your angle from your displayed angle. Beside the ammeter there is a real reversing switch with a brass bridge and two labelled positions, Forward and Reverse. Tap its bridge and the current in the wire reverses: the needle deflects to the opposite side by exactly the same angle, and the ammeter keeps the same reading magnitude because the size of the current has not changed. Every row you record is tagged with the switch position it was taken at, and the extraction requires at least one row in each position: reversing the current and measuring the deflection on both sides cancels any small zero misalignment of the needle, as in the real experiment. Note: recording the same current again in the same switch position is rejected, so choose a different detent or flip the switch. The accepted value of B_h for your session is hidden until the extraction.",
        steps:[
          "Note the stated distance between the compass and the wire above the bench: r equals 1.2 cm. It is the distance that enters the extraction calculation.",
          "Make sure the supply power switch is on, then drag the rheostat wiper in the scene to one of its six detents, and wait for the ammeter needle and the compass needle to settle.",
          "Read the current on the ammeter, in amperes, with your eye perpendicular to its face.",
          "Read the deflection angle of the compass needle on the protractor, in degrees, to the nearest single degree, from the northern zero line toward the west.",
          "Press the «Record reading» button: the row captures the current exactly as the ammeter displays it and the angle exactly as the protractor displays it, and appears with your current, your angle and the tangent of your angle.",
          "Repeat the measurement at all six detents of the wiper, one position after another, until six rows with six different currents are complete.",
          "Tap the reversing switch bridge in the scene to reverse the current in the wire: the needle deflects to the opposite side by the same angle and the ammeter keeps the same reading. Record at least one row with the switch in the Reverse position, because the extraction needs a row in each position, and reversing the current cancels any small zero error in the needle's alignment.",
          "Go down to the graph and extraction section: it plots tan theta against I with a least squares best fit line.",
          "Read the slope: from it the bench extracts your horizontal component of the Earth's field, B_h, in microtesla. Compare it with the accepted value of your session and your percentage error, then press the finish button to save your result."
        ]}
    }
  }
});

/* ============================================================
   Exp 13: TANGENT DEFLECTION BENCH — FLAGSHIP REBUILD on the
   Exp 11 template. ONE dark-bench scene holds every device as
   a real instrument: the compass in its wooden box due north
   of the vertical wire (reading geometry unchanged: needle at
   the TRUE deflection angle, protractor graduated in single
   degrees on both sides of the northern datum), a DC supply
   with a working POWER rocker and pilot lamp, a rheostat whose
   gold wiper the learner DRAGS along its track (it snaps to
   the same six detents, 1.0 to 3.0 A in 0.4 A steps), a round
   analog ammeter in series whose needle rests at the set
   current at the kit granularity of 0.02 A, and the brass
   commutator bridge that swings between its Forward and
   Reverse posts on a tap. Direct manipulation only: no HTML
   slider and no typed readings anywhere; the Record button
   captures exactly what the two instruments display (the
   ammeter value at 0.02 A granularity and the protractor
   angle to the nearest degree). One source of truth: the
   effective current is the detent current while the supply is
   on and zero while it is off, and the needle, the ammeter
   and every recorded row all derive from it and from the
   session's hidden Bh, exactly as before. The wiring is one
   traceable series loop in right-angle channels around the
   devices: supply + (right edge) down the outer channel and
   along the bottom channel to the wire's left terminal, out
   of the wire's right terminal along the second bottom
   channel to the commutator, up through the central channel
   to the ammeter, out of the ammeter up the right channel to
   the rheostat, and back through the top gap channel to the
   supply − terminal; +/− marks sit beside the supply and
   ammeter terminal legs. Physics, the six detents, the
   generator (Bh drawn 24.0 to 30.0 µT), the gates (six
   distinct currents and at least one row in each switch
   position), the fit and the scoring are untouched.
   ============================================================ */
function paintTanData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#tanData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const head=`<th>${T("التيار I (أمبير)","Current I (A)")}</th><th>${T("زاوية الانحراف θ (درجة)","Deflection angle θ (degrees)")}</th><th>${T("ظل الزاوية من زاويتك tan θ","Tangent of your angle tan θ")}</th><th>${T("وضع مفتاح العكس","Reversing switch position")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.I).toFixed(2)}</td><td dir="ltr">${(+r.th).toFixed(0)}</td><td dir="ltr">${(+r.tan).toFixed(3)}</td><td>${r.pos==="R"?T("عكسي","Reverse"):T("أمامي","Forward")}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <p class="small" style="margin:4px 0 0">${T("ظل كل صف محسوب من زاوية الانحراف التي قرأتها أنت على المنقلة، وكل صف موسوم بوضع مفتاح العكس الذي أُخذ فيه.","Each row's tangent is computed from the deflection angle you read yourself on the protractor, and each row is tagged with the reversing switch position it was taken at.")}</p>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  const distinct=new Set(rows.map(r=>r.setI)).size;
  const hasF=rows.some(r=>(r.pos||"F")==="F"),hasR=rows.some(r=>r.pos==="R");
  if(distinct<6){
    html+=`<p class="small" style="margin:0">${T("سجّل صفوفًا عند "+AR(6)+" تيارات مختلفة لفتح الرسم والاستخراج: المنظم له ستة مواضع وكلها مطلوبة. عندك الآن صفوف عند "+AR(distinct)+" من "+AR(6)+" تيارات.","Record rows at 6 different currents to unlock the graph and extraction: the control has six positions and all of them are needed. You currently have rows at "+distinct+" of 6 currents.")}</p>`;
    wrap.innerHTML=html;
  }else if(!hasF||!hasR){
    /* Honest position gate (extended standard): the extraction
       requires at least one row in EACH reversing switch
       position, because measuring the deflection on both sides
       of zero cancels any small zero misalignment of the
       needle, exactly as in the real tangent experiment. The
       note states exactly which position is missing and why. */
    const miss=!hasR?T("العكسي","the Reverse position"):T("الأمامي","the Forward position");
    html+=`<p class="small" style="margin:0">${T("الرسم والاستخراج يحتاجان صفًا واحدًا على الأقل في كل وضع من وضعي مفتاح العكس: صفوفك الحالية كلها في وضع واحد، والوضع المفقود هو ","The graph and extraction need at least one row in each of the reversing switch's two positions: all your current rows are in one position, and the missing one is ")+miss+T(". المس جسر مفتاح العكس في لوحة الدائرة وسجّل صفًا واحدًا على الأقل بالوضع المفقود لفتح الاستخراج. قياس الانحراف على جانبي الصفر بالتيار المعكوس يلغي أثر أي ميل صفري بسيط في استقامة الإبرة، كما في التجربة الحقيقية.",". Tap the reversing switch bridge on the circuit panel and record at least one row in the missing position to unlock the extraction. Measuring the deflection on both sides of zero with the current reversed cancels any small zero misalignment of the needle, as in the real experiment.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const g=b8Graph(rows,"I","tan","tan",T("رسم ظل زاوية الانحراف مقابل التيار مع خط أفضل مطابقة","Scatter graph of tan theta against current with the best fit line"),T("التيار I (أمبير)","Current I (A)"),T("ظل الزاوية tan θ","Tangent tan θ"),1,2);
    if(!g||!(g.fit.slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const slope=g.fit.slope,inter=g.fit.inter;
      const BhFit=tanK()/slope,BhAcc=b.Bh;
      const pctErr=Math.abs(BhFit-BhAcc)/BhAcc*100;
      const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      const eq="tan θ = "+slope.toFixed(3)+" · I "+(inter<0?"-":"+")+" "+Math.abs(inter).toFixed(3);
      html+=`
   ${g.svg}
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة","Slope of the best fit line")}</span><b dir="ltr">${slope.toFixed(3)} /A</b></div>
     <div class="lab-xrow"><span>${T("البعد المعلن بين البوصلة والسلك","Stated distance between the compass and the wire")}</span><b dir="ltr">r = 1.2 cm</b></div>
     <div class="lab-xrow"><span>${T("ثابت السلك عند هذا البعد: μ0 ÷ (2π r)","Wire constant at this distance: μ0 / (2 pi r)")}</span><b dir="ltr">${tanK().toFixed(2)} µT/A</b></div>
     <div class="lab-xrow"><span>${T("مركبتك الأفقية لمجال الأرض من ميلك: B_h = الثابت ÷ الميل","Your horizontal component of the Earth's field from your slope: B_h = constant / slope")}</span><b dir="ltr">${BhFit.toFixed(1)} µT</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة لمركبة الأرض الأفقية في هذه الجلسة","Accepted horizontal component of the Earth's field in this session")}</span><b dir="ltr">${BhAcc.toFixed(1)} µT</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="tanFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#tanFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const explain=T(
          "قست انحراف إبرة بوصلة تقف على بعد 1.2 سم شمال سلك يمر فيه تيار، عند ستة تيارات قرأتها بنفسك على الأميتر، وقرأت زاوية الانحراف عند كل تيار على منقلة مدرجة بدرجات مفردة. ورسمت ظل الزاوية tan θ مقابل التيار I فجاء ميل خط أفضل مطابقة "+slope.toFixed(3)+" لكل أمبير. ولأن الميل يساوي ثابت السلك μ0 على 2π في r، وهو "+tanK().toFixed(2)+" ميكروتسلا لكل أمبير عند هذا البعد، مقسومًا على المركبة الأفقية لمجال الأرض، جاءت مركبتك المستخرجة "+BhFit.toFixed(1)+" ميكروتسلا مقابل المقبولة لهذه الجلسة "+BhAcc.toFixed(1)+" ميكروتسلا، بنسبة خطأ "+pctErr.toFixed(1)+"٪. ظهور الظل في القانون هو توقيع مجالين متعامدين يجمعهما مثلث قائم الزاوية، وسجّلت صفوفًا في وضعي مفتاح عكس التيار كليهما فألغى قياس الانحراف على جانبي الصفر أي خطأ صفري بسيط في استقامة الإبرة، وقراءتك الهادئة للزاوية لأقرب درجة عند التيارات الستة كلها هي ما جعل ميلك دقيقًا.",
          "You measured the deflection of a compass needle standing 1.2 cm north of a current carrying wire, at six currents you read yourself on the ammeter, reading the deflection angle at each current on a protractor graduated in single degrees. You plotted the tangent tan theta against the current I, and the slope of the best fit line came out as "+slope.toFixed(3)+" per ampere. Because the slope equals the wire constant mu0 over 2 pi r, which is "+tanK().toFixed(2)+" microtesla per ampere at this distance, divided by the horizontal component of the Earth's field, your extracted component came out as "+BhFit.toFixed(1)+" microtesla against the accepted value of this session, "+BhAcc.toFixed(1)+" microtesla, a percentage error of "+pctErr.toFixed(1)+"%. The appearance of the tangent in the law is the signature of two perpendicular fields combined in a right angled triangle, and you recorded rows in both positions of the reversing switch, so measuring the deflection on both sides of zero cancelled any small zero error in the needle's alignment, and your calm reading of the angle to the nearest degree at all six currents is what made your slope accurate.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintTanData(session);};});
}

/* ---------- Exp 14 constants ----------
   The holding force of the electromagnet follows F = c N I,
   with the session constant c hidden until the extraction.
   Series A fixes the turns at NA = 600 and varies the
   current over the five control settings listed here;
   series B fixes the current at IB = 2.0 A and varies the
   turns over the five stated counts. The true force is
   rendered on the force meter at its 0.1 N granularity.
   With the iron core slid out of the coil (the bench's
   touch), the same product model holds with the constant
   scaled by LAB_EMAG.air: an air core coil of these
   dimensions holds only a small fraction of the iron core
   force, and the drop point renders that value on the
   same force meter at the same granularity. */
const LAB_EMAG={NA:600,IB:2.0,turns:[200,300,400,500,600],currents:[0.7,1.0,1.3,1.6,1.9],air:0.12};
function emagTrueF(c,N,I){return Math.round(c*N*I*10)/10;}
function emagTrueFcore(session,N,I){const b=session.bench;return b.coreIn===false?Math.round(b.c*LAB_EMAG.air*N*I*10)/10:emagTrueF(b.c,N,I);}
function emagCurN(session){return session.bench.mode==="A"?LAB_EMAG.NA:session.bench.N;}
function emagCurI(session){return session.bench.mode==="A"?session.bench.Iset:LAB_EMAG.IB;}

Object.assign(LAB_DEFS,{
  /* Experiment 14: ELECTROMAGNET. An iron core coil whose
     turns the learner selects from stated counts carries a
     current read on the AMMETER. Its lifting strength is
     measured by hanging masses until the load drops; the
     SPRING FORCE METER renders the holding force at the drop
     point. Rows store turns N, current I and holding force F.
     Two series are collected, varying I at fixed N and
     varying N at fixed I; four rows in each unlock the two
     graphs, both linear. The extraction reports the two
     slopes, checks the consistency of the two constants they
     imply (F proportional to N times I), and compares the
     combined constant with the bench's accepted value. */
  14:{
    n:14,kind:"bench",
    formula:"F = k\\,N\\,I",
    init(session){
      /* Three electromagnet samples on the tray, each with its
         own hidden constant drawn by the standing generator
         (ri(55,70)/10000, the shipped range of the bench's k)
         and clearly spaced from the others (at least 0.0004
         apart, about 6 percent of the constant, far above this
         bench's extraction error), exactly as the Exp 11 tray
         draws its three resistors from its own generator. The
         first sample is fitted at the start and bench.c follows
         the fitted sample, so every shipped formula that reads
         bench.c keeps working unchanged. */
      const cs=[];let guard=0;
      while(cs.length<3&&guard++<600){
        const v=ri(55,70)/10000;
        if(cs.every(u=>Math.abs(u-v)>=0.0004))cs.push(v);
      }
      while(cs.length<3)cs.push(ri(55,70)/10000);
      session.bench={mode:"A",Iset:1.3,N:300,c:cs[0],samples:cs,sampleIx:0,coreIn:true,power:true,Fdisp:0,hangW:0,loadY:0,hanging:false,dropped:false,done:false,doneKey:"",hangT0:0,dropT:0};
    },
    instructions:{
      ar:{
        works:"المغناطيس الكهربائي ملف حول قلب حديدي: كل لفة تحمل التيار نفسه وتضيف مجالها إلى مجال باقي اللفات، فيقوى المجال الكلي بعدد اللفات N، ويقوى أيضًا بشدة التيار I لأن مجال كل لفة يتناسب مع التيار المار فيها. والقلب الحديدي يجمع خطوط المجال ويوجهها عبر قطبيه، فتكون قوة جذب المغناطيس لقطعة حديد معلقة فيه، أي قوة إمساكه، متناسبة مع حاصل ضرب اللفات في التيار: F تساوي k في N في I، حيث k ثابت يجمع أثر القلب والهندسة ويبقى مخفيًا عنك حتى الاستخراج. ولأن القوة تعتمد على حاصل الضرب لا على كل عامل وحده، تجمع هذه المنصة سلسلتين: الأولى تثبّت اللفات عند 600 لفة وتغيّر التيار، فتكشف التناسب مع I وحده، والثانية تثبّت التيار عند 2.0 أمبير وتغيّر اللفات، فتكشف التناسب مع N وحده. ميل كل رسم يعطيك الثابت k نفسه بطريق مستقل: ميل رسم القوة مقابل التيار مقسومًا على اللفات الثابتة، وميل رسم القوة مقابل اللفات مقسومًا على التيار الثابت، فإذا اتفقت القيمتان في حدود التسامح المعلن تأكد قانون حاصل الضرب من قياساتك أنت.",
        moves:"على طاولة المعمل الغامقة منصة واحدة مرسومة بأجهزتها الحقيقية، وكل تحكم فيها بلمس الجهاز نفسه أو سحبه، فلا منزلقات ولا خانات كتابة. أعلى يسار المشهد صينية عليها ثلاث عينات مغناطيس كهربائي مرقّمة، لكل عينة ثابتها k المخفي الخاص من نفس مدى توليد المنصة: المس عينة لتركيبها في الحامل مكان المركبة، ولكل عينة صفوفها ورسماها واستخراجها المحفوظة عند التبديل، وإكمال عينة واحدة يحقق هدف التجربة. وأسفل المشهد أجهزتها: مصدر تيار مستمر بمفتاح تشغيل رافع وبكرة تيار لها خمسة مواضع انطباق غير مرقّمة، وأميتر رقمي تعرض شاشته التيار بدقة 0.05 أمبير، ومقياس قوة رقمي تعرض شاشته القوة بالنيوتن بدقة 0.1 نيوتن؛ الحساب داخل المنصة بدقة كاملة والتقريب عند العرض على الشاشتين فقط، ولكل عداد مدى واحد مقصود لأن دقته جزء من معايرة بوابات هذه التجربة. وعلى لوحة الاختيار أسفل يمين المشهد لوحتا السلسلتين ومسامير اللفات: المس لوحة السلسلة الأولى فتثبت اللفات عند 600 لفة ويُضبط التيار ببكرة المصدر، أو المس لوحة السلسلة الثانية فيثبت التيار عند 2.0 أمبير كما تعرضه شاشة الأميتر واختر عدد اللفات بمسامير الاختيار الخمسة من 200 إلى 600، وعدد لفات الملف المرسوم يتبع اختيارك. وبكرة التيار تُضبط بلمسها (مس نصفها الأيمن لرفع موضع الانطباق ومس نصفها الأيسر لخفضه) أو بسحبها بحركة دائرية، والتيار الحقيقي لا يُعرف إلا من شاشة الأميتر. قوة الإمساك تُقاس بطريقة نقطة السقوط: اضغط زر «تعليق الحمل حتى السقوط» أو المس حوض الحمل نفسه في المشهد، فتُضاف الكتل خطوة بعد خطوة وتصعد قراءة مقياس القوة مع الوزن حتى يتجاوز الوزن قوة الإمساك فيسقط الحمل وتستقر الشاشة على قوة الإمساك نفسها. عندها اضغط «تسجيل القراءة» فيلتقط الزر التيار المعروض على شاشة الأميتر والقوة المستقرة المعروضة على شاشة مقياس القوة بعينهما ويقرنهما في صف واحد مع اللفات المعلنة. تغيير أي إعداد (العينة أو السلسلة أو اللفات أو موضع البكرة أو حالة القلب أو مفتاح التشغيل) يصفّر مقياس القوة ويستلزم تعليقًا جديدًا قبل التسجيل. والقلب الحديدي تحكم حقيقي: المس القلب أعلى الملف فينزلق خارج الملف ويبقى موضعه داخل الملف فارغًا باينًا، فتنهار قوة الإمساك إلى قيمة الملف الهوائي الضعيفة التي يعطيها النموذج نفسه (0.12 من الثابت) وتراها على مقياس القوة لحظة سقوط الحمل، والتسجيل مرفوض والقلب خارج الملف لأن قانون هذه التجربة هو قانون المغناطيس بقلبه الحديدي داخل الملف؛ والمس القلب مرة أخرى فينزلق راجعًا إلى داخل الملف وتعود قوة الإمساك الكاملة.",
        steps:[
          "اختر عينتك من الصينية أعلى يسار المشهد بلمسها إن أردت غير المركبة، ولاحظ لوحتي السلسلتين على لوحة الاختيار أسفل اليمين: ابدأ بالسلسلة الأولى، اللفات مثبتة عند 600 لفة.",
          "تأكد أن مفتاح التشغيل على واجهة المصدر يعمل، ثم اضبط بكرة التيار على أحد مواضع انطباقها الخمسة بلمسها أو سحبها دائريًا، واقرأ التيار على شاشة الأميتر الرقمي بالأمبير.",
          "اضغط زر «تعليق الحمل حتى السقوط» أو المس حوض الحمل، وراقب شاشة مقياس القوة: تصعد قراءتها مع الكتل المضافة حتى يسقط الحمل، ثم تستقر على قوة الإمساك.",
          "اضغط «تسجيل القراءة»: يلتقط الزر قراءة الأميتر المعروضة وقراءة مقياس القوة المستقرة المعروضة بعينهما في صف واحد.",
          "جرّب القلب الحديدي بنفسك: المس القلب أعلى الملف فينزلق خارج الملف، وعلّق الحمل لترى قوة الملف الهوائي الضعيفة على مقياس القوة لحظة السقوط، ثم المس القلب مرة أخرى ليرجع داخل الملف قبل تسجيل أي صف، فالتسجيل مرفوض والقلب خارج الملف.",
          "كرر القياس عند مواضع البكرة الخمسة حتى تسجل أربعة صفوف على الأقل في السلسلة الأولى.",
          "المس لوحة السلسلة الثانية على لوحة الاختيار: التيار مثبت عند 2.0 أمبير على شاشة الأميتر، واختر عدد اللفات بمسامير الاختيار المعلنة.",
          "علّق الحمل وسجل الصف بالطريقة نفسها عند أربعة أعداد لفات مختلفة على الأقل.",
          "انزل إلى قسم الرسوم والاستخراج: يرسم لك القوة مقابل التيار والقوة مقابل اللفات من صفوف عينتك المركبة، ويستخرج الثابت من كل ميل، ويفحص اتفاق القيمتين في حدود التسامح المعلن 5٪، ويقارن الثابت المدمج بالقيمة المقبولة لعينتك ونسبة خطئه، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"An electromagnet is a coil around an iron core: every turn carries the same current and adds its field to the field of the other turns, so the total field grows with the number of turns N, and it also grows with the current I, because the field of each turn is proportional to the current in it. The iron core gathers the field lines and guides them through its poles, so the force with which the magnet holds a hanging piece of iron, its holding force, is proportional to the product of the turns and the current: F equals k times N times I, where k is a constant that gathers the effect of the core and the geometry and stays hidden from you until the extraction. Because the force depends on the product and not on either factor alone, this bench collects two series: the first fixes the turns at 600 and varies the current, revealing the proportionality with I alone, and the second fixes the current at 2.0 A and varies the turns, revealing the proportionality with N alone. The slope of each graph gives the same constant k by an independent route: the slope of the force against current graph divided by the fixed turns, and the slope of the force against turns graph divided by the fixed current. If the two values agree within the stated tolerance, the product law is confirmed from your own measurements.",
        moves:"On the dark lab table stands one bench drawn as its real apparatus, and every control on it works by touching or dragging the device itself: there are no sliders and no typing boxes. At the top left of the scene a tray holds three numbered electromagnet samples, each with its own hidden constant k from the bench's own generating range: tap a sample to fit it on the stand in place of the fitted one; each sample keeps its own rows, graphs and extraction when you switch, and completing any one sample achieves the experiment's goal. Along the bottom of the scene are its devices: a DC supply with a power rocker and a current knob with five unnumbered detent positions, a digital ammeter whose display shows the current at 0.05 A resolution, and a digital force gauge whose display shows the force in newtons at 0.1 N resolution; the bench computes at full precision internally and rounds only at the two displays, and each meter has one deliberate range because its resolution is part of this experiment's audited gate calibration. On the selector panel at the bottom right of the scene are the two series plates and the turn studs: tap the first series plate and the turns fix at 600 while the current is set with the supply knob, or tap the second series plate and the current fixes at 2.0 A, as the ammeter display shows it, and choose the number of turns on the five selector studs from 200 to 600; the winding count of the drawn coil follows your choice. The current knob is set by touch (tap its right half to step the detent up, its left half to step it down) or by dragging it in a circle, and the true current is known only from the ammeter display. The holding force is measured by the drop point method: press the «Hang the load until it drops» button, or tap the load pan itself in the scene, and masses are added step by step while the force gauge reading climbs with the weight, until the weight exceeds the holding force and the load drops and the display rests at the holding force itself. Then press «Record reading» and the button captures the current shown on the ammeter display and the resting force shown on the force gauge display exactly as they are, and pairs them in one row with the stated turns. Changing any setting (the sample, the series, the turns, the knob position, the core state or the power switch) zeroes the force gauge and requires a fresh hang before recording. The iron core itself is a real control: tap the core above the coil and it slides out of the coil, leaving its place inside the coil visibly empty, and the holding force collapses to the weak air core value the same model gives (0.12 of the constant), which you see on the force gauge the moment the load drops; recording is refused while the core is out of the coil, because the law of this experiment is the law of the magnet with its iron core inside the coil; tap the core again and it slides back into the coil and the full holding force returns.",
        steps:[
          "Choose your sample from the tray at the top left of the scene by tapping it if you want a different one, and note the two series plates on the selector panel at the bottom right: start with the first series, the turns fixed at 600.",
          "Make sure the power rocker on the supply's front is on, then set the current knob to one of its five detent positions by tapping or circular dragging, and read the current on the digital ammeter display, in amperes.",
          "Press the «Hang the load until it drops» button, or tap the load pan, and watch the force gauge display: its reading climbs with the added masses until the load drops, then rests at the holding force.",
          "Press «Record reading»: the button captures the displayed ammeter reading and the displayed resting force gauge reading exactly as they are, in one row.",
          "Try the iron core yourself: tap the core above the coil and it slides out of the coil; hang the load to see the weak air core force on the force gauge at the drop, then tap the core again to slide it back into the coil before recording any row, because recording is refused while the core is out.",
          "Repeat the measurement at the five knob positions until you have recorded at least four rows in the first series.",
          "Tap the second series plate on the selector panel: the current is fixed at 2.0 A on the ammeter display, and choose the number of turns on the stated selector studs.",
          "Hang the load and record the row in the same way at at least four different turn counts.",
          "Go down to the graphs and extraction section: it plots the force against the current and the force against the turns from your fitted sample's rows, extracts the constant from each slope, checks the agreement of the two values within the stated tolerance of 5%, and compares the combined constant with the accepted value of your sample and its percentage error. Then press the finish button to save your result."
        ]}
    }
  }
});

/* ============================================================
   Exp 14: ELECTROMAGNET, REBUILT TO THE EXP 11 STANDARD (the
   ohm2 flagship pattern, applied to this bench's own
   apparatus). One SVG scene on the same dark lab table: a
   tray of THREE electromagnet samples at the top left, a
   stand carrying the coil with its sliding iron core and the
   hanging load, and along the bottom a DC supply with a power
   rocker and a five-detent current knob, a digital AMMETER
   and a digital FORCE GAUGE, and a selector panel carrying
   the two series plates and the five turn studs.
   SINGLE SOURCE OF TRUTH: emag2Calc computes the circuit
   current at full precision from the bench state; the
   ammeter display rounds it once, at the instrument's
   audited least count of 0.05 A (every generatable current,
   the five knob detents and the fixed 2.0 A of series B, is
   an exact multiple of 0.05 A, so the displayed value IS the
   true current). The holding force keeps the shipped model
   exactly: emagTrueFcore (F = k.N.I rounded once to the force
   gauge's 0.1 N granularity, 0.12 of the constant with the
   core out), and the hang animation, its 0.22 s per newton
   climb and the drop are the shipped ones. The Record button
   captures the two displayed values, so a perfect learner's
   rows are bit-identical to the shipped bench's.
   GENERATOR, GATES AND SCORING UNCHANGED: k is drawn by
   ri(55,70)/10000 (now three samples from that same range,
   spaced at least 0.0004 apart, each keeping its own rows,
   graphs and extraction, bench.c following the fitted
   sample); series A fixes 600 turns and varies the current
   over LAB_EMAG.currents, series B fixes 2.0 A and varies
   the turns over LAB_EMAG.turns; recording still requires a
   completed hang at the current setting with the core in;
   the extraction still needs four rows per series, fits
   both graphs with the shipped b8Graph, divides the slopes
   by 600 and by 2.0, checks the two constants against each
   other within the stated 5 percent and scores 100 minus
   the percentage error of the combined constant.
   METER RANGES: each meter has ONE deliberate range, because
   its resolution is part of this bench's audited gate
   calibration (the Exp 12 exception): the ammeter reads
   0 to 3 A at 0.05 A and the force gauge 0 to 10 N at
   0.1 N, and no generatable setting can exceed either
   range (largest current 2.0 A, largest force 8.4 N), so
   no overload state exists to switch away from.
   DIRECT MANIPULATION ONLY: handlers live on the persistent
   SVG root and hit-test through the letterbox-aware svgPt
   (meet scale plus centred offsets), so taps and drags land
   on the drawn elements at every workspace fit. Tap steps
   apply at pointerdown itself; drag state is cleaned on
   that pointer's pointerup and pointercancel (pointerId tracked).
   ============================================================ */
function emag2Calc(b){
  const power=b.power!==false;
  const Iraw=b.mode==="A"?b.Iset:LAB_EMAG.IB;
  const I=power?Iraw:0;
  /* the ammeter display: the true current rounded once at
     the instrument's least count of 0.05 A */
  return {power:power,I:I,dispI:Math.round(I*20)/20};
}
function emag2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#emag2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function emag2Wire(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function emag2LCD(x,y,w,val,unit,on){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="${on?"#c9dcb2":"#67735d"}"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${unit}</text>`;
}
function emag2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function emag2SceneInner(session){
  const b=session.bench;
  const c=emag2Calc(b);
  const N=emagCurN(session);
  const coreIn=b.coreIn!==false;
  const RED="#cf3a2c",BLK="#23262b";
  /* samples tray: three electromagnet units, the fitted one
     ghosted and marked, the others inviting a tap */
  let trayRows="";
  for(let s=0;s<3;s++){
    const cy=84+s*28,fitted=s===b.sampleIx;
    trayRows+=`
    <circle cx="56" cy="${cy}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
    <text x="56" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    <g opacity="${fitted?0.38:1}">
      <rect x="74" y="${cy-11}" width="5" height="22" fill="url(#emag2Former)" stroke="#14171b" stroke-width=".7"/>
      <rect x="121" y="${cy-11}" width="5" height="22" fill="url(#emag2Former)" stroke="#14171b" stroke-width=".7"/>
      <rect x="79" y="${cy-10}" width="42" height="6" rx="3" fill="url(#emag2Copper)" stroke="#5e3c14" stroke-width=".7"/>
      <rect x="79" y="${cy-3}" width="42" height="6" rx="3" fill="url(#emag2Copper)" stroke="#5e3c14" stroke-width=".7"/>
      <rect x="79" y="${cy+4}" width="42" height="6" rx="3" fill="url(#emag2Copper)" stroke="#5e3c14" stroke-width=".7"/>
      <rect x="95" y="${cy-14}" width="10" height="28" fill="url(#emag2Iron)" stroke="#14171b" stroke-width=".7"/>
    </g>
    <text x="136" y="${cy+4}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#8b96a1"}">${fitted?T("مركّبة الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT")}</text>
    ${fitted?"":`<rect x="36" y="${cy-14}" width="188" height="28" fill="#ffffff" opacity="0" style="cursor:pointer"/>`}`;
  }
  /* coil windings: horizontal copper bands on the former, the
     band count following the stated turns as shipped */
  const bands=Math.max(2,Math.round(N/100));
  let coil="";
  for(let i=0;i<bands;i++){
    const y=126+i*(88/bands);
    coil+=`<rect x="430" y="${y.toFixed(1)}" width="80" height="${(88/bands-2.5).toFixed(1)}" rx="4" fill="url(#emag2Copper)" stroke="#5e3c14" stroke-width=".9"/><line x1="437" y1="${(y+3).toFixed(1)}" x2="503" y2="${(y+3).toFixed(1)}" stroke="#ffffff" stroke-width="1.3" opacity=".28"/>`;
  }
  /* current knob: pointer at the detent of the set current */
  const detIx=Math.max(0,LAB_EMAG.currents.indexOf(b.Iset));
  const ka=(-135+67.5*detIx)*Math.PI/180;
  const kx=(72+21*Math.sin(ka)).toFixed(1),ky=(398-21*Math.cos(ka)).toFixed(1);
  let knobTicks="",grips="";
  for(let k=0;k<5;k++){
    const a=(-135+67.5*k)*Math.PI/180;
    knobTicks+=`<line x1="${(72+35*Math.sin(a)).toFixed(1)}" y1="${(398-35*Math.cos(a)).toFixed(1)}" x2="${(72+41*Math.sin(a)).toFixed(1)}" y2="${(398-41*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="2"/>`;
  }
  for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    grips+=`<line x1="${(72+24.5*Math.sin(a)).toFixed(1)}" y1="${(398-24.5*Math.cos(a)).toFixed(1)}" x2="${(72+29*Math.sin(a)).toFixed(1)}" y2="${(398-29*Math.cos(a)).toFixed(1)}" stroke="#14171b" stroke-width="2.2" opacity=".55"/>`;
  }
  /* the hanging load: keeper, cords, pan and mass blocks,
     dropped by loadY once the weight passes the force */
  const ay=coreIn?b.loadY:24;
  const blocks=Math.max(0,Math.min(5,Math.round(b.hangW/2)));
  let mass="";
  for(let i=0;i<blocks;i++)mass+=`<rect x="${(453+(i%2?5:-5))}" y="${(258+ay-i*8.5).toFixed(1)}" width="34" height="8" rx="2" fill="url(#emag2Steel)" stroke="#14171b" stroke-width=".8"/>`;
  const coreShift=coreIn?0:-92;
  const onA=b.mode==="A";
  return `
   <defs>
    <linearGradient id="emag2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="emag2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="emag2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="emag2Gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eec96a"/><stop offset=".55" stop-color="#c99b3a"/><stop offset="1" stop-color="#a1762a"/>
    </linearGradient>
    <linearGradient id="emag2Copper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d59a58"/><stop offset="1" stop-color="#96601f"/>
    </linearGradient>
    <linearGradient id="emag2Iron" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#7d8894"/><stop offset=".5" stop-color="#aeb9c2"/><stop offset="1" stop-color="#646e78"/>
    </linearGradient>
    <linearGradient id="emag2Former" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5d4a33"/><stop offset=".5" stop-color="#7d6547"/><stop offset="1" stop-color="#4c3a28"/>
    </linearGradient>
    <linearGradient id="emag2Samp1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eae4d4"/><stop offset="1" stop-color="#c6bb9f"/>
    </linearGradient>
    <linearGradient id="emag2Samp2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d9e2ea"/><stop offset="1" stop-color="#a7b6c4"/>
    </linearGradient>
    <linearGradient id="emag2Samp3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eeddc0"/><stop offset="1" stop-color="#cda87e"/>
    </linearGradient>
    <radialGradient id="emag2KnobG" cx=".38" cy=".34" r=".95">
      <stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/>
    </radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#emag2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="110" cy="474" rx="100" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="306" cy="474" rx="100" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="484" cy="474" rx="80" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="636" cy="474" rx="70" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="470" cy="290" rx="90" ry="6" fill="#000" opacity=".28"/>
   <g>
    <rect x="28" y="36" width="204" height="124" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="31" y="39" width="198" height="118" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="130" y="58" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("عينات المغناطيس الكهربائي","ELECTROMAGNET SAMPLES")}</text>
    ${trayRows}
   </g>
   <g>
    <rect x="300" y="96" width="12" height="372" fill="url(#emag2Steel)" stroke="#14171b" stroke-width="1"/>
    <rect x="300" y="84" width="260" height="12" rx="4" fill="url(#emag2Steel)" stroke="#14171b" stroke-width="1"/>
    <rect x="429.5" y="96" width="5" height="22" fill="#3a4046" stroke="#14171b" stroke-width=".8"/>
    <rect x="505.5" y="96" width="5" height="22" fill="#3a4046" stroke="#14171b" stroke-width=".8"/>
   </g>
   ${emag2Wire("M 172 284 L 172 246 L 252 246 L 252 284",RED)}
   ${emag2Wire("M 360 284 L 360 262 L 404 262 L 404 114 L 462 114",RED)}
   ${emag2Wire("M 508 114 L 586 114 L 586 16 L 16 16 L 16 284 L 44 284",BLK)}
   <path d="M 556 380 L 564 380 L 564 150 L 522 150" fill="none" stroke="#23262b" stroke-width="3.5" stroke-linecap="round"/>
   <g transform="translate(0 ${coreShift})">
    <circle cx="470" cy="100" r="10" fill="url(#emag2Gold)" stroke="#6e4d12" stroke-width="1.2"/>
    <rect x="464" y="108" width="12" height="12" fill="url(#emag2Iron)" stroke="#14171b" stroke-width=".9"/>
    <rect x="454" y="118" width="32" height="100" fill="url(#emag2Iron)" stroke="#14171b" stroke-width="1.1"/>
    <rect x="458" y="122" width="5" height="92" fill="#ffffff" opacity=".20"/>
   </g>
   ${coreIn?"":`<rect x="452" y="136" width="36" height="76" fill="#241a12"/><rect x="452" y="136" width="3" height="76" fill="#000000" opacity=".4"/><rect x="485" y="136" width="3" height="76" fill="#000000" opacity=".4"/>`}
   <rect x="418" y="118" width="104" height="9" rx="3" fill="url(#emag2Former)" stroke="#14171b" stroke-width=".9"/>
   <rect x="418" y="213" width="104" height="9" rx="3" fill="url(#emag2Former)" stroke="#14171b" stroke-width=".9"/>
   <rect x="418" y="118" width="8" height="104" fill="url(#emag2Former)" stroke="#14171b" stroke-width=".8"/>
   <rect x="514" y="118" width="8" height="104" fill="url(#emag2Former)" stroke="#14171b" stroke-width=".8"/>
   ${coil}
   <circle cx="462" cy="114" r="7" fill="url(#emag2Gold)" stroke="#101216" stroke-width="1.2"/>
   <circle cx="508" cy="114" r="7" fill="url(#emag2Gold)" stroke="#101216" stroke-width="1.2"/>
   <g transform="translate(0 ${coreShift})">
    <rect x="454" y="218" width="32" height="7" fill="#59616a" stroke="#14171b" stroke-width="1"/>
   </g>
   <text x="470" y="240" text-anchor="middle" font-size="12" font-weight="700" fill="#e8eef4">N = ${N}</text>
   <text x="330" y="130" font-size="11" font-weight="700" fill="${coreIn?"#7ee2a0":"#ff8a7a"}">${coreIn?T("القلب داخل الملف","Core in the coil"):T("القلب خارج الملف","Core out of the coil")}</text>
   <text x="330" y="148" font-size="9.5" fill="#8b96a1">${T("المس القلب لزلقه","Tap the core to slide it")}</text>
   <g>
    <rect x="426" y="${224+ay}" width="88" height="10" rx="2" fill="url(#emag2Steel)" stroke="#14171b" stroke-width="1"/>
    <line x1="436" y1="${234+ay}" x2="450" y2="${266+ay}" stroke="#cfd4da" stroke-width="2"/>
    <line x1="504" y1="${234+ay}" x2="490" y2="${266+ay}" stroke="#cfd4da" stroke-width="2"/>
    ${mass}
    <path d="M450 ${266+ay} H490 L482 ${280+ay} H458 Z" fill="url(#emag2Body)" stroke="#14171b" stroke-width="1"/>
    <text x="416" y="${272+ay}" text-anchor="end" font-size="10" fill="#8b96a1">${T("الحمل","Load")}</text>
   </g>
   <g>
    <rect x="20" y="308" width="180" height="160" rx="14" fill="url(#emag2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="20" y="308" width="180" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${emag2Post(44,308,"#26292e")}
    ${emag2Post(172,308,"#c23a2e")}
    <text x="44" y="272" text-anchor="middle" font-size="16" font-weight="700" fill="#d5dbe1">−</text>
    <text x="172" y="272" text-anchor="middle" font-size="16" font-weight="700" fill="#ff8a7a">+</text>
    <text x="110" y="340" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="1.6" fill="#b6c1ca">DC POWER SUPPLY</text>
    ${knobTicks}
    <circle cx="72" cy="398" r="30" fill="url(#emag2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="72" y1="398" x2="${kx}" y2="${ky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="72" cy="398" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="72" cy="398" r="47" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="72" y="448" text-anchor="middle" font-size="8.5" letter-spacing="1.5" fill="#7d8791">CURRENT</text>
    ${c.power?'<circle cx="167" cy="342" r="9" fill="#3ddc74" opacity=".30"/>':""}
    <circle cx="167" cy="342" r="5" fill="${c.power?"#3ddc74":"#3a4046"}" stroke="#101216" stroke-width="1"/>
    <rect x="146" y="356" width="42" height="58" rx="9" fill="#1b1f24" stroke="#101216" stroke-width="1.4"/>
    <rect x="150" y="360" width="34" height="25" rx="6" fill="${c.power?"#39414a":"#59626c"}"/>
    <rect x="150" y="387" width="34" height="24" rx="6" fill="${c.power?"#59626c":"#39414a"}"/>
    <text x="167" y="378" text-anchor="middle" font-size="11" font-weight="700" fill="#cfd6dd">I</text>
    <text x="167" y="405" text-anchor="middle" font-size="11" font-weight="700" fill="#cfd6dd">O</text>
    <text x="167" y="430" text-anchor="middle" font-size="8.5" letter-spacing="1.5" fill="#7d8791">POWER</text>
    <rect x="140" y="348" width="54" height="74" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="216" y="308" width="180" height="160" rx="14" fill="url(#emag2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="216" y="308" width="180" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${emag2Post(252,308,"#c23a2e")}
    ${emag2Post(360,308,"#26292e")}
    <text x="239" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="373" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="306" y="340" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">AMMETER</text>
    ${emag2LCD(236,352,140,c.dispI.toFixed(2),"A",c.power)}
    <text x="306" y="412" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">CURRENT</text>
    <text x="306" y="436" text-anchor="middle" font-size="9.5" fill="#79838e">LC 0.05 A · 0–3 A</text>
    ${emag2Screw(228,456)}${emag2Screw(384,456)}
   </g>
   <g>
    <rect x="412" y="308" width="144" height="160" rx="14" fill="url(#emag2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="412" y="308" width="144" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${emag2Post(452,308,"#c23a2e")}
    ${emag2Post(516,308,"#26292e")}
    <text x="439" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="529" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="484" y="340" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="1.4" fill="#b6c1ca">FORCE GAUGE</text>
    ${emag2LCD(428,352,112,b.Fdisp.toFixed(1),"N",true)}
    <text x="484" y="412" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">HOLDING FORCE</text>
    <text x="484" y="436" text-anchor="middle" font-size="9.5" fill="#79838e">LC 0.1 N · 0–10 N</text>
    ${emag2Screw(424,456)}${emag2Screw(544,456)}
   </g>
   <g>
    <rect x="572" y="308" width="128" height="160" rx="14" fill="url(#emag2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="572" y="308" width="128" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    <text x="636" y="334" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="#b6c1ca">${T("اختيار السلسلة","SERIES SELECT")}</text>
    <rect x="582" y="346" width="52" height="38" rx="8" fill="${onA?"#39414a":"#242a31"}" stroke="${onA?"#3ddc74":"#101216"}" stroke-width="${onA?2:1.3}"/>
    <rect x="638" y="346" width="52" height="38" rx="8" fill="${!onA?"#39414a":"#242a31"}" stroke="${!onA?"#3ddc74":"#101216"}" stroke-width="${!onA?2:1.3}"/>
    <text x="608" y="366" text-anchor="middle" font-size="15" font-weight="800" fill="${onA?"#e8eef4":"#79838e"}">A</text>
    <text x="608" y="379" text-anchor="middle" font-size="7.5" fill="${onA?"#b6c1ca":"#5d666f"}">${T("غيّر I","VARY I")}</text>
    <text x="664" y="366" text-anchor="middle" font-size="15" font-weight="800" fill="${!onA?"#e8eef4":"#79838e"}">B</text>
    <text x="664" y="379" text-anchor="middle" font-size="7.5" fill="${!onA?"#b6c1ca":"#5d666f"}">${T("غيّر N","VARY N")}</text>
    <text x="636" y="406" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">TURNS</text>
    ${LAB_EMAG.turns.map((n,i)=>{
      const cx=588+i*24,sel=(onA?n===600:b.N===n),dim=!onA?false:(n!==600);
      return `<circle cx="${cx}" cy="430" r="11" fill="${sel?"url(#emag2Gold)":"#2c3138"}" stroke="${sel?"#6e4d12":"#101216"}" stroke-width="1.3" opacity="${dim?0.45:1}"/>
    <text x="${cx}" y="458" text-anchor="middle" font-size="8.5" font-weight="${sel?800:400}" fill="${sel?"#e8eef4":"#79838e"}" opacity="${dim?0.45:1}">${n}</text>`;
    }).join("")}
    ${emag2Screw(584,320)}${emag2Screw(688,320)}
   </g>
   <g fill="#ffffff" opacity="0.01">
    <rect x="36" y="70" width="188" height="28" role="button" aria-label="${T("عينة المغناطيس الكهربائي ١: المسها لتركيبها","Electromagnet sample 1: tap to fit it")}" style="cursor:pointer"/>
    <rect x="36" y="98" width="188" height="28" role="button" aria-label="${T("عينة المغناطيس الكهربائي ٢: المسها لتركيبها","Electromagnet sample 2: tap to fit it")}" style="cursor:pointer"/>
    <rect x="36" y="126" width="188" height="28" role="button" aria-label="${T("عينة المغناطيس الكهربائي ٣: المسها لتركيبها","Electromagnet sample 3: tap to fit it")}" style="cursor:pointer"/>
    <rect x="410" y="0" width="120" height="216" role="button" aria-label="${T("القلب الحديدي: المسه لزلقه خارج الملف أو إعادته داخله","Iron core: tap it to slide it out of the coil or back in")}" style="cursor:pointer"/>
    <rect x="140" y="348" width="54" height="74" role="button" aria-label="${T("مفتاح تشغيل المصدر: المسه للتشغيل أو الإطفاء","Supply power switch: tap to switch on or off")}" style="cursor:pointer"/>
    <circle cx="72" cy="398" r="47" role="button" aria-label="${T("بكرة تيار المصدر: المسها لخطوة انطباق أو اسحبها بحركة دائرية","Supply current knob: tap for one detent step or drag in a circle")}" style="cursor:pointer"/>
    <rect x="582" y="346" width="52" height="38" role="button" aria-label="${T("السلسلة الأولى: لفات ثابتة 600 وتيار متغير","Series A: turns fixed at 600, varying current")}" style="cursor:pointer"/>
    <rect x="638" y="346" width="52" height="38" role="button" aria-label="${T("السلسلة الثانية: تيار ثابت 2.0 أمبير ولفات متغيرة","Series B: current fixed at 2.0 A, varying turns")}" style="cursor:pointer"/>
    ${LAB_EMAG.turns.map((n,i)=>`<rect x="${588+i*24-12}" y="404" width="24" height="48" role="button" aria-label="${T("مسمار اختيار اللفات ","Turn selector stud ")}${n}" style="cursor:pointer"/>`).join("")}
    <rect x="418" y="218" width="104" height="94" role="button" aria-label="${T("حوض الحمل: المسه لتعليق الحمل حتى السقوط","Load pan: tap to hang the load until it drops")}" style="cursor:pointer"/>
   </g>`;
}
function buildEmagBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.coreIn===undefined)b.coreIn=true;
  if(b.power===undefined)b.power=true;
  if(!b.samples||b.samples.length!==3){
    const cs=[];let guard=0;
    while(cs.length<3&&guard++<600){
      const v=ri(55,70)/10000;
      if(cs.every(u=>Math.abs(u-v)>=0.0004))cs.push(v);
    }
    while(cs.length<3)cs.push(ri(55,70)/10000);
    b.samples=cs;
  }
  if(b.sampleIx===undefined)b.sampleIx=0;
  if(!b.rowsSet)b.rowsSet=[session.rows||[],[],[]];
  session.rows=b.rowsSet[b.sampleIx];
  b.c=b.samples[b.sampleIx];
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="emag2State" style="margin:0 0 10px"></p>
   <div class="lab-scene" id="emagScene" dir="ltr"><svg id="emag2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة المغناطيس الكهربائي: صينية عليها ثلاث عينات مغناطيس كهربائي، وملف على حامل بقلب حديدي منزلق وحمل معلّق، ومصدر تيار مستمر بمفتاح تشغيل وبكرة تيار، وأميتر رقمي، ومقياس قوة رقمي، ولوحة اختيار للسلسلة واللفات","Electromagnet bench: a tray of three electromagnet samples, a coil on a stand with a sliding iron core and a hanging load, a DC supply with a power rocker and a current knob, a digital ammeter, a digital force gauge, and a selector panel for the series and the turns")}"></svg></div>
   <button class="btn primary block" id="emagHang" style="margin-top:12px;min-height:52px">${T("تعليق الحمل حتى السقوط","Hang the load until it drops")}</button>
   <button class="btn amber block" id="emagRecord" style="margin-top:10px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="emagHint"></p>
   <div id="emagData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#emagHint");
  const svg=q("#emag2Svg");
  const testKey=()=>b.mode+"|"+emagCurN(session)+"|"+emagCurI(session)+"|"+(b.coreIn?"in":"out");
  const resetTest=()=>{b.Fdisp=0;b.hangW=0;b.loadY=0;b.dropped=false;b.done=false;b.doneKey="";};
  const paintScene=()=>{
    if(!svg)return;
    svg.innerHTML=emag2SceneInner(session);
    const st=q("#emag2State");
    if(st)st.innerHTML=(b.power
      ?T("مفتاح التشغيل: ","Power switch: ")+"<b>"+T("يعمل","On")+"</b>"
      :T("مفتاح التشغيل: ","Power switch: ")+"<b>"+T("مطفأ، وشاشة الأميتر عند الصفر والتسجيل متوقف","Off, the ammeter display reads zero and recording is paused")+"</b>")
      +T(" · السلسلة الحالية: "," · Current series: ")+"<b>"+(b.mode==="A"?T("الأولى (لفات 600، تيار متغير)","A (600 turns, varying current)"):T("الثانية (تيار 2.0 A، لفات متغيرة)","B (2.0 A, varying turns)"))+"</b>"
      +T(" · العينة المركبة الآن: "," · Sample now fitted: ")+"<b>"+(b.sampleIx+1)+"</b>"+T(" من ٣ على الصينية."," of 3 on the tray.")
      +T(" · القلب الحديدي: "," · Iron core: ")+"<b>"+(b.coreIn?T("داخل الملف","Inside the coil"):T("خارج الملف","Out of the coil"))+"</b>";
    const hb=q("#emagHang");
    if(hb)hb.disabled=!!b.hanging;
  };
  const paintAll=()=>{paintScene();paintEmagData(session);};
  const mountSample=ix=>{
    if(ix===b.sampleIx)return;
    if(b.hanging)return;
    b.sampleIx=ix;b.c=b.samples[ix];session.rows=b.rowsSet[ix];
    resetTest();
    paintAll();
    hint.textContent=T("رُكّبت عينة المغناطيس الكهربائي "+AR(ix+1)+" على الحامل مكان المركبة: الأجهزة تقيسها هي الآن، والجدول والرسمان المعروضان هما بياناتها هي ("+AR(session.rows.length)+" صفوف محفوظة لها). صفوف العينات الأخرى محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Electromagnet sample "+(ix+1)+" is now fitted on the stand in place of the previous sample: the devices measure it now, and the table and graphs shown are its own ("+session.rows.length+" rows saved for it). The other samples' rows are kept exactly as they are, and you can return to them by fitting them again from the tray.");
  };
  const setMode=k=>{
    if(k===b.mode||b.hanging)return;
    b.mode=k;resetTest();paintScene();
    hint.textContent=k==="A"
      ?T("السلسلة الأولى: اللفات مثبتة عند 600 لفة، والتيار يُضبط ببكرة المصدر ويُقرأ على شاشة الأميتر. علّق الحمل وسجل صفوفك.","Series A: the turns are fixed at 600 and the current is set with the supply knob and read on the ammeter display. Hang the load and record your rows.")
      :T("السلسلة الثانية: التيار مثبت عند 2.0 أمبير كما تعرضه شاشة الأميتر، واللفات تُختار بمسامير الاختيار على لوحة الاختيار. علّق الحمل وسجل صفوفك.","Series B: the current is fixed at 2.0 A, as the ammeter display shows it, and the turns are chosen on the selector studs of the selector panel. Hang the load and record your rows.");
  };
  const setTurns=n=>{
    if(b.hanging)return;
    if(b.mode==="A"){
      hint.textContent=T("في السلسلة الأولى اللفات مثبتة عند 600 لفة فمسامير اللفات مقفلة عليها: المس لوحة السلسلة الثانية على لوحة الاختيار إن أردت تغيير عدد اللفات.","In series A the turns are fixed at 600, so the turn studs are locked on it: tap the series B plate on the selector panel if you want to change the number of turns.");
      return;
    }
    if(n===b.N)return;
    b.N=n;resetTest();paintScene();
    hint.textContent=T("عدد اللفات الآن "+AR(n)+" لفة كما يرسمه الملف: علّق الحمل وسجل الصف عند هذا العدد.","The number of turns is now "+n+", as the drawn coil shows: hang the load and record the row at this count.");
  };
  const toggleCore=()=>{
    if(b.hanging)return;
    b.coreIn=!b.coreIn;resetTest();paintScene();
    hint.textContent=b.coreIn
      ?T("القلب الحديدي داخل الملف الآن: عادت قوة الإمساك الكاملة. علّق الحمل وسجل صفوفك، وستُوسم القلب داخل.","The iron core is inside the coil now: the full holding force is back. Hang the load and record your rows, and they will be tagged Core in.")
      :T("القلب الحديدي خارج الملف الآن: الملف هوائي وقوة إمساكه ضعيفة، والحمل مستقر على المنصة. علّق الحمل لترى القوة الضعيفة على مقياس القوة، لكن التسجيل مرفوض في هذه الحالة: المس القلب مرة أخرى لإعادته داخل الملف قبل التسجيل.","The iron core is out of the coil now: the coil is an air core coil and its holding force is weak, and the load rests on the bench. Hang the load to see the weak force on the gauge, but recording is refused in this state: tap the core again to slide it back into the coil before recording.");
  };
  const togglePower=()=>{
    if(b.hanging)return;
    b.power=!b.power;resetTest();paintScene();
    hint.textContent=b.power
      ?T("شُغّل المصدر: اكتملت الدائرة وشاشة الأميتر تعرض التيار المضبوط الآن، ويمكنك التعليق والتسجيل كالمعتاد.","The supply is on: the circuit is complete, the ammeter display shows the set current now, and you can hang and record as usual.")
      :T("أُطفئ المصدر: انقطعت الدائرة وعادت شاشة الأميتر إلى الصفر، والتعليق والتسجيل متوقفان حتى تشغّله. صفوفك المسجلة محفوظة كما هي.","The supply is off: the circuit is broken, the ammeter display has returned to zero, and hanging and recording are paused until you switch it on. Your recorded rows are kept as they are.");
  };
  const startHang=()=>{
    if(b.hanging)return;
    if(!b.power){hint.textContent=T("المصدر مطفأ: شغّل مفتاح التشغيل على واجهة المصدر أولًا، فلا تيار في الملف الآن ولا قوة إمساك تُقاس.","The supply is off: switch the power rocker on the supply's front on first, because there is no current in the coil now and no holding force to measure.");return;}
    resetTest();
    b.hanging=true;b.hangT0=performance.now();
    paintScene();
    hint.textContent=T("بدأ التعليق: عينك على شاشة مقياس القوة حتى يسقط الحمل وتستقر القراءة.","The hang has started: keep your eye on the force gauge display until the load drops and the reading rests.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#emagHang").onclick=startHang;
  /* Direct manipulation only: handlers live on the persistent
     SVG root and hit-test by coordinates converted through the
     letterbox-aware svgPt (meet scale plus centred offsets),
     so the mapping matches the drawn scene at every workspace
     fit, hug, upscale and zoom state. Tap steps apply at
     pointerdown itself, so no repaint can swallow them. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{const r=svg.getBoundingClientRect();const s=Math.min(r.width/720,r.height/540),ox=(r.width-720*s)/2,oy=(r.height-540*s)/2;return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};};
  const knobAng=p=>Math.atan2(p.y-398,p.x-72)*180/Math.PI;
  const setDetent=ix=>{
    ix=Math.max(0,Math.min(4,ix));
    const v=LAB_EMAG.currents[ix];
    if(v===b.Iset)return;
    b.Iset=v;resetTest();paintSoon();
  };
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    /* samples tray */
    if(p.x>=36&&p.x<=224&&p.y>=70&&p.y<=154){
      const ix=Math.floor((p.y-70)/28);
      if(ix>=0&&ix<3&&ix!==b.sampleIx){mountSample(ix);return;}
      return;
    }
    /* selector plates */
    if(p.y>=346&&p.y<=384){
      if(p.x>=582&&p.x<=634){setMode("A");return;}
      if(p.x>=638&&p.x<=690){setMode("B");return;}
    }
    /* turn studs */
    if(p.y>=404&&p.y<=452){
      for(let i=0;i<5;i++){
        if(Math.abs(p.x-(588+i*24))<=13){setTurns(LAB_EMAG.turns[i]);return;}
      }
    }
    /* power rocker */
    if(p.x>=140&&p.x<=194&&p.y>=348&&p.y<=422){togglePower();return;}
    /* current knob: a tap on either half steps one detent at
       the press itself; a circular drag then adds its own
       detents from the accumulated rotation */
    if(Math.hypot(p.x-72,p.y-398)<=47){
      if(b.mode==="B"){
        hint.textContent=T("في السلسلة الثانية التيار مثبت عند 2.0 أمبير فبكرة التيار مقفلة: المس لوحة السلسلة الأولى على لوحة الاختيار إن أردت ضبط التيار بنفسك.","In series B the current is fixed at 2.0 A, so the current knob is locked: tap the series A plate on the selector panel if you want to set the current yourself.");
        return;
      }
      if(b.hanging)return;
      setDetent(Math.max(0,LAB_EMAG.currents.indexOf(b.Iset))+(p.x<72?-1:1));
      drag={m:"k",pid:e.pointerId,last:Math.hypot(p.x-72,p.y-398)>=14?knobAng(p):null,acc:0};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      return;
    }
    /* iron core */
    if(p.x>=410&&p.x<=530&&p.y>=0&&p.y<=216){toggleCore();return;}
    /* load pan: a tap hangs the load */
    if(p.x>=418&&p.x<=522&&p.y>=218&&p.y<=312){startHang();return;}
  });
  /* The knob math, factored out so the
     release point can be run through it at pointerup (Round 5 drag
     audit): a rotation whose travel arrives with the pointerup
     itself still earns its detents. */
  const applyK=p=>{
    if(drag.m==="k"){
      const r=Math.hypot(p.x-72,p.y-398);
      if(r<14)return;
      const a=knobAng(p);
      if(drag.last===null){drag.last=a;return;}
      let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      while(drag.acc>=67.5){drag.acc-=67.5;setDetent(Math.max(0,LAB_EMAG.currents.indexOf(b.Iset))+1);}
      while(drag.acc<=-67.5){drag.acc+=67.5;setDetent(Math.max(0,LAB_EMAG.currents.indexOf(b.Iset))-1);}
    }
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyK(svgPt(e));
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyK(svgPt(e));
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  q("#emagRecord").onclick=()=>{
    if(b.hanging){hint.textContent=T("انتظر حتى يسقط الحمل وتستقر قراءة مقياس القوة.","Wait until the load drops and the force gauge reading rests.");return;}
    if(!b.power){hint.textContent=T("المصدر مطفأ: شغّل مفتاح التشغيل على واجهة المصدر أولًا لإكمال الدائرة، فشاشة الأميتر عند الصفر الآن ولا يمكن تسجيل أي قراءة.","The supply is off: switch the power rocker on the supply's front on first to complete the circuit, because the ammeter display reads zero now and no reading can be recorded.");return;}
    if(!b.coreIn){hint.textContent=T("التسجيل مرفوض والقلب الحديدي خارج الملف: ما قسته الآن هو قوة الملف الهوائي الضعيفة، وقانون هذه التجربة واستخراجها للمغناطيس بقلبه الحديدي داخل الملف. المس القلب في المشهد لزلقه راجعًا إلى داخل الملف، ثم علّق الحمل وسجل الصف.","Recording is refused while the iron core is out of the coil: what you have just measured is the weak air core force, and the law of this experiment and its extraction belong to the magnet with its iron core inside the coil. Tap the core in the scene to slide it back into the coil, then hang the load and record the row.");return;}
    if(!b.done||b.doneKey!==testKey()){hint.textContent=T("علّق الحمل أولًا عند هذا الإعداد حتى يسقط، ثم سجل الصف من القراءتين المعروضتين بعد السقوط.","Hang the load at this setting first until it drops, then record the row from the two displayed readings after the drop.");return;}
    const c=emag2Calc(b);
    const row={series:b.mode,N:emagCurN(session),I:c.dispI,F:b.Fdisp,setI:b.Iset,setN:b.N,core:"in"};
    const ix=session.rows.findIndex(rw=>rw.series===row.series&&(row.series==="A"?rw.setI===row.setI:rw.setN===row.setN));
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    resetTest();
    paintAll();
    hint.textContent=T("سُجل الصف في جدول سلسلته من القراءتين المعروضتين بعينهما. غيّر الإعداد وعلّق من جديد لقياس آخر.","Row recorded in its series table from the two displayed readings exactly as shown. Change the setting and hang again for another measurement.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: while
     a hang runs it adds the hanging weight in 1 N steps, drops
     the load the instant the weight passes the true holding
     force, lets the pan fall to the bench, and leaves the
     force gauge resting at the holding force (shipped model). */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){session._emLoop=false;return;}
    if(b.hanging){
      const F=emagTrueFcore(session,emagCurN(session),emagCurI(session));
      const t=(performance.now()-b.hangT0)/1000;
      if(!b.dropped){
        const w=Math.floor(t/0.22);
        if(w<=F){b.hangW=w;b.Fdisp=w;b.loadY=0;}
        else{b.dropped=true;b.dropT=performance.now();b.Fdisp=F;b.hangW=F;}
      }else{
        const dt2=(performance.now()-b.dropT)/1000;
        b.loadY=Math.min(24,dt2*170);
        if(dt2>0.5){b.hanging=false;b.done=true;b.doneKey=testKey();paintScene();hint.textContent=b.coreIn?T("سقط الحمل: اضغط «تسجيل القراءة» فيلتقط التيار المعروض وقوة الإمساك المستقرة المعروضة بعينهما.","The load has dropped: press «Record reading» and it captures the displayed current and the displayed resting holding force exactly as shown."):T("سقط الحمل عند قوة الملف الهوائي الضعيفة لأن القلب خارج الملف: لاحظ الفرق، ثم أعد القلب داخل الملف وعلّق من جديد للتسجيل.","The load dropped at the weak air core force because the core is out of the coil: note the difference, then slide the core back into the coil and hang again to record.");}
      }
      paintScene();
    }
    window.__raf=requestAnimationFrame(loop);
  };
  if(!session._emLoop){session._emLoop=true;window.__raf=requestAnimationFrame(loop);}
}
function paintEmagData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#emagData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const rowsA=rows.filter(r=>r.series==="A").sort((x,y)=>x.I-y.I);
  const rowsB=rows.filter(r=>r.series==="B").sort((x,y)=>x.N-y.N);
  let html="";
  if(rowsA.length){
    html+=`<h3 style="margin-top:14px">${T("السلسلة الأولى: القوة مقابل التيار (اللفات 600)","Series A: force against current (turns 600)")}</h3>
   <table class="tt"><thead><tr><th>${T("اللفات N","Turns N")}</th><th>${T("التيار I (أمبير)","Current I (A)")}</th><th>${T("قوة الإمساك F (نيوتن)","Holding force F (N)")}</th><th>${T("القلب","Core")}</th><th></th></tr></thead><tbody>
   ${rowsA.map(r=>{const gi=rows.indexOf(r);return `<tr><td dir="ltr">${r.N}</td><td dir="ltr">${(+r.I).toFixed(2)}</td><td dir="ltr">${(+r.F).toFixed(1)}</td><td>${r.core==="out"?T("خارج","Out"):T("داخل","In")}</td><td><button class="btn ghost sm" data-i="${gi}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`;}).join("")}
   </tbody></table>`;
  }
  if(rowsB.length){
    html+=`<h3 style="margin-top:14px">${T("السلسلة الثانية: القوة مقابل اللفات (التيار 2.0 A)","Series B: force against turns (current 2.0 A)")}</h3>
   <table class="tt"><thead><tr><th>${T("اللفات N","Turns N")}</th><th>${T("التيار I (أمبير)","Current I (A)")}</th><th>${T("قوة الإمساك F (نيوتن)","Holding force F (N)")}</th><th>${T("القلب","Core")}</th><th></th></tr></thead><tbody>
   ${rowsB.map(r=>{const gi=rows.indexOf(r);return `<tr><td dir="ltr">${r.N}</td><td dir="ltr">${(+r.I).toFixed(2)}</td><td dir="ltr">${(+r.F).toFixed(1)}</td><td>${r.core==="out"?T("خارج","Out"):T("داخل","In")}</td><td><button class="btn ghost sm" data-i="${gi}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`;}).join("")}
   </tbody></table>`;
  }
  html+=`<h3 style="margin-top:14px">${T("الرسوم والاستخراج","Graphs and extraction")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>`;
  if(rowsA.length<4||rowsB.length<4){
    const miss=[];
    if(rowsA.length<4)miss.push(T("السلسلة الأولى: عندك "+AR(rowsA.length)+" من "+AR(4)+" صفوف","Series A: you have "+rowsA.length+" of 4 rows"));
    if(rowsB.length<4)miss.push(T("السلسلة الثانية: عندك "+AR(rowsB.length)+" من "+AR(4)+" صفوف","Series B: you have "+rowsB.length+" of 4 rows"));
    html+=`<p class="small" style="margin:0">${T("يفتح الاستخراج بعد أربعة صفوف في كل سلسلة. ","The extraction unlocks after four rows in each series. ")+miss.join(T(" · "," · "))}.</p>`;
    wrap.innerHTML=html;
  }else{
    const gA=b8Graph(rowsA,"I","F","emagA",T("رسم قوة الإمساك مقابل التيار مع خط أفضل مطابقة","Scatter graph of holding force against current with the best fit line"),T("التيار I (أمبير)","Current I (A)"),T("قوة الإمساك F (نيوتن)","Holding force F (N)"),1,1);
    const gB=b8Graph(rowsB,"N","F","emagB",T("رسم قوة الإمساك مقابل عدد اللفات مع خط أفضل مطابقة","Scatter graph of holding force against number of turns with the best fit line"),T("عدد اللفات N","Number of turns N"),T("قوة الإمساك F (نيوتن)","Holding force F (N)"),0,1);
    if(!gA||!gB||!(gA.fit.slope>0)||!(gB.fit.slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطين صالحين للاستخراج. راجع الجداول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give usable fit lines. Review the tables, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const slopeA=gA.fit.slope,slopeB=gB.fit.slope;
      const cA=slopeA/LAB_EMAG.NA,cB=slopeB/LAB_EMAG.IB;
      const cons=Math.abs(cA-cB)/((cA+cB)/2)*100;
      const cComb=(cA+cB)/2,cAcc=b.c;
      const pctErr=Math.abs(cComb-cAcc)/cAcc*100;
      const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      const within=cons<=5;
      html+=`
   ${gA.svg}
   <p class="lab-eq" dir="ltr">F = ${slopeA.toFixed(3)} · I ${(gA.fit.inter<0?"-":"+")+" "+Math.abs(gA.fit.inter).toFixed(2)}</p>
   ${gB.svg}
   <p class="lab-eq" dir="ltr">F = ${slopeB.toFixed(4)} · N ${(gB.fit.inter<0?"-":"+")+" "+Math.abs(gB.fit.inter).toFixed(2)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل رسم القوة مقابل التيار (لفات 600)","Slope of the force against current graph (600 turns)")}</span><b dir="ltr">${slopeA.toFixed(3)} N/A</b></div>
     <div class="lab-xrow"><span>${T("الثابت من السلسلة الأولى: الميل ÷ 600","Constant from series A: slope / 600")}</span><b dir="ltr">${cA.toFixed(4)} N/(turn·A)</b></div>
     <div class="lab-xrow"><span>${T("ميل رسم القوة مقابل اللفات (تيار 2.0 A)","Slope of the force against turns graph (2.0 A)")}</span><b dir="ltr">${slopeB.toFixed(4)} N/turn</b></div>
     <div class="lab-xrow"><span>${T("الثابت من السلسلة الثانية: الميل ÷ 2.0","Constant from series B: slope / 2.0")}</span><b dir="ltr">${cB.toFixed(4)} N/(turn·A)</b></div>
     <div class="lab-xrow"><span>${T("فرق الاتفاق بين الثابتين","Consistency difference between the two constants")}</span><b dir="ltr">${cons.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("فحص الاتفاق في حدود التسامح المعلن 5%","Consistency check within the stated tolerance of 5%")}</span><b dir="ltr">${within?T("متفقان: F تتناسب مع N × I","In agreement: F is proportional to N x I"):T("خارج التسامح: أعد قياس السلسلة الأضعف","Outside tolerance: remeasure the weaker series")}</b></div>
     <div class="lab-xrow"><span>${T("الثابت المدمج (متوسط القيمتين)","Combined constant (mean of the two values)")}</span><b dir="ltr">${cComb.toFixed(4)} N/(turn·A)</b></div>
     <div class="lab-xrow"><span>${T("الثابت المقبول لهذه الجلسة","Accepted constant of this session")}</span><b dir="ltr">${cAcc.toFixed(4)} N/(turn·A)</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ الثابت المدمج","Percentage error of the combined constant")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="emagFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#emagFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const explain=T(
          "قست قوة إمساك مغناطيس كهربائي بطريقة نقطة السقوط في سلسلتين من قياساتك أنت: في الأولى ثبّتّ اللفات عند 600 وغيّرت التيار فجاء ميل رسم القوة مقابل التيار "+slopeA.toFixed(3)+" نيوتن لكل أمبير، أي ثابت "+cA.toFixed(4)+" نيوتن لكل (لفة·أمبير)، وفي الثانية ثبّتّ التيار عند 2.0 أمبير وغيّرت اللفات فجاء الميل "+slopeB.toFixed(4)+" نيوتن لكل لفة، أي ثابت "+cB.toFixed(4)+". وفرق الاتفاق بين الثابتين "+cons.toFixed(1)+"٪، "+(within?"وهو داخل التسامح المعلن 5٪، فيتأكد من بياناتك أن القوة تتناسب مع حاصل ضرب اللفات في التيار":"وهو خارج التسامح المعلن 5٪، فإحدى السلسلتين تحمل قراءات أضعف من الأخرى")+". والثابت المدمج "+cComb.toFixed(4)+" مقابل المقبول لهذه الجلسة "+cAcc.toFixed(4)+" بنسبة خطأ "+pctErr.toFixed(1)+"٪. قراءة قوة الإمساك لحظة استقرار المقياس بعد السقوط، وقراءة التيار على الأميتر عند كل إعداد، هما صلب هذه التجربة.",
          "You measured the holding force of an electromagnet by the drop point method in two series of your own measurements: in the first you fixed the turns at 600 and varied the current, and the slope of the force against current graph came out as "+slopeA.toFixed(3)+" newtons per ampere, a constant of "+cA.toFixed(4)+" newtons per (turn ampere); in the second you fixed the current at 2.0 A and varied the turns, and the slope came out as "+slopeB.toFixed(4)+" newtons per turn, a constant of "+cB.toFixed(4)+". The consistency difference between the two constants is "+cons.toFixed(1)+"%, "+(within?"which is within the stated tolerance of 5%, so your own data confirm that the force is proportional to the product of the turns and the current":"which is outside the stated tolerance of 5%, so one of the two series carries weaker readings than the other")+". The combined constant is "+cComb.toFixed(4)+" against the accepted value of this session, "+cAcc.toFixed(4)+", a percentage error of "+pctErr.toFixed(1)+"%. Reading the holding force at the instant the meter rests after the drop, and the current on the ammeter at every setting, are the heart of this experiment.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);buildEmagBench(session);};});
}

/* ---------- Exp 17 constants ----------
   Two supplies of stated voltages, E1 = 12 V on the left
   branch and E2 = 9 V on the right branch, feed three
   branches between a top and a bottom junction: branch 1
   holds E1 and R1, the middle branch holds R2 alone, and
   branch 3 holds E2 and R3. Each measurement set draws fresh
   resistor values in 0.5 ohm steps: R1 and R3 from 5.0 to
   10.0 ohm, R2 from 3.0 to 6.0 ohm. With V the top junction
   voltage over the bottom rail, the branch currents entering
   the top junction are I1 = (E1 - V) / R1 and I3 = (E2 - V) /
   R3, and the current leaving it through the middle branch
   is I2 = V / R2, so the junction rule I1 + I3 = I2 and the
   loop rules E1 = V_R1 + V_R2 and E2 = V_R3 + V_R2 hold
   exactly for the true values. */
const LAB_KIR={E1:12,E2:9};
function kirGenSet(){return {R1:ri(10,20)/2,R2:ri(6,12)/2,R3:ri(10,20)/2};}
function kirSolve(R){
  const V=(LAB_KIR.E1/R.R1+LAB_KIR.E2/R.R3)/(1/R.R1+1/R.R2+1/R.R3);
  return {V:V,I1:(LAB_KIR.E1-V)/R.R1,I2:V/R.R2,I3:(LAB_KIR.E2-V)/R.R3,VR1:LAB_KIR.E1-V,VR2:V,VR3:LAB_KIR.E2-V};
}

Object.assign(LAB_DEFS,{
  /* Experiment 17: KIRCHHOFF'S LAWS. A two loop circuit with
     two supplies of stated voltages and three resistors of
     stated values; three such sets sit on the bench's tray,
     drawn per attempt by the standing generator. The learner
     measures with the plug-in digital AMMETER the three
     branch currents and with the moving digital VOLTMETER
     the voltage across each resistor, capturing all six
     readings per set from the two displays. The bench then
     checks, from THEIR readings, the junction rule and both
     loop rules, each as a closure percentage. Recorded sets
     on two different tray sets unlock the verdict panel, and
     the score derives from how small the closures are. */
  17:{
    n:17,kind:"bench",
    formula:"I_1 + I_3 = I_2 \\qquad E_1 = V_1 + V_2 \\qquad E_2 = V_3 + V_2",
    init(session){
      /* Three resistor sets on the tray, each drawn by the
         standing generator (kirGenSet: R1 and R3 in 5.0 to
         10.0 ohm, R2 in 3.0 to 6.0 ohm, 0.5 ohm steps) and
         clearly distinct from the others (at least one
         resistor differing by 1.0 ohm or more). The first set
         is fitted at the start; each set keeps its own
         captured slots and plug path in bench.meas, and the
         verdict still needs recorded rows on at least two
         different sets, the shipped two-set gate. */
      const sets=[kirGenSet()];
      let guard=0;
      while(sets.length<3&&guard++<600){
        const s=kirGenSet();
        if(sets.every(o=>Math.abs(o.R1-s.R1)>=1||Math.abs(o.R2-s.R2)>=1||Math.abs(o.R3-s.R3)>=1))sets.push(s);
      }
      while(sets.length<3)sets.push(kirGenSet());
      session.bench={sets:sets,setIx:0,set:sets[0],amPos:"b1",vmPos:"r1",
        meas:sets.map(()=>({amSeen:{},amPath:[],cap:{}})),amSeen:{b1:true},amPath:["b1"]};
    },
    instructions:{
      ar:{
        works:"قانونا كيرشوف وجهان لقانوني حفظ أساسيين. قاعدة العقدة وجه لحفظ الشحنة: الشحنة لا تُخلق ولا تتراكم عند عقدة في دائرة مستقرة، فكل شحنة تدخل العقدة في الثانية الواحدة يجب أن تخرج منها، أي إن مجموع التيارات الداخلة يساوي التيار الخارج: في دائرتنا يدخل التياران I1 وI3 إلى العقدة العليا من الفرعين الخارجيين، ويخرج التيار I2 منها عبر الفرع الأوسط، فيكون I1 زائد I3 يساوي I2. وقاعدة الحلقة وجه لحفظ الطاقة: الشحنة التي تدور في حلقة مغلقة وتعود إلى نقطة بدايتها يجب أن ينتهي رصيد طاقتها إلى الصفر، فمجموع فروق الجهد الموقعة حول الحلقة يساوي صفرًا: في الحلقة اليسرى يعطي المصدر E1 طاقة تستهلكها المقاومتان R1 وR2، فيكون E1 يساوي V1 زائد V2، وفي الحلقة اليمنى يكون E2 يساوي V3 زائد V2، والمقاومة الوسطى R2 مشتركة بين الحلقتين وتحمل أكبر تيار فيهما. مهمة هذه المنصة أن تتحقق من القاعدتين بقراءاتك أنت: كلما صغرت فروق الإغلاق بين طرفي كل قاعدة كما تحسبها من أرقامك، كان قياسك أنظف وكانت القاعدتان مؤكدتين بيدك.",
        moves:"الدائرة مرسومة على لوحة توصيل أعلى طاولة المعمل بفرعيها الخارجيين والفرع الأوسط بين عقدتين، وقيمتا المصدرين معلنتان أعلى اللوحة: E1 يساوي 12 فولت في الفرع الأيسر وE2 يساوي 9 فولت في الفرع الأيمن، وقيم المقاومات الثلاث معلنة بجوار كل مقاومة لكل مجموعة مركبة. وعلى الصينية أسفل يمين المشهد ثلاث مجموعات مقاومات بقيم مختلفة من نفس مدى التوليد: المس مجموعة لتركيبها على اللوحة مكان المركبة، ولكل مجموعة خانات التقاطها ومسار فيشتها المحفوظة عند التبديل، ويحتاج الحكم إلى مجموعتين مسجلتين على مجموعتين مختلفتين على الأقل. الأميتر الرقمي فيشة حقيقية تنتقل بيدك: المس زوج مقبس أي فرع على اللوحة فينتقل جسم الأميتر إليه ويجلس في قطع ذلك الفرع ويعرض تياره وحده على شاشته الرقمية بدقة 0.02 أمبير، والفروع التي لا يجلس فيها يغلق قطعها بوصلة نحاسية. والفولتميتر الرقمي على الطاولة أسفل يسار المشهد: المس جسم أي مقاومة على اللوحة فتنتقل أسلاك اختباره عبرها، ويعرض الجهد عبرها على شاشته بدقة 0.1 فولت، ودقة العدادين جزء من معايرة هذه المنصة فلكل منهما مدى واحد مقصود. لا توجد أي خانات كتابة في هذه المنصة: المس جسم الأميتر وهو جالس في فرع فيلتقط تياره المعروض في خانة ذلك الفرع أسفل المشهد، والمس جسم الفولتميتر فيلتقط جهده المعروض في خانة مقاومته، فتمتلئ الخانات الست واحدة بعد الأخرى من الشاشتين نفسيهما. الإشارة والاتجاه مهمان: التياران الخارجيان يدخلان العقدة العليا والتيار الأوسط يخرج منها كما ترسم الأسهم على اللوحة، وجهود المقاومات في كل حلقة تُجمع بوصفها استهلاكًا يقابل مصدر حلقتها. الحساب داخل المنصة بدقة كاملة، والتقريب يحدث عند العرض على الشاشتين فقط. ولا تُسجل المجموعة حتى تجلس الفيشة في الفروع الثلاثة كلها بالتناوب وتلتقط تيار كل فرع وهو جالس فيه، ويُعلَّم كل صف مسجل برقم مجموعته ومسار الأميتر الذي قطعته فيها.",
        steps:[
          "لاحظ القيم المعلنة أعلى اللوحة: جهدا المصدرين E1 وE2، وقيم مقاومات المجموعة المركبة R1 وR2 وR3 مكتوبة بجوار كل مقاومة وعلى صينية المجموعات أسفل المشهد.",
          "الأميتر جالس عند البداية في قطع الفرع الأول وشاشته تعرض تياره: المس جسم الأميتر فيلتقط تياره المعروض في خانة الفرع الأول I1 أسفل المشهد.",
          "المس زوج مقبس الفرع الأوسط على اللوحة فينتقل الأميتر إليه، والمس جسمه لالتقاط I2، ثم المس زوج مقبس الفرع الثالث والمس جسمه لالتقاط I3: لا تُسجل المجموعة ما لم تجلس الفيشة في الفروع الثلاثة كلها وتلتقط تيار كل فرع وهو جالس فيه.",
          "المس جسم المقاومة الأولى على اللوحة فتنتقل أسلاك الفولتميتر عبرها، ثم المس جسم الفولتميتر فيلتقط جهدها V1 في خانته.",
          "كرر مع المقاومة الوسطى لالتقاط V2، ثم مع الثالثة لالتقاط V3.",
          "اضغط زر «تسجيل مجموعة القياس»: يظهر صف المجموعة في الجدول بقراءاتك الست الملتقطة وقيم مقاوماتها المعلنة ومسار الأميتر الذي قطعته فيها.",
          "ركّب مجموعة أخرى من الصينية أسفل المشهد وكرر القياسات الست عليها، حتى تسجل مجموعتين كاملتين على مجموعتين مختلفتين على الأقل.",
          "انزل إلى لوحة الحكم: تحسب من قراءاتك لكل مجموعة فرق إغلاق قاعدة العقدة كنسبة من التيار الخارج، وفرق إغلاق كل حلقة كنسبة من جهد مصدرها، ثم متوسط الفروق الذي تُبنى عليه نتيجتك، واضغط زر إنهاء التجربة لحفظها."
        ]},
      en:{
        works:"Kirchhoff's two rules are two faces of two basic conservation laws. The junction rule is the face of charge conservation: charge is neither created nor accumulated at a junction in a steady circuit, so every charge that enters the junction in one second must leave it, that is, the sum of the entering currents equals the leaving current. In our circuit the two currents I1 and I3 enter the top junction from the two outer branches, and the current I2 leaves it through the middle branch, so I1 plus I3 equals I2. The loop rule is the face of energy conservation: a charge that travels around a closed loop and returns to its starting point must end with a zero energy balance, so the signed sum of the voltages around the loop is zero. In the left loop the supply E1 gives energy that the resistors R1 and R2 consume, so E1 equals V1 plus V2, and in the right loop E2 equals V3 plus V2, with the middle resistor R2 shared between the two loops and carrying the largest current in them. The task of this bench is to verify both rules with your own readings: the smaller the closure differences between the two sides of each rule, as computed from your numbers, the cleaner your measurement and the more firmly the two rules are confirmed by your hand.",
        moves:"The circuit is drawn on a wired board at the top of the lab table, with its two outer branches and the middle branch between two junctions, and the two supply values are stated at the top of the board: E1 equals 12 V in the left branch and E2 equals 9 V in the right branch, and the values of the three resistors are stated beside each resistor for the fitted set. On the tray at the bottom right of the scene sit three resistor sets of different values from the same generator range: tap a set to fit it on the board in place of the fitted one; each set keeps its own capture slots and plug path when you switch, and the verdict needs recorded sets on at least two different sets. The digital ammeter is a real plug that moves by your hand: tap the socket pair of any branch on the board and the ammeter body moves into it, sits in that branch's break, and shows that branch's current alone on its digital display at 0.02 A resolution, while the breaks it is not sitting in are closed by a brass jumper. The digital voltmeter sits on the table at the bottom left of the scene: tap the body of any resistor on the board and its test leads move across it, and it shows the voltage across it on its display at 0.1 V resolution; the two meters' resolutions are part of this bench's calibration, so each has one deliberate range. There are no typing boxes anywhere on this bench: tap the ammeter body while it sits in a branch and it captures its displayed current into that branch's slot below the scene, and tap the voltmeter body and it captures its displayed voltage into its resistor's slot, so the six slots fill one after another from the two displays themselves. Sign and direction matter: the two outer currents enter the top junction and the middle current leaves it, as the arrows on the board show, and the resistor voltages in each loop are added as consumption matched against that loop's supply. The bench computes at full precision internally, and rounding happens only at the two displays. A set is not recorded until the plug has sat in all three branches in turn and each branch's current has been captured while it sat there, and every recorded row is tagged with its set number and the ammeter path you took through it.",
        steps:[
          "Note the stated values at the top of the board: the two supply voltages E1 and E2, and the resistor values R1, R2 and R3 of the fitted set, written beside each resistor and on the sets tray below the scene.",
          "The ammeter starts sitting in the break of the first branch, with its display showing its current: tap the ammeter body and it captures its displayed current into the branch 1 slot I1 below the scene.",
          "Tap the socket pair of the middle branch on the board and the ammeter moves into it; tap its body to capture I2, then tap the third branch's socket pair and tap its body to capture I3: the set is not recorded unless the plug has sat in all three branches and each branch's current has been captured while it sat there.",
          "Tap the body of the first resistor on the board and the voltmeter's leads move across it, then tap the voltmeter body to capture its voltage V1 into its slot.",
          "Repeat with the middle resistor to capture V2, then with the third to capture V3.",
          "Press the «Record measurement set» button: the set's row appears in the table with your six captured readings, its stated resistor values and the ammeter path you took through it.",
          "Fit another set from the tray below the scene and repeat the six measurements on it, until at least two complete sets on two different sets are recorded.",
          "Go down to the verdict panel: from your readings it computes, for each set, the closure difference of the junction rule as a percentage of the leaving current, and the closure difference of each loop as a percentage of its supply voltage, then the mean difference on which your result is built. Press the finish button to save it."
        ]}
    }
  }
});

/* Exp 17 bench code (KIR2, buildKirBench, paintKirData) lives in labs/exp17.v1.js (Lab System V2 module split). */

/* Register the batch 8 builders with the existing bench engine. */
/* LAB_BENCH_BUILDERS[13] is registered by labs/exp13.v1.js on load (Magnetism Batch 1). */
/* LAB_BENCH_BUILDERS[14] is registered by labs/exp14.v1.js on load (Magnetism Batch 1). */
/* Exp 17 bench registration lives in labs/exp17.v1.js (Lab System V2 module split). */


