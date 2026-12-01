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
 try{await navigator.clipboard.writeText(url);status.textContent='الرابط اتنسخ، تقدر تبعته دلوقتي.';}
 catch{link.focus();link.select();status.textContent='حدّدنا الرابط لك. انسخه من قائمة المتصفح.';}
}
document.getElementById('copy-app').addEventListener('click',copy);
document.getElementById('share-app').addEventListener('click',async()=>{
 if(!navigator.share){await copy();return;}
 try{await navigator.share({title:'بصيرة | رائف المليحي | الإصدار ١',text:'بصيرة من رائف المليحي، الإصدار ١. تمارين قصيرة للذاكرة وفهم المواقف، على مهل.',url});}
 catch(error){if(error.name!=='AbortError')status.textContent='المشاركة ما كملتش. تقدر تنسخ الرابط بدلًا منها.';}
});

// The decorative film is opt-in, silent, and rests when the app is hidden.
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.getElementById('basira-intro')?.pause();});
window.addEventListener('pagehide',()=>document.getElementById('basira-intro')?.pause());
