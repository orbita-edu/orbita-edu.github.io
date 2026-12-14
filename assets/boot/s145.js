
"use strict";
/* ---------- Exp 90 constants and the Melde string physics ---------- */
const LAB_MEL={
  F:50,                   /* vibrator frequency, Hz, stated on the vibrator label (mains frequency) */
  MU:0.0006,              /* accepted linear density of the string, kg/m; hidden from the learner until the extraction */
  MU_G:0.60,              /* the same accepted value in g/m, the unit of the extraction */
  G:9.81,                 /* gravitational acceleration, m/s^2, the platform value */
  MASSES:[25,50,75,100,150,200], /* the hanging mass set, g, read from the labels of the masses */
  LRANGE:[60,180],        /* travel of the pulley along the bench, cm */
  LSTEP:0.5,              /* bench ruler step, cm: the vibrating length is read to the nearest half centimetre */
  TRIM:0.008,             /* fine tension adjust range, a fraction of the tension: plus or minus 0.8 percent */
  TRIMSTEP:0.0002,        /* fine adjust step, a fraction of the tension */
  TOL:0.008,              /* stated steadiness tolerance, in loops: the pattern counts as locked when its true loop count stands within this of a whole number */
  NEED:5,                 /* stated counted runs at five different tensions that the extraction needs */
  MAXRUNS:16              /* most runs the table holds */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below (every mass
     of the set, every pulley position at the 0.5 cm ruler
     granularity, every fine adjust position, and every loop
     count and length reading a perfect learner could record):
     a run can be locked at 84 of the (mass, length) pairs, with
     loop counts from 2 to 8, and at every lockable pair the
     factor (x0 / n) squared that carries the nominal tension
     point off the true line lies between 0.9786 and 1.0199, so
     the extracted density of ANY set of five or more counted
     runs at five different tensions stays within 2.19 percent
     of the accepted value, inside the standing 3.5 percent
     rule; the factor does not depend on where inside the
     steadiness tolerance the learner stops the fine adjust, so
     a learner whose every lock stands at the tolerance edge is
     bounded by the same 2.19 percent. The gates that keep the
     fit honest are the ones stated on the bench: at least five
     counted runs at five different tensions; a run recorded
     while the pattern stands off resonance beyond the
     steadiness tolerance is excluded and named an unstable
     pattern; a run whose recorded loop count differs from the
     pattern's actual loop count is excluded and named a
     miscount; and with the vibrator off there is no pattern,
     so recording is impossible. */
};
/* The loop count the string would show at the nominal tension
   alone (no fine adjust): x0 = 2 L f sqrt(mu / T), real valued;
   the pattern locks only when this stands near a whole number. */
function melX0(M,L){
  const T=M/1000*LAB_MEL.G;
  return 2*(L/100)*LAB_MEL.F*Math.sqrt(LAB_MEL.MU/T);
}
/* The true loop count at the present bench state: the fine
   adjust trims the tension to T (1 + trim), and the loop count
   varies as one over the square root of the tension. */
function melX(b){return melX0(b.mass,b.L)/Math.sqrt(1+b.trim);}
function melNStar(b){return Math.round(melX(b));}
function melDetune(b){const x=melX(b);return Math.abs(x-Math.round(x));}
function melFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function melFmt2(v){return (Math.round(v*100)/100).toFixed(2);}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs, keeps the counted ones (locked pattern, loop
   count matching the pattern), computes each run's wave speed
   v = f times 2L over n from the learner's own length and loop
   count, and fits the line of theory through the origin to the
   points of v squared against the tension T = M g: the fitted
   slope is the sum of T times v squared over the sum of T
   squared, the slope equals 1 over mu, and the linear density
   is extracted as mu = 1 / slope, in g/m, compared with the
   accepted 0.60 g/m. A cross-check slope is computed from the
   lowest and highest tension points alone. */
