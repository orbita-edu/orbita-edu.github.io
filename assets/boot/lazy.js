"use strict";
/* ============================================================
   LAZY LOADER (2026-12-12): radical performance split.
   Boot used to download and execute 631 scripts (18.2 MB)
   before the platform was whole: every experiment's theory,
   prep, workspace, Orbi guide, free play, sound, descriptor
   and bench texts, plus Orbi chat and the book worlds.
   Now boot loads only the core (sign-in, home, catalogue,
   accounts, settings). Each experiment's theory + bench
   pack loads on demand the first time that experiment is
   opened (openExp gate below), the shared lab engine loads
   once with the first experiment, Orbi loads when its
   screen opens, and the book worlds load with Courses.
   Chunk order inside every pack is the original boot order,
   so every wrapper chain behaves exactly as before.
   ============================================================ */
(function(){
var MANIFEST={"benchFirst":[54,"labplot",123,124,125,127,161,213,598,604],"benchEntry":[595,596,601,606,654],"orbi":[156],"courses":[179,607,608,609,610,611,612,613,614,615,616,617,618,619,627,632,641,652,653,654],"exp":{"1":[31,590,592,593,"cfg593-1",594,603,"th603-1"],"2":[173,599,"th599-2"],"3":[173,419,420,421,422,423,599,"th599-3"],"4":[174,426,427,428,429,430,599,"th599-4"],"5":[174,431,432,433,434,435,599,"th599-5"],"6":[176,585,586,587,588,"cfg588-6",589,602,"th602-6"],"7":["s175-7",585,586,587,588,"cfg588-7",589,602,"th602-7"],"8":["s175-8",585,586,587,588,"cfg588-8",589,602,"th602-8"],"9":["s175-9",585,586,587,588,"cfg588-9",589,602,"th602-9"],"10":["s175-10",436,437,438,439,440,599,"th599-10"],"11":[284,285,286,287,288,590,592,593,"cfg593-11",594,603,"th603-11",605,"th605-11"],"12":[289,290,291,292,293,590,592,593,"cfg593-12",594,603,"th603-12"],"13":["s175-13",532,533,534,535,536,599,"th599-13"],"14":["s175-14",537,538,539,540,541,599,"th599-14"],"15":[55,"s175-15",542,543,544,545,546,599,"th599-15"],"16":[55,294,295,296,297,298,590,592,593,"cfg593-16",594,603,"th603-16"],"17":[299,300,301,302,303,590,592,593,"cfg593-17",594,603,"th603-17"],"18":[56,304,305,306,307,308,590,592,593,"cfg593-18",594,603,"th603-18"],"19":[309,310,311,312,313,590,592,593,"cfg593-19",594,603,"th603-19"],"20":[56,"s175-20",547,548,549,550,551,599,"th599-20"],"21":[254,255,256,257,258,602,"th602-21"],"22":[259,260,261,262,263,602,"th602-22"],"23":[264,265,266,267,268,602,"th602-23"],"24":["s175-24",585,586,587,588,"cfg588-24",589,602,"th602-24"],"25":[581,582,583,"cfg583-25",584,600,"th600-25"],"26":[56,314,315,316,317,318,590,592,593,"cfg593-26",594,603,"th603-26"],"27":[56,319,320,321,322,323,590,592,593,"cfg593-27",594,603,"th603-27"],"28":[56,"s175-28",552,553,554,555,556,599,"th599-28"],"29":[56,590,592,593,"cfg593-29",594,603,"th603-29"],"30":[57,590,592,593,"cfg593-30",594,603,"th603-30"],"31":[58,214,215,216,217,218,597,"th597-31"],"32":[58,219,220,221,222,223,597,"th597-32"],"33":[354,355,356,357,358,590,591,592,593,"cfg593-33",594,603,"th603-33",605,"th605-33"],"34":[58,359,360,361,362,363,590,591,592,593,"cfg593-34",594,603,"th603-34"],"35":[59,364,365,366,367,368,590,591,592,593,"cfg593-35",594,603,"th603-35"],"36":[59,164,165,166,577,578,579,"cfg579-36",580,600,"th600-36"],"37":[59,369,370,371,372,373,590,591,592,593,"cfg593-37",594,603,"th603-37"],"38":[57,590,592,593,"cfg593-38",594,603,"th603-38"],"39":[57,590,592,593,"cfg593-39",594,603,"th603-39"],"40":[58,193,194,195,196,197,597,"th597-40"],"41":[60,164,165,166,577,578,579,"cfg579-41",580,600,"th600-41"],"42":[60,167,168,169,577,578,579,"cfg579-42",580,600,"th600-42"],"43":[60,167,168,169,577,578,579,"cfg579-43",580,600,"th600-43"],"44":[61,170,577,578,579,"cfg579-44",580,600,"th600-44"],"45":[58,224,225,226,227,228,597,"th597-45",605,"th605-45"],"46":[58,234,235,236,237,238,597,"th597-46"],"47":[58,239,240,241,242,243,597,"th597-47"],"48":[58,249,250,251,252,253,597,"th597-48"],"49":[61,"s175-49",557,558,559,560,561,599,"th599-49"],"50":[55,324,325,326,327,328,590,592,593,"cfg593-50",594,603,"th603-50"],"51":[61,374,375,376,377,378,590,591,592,593,"cfg593-51",594,603,"th603-51"],"52":[62,170,577,578,579,"cfg579-52",580,600,"th600-52"],"53":[62,379,380,381,382,383,590,591,592,593,"cfg593-53",594,603,"th603-53"],"54":[62,384,385,386,387,388,590,591,592,593,"cfg593-54",594,603,"th603-54"],"55":[63,389,390,391,392,393,590,591,592,593,"cfg593-55",594,603,"th603-55"],"56":[63,394,395,396,397,398,590,591,592,593,"cfg593-56",594,603,"th603-56"],"57":[63,399,400,401,402,403,590,591,592,593,"cfg593-57",594,603,"th603-57"],"58":[64,404,405,406,407,408,590,591,592,593,"cfg593-58",594,603,"th603-58"],"59":[64,577,578,579,"cfg579-59",580,600,"th600-59"],"60":[64,409,410,411,412,413,590,591,592,593,"cfg593-60",594,603,"th603-60"],"61":[65,66,329,330,331,332,333,590,592,593,"cfg593-61",594,603,"th603-61"],"62":[67,68,188,189,190,191,192,597,"th597-62"],"63":[69,70,71,581,582,583,"cfg583-63",584,600,"th600-63",605,"th605-63"],"64":[72,73,74,171,581,582,583,"cfg583-64",584,600,"th600-64"],"65":[75,76,269,270,271,272,273,602,"th602-65"],"66":[77,178,274,275,276,277,278,602,"th602-66"],"67":[78,79,80,81,176,585,586,587,588,"cfg588-67",589,602,"th602-67"],"68":[82,83,84,85,177,585,586,587,588,"cfg588-68",589,602,"th602-68",605,"th605-68"],"69":[86,87,88,89,177,585,586,587,588,"cfg588-69",589,602,"th602-69"],"70":[90,91,178,279,280,281,282,283,602,"th602-70"],"71":[92,"s175-71",441,442,443,444,445,599,"th599-71",605,"th605-71"],"72":[93,"s175-72",446,447,448,449,450,599,"th599-72"],"73":[94,"s175-73",451,452,453,454,455,599,"th599-73"],"74":[95,"s175-74",456,457,458,459,460,599,"th599-74"],"75":[96,"s175-75",461,462,463,464,465,599,"th599-75"],"76":[97,98,334,335,336,337,338,590,592,593,"cfg593-76",594,603,"th603-76"],"77":[99,100,339,340,341,342,343,590,592,593,"cfg593-77",594,603,"th603-77"],"78":[101,102,344,345,346,347,348,590,592,593,"cfg593-78",594,603,"th603-78"],"79":[103,104,349,350,351,352,353,590,592,593,"cfg593-79",594,603,"th603-79"],"80":[105,106,107,108,109,110,"s175-80",562,563,564,565,566,599,"th599-80"],"81":[111,112,113,114,115,116,"s175-81",567,568,569,570,571,599,"th599-81"],"82":[117,118,119,120,121,122,"s175-82",572,573,574,575,576,599,"th599-82",605,"th605-82"],"83":[126,128,182,183,184,185,186,597,"th597-83"],"84":[129,130,203,204,205,206,207,597,"th597-84"],"85":[131,132,208,209,210,211,212,597,"th597-85"],"86":[133,134,198,199,200,201,202,597,"th597-86"],"87":[135,136,244,245,246,247,248,597,"th597-87"],"88":[137,138,229,230,231,232,233,597,"th597-88"],"89":[139,140,141,142,143,144,171,581,582,583,"cfg583-89",584,600,"th600-89"],"90":[145,146,147,148,149,150,172,581,582,583,"cfg583-90",584,600,"th600-90"],"91":[151,152,"s175-91",466,467,468,469,470,599,"th599-91"],"92":[424,425,471,472,473,474,475,597,"th597-92"],"93":[483,484,485,486,487,488,489,597,"th597-93"],"94":[476,477,478,479,480,481,482,597,"th597-94"],"95":[490,491,492,493,494,495,496,597,"th597-95"],"96":[497,498,499,500,501,502,503,597,"th597-96"],"97":[504,505,508,509,510,511,512,597,"th597-97"],"98":[506,507,517,518,519,520,521,522,523,524,525,526,597,"th597-98"],"99":[513,514,523,524,525,526,597,"th597-99"],"100":[515,516,527,528,529,530,531,597,"th597-100"],"101":[581,582,583,584,621,"cfg101",626,628,"scene101"],"102":[581,582,583,584,621,"cfg102",626,628,"scene102"],"103":[581,582,583,584,621,"cfg103",626,628,"scene103"],"104":[581,582,583,584,621,"cfg104",626,628,"scene104"],"105":[581,582,583,584,621,"cfg105",626,628,"scene105"],"106":[581,582,583,584,621,"cfg106",626,628,"scene106"],"107":[581,582,583,584,621,"cfg107",626,628,"scene107"],"108":[581,582,583,584,621,"cfg108",626,628,"scene108"],"109":[581,582,583,584,621,"cfg109",626,628,"scene109"],"110":[581,582,583,584,621,"cfg110",626,628,"scene110"],"111":[581,582,583,584,621,"cfg111",626,628,"scene111"],"112":[581,582,583,584,621,"cfg112",626,628,"scene112"],"113":[581,582,583,584,621,"cfg113",626,628,"scene113"],"114":[581,582,583,584,621,"cfg114",626,628,"scene114"],"115":[581,582,583,584,621,"cfg115",626,628,"scene115"],"116":[581,582,583,584,621,"cfg116",626,628,"scene116"],"117":[581,582,583,584,621,"cfg117",626,628,"scene117"],"118":[581,582,583,584,621,"cfg118",626,628,"scene118"],"119":[581,582,583,584,621,"cfg119",626,628,"scene119"],"120":[581,582,583,584,621,"cfg120",626,628,"scene120"],"121":[581,582,583,584,621,"cfg121",626,628],"122":[581,582,583,584,621,"cfg122",626,628],"123":[581,582,583,584,621,"cfg123",626,628],"124":[581,582,583,584,621,"cfg124",626,628],"125":[581,582,583,584,621,"cfg125",626,628],"126":[581,582,583,584,621,"cfg126",626,628],"127":[581,582,583,584,621,"cfg127",626,628],"128":[581,582,583,584,621,"cfg128",626,628],"129":[581,582,583,584,621,"cfg129",626,628],"130":[581,582,583,584,621,"cfg130",626,628]}};
var loaded={},loading={},waiters={};
var CHANGED={612:1,641:1,611:1,613:1,614:1,615:1,616:1,618:1,619:1,632:1,117:1,118:1,119:1,121:1,122:1,574:1,126:1,129:1,131:1,132:1,133:1,134:1,135:1,136:1,137:1,138:1,140:1,144:1,145:1,146:1,149:1,150:1,151:1,152:1,172:1,198:1,200:1,210:1,229:1,231:1,233:1,244:1,246:1,466:1,468:1,483:1,484:1,485:1,487:1,597:1,"th599-82":1,"th605-82":1,"th600-89":1,"th600-90":1,"s175-91":1,"th599-91":1,58:1,127:1,596:1,"cfg579-52":1,"th600-52":1,
  "cfg593-54":1,"cfg593-55":1,"cfg593-56":1,
  75:1,76:1,178:1,190:1,269:1,271:1,274:1,
  "cfg579-59":1,"th600-59":1,"cfg593-61":1,"th597-62":1,
  "cfg583-64":1,"th600-64":1,"th602-65":1,
  "cfg588-67":1,"cfg588-68":1,"cfg588-69":1,
  90:1,91:1,98:1,100:1,102:1,104:1,105:1,106:1,109:1,110:1,115:1,
  279:1,281:1,441:1,444:1,446:1,448:1,451:1,456:1,458:1,461:1,562:1,590:1,
  "s175-72":1,"s175-73":1,"s175-74":1,"s175-80":1,
  "th599-71":1,"th599-72":1,"th599-73":1,"th599-74":1,"th599-75":1,
  "th599-80":1,"th599-81":1,"th602-70":1,
  "th603-76":1,"th603-77":1,"th603-78":1,"th603-79":1,"th605-71":1,
  476:1,490:1,492:1,493:1,494:1,477:1,478:1,479:1,480:1,497:1,498:1,499:1,500:1,501:1,
  504:1,505:1,506:1,507:1,508:1,509:1,510:1,517:1,518:1,519:1,529:1,628:1,
  "th597-94":1,"th597-96":1,"th597-98":1,
  "cfg101":1,"cfg102":1,"cfg103":1,"cfg104":1,"cfg105":1,
  "scene101":1,"scene102":1,"scene103":1,"scene104":1,"scene105":1,621:1,"cfg106":1,"cfg107":1,"cfg108":1,"cfg109":1,"cfg110":1,"cfg111":1,"cfg112":1,"cfg113":1,"cfg114":1,"cfg115":1,"cfg116":1,"cfg117":1,"scene106":1,"scene107":1,"scene108":1,"scene109":1,"scene110":1,"scene111":1,"scene112":1,"scene113":1,"scene114":1,"scene115":1,"scene116":1,"scene117":1,"cfg118":1,"cfg119":1,"cfg120":1,"scene118":1,"scene119":1,"scene120":1};
function urlOf(it){
  /* version query matches the boot loader: no stale cached layers;
     only layers changed in this pass carry the new tag */
  var FRESH={611:1,612:1,615:1,616:1,619:1,632:1,641:1};
  var VWORLD={610:1,611:1,612:1,613:1,614:1,616:1,618:1,619:1,652:1,653:1}; /* virtual world standalone workspaces + realistic 3D apparatus benches, 2026-12-16 */
  var HARD={127:1,"cfg588-8":1}; /* launch hardening 2026-12-15: Exp 8 regime fix */
  var ORBIFIX={156:1}; /* 2026-12-16: short ask placeholder fits 360px */
  var ARENA={124:1,125:1,577:1,581:1,585:1,590:1}; /* Arena core-experiments room art, 2026-12-15 */
  var RES118={582:1,"cfg118":1,"labplot":1}; /* Exp 118 Arena physics pass, 2026-12-15 */
  var RES119={621:1,"cfg119":1,"scene119":1}; /* Exp 119 Arena physics pass, 2026-12-15 */
var EMDASH={0:1,1:1,6:1,7:1,8:1,9:1,10:1,11:1,12:1,13:1,14:1,15:1,16:1,17:1,18:1,19:1,20:1,21:1,23:1,24:1,25:1,26:1,27:1,28:1,29:1,30:1,31:1,32:1,33:1,34:1,35:1,36:1,37:1,39:1,40:1,41:1,42:1,43:1,44:1,45:1,46:1,47:1,48:1,49:1,50:1,51:1,52:1,53:1,54:1,56:1,61:1,62:1,64:1,103:1,106:1,107:1,111:1,112:1,113:1,118:1,119:1,127:1,153:1,154:1,156:1,158:1,160:1,161:1,164:1,165:1,167:1,168:1,170:1,171:1,172:1,179:1,180:1,181:1,213:1,219:1,290:1,305:1,483:1,484:1,485:1,505:1,507:1,569:1,586:1,595:1,597:1,599:1,600:1,602:1,603:1,604:1,606:1,607:1,608:1,609:1,611:1,612:1,613:1,614:1,616:1,617:1,618:1,619:1,627:1,630:1,631:1,640:1,"cfg112":1,"cfg121":1,"cfg122":1,"cfg123":1,"cfg124":1,"cfg125":1,"cfg126":1,"cfg127":1,"cfg128":1,"cfg129":1,"cfg130":1,"th599-10":1,"th599-13":1,"th599-14":1,"th599-15":1,"th599-2":1,"th599-3":1,"th599-4":1,"th599-49":1,"th599-5":1,"th600-25":1,"th600-36":1,"th600-41":1,"th600-42":1,"th600-43":1,"th600-44":1,"th600-52":1,"th600-59":1,"th600-63":1,"th600-64":1,"th602-21":1,"th602-6":1,"th602-65":1,"th602-66":1,"th602-67":1,"th602-68":1,"th602-69":1,"th602-7":1,"th602-8":1,"th602-9":1,"th603-11":1,"th603-12":1,"th603-16":1,"th603-17":1,"th603-19":1,"th603-27":1,"th603-33":1,"th603-34":1,"th603-35":1,"th603-37":1,"th603-38":1,"th603-39":1,"th603-50":1,"th603-51":1,"th603-53":1,"th603-54":1,"th603-55":1,"th603-56":1,"th603-57":1,"th603-58":1,"th603-60":1,"th603-61":1,"th605-11":1,"th605-33":1,"th605-45":1,"th605-63":1,"th605-68":1,"th605-71":1,"th605-82":1,"thplus":1}; /* 2026-12-16: em dash copy pass */
  var TONIGHT={179:1,156:1,618:1,626:1,611:1}; /* 2026-12-16 continue: Orbi counts, book cards, catalogue counts */
  var ARENA3D={654:1,611:1}; /* tranche 4 bespoke benches 43,56,57,58,59,60,89,91 */
  var FRAME2={631:1,611:1}; /* 2026-12-16 book-bench tour: persistent 3D, scale strip every book */
  var TOUR2={611:1}; /* 2026-12-16 book-bench tour 2: serialized book-progress save + sign-out flush */
  var AUDIT1216={611:1,654:1}; /* 2026-12-16 non-home pages audit: 3D fallback chips off the bench scale */
  var VWFIX={616:1,652:1,653:1};
  var TOUR3={173:1,590:1,595:1,654:1}; /* 2026-12-16 core-specialty tour: real apparatus, graduation, keypad scale */ /* 2026-12-16 virtual world repair: mission setting row, engine fall, context leak */
  var MIRROR={652:1,653:1,654:1};
  var EXP2NEW={173:1,161:1,127:1,599:1,"th599-2":1}; /* 2026-12-19 Exp 2 Honest Calorimeter rebuild */ /* 2026-12-16 mirror repair: pendulum length, sonometer bridge, e/m voltage, Serway chip, workshop buttons and table rows */
  var PILOT9={"cfg588-9":1}; /* 2026-12-16 Exp 9 3D pilot opt-in stub, tester-only */ /* 2026-12-16 Arena: book benches replaced by 3D apparatus, core conversion tranches 1 and 2 */
  var v=EXP2NEW[it]?"?v=20261219a":MIRROR[it]?"?v=20261216u":TOUR3[it]?"?v=20261216t":VWFIX[it]?"?v=20261216r":AUDIT1216[it]?"?v=20261216q":TOUR2[it]?"?v=20261216p":FRAME2[it]?"?v=20261216n":PILOT9[it]?"?v=20261216m":ARENA3D[it]?"?v=20261216n":TONIGHT[it]?"?v=20261216g":EMDASH[it]?"?v=20261216e":VWORLD[it]?"?v=20261216d":ORBIFIX[it]?"?v=20261216a":HARD[it]?"?v=20261215z18":RES119[it]?"?v=20261215z11":RES118[it]?"?v=20261215z10":ARENA[it]?"?v=20261215w":FRESH[it]?"?v=20261215z17":CHANGED[it]?"?v=20261215r":"?v=20261214e";
  if(typeof it==="number")return "assets/boot/s"+("00"+it).slice(-3)+".js"+v;
  if(it.indexOf("http")===0)return it;
  return "assets/exp/"+it+".js"+v;
}
function keyOf(it){return typeof it==="number"?"s"+it:it;}
function isLoaded(items){return items.every(function(it){return loaded[keyOf(it)];});}
function loadItems(items){
  var todo=items.filter(function(it){return !loaded[keyOf(it)];});
  if(!todo.length)return Promise.resolve(true);
  return new Promise(function(resolve){
    var left=todo.length,failed=false;
    todo.forEach(function(it){
      var k=keyOf(it);
      if(loading[k]){waiters[k].push(done);return;}
      loading[k]=true;waiters[k]=[done];
      attempt(it,0);
      function done(ok){if(!ok)failed=true;if(--left===0)resolve(!failed);}
    });
    function attempt(it,tries){
      var k=keyOf(it),sc=document.createElement("script");
      sc.src=urlOf(it)+(tries?"&retry="+tries:"");
      sc.async=false; /* parallel download, ordered execution */
      sc.onload=function(){
        loaded[k]=true;loading[k]=false;
        (waiters[k]||[]).forEach(function(f){f(true);});waiters[k]=[];
      };
      sc.onerror=function(){
        if(tries<1){attempt(it,tries+1);return;}
        loading[k]=false;
        (waiters[k]||[]).forEach(function(f){f(false);});waiters[k]=[];
      };
      document.head.appendChild(sc);
    }
  });
}
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
/* loading card: one shared overlay, never stacked buttons */
var card=null;
function showCard(msg){
  if(!card){
    card=document.createElement("div");
    card.id="orbLazyCard";
    card.setAttribute("role","status");
    card.style.cssText="position:fixed;inset:0;z-index:2900;display:flex;align-items:center;justify-content:center;background:rgba(10,18,24,.45);backdrop-filter:blur(3px)";
    card.innerHTML='<div style="background:var(--card,#fff);color:var(--ink,#14202b);border-radius:18px;padding:26px 30px;max-width:min(420px,88vw);text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.35)">'
      +'<div style="width:44px;height:44px;margin:0 auto 14px;border-radius:50%;border:4px solid rgba(23,118,46,.25);border-top-color:#17762e;animation:orbLazySpin .8s linear infinite"></div>'
      +'<p id="orbLazyMsg" style="margin:0;font-weight:700;font-size:1.02rem"></p>'
      +'<p style="margin:8px 0 0;opacity:.75;font-size:.92rem" id="orbLazySub"></p></div>'
      +'<style>@keyframes orbLazySpin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){#orbLazyCard div div{animation:none}}</style>';
    document.body.appendChild(card);
  }
  card.style.display="flex";
  ["orbLazyRetry","orbLazyClose"].forEach(function(id){
    var old=document.getElementById(id);if(old)old.remove();});
  document.getElementById("orbLazyMsg").textContent=msg;
  document.getElementById("orbLazySub").textContent=
    L("لحظة واحدة، تُجلب وحدة التجربة عند الطلب بدل تحميل المنصة كلها.",
      "One moment: this unit is fetched on demand instead of loading the whole platform.");
}
function hideCard(){if(card)card.style.display="none";}
function failCard(retry){
  if(!card)return;
  card.style.display="flex";
  document.getElementById("orbLazyMsg").textContent=
    L("تعذّر تحميل الوحدة","The unit could not be loaded");
  var sub=document.getElementById("orbLazySub");
  sub.textContent=L("يبدو أن الاتصال انقطع. بقية المنصة تعمل كالمعتاد.",
                    "The connection seems to have dropped. The rest of the platform works as usual.");
  var old=document.getElementById("orbLazyRetry");if(old)old.remove();
  var b=document.createElement("button");
  b.id="orbLazyRetry";b.type="button";b.className="btn primary";
  b.style.cssText="margin-top:16px;min-height:52px;padding:10px 26px";
  b.textContent=L("إعادة المحاولة","Retry");
  b.onclick=function(){b.remove();retry();};
  sub.parentNode.appendChild(b);
  /* a failed optional unit (e.g. the PDF generator CDN) must never
     trap the student over a working bench: always offer a way out */
  var oldC=document.getElementById("orbLazyClose");if(oldC)oldC.remove();
  var c=document.createElement("button");
  c.id="orbLazyClose";c.type="button";c.className="btn ghost";
  c.style.cssText="margin-top:16px;margin-inline-start:10px;min-height:52px;padding:10px 22px";
  c.textContent=L("إغلاق","Close");
  c.onclick=function(){c.remove();b.remove();hideCard();};
  sub.parentNode.appendChild(c);
}
/* descriptor sync: specialty shells replace LAB_DEFS from their
   CFG registry in a one-time loop; with per-experiment texts the
   entry can arrive after the shell, so re-apply it here. */
function syncDescriptor(n){
  try{
    if(typeof LAB_DEFS==="undefined")return;
    var regs=[window.ORB_NUC_CFG,window.ORB_WAVE_CFG,window.ORB_FM_CFG,window.ORB_ELEC_CFG];
    for(var i=0;i<regs.length;i++){
      var c=regs[i]&&regs[i][n];
      if(c&&c.instructions&&(!LAB_DEFS[n]||LAB_DEFS[n].instructions!==c.instructions)){
        if(n>=101)continue; /* s626 registration owns 101-120 */
        LAB_DEFS[n]={n:n,kind:"bench",formula:c.formula,model:{},
          init:function(session){session.bench={};session.rows=[];},
          instructions:c.instructions};
      }
    }
  }catch(e){}
}
var expReady={},expLoading={};
/* ---------- deferred lab stylesheet + KaTeX (2026-12-12) ----------
   app.css now carries only the boot screens (sign-in, home,
   catalogue, account, store, courses shell). Every experiment
   prep/workspace/bench rule lives in lab.css and loads with
   the first experiment pack, in parallel, awaited before the
   experiment opens so no bench ever paints unstyled. KaTeX
   (275 KB) likewise left the boot sequence: it loads with
   the first experiment and, on a decent connection, quietly
   at idle after boot so catalogue formulas typeset too. */
var labCssP=null;
function ensureLabCss(){
  if(labCssP)return labCssP;
  labCssP=new Promise(function(resolve){
    var lk=document.createElement("link");
    lk.rel="stylesheet";lk.href="assets/boot/lab.css?v=20261215w";
    lk.onload=function(){resolve(true);};
    lk.onerror=function(){labCssP=null;resolve(false);};
    document.head.appendChild(lk);
  });
  return labCssP;
}
var katexP=null;
function ensureKatex(){
  if(window.katex)return Promise.resolve(true);
  if(katexP)return katexP;
  katexP=new Promise(function(resolve){
    var lk=document.createElement("link");
    lk.rel="stylesheet";lk.href="assets/katex/katex.min.css";
    lk.onerror=function(){lk.href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css";};
    document.head.appendChild(lk);
    var sc=document.createElement("script");
    sc.src="assets/katex/katex.min.js";
    sc.onload=function(){
      if(typeof typesetMath==="function")try{typesetMath(document);}catch(e){}
      resolve(true);
    };
    sc.onerror=function(){
      var fb=document.createElement("script");
      fb.src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js";
      fb.onload=function(){
        if(typeof typesetMath==="function")try{typesetMath(document);}catch(e){}
        resolve(true);
      };
      fb.onerror=function(){katexP=null;resolve(false);};
      document.head.appendChild(fb);
    };
    document.head.appendChild(sc);
  });
  return katexP;
}
window.__orbEnsureLabCss=ensureLabCss;
window.__orbEnsureKatex=ensureKatex;
function ensureExp(n){
  if(expReady[n])return Promise.all([ensureLabCss(),ensureKatex()]).then(function(){return true;});
  if(expLoading[n])return expLoading[n];
  var items=MANIFEST.benchFirst.concat(MANIFEST.exp[String(n)]||[]);
  expLoading[n]=Promise.all([loadItems(items),ensureLabCss(),ensureKatex()])
    .then(function(oks){return oks[0];}).then(function(ok){
    expLoading[n]=null;
    if(ok){
      expReady[n]=true;
      if(n>=101&&typeof window.__orb101Register==="function"){
        try{window.__orb101Register();}catch(e){}
      }
      syncDescriptor(n);
      /* bench-entry layers load quietly while the theory is read */
      loadItems(MANIFEST.benchEntry);
    }
    return ok;
  });
  return expLoading[n];
}
window.__orbEnsureExp=ensureExp;
window.__orbLazyLoaded=function(){return Object.keys(loaded).length;};

/* ---------- catalogue stub for 101-130 ----------
   Titles, goals, topics and specialty only, so the catalogue,
   search, home and book worlds are complete at boot; theory,
   quiz, descriptor and bench arrive with the experiment pack
   and registration (s626) fills the rest without duplicating. */
var STUB101=[{"n":101,"lab":"ميكانيكا","lvl":1,"spec":"mech","titleAr":"القوة المركزية والحركة الدائرية","titleEn":"Centripetal Force and Circular Motion","goalAr":"تدير كتلة مخفية القيمة على ذراع نصف قطرها المعلن 0.60 m، وتضبط سرعة الدوران المماسية على درجات متباعدة وتقرأ القوة المركزية على حساس القوة وتكتبها بنفسك. ترسم القوة مقابل مربع السرعة فيخرج ميل الخط بالكتلة مقسومة على نصف القطر، فتستخرج الكتلة المخفية وتقارنها بالمقبولة لهذا الجسم.","goalEn":"Rotate a mass of hidden value on an arm of stated radius 0.60 m, set the tangential speed at well-spread steps, read the centripetal force on the force sensor and type it yourself. Plot force against speed squared so the slope gives mass over radius, extracting the hidden mass and comparing it with the accepted value for this body.","topicsAr":["التسارع المركزي نحو المركز","القوة المركزية F = mv²/r","لماذا تتناسب القوة مع مربع السرعة","استخراج كتلة مخفية من ميل خط"]},{"n":102,"lab":"كهربية ومغناطيسية","lvl":1,"spec":"elec","titleAr":"دوائر التيار المتردد: الممانعة والطور","titleEn":"AC Circuits: Impedance and Phase","goalAr":"تغذّي ملفًا مخفي الحث على التوالي مع مقاومة معلنة 100 Ω من مولد سعته المعلنة 5.0 V، وتغيّر التردد على درجات متباعدة وتقرأ سعة التيار على الأميتر وتكتبها بنفسك. ترسم مربع الممانعة الكلية مقابل مربع التردد فيخرج ميل الخط بمربع 2πL وجذره يعطي حث الملف، وتلاحظ على الأوسيلوسكوب طور التيار متأخرًا عن الجهد.","goalEn":"Feed a coil of hidden inductance in series with a stated 100 ohm resistor from a generator of stated amplitude 5.0 V, step the frequency over well-spread values, read the current amplitude on the ammeter and type it yourself. Plot squared total impedance against squared frequency so the slope is (2πL)² and its square root gives the coil inductance, watching on the oscilloscope the current phase lagging the voltage.","topicsAr":["المفاعلة الحثية XL = 2πfL","الممانعة الكلية في دائرة RL","طور التيار المتأخر عن الجهد","استخراج الحث من ميل خط"]},{"n":103,"lab":"كهربية ومغناطيسية","lvl":1,"spec":"elec","titleAr":"مرشح التمرير المنخفض RC وتردد القطع","titleEn":"RC Low-Pass Filter and Cutoff Frequency","goalAr":"تمرّر إشارة مولد سعتها المعلنة 5000 mV عبر مرشح تمرير منخفض RC مقاومته المعلنة 1.0 kΩ ومكثفه مخفي السعة، وتغيّر التردد على درجات متباعدة وتقرأ سعة الخرج وتكتبها بنفسك. ترسم مربع نسبة الدخل إلى الخرج ناقص واحد مقابل مربع التردد فيخرج ميل الخط بتردد القطع، ومنه سعة المكثف.","goalEn":"Pass a generator signal of stated amplitude 5000 mV through an RC low-pass filter of stated resistance 1.0 kohm and hidden capacitance, step the frequency over well-spread values, read the output amplitude and type it yourself. Plot squared input-to-output ratio minus one against squared frequency so the slope gives the cutoff frequency, and from it the capacitance.","topicsAr":["مرشح التمرير المنخفض RC","تردد القطع ونقطة نصف القدرة","نسبة الخرج إلى الدخل مع التردد","استخراج السعة من ميل خط"]},{"n":104,"lab":"كهربية ومغناطيسية","lvl":1,"spec":"electronics","titleAr":"مضخم الترانزستور أحادي المرحلة","titleEn":"Single-Stage Transistor Amplifier","goalAr":"تغذّي مرحلة مضخم باعث مشترك مخفية الكسب بإشارة دخل صغيرة تضبط سعتها على درجات متباعدة، وتقرأ سعة الخرج على الفولتميتر وتكتبها بنفسك. ترسم سعة الخرج مقابل سعة الدخل فيخرج ميل الخط بكسب الجهد، وتنتبه أن الخرج يتشبع ويُقصّ إذا كبر الدخل عن حد المرحلة فتُستبعد تلك القراءة بسببها المسمّى.","goalEn":"Feed a common-emitter amplifier stage of hidden gain with a small input signal whose amplitude you step over well-spread values, read the output amplitude on the voltmeter and type it yourself. Plot output amplitude against input amplitude so the slope gives the voltage gain, noting that the output saturates and clips if the input exceeds the stage limit, that reading excluded with its cause named.","topicsAr":["كسب الجهد في الباعث المشترك","الخطية والتشبع والقصّ","انعكاس الطور في المضخم","استخراج الكسب من ميل خط"]},{"n":105,"lab":"كهربية ومغناطيسية","lvl":1,"spec":"electronics","titleAr":"مضخم العمليات العاكس والأرض الافتراضية","titleEn":"Inverting Op-Amp and the Virtual Earth","goalAr":"توصّل مضخم عمليات بتوصيلة عاكسة دخلها المعلن +0.50 V ومقاومة دخلها مخفية، وتبدّل مقاومة التغذية الراجعة على قيم معلنة متباعدة وتقرأ جهد الخرج السالب وتكتبه بنفسك. ترسم جهد الخرج مقابل مقاومة التغذية الراجعة فيخرج ميل الخط بسالب جهد الدخل على مقاومة الدخل المخفية فيعطيها، وتنتبه لتشبع الخرج عند حد التغذية.","goalEn":"Wire an op-amp in inverting connection with stated input +0.50 V and hidden input resistor, step the feedback resistor over well-spread stated values, read the negative output voltage and type it yourself. Plot output voltage against feedback resistance so the slope is minus input voltage over the hidden input resistance, giving that resistance, noting output saturation at the supply limit.","topicsAr":["الأرض الافتراضية في مضخم العمليات","كسب التوصيلة العاكسة −Rf/R1","كسب غير العاكسة 1+Rf/R1","التشبع عند حد التغذية"]},{"n":106,"lab":"كهربية ومغناطيسية","lvl":0,"spec":"electronics","titleAr":"بوابات منطقية وجداول حقيقة","titleEn":"Logic Gates and Truth Tables","goalAr":"أمامك صندوق بوابة مخفية النوع على تغذية معلنة 5 V: تضبط مفتاحي الدخل A وB على التركيبات الأربع كلها، وتقرأ خرج المصباح وتكتبه بنفسك 0 أو 1 في كل تركيبة، ثم تبني جدول الحقيقة كاملًا وتعرّف البوابة من بصمة جدولها وتتحقق من تعريفك.","goalEn":"Before you is a gate box of hidden type on a stated 5 V supply: set input switches A and B through all four combinations, read the lamp output and type it yourself as 0 or 1 for each combination, then build the complete truth table and identify the gate from its table fingerprint and verify your identification.","topicsAr":["جدول الحقيقة للبوابات الخمس","AND وOR وXOR ونفياهما","تعريف بوابة مخفية من بصمتها","المستويان المنطقيان 0 و1"]},{"n":107,"lab":"كهربية ومغناطيسية","lvl":1,"spec":"electronics","titleAr":"العدادات والقلابات الرقمية","titleEn":"Counters and Flip-Flops","goalAr":"تغذّي سلسلة قلابات مخفية نسبة القسمة بإشارة ساعة تضبط ترددها على درجات متباعدة، وتقرأ تردد الخرج على عداد التردد وتكتبه بنفسك. ترسم تردد الخرج مقابل تردد الدخل فيخرج ميل الخط بمقلوب نسبة القسمة، فتعرف كم قلابًا في السلسلة.","goalEn":"Feed a flip-flop chain of hidden division ratio with a clock signal whose frequency you step over well-spread values, read the output frequency on the frequency counter and type it yourself. Plot output frequency against input frequency so the slope gives the reciprocal division ratio, telling you how many flip-flops the chain holds.","topicsAr":["القلاب يقسم التردد على اثنين","سلاسل القلابات ونسبة القسمة","العداد الثنائي وخرجه","استخراج نسبة قسمة من ميل خط"]},{"n":108,"lab":"أساسيات إضافية","lvl":1,"spec":"electronics","titleAr":"محرك خطوي وتحكم بالموضع","titleEn":"Stepper Motor and Position Control","goalAr":"تأمر محركًا خطويًا مخفي زاوية الخطوة بعدد نبضات تضبطه على درجات متباعدة، وتقرأ زاوية عموده على منقلة مدرجة وتكتبها بنفسك. ترسم الزاوية مقابل عدد النبضات فيخرج ميل الخط بزاوية الخطوة الواحدة، وهي بصمة المحرك التي يُبنى عليها كل تحكم بالموضع.","goalEn":"Command a stepper motor of hidden step angle with a pulse count you step over well-spread values, read its shaft angle on a graduated protractor and type it yourself. Plot angle against pulse count so the slope gives the single step angle, the motor fingerprint on which all position control is built.","topicsAr":["زاوية خطوة المحرك الخطوي","التحكم بالموضع بعدّ النبضات","الخطوات لكل دورة كاملة","استخراج زاوية خطوة من ميل خط"]},{"n":109,"lab":"أساسيات إضافية","lvl":1,"spec":"electronics","titleAr":"روبوت تجنب عوائق بالموجات فوق الصوتية","titleEn":"Ultrasonic Obstacle-Avoidance Robot","goalAr":"تضع عائقًا أمام روبوت على مسافات معلنة متباعدة على مسطرة المنصة، فيرسل حساسه نبضة فوق صوتية ويعرض زمن رجوع صداها، وتقرأ الزمن وتكتبه بنفسك. ترسم زمن الصدى مقابل المسافة فيخرج ميل الخط بسرعة الصوت في هواء المنصة، وهي المعايرة التي يقيس بها الروبوت مسافاته.","goalEn":"Place an obstacle before a robot at well-spread stated distances on the bench ruler; its sensor sends an ultrasonic pulse and shows the echo return time, which you read and type yourself. Plot echo time against distance so the slope gives the speed of sound in the bench air, the calibration by which the robot measures its distances.","topicsAr":["زمن الصدى وقياس المسافة","سرعة الصوت واعتمادها على الحرارة","حساس HC-SR04 ومبدأ عمله","استخراج سرعة صوت من ميل خط"]},{"n":110,"lab":"أساسيات إضافية","lvl":1,"spec":"electronics","titleAr":"معايرة حساس حرارة في حمام مائي","titleEn":"Calibrating a Temperature Sensor in a Water Bath","goalAr":"تغمر حساس حرارة تناظريًا مخفي الحساسية في حمام ماء تضبط حرارته المعلنة على درجات متباعدة، وتقرأ جهد خرج الحساس وتكتبه بنفسك. ترسم جهد الخرج مقابل الحرارة فيخرج ميل الخط بحساسية الحساس بالميللي فولت لكل درجة ومقطعه بإزاحته، وهي معايرة كل حساس تناظري قبل استعماله.","goalEn":"Immerse an analogue temperature sensor of hidden sensitivity in a water bath whose stated temperature you step over well-spread values, read the sensor output voltage and type it yourself. Plot output voltage against temperature so the slope gives the sensor sensitivity in millivolts per degree and the intercept its offset, the calibration of every analogue sensor before use.","topicsAr":["حساسية الحساس التناظري وإزاحته","معايرة حساس حرارة في حمام مائي","حساسات الضغط والرطوبة التناظرية","استخراج حساسية من ميل خط"]},{"n":111,"lab":"بصريات","lvl":1,"spec":"optics","titleAr":"بصريات الألياف: الفتحة العددية والتوهين","titleEn":"Fibre Optics: Attenuation at a Stated Numerical Aperture","goalAr":"تطلق ليزرًا قدرته المعلنة 10.00 mW داخل ليف بلاستيكي فتحته العددية المعلنة NA = 0.50، وتغيّر طول الليف على درجات متباعدة وتقرأ قدرة الخرج على مقياس القدرة وتكتبها بنفسك. ترسم ln P مقابل الطول L فيخرج خط مستقيم ميله −α·ln10/10، فتستخرج معامل التوهين α = −الميل×10/ln10 بالديسيبل لكل متر، وتقارنه بالمقبول لهذا الليف.","goalEn":"Launch a laser of stated power 10.00 mW into a plastic fibre of stated numerical aperture NA = 0.50, step the fibre length over well-spread values, read the output power on the power meter and type it yourself. Plot ln P against length L: the straight line has slope −alpha·ln10/10, so you extract the attenuation coefficient alpha = −slope×10/ln10 in decibels per metre and compare it with the accepted value for this fibre.","topicsAr":["الانعكاس الكلي داخل الليف والفتحة العددية","زاوية القبول ومخروط الإطلاق","التوهين بالديسيبل لكل متر","استخراج معامل التوهين من ميل خط"]},{"n":112,"lab":"بصريات","lvl":1,"spec":"optics","titleAr":"مطيافية الامتصاص وقانون بير-لامبرت","titleEn":"Absorption Spectroscopy and the Beer-Lambert Law","goalAr":"تمرّر شعاعًا أحادي اللون عبر كوفيت طول مساره المعلن 1.00 cm فيه محلول صبغة، وتغيّر تركيز المحلول على درجات متباعدة وتقرأ الامتصاصية على المطياف وتكتبها بنفسك. ترسم الامتصاصية مقابل التركيز فيخرج ميل الخط بمعامل الامتصاص المولاري للصبغة، وتقارنه بالمقبول لها.","goalEn":"Pass a monochromatic beam through a cuvette of stated path length 1.00 cm holding a dye solution, step the concentration over well-spread values, read the absorbance on the spectrophotometer and type it yourself. Plot absorbance against concentration so the slope gives the dye molar absorptivity, compared with the accepted value for it.","topicsAr":["الامتصاصية والعبورية وعلاقتهما اللوغاريتمية","قانون بير-لامبرت وطول المسار","معامل الامتصاص المولاري بصمة الصبغة","استخراج المعامل من ميل خط"]},{"n":113,"lab":"حرارة وخواص المادة","lvl":2,"spec":"heat","titleAr":"دورة رانكين ومحطة قوى بخارية","titleEn":"Rankine Cycle and Steam Power Plant","goalAr":"تشغّل محطة بخارية مصغرة: تغيّر معدل الحرارة الداخلة إلى الغلاية على درجات متباعدة وتقرأ قدرة الخرج الكهربائية على العداد وتكتبها بنفسك. ترسم قدرة الخرج مقابل الحرارة الداخلة فيخرج ميل الخط بكفاءة المحطة الحرارية، وتقارنها بالمقبولة لهذه المحطة وبحد كارنو بين حرارتي الغلاية والمكثف المعلنتين.","goalEn":"Run a miniature steam plant: step the heat input rate to the boiler over well-spread values, read the electric output power on the meter and type it yourself. Plot output power against heat input so the slope gives the plant thermal efficiency, compared with the accepted value for this plant and with the Carnot limit between the stated boiler and condenser temperatures.","topicsAr":["مكونات دورة رانكين الأربعة","الكفاءة الحرارية وميل خط القدرة","حد كارنو بين مصدرين حراريين","خسائر المحطة ومقطع الخط"]},{"n":114,"lab":"حرارة وخواص المادة","lvl":1,"spec":"heat","titleAr":"دورة تبريد بضغط البخار عمليًا","titleEn":"Vapour-Compression Refrigeration in Practice","goalAr":"تشغّل وحدة تبريد: تغيّر حمل التبريد المطلوب سحبه من الحيز البارد على درجات متباعدة وتقرأ قدرة الضاغط الكهربائية على العداد وتكتبها بنفسك. ترسم قدرة الضاغط مقابل حمل التبريد فيخرج مقلوب ميل الخط بمعامل أداء الوحدة COP، وتقارنه بالمقبول لها وبحد كارنو للثلاجة بين حرارتي الحيز والوسط المعلنتين.","goalEn":"Run a refrigeration unit: step the cooling load to be removed from the cold space over well-spread values, read the compressor electric power on the meter and type it yourself. Plot compressor power against cooling load so the reciprocal of the slope gives the unit coefficient of performance COP, compared with the accepted value and the Carnot refrigerator limit between the stated cold-space and surroundings temperatures.","topicsAr":["مكونات دورة ضغط البخار الأربعة","معامل الأداء COP ولماذا يتجاوز واحدًا","حد كارنو للثلاجة","الخنق في صمام التمدد"]},{"n":115,"lab":"حرارة وخواص المادة","lvl":1,"spec":"heat","titleAr":"انتقال حرارة بالإشعاع: قانون فين","titleEn":"Radiation Heat Transfer: Wien's Law","goalAr":"تسخّن تجويف جسم أسود إلى درجات متباعدة وتقرأ الطول الموجي لقمة طيف إشعاعه على المطياف وتكتبه بنفسك. ترسم الطول الموجي للقمة مقابل مقلوب الحرارة المطلقة فيخرج ميل الخط بثابت فين، وتقارنه بالقيمة المقبولة 2898 µm·K، وتلاحظ لون التوهج ينتقل من الأحمر إلى الأبيض مع الحرارة.","goalEn":"Heat a blackbody cavity to well-spread temperatures, read the peak wavelength of its radiation spectrum on the spectrometer and type it yourself. Plot peak wavelength against reciprocal absolute temperature so the slope gives Wien's constant, compared with the accepted 2898 µm K, watching the glow colour move from red to white with temperature.","topicsAr":["طيف الجسم الأسود وقمته","قانون فين للإزاحة","لون التوهج ودرجة الحرارة","استخراج ثابت فين من ميل خط"]},{"n":116,"lab":"ميكانيكا","lvl":1,"spec":"mech","titleAr":"حركة مقذوفات بمقاومة هواء","titleEn":"Projectile Motion with Air Drag","goalAr":"تطلق كرة بمدفع زنبركي بزاوية معلنة 45 درجة وسرعات إطلاق متباعدة، وتقرأ مدى سقوطها على شريط القياس وتكتبه بنفسك. تقارن مداك بالمدى الفراغي v0²/g فتراه أقصر منه دائمًا، وتستخرج معامل مقاومة الهواء التربيعية k بملاءمة نموذج السحب لمداك المقاس، وتقارنه بالمقبول لهذه الكرة.","goalEn":"Launch a ball from a spring cannon at a stated 45 degree angle and well-spread launch speeds, read its landing range on the measuring tape and type it yourself. Compare your range with the vacuum range v0 squared over g, always shorter, and extract the quadratic air-drag coefficient k by fitting the drag model to your measured ranges, compared with the accepted value for this ball.","topicsAr":["المدى الفراغي وزاوية 45 درجة","مقاومة الهواء التربيعية ومعاملها","لماذا يقصر المدى مع السرعة نسبيًا","استخراج معامل السحب بملاءمة نموذج"]},{"n":117,"lab":"ميكانيكا","lvl":1,"spec":"mech","titleAr":"تصادمات ومركز كتلة","titleEn":"Collisions and Centre of Mass","goalAr":"على مسار هوائي شبه عديم الاحتكاك تصدم عربة مخفية الكتلة سرعتها المعلنة 1.20 m/s بعربة ساكنة كتلتها تضبطها على درجات متباعدة، فتلتصقان وتتحركان معًا بسرعة مركز الكتلة. تقرأ السرعة المشتركة على بوابة ضوئية وتكتبها بنفسك، وترسم مقلوب السرعة مقابل كتلة العربة الساكنة فيكون ميل الخط مقلوب زخم العربة المتحركة الابتدائي ومنه كتلتها m1 = 1/(الميل × 1.20)، وتقارنها بالمقبولة.","goalEn":"On a near-frictionless air track, a cart of hidden mass at stated speed 1.20 m/s collides with a stationary cart whose mass you set over well-spread values; they stick and move together at the centre-of-mass speed. Read the common speed on a photogate and type it yourself, plot reciprocal speed against stationary cart mass so the slope is the reciprocal of the moving cart initial momentum and m1 = 1/(slope x 1.20) gives its mass, compared with the accepted value.","topicsAr":["حفظ الزخم في التصادم","سرعة مركز الكتلة لا تتغير بالتصادم","التصادم غير المرن وفقد الطاقة الحركية","استخراج كتلة مخفية من ميل خط"]},{"n":118,"lab":"ميكانيكا","lvl":1,"spec":"mech","titleAr":"رنين ميكانيكي واهتزاز قسري","titleEn":"Mechanical Resonance and Forced Vibration","goalAr":"تهزّ نظام كتلة وزنبرك بمحرك تردده تضبطه على درجات متباعدة، وتقرأ سعة اهتزاز الكتلة على مسطرة السعة وتكتبها بنفسك. ترسم السعة مقابل تردد القيادة فترى قمة الرنين، وتستخرج تردد الرنين الطبيعي f0 ومعامل الجودة Q بملاءمة منحنى الرنين لسعاتك المقاسة، وتقارن f0 بالمقبول لهذا النظام.","goalEn":"Shake a mass-spring system with a motor whose frequency you set over well-spread values, read the mass vibration amplitude on the amplitude ruler and type it yourself. Plot amplitude against driving frequency to see the resonance peak, and extract the natural resonant frequency f0 and quality factor Q by fitting the resonance curve to your measured amplitudes, comparing f0 with the accepted value for this system.","topicsAr":["الاهتزاز القسري وتردد القيادة","قمة الرنين والتردد الطبيعي","معامل الجودة Q وحدة القمة","استخراج f0 بملاءمة منحنى الرنين"]},{"n":119,"lab":"الموجات والصوت","lvl":1,"spec":"waves","titleAr":"موجات واقفة في أنابيب مفتوحة ومغلقة","titleEn":"Standing Waves in Open and Closed Pipes","goalAr":"تغيّر طول عمود هواء في أنبوبة مغلقة الطرف على درجات متباعدة، وتقرأ تردد الرنين الأساسي على مولد الصوت ومقياس التردد وتكتبه بنفسك. ترسم 1000/f مقابل طول العمود فيكون ميل الخط 4000/v ومنه سرعة الصوت v = 4000/الميل في هواء الغرفة، ومقطعه بتصحيح الطرف، وتقارن السرعة بالمقبولة لحرارة غرفتك.","goalEn":"Change the air column length in a closed-end pipe over well-spread values, read the fundamental resonance frequency on the sound generator frequency meter and type it yourself. Plot 1000/f against column length so the slope is 4000/v and v = 4000/slope gives the speed of sound in room air, the intercept giving the end correction, comparing the speed with the accepted value for your room temperature.","topicsAr":["عقدة وبطن في عمود الهواء","رنين الأنبوبة المغلقة والمفتوحة","تصحيح الطرف وسرعة الصوت","استخراج سرعة الصوت من ميل خط"]},{"n":120,"lab":"أساسيات إضافية","lvl":2,"spec":"measure","titleAr":"مشروع ختامي: من الكتاب إلى منتج","titleEn":"Capstone: From Book to Product","goalAr":"تبني منتجك الأول وتعيّره كمهندس: حساس ضوء نموذجي أولي تضبط إضاءته المعلنة على درجات متباعدة وتقرأ جهد خرجه وتكتبه بنفسك. ترسم جهد الخرج مقابل الإضاءة فيخرج ميل الخط بحساسية المنتج ومقطعه بجهد الظلام، وتقارن الحساسية بمواصفة التصميم المقبولة، فتقرر هل منتجك جاهز للإطلاق.","goalEn":"Build your first product and calibrate it as an engineer: a prototype light sensor whose stated illuminance you set over well-spread values, reading its output voltage and typing it yourself. Plot output voltage against illuminance so the slope gives product sensitivity and the intercept dark voltage, comparing sensitivity with the accepted design specification to decide whether your product is ready to launch.","topicsAr":["من قانون فيزيائي إلى مواصفة منتج","حساسية الحساس وجهد الظلام","المعايرة وميزانية عدم اليقين","قرار الإطلاق بمعيار مقاس"]},{"n": 121, "lab": "بصريات", "lvl": 1, "spec": "optics", "titleAr": "قانون مالوس: الاستقطاب وشدة الضوء", "titleEn": "Malus's Law: Polarization and Light Intensity", "goalAr": "تمرّر شعاع ليزر مستقطبًا عبر محلّل تدير زاويته على درجات متباعدة، وتقرأ الشدة النافذة على مقياس القدرة وتكتبها بنفسك. ترسم الشدة مقابل مربع جيب تمام الزاوية فيخرج خط مستقيم ميله الشدة القصوى I0، وتقارنها بالمقبولة لهذا المصدر.", "goalEn": "Pass a polarized laser beam through an analyser whose angle you step over well-spread values, read the transmitted intensity on the power meter and type it yourself. Plot intensity against cosine squared of the angle: the straight line has slope I0, the maximum intensity, which you compare with the accepted value for this source.", "topicsAr": ["الاستقطاب الخطي والمحلّل", "قانون مالوس ومربع جيب التمام", "لماذا تنعدم الشدة عند التعامد", "استخراج الشدة القصوى من ميل خط"]}, {"n": 122, "lab": "بصريات", "lvl": 1, "spec": "optics", "titleAr": "قانون التربيع العكسي: شدة الإضاءة والمسافة", "titleEn": "Inverse-Square Law: Illuminance and Distance", "goalAr": "تضع حساس إضاءة على مسافات معلنة متباعدة من مصباح نقطي، وتقرأ الاستضاءة باللوكس وتكتبها بنفسك. ترسم الاستضاءة مقابل مقلوب مربع المسافة فيخرج خط مستقيم ميله شدة المصباح بالشمعة، وتقارنها بالمقبولة.", "goalEn": "Place a light sensor at well-spread stated distances from a point lamp, read the illuminance in lux and type it yourself. Plot illuminance against reciprocal distance squared: the straight line has slope the lamp intensity in candela, which you compare with the accepted value.", "topicsAr": ["الاستضاءة وشدة المصدر", "قانون التربيع العكسي", "انتشار الطاقة على سطح كرة", "استخراج الشدة من ميل خط"]}, {"n": 123, "lab": "كهربية ومغناطيسية", "lvl": 1, "spec": "electronics", "titleAr": "منظم زينر: تثبيت الجهد والمقاومة الديناميكية", "titleEn": "Zener Regulator: Voltage Stabilization", "goalAr": "تغذّي منظم زينر بتيار دخل تضبطه على درجات متباعدة، وتقرأ جهد الخرج المثبّت على الفولتميتر وتكتبه بنفسك. ترسم جهد الخرج مقابل تيار الدخل فيخرج مقطع الخط بجهد زينر وميله الصغير بالمقاومة الديناميكية، وتقارن جهد زينر بالمقبول.", "goalEn": "Feed a Zener regulator with an input current you step over well-spread values, read the stabilized output voltage and type it yourself. Plot output voltage against input current: the intercept is the Zener voltage and the small slope the dynamic resistance; compare the Zener voltage with the accepted value.", "topicsAr": ["انهيار زينر العكسي", "تثبيت الجهد بالزينر", "المقاومة الديناميكية الصغيرة", "استخراج جهد زينر من مقطع خط"]}, {"n": 124, "lab": "كهربية ومغناطيسية", "lvl": 1, "spec": "electronics", "titleAr": "مؤقت 555: مذبذب لا مستقر وسعة مخفية", "titleEn": "555 Timer: Astable Oscillator", "goalAr": "توصّل مؤقت 555 مذبذبًا لا مستقر بمقاومتين متساويتين معلنتين القيمة تضبطهما معًا، وتقرأ تردد الخرج على عداد التردد وتكتبه بنفسك. ترسم التردد مقابل مقلوب المقاومة فيخرج ميل الخط بسعة المكثف المخفية، وتقارنها بالمقبولة.", "goalEn": "Wire a 555 timer as an astable oscillator with two equal stated resistors you set together, read the output frequency on the counter and type it yourself. Plot frequency against reciprocal resistance: the slope gives the hidden capacitance, which you compare with the accepted value.", "topicsAr": ["المذبذب اللا مستقر 555", "شحن المكثف بين ثلثي التغذية وثلثها", "التردد ومقلوب المقاومة", "استخراج السعة من ميل خط"]}, {"n": 125, "lab": "ميكانيكا", "lvl": 1, "spec": "mech", "titleAr": "قاذف زنبركي: طاقة الوضع وسرعة الإطلاق", "titleEn": "Spring Launcher: Potential Energy and Launch Speed", "goalAr": "تضغط زنبركًا مخفي الثابت على مسافات معلنة متباعدة فيقذف عربة كتلتها المعلنة 0.20 kg، وتقرأ سرعة الإطلاق على بوابة ضوئية وتكتبها بنفسك. ترسم السرعة مقابل الانضغاط فيخرج ميل الخط بجذر ثابت الزنبرك على الكتلة، فتستخرج الثابت وتقارنه بالمقبول.", "goalEn": "Compress a spring of hidden constant over well-spread stated distances to launch a cart of stated mass 0.20 kg, read the launch speed on a photogate and type it yourself. Plot speed against compression: the slope is the square root of spring constant over mass, extracting the constant for comparison with the accepted value.", "topicsAr": ["طاقة وضع الزنبرك", "حفظ الطاقة الميكانيكية", "السرعة تتناسب مع الانضغاط", "استخراج ثابت الزنبرك من ميل خط"]}, {"n": 126, "lab": "ميكانيكا", "lvl": 1, "spec": "mech", "titleAr": "اهتزاز مخمّد: التناقص اللوغاريتمي", "titleEn": "Damped Oscillation: Logarithmic Decrement", "goalAr": "تطلق نظام كتلة وزنبرك في وسط لزج من سعة معلنة 120 mm، وتقرأ سعة القمة بعد أعداد دورات معلنة متباعدة وتكتبها بنفسك. ترسم لوغاريتم السعة مقابل رقم الدورة فيخرج ميل الخط بالتناقص اللوغاريتمي لكل دورة، وتقارنه بالمقبول لهذا الوسط.", "goalEn": "Release a mass-spring system in a viscous medium from a stated amplitude of 120 mm, read the peak amplitude after well-spread stated cycle counts and type it yourself. Plot log amplitude against cycle number: the slope is the logarithmic decrement per cycle, compared with the accepted value for this medium.", "topicsAr": ["الاهتزاز المخمّد واللزوجة", "السعة تسقط أسيًا مع الدورات", "التناقص اللوغاريتمي لكل دورة", "استخراج التناقص من ميل خط"]}, {"n": 127, "lab": "حرارة وخواص المادة", "lvl": 1, "spec": "heat", "titleAr": "جدار مركب: معامل انتقال الحرارة الكلي U", "titleEn": "Composite Wall: Overall Heat Transfer Coefficient", "goalAr": "تعرّض جدارًا مركبًا مساحته المعلنة 2.0 m² لفرق حرارة تضبطه على درجات متباعدة، وتقرأ معدل الحرارة النافذة على مقياس القدرة الحرارية وتكتبه بنفسك. ترسم المعدل مقابل فرق الحرارة فيخرج ميل الخط بحاصل ضرب U في المساحة، فتستخرج معامل الانتقال الكلي وتقارنه بالمقبول.", "goalEn": "Expose a composite wall of stated area 2.0 m² to a temperature difference you step over well-spread values, read the heat rate on the thermal power meter and type it yourself. Plot heat rate against temperature difference: the slope is U times area, extracting the overall coefficient for comparison with the accepted value.", "topicsAr": ["التوصيل عبر جدار مركب", "معامل الانتقال الكلي U", "المقاومات الحرارية على التوالي", "استخراج U من ميل خط"]}, {"n": 128, "lab": "كهربية ومغناطيسية", "lvl": 1, "spec": "electronics", "titleAr": "محول خافض Buck: دورة العمل وجهد الخرج", "titleEn": "Buck Converter: Duty Cycle and Output Voltage", "goalAr": "تشغّل محولًا خافضًا بمصدر مخفي الجهد وتضبط دورة عمل المفتاح على نسب معلنة متباعدة، وتقرأ جهد الخرج على الفولتميتر وتكتبه بنفسك. ترسم جهد الخرج مقابل دورة العمل ككسر فيخرج ميل الخط بجهد المصدر المخفي، وتقارنه بالمقبول.", "goalEn": "Run a buck converter from a source of hidden voltage and set the switch duty cycle over well-spread stated percentages, read the output voltage and type it yourself. Plot output voltage against duty cycle as a fraction: the slope is the hidden source voltage, compared with the accepted value.", "topicsAr": ["التحويل بالتبديل ودورة العمل", "المحث والمكثف يرشحان النبضات", "جهد الخرج يساوي الدورة في الدخل", "استخراج جهد المصدر من ميل خط"]}, {"n": 129, "lab": "أساسيات إضافية", "lvl": 1, "spec": "electronics", "titleAr": "محرك سيرفو: عرض النبضة وزاوية العمود", "titleEn": "Servo Motor: Pulse Width and Shaft Angle", "goalAr": "ترسل لمحرك سيرفو نبضات تحكم عرضها تضبطه على قيم معلنة متباعدة، وتقرأ زاوية عموده على منقلة مدرجة وتكتبها بنفسك. ترسم الزاوية مقابل عرض النبضة فيخرج ميل الخط بحساسية السيرفو بالدرجة لكل ميكروثانية، وتقارنها بالمقبولة لهذا المحرك.", "goalEn": "Send a servo motor control pulses whose width you set over well-spread stated values, read its shaft angle on a graduated protractor and type it yourself. Plot angle against pulse width: the slope is the servo sensitivity in degrees per microsecond, compared with the accepted value for this motor.", "topicsAr": ["نبضة التحكم في السيرفو", "الموضع يحدده عرض النبضة لا الجهد", "حساسية الدرجة لكل ميكروثانية", "استخراج الحساسية من ميل خط"]}, {"n": 130, "lab": "أساسيات إضافية", "lvl": 1, "spec": "electronics", "titleAr": "محرك تيار مستمر: PWM والسرعة ومنطقة الموت", "titleEn": "DC Motor: PWM, Speed and Dead Zone", "goalAr": "تقود محرك تيار مستمر بإشارة PWM دورة عملها تضبطها على نسب معلنة متباعدة، وتقرأ سرعة دورانه على مقياس سرعة وتكتبها بنفسك. ترسم السرعة مقابل دورة العمل فيخرج ميل الخط بثابت سرعة المحرك ومقطعه بمنطقة الموت المعلنة، وتقارن الثابت بالمقبول.", "goalEn": "Drive a DC motor with a PWM signal whose duty cycle you set over well-spread stated percentages, read its rotational speed on a tachometer and type it yourself. Plot speed against duty cycle: the slope is the motor speed constant and the intercept reveals the stated dead zone; compare the constant with the accepted value.", "topicsAr": ["قيادة المحرك بـPWM", "متوسط الجهد يحدد السرعة", "منطقة الموت والاحتكاك الساكن", "استخراج ثابت السرعة من ميل خط"]}];
try{
  if(typeof CATALOG!=="undefined"){
    STUB101.forEach(function(c){
      if(!CATALOG.find(function(e){return e.n===c.n;})){
        CATALOG.push(E(c.n,c.titleAr,c.lab,c.lvl,"choice",null,c.goalAr,c.topicsAr,null));
      }
      if(typeof EN_T!=="undefined")EN_T[c.n]=c.titleEn;
      if(typeof EN_G!=="undefined")EN_G[c.n]=c.goalEn;
      if(typeof SPECIALTIES!=="undefined"){ /* 2026-12-13: 121-130 join their specialties too, else catalogue groups hide them */
        var sp=SPECIALTIES.find(function(s){return s.id===c.spec;});
        if(sp&&sp.exps.indexOf(c.n)<0){sp.exps.push(c.n);
          if(typeof EXP_SPEC!=="undefined")EXP_SPEC[c.n]=sp;}
      }
    });
    if(typeof I18N!=="undefined"){
      if(I18N.quick_exps)I18N.quick_exps=["المختبر الافتراضي<br><span class=\"small\">130 تجربة عملية</span>",
        "Virtual laboratory<br><span class=\"small\">130 hands-on experiments</span>"];
      if(I18N.exps_sub)I18N.exps_sub=["١٣٠ تجربة عملية. افتح أي واحدة، اقرأ هدفها، وقِس بنفسك.",
        "130 hands-on experiments. Open one, read its goal, then measure it yourself."];
      if(I18N.pillar_lab_d)I18N.pillar_lab_d=["١٣٠ تجربة تقيسها بنفسك.",
        "130 experiments, measured by you."];
    }
    document.querySelectorAll('[data-i18n="quick_exps"],[data-i18n="exps_sub"],[data-i18n="pillar_lab_d"]')
      .forEach(function(el){
        el.innerHTML=el.innerHTML.replace("100 تجربة","130 تجربة").replace("120 تجربة","130 تجربة")
          .replace("100 hands-on","130 hands-on").replace("120 hands-on","130 hands-on").replace("١٠٠ تجربة","١٣٠ تجربة").replace("١٢٠ تجربة","١٣٠ تجربة")
          .replace("100 experiments","130 experiments").replace("120 experiments","130 experiments");
      });
    if(typeof renderExps==="function")try{renderExps();}catch(e){}
    if(typeof renderHome==="function")try{renderHome();}catch(e){}
  }
}catch(e){if(window.console)console.error("stub101",e);}

/* ---------- openExp gate ---------- */
if(typeof openExp==="function"){
  var prevOpenExp=openExp,pendingOpen=null;
  openExp=function(n){
    n=+n;
    if(expReady[n]||!(n>=1&&n<=130))return prevOpenExp.apply(this,arguments);
    if(pendingOpen===n)return;
    pendingOpen=n;
    showCard(L("جارٍ تحميل تجربة "+n+"…","Loading Experiment "+n+"…"));
    var self=this,args=arguments;
    ensureExp(n).then(function(ok){
      pendingOpen=null;
      if(!ok){failCard(function(){openExp(n);});return;}
      hideCard();
      /* pack wrappers now sit on top of this gate; calling the
         global openExp runs the full chain exactly once */
      openExp.apply(self,args);
    });
  };
}
/* ---------- enterLab gate (bench-entry layers) ---------- */
if(typeof enterLab==="function"){
  var prevEnterLab=enterLab;
  enterLab=function(){
    if(isLoaded(MANIFEST.benchEntry))return prevEnterLab.apply(this,arguments);
    var self=this,args=arguments;
    showCard(L("جارٍ تجهيز منصة التجربة…","Preparing the bench…"));
    loadItems(MANIFEST.benchEntry).then(function(ok){
      if(!ok){failCard(function(){enterLab.apply(self,args);});return;}
      hideCard();
      enterLab.apply(self,args);
    });
  };
}
/* Bench builders call shared table/graph/keypad helpers from the
   bench-entry pack during render; the enter button reaches
   startBenchLab directly, so gate it as well as enterLab. */
if(typeof startBenchLab==="function"){
  var prevStartBenchLab=startBenchLab;
  startBenchLab=function(){
    if(isLoaded(MANIFEST.benchEntry))return prevStartBenchLab.apply(this,arguments);
    var self=this,args=arguments;
    showCard(L("جارٍ تجهيز منصة التجربة…","Preparing the bench…"));
    loadItems(MANIFEST.benchEntry).then(function(ok){
      if(!ok){failCard(function(){startBenchLab.apply(self,args);});return;}
      hideCard();
      startBenchLab.apply(self,args);
    });
  };
}
/* ---------- theory catalogue: bodies on expand ----------
   Building all 120 theory documents at pane open was ~91k DOM
   nodes; summaries render instantly, each body loads its
   experiment pack when its card is first expanded. */
if(typeof theoryHTML==="function"){
  theoryHTML=function(list){
    return list.map(function(e){
      return '<details class="th" data-lazy-th="'+e.n+'"><summary><span>'
        +L("تجربة ","Experiment ")+(typeof AR==="function"?AR(e.n):e.n)+": "
        +(EN()?(EN_T[e.n]||e.t):e.t)+'</span><span class="chip l'+e.lvl+'">'+LVL[e.lvl]+'</span>'
        +'<svg class="thchev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>'
        +'<div class="body" data-lazy-body="'+e.n+'"><p class="small">'
        +L("جارٍ تحميل النظرية…","Loading the theory…")+'</p></div></details>';
    }).join("");
  };
  document.addEventListener("toggle",function(ev){
    var d=ev.target;
    if(!d||!d.dataset||!d.dataset.lazyTh||!d.open)return;
    var n=+d.dataset.lazyTh,body=d.querySelector("[data-lazy-body]");
    if(!body||body.dataset.done)return;
    ensureExp(n).then(function(ok){
      if(!ok){body.innerHTML='<p class="small">'+L("تعذّر التحميل، أغلق البطاقة وافتحها للمحاولة مرة أخرى.",
        "Loading failed: close and reopen this card to retry.")+'</p>';return;}
      var e=CATALOG.find(function(x){return x.n===n;});
      if(!e)return;
      body.dataset.done="1";
      body.innerHTML=theoryBlock(e,false)
        +"<b>"+L("مواضيع النظرية:","Theory topics:")+"</b><ul>"
        +e.theory.map(function(t){return "<li>"+(typeof topicL==="function"?topicL(t):t)+"</li>";}).join("")
        +'</ul><button class="btn sm" data-lazy-print="'+n+'">'
        +L("تنزيل PDF","Download PDF")+"</button>";
      if(typeof typesetMath==="function")try{typesetMath(body);}catch(err){}
    });
  },true);
  document.addEventListener("click",function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest("[data-lazy-print]"):null;
    if(!b)return;
    var n=+b.dataset.lazyPrint;
    if(typeof openPrint==="function")
      openPrint(CATALOG.filter(function(e){return e.n===n;}));
  });
}
/* ---------- print / PDF gate ---------- */
if(typeof openPrint==="function"){
  var prevOpenPrint=openPrint;
  openPrint=function(list){
    var ns=(list||[]).map(function(e){return e.n;})
      .filter(function(n){return n>=1&&n<=130&&!expReady[n];});
    var needPdf=typeof window.html2pdf==="undefined";
    if(!ns.length&&!needPdf)return prevOpenPrint.apply(this,arguments);
    var self=this,args=arguments;
    showCard(L("جارٍ تحميل النظرية…","Loading the theory…"));
    var jobs=ns.map(ensureExp);
    if(needPdf)jobs.push(loadItems(
      ["https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"]));
    Promise.all(jobs).then(function(oks){
      if(oks.indexOf(false)>=0){failCard(function(){openPrint.apply(self,args);});return;}
      hideCard();
      openPrint.apply(self,args);
    });
  };
}
/* ---------- screen gates: Orbi + Courses/worlds ---------- */
if(typeof showScreen==="function"){
  var prevShowScreen=showScreen;
  var screenPacks={"scr-orbi":MANIFEST.orbi,
    "scr-courses":MANIFEST.courses,"scr-course":MANIFEST.courses,
    "scr-teacher":MANIFEST.courses};
  /* Images (reworked 2026-12-14, Mohamed: "الصور محتاجة وقت تتحمل"):
     the files were never the problem: every photo/pose is already a
     tight WebP (5-44 KB). They FELT slow because of scheduling:
     (1) the home greeting + nav icon waited for this whole boot chain
         before their src was even set (now real src + low-priority
         preload in index.html, downloading alongside the boot);
     (2) a restored session lands on Home BEFORE this wrapper exists,
         so nothing hydrated the visible images until the next
         navigation (fixed by the initial hydrateImgs call below);
     (3) pose warm-up was skipped entirely on slow connections, so
         exactly the students on slow links watched each new pose
         load from zero (now: one-by-one at low priority during idle
         on every connection except Data Saver, so warming never
         competes with what is on screen);
     (4) theory photos were fetchpriority="low" with no dimensions
         (fixed in s020 + the theory queue below, warmed when the
         lab catalogue opens and on card intent).
     Visible images always win: the active pose loads at high
     priority, everything warmed loads sequentially at low. */
  function hydrateOne(im){
    if(!im||!im.hasAttribute("data-lazy-src"))return;
    im.src=im.getAttribute("data-lazy-src");
    im.removeAttribute("data-lazy-src");
  }
  function hydrateActivePoses(root){
    (root||document).querySelectorAll("[data-state]").forEach(function(rig){
      var st=rig.getAttribute("data-state");
      var map={talking:"present",explaining:"present"};
      var pose=map[st]||st;
      rig.querySelectorAll("img.orbi-pose").forEach(function(im){
        if(im.classList.contains("pose-"+pose)){
          try{im.fetchPriority="high";}catch(e){}
          hydrateOne(im);
        }
      });
    });
  }
  /* sequential low-priority warm queue (poses + theory photos) */
  var warmQueue=[],warmSeen={},warmRunning=false,warmScheduled=false;
  function queueWarm(src){
    if(!src||warmSeen[src])return;
    warmSeen[src]=1;warmQueue.push(src);
  }
  function pumpWarm(){
    if(warmRunning)return;
    var src=warmQueue.shift();
    if(!src)return;
    warmRunning=true;
    var im=new Image(),settled=false;
    im.decoding="async";
    try{im.fetchPriority="low";}catch(e){}
    var done=function(){
      if(settled)return;settled=true;
      warmRunning=false;
      /* brief breather between files: warming must never crowd the
         connection the visible screen is using */
      setTimeout(pumpWarm,120);
    };
    im.onload=done;im.onerror=done;
    im.src=src;
    if(im.complete&&im.naturalWidth>0)done();
  }
  function scheduleWarm(){
    if(warmScheduled)return;
    try{
      var c=navigator.connection;
      if(c&&c.saveData)return; /* Data Saver: never warm unasked */
    }catch(e){}
    warmScheduled=true;
    var run=function(){warmScheduled=false;pumpWarm();};
    if(window.requestIdleCallback)requestIdleCallback(run,{timeout:2500});
    else setTimeout(run,1200);
  }
  function queuePoses(){
    document.querySelectorAll("img.orbi-pose[data-lazy-src]").forEach(function(im){
      queueWarm(im.getAttribute("data-lazy-src"));
    });
  }
  function queueTheory(n){
    try{
      if(typeof THEORY_IMG==="undefined")return;
      if(n){var one=THEORY_IMG[n];if(one)queueWarm(one.src);return;}
      Object.keys(THEORY_IMG).forEach(function(k){queueWarm(THEORY_IMG[k].src);});
    }catch(e){}
  }
  /* catalogue intent (below) warms that experiment's theory photo
     immediately: one small file, ahead of the tap */
  window.__orbWarmTheory=function(n){queueTheory(n);pumpWarm();};
  function hydrateImgs(id){
    var scr=id?document.getElementById(id):document.querySelector(".screen.on");
    if(scr)scr.querySelectorAll("img[data-lazy-src]").forEach(function(im){
      if(im.classList.contains("orbi-pose")&&im.closest("[data-state]"))return;
      hydrateOne(im);
    });
    document.querySelectorAll("#orbiFab img[data-lazy-src],.bnav img[data-lazy-src]")
      .forEach(hydrateOne);
    hydrateActivePoses(scr||document);
    queuePoses();
    if(id==="scr-exps")queueTheory(0);
    scheduleWarm();
  }
  window.__orbHydrateImgs=hydrateImgs;
  try{
    new MutationObserver(function(muts){
      muts.forEach(function(m){
        if(m.attributeName==="data-state")hydrateActivePoses(m.target.parentNode||document);
      });
    }).observe(document.body,{attributes:true,attributeFilter:["data-state"],subtree:true});
  }catch(e){}
  /* restored session: Home may already be on screen before this
     wrapper existed: hydrate what is visible right now */
  try{
    var cur=document.querySelector(".screen.on");
    if(cur&&cur.id!=="scr-login")hydrateImgs(cur.id);
  }catch(e){}
  /* intent: hovering/touching Orbi's nav button or floating circle
     starts the pose queue immediately, ahead of the tap */
  try{
    var orbiIntent=function(ev){
      var el=ev.target&&ev.target.closest?
        ev.target.closest('[data-nav="scr-orbi"],#orbiFab'):null;
      if(!el)return;
      hydrateActivePoses(document);queuePoses();pumpWarm();
    };
    document.addEventListener("pointerover",orbiIntent,{passive:true});
    document.addEventListener("touchstart",orbiIntent,{passive:true});
  }catch(e){}
  showScreen=function(id){
    if(id!=="scr-login")hydrateImgs(id);
    var pack=screenPacks[id];
    if(!pack||isLoaded(pack))return prevShowScreen.apply(this,arguments);
    var self=this,args=arguments;
    showCard(id==="scr-orbi"?L("جارٍ تحميل أوربي…","Loading Orbi…")
                            :L("جارٍ تحميل الكورسات والعوالم…","Loading courses and worlds…"));
    loadItems(pack).then(function(ok){
      if(!ok){failCard(function(){showScreen.apply(self,args);});return;}
      hideCard();
      showScreen.apply(self,args);
    });
  };
}
/* ---------- floating Orbi circle: always present from boot ----------
   Orbi's chunk is lazy, but his circle is not: it shows on every
   screen from the first frame and loads Orbi on first tap. */
try{
  var fab0=document.getElementById("orbiFab");
  if(fab0){
    /* Mohamed 2026-12-13: no floating Orbi on the sign-in screen;
       he appears once inside the platform and stays floating there. */
    var syncFabLogin=function(){
      var login=document.getElementById("scr-login");
      var onLogin=!!(login&&login.classList.contains("on"));
      fab0.style.display=onLogin?"none":"block";
    };
    syncFabLogin();
    try{
      new MutationObserver(syncFabLogin).observe(
        document.getElementById("scr-login"),
        {attributes:true,attributeFilter:["class"]});
    }catch(e){}
    window.__orbSyncFabLogin=syncFabLogin;
    var fim=fab0.querySelector("img[data-lazy-src]");
    if(fim){fim.src=fim.getAttribute("data-lazy-src");fim.removeAttribute("data-lazy-src");}
    fab0.addEventListener("click",function(){
      if(window.__orbiOpenPanel)return; /* chunk loaded: its own tap logic owns the button */
      showCard(L("جارٍ تحميل أوربي…","Loading Orbi…"));
      loadItems(MANIFEST.orbi).then(function(ok){
        hideCard();
        if(ok&&window.__orbiOpenPanel)window.__orbiOpenPanel();
        else if(!ok)failCard(function(){fab0.click();});
      });
    });
  }
}catch(e){}

/* ---------- prefetch on intent: catalogue card hover/touch ---------- */
try{
  var prefetched={};
  function intent(ev){
    var el=ev.target&&ev.target.closest?ev.target.closest("[data-exp],[data-openexp],[data-openexp101]"):null;
    if(!el)return;
    var n=+(el.dataset.exp||el.dataset.openexp||el.dataset.openexp101||0);
    if(n>=1&&n<=130){
      /* theory photo first: one small file, ready before the tap lands */
      if(window.__orbWarmTheory)window.__orbWarmTheory(n);
    }
    if(n>=1&&n<=130&&!expReady[n]&&!prefetched[n]){
      prefetched[n]=true;
      /* quiet: no card, just warm the pack */
      ensureLabCss();ensureKatex();
      loadItems(MANIFEST.benchFirst.concat(MANIFEST.exp[String(n)]||[]))
        .then(function(ok){if(ok){expReady[n]=true;syncDescriptor(n);
          if(n>=101&&window.__orb101Register)try{window.__orb101Register();}catch(e){}}});
    }
  }
  document.addEventListener("pointerover",intent,{passive:true});
  document.addEventListener("touchstart",intent,{passive:true});
}catch(e){}
/* ---------- theory-end prediction fix (2026-12-15, Mohamed) ----------
   The prediction question at the end of theory sometimes looked
   strange, hung around from another experiment, and never told the
   student the correct answer until the result screen. Every
   individual prediction layer audited stores correct as option 0,
   and every generic shell verdict list puts the right verdict
   first, so this central enhancer can reveal the answer safely
   after a choice without editing 75 layers or touching the
   enter-lab gate, saved prediction, or result verdict. */
try{
  var predStyle=document.createElement("style");
  predStyle.id="orbPredFixStyle";
  predStyle.textContent=
   "#expPrep .orb-pred-card{clear:both;overflow-wrap:break-word}"
   +"#expPrep .orb-pred-card h2{line-height:1.45;margin-bottom:8px}"
   +"#expPrep .orb-pred-card p{line-height:1.9}"
   +"#expPrep .orb-pred-card button[data-orb-pred-index]{display:block;width:100%;text-align:start;background:var(--surface2);border:1.5px solid var(--line);border-radius:12px;padding:13px 15px;margin-top:9px;font:inherit;font-size:1rem;font-weight:600;line-height:1.7;cursor:pointer;min-height:52px;color:var(--ink);white-space:normal;overflow-wrap:break-word}"
   +"#expPrep .orb-pred-card button[data-orb-pred-index]:hover{border-color:var(--teal)}"
   +"#expPrep .orb-pred-card button.orb-pred-correct{border-color:var(--good,#17762e);background:color-mix(in srgb,var(--good,#17762e) 14%,var(--surface));color:var(--ink)}"
   +"#expPrep .orb-pred-card button.orb-pred-wrong{border-color:var(--bad,#b3261e);background:color-mix(in srgb,var(--bad,#b3261e) 12%,var(--surface));color:var(--ink)}"
   +".orb-pred-feedback{margin-top:12px;border:1px solid var(--line);border-radius:14px;padding:12px 14px;line-height:1.9;background:var(--chip)}"
   +".orb-pred-feedback.good{border-color:var(--good,#17762e)}"
   +".orb-pred-feedback.bad{border-color:var(--bad,#b3261e)}"
   +"@media (max-width:1023px){#scr-exp .prep-cta,#expPrep.acc-on .prep-cta{position:static;width:auto;margin-inline-end:74px;padding-right:4px;background:transparent;border-top:none}#scr-exp .prep-cta #enterLabBtn{width:100%}}";
  document.head.appendChild(predStyle);
  function predCurN(){
    try{return (typeof curExp!=="undefined"&&curExp)?+curExp.n:null;}catch(e){return null;}
  }
  function predCfg(n){
    var regs=[window.ORB_NUC_CFG,window.ORB_WAVE_CFG,window.ORB_FM_CFG,window.ORB_ELEC_CFG];
    for(var i=0;i<regs.length;i++)if(regs[i]&&regs[i][n])return regs[i][n];
    return null;
  }
  function predCards(prep){
    return Array.prototype.slice.call(prep.querySelectorAll(".card")).filter(function(card){
      var h=card.querySelector("h2");
      var title=h?h.textContent.trim():"";
      return title.indexOf("توقعك قبل الدخول")>=0
        ||title.indexOf("Your prediction before entering")>=0
        ||/Predict$/.test(card.id||"");
    });
  }
  function predCardMatches(card,n){
    if(n==null)return true;
    var m=/^exp(\d+)Predict$/.exec(card.id||"");
    if(m)return +m[1]===n;
    if(/^(wav|nuc|fm|ele)Predict$/.test(card.id||""))return !!predCfg(n);
    return true;
  }
  function predScan(){
    var prep=document.getElementById("expPrep");
    if(!prep)return;
    var n=predCurN(),cards=predCards(prep);
    cards.forEach(function(card){
      if(!predCardMatches(card,n)){
        card.style.display="none";
        card.setAttribute("data-orb-pred-stale","1");
      }else if(card.getAttribute("data-orb-pred-stale")==="1"){
        card.style.display="";
        card.removeAttribute("data-orb-pred-stale");
      }
    });
    var visible=cards.filter(function(card){
      return card.style.display!=="none"&&predCardMatches(card,n);
    });
    if(visible.length>1){
      visible.slice(0,-1).forEach(function(card){card.style.display="none";});
      visible=visible.slice(-1);
    }
    visible.forEach(function(card){
      card.classList.add("orb-pred-card");
      var btns=Array.prototype.slice.call(card.querySelectorAll("button")).filter(function(b){
        return !b.closest(".orb-pred-feedback");
      });
      if(btns.length<2)return;
      btns.forEach(function(b,i){b.setAttribute("data-orb-pred-index",String(i));});
      var sel=-1;
      btns.forEach(function(b,i){
        if(b.classList.contains("sel")||b.classList.contains("on")
          ||b.getAttribute("aria-pressed")==="true")sel=i;
      });
      var old=card.querySelector(".orb-pred-feedback");
      if(sel<0){
        btns.forEach(function(b){b.classList.remove("orb-pred-correct","orb-pred-wrong");});
        if(old)old.remove();
        return;
      }
      var correct=0;
      btns.forEach(function(b,i){
        if(b.getAttribute("data-correct")==="true"||b.getAttribute("data-correct")==="1")correct=i;
      });
      btns.forEach(function(b,i){
        b.classList.toggle("orb-pred-correct",i===correct);
        b.classList.toggle("orb-pred-wrong",i===sel&&sel!==correct);
        b.setAttribute("aria-pressed",i===sel?"true":"false");
      });
      var cfg=n!=null?predCfg(n):null;
      var verdict="";
      try{
        if(cfg&&cfg.prep&&cfg.prep.pred&&cfg.prep.pred.verdicts&&cfg.prep.pred.verdicts[sel])
          verdict=L(cfg.prep.pred.verdicts[sel][0],cfg.prep.pred.verdicts[sel][1]);
      }catch(e){}
      var good=sel===correct;
      var html="<b>"+(good?L("توقعك صح.","Your prediction is correct.")
                           :L("توقعك مش صح.","Your prediction is not correct."))+"</b> "
        +L("الإجابة الصحيحة: ","The correct answer is: ")
        +"<b></b>"
        +(verdict?"<br><span></span>":"")
        +"<br><span class=\"small\">"
        +L("تقدر تغيّر اختيارك قبل دخول المعمل، والتوقع مش بيأثر على درجتك.",
            "You can change your choice before entering the lab, and the prediction does not affect your grade.")
        +"</span>";
      var sig=n+"|"+sel+"|"+correct+"|"+(EN()?"en":"ar")+"|"+btns[correct].textContent+"|"+verdict;
      if(!old||old.getAttribute("data-sig")!==sig){
        var fb=old||document.createElement("div");
        fb.className="orb-pred-feedback "+(good?"good":"bad");
        fb.setAttribute("role","status");
        fb.setAttribute("aria-live","polite");
        fb.setAttribute("data-sig",sig);
        fb.innerHTML=html;
        fb.querySelector("b:nth-of-type(2)").textContent=btns[correct].textContent.trim();
        if(verdict)fb.querySelector("span").textContent=verdict;
        if(!old){
          var note=card.querySelector("[id$='LockNote'],.c62-locknote");
          if(note)card.insertBefore(fb,note);else card.appendChild(fb);
        }
      }
      var enter=document.getElementById("enterLabBtn");
      if(enter&&enter.disabled){
        enter.disabled=false;
        enter.classList.remove("c62-locked","c99-locked");
      }
    });
  }
  var predTimer=null;
  function predQueue(){
    if(predTimer)clearTimeout(predTimer);
    predTimer=setTimeout(function(){predTimer=null;try{predScan();}catch(e){}},30);
  }
  document.addEventListener("click",function(e){
    var t=e.target&&e.target.closest?e.target.closest("#expPrep button"):null;
    if(t){predQueue();setTimeout(predQueue,120);}
  },false);
  try{
    var prepEl=document.getElementById("expPrep");
    if(prepEl)new MutationObserver(predQueue).observe(prepEl,
      {childList:true,subtree:true,attributes:true,attributeFilter:["class","style"]});
  }catch(e){}
  predQueue();
  window.__orbPredScan=predScan;
}catch(e){}
/* ---------- idle warm-up: lab.css + KaTeX after boot ----------
   Only on connections that can spare it; data-saver, 2G/3G
   and slow-downlink links keep the deferred bytes deferred
   until an experiment is actually opened (2026-12-13
   slow-network pass: on 3G the warm-up stole the link from
   the student's next tap). */
try{
  var conn=navigator.connection||{};
  if(!conn.saveData&&!/2g|3g/.test(conn.effectiveType||"")&&!(conn.downlink&&conn.downlink<4)){
    var warm=function(){ensureLabCss();ensureKatex();};
    if(window.requestIdleCallback)requestIdleCallback(warm,{timeout:6000});
    else setTimeout(warm,3500);
  }
}catch(e){}
})();
