
"use strict";
/* ---------- Exp 89 constants and the microwave two-slit interference physics ---------- */
const LAB_MWI={
  F:10.5,                 /* transmitter frequency, GHz, stated on the transmitter label */
  LAM:2.857,              /* accepted wavelength lambda = c / f, cm; hidden from the learner until the extraction */
  D:60,                   /* distance from the barrier to the receiver track, cm, stated and read on the bench scale */
  d:8.0,                  /* slit separation, cm, stated on the barrier */
  TRANGE:[-70,70],        /* travel of the receiver along the track, cm */
  STEP:0.1,               /* track step, cm: the position is read on the track ruler to the nearest millimetre */
  TOL:0.3,                /* stated placement tolerance, cm: a recorded position counts as standing on a maximum only within this of the true peak */
  MINWIN:0.6,             /* recognition window, cm, around a true minimum: a position recorded inside it has the needle at a minimum, near zero */
  NEED:5,                 /* stated counted distinct maxima, the central one among them, that the extraction needs */
  MAXRUNS:16              /* most positions the table holds */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below (every
     reachable receiver position at the 0.1 cm instrument
     granularity, every set of five or more consecutive maxima
     that includes the central maximum, and every reading of
     those maxima at any 0.1 cm step inside the stated 0.3 cm
     tolerance): the worst extraction error of a perfect learner
     is 0.058 percent, and the worst error of any reading set
     with every position at a tolerance edge stays within 0.71
     percent, all inside the standing 3.5 percent rule. The
     gates that keep the fit honest are the ones stated on the
     bench: at least five counted distinct maxima with the
     central maximum among them; a position recorded where the
     needle sits at a minimum is excluded and named a minimum
     mistaken for a maximum; a position off its true peak by
     more than the stated tolerance is excluded with its offset
     named; and with the transmitter off there is no signal at
     all, so recording is impossible. */
};
/* Fringe spacing: the distance between two adjacent maxima on
   the track, in cm: Delta_y = lambda D / d. */
function mwiDY(){return LAB_MWI.LAM*LAB_MWI.D/LAB_MWI.d;}
function mwiPeak(m){return m*mwiDY();}
function mwiMin(k){return (k+0.5)*mwiDY();}
/* The true two-slit interference intensity at track position
   y (cm), in the small-angle bench model the stated formula
   itself assumes: the path difference is d times y over D, so
   the intensity is cos squared of pi times y over Delta_y,
   equal to 1 at every maximum and 0 at every minimum. */
function mwiI(y){
  const c=Math.cos(Math.PI*y/mwiDY());
  return c*c;
}
function mwiFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
/* The shipped extraction, pure: it takes the learner's own
   recorded positions, separates the counted maxima from the
   excluded ones (recorded at a minimum, or recorded off the
   true peak beyond the tolerance), gathers repeated recordings
   of one maximum into a single point by their mean, assigns
   the orders m = 0, 1, 2, ... outward from the recorded
   maximum nearest the centre, which must be the central
   maximum itself, and fits the line of theory through the
   origin to the points of the position y against the order m:
   the fitted slope is the sum of m times y over the sum of m
   squared, the slope is the fringe spacing Delta_y itself,
   and the wavelength is the slope times d over D, compared
   with the accepted value 2.857 cm. A cross-check spacing is
   computed from the first and last recorded maxima alone. */
function mwiExtract(runs){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={y:r.y,counted:r.counted,cause:r.cause||null,off:r.off!=null?r.off:null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const ys=counted.map(r=>r.y).sort((a,b)=>a-b);
  const clusters=[];
  ys.forEach(y=>{
    const last=clusters[clusters.length-1];
    if(last&&y-last.first<=LAB_MWI.TOL)last.vals.push(y);
    else clusters.push({first:y,vals:[y]});
  });
  const means=clusters.map(c=>c.vals.reduce((s,v)=>s+v,0)/c.vals.length);
  let ci=-1,bd=Infinity;
  means.forEach((y,i)=>{if(Math.abs(y)<bd){bd=Math.abs(y);ci=i;}});
  const centre=ci>=0&&bd<=LAB_MWI.TOL;
  const pts=centre?means.map((y,i)=>({m:i-ci,y:y})):[];
  const gates={counted:counted.length,distinct:means.length,need:LAB_MWI.NEED,centre:centre,
    minimum:excluded.some(r=>r.cause==="minimum"),offset:excluded.some(r=>r.cause==="offset")};
  if(!centre||pts.length<LAB_MWI.NEED)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  let smy=0,smm=0;
  pts.forEach(p=>{smy+=p.m*p.y;smm+=p.m*p.m;});
  const slope=smy/smm;
  const lam=slope*LAB_MWI.d/LAB_MWI.D;
  const err=Math.abs(lam-LAB_MWI.LAM)/LAB_MWI.LAM*100;
  const first=pts[0],last=pts[pts.length-1];
  const cross=(last.y-first.y)/(last.m-first.m);
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,slope:slope,lam:lam,smy:smy,smm:smm,cross:cross,err:err};
}
/* The bench scene, in three parts. Above: the top view of the
   bench, the microwave transmitter with its stated frequency,
   the metal barrier with its two slits at the stated
   separation, the straight receiver track parallel to the
   barrier at the stated distance, and the receiver probe the
   learner slides along it, with the track ruler beside it.
   In the middle: a magnified strip of the track ruler around
   the receiver, the position read by eye and never shown
   digitally. Below: the analog signal meter, its needle
   following the true interference intensity at the present
   receiver position, live while the receiver slides. */