function melExtract(runs){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={M:r.M,L:r.L,n:r.n,counted:r.counted,cause:r.cause||null,det:r.det!=null?r.det:null,nTrue:r.nTrue!=null?r.nTrue:null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const pts=counted.map(r=>{
    const T=r.M/1000*LAB_MEL.G;
    const v=LAB_MEL.F*2*(r.L/100)/r.n;
    return {M:r.M,L:r.L,n:r.n,T:T,v:v,v2:v*v};
  });
  const masses=new Set(counted.map(r=>r.M));
  const gates={counted:counted.length,distinct:masses.size,need:LAB_MEL.NEED,
    unstable:excluded.some(r=>r.cause==="unstable"),miscount:excluded.some(r=>r.cause==="miscount")};
  if(counted.length<LAB_MEL.NEED||masses.size<LAB_MEL.NEED)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  let sTv=0,sTT=0;
  pts.forEach(p=>{sTv+=p.T*p.v2;sTT+=p.T*p.T;});
  const slope=sTv/sTT;
  const mu=1000/slope;
  const err=Math.abs(mu-LAB_MEL.MU_G)/LAB_MEL.MU_G*100;
  const sp=pts.slice().sort((a,b2)=>a.T-b2.T);
  const pa=sp[0],pc=sp[sp.length-1];
  const cross=(pc.v2-pa.v2)/(pc.T-pa.T);
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,slope:slope,mu:mu,err:err,sTv:sTv,sTT:sTT,cross:cross,muCross:1000/cross};
}
/* The bench scene. Above: the vibrator with its stated 50 Hz
   label at the left, the string running horizontally to the
   pulley whose carriage slides along the bench, the standing
   wave pattern drawn from the true physics at the present
   state (large, steady, sharply defined loops at resonance;
   a small, drifting, messy vibration off resonance), and the
   hanging mass with its label beyond the pulley. In the
   middle: the bench ruler under the string. Below: a
   magnified strip of the ruler around the pulley, the
   vibrating length read by eye and never shown digitally. */
