import {knownFace,memoryFlow,readyForRecall,showStudyAgain,memorySchedule,gradeMemory} from './memory-flow.js';
import {insight,tips as tipsAr,tipsEn,bankVersionFor,comparisonDifficulty} from './insights.js';
import {MEMORY_COUNT,skills as skillsAr,skillsEn,recent,level,brier,timingScore,conditionalProbability} from './core.js';
import {loadState,storeAttempt} from './storage.js';
import {dayKey,nextTrack,dailyAttempts,sessionOrder,streak,timeUp,DAILY_MINUTES} from './daily.js';
import {memoryItem,behaviorItem,patternItem,forecastItem,eventItem,updateItem,visualPatternItem} from './content.js';
import {L,isEn,locale,percent} from './i18n.js';
const skills=isEn?skillsEn:skillsAr, tips=isEn?tipsEn:tipsAr;

const screen=document.querySelector('#screen');
const num=new Intl.NumberFormat(locale,{maximumFractionDigits:3});
const digits=value=>isEn?String(value):String(value).replace(/[0-9]+/g,n=>num.format(Number(n)));
// Built from the Arabic item, so a question keeps one key in both languages.
const contentKeyOf=item=>{const k=item.keySource??item;return JSON.stringify([k.study??k.evidence??k.sequence??k.image,k.question??'',k.weights??null,k.prior??null,k.positiveSuccess??null,k.positiveFailure??null]);};
let state=loadState(localStorage);
let currentAttempt={};
let daily=null; // {day,startedAt} while the daily session is running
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
  ?L('بصيرة · لم نتأكد من حفظ تقدّمك على هذا الجهاز','Basira · We could not confirm your progress was saved on this device')
  :L('بصيرة · تقدّمك محفوظ على هذا الجهاز وحده','Basira · Your progress is saved on this device only');
}
function render(markup,focus=true){
 screen.innerHTML=markup;
 window.scrollTo({top:0,left:0,behavior:'auto'});
 if(focus){
  const heading=screen.querySelector('h1,h2');
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
 }
}
const on=(id,action)=>document.getElementById(id).addEventListener('click',action);
const labels=isEn?['First week','Second week','Not within two weeks']:['الأسبوع الأول','الأسبوع الثاني','لا يبدأ خلال أسبوعين'];
function memoryNext(){
 const now=Date.now();
 return Array.from({length:MEMORY_COUNT},(_,i)=>i).filter(i=>state.memory[i]?.due<=now).sort((a,b)=>state.memory[a].due-state.memory[b].due)[0] ??
  Array.from({length:MEMORY_COUNT},(_,i)=>i).find(i=>!state.memory[i]);
}
// Decorative pictures for the skill cards. They use the app's own images and shapes only.
const lazy='alt="" decoding="async"';
const cardArt={
 memory:`<span class="art art-faces" aria-hidden="true">${['face-1.webp','face-2.webp','face-3.webp'].map(file=>`<img src="./${file}" ${lazy}>`).join('')}</span>`,
 events:`<span class="art art-photo" aria-hidden="true"><img src="./station.webp" ${lazy}></span>`,
 patterns:`<span class="art art-tokens" aria-hidden="true"><span class="tile"><span class="token circle"></span></span><span class="tile"><span class="token square color-1"></span></span><span class="tile"><span class="token triangle"></span></span><span class="tile unknown">${L('؟','?')}</span></span>`,
 behavior:`<span class="art art-pair" aria-hidden="true"><img src="./face-2.webp" ${lazy}><i></i><img src="./face-3.webp" ${lazy}></span>`,
 forecast:`<span class="art art-photo" aria-hidden="true"><img src="./station.webp" ${lazy}><span class="art-weeks"><span></span><span></span><span></span></span></span>`,
 updates:`<span class="art art-wide" aria-hidden="true"><span class="art-dial"></span></span>`
};
function home(focus){
 daily=null;
 const dueReview=Object.entries(state.memory).some(([index,schedule])=>schedule.due<=Date.now()&&knownFace(state.history,Number(index)));
 render(`<section class="hero"><div class="hero-text"><p class="eyebrow">${L('تمارين قصيرة للذاكرة والتفكير','Short exercises for memory and thinking')}</p><h1>${L('بصيرة','Basira')}</h1><p>${L('دقائق هادئة كل يوم: تتذكّر الوجوه، وتلاحظ الأنماط، وتقدّر ما قد يحدث.','A few calm minutes a day: remember faces, spot patterns, and estimate what might happen.')}</p><div class="hero-actions"><button id="start" class="primary">${L('ابدأ تمرين اليوم','Start today\'s exercise')}</button><p class="suggest">${L('المقترح الآن:','Suggested now:')} <b>${skills[recommend()][0]}</b></p></div></div><div class="hero-art hero-film"><video id="basira-intro" width="960" height="540" controls playsinline muted preload="none" poster="./hero-art.webp" aria-label="${L('شعار بصيرة المجسّم في لقطة قصيرة. اضغط تشغيل للمشاهدة.','The Basira 3D logo in a short clip. Press play to watch.')}"><source src="./basira-intro-v1.mp4" type="video/mp4"></video><span class="film-caption">${L('لحظة لبصيرة · اضغط تشغيل','A moment of Basira · press play')}</span></div></section>
 ${dueReview?L('<section class="install-note"><h2>مراجعة الوجوه</h2><p>فيه صورة جاهزة للمراجعة على الجهاز ده. شوفها الأول واختار لو محتاج النبذة.</p><button id="delayed-memory">شوف صورة المراجعة</button></section>','<section class="install-note"><h2>Face review</h2><p>A face on this device is ready for review. Look at it first, then decide if you need the profile.</p><button id="delayed-memory">See the review face</button></section>'):''}
 ${dailyCard()}
 ${L('<ol class="steps"><li><b>١</b><div><strong>تمرين قصير</strong><p>اختر مهارة، أو ابدأ بالتمرين المقترح.</p></div></li><li><b>٢</b><div><strong>إجابة واضحة</strong><p>بعد كل إجابة ترى سببها بهدوء.</p></div></li><li><b>٣</b><div><strong>تذكّر في وقته</strong><p>تعود الوجوه إليك بعد فترات تطول تدريجيًا.</p></div></li></ol>','<ol class="steps"><li><b>1</b><div><strong>A short exercise</strong><p>Pick a skill, or start with the suggested exercise.</p></div></li><li><b>2</b><div><strong>A clear answer</strong><p>After each answer, you calmly see the reason behind it.</p></div></li><li><b>3</b><div><strong>Recall at the right time</strong><p>Faces come back to you after gaps that slowly get longer.</p></div></li></ol>')}
 <section class="section"><div class="section-head"><h2>${L('اختر تمرينًا','Choose an exercise')}</h2><p>${L('كل تمرين قصير ويمكن إنهاؤه في جلسة واحدة.','Each exercise is short and can be finished in one sitting.')}</p></div><div class="grid">${Object.entries(skills).map(([id,[title,description]])=>`<button class="card" id="${id}">${cardArt[id]}<span class="card-body"><strong>${title}</strong><small>${description}</small><span class="go">${L('ابدأ','Start')}</span></span></button>`).join('')}</div></section>`,focus);
 for(const id of Object.keys(skills))on(id,()=>exercise(id));
 on('start',()=>exercise(recommend()));
 if(document.getElementById('daily-start'))on('daily-start',startDaily);
 if(dueReview)on('delayed-memory',()=>exercise('memory',{delayedRequested:true}));
}
// The suggested exercise rotates: the least practiced track first, never the one just played.
// Faces due for review have their own card on the home page, so they don't take over here.
function recommend(){
 const last=state.history.at(-1)?.skill;
 const tracks=Object.keys(skills).filter(t=>t!=='memory'||memoryNext()!==undefined);
 const pool=tracks.length>1?tracks.filter(t=>t!==last):tracks;
 return pool.sort((a,b)=>recent(state.history,a).length-recent(state.history,b).length)[0];
}
function frame(skill,body){
 render(`<section class="panel">${daily?dailyBar():''}<p class="eyebrow">${skills[skill][0]}</p>${body}</section>`);
}
function feedback(skill,entry,title,explanation){
 save(entry);
 showFeedback(title,explanation,entry.correct?'good':'try');
}
function showFeedback(title,explanation,tone='good'){
 const container=screen.querySelector('.panel');
 for(const control of container.querySelectorAll('button,input'))control.disabled=true;
 container.insertAdjacentHTML('beforeend',`<div class="answer ${tone}" role="status"><strong>${title}</strong><p>${digits(explanation)}</p><p class="coach-tip"><b>${L('خطوة تساعدك:','A step that helps:')}</b> ${tips[currentAttempt.skill]??''}</p></div><div class="row"><button class="primary" id="continue">${daily?(nextTrack(state.history,daily.day,{skip:dailySkips(),startedAt:daily.startedAt})===undefined?L('ملخص الجلسة','Session summary'):L('السؤال التالي','Next question')):L('السؤال التالي','Next question')}</button><button id="review">${L('تقدّمك','Your progress')}</button>${currentAttempt.skill==='memory'?`<button id="memory-relearn">${L('راجع النبذة وجرّب تاني','Review the profile and try again')}</button>`:''}</div>${state.warning?`<p class="note">${L('لم نتمكن من حفظ هذه النتيجة على هذا الجهاز.','We could not save this result on this device.')}</p>`:''}`);
 // Outside the daily session, the next question stays in the exercise the user chose.
 const skill=currentAttempt.skill;
 on('continue',()=>daily?nextDaily():exercise(skill));
 on('review',progress);
 if(currentAttempt.skill==='memory'){const index=currentAttempt.memoryIndex;on('memory-relearn',()=>exercise('memory',{index}));}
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
function portrait(item,label){
 return Number.isInteger(item.faceSlot)?`<div class="portrait portrait-atlas${item.faceAtlas>1?` atlas-${item.faceAtlas}`:''} face-slot-${item.faceSlot}" role="img" aria-label="${label}"></div>`:`<img class="portrait" alt="${label}" src="./${item.image}">`;
}
function memory(difficulty,options={}){
 const index=Number.isInteger(options.index)&&options.index>=0&&options.index<MEMORY_COUNT?options.index:options.delayedRequested?Object.entries(state.memory).filter(([i,x])=>x.due<=Date.now()&&knownFace(state.history,Number(i))).sort((a,b)=>a[1].due-b[1].due).map(([i])=>Number(i))[0]:memoryNext();
 if(index===undefined){
  const next=new Date(Math.min(...Object.values(state.memory).map(item=>item.due)));
  frame('memory',`<h2>${L('لا توجد وجوه للتذكّر الآن','No faces to recall right now')}</h2><p class="lead">${L('موعد التذكّر القادم:','Next recall time:')} <b>${new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short'}).format(next)}</b></p><p>${L('عُد في هذا الموعد لتتذكّر من رأيتهم. وحتى ذلك الحين، جرّب تمرينًا آخر.','Come back then to recall the people you met. Until then, try another exercise.')}</p><div class="row"><button id="switch" class="primary">${L('تمرين آخر','Another exercise')}</button></div>`);
  on('switch',()=>exercise(recommend()));
  return;
 }
 const previous=state.memory[index];
 const item=memoryItem(index,difficulty,Boolean(previous));
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=contentKeyOf(item);
 const flow=memoryFlow({previous,history:state.history,index,delayedRequested:options.delayedRequested});
 currentAttempt.memoryIndex=index;
 function recall(){
  if(flow.phase!=='recall'){study();return;}
  const delayed=flow.delayed;
  frame('memory',`<span class="badge${delayed?'':' copper'}">${delayed?L('مراجعة مؤجّلة باختيارك','Delayed review, your choice'):L('٢ من ٢ · السؤال','2 of 2 · Question')}</span>
   <h2>${delayed?L('هل تتذكّر هذا الشخص؟','Do you remember this person?'):item.expected.length>1?L('ما اسم الشخص وأين قابلته؟','What is this person\'s name, and where did you meet?'):L('ما اسم الشخص الذي رأيته للتو؟','What is the name of the person you just saw?')}</h2>
   <p class="lead">${item.expected.length>1?L('اكتب الاسم ومكان اللقاء. لو محتاج النبذة، تقدر تفتحها من غير ما تتحسب محاولة.','Type the name and the meeting place. If you need the profile, you can open it and it won\'t count as an attempt.'):L('اكتب الاسم الأول بس. لو محتاج النبذة، تقدر تفتحها من غير ما تتحسب محاولة.','Type the first name only. If you need the profile, you can open it and it won\'t count as an attempt.')}</p>
   <figure class="person recall-face">${portrait(item,L('صورة الشخص المطلوب تذكّره','Photo of the person to recall'))}</figure>
   <form id="recall"><label for="name">${L('الاسم الأول','First name')}</label><input id="name" autocomplete="off" autocapitalize="words" maxlength="100" required>${item.expected.length>1?`<label for="meeting-place">${L('مكان اللقاء الذي قرأته في النبذة','The meeting place you read in the profile')}</label><input id="meeting-place" autocomplete="off" maxlength="100" required>`:''}<div class="row"><button class="primary">${L('تحقّق من إجابتي','Check my answer')}</button></div></form><button id="memory-help">${L('مش متذكّر؟ ورّيني النبذة','Can\'t remember? Show me the profile')}</button>`);
  on('memory-help',()=>{showStudyAgain(flow);study();});
  const attempt={...currentAttempt};
  document.querySelector('#recall').addEventListener('submit',async event=>{
   event.preventDefault();
   if(flow.phase!=='recall')return;
   flow.phase='submitting';
   const form=event.currentTarget;
   document.querySelector('#memory-help').disabled=true;
   for(const control of form.querySelectorAll('button,input'))control.disabled=true;
   const grade=gradeMemory(item.accept??item.expected,document.querySelector('#name').value,document.querySelector('#meeting-place')?.value??'');
   const {correct,nameCorrect,contextCorrect}=grade;
   // Another tab may have reviewed this face since the screen opened. Check the saved
   // schedule just before writing, one tab at a time per face where Web Locks exist.
   const saved=await oneTabAtATime('basira-face-'+index,()=>{
    state=loadState(localStorage);
    if(!sameSchedule(state.memory[index],previous))return false;
    save({...attempt,skill:'memory',...grade,delayed:flow.delayed,memoryIndex:index,schedule:memorySchedule(flow,previous,correct,Date.now())});
    return true;
   });
   flow.phase='answered';
   if(!form.isConnected)return; // the user moved to another screen while waiting
   if(saved){
    showFeedback(correct?L('إجابة صحيحة','Correct'):nameCorrect&&!contextCorrect?L('الاسم صح، راجع مكان اللقاء.','The name is right. Check the meeting place.'):item.expected.length>1&&contextCorrect?L('مكان اللقاء صح، راجع الاسم.','The meeting place is right. Check the name.'):L('خلّينا نراجع الاسم سوا.','Let\'s go over the name together.'),item.explanation,correct?'good':'try');
    return;
   }
   updateStorageStatus();
   showFeedback(L('أجبت عن هذا الوجه في نافذة أخرى','You answered this face in another window'),L('لم نحفظ هذه الإجابة حتى لا تُحسب مرتين. ','We did not save this answer, so it isn\'t counted twice. ')+item.explanation,'info');
  });
 }
 function study(){
 showStudyAgain(flow);
 // The bank writes the study card as "name · place · detail"; show each part on its own.
 const [name,place,detail]=item.study.split(' · ');
 const facts=detail===undefined?`<p class="evidence">${item.study}</p>`:
  `<dl class="facts"><div><dt>${L('مكان اللقاء','Meeting place')}</dt><dd>${place}</dd></div><div><dt>${L('تفصيلة تساعدك على التذكّر','A detail to help you remember')}</dt><dd>${detail}</dd></div></dl>`;
 frame('memory',`<span class="badge copper">${L('١ من ٢ · النبذة','1 of 2 · Profile')}</span><h2>${L('تعرّف على هذا الشخص','Meet this person')}</h2><p class="note">${item.expected.length>1?L('الشخصية خيالية. بعد «جاهز» هنسألك عن الاسم ومكان اللقاء.','This person is fictional. After "Ready", we\'ll ask you for the name and the meeting place.'):L('الشخصية خيالية. بعد «جاهز» هنسألك عن الاسم الأول بس.','This person is fictional. After "Ready", we\'ll ask you for the first name only.')}</p>
  <figure class="person">${portrait(item,L('صورة ','Photo of ')+name)}<figcaption><span class="tag">${L('الاسم','Name')}</span><strong class="person-name">${name}</strong></figcaption></figure>
  ${facts}
  ${L('<ol class="how"><li>اقرأ الاسم جيدًا وانظر إلى الوجه.</li><li>اربط الاسم بمكان اللقاء وبالتفصيلة.</li><li>عندما تشعر أنك حفظت الاسم، اضغط «جاهز».</li></ol>','<ol class="how"><li>Read the name carefully and look at the face.</li><li>Link the name to the meeting place and the detail.</li><li>When you feel you have the name, press "Ready".</li></ol>')}
  <div class="row"><button class="primary" id="recall-next">${L('جاهز','Ready')}</button></div>`);
 on('recall-next',()=>{readyForRecall(flow);recall();});
 }
 if(!flow.delayed){study();return;}
 // Local history can belong to another person on a shared device.
 frame('memory',`<h2>${L('تعرف الوجه ده؟','Do you know this face?')}</h2><p>${L('لو الصورة جديدة عليك أو مش متأكد، افتح النبذة الأول. اختيارك هنا مش محسوب في النتيجة.','If the face is new to you or you\'re not sure, open the profile first. Your choice here doesn\'t count in your results.')}</p>
 <figure class="person recall-face">${portrait(item,L('صورة للمراجعة','Photo for review'))}</figure>
 <div class="row"><button class="primary" id="introduce">${L('عرّفني بالشخص','Introduce me to this person')}</button><button id="recognize">${L('فاكر الوجه، اختبرني من غير نبذة','I remember the face, test me without the profile')}</button></div>`);
 on('introduce',study);
 on('recognize',recall);
}
function choices(skill,item){
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=contentKeyOf(item);
 frame(skill,`<h2>${skill==='patterns'?L('لاحظ التسلسل','Look at the sequence'):skill==='behavior'?L('اقرأ الموقف','Read the situation'):L('تذكّر القصة','Remember the story')}</h2><p class="evidence"${skill==='patterns'?' dir="ltr"':isEn?'':' dir="rtl"'}>${digits(item.evidence)}</p><h3>${digits(item.question)}</h3><div class="choices">${item.options.map((opt,i)=>`<button id="option-${i}">${digits(opt)}</button>`).join('')}</div>${skill==='events'?`<button id="story-help">${L('ارجع للقصة قبل الإجابة','Go back to the story before answering')}</button>`:''}`);
 if(skill==='events')on('story-help',()=>{currentAttempt.assisted=true;eventMemory(item);});
 item.options.forEach((_,i)=>on('option-'+i,()=>{
  const correct=i===item.answer;
  if(skill==='behavior'){
   const best=item.options[item.answer];
   feedback(skill,{skill,correct},correct?L('اختيارك في محلّه','Good choice'):L('الإجابة الأقرب للموقف','The answer that fits the situation best'),best+'<br><br>'+item.explanation);
   document.querySelector('.answer').scrollIntoView({block:'nearest'});
   return;
  }
  feedback(skill,{skill,correct},correct?L('إجابة صحيحة','Correct'):L('ليست الإجابة الأفضل','Not the best answer'),item.explanation);
 }));
}
function forecast(item){
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=contentKeyOf(item);
 frame('forecast',`<h2>${item.question}</h2><video class="scene" controls playsinline preload="none" poster="./station.webp" aria-label="${L('مشهد محطة القطار، دون صوت','Train station scene, no sound')}" src="./station.mp4"></video><p class="evidence">${digits(item.evidence)}</p><form id="forecast-form"><p class="lead">${L('وزّع ١٠٠٪ على المواعيد الثلاثة حسب ما تراه أقرب.','Spread 100% across the three times, based on what seems closest to you.')}</p>${labels.map((label,i)=>`<label class="range" for="prob-${i}"><span>${label}</span><input type="range" id="prob-${i}" min="0" max="100" value="${[40,35,25][i]}"><output id="out-${i}"></output></label>`).join('')}<p id="total" aria-live="polite"></p><div class="row"><button id="forecast-submit" class="primary">${L('اعتمد تقديري','Submit my estimate')}</button></div></form>`);
 const inputs=labels.map((_,i)=>document.getElementById('prob-'+i));
 const update=()=>{
  const values=inputs.map(input=>Number(input.value));
  values.forEach((value,i)=>document.getElementById('out-'+i).textContent=digits(value)+percent);
  const sum=values.reduce((a,b)=>a+b,0);
  const total=document.querySelector('#total');
  total.textContent=sum===100?L('المجموع ١٠٠٪، يمكنك الاعتماد الآن','The total is 100%, you can submit now'):L('المجموع الآن ','The total is now ')+digits(sum)+L('٪، اجعله ١٠٠٪','%, make it 100%');
  total.classList.toggle('off',sum!==100);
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
   L('ما حدث في هذه المرة: ','What happened this time: ')+labels[outcome],
   (values.every((p,i)=>Math.abs(p-reference[i])<=12)?L('تقديرك قريب من المعطيات. ','Your estimate is close to the data. '):L('تقديرك بعيد عن المعطيات. ','Your estimate is far from the data. '))+
   item.explanation+L(' التقدير الأقرب للمعطيات بالترتيب: ',' The estimate closest to the data, in order: ')+reference.map(p=>num.format(p)+percent).join(L('، ',', '))+'.');
 });
}
function exercise(skill,options={}){
 const count=recent(state.history,skill).length;
 const difficulty=level(state.history,skill);
 currentAttempt={skill,difficulty,bankVersion:bankVersionFor(skill)};
 if(daily)currentAttempt.daily=daily.day;
 switch(skill){
  case 'memory':memory(difficulty,options);break;
  case 'events':eventMemory(eventItem(count,difficulty));break;
  case 'updates':updateForecast(updateItem(count,difficulty));break;
  case 'patterns':
   if(count%2===0)visualPatterns(visualPatternItem(count,difficulty));
   else choices(skill,patternItem(count,difficulty));
   break;
  case 'behavior':{
   const attempts=recent(state.history,skill).filter(x=>x.bankVersion===currentAttempt.bankVersion&&x.difficulty===difficulty);
   choices(skill,behaviorItem(attempts.length,difficulty));break;
  }
  case 'forecast':forecast(forecastItem(count,difficulty));break;
 }
}
function progress(){
 daily=null;
 state=loadState(localStorage);
 const rate=entries=>entries.length?digits(Math.round(100*entries.filter(x=>x.correct).length/entries.length))+percent:L('لسه مفيش محاولات','No attempts yet');
 const mean=(entries,key)=>{const scored=entries.filter(x=>Number.isFinite(x[key]));return scored.length?num.format(scored.reduce((s,x)=>s+x[key],0)/scored.length):L('لسه مفيش درجات','No scores yet');};
 const compare=id=>{
  const difficulty=comparisonDifficulty(state.history,id,level(state.history,id)),result=insight(state.history,id,difficulty);
  if(id==='memory'&&!result.ready)return '<p class="note">'+L('التذكّر من لقاء سابق: ','Recall from an earlier meeting: ')+rate(recent(state.history,id).filter(x=>x.delayed))+L('. المقارنة تحتاج ١٠ لقاءات متأخرة لوجوه مختلفة داخل المستوى نفسه. المتاح: ','. The comparison needs 10 delayed meetings with different faces at the same level. Available: ')+digits(result.count)+'.</p>';
  if(!result.ready)return '<p class="note">'+L('المقارنة داخل المستوى ','The comparison within level ')+digits(difficulty)+L(' تحتاج ١٠ أسئلة مختلفة من البنك الحالي. المتاح: ',' needs 10 different questions from the current bank. Available: ')+digits(result.count)+L('. الأسئلة القديمة أو المكررة لا تدخل المقارنة.','. Old or repeated questions are not included.')+'</p>';
  const display=value=>result.metric==='accuracy'?digits(Math.round(value*100))+percent:num.format(value);
  return '<div class="comparison"><span>'+L('المستوى ','Level ')+digits(difficulty)+' · '+(id==='memory'?L('أحدث محاولة مؤجّلة لكل وجه','Latest delayed attempt for each face'):L('أول محاولة لكل سؤال','First attempt at each question'))+L(' · ١٠ أسئلة مختلفة',' · 10 different questions')+'</span><p>'+L('الخمس الأسبق: ','Earlier five: ')+'<b>'+display(result.before)+'</b> · '+L('الخمس الأحدث: ','Latest five: ')+'<b>'+display(result.after)+'</b></p><small>'+(result.metric==='accuracy'?L('نسبة الإجابات الصحيحة.','Share of correct answers.'):L('متوسط الخطأ؛ الأقل أفضل.','Average error; lower is better.'))+L(' مقارنة وصفية داخل التدريب، وليست إثباتًا لتحسّن عام.',' A descriptive comparison within the training, not proof of general improvement.')+'</small></div>';
 };
 const cards=Object.entries(skills).map(([id,[title]])=>{
  const all=recent(state.history,id),last=all.slice(-10);
  const metric=id==='forecast'?mean(last,'timing'):id==='updates'?mean(last,'referenceError'):rate(last);
  const label=id==='forecast'?L('خطأ التوقيت في آخر ١٠ محاولات؛ الأقل أفضل','Timing error in the last 10 attempts; lower is better'):id==='updates'?L('خطأ التقدير بعد الدليل في آخر ١٠ محاولات؛ الأقل أفضل','Estimate error after the evidence in the last 10 attempts; lower is better'):L('الإجابات الصحيحة في آخر ١٠ محاولات','Correct answers in the last 10 attempts');
  return '<article class="card coaching-card"><strong>'+title+'</strong><div class="metric">'+(all.length?metric:L('لم تبدأ بعد','Not started yet'))+'</div><small>'+label+'</small><small>'+L('عدد المحاولات: ','Attempts: ')+digits(all.length)+L(' · المستوى الحالي: ',' · Current level: ')+digits(level(state.history,id))+'</small>'+compare(id)+'<p class="coach-tip"><b>'+L('جرّب في المرة الجاية:','Try next time:')+'</b> '+tips[id]+'</p><button class="practice-skill" data-skill="'+id+'">'+L('درّب ','Practice ')+(isEn?title.toLowerCase():title)+'</button></article>';
 }).join('');
 render(L('<section class="panel"><h2>تقدّمك وخطوتك الجاية</h2><p class="lead">كل مسار له مقياس يناسبه. المقارنة بتفصل مستويات الصعوبة والأسئلة المكررة؛ النتائج تخص التمارين دي وحدها.</p>','<section class="panel"><h2>Your progress and your next step</h2><p class="lead">Each track has a measure that suits it. The comparison keeps difficulty levels and repeated questions apart; the results describe these exercises only.</p>')+streakCard()+'<div class="grid stats">'+cards+'</div>'+L('<details><summary>كيف نقرأ التقدّم؟</summary><p>المقارنة تبدأ بعد ١٠ أسئلة مختلفة في مستوى آخر محاولة ومن البنك الحالي، وتقارن خمسًا بخمس. للأسئلة نأخذ أول محاولة كي لا ترفع الألفة النتيجة؛ وللوجوه نأخذ أحدث استرجاع مؤجّل لكل وجه كي تعكس النتيجة النسيان اللاحق. تغيّر نوع الأسئلة، والألفة بها، والصدفة قد تؤثر في النتيجة؛ عشان كده لا نعرضها كقياس ذكاء أو دقة تنبؤ في الحياة. سجلّك القديم محفوظ، لكنه لا يدخل مقارنة البنك الجديد.</p><p>النسبة العامة في الوجوه تشمل اللقاءات الفورية والمتأخرة. النسبة المذكورة داخل بطاقة الوجوه تخص اللقاءات المتأخرة فقط. أخطاء التوقيت والتقدير أرقام من صفر إلى واحد؛ الأقل أفضل.</p></details><details><summary>مصادر علمية</summary><p><a href="https://doi.org/10.1177/1529100612453266">التذكّر والمراجعة المتباعدة</a><br><a href="https://doi.org/10.1177/0956797614524255">التدريب على تقدير الاحتمالات</a><br><a href="https://doi.org/10.1177/1529100616661983">حدود انتقال أثر التدريب للحياة اليومية</a></p></details></section>','<details><summary>How to read your progress</summary><p>The comparison starts after 10 different questions at the level of your latest attempt, from the current bank, and compares five with five. For questions we take the first attempt, so familiarity doesn\'t lift the result; for faces we take the latest delayed recall of each face, so the result reflects later forgetting. The type of questions, how familiar they are, and chance can all affect the result; that is why we don\'t present it as a measure of intelligence or of forecasting skill in real life. Your older record is kept, but it isn\'t part of the comparison for the new bank.</p><p>The overall face rate includes immediate and delayed meetings. The rate inside the faces card covers delayed meetings only. Timing and estimate errors are numbers from zero to one; lower is better.</p></details><details><summary>Scientific sources</summary><p><a href="https://doi.org/10.1177/1529100612453266">Recall and spaced review</a><br><a href="https://doi.org/10.1177/0956797614524255">Training in probability estimation</a><br><a href="https://doi.org/10.1177/1529100616661983">Limits of training transfer to daily life</a></p></details></section>'));
 for(const button of screen.querySelectorAll('.practice-skill'))button.addEventListener('click',()=>exercise(button.dataset.skill));
}
window.addEventListener('basira-restored',()=>{state=loadState(localStorage);updateStorageStatus();home();});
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
  document.querySelector('footer').textContent+=L(' · العمل دون اتصال غير متاح الآن',' · Offline use is not available right now');
 });
}
updateStorageStatus();
home(false);

