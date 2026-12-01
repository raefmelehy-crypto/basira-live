import {exportBackup,parseBackup,restoreBackup,recoverBackup,hasRecovery} from './backup.js';
const dialog=document.getElementById('app-dialog');
const box=document.createElement('section');box.className='install-note backup-tools';
box.innerHTML='<h3>نتائجك معاك</h3><p>احفظ نسخة قبل تغيير الموبايل أو المتصفح. الملف فيه نتائجك؛ احتفظ به لنفسك. الاسترجاع يستبدل النتائج الحالية، ويمكن الرجوع لها بعدها.</p><div class="row"><button type="button" id="backup-export">احفظ نسخة من تقدّمك</button><button type="button" id="backup-choose">استرجع نسخة محفوظة</button></div><input id="backup-file" type="file" accept=".json,application/json" hidden><p id="backup-status" role="status" aria-live="polite"></p><button type="button" id="backup-apply" hidden>استبدل النتائج بالنسخة المختارة</button><button type="button" id="backup-undo" hidden>ارجع لنتائج ما قبل الاسترجاع</button>';
dialog.append(box);
const status=box.querySelector('#backup-status'),file=box.querySelector('#backup-file'),apply=box.querySelector('#backup-apply'),undo=box.querySelector('#backup-undo');
let pending;
const reportError=()=>{status.textContent='الاسترجاع ما كملش. لو مساحة الجهاز ممتلئة، وفّر مساحة وحاول تاني.';};
const refresh=()=>window.dispatchEvent(new Event('basira-restored'));
undo.hidden=!hasRecovery(localStorage);
box.querySelector('#backup-export').addEventListener('click',()=>{
 try{
  const exported=exportBackup(localStorage),data=exported.data;
  const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='basira-results-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  status.textContent='تم تجهيز '+exported.count.toLocaleString('ar-EG')+' محاولة للتنزيل. احتفظ بالملف في مكان آمن.'+(exported.skipped?' تجاهلنا '+exported.skipped.toLocaleString('ar-EG')+' سجل غير صالح؛ الأصل محفوظ على الجهاز.':'');
 }catch{status.textContent='تعذّر تجهيز نسخة سليمة؛ نتائجك الحالية لم تتغير.';}
});
box.querySelector('#backup-choose').addEventListener('click',()=>file.click());
file.addEventListener('change',async()=>{
 pending=null;apply.hidden=true;
 const selected=file.files[0];if(!selected)return;
 try{
  if(selected.size>4000000)throw Error('الملف أكبر من الحد المسموح.');
  const parsed=parseBackup(await selected.text());pending=parsed.data;
  status.textContent='النسخة فيها '+parsed.count.toLocaleString('ar-EG')+' محاولة. اضغط الزر التالي لو عايز تستبدل نتائج هذا الجهاز بها.';apply.hidden=false;
 }catch(error){status.textContent=error.message;}
 file.value='';
});
apply.addEventListener('click',()=>{
 if(!pending)return;
 try{const count=restoreBackup(localStorage,pending);pending=null;apply.hidden=true;undo.hidden=false;refresh();status.textContent='تم استرجاع '+count.toLocaleString('ar-EG')+' محاولة. تقدر ترجع للنتائج السابقة من الزر الموجود هنا.';}catch{reportError();}
});
undo.addEventListener('click',()=>{
 try{const count=recoverBackup(localStorage);undo.hidden=true;refresh();status.textContent='رجعنا للنسخة السابقة: '+count.toLocaleString('ar-EG')+' محاولة.';}catch{reportError();}
});
