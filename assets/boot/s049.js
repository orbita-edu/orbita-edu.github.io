
"use strict";
/* ================= THE STORE — themed bundles, essentials, gifting =================
   The Settings store is LIVE: everything is bought with gems through the
   server RPC buy_item(p_item, p_target) — p_target is null except when
   gifting a bundle. The server enforces prices and ownership and returns
   the buyer's new gems balance; buying or gifting a bundle AUTO-WEARS its
   first frame for the recipient, and a gift also sends a 'gift_bundle'
   notification. What the user owns derives from their `purchases` rows
   (hydrated into SB_PURCHASES): 'bundle:*' bundles, 'frame:*' frames,
   'title:*' titles, 'theme:*' themes, 'shield' rows minus 'shield_used'
   rows, and 'daily_extra' rows dated today. Equipping any cosmetic goes
   through equip_cosmetic(p_kind, p_value) — never set_frame. Guests and
   offline sessions see the registered-only note and can buy nothing. */
Object.assign(I18N,{
"set_store_open":["مفتوح الآن","Open now"],
"set_store_d":["المتجر مفتوح: قسم لتخصيص أوربي بتوهجات ومؤثرات لشخصيته، وحزم مواضيعية فيها إطارات وألقاب وثيمات لصورتك وحسابك، ودرع يحمي سلسلة دخولك، ومحاولة إضافية لتحدي اليوم — وكلها بالجيمز اللي بتجمعها.","The store is open: a section to customize Orbi with glows and effects for its character, themed bundles with frames, titles and themes for your picture and account, a shield that protects your login streak, and an extra daily-challenge attempt — all for the gems you collect."],
"vault_h":["خزنتي","My vault"],
"vault_d":["كل ما تملكه من المتجر والهدايا. بدّل إطارك ولقبك وثيمك من هنا، ويظهر التغيير في كل مكان فورًا.","Everything you own from the store and gifts. Switch your frame, title and theme here, and the change shows everywhere at once."],
"vault_frames":["الإطارات","Frames"],
"vault_titles":["الألقاب","Titles"],
"vault_themes":["الثيمات","Themes"]});
const FRAME_META={
  gold:{emoji:"✨",ar:"إطار ذهبي فاخر",en:"Luxury gold frame"},
  diamond:{emoji:"💎",ar:"إطار الماس",en:"Diamond frame"},
  galaxy:{emoji:"🌌",ar:"إطار المجرة",en:"Galaxy frame"},
  bolt:{emoji:"⚡",ar:"إطار البرق",en:"Bolt frame"},
  flame:{emoji:"🔥",ar:"إطار اللهب",en:"Flame frame"},
  leaf:{emoji:"🍃",ar:"إطار الأوراق",en:"Leaf frame"},
  rose:{emoji:"🌹",ar:"إطار الورد",en:"Rose frame"},
  crown:{emoji:"👑",ar:"إطار التاج",en:"Crown frame"}};
const TITLE_META={
  gold:{ar:"الذهبي",en:"The Golden"},
  diamond:{ar:"الماسي",en:"The Diamond"},
  space:{ar:"رائد الفضاء",en:"Astronaut"},
  energy:{ar:"العاصفة",en:"The Storm"},
  nature:{ar:"روح الطبيعة",en:"Nature Spirit"}};
const THEME_META={
  gold:{ar:"الثيم الذهبي",en:"Gold theme",dot:"#c99700"},
  diamond:{ar:"الثيم البلوري",en:"Crystal theme",dot:"#2ea8c7"},
  space:{ar:"الثيم الفضائي",en:"Space theme",dot:"#5b3fd4"},
  energy:{ar:"ثيم الطاقة",en:"Energy theme",dot:"#d95d14"},
  nature:{ar:"الثيم الطبيعي",en:"Nature theme",dot:"#2e8b3a"}};
const STORE_BUNDLES=[
  {k:"gold",price:2000,icon:"🌟",ar:"الحزمة الذهبية",en:"Golden bundle",frames:["gold"],title:"gold",theme:"gold"},
  {k:"diamond",price:3000,icon:"💎",ar:"حزمة الماس",en:"Diamond bundle",frames:["diamond"],title:"diamond",theme:"diamond"},
  {k:"space",price:1500,icon:"🌌",ar:"حزمة الفضاء",en:"Space bundle",frames:["galaxy"],title:"space",theme:"space"},
  {k:"energy",price:1000,icon:"⚡",ar:"حزمة الطاقة",en:"Energy bundle",frames:["bolt","flame"],title:"energy",theme:"energy"},
  {k:"nature",price:800,icon:"🌿",ar:"حزمة الطبيعة",en:"Nature bundle",frames:["leaf"],title:"nature",theme:"nature"}];
const STORE_ESSENTIALS=[
  {item:"shield",price:150,icon:"🛡️",ar:"درع السلسلة",en:"Streak shield",da:"يحمي سلسلتك لو فاتك يوم واحد",de:"Protects your streak if you miss one day"},
  {item:"daily_extra",price:100,icon:"🎯",ar:"محاولة إضافية لتحدي اليوم",en:"Extra daily-challenge attempt",da:"محاولة ثانية النهاردة لتحسين نتيجتك (من غير XP إضافي)",de:"A second attempt today to improve your result (no extra XP)"}];
/* each bundle's own color identity for its product-card header band */
const BUNDLE_GRAD={gold:"linear-gradient(120deg,#c9a24d,#876324)",diamond:"linear-gradient(120deg,#7fb0c2,#346e84)",space:"linear-gradient(120deg,#8d81c4,#332a5c)",energy:"linear-gradient(120deg,#d99a4e,#9c5a24)",nature:"linear-gradient(120deg,#93a983,#526f4a)"};
const ESS_GRAD={shield:"linear-gradient(120deg,#5d6d7a,#2b3641)",daily_extra:"linear-gradient(120deg,#f2ac33,#c0730a)"};
/* ---------- purchases-derived ownership ---------- */
function purchasesRows(){return (typeof SB_PURCHASES!=="undefined"&&Array.isArray(SB_PURCHASES))?SB_PURCHASES:[];}
function ownsItem(key){return purchasesRows().some(r=>r&&r.item_key===key);}
function ownedBundles(){const s=new Set();purchasesRows().forEach(r=>{if(r&&typeof r.item_key==="string"&&r.item_key.indexOf("bundle:")===0)s.add(r.item_key.slice(7));});return s;}
function ownedFramesSet(){
  const s=new Set();
  purchasesRows().forEach(r=>{if(r&&typeof r.item_key==="string"&&r.item_key.indexOf("frame:")===0)s.add(r.item_key.slice(6));});
  ownedBundles().forEach(k=>{const b=STORE_BUNDLES.find(x=>x.k===k);if(b)b.frames.forEach(f=>s.add(f));});
  const a=(typeof profAccount==="function")?profAccount():null;
  if(a&&a.role==="owner")s.add("crown"); /* the owner's crown rule */
  const p=(typeof profOf==="function")?profOf():null;
  if(p&&p.frame)s.add(p.frame); /* a worn gifted frame (e.g. the owner's rose) is the user's to keep wearing */
  return s;
}
function ownedTitlesSet(){
  const s=new Set();
  purchasesRows().forEach(r=>{if(r&&typeof r.item_key==="string"&&r.item_key.indexOf("title:")===0)s.add(r.item_key.slice(6));});
  ownedBundles().forEach(k=>{const b=STORE_BUNDLES.find(x=>x.k===k);if(b)s.add(b.title);});
  const p=(typeof profOf==="function")?profOf():null;
  if(p&&p.title)s.add(p.title);
  return s;
}
function ownedThemesSet(){
  const s=new Set();
  purchasesRows().forEach(r=>{if(r&&typeof r.item_key==="string"&&r.item_key.indexOf("theme:")===0)s.add(r.item_key.slice(6));});
  ownedBundles().forEach(k=>{const b=STORE_BUNDLES.find(x=>x.k===k);if(b)s.add(b.theme);});
  const p=(typeof profOf==="function")?profOf():null;
  if(p&&p.theme)s.add(p.theme);
  return s;
}
function shieldsAvailable(){
  let held=0,used=0;
  purchasesRows().forEach(r=>{if(!r)return;if(r.item_key==="shield")held++;else if(r.item_key==="shield_used")used++;});
  return Math.max(0,held-used);
}
function dailyExtrasToday(){
  const today=localDayNum();let n=0;
  purchasesRows().forEach(r=>{if(r&&r.item_key==="daily_extra"&&r.created_at&&localDayNum(new Date(r.created_at).getTime())===today)n++;});
  return n;
}
function dailyExtrasLeft(){
  const used=(S.dailyExtra&&S.dailyExtra.day===localDayNum())?(S.dailyExtra.used||0):0;
  return Math.max(0,dailyExtrasToday()-used);
}
/* ---------- Orbi customization: glows and signature effects ----------
   Ownership comes from purchases rows (the orbi_glow_* / orbi_fx_*
   item keys, bought through buy_item like everything else
   in the store). The natural glow is Orbi's own green look and is owned
   by default. The equipped look is saved on the learner's profiles row
   (orbi_glow / orbi_effect) and applied everywhere Orbi
   appears: its page, the panel header, the floating button's ring, the
   atom hologram's color and this store's hero card. */
