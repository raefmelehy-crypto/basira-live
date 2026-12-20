import {exportBackup,parseBackup,restoreBackup,recoverBackup,hasRecovery} from './backup.js';
import {L,locale} from './i18n.js';
// backup.js reports problems in Arabic; the English edition shows the same message in English.
const english={'اختَر نسخة نتائج صدّرتها من بصيرة.':'Choose a results file you saved from Basira.','الملف يحتوي بيانات غير معروفة.':'The file contains data Basira does not recognize.','الملف أكبر من الحد المسموح.':'The file is larger than the allowed size.','الملف مش نسخة سليمة من بصيرة.':'The file is not a valid Basira backup.','بعض النتائج داخل الملف تالفة.':'Some results in the file are damaged.','بعض النتائج داخل الملف غير سليمة.':'Some results in the file are not valid.','موعد مراجعة داخل الملف غير سليم.':'A review date in the file is not valid.','النتائج القديمة داخل الملف غير سليمة.':'The older results in the file are not valid.','مواعيد المراجعة داخل الملف غير سليمة.':'The review dates in the file are not valid.','الملف يحتوي نتائج ناقصة أو تالفة.':'The file has missing or damaged results.','نتائج الجهاز أكبر من الحد المسموح للاسترجاع الآمن.':'The results on this device are too large to restore safely.'};
const message=text=>L(text,english[text]??'This file could not be read as a Basira backup.');
const count=n=>n.toLocaleString(locale);
const dialog=document.getElementById('app-dialog');
const box=document.createElement('section');box.className='install-note backup-tools';
box.innerHTML=L('<h3>نتائجك معاك</h3><p>احفظ نسخة قبل تغيير الموبايل أو المتصفح. الملف فيه نتائجك؛ احتفظ به لنفسك. الاسترجاع يستبدل النتائج الحالية، ويمكن الرجوع لها بعدها.</p>','<h3>Your results go with you</h3><p>Save a copy before you change phone or browser. The file holds your results; keep it to yourself. Restoring replaces the current results, and you can go back to them afterwards.</p>')+'<div class="row"><button type="button" id="backup-export">'+L('احفظ نسخة من تقدّمك','Save a copy of your progress')+'</button><button type="button" id="backup-choose">'+L('استرجع نسخة محفوظة','Restore a saved copy')+'</button></div><input id="backup-file" type="file" accept=".json,application/json" hidden><p id="backup-status" role="status" aria-live="polite"></p><button type="button" id="backup-apply" hidden>'+L('استبدل النتائج بالنسخة المختارة','Replace results with the chosen copy')+'</button><button type="button" id="backup-undo" hidden>'+L('ارجع لنتائج ما قبل الاسترجاع','Go back to the results from before the restore')+'</button>';
dialog.append(box);
const status=box.querySelector('#backup-status'),file=box.querySelector('#backup-file'),apply=box.querySelector('#backup-apply'),undo=box.querySelector('#backup-undo');
let pending;
const reportError=()=>{status.textContent=L('الاسترجاع ما كملش. لو مساحة الجهاز ممتلئة، وفّر مساحة وحاول تاني.','The restore didn\'t finish. If the device storage is full, free up some space and try again.');};
const refresh=()=>window.dispatchEvent(new Event('basira-restored'));
undo.hidden=!hasRecovery(localStorage);
box.querySelector('#backup-export').addEventListener('click',()=>{
 try{
  const exported=exportBackup(localStorage),data=exported.data;
  const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='basira-results-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  status.textContent=L('تم تجهيز '+count(exported.count)+' محاولة للتنزيل. احتفظ بالملف في مكان آمن.','Ready to download '+count(exported.count)+' attempts. Keep the file somewhere safe.')+(exported.skipped?L(' تجاهلنا '+count(exported.skipped)+' سجل غير صالح؛ الأصل محفوظ على الجهاز.',' We skipped '+count(exported.skipped)+' invalid records; the originals stay on this device.'):'');
 }catch{status.textContent=L('تعذّر تجهيز نسخة سليمة؛ نتائجك الحالية لم تتغير.','A clean copy could not be prepared; your current results have not changed.');}
});
box.querySelector('#backup-choose').addEventListener('click',()=>file.click());
file.addEventListener('change',async()=>{
 pending=null;apply.hidden=true;
 const selected=file.files[0];if(!selected)return;
 try{
  if(selected.size>4000000)throw Error('الملف أكبر من الحد المسموح.'); // shown through message()
  const parsed=parseBackup(await selected.text());pending=parsed.data;
  status.textContent=L('النسخة فيها '+count(parsed.count)+' محاولة. اضغط الزر التالي لو عايز تستبدل نتائج هذا الجهاز بها.','The copy holds '+count(parsed.count)+' attempts. Press the next button if you want to replace this device\'s results with it.');apply.hidden=false;
 }catch(error){status.textContent=message(error.message);}
 file.value='';
});
apply.addEventListener('click',()=>{
 if(!pending)return;
 try{const restored=restoreBackup(localStorage,pending);pending=null;apply.hidden=true;undo.hidden=false;refresh();status.textContent=L('تم استرجاع '+count(restored)+' محاولة. تقدر ترجع للنتائج السابقة من الزر الموجود هنا.','Restored '+count(restored)+' attempts. You can go back to the previous results with the button here.');}catch{reportError();}
});
undo.addEventListener('click',()=>{
 try{const restored=recoverBackup(localStorage);undo.hidden=true;refresh();status.textContent=L('رجعنا للنسخة السابقة: '+count(restored)+' محاولة.','Back to the previous copy: '+count(restored)+' attempts.');}catch{reportError();}
});
