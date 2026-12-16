
"use strict";
/* ================= LATEX MATH RENDERING (KaTeX + MathJax fallback) =================
   Every law is stored as LaTeX source in THEORY[n].fx and rendered by a real math
   engine into .formula[data-fx] boxes: in theories (AR/EN), the experiment intro,
   and the print/PDF sheet. No hand-drawn HTML/CSS fractions or radicals remain. */
let _mjState=0;
function texOf(el){const n=+el.getAttribute("data-fx");const th=(typeof THEORY!=="undefined")?THEORY[n]:null;return th?th.fx:null;}
/* Inline LaTeX spans (.fxl[data-tex]): used by Experiment 1's expanded study
   reference for the laws inside its prose and tables. Rendered by the same
   engine pass as the display formulas, in the theory screens AND in the
   #pdfStage sheet, so the downloaded PDF carries real typeset math too. */
function typesetInlineTex(root){
  const els=Array.from((root||document).querySelectorAll(".fxl[data-tex]:not([data-done])"));
  if(!els.length)return;
  if(window.katex){els.forEach(el=>{const tex=el.getAttribute("data-tex");try{katex.render(tex,el,{displayMode:false,throwOnError:false,strict:false});}catch(e){el.textContent=tex;}el.setAttribute("data-done","1");lawFit(el);});return;}
  els.forEach(el=>{el.textContent="\\("+el.getAttribute("data-tex")+"\\)";el.classList.add("mj-pending");el.setAttribute("data-done","1");lawFit(el);});
  if(window.MathJax&&MathJax.typesetPromise)mjTypeset();
}
/* A bench law (.lab-lawbox) is stored as ONE TeX string whose separate
   equations are joined by top-level \qquad (or ", \quad") separators.
   Rendered as a single nowrap line, a multi-equation law outgrew the
   bench header strip and hid behind an internal horizontal scroll.
   The law is first rendered exactly as it always was; fitLawbox then
   MEASURES it, and only a law that does not fit its strip is re-rendered
   as per-equation chunks (.law-eq) that wrap onto as many lines as the
   strip needs: a law that fits keeps its original single-line render
   untouched. The print/PDF stage keeps its fixed page width throughout. */
function lawFit(el){
  const box=el.closest?el.closest(".lab-lawbox"):null;
  if(box&&!el.closest("#pdfStage,#printSheet")){try{fitLawbox(box);}catch(e){}}
}
function renderLawChunks(fxl,tex){
  fxl.innerHTML="";
  splitLawTex(tex).forEach(p=>{
    const s=document.createElement("span");s.className="law-eq";
    if(window.katex){try{katex.render(p,s,{displayMode:false,throwOnError:false,strict:false});}catch(e){s.textContent=p;}}
    else{s.textContent="\\("+p+"\\)";s.classList.add("mj-pending");}
    fxl.appendChild(s);
  });
  if(!window.katex&&window.MathJax&&MathJax.typesetPromise)mjTypeset();
}
/* Split a law's TeX at top-level (brace-depth 0) equation separators:
   \qquad anywhere, and \quad only when it follows a comma (a bare \quad
   is spacing inside one equation, e.g. "B = 0 \quad (T < Tc)"). */
function splitLawTex(tex){
  const out=[];let depth=0,cur="";
  const push=()=>{const s=cur.replace(/(\\,|[\s,])+$/,"").trim();if(s)out.push(s);cur="";};
  for(let i=0;i<tex.length;i++){
    const ch=tex[i];
    if(ch==="{")depth++;else if(ch==="}")depth=Math.max(0,depth-1);
    if(depth===0&&ch==="\\"){
      if(tex.startsWith("\\qquad",i)){push();i+=6;continue;}
      if(tex.startsWith("\\quad",i)&&/,\s*$/.test(cur)){push();i+=4;continue;}
    }
    cur+=ch;
  }
  push();
  return out.length?out:[tex];
}
let _texQueue=[],_texBusy=false;
function typesetMath(root){
  try{typesetInlineTex(root);}catch(e){}
  const els=Array.from((root||document).querySelectorAll(".formula[data-fx]:not([data-done])"));
  if(!els.length)return;
  if(window.katex){
    /* Chunked rendering: the theory list alone holds 60 display formulas, and
       rendering them all in one synchronous pass blocks the main thread long
       enough to feel like a freeze on a phone. Six per frame keeps every
       interaction smooth while the page fills in progressively. */
    for(const el of els)if(!_texQueue.includes(el))_texQueue.push(el);
    if(_texBusy)return;_texBusy=true;
    const step=()=>{
      const batch=_texQueue.splice(0,6);
      for(const el of batch){
        if(el.getAttribute("data-done"))continue;
        /* per-formula containment: ANY failure in this one formula, reading
           its TeX, the KaTeX render, or the fit pass, degrades THIS formula
           to readable plain text and can never kill the batch, wedge the
           queue (_texBusy), or propagate into the screen's render */
        let tex=null;
        try{tex=texOf(el);}catch(e){el.setAttribute("data-done","1");continue;}
        if(tex==null){el.setAttribute("data-done","1");continue;}
        try{katex.render(tex,el,{displayMode:true,throwOnError:false,strict:false});}
        catch(e){el.textContent=tex;}
        el.setAttribute("data-done","1");
        try{fitFormula(el);}catch(e){}
      }
      if(_texQueue.length){if(window.requestAnimationFrame)requestAnimationFrame(step);else setTimeout(step,16);}
      else _texBusy=false;
    };
    step();
    return;
  }
  els.forEach(el=>{let tex=null;try{tex=texOf(el);}catch(e){el.setAttribute("data-done","1");return;}
    if(tex==null){el.setAttribute("data-done","1");return;}
    el.textContent="\\["+tex+"\\]";el.classList.add("mj-pending");});
  if(window.MathJax&&MathJax.typesetPromise){mjTypeset();}
  else if(_mjState===0){_mjState=1;
    window.MathJax={tex:{inlineMath:[["\\(","\\)"]],displayMath:[["\\[","\\]"]]},svg:{fontCache:"global"}};
    const sc=document.createElement("script");sc.src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js";sc.async=true;
    sc.onload=()=>mjTypeset();
    document.head.appendChild(sc);}
}
function mjTypeset(){
  if(!(window.MathJax&&MathJax.typesetPromise))return;
  const pend=Array.from(document.querySelectorAll(".mj-pending"));
  if(!pend.length)return;
  MathJax.typesetPromise(pend).then(()=>{pend.forEach(el=>{el.setAttribute("data-done","1");el.classList.remove("mj-pending");fitFormula(el);});try{fitAllFormulas();}catch(e){}}).catch(()=>{});
}
let _tsT=null;
function queueTypeset(){if(_tsT)clearTimeout(_tsT);_tsT=setTimeout(()=>typesetMath(document),60);}

/* ================= renderAll (used by enterApp after sign-in) ================= */
function renderAll(){
  try{renderHome();}catch(e){}
  try{renderExps();}catch(e){}
  try{const q=document.getElementById("thSearch");renderTheory(q?q.value.trim():"");}catch(e){}
  try{renderRank();}catch(e){}
  try{refreshAccountUI();}catch(e){}
  try{if(typeof renderOwnerBits==="function")renderOwnerBits();}catch(e){}
  queueTypeset();
}


const ADMIN={hidden:new Set(),announcement:""};
function escHTML(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