const ORBI_GLOWS=[
  {k:"natural",item:"",price:0,ar:"التوهج الطبيعي",en:"Natural glow",col:"#2ee66e",band:"linear-gradient(120deg,#15803d,#052e16)"},
  {k:"blue",item:"orbi_glow_blue",price:60,ar:"التوهج الأزرق",en:"Blue glow",col:"#3b82f6",band:"linear-gradient(120deg,#1d4ed8,#172554)"},
  {k:"emerald",item:"orbi_glow_emerald",price:75,ar:"التوهج الزمردي",en:"Emerald glow",col:"#10d9a0",band:"linear-gradient(120deg,#047857,#022c22)"},
  {k:"violet",item:"orbi_glow_violet",price:100,ar:"التوهج البنفسجي الملكي",en:"Royal violet glow",col:"#8b5cf6",band:"linear-gradient(120deg,#6d28d9,#2e1065)"},
  {k:"gold",item:"orbi_glow_gold",price:125,ar:"التوهج الذهبي",en:"Golden glow",col:"#f5b921",band:"linear-gradient(120deg,#b45309,#451a03)"},
  {k:"rose",item:"orbi_glow_rose",price:150,ar:"التوهج الوردي",en:"Rose glow",col:"#f472b6",band:"linear-gradient(120deg,#be185d,#500724)"}];
const ORBI_FX=[
  {k:"",item:"",price:0,ar:"بدون مؤثرات",en:"No effects",icon:"○",band:"linear-gradient(120deg,#5d6d7a,#2b3641)",da:"شكل أوربي النظيف من غير أي مؤثرات حوله",de:"Orbi's clean look with no effects around it"},
  {k:"stars",item:"orbi_fx_stars",price:100,ar:"نجوم متلألئة",en:"Twinkling stars",icon:"✦",band:"linear-gradient(120deg,#7c6a1d,#3a2f05)",da:"نجوم صغيرة تلمع حول أوربي في صفحته ولوحته",de:"Small stars twinkle around Orbi on its page and panel"},
  {k:"plasma",item:"orbi_fx_plasma",price:150,ar:"هالة بلازما",en:"Plasma halo",icon:"◉",band:"linear-gradient(120deg,#0e7490,#082f3a)",da:"هالة طاقة نابضة بلون توهجك حول أوربي",de:"A pulsing energy halo in your glow color around Orbi"},
  {k:"sparks",item:"orbi_fx_sparks",price:175,ar:"شرارات كهربائية",en:"Electric sparks",icon:"⚡",band:"linear-gradient(120deg,#a16207,#422006)",da:"شرارات كهربائية صاعدة حول أوربي",de:"Electric sparks rising around Orbi"},
  {k:"orbits",item:"orbi_fx_orbits",price:200,ar:"حلقات مدارية",en:"Orbit rings",icon:"◎",band:"linear-gradient(120deg,#334155,#0b1120)",da:"حلقات مدارية تدور حول أوربي كأنها كواكب",de:"Orbit rings circling Orbi like planets"}];