function mwiSceneSVG(b){
  const DY=mwiDY();
  const cy=140,pxC=1.4,pyOf=pos=>cy-pos*pxC;
  const ry=pyOf(b.pos);
  const I=b.power?mwiI(b.pos):0;
  let status="";
  if(!b.power){
    status=T("المرسل مطفأ من زر «الطاقة»: لا إشارة عند المستقبِل أصلًا وإبرة المقياس على الصفر، والتسجيل مستحيل في هذه الحالة. شغّل المرسل أولًا.","The transmitter is off at the power button: there is no signal at the receiver at all and the needle of the meter rests at zero, and recording is impossible in this state. Switch the transmitter on first.");
  }else{
    status=T("المرسل يعمل: ازحلق المستقبِل على المسار بيدك وراقب إبرة المقياس تصعد وتهبط مع شدة التداخل الحقيقية، وقف به حيث تبلغ الإبرة قمتها فتلك نهاية عظمى، واقرأ موضعه y بعينك من مسطرة المسار المكبرة، واكتبه وسجّل، وكرر حتى تصطاد خمس نهايات عظمى على الأقل بينها المركزية.","The transmitter is on: slide the receiver along the track by hand and watch the needle of the meter rise and fall with the true interference intensity, stop where the needle reaches its peak, for that is a maximum, read its position y with your eye from the magnified track ruler, type it and record, and repeat until you have hunted at least five maxima, the central one among them.");
  }
  /* top view */
  let top="";
  top+=`<rect x="16" y="124" width="36" height="32" rx="3" fill="${b.power?"#0e7c9c":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1.4"/>`;
  top+=`<polygon points="52,128 52,152 68,160 68,120" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.2"/>`;
  top+=`<circle cx="34" cy="140" r="3.2" fill="${b.power?"#7dd3e8":"var(--muted)"}"/>`;
  top+=`<text class="ins-num-sm" x="42" y="176" text-anchor="middle" style="font-size:9px">${T("مرسل موجات دقيقة","Microwave transmitter")}</text>`;
  top+=`<text class="ins-num-sm" x="42" y="189" text-anchor="middle" style="font-size:9px" dir="ltr">10.5 GHz</text>`;
  if(b.power){
    top+=`<polygon points="68,133 128,136 128,144 68,147" fill="var(--teal)" opacity="0.10"/>`;
    [26,52,78].forEach((r,ri)=>{
      [cy-5.6,cy+5.6].forEach(sy=>{
        const a1=-48*Math.PI/180,a2=48*Math.PI/180;
        const x1=128+r*Math.cos(a1),y1=sy+r*Math.sin(a1),x2=128+r*Math.cos(a2),y2=sy+r*Math.sin(a2);
        top+=`<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="var(--teal)" stroke-width="1.1" opacity="${(0.30-ri*0.09).toFixed(2)}"/>`;
      });
    });
    top+=`<line x1="128" y1="${(cy-5.6).toFixed(1)}" x2="292" y2="${ry.toFixed(1)}" stroke="var(--teal)" stroke-width="1" opacity="0.45"/>`;
    top+=`<line x1="128" y1="${(cy+5.6).toFixed(1)}" x2="292" y2="${ry.toFixed(1)}" stroke="var(--teal)" stroke-width="1" opacity="0.45"/>`;
  }
  top+=`<line x1="68" y1="140" x2="292" y2="140" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="5 4"/>`;
  top+=`<rect x="124" y="44" width="8" height="192" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.4"/>`;
  top+=`<rect x="124" y="${(cy-8.6).toFixed(1)}" width="8" height="6" fill="var(--surface)"/>`;
  top+=`<rect x="124" y="${(cy+2.6).toFixed(1)}" width="8" height="6" fill="var(--surface)"/>`;
  top+=`<line x1="116" y1="${(cy-5.6).toFixed(1)}" x2="116" y2="${(cy+5.6).toFixed(1)}" stroke="var(--ink)" stroke-width="1.1"/><line x1="112" y1="${(cy-5.6).toFixed(1)}" x2="120" y2="${(cy-5.6).toFixed(1)}" stroke="var(--ink)" stroke-width="1.1"/><line x1="112" y1="${(cy+5.6).toFixed(1)}" x2="120" y2="${(cy+5.6).toFixed(1)}" stroke="var(--ink)" stroke-width="1.1"/>`;
  top+=`<text class="ins-num-sm" x="128" y="34" text-anchor="middle" style="font-size:9px">${T("حاجز معدني بشقين: ","Metal barrier with two slits: ")}<tspan dir="ltr">d = 8.0 cm</tspan></text>`;
  top+=`<line x1="292" y1="42" x2="292" y2="238" stroke="var(--ink)" stroke-width="2.4"/>`;
  top+=`<line x1="284" y1="42" x2="300" y2="42" stroke="var(--ink)" stroke-width="2"/><line x1="284" y1="238" x2="300" y2="238" stroke="var(--ink)" stroke-width="2"/>`;
  top+=`<text class="ins-num-sm" x="292" y="30" text-anchor="middle" style="font-size:9px">${T("المستقبِل: اسحبه على المسار","Receiver: drag it along the track")}</text>`;
  top+=`<rect x="283" y="${(ry-9).toFixed(1)}" width="18" height="18" rx="2" fill="${b.power?"#fdf6e3":"var(--surface)"}" stroke="var(--ink)" stroke-width="1.6"/>`;
  top+=`<polygon points="283,${(ry-4).toFixed(1)} 276,${ry.toFixed(1)} 283,${(ry+4).toFixed(1)}" fill="var(--ink)"/>`;
  top+=`<rect id="mwiRxHit" x="268" y="${(ry-20).toFixed(1)}" width="48" height="40" fill="rgba(0,0,0,0)" style="cursor:grab;touch-action:none" tabindex="0" role="button" aria-label="${T("المستقبِل على المسار: اسحبه بيدك أعلى وأسفل على المسار لتغيير موضعه y، أو ركّز عليه واستخدم الأسهم لتحريكه 0.1 cm في كل ضغطة","The receiver on the track: drag it by hand up and down along the track to change its position y, or focus it and use the arrow keys to move it 0.1 cm per press")}"/>`;
  let ruler=`<line x1="310" y1="42" x2="310" y2="238" stroke="var(--ink)" stroke-width="1.2"/>`;
  for(let v=-70;v<=70;v+=5){
    const py=pyOf(v),maj=v%10===0;
    ruler+=`<line x1="310" y1="${py.toFixed(1)}" x2="${maj?318:314}" y2="${py.toFixed(1)}" stroke="var(--ink)" stroke-width="${maj?1.1:0.7}"/>`;
    if(maj)ruler+=`<text class="ins-num-sm" x="321" y="${(py+3).toFixed(1)}" style="font-size:8px" dir="ltr">${v}</text>`;
  }
  ruler+=`<text class="ins-num-sm" x="330" y="30" text-anchor="middle" style="font-size:8px" dir="ltr">cm</text>`;
  top+=ruler;
  top+=`<text class="ins-num-sm" x="210" y="250" text-anchor="middle" style="font-size:9px">${T("بعد المسار عن الحاجز: ","Distance of the track from the barrier: ")}<tspan dir="ltr">D = 60 cm</tspan></text>`;
  top+=`<line x1="132" y1="256" x2="288" y2="256" stroke="var(--muted)" stroke-width="0.9"/><line x1="132" y1="252" x2="132" y2="260" stroke="var(--muted)" stroke-width="0.9"/><line x1="288" y1="252" x2="288" y2="260" stroke="var(--muted)" stroke-width="0.9"/>`;
  /* magnified track ruler */
  const winC=Math.max(-62,Math.min(62,b.pos)),winLo=winC-8;
  const Xr=v=>16+(v-winLo)/16*328;
  let mag=`<text class="ins-num-sm" x="16" y="282">${T("مسطرة المسار مكبرة (بالسنتيمتر): اقرأ موضع المستقبِل عند العلامة الخضراء","The track ruler, magnified (in centimetres): read the position of the receiver at the teal mark")}</text>`;
  mag+=`<line x1="16" y1="298" x2="344" y2="298" stroke="var(--ink)" stroke-width="1.6"/>`;
  for(let k=Math.ceil(winLo*10);k<=Math.floor((winLo+16)*10);k++){
    const v=k/10,x=Xr(v),isInt=Math.abs(v-Math.round(v))<1e-9,isHalf=Math.abs(v*2-Math.round(v*2))<1e-9;
    const h=isInt?11:(isHalf?8:5);
    mag+=`<line x1="${x.toFixed(1)}" y1="298" x2="${x.toFixed(1)}" y2="${298+h}" stroke="var(--ink)" stroke-width="${isInt?1.2:0.8}"/>`;
    if(isInt)mag+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="322" text-anchor="middle" style="font-size:9px" dir="ltr">${Math.round(v)}</text>`;
  }
  const mx=Xr(b.pos);
  mag+=`<line x1="${mx.toFixed(1)}" y1="288" x2="${mx.toFixed(1)}" y2="312" stroke="var(--teal)" stroke-width="1.8"/><polygon points="${(mx-5).toFixed(1)},288 ${(+mx+5).toFixed(1)},288 ${mx.toFixed(1)},295" fill="var(--teal)"/>`;
  /* analog signal meter */
  const mcx=180,mcy=424,R=76;
  const pt=(I,r)=>{const th=Math.PI*(1-I);return [mcx+r*Math.cos(th),mcy-r*Math.sin(th)];};
  let meter=`<text class="ins-num-sm" x="16" y="344">${T("مقياس الإشارة التناظري: الإبرة تتبع شدة التداخل الحقيقية عند موضع المستقبِل الآن","The analog signal meter: the needle follows the true interference intensity at the present position of the receiver")}</text>`;
  const pL=pt(0,R),pR=pt(1,R);
  meter+=`<path d="M ${pL[0].toFixed(1)} ${pL[1].toFixed(1)} A ${R} ${R} 0 0 1 ${pR[0].toFixed(1)} ${pR[1].toFixed(1)} Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/>`;
  for(let v=0;v<=10;v++){
    const Iv=v/10,maj=v%5===0;
    const t1=pt(Iv,R-2),t2=pt(Iv,R-2-(maj?14:9));
    meter+=`<line x1="${t1[0].toFixed(1)}" y1="${t1[1].toFixed(1)}" x2="${t2[0].toFixed(1)}" y2="${t2[1].toFixed(1)}" stroke="var(--ink)" stroke-width="${maj?1.2:0.8}"/>`;
    if(maj){const tn=pt(Iv,R-30);meter+=`<text class="ins-num-sm" x="${tn[0].toFixed(1)}" y="${(tn[1]+3).toFixed(1)}" text-anchor="middle" style="font-size:9px" dir="ltr">${v*10}</text>`;}
  }
  meter+=`<text class="ins-num-sm" x="180" y="392" text-anchor="middle" style="font-size:9px">${b.power?T("شدة نسبية","Relative intensity"):T("لا إشارة: المرسل مطفأ","No signal: the transmitter is off")}</text>`;
  const nd=pt(I,R-18);
  const tail=pt(I, -14);
  meter+=`<line x1="${tail[0].toFixed(1)}" y1="${tail[1].toFixed(1)}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}" stroke="var(--red)" stroke-width="2.4" stroke-linecap="round"/>`;
  meter+=`<circle cx="${mcx}" cy="${mcy}" r="6" class="ins-hub"/>`;
  return `<svg viewBox="0 0 360 436" role="img" aria-label="${T("منصة تداخل الموجات الدقيقة: مرسل تردده 10.5 GHz وحاجز معدني بشقين فاصلُهما 8.0 cm ومسار مستقبِل موازٍ للحاجز على بعد 60 cm بمسطرة سنتيمتر مكبرة، ومقياس إشارة تناظري إبرته تتبع شدة التداخل","The microwave interference bench: a transmitter of frequency 10.5 GHz, a metal barrier with two slits separated by 8.0 cm, a receiver track parallel to the barrier at a distance of 60 cm with a magnified centimetre ruler, and an analog signal meter whose needle follows the interference intensity")}">
   <text class="ins-num-sm" x="180" y="16" text-anchor="middle">${T("منظر علوي: مرسل وحاجز بشقين ومسار المستقبِل","Top view: a transmitter, a two-slit barrier and the receiver track")}</text>
   ${top}
   ${mag}
   ${meter}
  </svg>
  <p class="small" style="margin:2px 0 0;text-align:center">${status}</p>`;
}
