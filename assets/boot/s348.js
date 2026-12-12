
"use strict";
/* =====================================================================
   Exp 78 ONLY (Lab System V2, thirty-third conversion):
   action-confirming SOUND. Additive and confined to experiment
   78, like the other fs78 blocks: one small shared sound
   manager for the fullscreen workspace. Every sound is a
   generated WebAudio tone (no audio files, no external
   requests); the single AudioContext is created lazily inside
   the first user-gesture-driven play, never on page load, so
   nothing can autoplay. Sounds confirm ACTIONS only, each
   under ~250 ms at low volume: a soft click when the initial
   readings, a discharge run or the post-charge readings are
   recorded, a distinct low tone when a press is refused by
   one of the bench's gates, a gentle two-note chime when the
   experiment is finished, a subtle tick when free play is
   entered or left, and a soft tap on panel and step
   navigation in the workspace (table and graph panel buttons,
   the panel close and scrim, and the Orbi guidance step
   buttons).
   INTEGRITY RULE (hard): every sound definition below is a
   fixed constant. No pitch, tempo, volume or pattern is ever a
   function of any measured value, hidden target, accepted
   value or distance to a correct position; sounds fire on
   discrete events (recorded, refused, finished, navigation)
   only, never continuously and never varying with the physics
   state, so they can never leak the answer: in particular no
   sound varies with the density, the voltage, the current or
   the state of charge as a run progresses.
   Detection reads only event outcomes the bench itself
   already states: whether the press just changed the recorded
   state (the signature covers the fitted cell, every cell's
   phase, initial and post-charge densities and recorded
   runs, so a press that lands the initial readings still
   counts as a recording, never as a refusal) or was refused
   outright, and whether the session is finished. The bench
   engine, its gates, tolerances, scoring and free play logic
   are not touched.
   The mute toggle lives in the workspace tools rail and
   persists in the platform's il_ localStorage preference
   pattern (key il_fs78_snd, "0" muted / "1" on, default on);
   muting drops the master gain to zero immediately, silencing
   anything playing.
   Verification surface: window.__fs78Snd exposes the per-kind
   played counters (incremented only when a tone is actually
   scheduled, so a muted play never counts), isMuted/setMuted
   and play itself.
   ===================================================================== */