let ORBI_LOOK={glow:"natural",fx:""};
function orbiCatItem(item){const all=ORBI_GLOWS.concat(ORBI_FX);for(let i=0;i<all.length;i++)if(all[i].item&&all[i].item===item)return all[i];return null;}
function orbiGlowMeta(k){return ORBI_GLOWS.find(x=>x.k===k)||ORBI_GLOWS[0];}
function orbiPoseSrc(pose){return "assets/orbi-pose-"+pose+".webp";}
function orbiLookApply(){
  const g=orbiGlowMeta(ORBI_LOOK.glow);
  try{document.documentElement.style.setProperty("--orbi-glow",g.col);}catch(e){}
  try{document.body.setAttribute("data-orbi-fx",ORBI_LOOK.fx||"");}catch(e){}
  document.querySelectorAll("img.orbi-pose").forEach(im=>{
    const m=/pose-([a-z]+)/.exec(im.className||"");if(!m)return;
    const src=orbiPoseSrc(m[1]);
    if(im.hasAttribute("data-lazy-src"))im.setAttribute("data-lazy-src",src);
    else if(im.getAttribute("src")!==src)im.setAttribute("src",src);
  });
  const hero=document.getElementById("orbiHeroImg");
  if(hero){const hs=orbiPoseSrc("greeting");if(hero.getAttribute("src")!==hs)hero.setAttribute("src",hs);}
}
function orbiLookSync(){
  const pf=(typeof profOf==="function")?profOf():null;
  if(pf){
    if(typeof pf.orbiGlow==="string"&&ORBI_GLOWS.some(x=>x.k===pf.orbiGlow))ORBI_LOOK.glow=pf.orbiGlow;
    if(typeof pf.orbiFx==="string"&&ORBI_FX.some(x=>x.k===pf.orbiFx))ORBI_LOOK.fx=pf.orbiFx;
  }
  orbiLookApply();
}
async function orbiEquip(kind,key){
  if(kind==="glow"&&key!=="natural"&&!ownsItem("orbi_glow_"+key))return;
  if(kind==="fx"&&key&&!ownsItem("orbi_fx_"+key))return;
  if(kind==="glow")ORBI_LOOK.glow=key;
  if(kind==="fx")ORBI_LOOK.fx=key;
  const a=(typeof profAccount==="function")?profAccount():null;
  if(a){if(!a.profile)a.profile={pic:"",nick:"",about:""};a.profile.orbiGlow=ORBI_LOOK.glow;a.profile.orbiFx=ORBI_LOOK.fx;try{saveCurrentAccount();}catch(e){}}
  orbiLookApply();
  if((typeof sbServerSession==="function")&&sbServerSession()&&typeof SESSION!=="undefined"&&SESSION&&SESSION.uid){
    try{await sbCall(SB.from("profiles").update({orbi_glow:ORBI_LOOK.glow,orbi_effect:ORBI_LOOK.fx}).eq("id",SESSION.uid));}catch(e){}
  }
  try{renderStore();}catch(e){}
  storeToast(T("تم تجهيز شكل أوربي الجديد ✓","Orbi's new look is equipped ✓"));
}
function orbiLookName(){
  const parts=[];const g=orbiGlowMeta(ORBI_LOOK.glow);parts.push(LANG==="en"?g.en:g.ar);
  const fx=ORBI_FX.find(x=>x.k===ORBI_LOOK.fx);if(fx&&fx.k)parts.push(LANG==="en"?fx.en:fx.ar);
  return parts.join(" · ");
}
function orbiCardFoot(it,equipped){
  if(equipped)return `<span class="chip l1">${T("مجهّز الآن ✓","Equipped now ✓")}</span>`;
  if(!it.item||ownsItem(it.item))return `<button class="btn primary sm" data-orbi-equip="${it.kind}:${it.k}">${T("تجهيز","Equip")}</button>`;
  return `<span class="pricepill${(S.gems||0)<it.price?" cant":""}">💠 ${AR(it.price)}</span><button class="btn primary sm" data-buy="${it.item}">${T("شراء","Buy")}</button>`;
}
function orbiHeroHTML(){
  const tier=(typeof rankOf==="function")?rankOf(S.xp||0):null;
  const tierName=tier?tier.cur[0]:"";
  const hero=`<div class="storecard orbi-hero"><div class="orbi-hero-stage"><img class="orbi-hero-img" id="orbiHeroImg" src="${orbiPoseSrc("greeting")}" alt=""><div class="orbi-fx" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`
    +`<div class="grow"><div class="sc-name" style="font-size:1.05rem">${T("أوربي بشكله الحالي","Orbi in its current look")}</div>`
    +`<div style="margin-top:2px"><b>${escHTML(orbiLookName())}</b></div>`
    +`<div class="small" style="margin-top:6px">${T("رصيدك: ","Your balance: ")}<b>💠 ${AR(S.gems||0)}</b>${tierName?T(" · مستواك: "," · Your tier: ")+escHTML(tierName):""}</div>`
    +`<p class="small" style="margin-top:6px">${T("الشراء لا يقلل مستواك ولا نقاطك أبدًا، والشكل اللي تجهّزه يظهر في كل مكان يظهر فيه أوربي: صفحته ولوحته وزره العائم.","Buying never reduces your tier or your points, and the look you equip shows everywhere Orbi appears: its page, its panel and its floating button.")}</p></div></div>`;
  const glows=ORBI_GLOWS.map(g=>{
    const equipped=ORBI_LOOK.glow===g.k;
    return `<div class="storecard">`+(equipped?`<span class="sc-ribbon">${T("مجهّز ✓","Equipped ✓")}</span>`:"")
    +`<div class="sc-band" style="background:${g.band}"><span class="glowdot" style="background:${g.col};box-shadow:0 0 14px 3px ${g.col}"></span><div class="grow"><div class="sc-name">${escHTML(LANG==="en"?g.en:g.ar)}</div><div class="sc-bandsub">${T("توهج يلوّن هالة أوربي وحلقة زره العائم","A glow that colors Orbi's halo and its floating button ring")}</div></div><span class="sc-preview"><span class="orbi-mini" style="--mini-glow:${g.col}"><img loading="lazy" decoding="async" src="${orbiPoseSrc("greeting")}" alt=""></span></span></div>`
    +`<div class="sc-body"><div class="sc-foot">${orbiCardFoot({item:g.item,price:g.price,kind:"glow",k:g.k},equipped)}</div></div></div>`;
  }).join("");
  const fxs=ORBI_FX.map(f=>{
    const equipped=ORBI_LOOK.fx===f.k;
    return `<div class="storecard">`+(equipped?`<span class="sc-ribbon">${T("مجهّز ✓","Equipped ✓")}</span>`:"")
    +`<div class="sc-band" style="background:${f.band}"><span class="sc-bandicon">${f.icon}</span><div class="grow"><div class="sc-name">${escHTML(LANG==="en"?f.en:f.ar)}</div><div class="sc-bandsub">${escHTML(LANG==="en"?f.de:f.da)}</div></div></div>`
    +`<div class="sc-body"><div class="sc-foot">${orbiCardFoot({item:f.item,price:f.price,kind:"fx",k:f.k},equipped)}</div></div></div>`;
  }).join("");
  /* the accordion round split this renderer in two: orbiHeroHTML keeps
     the hero card at the very top of the store, and orbiStoreHTML now
     returns only the customization body (intro line plus the glow
     and effect groups) that lives inside its accordion section */
  return hero;
}
function orbiStoreHTML(){
  const glows=ORBI_GLOWS.map(g=>{
    const equipped=ORBI_LOOK.glow===g.k;
    return `<div class="storecard">`+(equipped?`<span class="sc-ribbon">${T("مجهّز ✓","Equipped ✓")}</span>`:"")
    +`<div class="sc-band" style="background:${g.band}"><span class="glowdot" style="background:${g.col};box-shadow:0 0 14px 3px ${g.col}"></span><div class="grow"><div class="sc-name">${escHTML(LANG==="en"?g.en:g.ar)}</div><div class="sc-bandsub">${T("توهج يلوّن هالة أوربي وحلقة زره العائم","A glow that colors Orbi's halo and its floating button ring")}</div></div><span class="sc-preview"><span class="orbi-mini" style="--mini-glow:${g.col}"><img loading="lazy" decoding="async" src="${orbiPoseSrc("greeting")}" alt=""></span></span></div>`
    +`<div class="sc-body"><div class="sc-foot">${orbiCardFoot({item:g.item,price:g.price,kind:"glow",k:g.k},equipped)}</div></div></div>`;
  }).join("");
  const fxs=ORBI_FX.map(f=>{
    const equipped=ORBI_LOOK.fx===f.k;
    return `<div class="storecard">`+(equipped?`<span class="sc-ribbon">${T("مجهّز ✓","Equipped ✓")}</span>`:"")
    +`<div class="sc-band" style="background:${f.band}"><span class="sc-bandicon">${f.icon}</span><div class="grow"><div class="sc-name">${escHTML(LANG==="en"?f.en:f.ar)}</div><div class="sc-bandsub">${escHTML(LANG==="en"?f.de:f.da)}</div></div></div>`
    +`<div class="sc-body"><div class="sc-foot">${orbiCardFoot({item:f.item,price:f.price,kind:"fx",k:f.k},equipped)}</div></div></div>`;
  }).join("");
  return `<p class="small" style="margin-top:0">${T("لوّن توهج أوربي وزوّده بمؤثرات مميزة — وبأسعار بسيطة.","Color Orbi's glow and add signature effects — all at simple prices.")}</p>`
    +`<h3 class="store-sec-h" style="margin-top:10px">${T("ألوان التوهج","Glow colors")}</h3><div class="storegrid">${glows}</div>`
    +`<h3 class="store-sec-h">${T("الحركات المميزة","Signature effects")}</h3><div class="storegrid">${fxs}</div>`;
}
/* ---------- animated profile pictures: five motion treatments ----------
   The learner buys a treatment for their OWN profile picture (items
   avatar_fx_breath / _shine / _particles / _orbit / _aurora, bought
   through buy_item like everything else; ownership = purchases rows).
   The equipped treatment is the item id on the learner's own profiles
   row (avatar_fx), written through the same profile self-update path
   as the Orbi look, and avatarFxWrap applies it wherever the picture
   renders. Buying equips immediately. Every card below previews the
   treatment LIVE on the learner's own current picture (the letter
   disc when they have no photo yet). */
const AVATAR_FX=[
  {item:"avatar_fx_breath",price:150,ar:"التنفّس الهادئ",en:"Gentle breath",band:"linear-gradient(120deg,#0e7490,#083344)",da:"تكبير بطيء ونبض هادئ لصورتك، كأنها تتنفس",de:"A slow gentle zoom, as if your picture is breathing"},
  {item:"avatar_fx_shine",price:200,ar:"لمعة الضوء",en:"Light shine",band:"linear-gradient(120deg,#b45309,#451a03)",da:"شريط ضوء ناعم يعبر صورتك كل شوية",de:"A soft band of light sweeps across your picture now and then"},
  {item:"avatar_fx_particles",price:250,ar:"الجسيمات الصاعدة",en:"Rising particles",band:"linear-gradient(120deg,#155e75,#0b2536)",da:"جسيمات صغيرة مضيئة تصعد حول صورتك",de:"Small glowing particles drift upward around your picture"},
  {item:"avatar_fx_orbit",price:300,ar:"الحلقة المدارية",en:"Orbit ring",band:"linear-gradient(120deg,#334155,#0b1120)",da:"حلقة مضيئة تدور ببطء حول صورتك",de:"A glowing ring slowly circles your picture"},
  {item:"avatar_fx_aurora",price:400,ar:"توهج الشفق",en:"Aurora glow",band:"linear-gradient(120deg,#0f766e,#1e1b4b)",da:"توهج ملوّن يتحرك ببطء خلف صورتك وحولها",de:"A shifting colored glow moves slowly behind and around your picture"}];
