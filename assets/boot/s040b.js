"use strict";
/* Two-phase boot split (2026-12-16 slow-connection pass): this fragment is the
   deferred part of s040.js, loaded in phase B at its original boot position so
   every wrapper chain keeps its exact order. The critical part stays in s040.js
   and loads in phase A for first paint. */
const _ceSb=completeExp;
completeExp=function(exp,score,explain){
  _ceSb(exp,score,explain);
  if(sbServerSession()){
    /* redemption runs AFTER this completion's progress row has synced, the server function only answers 'ok' once a completed experiment
       exists server-side: and is retried on every completion until the
       inviter has been credited (sbRedeemInvite guards the rest) */
    sbFlushXP().then(()=>sbSyncProgress(exp.n)).then(()=>sbRedeemInvite()).catch(()=>{});
  }
};
const _bumpSb=(typeof bumpExpXp==="function")?bumpExpXp:null;
if(_bumpSb){
  const sbProgTimers={};
  bumpExpXp=function(n,amt){
    _bumpSb(n,amt);
    if(!sbServerSession()||!n)return;
    if(sbProgTimers[n])clearTimeout(sbProgTimers[n]);
    sbProgTimers[n]=setTimeout(()=>{sbFlushXP().then(()=>sbSyncProgress(n)).catch(()=>{});},600);
  };
}
