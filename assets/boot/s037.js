
"use strict";
/* ================= ACCOUNT PROFILE =================
   One profile per registered account, stored ON the account record: picture
   (downscaled data-URL), nickname, and a short about line. The nickname — when
   set — replaces the real name on the standings board. Guests have
   no profile. Every profile string is HTML-escaped at render time. */
Object.assign(I18N,{
 pf_edit:["تعديل الملف الشخصي","Edit profile"],
 pf_pic_btn:["تغيير الصورة","Change picture"],
 pf_pic_rm:["إزالة الصورة","Remove picture"],
 pf_pic_d:["صورة من جهازك تظهر في بطاقة حسابك والترتيب وبجوار تحيتك.","A picture from your device. It appears on your account card, the standings, and beside your greeting."],
 pf_name:["الاسم","Name"],
 pf_nick:["الاسم المستعار (يظهر في الترتيب بدل اسمك لو كتبته)","Nickname (shown on the standings instead of your name, if set)"],
 pf_about:["نبذة عنك","About you"],
 pf_save:["حفظ الملف الشخصي","Save profile"],
 pf_cancel:["إلغاء","Cancel"],
 pf_guest_h:["أنت داخل كزائر","You are visiting as a guest"],
 pf_guest_d:["الزائر ليس له ملف شخصي ولا حفظ للتقدم. أنشئ حسابًا ليكون لك ملف وصورة واسم مستعار يظهر في الترتيب.","A guest has no profile and no saved progress. Create an account to get a profile, a picture, and a nickname that shows on the standings."],
 set_appr_h:["المظهر واللغة","Appearance & language"],
 set_appr_d:["زر واحد للثيم وزر واحد للغة. ضغطة واحدة تبدّل، وينعكس اختيارك فورًا في كل الشاشات.","One button for the theme and one for the language. A single tap switches, and your choice reflects instantly on every screen."],
 set_appr_preview:["معاينة مباشرة","Live preview"],
 set_appr_sample_h:["تجربة قياس بنفسك","Measure it yourself"],
 set_appr_sample_d:["هكذا ستبدو النصوص والأزرار في كل المنصة بعد اختيارك. جرّب التبديل وشاهد المعاينة تتغير فورًا.","This is how text and buttons will look across the platform after your choice. Switch and watch the preview change at once."],
 set_appr_note:["اختيارك محفوظ على حسابك وجهازك، وينطبق على المختبر والكورسات وأوربي وكل الشاشات.","Your choice is saved on your account and device, and applies to the laboratory, courses, Orbi and every screen."]});
function profAccount(){
  if(!((SESSION.mode==="user"||SESSION.mode==="owner")&&SESSION.email&&typeof ACCOUNTS!=="undefined"&&ACCOUNTS[SESSION.email]))return null;
  return ACCOUNTS[SESSION.email];
}
function profOf(){
  const a=profAccount();if(!a)return null;
  if(!a.profile||typeof a.profile!=="object")a.profile={pic:"",nick:"",about:""};
  return a.profile;
}
function displayName(){
  const p=profOf();
  if(p&&p.nick&&String(p.nick).trim())return String(p.nick).trim();
  return LANG==="en"?CURRENT_USER.nameEn:CURRENT_USER.name;
}
/* ================= OWNER-GIFTED PROFILE FRAMES =================
   A profile may carry a frame: 'crown' or 'rose' (empty/absent = no frame).
   The frame is granted by the owner (server RPC owner_grant_frame) and
   hydrates from the server profile row into profile.frame — a missing
   field simply means no frame, never an error. Special case: the OWNER's
   own avatar always wears the crown whenever the account role is 'owner',
   even if his frame field is empty. frameWrap returns the avatar HTML
   untouched when there is no frame, so unframed rendering is byte-for-byte
   what it has always been. */
function frameResolve(frame,role){
  if(frame==="crown"||frame==="rose"||frame==="bolt"||frame==="flame"||frame==="galaxy"||frame==="diamond"||frame==="gold"||frame==="leaf")return frame;
  return role==="owner"?"crown":"";
}
function frameOfAccount(a){
  if(!a)return "";
  return frameResolve(a.profile&&a.profile.frame,a.role);
}
/* ================= FRAMES v4 — BACK TO THE ORIGINAL =================
   Each frame = ONE clean premium ring (the .avwrap band: a rich
   multi-stop gradient with the double-ring finish and soft colour glow
   from the CSS) + ONE single badge glyph centred on the TOP edge of
   the ring. No wreaths, no motif scatter, no oversized hero, no extra
   decorations — exactly one badge per frame, so all frames are uniform
   by construction. The crown (owner) is a gold ring + 👑 ONLY, with a
   gentle STATIC sheen baked into its gold gradient — no stars, no
   pulse, no animation.
   PHOTO SAFETY: the badge is centred on the ring's outer top edge
   (top:0 of the wrapper, translated up by half its own height), so it
   straddles the band and the space above it — it never reaches the
   picture circle, which starts a full band-width inside. The photo
   stays 100% untouched. The badge scales with the avatar (relatively
   larger at small sizes) so ring + badge still read at 40px and 28px
   in leaderboard rows, and it overflows only visually — zero layout
   shift, and unframed avatars render exactly as before. */