function avatarFxCatItem(item){return AVATAR_FX.find(x=>x.item===item)||null;}
function avatarFxPreviewHTML(item,px){
  const p=(typeof profOf==="function")?profOf():null;
  const frame=(typeof frameOfAccount==="function")?frameOfAccount((typeof profAccount==="function")?profAccount():null):"";
  let inner;
  if(p&&p.pic)inner=`<img class="avatar" style="width:${px}px;height:${px}px" src="${p.pic}" alt="">`;
  else{const nm=(typeof displayName==="function")?displayName():"?";inner=`<span class="avatar letter" style="width:${px}px;height:${px}px;font-size:${Math.max(11,Math.round(px*.48))}px">${escHTML(String(nm||"?").trim().charAt(0)||"?")}</span>`;}
  return avatarFxWrap(frameWrap(inner,frame,px),item);
}
function avatarFxCardFoot(it){
  const equipped=(typeof ownAvatarFx==="function")&&ownAvatarFx()===it.item;
  if(equipped)return `<span class="chip l1">${T("مُفعّلة الآن ✓","Active now ✓")}</span><button class="btn sm" data-avfx-off="1">${T("إيقاف","Unequip")}</button>`;
  if(ownsItem(it.item))return `<button class="btn primary sm" data-avfx-equip="${it.item}">${T("تفعيل","Equip")}</button>`;
  return `<span class="pricepill${(S.gems||0)<it.price?" cant":""}">💠 ${AR(it.price)}</span><button class="btn primary sm" data-buy="${it.item}">${T("شراء","Buy")}</button>`;
}
function avatarFxStoreHTML(){
  const cards=AVATAR_FX.map(it=>{
    const equipped=(typeof ownAvatarFx==="function")&&ownAvatarFx()===it.item;
    return `<div class="storecard">`+(equipped?`<span class="sc-ribbon">${T("مُفعّلة ✓","Active ✓")}</span>`:"")
    +`<div class="sc-band" style="background:${it.band}"><div class="grow"><div class="sc-name">${escHTML(LANG==="en"?it.en:it.ar)}</div><div class="sc-bandsub">${escHTML(LANG==="en"?it.de:it.da)}</div></div><span class="sc-preview">${avatarFxPreviewHTML(it.item,52)}</span></div>`
    +`<div class="sc-body"><div class="sc-foot">${avatarFxCardFoot(it)}</div></div></div>`;
  }).join("");
  return `<p class="small" style="margin-top:0">${T("معاينة حية على صورتك الحالية: الحركة اللي تفعّلها تظهر على صورتك في كل مكان في المنصة، في ملفك وترتيبك وقوائم أصدقائك وكورساتك.","A live preview on your current picture: the motion you activate shows on your picture everywhere on the platform, in your profile, the standings, your friends lists and your courses.")}</p>`
    +`<div class="storegrid" style="margin-top:10px">${cards}</div>`;
}
/* equip (item id) or unequip ("") the signed-in learner's OWN treatment:
   local profile first so every avatar re-renders at once, then the
   profiles.avatar_fx self-update on the server, exactly the Orbi path */
async function avatarFxEquip(item){
  if(item&&!ownsItem(item))return;
  const a=(typeof profAccount==="function")?profAccount():null;
  if(a){if(!a.profile)a.profile={pic:"",nick:"",about:""};a.profile.avatarFx=item||"";try{saveCurrentAccount();}catch(e){}}
  if(storeServer()&&typeof SESSION!=="undefined"&&SESSION&&SESSION.uid){
    try{await sbCall(SB.from("profiles").update({avatar_fx:item||null}).eq("id",SESSION.uid));}catch(e){}
  }
  try{syncProfileUI();}catch(e){}
  try{renderHub();}catch(e){}
  try{renderStore();}catch(e){}
  storeToast(item?T("تم تفعيل الحركة على صورتك ✓","The motion is now active on your picture ✓"):T("تم إيقاف حركة الصورة","Picture motion turned off"));
}
async function storeRefreshPurchases(){
  try{
    if(!((typeof sbServerSession==="function")&&sbServerSession()))return;
    const r=await sbCall(SB.from("purchases").select("item_key,price,created_at").eq("user_id",SESSION.uid).order("created_at",{ascending:true}).limit(500));
    if(!r.error&&Array.isArray(r.data))SB_PURCHASES=r.data;
  }catch(e){}
  try{renderStore();}catch(e){}
  try{renderVault();}catch(e){}
}
/* ---------- titles & accent themes ---------- */
function ownTitleKey(){const p=(typeof profOf==="function")?profOf():null;return (p&&p.title)||"";}
function ownThemeKey(){const p=(typeof profOf==="function")?profOf():null;return (p&&p.theme)||"";}
function titleLabel(key){const m=TITLE_META[key];return m?(LANG==="en"?m.en:m.ar):"";}
function titleChipHTML(key){
  if(!key||!TITLE_META[key])return "";
  return ` <span class="chip l1">${escHTML(titleLabel(key))}</span>`;
}
function syncTitleChips(){
  const lbl=titleLabel(ownTitleKey());
  ["profTitleChip"].forEach(id=>{
    const el=document.getElementById(id);if(!el)return;
    el.style.display=lbl?"":"none";el.textContent=lbl;
  });
}
function applyAccentTheme(key){
  const de=document.documentElement;
  if(key&&THEME_META[key])de.setAttribute("data-accent",key);
  else de.removeAttribute("data-accent");
}
/* ---------- store errors ---------- */
function storeErrText(raw,gift){
  const m=String(raw||"");
  if(m.indexOf("insufficient_gems")>=0)return T("جواهرك لا تكفي لهذا الشراء.","Your gems are not enough for this purchase.");
  if(m.indexOf("already_owned")>=0)return gift?T("الحزمة دي عند صاحبك أصلًا.","Your friend already owns this bundle."):T("الحزمة دي عندك أصلًا.","You already own this bundle.");
  if(m.indexOf("not_owned")>=0)return T("أنت لا تملك هذا العنصر.","You do not own this item.");
  if(m.indexOf("no_such_user")>=0)return T("المستخدم ده مش موجود.","That user does not exist.");
  if(m.indexOf("not_signed_in")>=0)return T("لازم تسجّل الدخول بحسابك الأول.","You must sign in first.");
  if(m.indexOf("bad_item")>=0)return T("العنصر ده مش متاح في المتجر.","That item is not available in the store.");
  if(m.indexOf("bad_value")>=0)return T("القيمة دي مش صالحة للعنصر ده.","That value is not valid for this item.");
  return T("حصل خطأ — حاول تاني.","Something went wrong — please try again.");
}
/* the insufficient-balance answer, shared by the client-side pre-check
   (Buy tap and Confirm tap) and the server-error backstop: it always
   names the live balance and the price, in the user's language */
function storeInsuffMsg(price){
  return T("لا يتوفر رصيد كافٍ 💎 — رصيدك الحالي "+AR(S.gems||0)+" جوهرة والمطلوب "+AR(price),
           "Insufficient gems balance 💎 — you have "+AR(S.gems||0)+", this needs "+AR(price));
}
/* ---------- the store's OWN on-screen feedback ----------
   Root cause of the "dead Buy button": the app-wide toast() helper is
   scoped inside the Theory-PDF module and is NOT a global, so every
   store toast silently no-opped — and the only other feedback (the
   #storeMsg line) renders at the very bottom of the store zone, below
   the whole gift section, far off-screen from the Buy button on a
   phone. A tap therefore changed nothing the user could see.
   storeToast guarantees every store tap answers on screen: a fixed
   pill in the app's toast styling that cannot be missed.
   NO-SCROLL RULE (owner order): pressing Buy / Gift / Confirm must
   NEVER scroll the page. Feedback is the fixed pill, and the purchase
   confirmation is a body-level modal (#storeModalRoot, a direct child
   of <body>): a dimmed backdrop over the whole viewport with one
   centered card — it appears in place, wherever the user is, and can
   never be anchored to the long settings page by a transformed
   ancestor. There is deliberately no scroll helper in any store path. */