(function(){
var PREF_KEY="il_fs78_snd";
var muted=false;
try{muted=localStorage.getItem(PREF_KEY)==="0";}catch(e){}
var actx=null,master=null;
var counts={record:0,reject:0,success:0,tick:0,tap:0};
var sndBtn=null,sndBtnLab=null,sndBtnIc=null,sndObs=null;
var fpState=false;
var trkSession=null,trkSig=null;
function ST(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessSnd(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===78&&s.bench&&s.bench.cells)?s:null;
  }catch(e){return null;}
}
function inWs(){return document.body.classList.contains("fs78")&&!!document.querySelector("#expStage .fs78-shell");}
function ensureCtx(){
  if(actx){if(actx.state==="suspended"){try{actx.resume();}catch(e){}}return actx;}
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return null;
  try{
    actx=new AC();
    master=actx.createGain();
    master.gain.value=muted?0:1;
    master.connect(actx.destination);
  }catch(e){actx=null;master=null;}
  return actx;
}
function tone(freq,dur,type,vol,delay,slideTo){
  var c=ensureCtx();if(!c||!master)return false;
  var t0=c.currentTime+(delay||0);
  var o=c.createOscillator(),g=c.createGain();
  o.type=type;
  o.frequency.setValueAtTime(freq,t0);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t0+dur);
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(vol,t0+0.012);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g);g.connect(master);
  o.start(t0);o.stop(t0+dur+0.03);
  return true;
}
function play(kind){
  if(muted)return false;
  if(!inWs())return false;
  var ok=false;
  if(kind==="record"){ok=tone(720,0.07,"triangle",0.07,0);}
  else if(kind==="reject"){ok=tone(170,0.18,"sine",0.10,0,120);}
  else if(kind==="success"){var a=tone(659.25,0.11,"sine",0.055,0);var b=tone(987.77,0.15,"sine",0.055,0.09);ok=a||b;}
  else if(kind==="tick"){ok=tone(520,0.05,"sine",0.04,0);}
  else if(kind==="tap"){ok=tone(470,0.05,"triangle",0.035,0);}
  else return false;
  if(ok){
    counts[kind]=(counts[kind]||0)+1;
    if(sndBtn)sndBtn.setAttribute("data-snd-counts","record:"+counts.record+" reject:"+counts.reject+" success:"+counts.success+" tick:"+counts.tick+" tap:"+counts.tap);
  }
  return ok;
}
var SND_ON='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>';
var SND_OFF='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><line x1="16" y1="9" x2="22" y2="15"/><line x1="22" y1="9" x2="16" y2="15"/></svg>';
function renderSnd(){
  if(!sndBtn)return;
  sndBtn.setAttribute("aria-pressed",muted?"true":"false");
  sndBtn.setAttribute("data-snd",muted?"off":"on");
  if(!sndBtn.getAttribute("data-snd-counts"))sndBtn.setAttribute("data-snd-counts","record:0 reject:0 success:0 tick:0 tap:0");
  sndBtn.classList.toggle("on",!muted);
  if(sndBtnIc)sndBtnIc.innerHTML=muted?SND_OFF:SND_ON;
  if(sndBtnLab)sndBtnLab.textContent=muted?ST("الصوت مكتوم","Sound muted"):ST("الصوت يعمل","Sound on");
}
function setMuted(m){
  muted=!!m;
  try{localStorage.setItem(PREF_KEY,muted?"0":"1");}catch(e){}
  if(actx&&master){
    try{
      master.gain.cancelScheduledValues(actx.currentTime);
      master.gain.setValueAtTime(muted?0:1,actx.currentTime);
    }catch(e){}
  }
  renderSnd();
}
function benchSigSnd(s){
  try{return JSON.stringify({cur:s.bench.cur,cells:s.bench.cells.map(function(c){return {p:c.phase,i:c.initRho,q:c.postRho,r:c.runs};})});}catch(e){return "";}
}
function trackInit(s){
  trkSession=s;
  trkSig=benchSigSnd(s);
}
function ensureSnd(){
  var shell=document.querySelector("#expStage .fs78-shell");
  if(!shell){sndBtn=null;sndBtnLab=null;sndBtnIc=null;trkSession=null;trkSig=null;return;}
  var s=sessSnd();
  if(s&&trkSession!==s)trackInit(s);
  fpState=document.body.classList.contains("fs78-fp");
  var rail=shell.querySelector(".fs78-rail-tools");
  if(rail&&!rail.querySelector("#fs78SndBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs78-tool";btn.id="fs78SndBtn";
    var ic=document.createElement("span");ic.className="fs78-snd-ic";
    var lab=document.createElement("span");
    btn.appendChild(ic);btn.appendChild(lab);
    btn.addEventListener("click",function(){
      setMuted(!muted);
      if(!muted)play("tap");
    });
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs78-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    sndBtn=btn;sndBtnIc=ic;sndBtnLab=lab;
  }
  renderSnd();
}
document.addEventListener("click",function(e){
  if(!inWs())return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#fs78SndBtn"))return;
  var s=sessSnd();
  if(t.closest("#laRec")){
    if(!s)return;
    if(trkSession!==s)trackInit(s);
    var now=benchSigSnd(s);
    if(now!==trkSig){
      play("record");
    }else if(!s.finished){
      play("reject");
    }
    trkSession=s;trkSig=now;
    return;
  }
  if(t.closest("#laFinish")){
    if(s&&s.finished)play("success");
    return;
  }
  if(t.closest("#fs78FpBtn")||t.closest(".fs78-fp-x"))return;
  if(t.closest("#fs78BtnTable")||t.closest("#fs78BtnGraph")||t.closest(".fs78-dock-close")||t.closest("#fs78Scrim")||t.closest(".fs78g-btn")||t.closest(".fs78g-cur")){
    play("tap");
  }
});
if(window.MutationObserver){
  sndObs=new MutationObserver(function(){ensureSnd();});
  var stageRootSnd=document.getElementById("expStage");
  if(stageRootSnd)sndObs.observe(stageRootSnd,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&sndObs)sndObs.observe(sr,{childList:true});
    ensureSnd();
  });
  var bodyObsSnd=new MutationObserver(function(){
    var now=document.body.classList.contains("fs78-fp");
    if(now!==fpState){fpState=now;if(inWs())play("tick");}
  });
  bodyObsSnd.observe(document.body,{attributes:true,attributeFilter:["class"]});
}
try{ensureSnd();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangSnd78=applyLang;
    applyLang=function(l){var r=prevLangSnd78.apply(this,arguments);try{renderSnd();}catch(e){}return r;};
  }
}catch(e){}
window.__fs78Snd={counts:counts,play:play,isMuted:function(){return muted;},setMuted:setMuted,hasCtx:function(){return !!actx;}};
})();
