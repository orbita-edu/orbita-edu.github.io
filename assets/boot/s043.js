
"use strict";
/* ================= SITE CONFIG — owner actions with a public effect =================
   The home announcement and the show/hide state of experiments
   are PUBLIC state: they live on the server in the Supabase
   `site_config` key/value table, NOT in one browser's session. Every client
   — registered or guest — reads the table at boot and applies the values;
   the owner panel writes them (upsert by key). Keys: "announcement" (text),
   "hidden_exps" (JSON array of experiment numbers)
   If the server is unreachable (or the table is not provisioned
   yet), the app keeps working with the in-session defaults and the owner is
   told honestly in the panel that the change applied to this session only. */
window.__siteCfg={loaded:false};
let CFG_LOADING=false;
function applySiteConfig(map){
  if(!map)return;
  /* REPLACE semantics — the server response IS the whole truth, never a
     patch over whatever this session already holds. A key ABSENT from the
     response means the owner removed that row server-side, so it falls back
     to its DEFAULT (no announcement, nothing hidden) instead of
     keeping the stale value this client merged in earlier. This is what
     makes a server-side removal propagate on the next sign-in with no page
     reload; merging here was the defect that kept a deleted announcement
     banner alive until a full refresh. */
  ADMIN.announcement=String(map.announcement||"");
  const inp=document.getElementById("owAnnInput");
  if(inp&&document.activeElement!==inp)inp.value=ADMIN.announcement;
  let hidden=new Set();
  try{let arr=map.hidden_exps;
    if(typeof arr==="string")arr=JSON.parse(arr||"[]");
    if(Array.isArray(arr))hidden=new Set(arr.map(Number).filter(n=>n>=1&&n<=61));
  }catch(e){}
  ADMIN.hidden=hidden;
  try{renderExps();}catch(e){}
  try{const q=document.getElementById("thSearch");renderTheory(q?q.value.trim():"");}catch(e){}
  try{renderOwnerBits();}catch(e){}
}
function sbRerenderCurrentScreen(){
  /* A site-config (re)resolution landing after the first render must take
     effect on the screen the user is looking at RIGHT NOW — the announcement
     banner, the hidden-experiments filtering — with no
     reload. renderAll() repaints every static screen; the two screens with
     their own renderers get theirs re-run too. */
  try{renderAll();}catch(e){}
  try{if(typeof currentScreen!=="undefined"&&currentScreen==="scr-course"&&typeof renderCourseScreen==="function")renderCourseScreen();}catch(e){}
  try{if(typeof currentScreen!=="undefined"&&currentScreen==="scr-teacher"&&typeof renderTeacherSpace==="function")renderTeacherSpace();}catch(e){}
}
async function sbLoadSiteConfig(force){
  if(force)window.__siteCfg.loaded=false;
  if(window.__siteCfg.loaded||CFG_LOADING)return window.__siteCfg.loaded;
  if(!(window.__sbOn&&__sbOn()))return false;
  CFG_LOADING=true;
  try{
    const r=await sbCall(SB.from("site_config").select("key,value"));
    if(r&&r.error)throw r.error;
    const map={};((r&&r.data)||[]).forEach(row=>{map[row.key]=row.value;});
    const reapply=!!window.__siteCfg.applied;
    applySiteConfig(map);
    window.__siteCfg.loaded=true;
    window.__siteCfg.applied=true;
    if(reapply)sbRerenderCurrentScreen();
    return true;
  }catch(e){return false;}
  finally{CFG_LOADING=false;}
}
async function sbSaveSiteConfig(key,value){
  const msg=document.getElementById("owCfgMsg");
  if(!((typeof isOwnerSession==="function")&&isOwnerSession()&&(typeof sbServerSession==="function")&&sbServerSession())){
    if(msg)msg.textContent=T("اتطبّق في الجلسة دي بس — الحفظ الدائم للكل بيتم من حساب المالك الأونلاين.","Applied in this session only — permanent saving for everyone happens from the online owner account.");
    return;
  }
  try{
    const r=await sbCall(SB.from("site_config").upsert({key:key,value:String(value)},{onConflict:"key"}));
    if(r&&r.error)throw r.error;
    if(msg)msg.textContent=T("اتحفظ على السيرفر ✓ — هيوصل لكل المستخدمين والزوار أول ما يفتحوا الموقع.","Saved on the server ✓ — it will reach every user and guest as soon as they open the site.");
  }catch(e){
    if(msg)msg.textContent=T("اتطبّق في جلستك، لكن الحفظ على السيرفر ما تمش — جدول إعدادات الموقع (site_config) لسه مش جاهز على السيرفر.","Applied in your session, but the server save did not complete — the site-config table (site_config) is not ready on the server yet.");
  }
}
const _ssCfg=showScreen;
showScreen=function(id){
  _ssCfg(id);
  if(!window.__siteCfg.loaded&&(id==="scr-home"||id==="scr-settings"))sbLoadSiteConfig();
};
(function bootCfg(){
  sbLoadSiteConfig();
  let n=0;const iv=setInterval(()=>{n++;sbLoadSiteConfig();if(window.__siteCfg.loaded||n>=15)clearInterval(iv);},900);
})();