let STORE_TOAST_T=null;
function storeToast(msg){
  try{
    const old=document.getElementById("storeToast");if(old)old.remove();
    const t=document.createElement("div");t.id="storeToast";t.setAttribute("role","status");t.textContent=msg;
    t.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:92px;z-index:300;background:#123c38;color:#fff;padding:10px 18px;border-radius:99px;font-size:.92rem;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,.25);max-width:92vw;text-align:center;line-height:1.6";
    document.body.appendChild(t);
    if(STORE_TOAST_T)clearTimeout(STORE_TOAST_T);
    STORE_TOAST_T=setTimeout(()=>{const el=document.getElementById("storeToast");if(el)el.remove();},4200);
  }catch(e){}
}
/* ---------- store rendering ---------- */
const STORE={confirm:null,busy:false,msg:"",giftBundle:"gold",giftUid:null,giftName:"",_syncP:null};
function storeServer(){return (typeof sbServerSession==="function")&&sbServerSession();}
/* ---------- store balance sync ----------
   S.gems is loaded once at sign-in; a server-side change mid-session
   (an owner grant, a tier-up landing while the user is online) used to
   leave the store working on a stale balance, and the client-side
   pre-check blocked purchases the server would have honoured — the
   purchase never even reached the server. storeSyncGems re-reads the
   user's OWN gems_ledger rows and adopts their sum, the same source
   sign-in hydration uses. On any failure S.gems is left untouched and
   the sync stays silent. The in-flight promise lives on STORE._syncP
   so callers (storeAskConfirm) can await the fresh balance first. */
function storeSyncGems(){
  if(STORE._syncP)return STORE._syncP;
  if(!storeServer())return Promise.resolve();
  const uid=SESSION.uid;
  const p=(async()=>{
    try{
      const rows=await sbReadRows(()=>SB.from("gems_ledger").select("amount").eq("user_id",uid).limit(4000));
      if(rows){
        S.gems=rows.reduce((s,r)=>s+((r&&r.amount)||0),0);
        try{refreshGemUI();}catch(e){}
        const bal=document.getElementById("storeGemBal");
        if(bal)bal.textContent=AR(S.gems||0);
      }
    }catch(e){}
    if(STORE._syncP===p)STORE._syncP=null;
  })();
  STORE._syncP=p;
  return p;
}
function storeAvatarInner(px){
  const p=(typeof profOf==="function")?profOf():null;
  if(p&&p.pic)return avatarFxWrap(`<img class="avatar" style="width:${px}px;height:${px}px" src="${p.pic}" alt="">`,(typeof ownAvatarFx==="function")?ownAvatarFx():"");
  const nm=(typeof displayName==="function")?displayName():"?";
  return avatarFxWrap(`<span class="avatar letter" style="width:${px}px;height:${px}px;font-size:${Math.max(11,Math.round(px*.48))}px">${escHTML(String(nm||"?").trim().charAt(0)||"?")}</span>`,(typeof ownAvatarFx==="function")?ownAvatarFx():"");
}
function bundleContentsHTML(b){
  const chips=b.frames.map(f=>`<span class="chip" style="display:inline-flex;align-items:center;gap:6px">${frameWrap(storeAvatarInner(26),f,26)} ${escHTML(LANG==="en"?FRAME_META[f].en:FRAME_META[f].ar)}</span>`).join(" ");
  return chips+` <span class="chip l1">🏷️ ${T("لقب: ","Title: ")}${escHTML(titleLabel(b.title))}</span>`
    +` <span class="chip">🎨 <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${THEME_META[b.theme].dot}"></span> ${escHTML(LANG==="en"?THEME_META[b.theme].en:THEME_META[b.theme].ar)}</span>`;
}
/* ---------- store accordion (formatting round) ----------
   Every store category is its own collapsible section under the gems
   balance and the Orbi hero card. The open state is remembered across
   re-renders, so buying or equipping never collapses the section the
   learner is standing in. Only the first section (bundles) starts
   open. Presentation only: prices, buy and equip flows, ownership
   states and server calls are exactly as before. */
