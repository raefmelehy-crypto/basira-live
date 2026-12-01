// Local-only backup with a reversible replacement. No network requests.
import {MEMORY_COUNT} from './core.js';
import {loadState} from './storage.js';
const RECOVERY='basira-recovery-v1';
const allowed=key=>key==='basira-v1'||/^basira-attempt:[a-zA-Z0-9-]{1,100}$/.test(key);
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const validSchedule=x=>Number.isInteger(x?.stage)&&x.stage>=0&&x.stage<=4&&Number.isFinite(x.due)&&x.due>=0;
function envelope(data){
 if(data?.app!=='basira'||data.version!==1||!plain(data.entries)||Object.keys(data.entries).length>10000)throw Error('اختَر نسخة نتائج صدّرتها من بصيرة.');
 for(const [key,value] of Object.entries(data.entries))if(!allowed(key)||typeof value!=='string')throw Error('الملف يحتوي بيانات غير معروفة.');
}
export function snapshot(storage){
 const entries={};
 for(let i=0;i<storage.length;i++){const k=storage.key(i);if(allowed(k))entries[k]=storage.getItem(k);}
 return {app:'basira',version:1,entries};
}
export function parseBackup(text){
 if(typeof text!=='string'||text.length>4000000)throw Error('الملف أكبر من الحد المسموح.');
 let data;try{data=JSON.parse(text);}catch{throw Error('الملف مش نسخة سليمة من بصيرة.');}
 envelope(data);
 for(const [key,value] of Object.entries(data.entries)){
  if(!allowed(key)||typeof value!=='string')throw Error('الملف يحتوي بيانات غير معروفة.');
  let entry;try{entry=JSON.parse(value);}catch{throw Error('بعض النتائج داخل الملف تالفة.');}
  if(!plain(entry))throw Error('بعض النتائج داخل الملف غير سليمة.');
  if(key!=='basira-v1'&&('schedule' in entry||'memoryIndex' in entry)&&(!(Number.isInteger(entry.memoryIndex)&&entry.memoryIndex>=0&&entry.memoryIndex<MEMORY_COUNT)||!validSchedule(entry.schedule)))throw Error('موعد مراجعة داخل الملف غير سليم.');
  if(key==='basira-v1'){
   if(!Array.isArray(entry.history)||!plain(entry.memory))throw Error('النتائج القديمة داخل الملف غير سليمة.');
   for(const [i,schedule] of Object.entries(entry.memory)){if(!(/^(0|[1-9][0-9]*)$/.test(i)&&Number(i)<MEMORY_COUNT)||!Number.isInteger(schedule?.stage)||schedule.stage<0||schedule.stage>4||!Number.isFinite(schedule.due)||schedule.due<0)throw Error('مواعيد المراجعة داخل الملف غير سليمة.');}
  }
 }
 const entries=Object.entries(data.entries);
 const storage={length:entries.length,key:i=>entries[i]?.[0],getItem:k=>data.entries[k]??null};
 const state=loadState(storage);
 // Reject a partially valid backup instead of silently dropping attempts.
 const expected=entries.reduce((n,[k,v])=>n+(k==='basira-v1'?JSON.parse(v).history.length:1),0);
 if(state.warning||state.history.length!==expected)throw Error('الملف يحتوي نتائج ناقصة أو تالفة.');
 return {data,count:state.history.length};
}
function replace(storage,entries){
 const keys=[];for(let i=0;i<storage.length;i++){const k=storage.key(i);if(allowed(k))keys.push(k);}
 for(const k of keys)storage.removeItem(k);
 for(const [k,v] of Object.entries(entries))storage.setItem(k,v);
}
export function restoreBackup(storage,data){
 const verified=parseBackup(JSON.stringify(data));
 const before=snapshot(storage);
 if(JSON.stringify(before).length>4000000)throw Error('نتائج الجهاز أكبر من الحد المسموح للاسترجاع الآمن.');
 // Must succeed before touching any result; survives reload and provides an Undo path.
 storage.setItem(RECOVERY,JSON.stringify(before));
 try{replace(storage,verified.data.entries);}
 catch(error){replace(storage,before.entries);throw error;}
 return verified.count;
}
export function recoverBackup(storage){
 const previous=JSON.parse(storage.getItem(RECOVERY));envelope(previous);
 const before=snapshot(storage);
 try{replace(storage,previous.entries);}catch(error){replace(storage,before.entries);throw error;}
 storage.removeItem(RECOVERY);
 return loadState(storage).history.length;
}
export function exportBackup(storage){
 const raw=snapshot(storage),data={app:'basira',version:1,entries:{}};let skipped=0;
 for(const [key,value] of Object.entries(raw.entries)){
  try{parseBackup(JSON.stringify({app:'basira',version:1,entries:{[key]:value}}));data.entries[key]=value;}
  catch{
   if(key!=='basira-v1'){skipped++;continue;}
   try{
    const legacy=JSON.parse(value);
    const one={length:1,key:()=>key,getItem:k=>k===key?value:null};
    const clean=loadState(one);
    data.entries[key]=JSON.stringify({history:clean.history,memory:clean.memory});
    skipped+=Math.max(1,(Array.isArray(legacy?.history)?legacy.history.length:0)-clean.history.length+Object.keys(legacy?.memory??{}).length-Object.keys(clean.memory).length);
   }catch{skipped++;}
  }
 }
 return {...parseBackup(JSON.stringify(data)),skipped};
}
export function hasRecovery(storage){try{return Boolean(storage.getItem(RECOVERY));}catch{return false;}}