const FRAME_BADGE={crown:"👑",rose:"🌹",gold:"⭐",diamond:"💎",galaxy:"🪐",bolt:"⚡",flame:"🔥",leaf:"🌿"};
function frameWrap(inner,frame,px){
  const badge=FRAME_BADGE[frame];
  if(!badge)return inner;
  const size=px||30;
  const tier=size>=64?" lg":(size<=40?" sm":""); /* lg/sm select the band thickness + glow strength */
  const bs=size>=64?Math.round(size*.40):(size>40?Math.round(size*.42):Math.round(size*.48)); /* badge px: relatively bigger when small, so it stays crisp */
  return `<span class="avwrap ${frame}${tier}">${inner}<span class="avbadge" aria-hidden="true" style="font-size:${bs}px">${badge}</span></span>`;
}
/* ================= ANIMATED PROFILE PICTURES (avatar_fx) =================
   A learner can buy a motion treatment for their OWN profile picture in
   the store (items avatar_fx_breath / _shine / _particles / _orbit /
   _aurora). The equipped treatment is the item id stored on the user's
   profiles row (avatar_fx; null = none) and hydrates into
   profile.avatarFx exactly like the Orbi look fields. avatarFxWrap is
   THE shared application point: every avatar renderer (own avatar via
   avatarHTML, leaderboard rows via sbAvatarFor, and every other user's
   avatar via anyAvatarHTML) passes its finished HTML through it with
   THAT displayed user's own avatar_fx value, so the treatment follows
   the picture everywhere. A null/unknown value returns the HTML
   untouched — rendering is byte-for-byte what it has always been. */
