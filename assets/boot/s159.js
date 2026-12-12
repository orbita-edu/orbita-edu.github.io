
"use strict";
/* ================= LANGUAGE SWITCH: FULL COVERAGE =================
   The base applyLang re-renders the static strings and the main screens.
   This final wrapper (same chaining style as the blocks above) re-renders
   the remaining dynamic surfaces in the NEW language the moment the
   language flips, so nothing mounted keeps the old language: the store
   (including the Orbi Customization section), the progress screen, the
   open course screen, the owner users list when it is already loaded,
   the home welcome card, and Orbi's page, panel and in-chat suggestions
   through its own hook. Every step is guarded: a surface that is not
   ready yet simply re-renders in the new language when it is shown. */
const _alComplete=applyLang;
applyLang=function(l){
  _alComplete(l);
  try{if(typeof renderStore==="function")renderStore();}catch(e){}
  try{if(typeof renderProgress==="function")renderProgress();}catch(e){}
  try{if(typeof renderCourseScreen==="function"&&(typeof currentScreen==="undefined"||currentScreen==="scr-course"))renderCourseScreen();}catch(e){}
  try{if(typeof renderOwnerUsers==="function"&&typeof OW_USERS!=="undefined"&&OW_USERS&&OW_USERS.length)renderOwnerUsers();}catch(e){}
  try{if(typeof visWelcome==="function")visWelcome();}catch(e){}
  try{if(typeof window.__orbiLangSync==="function")window.__orbiLangSync();}catch(e){}
};
