import {skills,recent,level,recallDelay,brier,timingScore,conditionalProbability} from './core.js';
import {loadState,storeAttempt} from './storage.js';
import {memoryItem,behaviorItem,patternItem,forecastItem,eventItem,updateItem,visualPatternItem} from './bank.js';

const screen=document.querySelector('#screen');
const num=new Intl.NumberFormat('ar-EG',{maximumFractionDigits:3});
const digits=value=>String(value).replace(/[0-9]+/g,n=>num.format(Number(n)));
let state=loadState(localStorage);
let currentAttempt={};
function save(entry){
 const attempt={...currentAttempt,...entry};
 try{
  storeAttempt(localStorage,attempt);
  state=loadState(localStorage);
 }catch{
  state.history.push({...attempt,at:Date.now()});
  if(attempt.schedule)state.memory[attempt.memoryIndex]=attempt.schedule;
  state.warning=true;
 }
 updateStorageStatus();
}
function updateStorageStatus(){
 document.querySelector('footer').textContent=state.warning
  ?'بصيرة · تعذر تأكيد حفظ التقدّم على هذا الجهاز'
  :'بصيرة · تقدّمك محفوظ على هذا الجهاز';
}
function render(markup,focus=true){
 screen.innerHTML=markup;
 if(focus){
  const heading=screen.querySelector('h1,h2');
  heading.tabIndex=-1;
  heading.focus();
 }
}
const on=(id,action)=>document.getElementById(id).addEventListener('click',action);
const labels=['الأسبوع الأول','الأسبوع الثاني','لا يبدأ خلال أسبوعين'];
const normalize=value=>value.trim().replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/\s+/g,' ');
function memoryNext(){
 const now=Date.now();
 return [0,1,2].filter(i=>state.memory[i]?.due<=now).sort((a,b)=>state.memory[a].due-state.memory[b].due)[0] ??
  [0,1,2].find(i=>!state.memory[i]);
}
function home(focus){
 render(`<section class="hero"><div><p class="eyebrow">مدربك الذهني الشخصي</p><h1>بصيرة</h1><p>افتكر مَن قابلت، لاحظ ما تغيّر، ودرّب حدسك على تحديد الموعد.</p><button id="start" class="primary">ابدأ التدريب</button></div></section>
 <section class="section"><h2>اختر مهارة</h2><div class="grid">${Object.entries(skills).map(([id,[title,description]])=>`<button class="card" id="${id}"><strong>${title}</strong><small>${description}</small></button>`).join('')}</div></section>`,focus);
 for(const id of Object.keys(skills))on(id,()=>exercise(id));
 on('start',()=>exercise(recommend()));
}
function recommend(){
 if(memoryNext()!==undefined)return 'memory';
 return ['events','patterns','behavior','forecast','updates'].sort((a,b)=>recent(state.history,a).length-recent(state.history,b).length)[0];
}
function frame(skill,body){
 render(`<section class="panel"><p class="eyebrow">${skills[skill][0]} · المستوى ${digits(currentAttempt.difficulty)}</p>${body}</section>`);
}
function feedback(skill,entry,title,explanation){
 save(entry);
 showFeedback(title,explanation);
}
function showFeedback(title,explanation){
 const container=screen.querySelector('.panel');
 for(const control of container.querySelectorAll('button,input'))control.disabled=true;
 container.insertAdjacentHTML('beforeend',`<div class="answer" role="status"><strong>${title}</strong><p>${digits(explanation)}</p></div><div class="row"><button class="primary" id="continue">التدريب التالي</button><button id="review">تقدّمك</button></div>${state.warning?'<p>تعذر حفظ التقدّم على هذا الجهاز.</p>':''}`);
 on('continue',()=>exercise(recommend()));
 on('review',progress);
 document.querySelector('#continue').focus();
}
const sameSchedule=(a,b)=>a?.stage===b?.stage&&a?.due===b?.due;
// Runs task while holding a cross-tab lock when the browser supports Web Locks.
// Without it, the task still rereads saved state first, which narrows but does not close the race.
async function oneTabAtATime(name,task){
 let started=false;
 const run=()=>{started=true;return task();};
 if(navigator.locks?.request){
  try{return await navigator.locks.request(name,run);}
  catch(error){if(started)throw error;} // the lock itself failed, so run once without it
 }
 return run();
}
function memory(difficulty){
 const index=memoryNext();
 if(index===undefined){
  const next=new Date(Math.min(...Object.values(state.memory).map(item=>item.due)));
  frame('memory',`<h2>المراجعة القادمة</h2><p>${new Intl.DateTimeFormat('ar-EG',{dateStyle:'medium',timeStyle:'short'}).format(next)}</p><button id="switch">تدرّب على مهارة أخرى</button>`);
  on('switch',()=>exercise(recommend()));
  return;
 }
 const previous=state.memory[index];
 const item=memoryItem(index,difficulty,Boolean(previous));
 currentAttempt.itemId=item.id;
 const portrait=`<img class="portrait" alt="وجه الشخصية في مكان اللقاء" src="./${item.image}">`;
 function recall(){
  frame('memory',`<h2>${item.question}</h2>${portrait}<form id="recall"><label for="name">إجابتك</label><br><input id="name" autocomplete="off" maxlength="100" required><div class="row"><button class="primary">راجع إجابتي</button></div></form>`);
  const attempt={...currentAttempt};
  document.querySelector('#recall').addEventListener('submit',async event=>{
   event.preventDefault();
   const form=event.currentTarget;
   for(const control of form.querySelectorAll('button,input'))control.disabled=true;
   const parts=document.querySelector('#name').value.split(/[،,]/).map(normalize);
   const correct=parts.length===item.expected.length&&item.expected.every((part,i)=>normalize(part)===parts[i]);
   // Another tab may have reviewed this face since the screen opened. Check the saved
   // schedule just before writing, one tab at a time per face where Web Locks exist.
   const saved=await oneTabAtATime('basira-face-'+index,()=>{
    state=loadState(localStorage);
    if(!sameSchedule(state.memory[index],previous))return false;
    save({...attempt,skill:'memory',correct,delayed:Boolean(previous),memoryIndex:index,schedule:recallDelay(previous,correct,Date.now())});
    return true;
   });
   if(!form.isConnected)return; // the user moved to another screen while waiting
   if(saved){
    showFeedback(correct?'استرجاع صحيح':'راجع الرابط',item.explanation);
    return;
   }
   updateStorageStatus();
   showFeedback('رُوجع هذا الوجه في نافذة أخرى','لم تُحفظ هذه الإجابة حتى لا يتغير موعد المراجعة مرتين. '+item.explanation);
  });
 }
 if(previous){recall();return;}
 frame('memory',`<h2>تعرّف على الشخصية</h2>${portrait}<p class="evidence">${item.study}</p><p>كوّن صورة ذهنية تجمع الاسم بالمكان وتفصيلة من المشهد.</p><button class="primary" id="recall-next">جاهز للاسترجاع</button>`);
 on('recall-next',recall);
}
function choices(skill,item){
 currentAttempt.itemId=item.id;
 frame(skill,`<h2>${item.question}</h2><p class="evidence" dir="${skill==='patterns'?'ltr':'rtl'}">${digits(item.evidence)}</p><div class="choices">${item.options.map((opt,i)=>`<button id="option-${i}">${digits(opt)}</button>`).join('')}</div>`);
 item.options.forEach((_,i)=>on('option-'+i,()=>{
  const correct=i===item.answer;
  feedback(skill,{skill,correct},correct?'إجابة صحيحة':'راجع الدليل',item.explanation);
 }));
}
function forecast(item){
 currentAttempt.itemId=item.id;
 frame('forecast',`<h2>${item.question}</h2><video class="scene" controls playsinline preload="none" poster="./station.webp" aria-label="مشهد محطة القطار، بلا صوت" src="./station.mp4"></video><p class="evidence">${digits(item.evidence)}</p><form id="forecast-form">${labels.map((label,i)=>`<label class="range" for="prob-${i}"><input type="range" id="prob-${i}" min="0" max="100" value="${[40,35,25][i]}"><span>${label}</span><output id="out-${i}"></output></label>`).join('')}<p id="total" aria-live="polite"></p><button id="forecast-submit" class="primary">اعتمد توقّعي</button></form>`);
 const inputs=labels.map((_,i)=>document.getElementById('prob-'+i));
 const update=()=>{
  const values=inputs.map(input=>Number(input.value));
  values.forEach((value,i)=>document.getElementById('out-'+i).textContent=digits(value)+'٪');
  const sum=values.reduce((a,b)=>a+b,0);
  document.querySelector('#total').textContent='المجموع '+digits(sum)+'٪ · المطلوب ١٠٠٪';
  document.querySelector('#forecast-submit').disabled=sum!==100;
  return values;
 };
 inputs.forEach(input=>input.addEventListener('input',update));update();
 document.querySelector('#forecast-form').addEventListener('submit',event=>{
  event.preventDefault();
  const values=update();
  if(values.reduce((a,b)=>a+b,0)!==100)return;
  const total=item.weights.reduce((a,b)=>a+b,0);
  const reference=item.weights.map(weight=>100*weight/total);
  let draw=Math.random()*total;
  const outcome=item.weights.findIndex(weight=>(draw-=weight)<0);
  feedback('forecast',{skill:'forecast',correct:values.every((p,i)=>Math.abs(p-reference[i])<=12),probabilities:values,outcome,reference,brier:brier(values[0]+values[1],outcome<2),timing:timingScore(values,outcome)},
   'نتيجة الحالة المحاكاة: '+labels[outcome],
   item.explanation+' التوزيع المرجعي بالترتيب: '+reference.map(p=>num.format(p)+'٪').join('، ')+'.');
 });
}
function exercise(skill){
 const count=recent(state.history,skill).length;
 const difficulty=level(state.history,skill);
 currentAttempt={skill,difficulty};
 switch(skill){
  case 'memory':memory(difficulty);break;
  case 'events':eventMemory(eventItem(count,difficulty));break;
  case 'updates':updateForecast(updateItem(count,difficulty));break;
  case 'patterns':
   if(count%2===0)visualPatterns(visualPatternItem(count,difficulty));
   else choices(skill,patternItem(count,difficulty));
   break;
  case 'behavior':choices(skill,behaviorItem(count,difficulty));break;
  case 'forecast':forecast(forecastItem(count,difficulty));break;
 }
}
function progress(){
 const rate=entries=>entries.length?num.format(100*entries.filter(entry=>entry.correct).length/entries.length)+'٪':'بانتظار المحاولات';
 const mean=(entries,key)=>entries.length?num.format(entries.reduce((sum,entry)=>sum+entry[key],0)/entries.length):'بانتظار المحاولات';
 const forecasts=recent(state.history,'forecast');
 render(`<section class="panel"><h2>تقدّمك</h2><div class="grid">${Object.entries(skills).map(([id,[title]])=>{
 const entries=recent(state.history,id);
 return `<div class="card"><strong>${title}</strong><div class="metric">${id==='forecast'?mean(entries,'timing'):rate(entries.slice(-10))}</div><small>${id==='forecast'?'متوسط خطأ التوقيت في المحاكاة':'دقة آخر عشر محاولات'} · ${digits(entries.length)} محاولة إجمالًا</small></div>`;}).join('')}</div>
 <details><summary>كيف تُحسب النتائج؟</summary><p>دقة الاسترجاع المؤجل ${rate(recent(state.history,'memory').filter(entry=>entry.delayed))}. متوسط خطأ احتمال وقوع الحدث خلال أسبوعين ${mean(forecasts,'brier')}. في مقياسي التوقع، الصفر أفضل نتيجة. حجم العينة وصعوبة التمرين يتغيران، والنتائج تخص الحالات التدريبية.</p></details>
 <details><summary>الأساس العلمي</summary><p><a href="https://doi.org/10.1177/1529100612453266">مراجعة الاسترجاع والممارسة الموزعة</a><br><a href="https://doi.org/10.1177/0956797614524255">دراسة التدريب على التوقع الاحتمالي</a></p></details></section>`);
}
window.addEventListener('storage', event=>{
 if(event.key?.startsWith('basira-attempt:')||event.key==='basira-v1'){
  state=loadState(localStorage);
  updateStorageStatus();
 }
});
on('home',()=>home());on('progress',progress);
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault();
 const button=document.querySelector('#install');
 button.hidden=false;
 button.onclick=async()=>{await event.prompt();button.hidden=true;};
});
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js').then(registration=>{
  const offerUpdate=()=>{
   if(!registration.waiting||!navigator.serviceWorker.controller)return;
   const button=document.querySelector('#update');
   button.hidden=false;
   button.onclick=()=>{
    navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});
    registration.waiting.postMessage({type:'ACTIVATE'});
   };
  };
  offerUpdate();
  registration.addEventListener('updatefound',()=>{
   registration.installing?.addEventListener('statechange',offerUpdate);
  });
 }).catch(()=>{
  document.querySelector('footer').textContent+=' · تعذر تجهيز العمل دون اتصال';
 });
}
updateStorageStatus();
home(false);