const AVATAR_FX_SHORTS=["breath","shine","particles","orbit","aurora"];
function avatarFxShort(v){
  if(!v||typeof v!=="string")return "";
  const s=v.indexOf("avatar_fx_")===0?v.slice(10):v;
  return AVATAR_FX_SHORTS.indexOf(s)>=0?s:"";
}
function avatarFxWrap(inner,fx){
  const s=avatarFxShort(fx);
  if(!s)return inner;
  return `<span class="avfx avfx-${s}">${inner}</span>`;
}
function ownAvatarFx(){const p=profOf();return (p&&p.avatarFx)||"";}
function avatarHTML(px){
  const p=profOf();
  const frame=frameOfAccount(profAccount());
  if(p&&p.pic)return avatarFxWrap(frameWrap(`<img class="avatar" style="width:${px}px;height:${px}px" src="${p.pic}" alt="">`,frame,px),ownAvatarFx());
  const nm=displayName()||"?";
  return avatarFxWrap(frameWrap(`<span class="avatar letter" style="width:${px}px;height:${px}px;font-size:${Math.max(11,Math.round(px*.48))}px">${escHTML(String(nm).trim().charAt(0)||"?")}</span>`,frame,px),ownAvatarFx());
}
let pfPendingPic; // undefined = unchanged, "" = removed, dataURL = new picture
function syncProfileUI(){
  const a=profAccount(),p=profOf();
  const card=document.getElementById("profCard"),guest=document.getElementById("profGuest"),edit=document.getElementById("profEdit");
  if(card)card.style.display=a?"block":"none";
  if(guest)guest.style.display=a?"none":"block";
  if(!a&&edit)edit.style.display="none";
  if(a&&p){
    document.getElementById("profAvatar").innerHTML=avatarHTML(56);
    document.getElementById("profName").textContent=a.name||"";
    const nk=document.getElementById("profNick");
    nk.textContent=p.nick?("@"+p.nick):T("من غير اسم مستعار — اسمك هو اللي بيظهر في الترتيب","No nickname — your name is what shows on the standings");
    document.getElementById("profAbout").textContent=p.about||"";
  }
  const ha=document.getElementById("homeAvatar");if(ha)ha.innerHTML=a?avatarHTML(42):"";
  if(document.getElementById("weekBoard")&&typeof renderBoard==="function"){try{renderBoard();}catch(e){}}
}
function pfFillForm(){
  const a=profAccount(),p=profOf();if(!a||!p)return;
  pfPendingPic=undefined;
  document.getElementById("pfPreview").innerHTML=avatarHTML(56);
  document.getElementById("pfName").value=a.name||"";
  document.getElementById("pfNick").value=p.nick||"";
  const ab=document.getElementById("pfAbout");ab.value=p.about||"";
  document.getElementById("pfAboutCount").textContent=ab.value.length+" / 140";
  const _pfm=document.getElementById("pfMsg");if(_pfm){_pfm.textContent="";_pfm.classList.remove("show");}
}
(function wireProfile(){
  const eb=document.getElementById("profEditBtn");
  if(eb)eb.onclick=()=>{pfFillForm();document.getElementById("profEdit").style.display="block";document.getElementById("profEdit").scrollIntoView({behavior:"smooth",block:"center"});};
  const cb=document.getElementById("pfCancel");
  if(cb)cb.onclick=()=>{document.getElementById("profEdit").style.display="none";};
  const ab=document.getElementById("pfAbout");
  if(ab)ab.addEventListener("input",()=>{document.getElementById("pfAboutCount").textContent=ab.value.length+" / 140";});
  const fi=document.getElementById("pfFile");
  if(fi)fi.addEventListener("change",()=>{
    const f=fi.files&&fi.files[0];if(!f)return;
    const img=new Image();
    img.onload=()=>{
      try{
        const s=Math.min(1,160/Math.max(img.width,img.height));
        const c=document.createElement("canvas");c.width=Math.max(1,Math.round(img.width*s));c.height=Math.max(1,Math.round(img.height*s));
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        pfPendingPic=c.toDataURL("image/jpeg",0.85);
        document.getElementById("pfPreview").innerHTML=frameWrap(`<img class="avatar" style="width:56px;height:56px" src="${pfPendingPic}" alt="">`,frameOfAccount(profAccount()),56);
      }catch(e){}
      URL.revokeObjectURL(img.src);
    };
    img.src=URL.createObjectURL(f);
  });
  const rm=document.getElementById("pfPicRemove");
  if(rm)rm.onclick=()=>{pfPendingPic="";const a=profAccount();document.getElementById("pfPreview").innerHTML=frameWrap('<span class="avatar letter" style="width:56px;height:56px;font-size:22px">'+escHTML((((a&&a.name)||"؟").trim().charAt(0))||"؟")+'</span>',frameOfAccount(a),56);};
  const sv=document.getElementById("pfSave");
  if(sv)sv.onclick=()=>{
    const a=profAccount(),p=profOf();if(!a||!p)return;
    const nm=document.getElementById("pfName").value.trim();
    const msg=document.getElementById("pfMsg");
    if(!nameOk(nm,2)){msg.textContent=T("الاسم لازم يكون حرفين على الأقل وبالحروف — الأرقام أو الرموز لوحدها ما تنفعش اسمًا.","The name must be at least 2 characters in letters — digits or symbols alone are not a name.");return;}
    const nk=document.getElementById("pfNick").value.trim();
    if(nk&&!nameOk(nk,2)){msg.textContent=T("الاسم المستعار لازم يكون بالحروف — الأرقام أو الرموز لوحدها ما تنفعش.","The nickname must contain letters — digits or symbols alone are not a nickname.");return;}
    a.name=nm;
    if(/^[\x00-\x7F\s.'-]+$/.test(nm))a.nameEn=nm;
    p.nick=nk.slice(0,30);
    p.about=document.getElementById("pfAbout").value.trim().slice(0,140);
    if(pfPendingPic!==undefined)p.pic=pfPendingPic;
    CURRENT_USER.name=firstName(a.name);
    CURRENT_USER.nameEn=firstName(a.nameEn||a.name);
    if(typeof setGreeting==="function")setGreeting();
    syncProfileUI();
    msg.textContent="";msg.classList.remove("show");
    document.getElementById("profEdit").style.display="none";
    const card=document.getElementById("profCard");if(card)card.scrollIntoView({behavior:"smooth",block:"center"});
  };
})();
const _ssProf=showScreen;
showScreen=function(id){_ssProf(id);try{syncProfileUI();}catch(e){}};
const _alProf=applyLang;
applyLang=function(l){_alProf(l);try{syncProfileUI();}catch(e){}};
syncProfileUI();