const STORE_ACC={bundles:true,orbi:false,avfx:false,ess:false,gift:false};
function storeAccHTML(key,title,hint,body){
  const open=!!STORE_ACC[key];
  return `<div class="acc${open?" open":""}"><button type="button" class="acc-h" data-acc-t="${key}" aria-expanded="${open?"true":"false"}"><span class="grow"><span class="acc-t">${title}</span><span class="acc-hint">${hint}</span></span><svg class="acc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="acc-b"><div class="acc-in"><div class="acc-pad">${body}</div></div></div></div>`;
}
function renderStore(){
  const zone=document.getElementById("storeZone");if(!zone)return;
  const bal=document.getElementById("storeGemBal");if(bal)bal.textContent=AR(S.gems||0);
  try{orbiLookSync();}catch(e){}
  if(!storeServer()){
    const guest=(typeof SESSION!=="undefined"&&SESSION&&SESSION.mode==="guest");
    zone.innerHTML=`<p class="small" style="border:1px dashed var(--line);border-radius:10px;padding:10px 12px">${guest
      ?T("أنت تتصفح كزائر دلوقتي — والمتجر متاح للحسابات المسجّلة بس، عشان مشترياتك تتربط بحسابك وتفضل معاك. أنشئ حسابًا أو سجّل الدخول وارجع اشتري.","You are browsing as a guest right now — the store is available to registered accounts only, so your purchases stay tied to your account. Create an account or sign in, then come back and shop.")
      :T("المشتريات بتتم من حسابك المسجّل على السيرفر — سجّل الدخول بحسابك الأونلاين (أو ارجع لما يكون الاتصال متاحًا) وارجع اشتري.","Purchases run through your registered server account — sign in with your online account (or come back when the connection is available) and shop.")}</p><button type="button" class="btn primary block" id="storeLoginBtn" style="margin-top:10px">${T("تسجيل الدخول أو إنشاء حساب","Sign in or create an account")}</button>`;
    const slb=zone.querySelector("#storeLoginBtn");
    if(slb)slb.onclick=()=>showScreen("scr-login");
    return;
  }
  const owned=ownedBundles();
  const bundles=STORE_BUNDLES.map(b=>{
    const has=owned.has(b.k);
    return `<div class="storecard">`
      +(has?`<span class="sc-ribbon">${T("في خزنتك ✓","In your vault ✓")}</span>`:"")
      +`<div class="sc-band" style="background:${BUNDLE_GRAD[b.k]}"><span class="sc-bandicon">${b.icon}</span><div class="grow"><div class="sc-name">${escHTML(LANG==="en"?b.en:b.ar)}</div><div class="sc-bandsub">${T("حزمة كاملة: إطار ولقب وثيم بلونها","A complete bundle: a frame, a title and a matching theme")}</div></div><span class="sc-preview">${frameWrap(storeAvatarInner(46),b.frames[0],46)}</span></div>`
      +`<div class="sc-body"><div style="display:flex;flex-wrap:wrap;gap:6px">${bundleContentsHTML(b)}</div>`
      +`<div class="sc-foot">${has?`<span class="small">${T("بدّل بين ممتلكاتك من «خزنتي» تحت","Switch your items from “My vault” below")}</span>`:`<span class="pricepill${(S.gems||0)<b.price?" cant":""}">💠 ${AR(b.price)}</span><button class="btn primary sm" data-buy="bundle:${b.k}">${T("شراء","Buy")}</button>`}</div></div></div>`;
  }).join("");
  const ess=STORE_ESSENTIALS.map(it=>{
    const extra=it.item==="shield"?`<div class="sc-desc">${T("عندك دلوقتي: ","You currently hold: ")}<b>${AR(shieldsAvailable())}</b> ${T("درع — يقدر يتراكم","shields — they stack up")}</div>`
      :it.item==="daily_extra"?`<div class="sc-desc">${T("محاولات إضافية اشتريتها النهاردة: ","Extra attempts bought today: ")}<b>${AR(dailyExtrasToday())}</b></div>`:"";
    return `<div class="storecard ess"><div class="sc-band" style="background:${ESS_GRAD[it.item]}"><span class="sc-bandicon">${it.icon}</span><div class="sc-name">${escHTML(LANG==="en"?it.en:it.ar)}</div></div>`
      +`<div class="sc-body"><div class="sc-desc">${LANG==="en"?it.de:it.da}</div>${extra}`
      +`<div class="sc-foot"><span class="pricepill${(S.gems||0)<it.price?" cant":""}">💠 ${AR(it.price)}</span><button class="btn primary sm" data-buy="${it.item}">${T("شراء","Buy")}</button></div></div></div>`;
  }).join("");
  zone.innerHTML=
    `<p class="small">${T("بتكسب الجيمز من سلسلة الدخول اليومية، وترقيات الرتب، ودعوات الأصدقاء، وهدايا المالك.","You earn gems from the daily login streak, tier promotions, friend invites and owner gifts.")}</p>`
    +orbiHeroHTML()
    +storeAccHTML("bundles",T("حزم الإطارات والألقاب والثيمات","Frame, title and theme bundles"),AR(STORE_BUNDLES.length)+" "+T("حزم","bundles"),`<div class="storegrid" style="margin-top:0">${bundles}</div>`)
    +storeAccHTML("orbi",T("تخصيص أوربي","Orbi Customization"),T("توهجات ومؤثرات لأوربي","Glows and effects for Orbi"),orbiStoreHTML())
    +storeAccHTML("avfx",T("الصورة الشخصية المتحركة","Animated Profile Picture"),T("خمس حركات حية لصورتك الشخصية","Five live motions for your profile picture"),avatarFxStoreHTML())
    +storeAccHTML("ess",T("أساسيات","Essentials"),T("درع السلسلة ومحاولة إضافية لتحدي اليوم","A streak shield and an extra daily attempt"),`<div class="storegrid" style="margin-top:0">${ess}</div>`)
    +storeAccHTML("gift",T("🎁 إهداء حزمة لصديق","🎁 Gift a bundle to a friend"),T("الحزمة توصل لصديقك فورًا","The bundle reaches your friend at once"),
      `<p class="small" style="margin-top:0">${T("اختار الحزمة والصديق — الحزمة بتوصله فورًا وبيتلبس أول إطار فيها تلقائيًا، وبيوصله إشعار بالهدية.","Pick the bundle and the friend — it reaches them at once, its first frame is auto-worn, and they get a gift notification.")}</p>`
      +`<div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px" id="storeGiftBundles">${STORE_BUNDLES.map(b=>`<button class="btn sm${(S.gems||0)<b.price?" storecant":""}" data-gbundle="${b.k}" style="${STORE.giftBundle===b.k?"background:var(--amber-bg);border-color:var(--amber)":""}">${b.icon} ${escHTML(LANG==="en"?b.en:b.ar)} · ${AR(b.price)} 💠</button>`).join("")}</div>`
      +`<div id="storeGiftUsers" style="max-height:230px;overflow:auto;margin-top:6px"></div>`
      +`<button class="btn primary" id="storeGiftBtn" style="margin-top:10px">${T("إهداء الحزمة","Gift the bundle")}</button>`)
    +`<p class="small" id="storeMsg" style="margin-top:8px;min-height:1em">${escHTML(STORE.msg||"")}</p>`;
  zone.querySelectorAll("[data-acc-t]").forEach(h=>{h.onclick=()=>{const k=h.dataset.accT;STORE_ACC[k]=!STORE_ACC[k];const acc=h.parentElement;if(acc){acc.classList.toggle("open",STORE_ACC[k]);h.setAttribute("aria-expanded",STORE_ACC[k]?"true":"false");}};});
  zone.querySelectorAll("[data-buy]").forEach(btn=>{btn.onclick=()=>{storeAskConfirm(btn.dataset.buy,null,"");};});
  zone.querySelectorAll("[data-orbi-equip]").forEach(btn=>{btn.onclick=()=>{const pr=String(btn.dataset.orbiEquip||"").split(":");orbiEquip(pr[0],pr[1]||"");};});
  zone.querySelectorAll("[data-avfx-equip]").forEach(btn=>{btn.onclick=()=>{avatarFxEquip(btn.dataset.avfxEquip);};});
  zone.querySelectorAll("[data-avfx-off]").forEach(btn=>{btn.onclick=()=>{avatarFxEquip("");};});
  zone.querySelectorAll("[data-gbundle]").forEach(btn=>{btn.onclick=()=>{STORE.giftBundle=btn.dataset.gbundle;STORE.msg="";renderStore();};});
  const gb=document.getElementById("storeGiftBtn");
  if(gb)gb.onclick=()=>{
    if(!STORE.giftUid){STORE.msg=T("اختار الصديق اللي هتهدي له الحزمة الأول.","Choose the friend to gift first.");storeToast(STORE.msg);renderStore();return;}
    storeAskConfirm("bundle:"+STORE.giftBundle,STORE.giftUid,STORE.giftName);
  };
  renderStoreGiftUsers();
  renderStoreConfirm();
}
function renderStoreGiftUsers(){
  const box=document.getElementById("storeGiftUsers");if(!box)return;
  const hint=`<p class="small" style="margin-top:8px">${T("الإهداء بيكون لأصدقائك بس — ","Gifting is to your friends only — ")}<button type="button" class="frlink" data-gofriends>${T("ضيف أصدقاءك بمعرفهم من شاشة الأصدقاء","Add your friends by their ID from the Friends screen")}</button></p>`;
  const wireHint=()=>{const go=box.querySelector("[data-gofriends]");if(go)go.onclick=()=>showScreen("scr-friends");};
  const F=window.FRIENDS;
  if(!(typeof friendsLoad==="function")||!F||!F.loaded){
    box.innerHTML=`<div aria-busy="true"><div class="skl-row"><div class="skl" style="width:30px;height:30px;border-radius:50%"></div><div class="skl skl-line"></div></div><div class="skl-row"><div class="skl" style="width:30px;height:30px;border-radius:50%"></div><div class="skl skl-line" style="width:76%"></div></div></div><p class="small">${T("جارٍ تحميل أصدقائك…","Loading your friends…")}</p>`+hint;wireHint();
    if(typeof friendsLoad==="function")friendsLoad().then(()=>{try{renderStoreGiftUsers();}catch(e){}});
    return;
  }
  const list=F.list||[];
  if(STORE.giftUid&&!list.some(u=>u.uid===STORE.giftUid)){STORE.giftUid=null;STORE.giftName="";}
  const gb=document.getElementById("storeGiftBtn");
  if(!list.length){if(gb)gb.style.display="none";box.innerHTML=hint;wireHint();return;}
  if(gb)gb.style.display="";
  box.innerHTML=list.map(u=>`<div class="owrow" data-sfriend="${escHTML(u.uid)}" style="cursor:pointer;${STORE.giftUid===u.uid?"background:var(--amber-bg);border-radius:8px;padding-inline:6px":""}">${(typeof anyAvatarHTML==="function")?anyAvatarHTML(u.name,u.pic||"",30,u.frame||"",u.fx||""):""}<span class="grow"><b>${escHTML(u.name)}</b>${u.nick?` <span class="small">@${escHTML(u.nick)}</span>`:""}</span>${STORE.giftUid===u.uid?`<span class="chip l1">${T("مختار","Selected")}</span>`:""}</div>`).join("")+hint;
  box.querySelectorAll("[data-sfriend]").forEach(r=>{r.onclick=()=>{const u=list.find(x=>x.uid===r.dataset.sfriend);if(!u)return;STORE.giftUid=u.uid;STORE.giftName=u.name;STORE.msg="";renderStoreGiftUsers();renderStoreConfirm();};});
  wireHint();
}
function storeItemLabel(item){
  const af=avatarFxCatItem(item);if(af)return LANG==="en"?af.en:af.ar;
  const oi=orbiCatItem(item);if(oi)return LANG==="en"?oi.en:oi.ar;
  if(item.indexOf("bundle:")===0){const b=STORE_BUNDLES.find(x=>"bundle:"+x.k===item);return b?(LANG==="en"?b.en:b.ar):item;}
  const e=STORE_ESSENTIALS.find(x=>x.item===item);return e?(LANG==="en"?e.en:e.ar):item;
}
function storeItemPrice(item){
  const af=avatarFxCatItem(item);if(af)return af.price;
  const oi=orbiCatItem(item);if(oi)return oi.price;
  if(item.indexOf("bundle:")===0){const b=STORE_BUNDLES.find(x=>"bundle:"+x.k===item);return b?b.price:0;}
  const e=STORE_ESSENTIALS.find(x=>x.item===item);return e?e.price:0;
}
async function storeAskConfirm(item,target,targetName){
  if(STORE.busy)return; /* a purchase is in flight — never stack a second one */
  /* if a balance sync is in flight (started when the store screen was
     entered), wait for it so the pre-check below judges the server-true
     balance, not the sign-in snapshot */
  if(STORE._syncP){try{await STORE._syncP;}catch(e){}}
  /* CLIENT-SIDE BALANCE PRE-CHECK: if the live balance (S.gems) is below
     the price, answer immediately — inline in the store and as a toast —
     and never open the confirmation or call buy_item. The server-side
     insufficient_gems mapping stays as the backstop in storeDoBuy. */
  const price=storeItemPrice(item);
  if((S.gems||0)<price){
    STORE.confirm=null;
    STORE.msg=storeInsuffMsg(price);
    storeToast(STORE.msg);
    try{renderStore();}catch(e){}
    return;
  }
  STORE.confirm={item:item,target:target||null,targetName:targetName||""};
  STORE.msg="";
  renderStoreConfirm();
  const z=document.getElementById("storeZone");if(z)renderStoreMsg();
  /* the confirmation is a body-level modal (see the #storeModalRoot
     CSS) — it appears centered over the page; the page never scrolls */
}
function renderStoreMsg(){const m=document.getElementById("storeMsg");if(m)m.textContent=STORE.msg||"";}
/* the confirmation modal root: a direct child of <body>, created once
   and reused — the same structural cure as storeToast. It must never
   live inside a .screen: on phones a transformed/animated ancestor
   turns position:fixed into page-anchored positioning, and the card
   would land far down the long Settings page, invisible. */
