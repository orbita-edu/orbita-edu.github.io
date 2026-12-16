
"use strict";
/* ================= THEORY PDF: REAL in-app generation (html2canvas + jsPDF) =================
   Replaces the old print-sheet flow entirely: NO print dialog, NO window.print.
   Pressing any theory PDF button now stages the theory off-screen EXACTLY as it
   is rendered in the app, the same theoryBlock HTML the screens show, with the
   laws typeset by the app's own KaTeX engine, the SVG diagrams and the theory
   photos in place, Arabic RTL or English LTR to match the current language, captures it experiment by experiment, and writes a paginated A4 PDF that
   downloads directly. If the generator library could not be loaded (offline),
   the student gets an honest message instead of a dead button. */
(function(){
  let busy=false,toastTimer=null;
  /* SELF-CONTAINED AT CLICK TIME: the two generator components (html2canvas
     + jsPDF) are preloaded HERE, in the background, once the app has booted
     and the main thread is idle, never first fetched when the button is
     pressed (generate() still awaits them behind its preparing toast, so a
     very early click simply waits). The page's html2pdf bundle does not
     expose the html2canvas / jspdf globals this generator calls, which is
     why pressing the button used to fail outright; the standalone builds
     are pulled in once, and generation then runs entirely from what is
     already loaded: the theory HTML, the app's own KaTeX and the local
     theory photos. */
  let libsReady=null;
  function ensureLibs(){
    if(libsReady)return libsReady;
    libsReady=new Promise(res=>{
      const ok=()=>!!(window.html2canvas&&window.jspdf&&window.jspdf.jsPDF);
      if(ok())return res(true);
      let pending=0,done=false;
      const fin=()=>{if(!done&&pending<=0){done=true;res(ok());}};
      const add=(src,have)=>{if(have())return;pending++;const s=document.createElement("script");s.src=src;s.async=true;s.onload=()=>{pending--;fin();};s.onerror=()=>{pending--;fin();};document.head.appendChild(s);};
      add("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",()=>!!window.html2canvas);
      add("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",()=>!!(window.jspdf&&window.jspdf.jsPDF));
      if(!pending)fin();
      setTimeout(()=>{if(!done){done=true;res(ok());}},15000);
    });
    return libsReady;
  }
  /* DEFERRED PRELOAD: the ~1MB of generator libraries is NOT fetched at
     script parse any more: boot resources (fonts, KaTeX, the app itself)
     win. The preload is scheduled once the window has loaded and the main
     thread is idle (requestIdleCallback, with a ~3.5s setTimeout fallback),
     so by the time anyone presses a PDF button the libraries are almost
     always already here; and generate() still awaits ensureLibs() behind
     its "preparing" toast, so click-time behaviour is unchanged. */
  (function deferLibPreload(){
    let kicked=false;
    const kick=()=>{if(kicked)return;kicked=true;try{ensureLibs();}catch(e){}};
    const idle=()=>{if("requestIdleCallback" in window)window.requestIdleCallback(kick,{timeout:4000});else setTimeout(kick,3500);};
    if(document.readyState==="complete")idle();
    else window.addEventListener("load",idle,{once:true});
  })();
  /* ONE-SHOT TOASTS: the root fix for the stuck PDF toast.
     The old mechanism reused one persistent DOM element and trusted a single
     wall-clock setTimeout to hide it: in a backgrounded or frozen webview
     that timer is throttled or never fires, the element kept its .show class
     (and its text, in the language of its moment) forever, and nothing ever
     re-checked it: so the "downloaded" toast outlived navigation, guest
     expiry and language switches. Now:
       • every toast renders ONCE into a FRESH element, and dismissal REMOVES
         the element from the DOM, there is no persistent node to resurrect;
       • dismissal is driven by FOREGROUND time: a watchdog banks only the
         milliseconds the page is actually visible (visibilitychange banks /
         resumes the clock), so a toast always dies within a few seconds of
         foreground time however long the page sat in the background, with
         a wall-clock hard cap behind it, so no environment can keep it
         alive for minutes;
       • navigation, sign-out, guest expiry and language switches all funnel
         into __clearToasts (showScreen + applyLang hooks), which removes the
         element outright: a toast can never be re-rendered by a re-render. */
  let toastEl=null,toastWatch=null,toastBank=0,toastSince=0,toastLimit=3600,toastBorn=0,toastCap=9000;
  function toastFgNow(){return toastBank+((toastSince&&document.visibilityState==="visible")?performance.now()-toastSince:0);}
  function toastDismiss(){
    if(toastWatch){clearInterval(toastWatch);toastWatch=null;}
    if(toastEl){try{toastEl.remove();}catch(e){if(toastEl.parentNode)toastEl.parentNode.removeChild(toastEl);}toastEl=null;}
    toastBank=0;toastSince=0;toastBorn=0;
  }
  /* Dismissal has TWO clocks and fires on whichever matures first: the
     foreground clock (a few seconds of actually-visible time, background
     time never counts toward it), and a wall-clock hard cap checked by the
     same watchdog, so that in any environment whose visibility reporting
     or timer throttling cannot be trusted (a frozen or occluded webview
     that reports itself hidden while on screen) the toast still dies
     within seconds and can NEVER stick for minutes. Any real interaction
     with the page re-checks both clocks immediately. */
  function toastTick(){
    if(!toastEl){toastDismiss();return;}
    if(toastFgNow()>=toastLimit)toastDismiss();
    else if(toastBorn&&performance.now()-toastBorn>=toastCap)toastDismiss();
  }
  document.addEventListener("visibilitychange",()=>{
    if(!toastEl)return;
    if(document.visibilityState==="visible"){toastSince=performance.now();toastTick();}
    else{if(toastSince)toastBank+=performance.now()-toastSince;toastSince=0;}
  });
  document.addEventListener("pointerdown",()=>{if(toastEl)toastTick();},true);
  document.addEventListener("keydown",()=>{if(toastEl)toastTick();},true);
  function toast(msg,sticky){
    toastDismiss();
    const t=document.createElement("div");t.id="pdfToast";t.textContent=msg;document.body.appendChild(t);
    t.classList.add("show");
    toastEl=t;toastBank=0;toastSince=document.visibilityState==="visible"?performance.now():0;toastBorn=performance.now();
    /* a result toast lives a few seconds of foreground time; a "sticky"
       progress toast is refreshed by each progress update while generation
       runs and still carries a hard foreground cap */
    toastLimit=sticky?30000:3600;
    toastCap=sticky?60000:9000;
    toastWatch=setInterval(toastTick,200);
  }
  /* All of the app's toasts (PDF, streak/tier, guest notice) clear together.
     Hooked into showScreen below: so every screen change clears them, and
     sign-out and guest expiry (both land on the login screen) clear them
     too: and into applyLang, so a toast written in one language never
     lingers on screen after the language flips. */
  window.__clearToasts=function(){
    toastDismiss();
    ["streakToast","guestToast"].forEach(id=>{const el=document.getElementById(id);if(el)el.classList.remove("show");});
    try{if(typeof _streakToastTimer!=="undefined"&&_streakToastTimer){clearTimeout(_streakToastTimer);_streakToastTimer=null;}}catch(e){}
    if(toastTimer){clearTimeout(toastTimer);toastTimer=null;}
  };
  const _ssToast=showScreen;
  showScreen=function(id){try{window.__clearToasts();}catch(e){}_ssToast(id);};
  function stageEl(){
    let st=document.getElementById("pdfStage");
    if(!st){st=document.createElement("div");st.id="pdfStage";document.body.appendChild(st);}
    return st;
  }
  function sectionHTML(e){
    return `<section class="pdf-exp"><h2>${T("تجربة ","Experiment ")}${e.n}: ${LANG==="en"?(EN_T[e.n]||e.t):e.t} (${LVL[e.lvl]} - ${LANG==="en"?(LAB_EN[e.lab]||e.lab):e.lab})</h2><p><b>${T("الهدف:","Goal:")}</b> ${LANG==="en"?(EN_G[e.n]||e.goal):e.goal}</p>${(window.__theoryBlockRaw||theoryBlock)(e,false)}<p><b>${T("مواضيع النظرية:","Theory topics:")}</b> ${e.theory.map(topicL).join(LANG==="en"?", ":"، ")}</p></section>`;
  }
  /* ---------- FIGURE FIDELITY: SVG→IMG + IMAGE SETTLING ----------
     Root cause of the mangled/blank theory PDFs: html2canvas re-renders
     inline SVG itself and gets complex figures wrong (the SI-prefix
     ladder collapsed to one step with jumbled labels), and photos /
     figures whose laid-out height at MEASURE time differed from their
     height at CAPTURE time shifted every planned slice (a fully blank
     page in Exp 51, a ~55% white gap in Exp 30). The fix makes the
     capture render exactly what the browser renders, and makes layout,
     measurement and capture all describe the same settled document:
       • every inline <svg> in the stage is replaced by an <img> of the
         SAME svg serialized and rendered by the browser's own engine;
       • every image (photos + converted SVGs) is fully settled, loaded AND decoded: before anything is measured or captured;
       • generate() measures each section only AFTER its capture (see
         there), and a blank-page guard drops any all-white slice. */
  function svgToImages(st){
    Array.from(st.querySelectorAll("svg")).forEach(svg=>{
      try{
        const w=svg.clientWidth||0,h=svg.clientHeight||0;
        let vbW=0,vbH=0;
        try{const vb=svg.viewBox&&svg.viewBox.baseVal;if(vb&&vb.width>0&&vb.height>0){vbW=vb.width;vbH=vb.height;}}catch(e){}
        const W=Math.round(w||vbW);
        const H=Math.round(h||(W&&vbW?W*vbH/vbW:vbH));
        /* CSS variables (fill="var(--amber)", style="fill:var(--teal)")
           mean nothing inside a standalone SVG image, the shapes would
           fall back to black. Bake each element's RESOLVED fill / stroke /
           colour (read from the live computed style) into the clone
           before serializing, and pin the app's font stack on the root
           so figure text keeps its face. */
        const clone=svg.cloneNode(true);
        const srcEls=[svg].concat(Array.from(svg.querySelectorAll("*")));
        const dstEls=[clone].concat(Array.from(clone.querySelectorAll("*")));
        srcEls.forEach((el,idx)=>{
          const dst=dstEls[idx];if(!dst||!el.getAttribute)return;
          try{
            const cs=getComputedStyle(el);
            ["fill","stroke"].forEach(prop=>{
              const v=el.getAttribute(prop);
              if(v&&v.indexOf("var(")>=0)dst.setAttribute(prop,cs.getPropertyValue(prop));
            });
            const stl=el.getAttribute("style");
            if(stl&&stl.indexOf("var(")>=0){
              const out=stl.split(";").map(decl=>{
                const ci=decl.indexOf(":");
                if(ci<0)return decl;
                const prop=decl.slice(0,ci).trim(),val=decl.slice(ci+1);
                if(val.indexOf("var(")>=0&&(prop==="fill"||prop==="stroke"||prop==="color"||prop==="stop-color"||prop==="flood-color"||prop==="lighting-color"))return prop+":"+cs.getPropertyValue(prop);
                return decl;
              }).join(";");
              dst.setAttribute("style",out);
            }
          }catch(e){}
        });
        if(!clone.getAttribute("xmlns"))clone.setAttribute("xmlns","http://www.w3.org/2000/svg");
        if(W>0)clone.setAttribute("width",W);
        if(H>0)clone.setAttribute("height",H);
        try{clone.style.fontFamily=getComputedStyle(svg).fontFamily;}catch(e){}
        const str=new XMLSerializer().serializeToString(clone);
        const img=document.createElement("img");
        img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(str);
        if(W>0){img.setAttribute("width",W);img.style.width=W+"px";}
        if(H>0){img.setAttribute("height",H);img.style.height=H+"px";}
        if(svg.getAttribute("class"))img.setAttribute("class",svg.getAttribute("class"));
        img.alt=svg.getAttribute("aria-label")||"";
        svg.parentNode.replaceChild(img,svg);
      }catch(e){/* serialization failed: leave this svg as-is */}
    });
  }
  /* IMAGE SETTLING: force every staged image eager, then await its
     decode() (per-image ~4s timeout; one overall cap so generation can
     never hang). An image that errors or still has naturalWidth 0 after
     settling is broken: hide its closest figure, exactly what the app's
     own onerror does: so it occupies no space in the layout that gets
     measured and captured. */
  function settleImages(st){
    const imgs=Array.from(st.querySelectorAll("img"));
    if(!imgs.length)return Promise.resolve();
    const one=im=>new Promise(res=>{
      try{im.loading="eager";im.removeAttribute("loading");}catch(e){}
      let done=false;
      const fin=()=>{
        if(done)return;done=true;
        if(!im.naturalWidth){
          const f=im.closest?im.closest("figure"):null;
          if(f)f.style.display="none";else im.style.display="none";
        }
        res();
      };
      const to=setTimeout(fin,4000);
      const wrap=()=>{clearTimeout(to);fin();};
      if(im.decode){try{im.decode().then(wrap,wrap);}catch(e){wrap();}}
      else if(im.complete)wrap();
      else{im.addEventListener("load",wrap,{once:true});im.addEventListener("error",wrap,{once:true});}
    });
    return Promise.race([
      Promise.all(imgs.map(one)),
      new Promise(r=>setTimeout(r,30000))
    ]);
  }
  /* BLANK-PAGE GUARD: sample a slice canvas (downscaled to ~40px wide)
     and report whether at least 99.5% of the sampled pixels are white.
     Any all-white slice is dropped by the slicing loop, so no fully
     blank page can ship whatever else drifts. Sampling failures count
     as NOT blank: a real page is never dropped on a technicality. */
  let blankScratch=null;
  function sliceIsBlank(c2){
    try{
      if(!blankScratch)blankScratch=document.createElement("canvas");
      const sw=40,sh=Math.max(1,Math.round(40*c2.height/Math.max(1,c2.width)));
      blankScratch.width=sw;blankScratch.height=sh;
      const bx=blankScratch.getContext("2d");
      bx.fillStyle="#ffffff";bx.fillRect(0,0,sw,sh);
      bx.drawImage(c2,0,0,sw,sh);
      const d=bx.getImageData(0,0,sw,sh).data;
      let total=0,white=0;
      for(let p=0;p<d.length;p+=4){
        total++;
        if(d[p]>=250&&d[p+1]>=250&&d[p+2]>=250)white++;
      }
      return total>0&&(white/total)>=0.995;
    }catch(e){return false;}
  }
  /* ---------- SMART PAGINATION ----------
     Page breaks are chosen from the staged section's BLOCK boundaries,
     never at blind fixed intervals: the old slicer cut text lines, KaTeX
     formulas, figures and tables in half whenever a fixed interval happened
     to land inside them. Here the section's block-level children (headings,
     paragraphs, .formula boxes, .thfig/.thimg figures, table.tt tables,
     .thlaw lines, list containers) are measured in DOM pixels from the
     same settled layout the capture just rendered (generate() reads them
     AFTER the section's capture completes), converted to canvas pixels
     with the capture ratio, and
     pages are packed greedily: a block that fits on one page is never split
    , the break goes BEFORE it; only a block taller than a whole page is
     sliced internally, at the page limit, as a last resort. A page also
     never ENDS on a heading (h2/h3/.thlaw): such a heading moves to the
     next page with the block it introduces.
     PARAGRAPH SPLITTING: one refinement on top of that, when a PLAIN TEXT
     block (a <p> or a ul/ol list container of text, never .formula,
     .thfig/.thimg, table.tt, headings or .thlaw) does not fit in the
     current page's remaining space, it MAY be split at a whole-line
     boundary so the page is filled instead of ending with a large white
     gap. The cut is snapped to the block's top + k whole line heights
     (line height read from the staged computed style), so it always lands
     in the gap between two text lines, never through glyphs. Widow/orphan
     control: a split is allowed only when at least 3 lines stay on the
     current page AND at least 3 lines move to the next; otherwise the
     whole block is pushed, exactly as before. */
  const PDF_BLOCK_SEL="h1,h2,h3,p,.formula,.thfig,.thimg,table.tt,.thlaw,ul,ol,figure,blockquote";
  const PDF_HEAD_SEL="h2,h3,.thlaw";
  const PDF_KEEP_SEL=".formula,.thfig,.thimg,table.tt,.thlaw";
  function pdfBlocks(sec){
    const sr=sec.getBoundingClientRect(),out=[];
    const els=Array.from(sec.querySelectorAll(PDF_BLOCK_SEL)).filter(el=>{
      /* top-level blocks only: a block nested inside another listed block
         (e.g. a <p> inside a figure) must not be double-counted */
      let p=el.parentElement;
      while(p&&p!==sec){if(p.matches&&p.matches(PDF_BLOCK_SEL))return false;p=p.parentElement;}
      return true;
    });
    els.forEach(el=>{
      const r=el.getBoundingClientRect();
      /* splittable = plain text only: a <p> or a list container of text,
         excluding every keep-together class and every heading; its line
         height comes from the staged computed style (DOM px here, later
         converted with the same ratio as the block offsets) */
      const tag=el.tagName;
      const text=(tag==="P"||tag==="UL"||tag==="OL")&&!(el.matches&&el.matches(PDF_KEEP_SEL))&&!(el.matches&&el.matches(PDF_HEAD_SEL));
      let lineH=0;
      if(text){
        try{
          const cs=getComputedStyle(el);
          lineH=parseFloat(cs.lineHeight);
          if(!(lineH>0))lineH=parseFloat(cs.fontSize)*1.2;
        }catch(e){}
      }
      out.push({top:r.top-sr.top,bottom:r.bottom-sr.top,head:!!(el.matches&&el.matches(PDF_HEAD_SEL)),text:!!text,lineH:(lineH>0?lineH:0)});
    });
    out.sort((a,b)=>a.top-b.top);
    return out;
  }
  /* greedy packing over block boundaries → array of {y,h} canvas-pixel
     slices that tile [0,totalPx] exactly. Pure function of
     (blocks,totalPx,pagePx): blocks carry canvas-pixel
     {top,bottom,head,text,lineH}: so it can be reasoned about and tested
     on its own. Invariants: every slice boundary either is 0/totalPx, a
     block's top edge, a whole-line offset inside a splittable plain-text
     block (paragraph splitting, widow/orphan-guarded), or (only for a
     block taller than a whole page) a page-limit cut inside that block; a
     page never ENDS on a heading block when the next block starts a new
     page (trailing headings are pulled forward with their content).
     `cont` tracks, per block index, how much of that block an earlier
     paragraph split already placed on previous pages: the block's
     effective top for fit tests is then its continuation point, so a
     split block is never re-split from its original top. */
  function planPages(blocks,totalPx,pagePx){
    const cuts=[0];let pageStart=0,i=0;const cont={};
    while(i<blocks.length){
      const b=blocks[i],bh=b.bottom-b.top,effTop=(cont[i]!=null?cont[i]:b.top);
      if(bh>pagePx){
        /* a single PLAIN-TEXT block taller than a full page is still
           split only at whole-line boundaries: fill the current page
           first when the widow/orphan rule allows, then slice the rest
           one page of whole lines at a time, keeping at least 3 lines
           for the final piece */
        if(b.text&&b.lineH>0){
          const lh=b.lineH;
          if(effTop>pageStart){
            const totalLines=Math.max(1,Math.round((b.bottom-effTop)/lh));
            const fitLines=Math.floor((pageStart+pagePx-effTop)/lh);
            if(fitLines>=3&&(totalLines-fitLines)>=3){
              const splitCut=effTop+fitLines*lh;
              if(splitCut>pageStart&&splitCut<b.bottom){cuts.push(splitCut);pageStart=splitCut;cont[i]=splitCut;continue;}
            }
            let cut=b.top,j=i-1;
            while(j>=0&&blocks[j].head&&blocks[j].top>pageStart){cut=blocks[j].top;j--;}
            if(cut>pageStart&&cut<b.top){cuts.push(cut);pageStart=cut;}
            if(b.top>pageStart){cuts.push(b.top);pageStart=b.top;}
          }
          let pos=(cont[i]!=null?cont[i]:b.top);
          while(b.bottom-pos>pagePx){
            let n=Math.floor(pagePx/lh);
            const leftAfter=Math.round((b.bottom-pos-n*lh)/lh);
            if(leftAfter>0&&leftAfter<3)n-=(3-leftAfter);
            if(n<1)break;
            pos+=n*lh;
            if(pos>=b.bottom)break;
            cuts.push(pos);pageStart=pos;
          }
          i++;continue;
        }
        /* a single block taller than a full page: close the current page
           before it: pulling trailing headings forward first, exactly as
           for a fitting block: then slice the block itself at page
           limits (last resort: the only mid-block cuts this planner
           ever makes) */
        if(b.top>pageStart){
          let cut=b.top,j=i-1;
          while(j>=0&&blocks[j].head&&blocks[j].top>pageStart){cut=blocks[j].top;j--;}
          if(cut>pageStart&&cut<b.top){cuts.push(cut);pageStart=cut;}
          if(b.top>pageStart){cuts.push(b.top);pageStart=b.top;}
        }
        let pos=b.top+pagePx;
        while(pos<b.bottom){cuts.push(pos);pageStart=pos;pos+=pagePx;}
        i++;continue;
      }
      if(b.bottom-pageStart<=pagePx){i++;continue;}
      /* PARAGRAPH SPLIT: a plain-text block that starts on this page but
         does not fit whole may be split at a whole-line boundary: place
         as many whole lines as fit in the remaining space and continue
         the block on the next page. Allowed only with at least 3 lines
         staying AND at least 3 lines moving (widow/orphan control);
         the cut snaps to effTop + k*lineH, so it lands in the line gap
         between text lines, never through glyphs or inside a line. */
      if(b.text&&b.lineH>0&&effTop>=pageStart){
        const lh=b.lineH;
        const totalLines=Math.max(1,Math.round((b.bottom-effTop)/lh));
        const fitLines=Math.floor((pageStart+pagePx-effTop)/lh);
        if(fitLines>=3&&(totalLines-fitLines)>=3){
          const splitCut=effTop+fitLines*lh;
          if(splitCut>pageStart&&splitCut<b.bottom){
            cuts.push(splitCut);pageStart=splitCut;cont[i]=splitCut;
            /* i is NOT advanced: the block's remainder is re-tested
               against the fresh page from its continuation point */
            continue;
          }
        }
      }
      /* the block does not fit in the rest of this page (and may not be
         split): break BEFORE it, pulling any trailing heading blocks of
         the current page forward so no page ends on a stranded heading */
      let cut=b.top,j=i-1;
      while(j>=0&&blocks[j].head&&blocks[j].top>pageStart){cut=blocks[j].top;j--;}
      if(cut<=pageStart)cut=b.top;
      cuts.push(cut);pageStart=cut;
      /* i is NOT advanced: the block is re-tested against the fresh page
         (it always fits there alone, since bh<=pagePx and each cut
         strictly advances pageStart, so the loop terminates) */
    }
    const pages=[];
    for(let k=0;k<cuts.length;k++){
      let s=cuts[k];const e=(k+1<cuts.length)?cuts[k+1]:totalPx;
      /* a segment can overshoot the page capacity by the inter-block
         margins accumulated after its last fitting block (or by trailing
         section padding): cap every slice at pagePx. The cap point always
         lands in blank margin/padding: every block inside the segment
         was fit-tested to END by s+pagePx, never inside a block. */
      while(e-s>pagePx){pages.push({y:s,h:pagePx});s+=pagePx;}
      if(e>s)pages.push({y:s,h:e-s});
    }
    if(!pages.length)pages.push({y:0,h:totalPx});
    return pages;
  }
  /* ---------- PAGE FOOTER (Arabic-shaped, drawn as an image) ----------
     jsPDF's own text cannot shape Arabic, so the footer line is rendered
     by the BROWSER into a tiny transparent canvas (correct shaping and
     RTL) and stamped as an image into the bottom margin of every content
     page: one tiny canvas per page, because the page number differs. */
  function footerImage(x,total){
    const txt=LANG==="en"
      ?("Orbita: Page "+x+" of "+total)
      :("أوربيتا: صفحة "+x+" من "+total);
    const c=document.createElement("canvas");c.width=1200;c.height=48;
    const cx=c.getContext("2d");
    cx.clearRect(0,0,c.width,c.height);
    cx.font="600 26px 'IBM Plex Sans Arabic',system-ui,sans-serif";
    cx.fillStyle="#7a8580";
    cx.textBaseline="middle";
    if(LANG==="en"){cx.direction="ltr";cx.textAlign="left";cx.fillText(txt,2,26);}
    else{cx.direction="rtl";cx.textAlign="right";cx.fillText(txt,c.width-2,26);}
    return c.toDataURL("image/png");
  }
  async function generate(list){
    if(busy){toast(T("جارٍ تجهيز ملف PDF آخر، انتظر لحظات.","Another PDF is still being prepared, please wait a moment."));return;}
    /* everything generation needs was preloaded in the background once
       the app had booted and gone idle (see the deferred ensureLibs
       preload below its definition); a failure here is a local
       preparation failure, never the student's connection: say so
       honestly and do not blame the network */
    /* honest loading state from the first tap: the preparing toast and
       the disabled buttons cover the library wait too, not only the
       capture, so a slow or blocked CDN never reads as a dead button */
    busy=true;
    const btns=Array.from(document.querySelectorAll("[data-print],#printAllBtn,#expTheoryBtn"));
    btns.forEach(b=>{b.disabled=true;b.style.opacity=.55;});
    toast(T("جارٍ تجهيز ملف PDF…","Preparing your PDF…"),true);
    const libsOk=await ensureLibs();
    if(!libsOk){
      busy=false;
      btns.forEach(b=>{b.disabled=false;b.style.opacity=1;});
      /* a failed load must not poison the session: clear the cached
         promise so the next tap retries the fetch (connection back) */
      libsReady=null;
      toast(T("تعذّر تجهيز مكوّنات إنشاء ملف PDF دلوقتي، راجع اتصالك وحاول مرة أخرى.","The PDF components could not be prepared right now, check your connection and try again."));
      return;
    }
    try{
      toast(T("جارٍ تجهيز ملف PDF…","Preparing your PDF…"),true);
      const st=stageEl();
      st.setAttribute("dir",LANG==="en"?"ltr":"rtl");
      /* ALL-EXPERIMENTS COVER: a designed first section sized (via the
         .pdf-cover CSS) so its canvas is exactly one page tall, lab name,
         document title, the descriptive subtitle, a champagne rule, the
         experiments/levels line and the generation date, all centred. */
      const coverDate=new Date().toLocaleDateString(LANG==="en"?"en-GB":"ar-EG",{year:"numeric",month:"long",day:"numeric"});
      const titleSec=list.length>1?`<section class="pdf-exp"><div class="pdf-cover"><p class="cv-lab">${T("أوربيتا","Orbita")}</p>${LANG==="en"?"":`<p class="cv-lab-en">Orbita</p>`}<div class="cv-rule"></div><p class="cv-title">${T("النظرية والقوانين","Theory & Laws")}</p><p class="cv-sub">${T("النظرية الكاملة لكل التجارب: الفكرة، واشتقاق القانون، وصيغته الرياضية، ورموزه وحدوده، ومثال محلول، وربط كل قانون بتجربته.","The complete theory for every experiment: the idea, the derivation of the law, its mathematical form, its symbols and limits, a worked example, and how each law links to its experiment.")}</p><p class="cv-meta">${T("تجارب المختبر كلها · ٣ مستويات","all the laboratory experiments · 3 levels")}</p><p class="cv-date">${coverDate}</p></div></section>`:"";
      st.innerHTML=titleSec+list.map(sectionHTML).join("");
      /* FIGURE FIDELITY, step 1+2 (see the helpers above): convert every
         inline SVG into a browser-rendered image, then settle EVERY
         image in the stage before typesetting, measuring or capturing
         anything: so the layout that gets planned is the layout that
         gets photographed. */
      svgToImages(st);
      await settleImages(st);
      try{typesetMath(st);}catch(e){}
      await new Promise(r=>setTimeout(r,150));
      const doc=new window.jspdf.jsPDF({unit:"mm",format:"a4",orientation:"portrait",compress:true});
      const M=12,PW=210-2*M,PH=297-2*M;
      const secs=Array.from(st.querySelectorAll(".pdf-exp"));
      const hasCover=list.length>1;
      let first=true;
      for(let i=0;i<secs.length;i++){
        if(secs.length>1)toast(T("جارٍ تجهيز ملف PDF… ","Preparing your PDF… ")+(i+1)+" / "+secs.length,true);
        const isCover=hasCover&&i===0;
        /* CAPTURE RESOLUTION: a single-experiment file keeps the full
           scale 2 / JPEG 0.96 quality; a multi-section file (the whole
           theory, dozens of sections) captures at scale 1.5 / JPEG 0.92, a large speed win for a difference that is not noticeable when
           reading. The page footer is stamped later in PDF (mm) space,
           not canvas space, so it is unaffected by the capture scale. */
        const capScale=list.length>1?1.5:2;
        const jpegQ=list.length>1?0.92:0.96;
        const canvas=await html2canvas(secs[i],{scale:capScale,backgroundColor:"#ffffff",useCORS:true,logging:false});
        /* MEASURE AFTER CAPTURE (figure-fidelity step 3): the section's
           blocks and height are read only NOW, from the same settled DOM
           the capture just rendered: the section is still fully
           populated at this point and is cleared only after slicing
           below. Measuring before capture let the layout drift (images
           still settling between the two moments), so the ratio mixed
           two different layouts and planned slices landed on empty
           canvas. Both numbers now describe one and the same moment. */
        const domBlocks=isCover?[]:pdfBlocks(secs[i]);
        const domH=secs[i].offsetHeight||1;
        const pagePx=Math.max(200,Math.floor(canvas.width*PH/PW));
        const ratio=canvas.height/domH;
        const blocks=domBlocks.map(b=>({top:Math.round(b.top*ratio),bottom:Math.round(b.bottom*ratio),head:b.head,text:!!b.text,lineH:Math.max(1,Math.round((b.lineH||0)*ratio))})).filter(b=>b.bottom>b.top);
        const slices=isCover?[{y:0,h:Math.min(canvas.height,pagePx)}]:planPages(blocks,canvas.height,pagePx);
        for(let s=0;s<slices.length;s++){
          const y=slices[s].y,h=slices[s].h;
          const c2=document.createElement("canvas");c2.width=canvas.width;c2.height=h;
          const cx=c2.getContext("2d");cx.fillStyle="#ffffff";cx.fillRect(0,0,c2.width,h);cx.drawImage(canvas,0,-y);
          /* BLANK-PAGE GUARD (figure-fidelity step 4): an all-white
             slice never becomes a page, the final guarantee that no
             fully blank page ships, whatever the cause. The cover slice
             is exempt. Footer numbering is computed afterwards from
             doc.getNumberOfPages(), so skipped pages stay consistent. */
          if(!isCover&&sliceIsBlank(c2))continue;
          if(!first)doc.addPage();first=false;
          doc.addImage(c2.toDataURL("image/jpeg",jpegQ),"JPEG",M,M,PW,h*PW/canvas.width);
        }
        secs[i].innerHTML="";
      }
      /* PAGE FOOTERS: stamped only now that every page exists and the
         total is known; the cover page (page 1 of the all-experiments
         file) carries none. Each footer is a browser-rendered image so
         the Arabic line is shaped correctly; placed inside the bottom
         12mm margin, toward the reading-start side (right in RTL, left
         in LTR). Page numbers count CONTENT pages from 1. */
      const totalPages=doc.getNumberOfPages();
      const contentTotal=totalPages-(hasCover?1:0);
      const fw=110,fh=110*48/1200;
      for(let p=1;p<=totalPages;p++){
        if(hasCover&&p===1)continue;
        doc.setPage(p);
        const img=footerImage(p-(hasCover?1:0),contentTotal);
        const fx=LANG==="en"?M:(210-M-fw);
        doc.addImage(img,"PNG",fx,297-9,fw,fh);
      }
      doc.save(list.length===1?("orbita-theory-experiment-"+list[0].n+".pdf"):"orbita-theory-all.pdf");
      toast(T("تم تنزيل ملف PDF ✓، هتلاقيه في تنزيلات جهازك.","Your PDF has been downloaded ✓, you will find it in your device's downloads."));
    }catch(err){
      if(window.console)console.warn("PDF generation failed:",err);
      toast(T("حدثت مشكلة أثناء توليد ملف PDF، حاول مرة أخرى، ولو تكرّرت جرّب تنزيل تجربة واحدة بدل الكل.","Something went wrong while generating the PDF, please try again; if it repeats, try downloading a single experiment instead of all."));
    }finally{
      busy=false;
      btns.forEach(b=>{b.disabled=false;b.style.opacity=1;});
      const st=document.getElementById("pdfStage");if(st)st.innerHTML="";
    }
  }
  openPrint=function(list){generate(list);};
})();
