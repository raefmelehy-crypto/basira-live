// Arabic or English for this visit. lang-boot.js has already set <html lang dir>.
// Switching saves the choice and reloads, so every screen is drawn in one language.
export const LANG_KEY='basira-pref:lang';
export const lang=typeof document!=='undefined'&&document.documentElement.lang==='en'?'en':'ar';
export const isEn=lang==='en';
// L('عربي','English') keeps both texts side by side where they are used.
export const L=(ar,en)=>isEn?en:ar;
export const locale=isEn?'en-US':'ar-EG';
export const percent=isEn?'%':'٪';
export function switchLanguage(){
 const next=isEn?'ar':'en';
 const url=new URL(location.href);
 url.searchParams.delete('lang');
 try{localStorage.setItem(LANG_KEY,next);}catch{url.searchParams.set('lang',next);} // no storage: carry it in the link
 location.replace(url.href);
}
// Static text in index.html carries its English in data-en, data-en-aria, data-en-alt, data-en-value.
function translatePage(){
 if(isEn){
  for(const el of document.querySelectorAll('[data-en]'))el.textContent=el.dataset.en;
  for(const el of document.querySelectorAll('[data-en-aria]'))el.setAttribute('aria-label',el.dataset.enAria);
  for(const el of document.querySelectorAll('[data-en-alt]'))el.setAttribute('alt',el.dataset.enAlt);
  for(const el of document.querySelectorAll('[data-en-value]'))el.value=el.dataset.enValue;
  document.title='Basira | Raef El-Melehy | Version 2';
 }
 const button=document.getElementById('lang-switch');
 if(button){
  button.textContent=isEn?'العربية':'English';
  button.lang=isEn?'ar':'en';
  button.setAttribute('aria-label',isEn?'التحويل إلى العربية':'Switch to English');
  button.addEventListener('click',switchLanguage);
 }
}
if(typeof document!=='undefined'){
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',translatePage,{once:true});
 else translatePage();
}
