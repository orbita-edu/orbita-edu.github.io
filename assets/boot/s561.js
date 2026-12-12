
"use strict";
/* =====================================================================
   Exp 49 ONLY (Magnetism Batch 2): action sound for the
   Exp 49 magnetism bench, mirroring the optics blocks: one small
   shared sound engine, a mute button in the tools rail
   (preference key il_fs49_snd),
   and record, reject, success and tap sounds driven by
   the bench state only, never by any measured or hidden
   value. window.__fs49Snd exposes the per-kind played
   counters for tests.
   ===================================================================== */
(function(){
var PREF_KEY="il_fs49_snd";
var muted=false;
try{muted=localStorage.getItem(PREF_KEY)==="0";}catch(e){}
var actx=null,master=null;
var counts={record:0,reject:0,success:0,tick:0,tap:0};
var sndBtn=null,sndBtnLab=null,sndBtnIc=null,sndObs=null;
var fpState=false;
var trkSession=null,trkSig=null,trkOk=null;
function ST(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessSnd(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===49&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function inWs(){return document.body.classList.contains("fs49")&&!!document.querySelector("#expStage .fs49-shell");}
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
/* Fixed sound definitions: constants only, one per action kind. */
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
  var b=s.bench;if(!b||!Array.isArray(b.samples))return "";
  return (b.ix||0)+"|"+b.stage+"|"+b.azIx+"|"+b.nIx+"|"+(b.dipRows||[]).map(function(r){return r.counted?"1":(r.cause||"x");}).join("")+"|"+b.samples.map(function(sm){return sm.rows.map(function(r){return r.counted?"1":(r.cause||"x");}).join("");}).join(";");
}
function okKeys49(s){
  var keys={};
  try{
    if(typeof ef3Extract!=="function")return keys;
    s.bench.samples.forEach(function(sm,i){
      if(ef3Extract(s.bench,sm).ok)keys["s-"+i]=true;
    });
  }catch(e){}
  return keys;
}
function trackInit(s){
  trkSession=s;
  trkSig=benchSigSnd(s);
  trkOk=okKeys49(s);
}
function ensureSnd(){
  var shell=document.querySelector("#expStage .fs49-shell");
  if(!shell){sndBtn=null;sndBtnLab=null;sndBtnIc=null;trkSession=null;trkSig=null;trkOk=null;return;}
  var s=sessSnd();
  if(s&&trkSession!==s)trackInit(s);
  fpState=document.body.classList.contains("fs49-fp");
  var rail=shell.querySelector(".fs49-rail-tools");
  if(rail&&!rail.querySelector("#fs49SndBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs49-tool";btn.id="fs49SndBtn";
    var ic=document.createElement("span");ic.className="fs49-snd-ic";
    var lab=document.createElement("span");
    btn.appendChild(ic);btn.appendChild(lab);
    btn.addEventListener("click",function(){
      setMuted(!muted);
      if(!muted)play("tap");
    });
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs49-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    sndBtn=btn;sndBtnIc=ic;sndBtnLab=lab;
  }
  renderSnd();
}
document.addEventListener("click",function(e){
  if(!inWs())return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#fs49SndBtn"))return;
  var s=sessSnd();
  if(t.closest("#ef3Rec")){
    if(!s)return;
    if(trkSession!==s)trackInit(s);
    var pre=trkSig,now=benchSigSnd(s);
    if(now!==pre){
      var sm=s.bench.samples[s.bench.ix||0];
      var last=sm?(sm.rows.length?sm.rows[sm.rows.length-1]:null):null;
      if(last&&!last.counted&&last.cause&&now.indexOf(last.cause)>=0&&pre.indexOf(last.cause)<0){
        play("reject");
      }else if(true){
        play("record");
        var nowOk=okKeys49(s),became=false;
        for(var k in nowOk){if(!(trkOk&&trkOk[k]))became=true;}
        trkOk=nowOk;
        if(became)setTimeout(function(){play("success");},140);
      }
    }else if(!s.finished){
      play("reject");
    }
    trkSession=s;trkSig=now;
    return;
  }
  if(t.closest("#ef3Finish")){
    if(s&&s.finished)play("success");
    return;
  }
  if(t.closest("#fs49FpBtn")||t.closest(".fs49-fp-x"))return;
  if(t.closest("#fs49BtnTable")||t.closest("#fs49BtnGraph")||t.closest(".fs49-dock-close")||t.closest("#fs49Scrim")||t.closest(".fs49-srow")||t.closest(".fs49g-btn")||t.closest(".fs49g-cur")){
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
    var now=document.body.classList.contains("fs49-fp");
    if(now!==fpState){fpState=now;if(inWs())play("tick");}
  });
  bodyObsSnd.observe(document.body,{attributes:true,attributeFilter:["class"]});
}
try{ensureSnd();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangSnd49=applyLang;
    applyLang=function(l){var r=prevLangSnd49.apply(this,arguments);try{renderSnd();}catch(e){}return r;};
  }
}catch(e){}
window.__fs49Snd={counts:counts,play:play,isMuted:function(){return muted;},setMuted:setMuted,hasCtx:function(){return !!actx;}};
})();