function eventMemory(item) {
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=contentKeyOf(item);
 frame('events',`<span class="badge copper">${L('قصة قصيرة','Short story')}</span><h2>${L('اقرأ القصة بتمهّل','Read the story slowly')}</h2>
  ${(item.keySource??item).study.includes('المحطة')?`<img class="scene" src="./station.webp" alt="${L('محطة قطار، مكان القصة','A train station, where the story takes place')}">`:''}
  <p class="evidence">${digits(item.study)}</p>
  <p>${L('القصة من الخيال. تخيّل المشهد خطوة بخطوة، ثم اضغط «جاهز» لتجيب عن سؤال واحد.','The story is fictional. Picture the scene step by step, then press "Ready" to answer one question.')}</p>
  <div class="row"><button class="primary" id="event-recall">${L('جاهز','Ready')}</button></div>`);
 on('event-recall',()=>choices('events',{...item,evidence:L('تذكّر القصة، ثم اختر الإجابة.','Remember the story, then choose the answer.')}));
}

function updateForecast(item) {
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=contentKeyOf(item);
 frame('updates',`<h2>${L('هل تصل الشحنة قبل السادسة؟','Will the shipment arrive before six?')}</h2>
  <p class="evidence">${digits(item.evidence)}</p>
  <form id="prior-form">
   <label for="prior">${L('ما احتمال أن تصل في الموعد؟','What is the chance it arrives on time?')}</label>
   <div class="slider"><input id="prior" type="range" min="0" max="100" value="50">
    <output id="prior-value">${L('٥٠٪','50%')}</output></div>
   <div class="row"><button class="primary">${L('ثبّت تقديري وتابع','Lock in my estimate and continue')}</button></div>
  </form>`);
 const priorInput=document.querySelector('#prior');
 priorInput.addEventListener('input',()=>{
  document.querySelector('#prior-value').textContent=digits(priorInput.value)+percent;
 });
 document.querySelector('#prior-form').addEventListener('submit',event=>{
  event.preventDefault();
  const prior=Number(priorInput.value);
  frame('updates',`<span class="badge copper">${L('معلومة جديدة','New information')}</span><h2>${L('وصلت رسالة جديدة','A new message arrived')}</h2>
   <p class="mine">${L('تقديرك الأول:','Your first estimate:')} <b>${digits(prior)}${percent}</b></p>
   <p class="evidence">${digits(item.evidence)}</p>
   <p class="evidence">${digits(item.update)}</p>
   <form id="posterior-form">
    <label for="posterior">${L('بعد هذه الرسالة، ما احتمال أن تصل في الموعد؟','After this message, what is the chance it arrives on time?')}</label>
    <div class="slider"><input id="posterior" type="range" min="0" max="100" value="${prior}">
     <output id="posterior-value">${digits(prior)}${percent}</output></div>
    <div class="row"><button class="primary">${L('اعتمد تقديري','Submit my estimate')}</button></div>
   </form>`);
  const input=document.querySelector('#posterior');
  input.addEventListener('input',()=>{
   document.querySelector('#posterior-value').textContent=digits(input.value)+percent;
  });
  document.querySelector('#posterior-form').addEventListener('submit',event=>{
   event.preventDefault();
   const posterior=Number(input.value);
   const reference=conditionalProbability(item.positiveSuccess,item.positiveFailure);
   const correct=Math.abs(posterior-reference)<=10;
   feedback('updates',{
    skill:'updates',correct,prior,posterior,reference,
    referenceError:(posterior-reference)**2/10000
   },correct?L('تقديرك قريب من الأرقام','Your estimate is close to the numbers'):L('تقديرك بعيد عن الأرقام','Your estimate is far from the numbers'),
    item.explanation+L(' بحسب الأرقام، كان الاحتمال قبل الرسالة ',' By the numbers, the chance before the message was ')+num.format(item.prior)+
    L('٪، وصار بعدها ','%, and after it, ')+num.format(reference)+L('٪. تقديرك الأخير ','%. Your final estimate was ')+num.format(posterior)+percent+'.');
  });
 });
}