function eventMemory(item) {
 currentAttempt.itemId=item.id;
 frame('events',`<h2>كوّن تسلسلًا للموقف</h2>
  <img class="scene" src="./station.webp" alt="محطة قطار في المشهد المتخيل">
  <p class="evidence">${item.study}</p>
  <p>القصة متخيلة. اربط كل حدث بما سبقه، ثم حاول استدعاء التفصيلة المطلوبة.</p>
  <button class="primary" id="event-recall">جاهز للاسترجاع</button>`);
 on('event-recall',()=>choices('events',{...item,evidence:'استرجع القصة قبل اختيار الإجابة.'}));
}

function updateForecast(item) {
 currentAttempt.itemId=item.id;
 frame('updates',`<h2>هل تصل الشحنة قبل السادسة؟</h2>
  <p class="evidence">${digits(item.evidence)}</p>
  <form id="prior-form">
   <label for="prior">قدّر احتمال الوصول في الموعد</label>
   <div class="range"><input id="prior" type="range" min="0" max="100" value="50">
    <output id="prior-value">٥٠٪</output></div>
   <button class="primary">ثبّت تقديرك واعرض الدليل الجديد</button>
  </form>`);
 const priorInput=document.querySelector('#prior');
 priorInput.addEventListener('input',()=>{
  document.querySelector('#prior-value').textContent=digits(priorInput.value)+'٪';
 });
 document.querySelector('#prior-form').addEventListener('submit',event=>{
  event.preventDefault();
  const prior=Number(priorInput.value);
  frame('updates',`<h2>وصل دليل جديد</h2>
   <p>تقديرك الأول ${digits(prior)}٪</p>
   <p class="evidence">${digits(item.evidence)}</p>
   <p class="evidence">${digits(item.update)}</p>
   <form id="posterior-form">
    <label for="posterior">قدّر الاحتمال بعد وصول الرسالة</label>
    <div class="range"><input id="posterior" type="range" min="0" max="100" value="${prior}">
     <output id="posterior-value">${digits(prior)}٪</output></div>
    <button class="primary">راجع تقديري</button>
   </form>`);
  const input=document.querySelector('#posterior');
  input.addEventListener('input',()=>{
   document.querySelector('#posterior-value').textContent=digits(input.value)+'٪';
  });
  document.querySelector('#posterior-form').addEventListener('submit',event=>{
   event.preventDefault();
   const posterior=Number(input.value);
   const reference=conditionalProbability(item.positiveSuccess,item.positiveFailure);
   const correct=Math.abs(posterior-reference)<=10;
   feedback('updates',{
    skill:'updates',correct,prior,posterior,reference,
    referenceError:(posterior-reference)**2/10000
   },correct?'تقديرك قريب من الدليل':'راجع المجموعة المرجعية',
    item.explanation+' الاحتمال المرجعي قبل الرسالة '+num.format(item.prior)+
    '٪، وبعدها '+num.format(reference)+'٪. تقديرك النهائي '+num.format(posterior)+'٪.');
  });
 });
}


function visualPatterns(item) {
 currentAttempt.itemId=item.id;
 const token=card=>`<span class="token ${card.shape} color-${card.color} ${card.large?'large':''}" aria-hidden="true"></span>`;
 frame('patterns',`<h2>${item.question}</h2>
  <div class="sequence" dir="ltr" role="img" aria-label="${item.sequence.map(card=>card.label).join('، ثم ')}">
   ${item.sequence.map(card=>`<div class="token-card">${token(card)}</div>`).join('')}
   <div class="token-card unknown" aria-hidden="true">؟</div>
  </div>
  <div class="visual-options">${item.options.map((card,i)=>
   `<button id="visual-${i}" aria-label="${card.label}">${token(card)}<span>${card.label}</span></button>`).join('')}</div>`);
 item.options.forEach((card,index)=>on('visual-'+index,()=>{
  feedback('patterns',{skill:'patterns',correct:index===item.answer},
   index===item.answer?'إجابة صحيحة':'افصل خصائص البطاقة',item.explanation);
 }));
}
