
/* ================= VISUAL PACK =================
   Screen transitions (transform/opacity only), specialty identities
   (SPEC_VIS colors + icons from the notebook/certificates block),
   Orbi presence (completion celebration, illustrated empty states,
   home welcome card), and progress visualizations (animated learning
   ring + level journey). No new image assets: the existing pose
   WebP files are reused, and prefers-reduced-motion is
   respected throughout. */
Object.assign(I18N,{
"welcome_sub":["اسأل أوربي عن أي تجربة.","Ask Orbi about any experiment."]});
function visPose(pose){
  try{if(typeof orbiPoseSrc==="function")return orbiPoseSrc(pose);}catch(e){}
  return "assets/orbi-pose-"+pose+".webp";
}
function visOrbiImg(pose,cls){
  return `<img class="orbi-pose pose-${pose} ${cls||""}" src="${visPose(pose)}" alt="" width="400" height="560" loading="lazy" decoding="async">`;
}

/* ---------- specialty identities in the catalogue ---------- */
function visSpecPaint(){
  try{
    if(typeof SPEC_VIS==="undefined")return;
    $$("#expList .specgroup").forEach(g=>{
      const v=SPEC_VIS[g.dataset.spec];if(!v)return;
      const h=g.querySelector(".specH");
      if(h&&!h.querySelector(".spic")){
        h.style.borderInlineStart="4px solid "+v.c;
        h.style.paddingInlineStart="10px";
        const ic=document.createElement("span");
        ic.className="spic";ic.style.color=v.c;
        ic.innerHTML=(typeof PC_ICONS!=="undefined"&&PC_ICONS[v.i])||"";
        h.insertBefore(ic,h.firstChild);
      }
    });
    $$("#specFilters .fchip").forEach(c=>{
      const v=SPEC_VIS[c.dataset.spec];if(!v)return;
      if(!c.querySelector(".spdot")){
        const d=document.createElement("span");
        d.className="spdot";d.style.background=v.c;
        c.insertBefore(d,c.firstChild);
      }
      if(c.classList.contains("on")){c.style.borderColor=v.c;c.style.boxShadow="0 0 0 1px "+v.c+" inset";}
    });
  }catch(e){}
}
const _reVis=renderExps;
renderExps=function(){_reVis();visSpecPaint();};

/* specialty chip on the experiment screen */
let VIS_EXP_N=null;
const _oeVis=openExp;
openExp=function(n){VIS_EXP_N=+n;_oeVis(n);};
function visExpSpecChip(){
  try{
    if(VIS_EXP_N==null||typeof EXP_SPEC==="undefined")return;
    const sp=EXP_SPEC[VIS_EXP_N];if(!sp)return;
    const meta=document.getElementById("expMeta");if(!meta)return;
    /* the classification is shown ONCE: when the specialty name is
       the very text the meta row already carries as the lab tag
       (the waves family, whose lab name IS its specialty name),
       the chip would only repeat it, drop any chip and stop */
    const nm=specName(sp);
    const dup=Array.prototype.some.call(meta.querySelectorAll(".tag"),t=>(t.textContent||"").trim()===nm);
    if(dup){const old=document.getElementById("expSpecChip");if(old)old.remove();return;}
    let chip=document.getElementById("expSpecChip");
    if(!chip){
      chip=document.createElement("span");
      chip.id="expSpecChip";chip.className="chip";
      meta.appendChild(chip);
    }
    const v=(typeof SPEC_VIS!=="undefined"&&SPEC_VIS[sp.id])||{c:"#0b766e",i:"flask"};
    chip.style.borderColor=v.c;chip.style.color=v.c;
    chip.innerHTML=`<span class="spdot" style="background:${v.c}"></span>${escHTML(specName(sp))}`;
  }catch(e){}
}