function melSceneSVG(b){
  const x=melX(b),nS=Math.max(1,Math.round(x)),det=Math.abs(x-Math.round(x));
  const locked=b.power&&det<=LAB_MEL.TOL;
  const near=b.power&&!locked&&det<=0.12;
  const X0=50,SC=1.42,px=X0+SC*b.L,seg=px-X0;
  let status="";
  if(!b.power){
    status=T("الهزاز مطفأ من زر «الطاقة»: الوتر ساكن مستقيم فلا نمط عليه أصلًا، والتسجيل مستحيل في هذه الحالة. شغّل الهزاز أولًا.","The vibrator is off at the power button: the string rests straight, so there is no pattern on it at all, and recording is impossible in this state. Switch the vibrator on first.");
  }else if(locked){
    status=T("النمط مقفل في الرنين: حلقات كبيرة ثابتة حادة المعالم على طول الوتر المهتز. عُدّ الحلقات بعينك، واقرأ طول الوتر المهتز L من شريط المسطرة المكبر أسفل المشهد عند العلامة الخضراء، واكتبهما وسجّل القراءة.","The pattern is locked in resonance: large, steady, sharply defined loops along the vibrating string. Count the loops with your eye, read the vibrating length L from the magnified ruler strip below the scene at the teal mark, type both and record the run.");
  }else if(near){
    status=T("النمط يقترب من الرنين لكنه لم يقفل بعد: الحلقات تتكوّن صغيرة وتنساق ببطء. واصل ضبط الشد الدقيق ببطء حتى تكبر الحلقات وتثبت وتحدّ معالمها، فعندها فقط تُحسب القراءة.","The pattern nears resonance but has not locked yet: the loops are forming small and drifting slowly. Keep trimming the fine tension adjust slowly until the loops grow large, stand steady and sharpen, for only then does a run count.");
  }else{
    status=T("النمط بعيد عن الرنين: اهتزاز صغير مضطرب بلا حلقات ثابتة. حرّك البكرة أو بدّل الكتلة لتقترب، ثم اضبط الشد الدقيق حتى يقفل النمط في حلقات كبيرة ثابتة.","The pattern is far from resonance: a small, messy vibration with no steady loops. Move the pulley or change the mass to come closer, then trim the fine tension adjust until the pattern locks into large, steady loops.");
  }
  let top="";
  /* vibrator */
  top+=`<rect x="12" y="90" width="32" height="40" rx="4" fill="${b.power?"#0e7c9c":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1.4"/>`;
  top+=`<line x1="44" y1="98" x2="50" y2="104" stroke="var(--ink)" stroke-width="1.6"/><line x1="44" y1="122" x2="50" y2="104" stroke="var(--ink)" stroke-width="1.6"/>`;
  if(b.power)top+=`<path d="M 20 84 q 8 -6 16 0" fill="none" stroke="var(--teal)" stroke-width="1.2" opacity="0.7"/><path d="M 16 78 q 12 -8 24 0" fill="none" stroke="var(--teal)" stroke-width="1.1" opacity="0.45"/>`;
  top+=`<text class="ins-num-sm" x="28" y="146" text-anchor="middle" style="font-size:9px">${T("هزاز كهربائي","Electric vibrator")}</text>`;
  top+=`<text class="ins-num-sm" x="28" y="159" text-anchor="middle" style="font-size:9px" dir="ltr">f = 50 Hz</text>`;
  /* standing wave on the string */
  let wave="";
  if(!b.power){
    wave+=`<line x1="${X0}" y1="104" x2="${px.toFixed(1)}" y2="104" stroke="var(--ink)" stroke-width="1.4"/>`;
  }else if(locked){
    const amp=23;
    let up="",dn="",mid="";
    for(let i=0;i<=60;i++){const xi=i/60,yv=Math.sin(Math.PI*nS*xi),X=(X0+seg*xi).toFixed(1);
      up+=(i?"L":"M")+` ${X} ${(104-amp*yv).toFixed(1)} `;dn+=(i?"L":"M")+` ${X} ${(104+amp*yv).toFixed(1)} `;}
    for(let i=0;i<=120;i++){const xi=i/120,X=(X0+seg*xi).toFixed(1);
      mid+=(i?"L":"M")+` ${X} ${(104-amp*Math.sin(Math.PI*nS*xi)).toFixed(1)} `;}
    wave+=`<path d="${up}" fill="none" stroke="var(--teal)" stroke-width="1" opacity="0.55"/><path d="${dn}" fill="none" stroke="var(--teal)" stroke-width="1" opacity="0.55"/>`;
    wave+=`<path d="${mid}" fill="none" stroke="var(--red)" stroke-width="1.8"/>`;
    for(let k=0;k<=nS;k++){const X=X0+seg*k/nS;wave+=`<circle cx="${X.toFixed(1)}" cy="104" r="2.2" fill="var(--ink)"/>`;}
  }else{
    const amp=Math.max(2.5,23*(1-det/0.45));
    let p1="",p2="";
    for(let i=0;i<=120;i++){const xi=i/120,X=(X0+seg*xi).toFixed(1),s=Math.sin(Math.PI*x*xi);
      p1+=(i?"L":"M")+` ${X} ${(104-amp*s).toFixed(1)} `;p2+=(i?"L":"M")+` ${X} ${(104-amp*0.75*Math.sin(Math.PI*x*xi+0.8)).toFixed(1)} `;}
    wave+=`<line x1="${X0}" y1="104" x2="${px.toFixed(1)}" y2="104" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="4 3"/>`;
    wave+=`<path d="${p2}" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.5"/><path d="${p1}" fill="none" stroke="var(--red)" stroke-width="1.5" opacity="0.85"/>`;
  }
  top+=wave;
  /* pulley, carriage, bench, hanging mass */
  top+=`<circle cx="${px.toFixed(1)}" cy="114" r="10" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="${px.toFixed(1)}" cy="114" r="2.6" fill="var(--ink)"/>`;
  top+=`<rect x="${(px-13).toFixed(1)}" y="126" width="26" height="9" rx="2" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>`;
  top+=`<text class="ins-num-sm" x="${(px-16).toFixed(1)}" y="146" text-anchor="end" style="font-size:9px">${T("بكرة: اسحبها","Pulley: drag it")}</text>`;
  top+=`<rect x="8" y="166" width="344" height="9" rx="2" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1"/>`;
  top+=`<line x1="24" y1="175" x2="24" y2="192" stroke="var(--ink)" stroke-width="2"/><line x1="336" y1="175" x2="336" y2="192" stroke="var(--ink)" stroke-width="2"/>`;
  top+=`<line x1="${(px+10).toFixed(1)}" y1="114" x2="${(px+10).toFixed(1)}" y2="180" stroke="var(--ink)" stroke-width="1.3"/>`;
  top+=`<rect x="${(px-3).toFixed(1)}" y="180" width="26" height="27" rx="3" fill="#fdf6e3" stroke="var(--ink)" stroke-width="1.4"/>`;
  top+=`<text class="ins-num-sm" x="${(px+10).toFixed(1)}" y="197" text-anchor="middle" style="font-size:9px" dir="ltr">${b.mass} g</text>`;
  top+=`<rect id="melPulHit" x="${(px-16).toFixed(1)}" y="82" width="42" height="66" fill="rgba(0,0,0,0)" style="cursor:grab;touch-action:none" tabindex="0" role="button" aria-label="${T("البكرة على المنصة: اسحبها بيدك يمينًا ويسارًا على المنصة لتغيير طول الوتر المهتز، أو ركّز عليها واستخدم الأسهم لتحريكها 0.5 cm في كل ضغطة","The pulley on the bench: drag it by hand left and right along the bench to change the vibrating length, or focus it and use the arrow keys to move it 0.5 cm per press")}"/>`;
  /* bench ruler under the string */
  let ruler=`<line x1="${X0}" y1="216" x2="${(X0+SC*190).toFixed(1)}" y2="216" stroke="var(--ink)" stroke-width="1.2"/>`;
  for(let c=0;c<=190;c+=5){
    const X=X0+SC*c,maj=c%20===0,mid=c%10===0;
    ruler+=`<line x1="${X.toFixed(1)}" y1="216" x2="${X.toFixed(1)}" y2="${216+(maj?10:(mid?7:4))}" stroke="var(--ink)" stroke-width="${maj?1.1:0.7}"/>`;
    if(maj)ruler+=`<text class="ins-num-sm" x="${X.toFixed(1)}" y="238" text-anchor="middle" style="font-size:8px" dir="ltr">${c}</text>`;
  }
  ruler+=`<line x1="${px.toFixed(1)}" y1="206" x2="${px.toFixed(1)}" y2="228" stroke="var(--teal)" stroke-width="1.8"/>`;
  ruler+=`<text class="ins-num-sm" x="180" y="254" text-anchor="middle" style="font-size:9px">${T("مسطرة المنصة (بالسنتيمتر): الصفر عند طرف الهزاز، وطول الوتر المهتز حتى نقطة تماس البكرة","The bench ruler (in centimetres): zero at the tip of the vibrator, and the vibrating length runs to the tangent point of the pulley")}</text>`;
  top+=ruler;
  /* magnified ruler strip around the pulley */
  const winC=Math.max(8,Math.min(172,b.L)),winLo=winC-8;
  const Xr=v=>16+(v-winLo)/16*328;
  let mag=`<text class="ins-num-sm" x="16" y="282">${T("مسطرة المنصة مكبرة (بالسنتيمتر): اقرأ طول الوتر المهتز L عند العلامة الخضراء","The bench ruler, magnified (in centimetres): read the vibrating length L at the teal mark")}</text>`;
  mag+=`<line x1="16" y1="298" x2="344" y2="298" stroke="var(--ink)" stroke-width="1.6"/>`;
  for(let k=Math.ceil(winLo*2);k<=Math.floor((winLo+16)*2);k++){
    const v=k/2,x=Xr(v),isInt=Math.abs(v-Math.round(v))<1e-9;
    const h=isInt?11:7;
    mag+=`<line x1="${x.toFixed(1)}" y1="298" x2="${x.toFixed(1)}" y2="${298+h}" stroke="var(--ink)" stroke-width="${isInt?1.2:0.8}"/>`;
    if(isInt)mag+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="322" text-anchor="middle" style="font-size:9px" dir="ltr">${Math.round(v)}</text>`;
  }
  const mx=Xr(b.L);
  mag+=`<line x1="${mx.toFixed(1)}" y1="288" x2="${mx.toFixed(1)}" y2="312" stroke="var(--teal)" stroke-width="1.8"/><polygon points="${(mx-5).toFixed(1)},288 ${(+mx+5).toFixed(1)},288 ${mx.toFixed(1)},295" fill="var(--teal)"/>`;
  return `<svg viewBox="0 0 360 336" role="img" aria-label="${T("منصة تجربة ميلدي: هزاز كهربائي مكتوب على بطاقته 50 Hz يهز وترًا أفقيًا يمر فوق بكرة منزلقة على المنصة إلى كتلة معلقة معروفة من بطاقتها، ونمط الموجات الموقوفة مرسوم حيًا على الوتر، ومسطرة منصة بسنتيمترات مكبرة حول البكرة","The Melde bench: an electric vibrator labelled 50 Hz drives a horizontal string that passes over a pulley sliding along the bench to a hanging mass known from its label, the standing wave pattern drawn live on the string, and a magnified centimetre bench ruler around the pulley")}">
   <text class="ins-num-sm" x="180" y="16" text-anchor="middle">${T("منظر جانبي: هزاز ووتر وبكرة وكتلة معلقة","Side view: a vibrator, a string, a pulley and a hanging mass")}</text>
   ${top}
   ${mag}
  </svg>
  <p class="small" style="margin:2px 0 0;text-align:center">${status}</p>`;
}
