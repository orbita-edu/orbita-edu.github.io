
"use strict";
/* Shared scatter-plot helper (labPlot12), split from s057.js where it
   sat ahead of the Batch 12 benches; the bench engine and many
   benches call it, so it loads with the first experiment. */
function labPlot12(pts,o){
  const W=360,H=300,ml=54,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let mnx=Infinity,mxx=-Infinity,mny=Infinity,mxy=-Infinity;
  pts.forEach(p=>{mnx=Math.min(mnx,p.x);mxx=Math.max(mxx,p.x);mny=Math.min(mny,p.y);mxy=Math.max(mxy,p.y);});
  const xMin=o.xMin!=null?o.xMin:(o.zeroX?0:mnx), yMin=o.yMin!=null?o.yMin:(o.zeroY?0:mny);
  const xMax=o.xMax!=null?o.xMax:Math.max(xMin+1,Math.ceil(mxx*1.15*2)/2), yMax=o.yMax!=null?o.yMax:Math.max(yMin+1,Math.ceil(mxy*1.15*2)/2);
  const X=v=>ml+(v-xMin)/(xMax-xMin)*pw, Y=v=>mt+ph-(v-yMin)/(yMax-yMin)*ph;
  const xf=o.xFmt||(v=>v.toFixed(1)), yf=o.yFmt||(v=>v.toFixed(1));
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMin+(xMax-xMin)*i/4, yv=yMin+(yMax-yMin)*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xf(xv)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yf(yv)}</text>`;
  }
  let inner="";
  if(o.fit){const fs=fitClipSeg(X(xMin),Y(o.fit.inter+o.fit.slope*xMin),X(xMax),Y(o.fit.inter+o.fit.slope*xMax),ml,mt,pw,ph);inner+=`<line class="lab-fit" x1="${fs[0].toFixed(1)}" y1="${fs[1].toFixed(1)}" x2="${fs[2].toFixed(1)}" y2="${fs[3].toFixed(1)}"/>`;}
  /* fitted model curve (resonance peak, decay, characteristic):
     the bench passes sampled points of its own fitted model, so
     the graph shows the curve the extraction actually fitted,
     clipped to the plot area like every other element. */
  if(o.curve&&o.curve.length>1)inner+=`<polyline class="lab-fit" fill="none" points="${o.curve.map(p=>X(p.x).toFixed(1)+","+Y(p.y).toFixed(1)).join(" ")}"/>`;
  if(o.hline!=null)inner+=`<line x1="${ml}" y1="${Y(o.hline).toFixed(1)}" x2="${ml+pw}" y2="${Y(o.hline).toFixed(1)}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  if(o.vline!=null)inner+=`<line x1="${X(o.vline).toFixed(1)}" y1="${mt}" x2="${X(o.vline).toFixed(1)}" y2="${mt+ph}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  inner+=pts.map(p=>`<circle class="lab-pt" cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="4.5"/>`).join("");
  if(o.mark)inner+=`<circle class="lab-pt-peak" cx="${X(o.mark.x).toFixed(1)}" cy="${Y(o.mark.y).toFixed(1)}" r="7"/>`;
  return `<div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria}">
     <defs><clipPath id="${o.prefix}Clip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#${o.prefix}Clip)">${inner}</g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${o.xTitle}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${o.yTitle}</text>
   </svg></div>`;
}
