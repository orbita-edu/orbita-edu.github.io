"use strict";
/* =====================================================================
   ARENA PASS: MY ACCOUNT + APPEARANCE & LANGUAGE + PROFILE
   (2026-12-15, Mohamed: "طبق Arena على جزء الموقع التالي", with
   performance and formatting high on mobile and computer, and the
   mobile and computer versions separated so developing one never
   breaks the other, same server and same everything else).

   Separation: index.html now stamps html[data-device] before first
   paint and loads exactly one presentation shell, shell-mobile.css
   below 1024px or shell-desktop.css at 1024px and up. Each shell is
   scoped to its own data-device value, so a mobile formatting edit
   physically cannot reach the desktop version and the reverse.
   Logic, data, server, physics and grading stay in the shared core.

   Arena standard for this part, same as the benches, the books, the
   core experiments and home/courses: an identity band with a live
   signature scene of the mechanism, a facts row read from the real
   account values already on screen, and a mechanism caption under
   every door naming what is inside it. The appearance preview shows
   the optics bench, the thing the chosen theme and language will
   actually dress. No new images, no new requests beyond the one
   shell stylesheet for the student's own device class; scenes are
   still (animation off) except none at all here, this is a settings
   door, calm is the art. No account, theme, language, profile,
   store, certificate or owner code is touched: this layer only
   wraps showScreen / renderHub and paints. Arabic and English,
   RTL safe, reduced motion honoured by the shells.
   ===================================================================== */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function scene(id,uid){
 try{
  if(window.__orbArenaCore&&typeof window.__orbArenaCore.scene==="function")
   return window.__orbArenaCore.scene(id,uid,null,true);
 }catch(e){}
 return "";
}
function stripFor(card,id,uid){
 if(!card)return;
 var strip=card.querySelector(":scope > .ac-strip");
 if(!strip){
  strip=document.createElement("div");strip.className="ac-strip";strip.setAttribute("aria-hidden","true");
  card.insertBefore(strip,card.firstChild);
 }
 var want=id+"|"+uid;
 if(strip.dataset.ac!==want){strip.dataset.ac=want;strip.innerHTML=scene(id,uid);}
}

/* what is inside each door, named plainly, in the student's language */
var CAPS={
 "scr-profile":["اسمك وصورتك ولقبك وإطاراتك","Your name, photo, title and frames"],
 "scr-store":["جواهر وثيمات وإطارات وألقاب","Gems, themes, frames and titles"],
 "scr-certs":["شهادات كورساتك برقم تحقق","Your course certificates, each verifiable"],
 "scr-friends":["أصحابك وتقدمهم جنب تقدمك","Your friends and their progress beside yours"],
 "scr-invites":["ادعُ أصحابك واكسب معاهم","Invite friends and earn together"],
 "scr-teacher":["كورساتك ومحاضراتك وطلابك","Your courses, lectures and students"],
 "scr-feedback":["قيّم تجربتك وقول رأيك","Rate your experience and tell us"],
 "scr-appearance":["فاتح أو داكن، عربي أو English","Light or dark, Arabic or English"],
 "scr-install":["ثبّت أوربيتا على جهازك","Install Orbita on your device"],
 "scr-owner":["أدوات المالك وإدارة المنصة","Owner tools and platform management"]
};

function decorateAccount(){
 var scr=document.getElementById("scr-settings");if(!scr)return;
 stripFor(document.getElementById("hubHead"),"measure","hub");
 scr.querySelectorAll(".hubcard[data-nav]").forEach(function(card){
  var cap=CAPS[card.dataset.nav];if(!cap)return;
  var grow=card.querySelector(".grow")||card;
  var el=grow.querySelector(".ac-cap");
  if(!el){el=document.createElement("span");el.className="ac-cap";grow.appendChild(el);}
  var txt=L(cap[0],cap[1]);
  if(el.textContent!==txt)el.textContent=txt;
 });
}
function decorateAppearance(){
 var scr=document.getElementById("scr-appearance");if(!scr)return;
 var prev=scr.querySelector(".appr-preview");
 stripFor(prev,"optics","appr");
 if(prev&&!prev.querySelector(".ac-cap")){
  var cap=document.createElement("span");cap.className="ac-cap";
  prev.appendChild(cap);
 }
 var capEl=prev?prev.querySelector(".ac-cap"):null;
 if(capEl){
  var txt=L("المشهد اللي فوق ده بنش بصريات حقيقي من معملك: اختيارك هنا بيلبّس البنش ده وكل شاشة في المنصة.",
            "The scene above is a real optics bench from your laboratory: your choice here dresses that bench and every screen on the platform.");
  if(capEl.textContent!==txt)capEl.textContent=txt;
 }
}
function decorateProfile(){
 stripFor(document.getElementById("profCard"),"measure","prof");
}
function decorateAll(){
 try{decorateAccount();}catch(e){}
 try{decorateAppearance();}catch(e){}
 try{decorateProfile();}catch(e){}
}

if(typeof showScreen==="function"){
 var ss0=showScreen;
 showScreen=function(id){
  var r=ss0.apply(this,arguments);
  if(id==="scr-settings"||id==="scr-appearance"||id==="scr-profile"){
   try{requestAnimationFrame(decorateAll);}catch(e){decorateAll();}
  }
  return r;
 };
}
if(typeof renderHub==="function"){
 var rh0=renderHub;
 renderHub=function(){var r=rh0.apply(this,arguments);try{decorateAccount();}catch(e){}return r;};
}
/* language or theme flips repaint captions in place */
try{
 var mo=new MutationObserver(function(){decorateAll();});
 mo.observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir","data-theme"]});
}catch(e){}
decorateAll();
window.__orbArenaAccount={decorateAll:decorateAll};
})();
