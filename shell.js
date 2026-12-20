import {L} from './i18n.js';
const dialog=document.getElementById('app-dialog');
const opener=document.getElementById('app-tools');
const status=document.getElementById('tools-status');
const link=document.getElementById('app-link');
const url=link.value;
opener.addEventListener('click',()=>{status.textContent='';dialog.showModal();});
document.getElementById('tools-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{
 if(event.target!==dialog)return;
 const box=dialog.getBoundingClientRect();
 if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();
});
async function copy(){
 try{await navigator.clipboard.writeText(url);status.textContent=L('الرابط اتنسخ، تقدر تبعته دلوقتي.','Link copied. You can send it now.');}
 catch{link.focus();link.select();status.textContent=L('حدّدنا الرابط لك. انسخه من قائمة المتصفح.','The link is selected. Copy it from your browser menu.');}
}
document.getElementById('copy-app').addEventListener('click',copy);
document.getElementById('share-app').addEventListener('click',async()=>{
 if(!navigator.share){await copy();return;}
 try{await navigator.share({title:L('بصيرة | رائف المليحي | الإصدار ٢','Basira | Raef El-Melehy | Version 2'),text:L('بصيرة من رائف المليحي، الإصدار ٢. تمارين قصيرة للذاكرة وفهم المواقف، على مهل.','Basira by Raef El-Melehy, version 2. Short, calm exercises for memory and for understanding situations.'),url});}
 catch(error){if(error.name!=='AbortError')status.textContent=L('المشاركة ما كملتش. تقدر تنسخ الرابط بدلًا منها.','Sharing didn\'t finish. You can copy the link instead.');}
});

// The decorative film is opt-in, silent, and rests when the app is hidden.
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.getElementById('basira-intro')?.pause();});
window.addEventListener('pagehide',()=>document.getElementById('basira-intro')?.pause());