function visualPatterns(item) {
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=contentKeyOf(item);
 const token=card=>`<span class="token ${card.shape} color-${card.color} ${card.large?'large':''}" aria-hidden="true"></span>`;
 frame('patterns',`<h2>${item.question}</h2>
  <div class="sequence" dir="ltr" role="img" aria-label="${item.sequence.map(card=>card.label).join(L('، ثم ',', then '))}">
   ${item.sequence.map(card=>`<div class="token-card">${token(card)}</div>`).join('')}
   <div class="token-card unknown" aria-hidden="true">${L('؟','?')}</div>
  </div>
  <div class="visual-options">${item.options.map((card,i)=>
   `<button id="visual-${i}" aria-label="${card.label}">${token(card)}<span>${card.label}</span></button>`).join('')}</div>`);
 item.options.forEach((card,index)=>on('visual-'+index,()=>{
  feedback('patterns',{skill:'patterns',correct:index===item.answer},
   index===item.answer?L('إجابة صحيحة','Correct'):L('انظر إلى الشكل واللون والحجم كلٍّ على حدة','Look at shape, color and size one at a time'),item.explanation);
 }));
}

// Daily session: one question from each track in a fixed daily order, about five minutes.
function dailySkips(){return memoryNext()===undefined?['memory']:[];}
function dailyTotal(day){const skip=dailySkips();return sessionOrder(day).filter(t=>!skip.includes(t)||dailyAttempts(state.history,day).some(x=>x.skill===t)).length;}
function dailyBar(){
 const done=dailyAttempts(state.history,daily.day).length,total=dailyTotal(daily.day);
 const step=Math.min(done+1,total);
 return `<div class="daily-bar"><span>${L('جلسة اليوم · السؤال','Today\'s session · Question')} ${digits(step)} ${L('من','of')} ${digits(total)}</span><progress max="${total}" value="${done}" aria-label="${L('تقدّم جلسة اليوم','Today\'s session progress')}"></progress></div>`;
}
function streakText(info){
 if(info.current===0)return L('ابدأ سلسلة أيامك اليوم.','Start your streak today.');
 return info.current===1?L('يوم واحد متتالٍ.','1 day in a row.'):L('أيام متتالية: ','Days in a row: ')+digits(info.current)+'.';
}
function dailyCard(){
 const day=dayKey(),info=streak(state.history,day),done=dailyAttempts(state.history,day).length;
 const left=nextTrack(state.history,day,{skip:dailySkips(),startedAt:Infinity});
 const label=left===undefined?'':done?L('أكمل جلسة اليوم','Continue today\'s session'):L('ابدأ جلسة اليوم','Start today\'s session');
 return `<section class="daily-card"><div><p class="eyebrow">${L('جلسة اليوم ·','Today\'s session ·')} ${digits(DAILY_MINUTES)} ${L('دقائق','minutes')}</p><h2>${left===undefined?L('أنهيت جلسة اليوم','You finished today\'s session'):L('سؤال من كل مسار','One question from each track')}</h2><p>${left===undefined?L('أحسنت. تعود جلسة جديدة غدًا بترتيب مختلف.','Well done. A new session comes back tomorrow in a different order.'):L('ستة أسئلة قصيرة متنوعة، مرة واحدة كل يوم. تُحسب في السلسلة بعد ثلاث إجابات.','Six short, varied questions, once a day. The day counts toward your streak after three answers.')}</p><p class="streak"><b>${streakText(info)}</b>${info.best>1?L(' أطول سلسلة: ',' Longest streak: ')+digits(info.best)+L(' أيام.',' days.'):''}</p></div>${label?`<button class="primary" id="daily-start">${label}</button>`:''}</section>`;
}
function streakCard(){
 const info=streak(state.history,dayKey());
 return '<article class="card coaching-card streak-card"><strong>'+L('جلسة اليوم','Today\'s session')+'</strong><div class="metric">'+(info.current?digits(info.current):L('٠','0'))+'</div><small>'+L('أيام متتالية أكملت فيها ثلاث إجابات على الأقل من جلسة اليوم','Days in a row with at least three answers in the daily session')+'</small><small>'+L('أطول سلسلة: ','Longest streak: ')+digits(info.best)+L(' · إجابات اليوم: ',' · Answers today: ')+digits(info.today)+'</small></article>';
}
function startDaily(){
 // Coming back later the same day starts the five minutes again for what is left.
 daily={day:dayKey(),startedAt:Date.now()};
 nextDaily();
}
function nextDaily(){
 state=loadState(localStorage);
 const now=Date.now();
 if(daily.day!==dayKey(now)){dailySummary();return;}
 const track=nextTrack(state.history,daily.day,{skip:dailySkips(),startedAt:daily.startedAt,now});
 if(track===undefined){dailySummary();return;}
 exercise(track);
}
function dailySummary(){
 const day=daily?.day??dayKey();
 daily=null;
 state=loadState(localStorage);
 const done=dailyAttempts(state.history,day),correct=done.filter(x=>x.correct).length,info=streak(state.history,dayKey());
 const left=nextTrack(state.history,dayKey(),{skip:dailySkips(),startedAt:Infinity});
 render(`<section class="panel daily-summary"><span class="badge copper">${L('جلسة اليوم','Today\'s session')}</span><h2>${left===undefined?L('انتهت جلسة اليوم','Today\'s session is done'):L('انتهى وقت جلسة اليوم','Time is up for today\'s session')}</h2>
  <div class="grid stats"><article class="card coaching-card"><strong>${L('أسئلة أجبتها','Questions answered')}</strong><div class="metric">${digits(done.length)}</div></article><article class="card coaching-card"><strong>${L('إجابات صحيحة','Correct answers')}</strong><div class="metric">${digits(correct)}</div></article><article class="card coaching-card"><strong>${L('أيام متتالية','Days in a row')}</strong><div class="metric">${digits(info.current)}</div></article></div>
  <p class="lead">${info.todayDone?L('احتُسب اليوم في سلسلتك. ','Today counts toward your streak. '):L('أجب عن ثلاثة أسئلة على الأقل ليُحتسب اليوم في السلسلة. ','Answer at least three questions for today to count toward your streak. ')}${left===undefined?L('تعود جلسة جديدة غدًا.','A new session comes back tomorrow.'):L('يمكنك إكمال ما تبقّى من الأسئلة من الصفحة الرئيسية.','You can finish the remaining questions from the home page.')}</p>
  <div class="row"><button class="primary" id="summary-home">${L('الصفحة الرئيسية','Home')}</button><button id="summary-progress">${L('تقدّمك','Your progress')}</button></div></section>`);
 on('summary-home',()=>home());on('summary-progress',progress);
}