/* ---------- Orbi on completion ---------- */
const _ceVis=completeExp;
completeExp=function(exp,score,explain){
  _ceVis(exp,score,explain);
  try{
    const fb=document.getElementById("expFeedback");
    if(fb&&!fb.querySelector(".orbi-celeb")){
      const d=document.createElement("div");
      d.className="orbi-celeb";
      d.innerHTML=visOrbiImg("celebrating","orbi-celeb-img");
      fb.insertBefore(d,fb.firstChild);
      if(typeof orbiLookApply==="function")orbiLookApply();
    }
  }catch(e){}
};

/* ---------- illustrated empty states ---------- */
function visEmptyOrbi(container,pose){
  if(!container||container.querySelector(".orbi-empty"))return;
  const d=document.createElement("div");
  d.className="orbi-empty";
  d.innerHTML=visOrbiImg(pose,"orbi-empty-img");
  container.insertBefore(d,container.firstChild);
  if(typeof orbiLookApply==="function")orbiLookApply();
}
const _rbVis=renderBoard;
renderBoard=function(){
  _rbVis();
  try{
    const b=document.getElementById("weekBoard");
    if(b&&!b.querySelector(".podium")&&!b.querySelector(".boardrow"))visEmptyOrbi(b,"surprised");
  }catch(e){}
};
if(typeof sbPaintBoard==="function"){
  const _sbVis=sbPaintBoard;
  sbPaintBoard=function(){
    const r=_sbVis.apply(this,arguments);
    const done=()=>{try{
      const b=document.getElementById("weekBoard");
      if(b&&!b.querySelector(".podium")&&!b.querySelector(".boardrow"))visEmptyOrbi(b,"surprised");
    }catch(e){}};
    if(r&&typeof r.then==="function")r.then(done);else done();
    return r;
  };
}
const _rcVis2=renderCerts;
renderCerts=function(){
  _rcVis2();
  try{
    const g=document.getElementById("certsGuest");
    if(g&&g.style.display!=="none")visEmptyOrbi(g,"idle");
  }catch(e){}
};
if(typeof pcRenderCourses==="function"){
  const _prcVis=pcRenderCourses;
  pcRenderCourses=async function(){
    await _prcVis();
    try{
      const box=document.getElementById("pcCourses");
      if(box&&box.querySelector("p")&&!box.querySelector("[data-pccourse]"))visEmptyOrbi(box,"idle");
    }catch(e){}
  };
}
/* catalogue no-results state gets Orbi too (checked on each render) */
const _reVis2=renderExps;
renderExps=function(){
  _reVis2();
  try{
    const em=document.getElementById("expEmpty");
    if(em&&em.style.display!=="none")visEmptyOrbi(em,"surprised");
  }catch(e){}
};

/* ---------- home welcome card ---------- */
function visWelcome(){
  try{
    const g=document.getElementById("orbiWelcomeGreet"),sub=document.getElementById("orbiWelcomeSub");
    if(!g)return;
    const hr=new Date().getHours();
    const greet=hr<12?T("صباح الخير","Good morning"):hr<17?T("نهارك سعيد","Good afternoon"):T("مساء الخير","Good evening");
    let name="";
    try{name=(typeof displayName==="function")?displayName():"";}catch(e){}
    if(!name){try{const a=(typeof curAccount==="function")?curAccount():null;if(a)name=(LANG==="en"?(a.nameEn||a.name):a.name)||"";}catch(e){}}
    g.textContent=T("أوربي","Orbi");const hg=document.getElementById("homeGreet");name=(name||"").trim().split(/\s+/)[0]||"";if(hg)hg.textContent=greet+(name?((LANG==="en"?", ":"، ")+name):"");
    if(sub)sub.textContent=T(I18N.welcome_sub[0],I18N.welcome_sub[1]);
    if(typeof orbiLookApply==="function")orbiLookApply();
  }catch(e){}
}

