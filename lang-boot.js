// Picks the language before the page draws, so the layout starts in the right direction.
// Order: ?lang=ar|en in the link, then the choice saved on this device, then for a device
// that already has Basira results, Arabic (the language those results were made in), then
// the device language (Arabic or English; any other language gets English).
// The pick is saved, so it stays the same on every visit until the user switches.
(function(){
 var KEY='basira-pref:lang',store=null,saved=null,asked=null,lang;
 try{store=window.localStorage;saved=store.getItem(KEY);}catch(e){store=null;}
 try{asked=new URLSearchParams(window.location.search).get('lang');}catch(e){}
 if(asked==='ar'||asked==='en')lang=asked;
 else if(saved==='ar'||saved==='en')lang=saved;
 else{
  var returning=false;
  try{for(var i=0;i<store.length;i++){var key=store.key(i)||'';if(key==='basira-v1'||key.indexOf('basira-attempt:')===0){returning=true;break;}}}catch(e){}
  if(returning)lang='ar';
  else{
   var list=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||''];
   for(var j=0;j<list.length&&!lang;j++){var base=String(list[j]||'').toLowerCase().slice(0,2);if(base==='ar'||base==='en')lang=base;}
   if(!lang)lang=String(list[0]||'')?'en':'ar';
  }
 }
 try{if(store&&saved!==lang)store.setItem(KEY,lang);}catch(e){}
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';
})();