function storeModalRoot(){
  let root=document.getElementById("storeModalRoot");
  if(!root){
    root=document.createElement("div");root.id="storeModalRoot";
    /* tapping the dimmed backdrop itself (not the card) cancels, exactly
       like إلغاء — and never while a purchase is in flight */
    root.addEventListener("click",e=>{
      if(e.target===root&&!STORE.busy){STORE.confirm=null;renderStoreConfirm();}
    });
    document.body.appendChild(root);
  }
  return root;
}
function renderStoreConfirm(){
  const root=storeModalRoot();
  const c=STORE.confirm;
  if(!c){root.innerHTML="";root.classList.remove("on");return;}
  const price=storeItemPrice(c.item),label=storeItemLabel(c.item);
  const what=c.target
    ?T("هتهدي «"+label+"» لـ "+escHTML(c.targetName)+" بـ "+AR(price)+" جوهرة؟","Gift “"+label+"” to "+escHTML(c.targetName)+" for "+AR(price)+" gems?")
    :T("هتشتري «"+label+"» بـ "+AR(price)+" جوهرة؟","Buy “"+label+"” for "+AR(price)+" gems?");
  root.innerHTML=`<div class="storecard-modal"><b>${what}</b><div class="row" style="margin-top:10px"><button class="btn primary sm" id="storeBuyYes" ${STORE.busy?"disabled":""}>${STORE.busy?T("جارٍ التنفيذ…","Working…"):T("تأكيد","Confirm")}</button><button class="btn sm" id="storeBuyNo" ${STORE.busy?"disabled":""}>${T("إلغاء","Cancel")}</button></div></div>`;
  root.classList.add("on");
  const yes=document.getElementById("storeBuyYes"),no=document.getElementById("storeBuyNo");
  if(yes)yes.onclick=storeDoBuy;
  if(no)no.onclick=()=>{STORE.confirm=null;renderStoreConfirm();};
}
function refreshGemUI(){
  const gc=document.getElementById("gemsChip");if(gc)gc.textContent=AR(S.gems||0);
  const gb=document.getElementById("invGemBal");if(gb)gb.textContent=AR(S.gems||0);
  const sb2=document.getElementById("storeGemBal");if(sb2)sb2.textContent=AR(S.gems||0);
  /* the owner panel's session-gems stat is rendered once with the panel;
     keep it live here too, so a purchase never leaves it one step behind */
  const og=document.getElementById("owSessGems");if(og)og.textContent=AR(S.gems||0);
}
async function storeDoBuy(){
  const c=STORE.confirm;
  if(!c||STORE.busy)return;
  if(!storeServer()){STORE.msg=T("سجّل الدخول بحسابك الأونلاين الأول عشان تشتري.","Sign in with your online account first to buy.");STORE.confirm=null;storeToast(STORE.msg);renderStore();return;}
  /* FINAL BALANCE GUARD — this runs BEFORE the buy_item RPC below, so an
     insufficient balance can never reach the server: if the balance fell
     below the price since the confirmation opened, answer locally. */
  if((S.gems||0)<storeItemPrice(c.item)){
    STORE.msg=storeInsuffMsg(storeItemPrice(c.item));
    storeToast(STORE.msg);
    STORE.confirm=null;
    try{renderStore();}catch(e){}
    return;
  }
  STORE.busy=true;renderStoreConfirm();
  try{
    const r=await sbCall(SB.rpc("buy_item",{p_item:c.item,p_target:c.target||null}));
    if(r&&r.error)throw new Error(r.error.message||String(r.error));
    if(r&&typeof r.data==="number")S.gems=r.data;
    /* buy_item returns a TABLE, so r.data is an array of one row
       {item, price, new_balance} — adopt the server's new balance at once */
    if(r&&Array.isArray(r.data)&&r.data.length&&typeof r.data[0].new_balance==="number")S.gems=r.data[0].new_balance;
    STORE.confirm=null;
    if(!c.target&&c.item.indexOf("bundle:")===0){
      /* a bought bundle auto-wears its full set — first frame, title and
         theme (the server sets them on the profile) — mirror all three
         locally at once and apply them immediately, the way
         equipCosmetic does, and say so */
      const b=STORE_BUNDLES.find(x=>"bundle:"+x.k===c.item);
      const a=(typeof profAccount==="function")?profAccount():null;
      if(b&&a&&a.profile){
        a.profile.frame=b.frames[0];
        a.profile.title=b.title;
        a.profile.theme=b.theme;
        try{applyAccentTheme(b.theme);}catch(e){}
        try{syncTitleChips();}catch(e){}
      }
      try{saveCurrentAccount();}catch(e){}
      try{syncProfileUI();}catch(e){}
      STORE.msg=T("تم شراء «"+storeItemLabel(c.item)+"» — وتم ارتداء إطارها ✓","Bought “"+storeItemLabel(c.item)+"” — its frame is now worn ✓");
      storeToast(STORE.msg);
    }else if(c.target){
      STORE.msg=T("تم إهداء «"+storeItemLabel(c.item)+"» لـ "+c.targetName+" 🎁","Gifted “"+storeItemLabel(c.item)+"” to "+c.targetName+" 🎁");
      storeToast(STORE.msg);
    }else{
      STORE.msg=T("تم شراء «"+storeItemLabel(c.item)+"» بنجاح ✓","Bought “"+storeItemLabel(c.item)+"” successfully ✓");
      storeToast(STORE.msg);
    }
    refreshGemUI();
    await storeSyncGems();
    await storeRefreshPurchases();
    /* buying an animated-picture treatment equips it immediately, the
       same buy-then-wear feel as the rest of the store */
    if(!c.target&&c.item.indexOf("avatar_fx_")===0){try{await avatarFxEquip(c.item);}catch(e){}}
  }catch(e){
    /* backstop: the balance changed between the pre-check and the server
       call — the server's insufficient_gems gets the same named message */
    STORE.msg=(String(e&&e.message||"").indexOf("insufficient_gems")>=0)
      ?storeInsuffMsg(storeItemPrice(c.item))
      :storeErrText(e&&e.message,!!c.target);
    STORE.confirm=null;
    storeToast(STORE.msg);
  }
  STORE.busy=false;
  try{renderStore();}catch(e){}
}
/* ---------- THE VAULT («خزنتي»): equip frames / titles / themes ---------- */
async function equipCosmetic(kind,value){
  const msg=document.getElementById("vaultMsg");
  const fail=t=>{if(msg)msg.textContent=t;};
  if(!storeServer()){fail(T("تجهيز الإطارات والألقاب والثيمات بيتم من حسابك الأونلاين — سجّل الدخول بحسابك على السيرفر الأول.","Equipping frames, titles and themes runs through your online account — sign in with your server account first."));return;}
  try{
    const r=await sbCall(SB.rpc("equip_cosmetic",{p_kind:kind,p_value:value}));
    if(r&&r.error)throw new Error(r.error.message||String(r.error));
    const a=(typeof profAccount==="function")?profAccount():null;
    if(a){
      if(!a.profile)a.profile={pic:"",nick:"",about:""};
      if(kind==="frame")a.profile.frame=value;
      if(kind==="title")a.profile.title=value;
      if(kind==="theme")a.profile.theme=value;
      try{saveCurrentAccount();}catch(e){}
    }
    if(kind==="theme")applyAccentTheme(value);
    if(kind==="title")syncTitleChips();
    if(kind==="frame"){try{syncProfileUI();}catch(e){} const pv=document.getElementById("pfPreview"); if(pv&&(typeof pfPendingPic==="undefined"||pfPendingPic===undefined))pv.innerHTML=avatarHTML(56);}
    if(msg)msg.textContent=T("تم التجهيز ✓","Equipped ✓");
    renderVault();
  }catch(e){
    /* failure: say it plainly and keep the old value everywhere */
    fail(storeErrText(e&&e.message,false));
  }
}
function renderVault(){
  const fw=document.getElementById("vaultFrames"),tw=document.getElementById("vaultTitles"),hw=document.getElementById("vaultThemes");
  if(!fw||!tw||!hw)return;
  const a=(typeof profAccount==="function")?profAccount():null;
  const p=(typeof profOf==="function")?profOf():null;
  const worn=a?frameOfAccount(a):"";
  const order=["crown","gold","diamond","galaxy","rose","bolt","flame","leaf"];
  const frames=order.filter(f=>ownedFramesSet().has(f));
  const eqTag=` <span class="vtag">${T("مُجهّز","Equipped")}</span>`;
  fw.innerHTML=(frames.length?frames.map(f=>`<button class="framechip ${worn===f?"on":""}" data-vframe="${f}">${frameWrap(storeAvatarInner(26),f,26)}<span>${escHTML(LANG==="en"?FRAME_META[f].en:FRAME_META[f].ar)}</span>${worn===f?eqTag:""}</button>`).join("")
    :`<span class="small">${T("لسه معندكش إطارات — اشتري حزمة من المتجر أو استنى هدية.","No frames yet — buy a bundle from the store or wait for a gift.")}</span>`)
    +`<button class="framechip ${!worn?"on":""}" data-vframe="">${T("بدون إطار","No frame")}${!worn?eqTag:""}</button>`;
  const titles=Object.keys(TITLE_META).filter(k=>ownedTitlesSet().has(k));
  const curTitle=(p&&p.title)||"";
  tw.innerHTML=(titles.length?titles.map(k=>`<button class="framechip ${curTitle===k?"on":""}" data-vtitle="${k}"><span>${escHTML(titleLabel(k))}</span>${curTitle===k?eqTag:""}</button>`).join("")
    :`<span class="small">${T("لسه معندكش ألقاب — الألقاب بتيجي مع حزم المتجر.","No titles yet — titles come with the store bundles.")}</span>`)
    +`<button class="framechip ${!curTitle?"on":""}" data-vtitle="">${T("بدون لقب","No title")}${!curTitle?eqTag:""}</button>`;
  const themes=Object.keys(THEME_META).filter(k=>ownedThemesSet().has(k));
  const curTheme=(p&&p.theme)||"";
  hw.innerHTML=(themes.length?themes.map(k=>`<button class="framechip ${curTheme===k?"on":""}" data-vtheme="${k}"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${THEME_META[k].dot}"></span><span>${escHTML(LANG==="en"?THEME_META[k].en:THEME_META[k].ar)}</span>${curTheme===k?eqTag:""}</button>`).join("")
    :`<span class="small">${T("لسه معندكش ثيمات — الثيمات بتيجي مع حزم المتجر.","No themes yet — themes come with the store bundles.")}</span>`)
    +`<button class="framechip ${!curTheme?"on":""}" data-vtheme="">${T("الثيم الأساسي","Default theme")}${!curTheme?eqTag:""}</button>`;
  fw.querySelectorAll("[data-vframe]").forEach(b=>{b.onclick=()=>equipCosmetic("frame",b.dataset.vframe);});
  tw.querySelectorAll("[data-vtitle]").forEach(b=>{b.onclick=()=>equipCosmetic("title",b.dataset.vtitle);});
  hw.querySelectorAll("[data-vtheme]").forEach(b=>{b.onclick=()=>equipCosmetic("theme",b.dataset.vtheme);});
}
/* ---------- streak shield bridge (called by checkLoginStreak) ---------- */
async function shieldBridgeDay(missedDay){
  try{
    const base=new Date(missedDay*86400000);
    const mid=new Date(base.getUTCFullYear(),base.getUTCMonth(),base.getUTCDate(),12,0,0,0);
    const r=await sbCall(SB.rpc("consume_shield",{p_ts:mid.toISOString()}));
    return !(r&&r.error);
  }catch(e){return false;}
}
/* ---------- daily extra on the Home card ---------- */
let DAILY_EXTRA_RUN=false;
function storeDailyExtraUI(){
  const btn=document.getElementById("dailyExtraBtn");if(!btn)return;
  const registered=(typeof SESSION!=="undefined"&&SESSION&&(SESSION.mode==="user"||SESSION.mode==="owner"));
  const left=dailyExtrasLeft();
  if(registered&&S.dailyDay===localDayNum()&&left>0){
    btn.style.display="block";
    btn.textContent=T("استخدم محاولة إضافية 🎯 (فاضل ","Use an extra attempt 🎯 (")+AR(left)+T(")"," left)");
    btn.onclick=()=>{DAILY_EXTRA_RUN=true;const dc=dailyChallenge();openExp(dc.exp.n);};
  }else{
    btn.style.display="none";
  }
  const dt=document.getElementById("dailyText");
  if(dt&&S.dailyBest&&S.dailyBest.day===localDayNum()&&S.dailyDay===localDayNum()){
    dt.textContent+=T(" أفضل دقة النهاردة: "," Today's best accuracy: ")+AR(S.dailyBest.acc)+"٪.";
  }
}
/* ---------- hooks: re-render the store/vault/chips with the app's own flows ---------- */
const _rhStore=renderHome;
renderHome=function(){_rhStore();try{storeDailyExtraUI();}catch(e){}};
const _ssStore=showScreen;
showScreen=function(id){_ssStore(id);if(id==="scr-store"){try{storeSyncGems();}catch(e){}try{renderStore();}catch(e){}try{renderVault();}catch(e){}}};
const _alStore=applyLang;
applyLang=function(l){_alStore(l);try{renderStore();}catch(e){}try{renderVault();}catch(e){}try{syncTitleChips();}catch(e){}};
const _raStore=renderAll;
renderAll=function(){_raStore();try{renderStore();}catch(e){}try{syncTitleChips();}catch(e){}};
const _pfFillStore=pfFillForm;
pfFillForm=function(){_pfFillStore();try{renderVault();}catch(e){}};
const _spStore=syncProfileUI;
syncProfileUI=function(){_spStore();try{syncTitleChips();}catch(e){}};
try{applyAccentTheme(ownThemeKey());}catch(e){}
try{syncTitleChips();}catch(e){}
try{applyLang(LANG);}catch(e){}