/* ---------- progress visualizations ---------- */
function visProgressPaint(){
  try{
    const card=document.getElementById("progIndex");if(!card)return;
    const host=card.closest(".card")||card.parentElement;if(!host)return;
    let wrap=document.getElementById("visProgWrap");
    if(!wrap){
      wrap=document.createElement("div");
      wrap.id="visProgWrap";
      wrap.innerHTML=`
      <div class="vis-prog-row">
        <div class="vis-ring" role="img" aria-label="${T("نسبة إتمام التجارب","Experiment completion")}">
          <svg width="92" height="92" viewBox="0 0 92 92">
            <circle class="vis-ringbg" cx="46" cy="46" r="38"/>
            <circle class="vis-ringfg" id="visRingFg" cx="46" cy="46" r="38"/>
          </svg>
          <div class="vis-ringtxt"><b id="visRingPct">٠٪</b><span id="visRingOf">${T("من التجارب","of experiments")}</span></div>
        </div>
        <div class="grow" style="min-width:0">
          <b id="visJourneyTitle">${T("رحلة مستواك","Your level journey")}</b>
          <div class="vis-journey" id="visJourney"></div>
          <p class="small" id="visJourneySub" style="margin-top:6px"></p>
        </div>
      </div>`;
      host.insertBefore(wrap,host.firstChild);
    }
    /* the wrap is built once, so repaint its two static labels on
       every paint or a language switch leaves them in the old tongue */
    const jt=document.getElementById("visJourneyTitle");
    if(jt)jt.textContent=T("رحلة مستواك","Your level journey");
    const ro=document.getElementById("visRingOf");
    if(ro)ro.textContent=T("من التجارب","of experiments");
    const total=(typeof CATALOG!=="undefined"&&CATALOG.length)?CATALOG.length:130;
    const doneN=(typeof S!=="undefined"&&S.done)?S.done.size:0;
    const pct=total?Math.round(100*doneN/total):0;
    const C=2*Math.PI*38,fg=document.getElementById("visRingFg");
    if(fg){
      fg.style.strokeDasharray=C.toFixed(1);
      const target=(C*(1-pct/100)).toFixed(1);
      const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if(reduced){fg.style.transition="none";fg.style.strokeDashoffset=target;}
      else{
        fg.style.strokeDashoffset=C.toFixed(1);
        requestAnimationFrame(()=>{requestAnimationFrame(()=>{fg.style.strokeDashoffset=target;});});
      }
    }
    const pe=document.getElementById("visRingPct");if(pe)pe.textContent=AR(pct)+(LANG==="en"?"%":"٪");
    const j=document.getElementById("visJourney"),js=document.getElementById("visJourneySub");
    if(j&&typeof RANKS!=="undefined"){
      const rk=(typeof rankOf==="function")?rankOf(S.xp):{cur:[RANKS[0][0],0],next:null};
      const curName=rk.cur[0];
      j.innerHTML=RANKS.map((r,i)=>{
        const nm=(LANG==="en"&&typeof RANK_EN!=="undefined")?RANK_EN[i]:r[0];
        const reached=S.xp>=r[0+1]||S.xp>=r[1];
        const isCur=nm===curName||r[0]===curName;
        return `<div class="vis-jseg${reached?" done":""}${isCur?" cur":""}"><i></i><span>${escHTML(nm)}</span></div>`;
      }).join("");
      if(js)js.textContent=rk.next
        ?T("مستواك الحالي: ","Your current level: ")+curName+T("، وباقي لك ",", with ")+AR(rk.next[1]-S.xp)+" XP"+T(" وتوصل "," to reach ")+rk.next[0]+"."
        :"";
      if(js&&!rk.next)js.textContent=T("مستواك الحالي: ","Your current level: ")+curName+T("، وهي أعلى مرتبة في المنصة، أحسنت!",", the highest rank on the platform, well done!");
    }
  }catch(e){}
}
const _rpVis=renderProgress;
renderProgress=function(){_rpVis();visProgressPaint();};

/* ---------- screen hooks ---------- */
const _ssVis=showScreen;
showScreen=function(id){
  _ssVis(id);
  if(id==="scr-exp")visExpSpecChip();
  if(id==="scr-home")visWelcome();
};
try{visWelcome();}catch(e){}
