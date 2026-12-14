import {knownFace,memoryFlow,readyForRecall,showStudyAgain,memorySchedule,gradeMemory} from './memory-flow.js';
import {insight,tips,bankVersionFor,comparisonDifficulty} from './insights.js';
import {MEMORY_COUNT,skills,recent,level,brier,timingScore,conditionalProbability} from './core.js';
import {loadState,storeAttempt} from './storage.js';
import {dayKey,nextTrack,dailyAttempts,sessionOrder,streak,timeUp,DAILY_MINUTES} from './daily.js';
import {memoryItem,behaviorItem,patternItem,forecastItem,eventItem,updateItem,visualPatternItem} from './bank.js';

const screen=document.querySelector('#screen');
const num=new Intl.NumberFormat('ar-EG',{maximumFractionDigits:3});
const digits=value=>String(value).replace(/[0-9]+/g,n=>num.format(Number(n)));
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
  ?'بصيرة · لم نتأكد من حفظ تقدّمك على هذا الجهاز'
  :'بصيرة · تقدّمك محفوظ على هذا الجهاز وحده';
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
const labels=['الأسبوع الأول','الأسبوع الثاني','لا يبدأ خلال أسبوعين'];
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
 patterns:`<span class="art art-tokens" aria-hidden="true"><span class="tile"><span class="token circle"></span></span><span class="tile"><span class="token square color-1"></span></span><span class="tile"><span class="token triangle"></span></span><span class="tile unknown">؟</span></span>`,
 behavior:`<span class="art art-pair" aria-hidden="true"><img src="./face-2.webp" ${lazy}><i></i><img src="./face-3.webp" ${lazy}></span>`,
 forecast:`<span class="art art-photo" aria-hidden="true"><img src="./station.webp" ${lazy}><span class="art-weeks"><span></span><span></span><span></span></span></span>`,
 updates:`<span class="art art-wide" aria-hidden="true"><span class="art-dial"></span></span>`
};
function home(focus){
 daily=null;
 const dueReview=Object.entries(state.memory).some(([index,schedule])=>schedule.due<=Date.now()&&knownFace(state.history,Number(index)));
 render(`<section class="hero"><div class="hero-text"><p class="eyebrow">تمارين قصيرة للذاكرة والتفكير</p><h1>بصيرة</h1><p>دقائق هادئة كل يوم: تتذكّر الوجوه، وتلاحظ الأنماط، وتقدّر ما قد يحدث.</p><div class="hero-actions"><button id="start" class="primary">ابدأ تمرين اليوم</button><p class="suggest">المقترح الآن: <b>${skills[recommend()][0]}</b></p></div></div><div class="hero-art hero-film"><video id="basira-intro" width="960" height="540" controls playsinline muted preload="none" poster="./hero-art.webp" aria-label="شعار بصيرة المجسّم في لقطة قصيرة. اضغط تشغيل للمشاهدة."><source src="./basira-intro-v1.mp4" type="video/mp4"></video><span class="film-caption">لحظة لبصيرة · اضغط تشغيل</span></div></section>
 ${dueReview?'<section class="install-note"><h2>مراجعة الوجوه</h2><p>فيه صورة جاهزة للمراجعة على الجهاز ده. شوفها الأول واختار لو محتاج النبذة.</p><button id="delayed-memory">شوف صورة المراجعة</button></section>':''}
 ${dailyCard()}
 <ol class="steps"><li><b>١</b><div><strong>تمرين قصير</strong><p>اختر مهارة، أو ابدأ بالتمرين المقترح.</p></div></li><li><b>٢</b><div><strong>إجابة واضحة</strong><p>بعد كل إجابة ترى سببها بهدوء.</p></div></li><li><b>٣</b><div><strong>تذكّر في وقته</strong><p>تعود الوجوه إليك بعد فترات تطول تدريجيًا.</p></div></li></ol>
 <section class="section"><div class="section-head"><h2>اختر تمرينًا</h2><p>كل تمرين قصير ويمكن إنهاؤه في جلسة واحدة.</p></div><div class="grid">${Object.entries(skills).map(([id,[title,description]])=>`<button class="card" id="${id}">${cardArt[id]}<span class="card-body"><strong>${title}</strong><small>${description}</small><span class="go">ابدأ</span></span></button>`).join('')}</div></section>`,focus);
 for(const id of Object.keys(skills))on(id,()=>exercise(id));
 on('start',()=>exercise(recommend()));
 if(document.getElementById('daily-start'))on('daily-start',startDaily);
 if(dueReview)on('delayed-memory',()=>exercise('memory',{delayedRequested:true}));
}
function recommend(){
 if(memoryNext()!==undefined)return 'memory';
 return ['events','patterns','behavior','forecast','updates'].sort((a,b)=>recent(state.history,a).length-recent(state.history,b).length)[0];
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
 container.insertAdjacentHTML('beforeend',`<div class="answer ${tone}" role="status"><strong>${title}</strong><p>${digits(explanation)}</p><p class="coach-tip"><b>خطوة تساعدك:</b> ${tips[currentAttempt.skill]??''}</p></div><div class="row"><button class="primary" id="continue">${daily?(nextTrack(state.history,daily.day,{skip:dailySkips(),startedAt:daily.startedAt})===undefined?'ملخص الجلسة':'السؤال التالي'):'التمرين التالي'}</button><button id="review">تقدّمك</button>${currentAttempt.skill==='memory'?'<button id="memory-relearn">راجع النبذة وجرّب تاني</button>':''}</div>${state.warning?'<p class="note">لم نتمكن من حفظ هذه النتيجة على هذا الجهاز.</p>':''}`);
 on('continue',()=>daily?nextDaily():exercise(recommend()));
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
  frame('memory',`<h2>لا توجد وجوه للتذكّر الآن</h2><p class="lead">موعد التذكّر القادم: <b>${new Intl.DateTimeFormat('ar-EG',{dateStyle:'medium',timeStyle:'short'}).format(next)}</b></p><p>عُد في هذا الموعد لتتذكّر من رأيتهم. وحتى ذلك الحين، جرّب تمرينًا آخر.</p><div class="row"><button id="switch" class="primary">تمرين آخر</button></div>`);
  on('switch',()=>exercise(recommend()));
  return;
 }
 const previous=state.memory[index];
 const item=memoryItem(index,difficulty,Boolean(previous));
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=JSON.stringify([item.study??item.evidence??item.sequence??item.image,item.question??'',item.weights??null,item.prior??null,item.positiveSuccess??null,item.positiveFailure??null]);
 const flow=memoryFlow({previous,history:state.history,index,delayedRequested:options.delayedRequested});
 currentAttempt.memoryIndex=index;
 function recall(){
  if(flow.phase!=='recall'){study();return;}
  const delayed=flow.delayed;
  frame('memory',`<span class="badge${delayed?'':' copper'}">${delayed?'مراجعة مؤجّلة باختيارك':'٢ من ٢ · السؤال'}</span>
   <h2>${delayed?'هل تتذكّر هذا الشخص؟':item.expected.length>1?'ما اسم الشخص وأين قابلته؟':'ما اسم الشخص الذي رأيته للتو؟'}</h2>
   <p class="lead">${item.expected.length>1?'اكتب الاسم ومكان اللقاء. لو محتاج النبذة، تقدر تفتحها من غير ما تتحسب محاولة.':'اكتب الاسم الأول بس. لو محتاج النبذة، تقدر تفتحها من غير ما تتحسب محاولة.'}</p>
   <figure class="person recall-face">${portrait(item,'صورة الشخص المطلوب تذكّره')}</figure>
   <form id="recall"><label for="name">الاسم الأول</label><input id="name" autocomplete="off" maxlength="100" required>${item.expected.length>1?'<label for="meeting-place">مكان اللقاء الذي قرأته في النبذة</label><input id="meeting-place" autocomplete="off" maxlength="100" required>':''}<div class="row"><button class="primary">تحقّق من إجابتي</button></div></form><button id="memory-help">مش متذكّر؟ ورّيني النبذة</button>`);
  on('memory-help',()=>{showStudyAgain(flow);study();});
  const attempt={...currentAttempt};
  document.querySelector('#recall').addEventListener('submit',async event=>{
   event.preventDefault();
   if(flow.phase!=='recall')return;
   flow.phase='submitting';
   const form=event.currentTarget;
   document.querySelector('#memory-help').disabled=true;
   for(const control of form.querySelectorAll('button,input'))control.disabled=true;
   const grade=gradeMemory(item.expected,document.querySelector('#name').value,document.querySelector('#meeting-place')?.value??'');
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
    showFeedback(correct?'إجابة صحيحة':nameCorrect&&!contextCorrect?'الاسم صح، راجع مكان اللقاء.':item.expected.length>1&&contextCorrect?'مكان اللقاء صح، راجع الاسم.':'خلّينا نراجع الاسم سوا.',item.explanation,correct?'good':'try');
    return;
   }
   updateStorageStatus();
   showFeedback('أجبت عن هذا الوجه في نافذة أخرى','لم نحفظ هذه الإجابة حتى لا تُحسب مرتين. '+item.explanation,'info');
  });
 }
 function study(){
 showStudyAgain(flow);
 // The bank writes the study card as "name · place · detail"; show each part on its own.
 const [name,place,detail]=item.study.split(' · ');
 const facts=detail===undefined?`<p class="evidence">${item.study}</p>`:
  `<dl class="facts"><div><dt>مكان اللقاء</dt><dd>${place}</dd></div><div><dt>تفصيلة تساعدك على التذكّر</dt><dd>${detail}</dd></div></dl>`;
 frame('memory',`<span class="badge copper">١ من ٢ · النبذة</span><h2>تعرّف على هذا الشخص</h2><p class="note">${item.expected.length>1?'الشخصية خيالية. بعد «جاهز» هنسألك عن الاسم ومكان اللقاء.':'الشخصية خيالية. بعد «جاهز» هنسألك عن الاسم الأول بس.'}</p>
  <figure class="person">${portrait(item,'صورة '+name)}<figcaption><span class="tag">الاسم</span><strong class="person-name">${name}</strong></figcaption></figure>
  ${facts}
  <ol class="how"><li>اقرأ الاسم جيدًا وانظر إلى الوجه.</li><li>اربط الاسم بمكان اللقاء وبالتفصيلة.</li><li>عندما تشعر أنك حفظت الاسم، اضغط «جاهز».</li></ol>
  <div class="row"><button class="primary" id="recall-next">جاهز</button></div>`);
 on('recall-next',()=>{readyForRecall(flow);recall();});
 }
 if(!flow.delayed){study();return;}
 // Local history can belong to another person on a shared device.
 frame('memory',`<h2>تعرف الوجه ده؟</h2><p>لو الصورة جديدة عليك أو مش متأكد، افتح النبذة الأول. اختيارك هنا مش محسوب في النتيجة.</p>
 <figure class="person recall-face">${portrait(item,'صورة للمراجعة')}</figure>
 <div class="row"><button class="primary" id="introduce">عرّفني بالشخص</button><button id="recognize">فاكر الوجه، اختبرني من غير نبذة</button></div>`);
 on('introduce',study);
 on('recognize',recall);
}
function choices(skill,item){
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=JSON.stringify([item.study??item.evidence??item.sequence??item.image,item.question??'',item.weights??null,item.prior??null,item.positiveSuccess??null,item.positiveFailure??null]);
 frame(skill,`<h2>${skill==='patterns'?'لاحظ التسلسل':skill==='behavior'?'اقرأ الموقف':'تذكّر القصة'}</h2><p class="evidence" dir="${skill==='patterns'?'ltr':'rtl'}">${digits(item.evidence)}</p><h3>${digits(item.question)}</h3><div class="choices">${item.options.map((opt,i)=>`<button id="option-${i}">${digits(opt)}</button>`).join('')}</div>${skill==='events'?'<button id="story-help">ارجع للقصة قبل الإجابة</button>':''}`);
 if(skill==='events')on('story-help',()=>{currentAttempt.assisted=true;eventMemory(item);});
 item.options.forEach((_,i)=>on('option-'+i,()=>{
  const correct=i===item.answer;
  if(skill==='behavior'){
   const best=item.options[item.answer];
   feedback(skill,{skill,correct},correct?'اختيارك في محلّه':'الإجابة الأقرب للموقف',best+'<br><br>'+item.explanation);
   document.querySelector('.answer').scrollIntoView({block:'nearest'});
   return;
  }
  feedback(skill,{skill,correct},correct?'إجابة صحيحة':'ليست الإجابة الأفضل',item.explanation);
 }));
}
function forecast(item){
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=JSON.stringify([item.study??item.evidence??item.sequence??item.image,item.question??'',item.weights??null,item.prior??null,item.positiveSuccess??null,item.positiveFailure??null]);
 frame('forecast',`<h2>${item.question}</h2><video class="scene" controls playsinline preload="none" poster="./station.webp" aria-label="مشهد محطة القطار، دون صوت" src="./station.mp4"></video><p class="evidence">${digits(item.evidence)}</p><form id="forecast-form"><p class="lead">وزّع ١٠٠٪ على المواعيد الثلاثة حسب ما تراه أقرب.</p>${labels.map((label,i)=>`<label class="range" for="prob-${i}"><span>${label}</span><input type="range" id="prob-${i}" min="0" max="100" value="${[40,35,25][i]}"><output id="out-${i}"></output></label>`).join('')}<p id="total" aria-live="polite"></p><div class="row"><button id="forecast-submit" class="primary">اعتمد تقديري</button></div></form>`);
 const inputs=labels.map((_,i)=>document.getElementById('prob-'+i));
 const update=()=>{
  const values=inputs.map(input=>Number(input.value));
  values.forEach((value,i)=>document.getElementById('out-'+i).textContent=digits(value)+'٪');
  const sum=values.reduce((a,b)=>a+b,0);
  const total=document.querySelector('#total');
  total.textContent=sum===100?'المجموع ١٠٠٪، يمكنك الاعتماد الآن':'المجموع الآن '+digits(sum)+'٪، اجعله ١٠٠٪';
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
   'ما حدث في هذه المرة: '+labels[outcome],
   (values.every((p,i)=>Math.abs(p-reference[i])<=12)?'تقديرك قريب من المعطيات. ':'تقديرك بعيد عن المعطيات. ')+
   item.explanation+' التقدير الأقرب للمعطيات بالترتيب: '+reference.map(p=>num.format(p)+'٪').join('، ')+'.');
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
 const rate=entries=>entries.length?digits(Math.round(100*entries.filter(x=>x.correct).length/entries.length))+'٪':'لسه مفيش محاولات';
 const mean=(entries,key)=>{const scored=entries.filter(x=>Number.isFinite(x[key]));return scored.length?num.format(scored.reduce((s,x)=>s+x[key],0)/scored.length):'لسه مفيش درجات';};
 const compare=id=>{
  const difficulty=comparisonDifficulty(state.history,id,level(state.history,id)),result=insight(state.history,id,difficulty);
  if(id==='memory'&&!result.ready)return '<p class="note">التذكّر من لقاء سابق: '+rate(recent(state.history,id).filter(x=>x.delayed))+'. المقارنة تحتاج ١٠ لقاءات متأخرة لوجوه مختلفة داخل المستوى نفسه. المتاح: '+digits(result.count)+'.</p>';
  if(!result.ready)return '<p class="note">المقارنة داخل المستوى '+digits(difficulty)+' تحتاج ١٠ أسئلة مختلفة من البنك الحالي. المتاح: '+digits(result.count)+'. الأسئلة القديمة أو المكررة لا تدخل المقارنة.</p>';
  const display=value=>result.metric==='accuracy'?digits(Math.round(value*100))+'٪':num.format(value);
  return '<div class="comparison"><span>المستوى '+digits(difficulty)+' · '+(id==='memory'?'أحدث محاولة مؤجّلة لكل وجه':'أول محاولة لكل سؤال')+' · ١٠ أسئلة مختلفة</span><p>الخمس الأسبق: <b>'+display(result.before)+'</b> · الخمس الأحدث: <b>'+display(result.after)+'</b></p><small>'+(result.metric==='accuracy'?'نسبة الإجابات الصحيحة.':'متوسط الخطأ؛ الأقل أفضل.')+' مقارنة وصفية داخل التدريب، وليست إثباتًا لتحسّن عام.</small></div>';
 };
 const cards=Object.entries(skills).map(([id,[title]])=>{
  const all=recent(state.history,id),last=all.slice(-10);
  const metric=id==='forecast'?mean(last,'timing'):id==='updates'?mean(last,'referenceError'):rate(last);
  const label=id==='forecast'?'خطأ التوقيت في آخر ١٠ محاولات؛ الأقل أفضل':id==='updates'?'خطأ التقدير بعد الدليل في آخر ١٠ محاولات؛ الأقل أفضل':'الإجابات الصحيحة في آخر ١٠ محاولات';
  return '<article class="card coaching-card"><strong>'+title+'</strong><div class="metric">'+(all.length?metric:'لم تبدأ بعد')+'</div><small>'+label+'</small><small>عدد المحاولات: '+digits(all.length)+' · المستوى الحالي: '+digits(level(state.history,id))+'</small>'+compare(id)+'<p class="coach-tip"><b>جرّب في المرة الجاية:</b> '+tips[id]+'</p><button class="practice-skill" data-skill="'+id+'">درّب '+title+'</button></article>';
 }).join('');
 render('<section class="panel"><h2>تقدّمك وخطوتك الجاية</h2><p class="lead">كل مسار له مقياس يناسبه. المقارنة بتفصل مستويات الصعوبة والأسئلة المكررة؛ النتائج تخص التمارين دي وحدها.</p>'+streakCard()+'<div class="grid stats">'+cards+'</div><details><summary>كيف نقرأ التقدّم؟</summary><p>المقارنة تبدأ بعد ١٠ أسئلة مختلفة في مستوى آخر محاولة ومن البنك الحالي، وتقارن خمسًا بخمس. للأسئلة نأخذ أول محاولة كي لا ترفع الألفة النتيجة؛ وللوجوه نأخذ أحدث استرجاع مؤجّل لكل وجه كي تعكس النتيجة النسيان اللاحق. تغيّر نوع الأسئلة، والألفة بها، والصدفة قد تؤثر في النتيجة؛ عشان كده لا نعرضها كقياس ذكاء أو دقة تنبؤ في الحياة. سجلّك القديم محفوظ، لكنه لا يدخل مقارنة البنك الجديد.</p><p>النسبة العامة في الوجوه تشمل اللقاءات الفورية والمتأخرة. النسبة المذكورة داخل بطاقة الوجوه تخص اللقاءات المتأخرة فقط. أخطاء التوقيت والتقدير أرقام من صفر إلى واحد؛ الأقل أفضل.</p></details><details><summary>مصادر علمية</summary><p><a href="https://doi.org/10.1177/1529100612453266">التذكّر والمراجعة المتباعدة</a><br><a href="https://doi.org/10.1177/0956797614524255">التدريب على تقدير الاحتمالات</a><br><a href="https://doi.org/10.1177/1529100616661983">حدود انتقال أثر التدريب للحياة اليومية</a></p></details></section>');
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
  document.querySelector('footer').textContent+=' · العمل دون اتصال غير متاح الآن';
 });
}
updateStorageStatus();
home(false);

function eventMemory(item) {
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=JSON.stringify([item.study??item.evidence??item.sequence??item.image,item.question??'',item.weights??null,item.prior??null,item.positiveSuccess??null,item.positiveFailure??null]);
 frame('events',`<span class="badge copper">قصة قصيرة</span><h2>اقرأ القصة بتمهّل</h2>
  ${item.study.includes('المحطة')?'<img class="scene" src="./station.webp" alt="محطة قطار، مكان القصة">':''}
  <p class="evidence">${digits(item.study)}</p>
  <p>القصة من الخيال. تخيّل المشهد خطوة بخطوة، ثم اضغط «جاهز» لتجيب عن سؤال واحد.</p>
  <div class="row"><button class="primary" id="event-recall">جاهز</button></div>`);
 on('event-recall',()=>choices('events',{...item,evidence:'تذكّر القصة، ثم اختر الإجابة.'}));
}

function updateForecast(item) {
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=JSON.stringify([item.study??item.evidence??item.sequence??item.image,item.question??'',item.weights??null,item.prior??null,item.positiveSuccess??null,item.positiveFailure??null]);
 frame('updates',`<h2>هل تصل الشحنة قبل السادسة؟</h2>
  <p class="evidence">${digits(item.evidence)}</p>
  <form id="prior-form">
   <label for="prior">ما احتمال أن تصل في الموعد؟</label>
   <div class="slider"><input id="prior" type="range" min="0" max="100" value="50">
    <output id="prior-value">٥٠٪</output></div>
   <div class="row"><button class="primary">ثبّت تقديري وتابع</button></div>
  </form>`);
 const priorInput=document.querySelector('#prior');
 priorInput.addEventListener('input',()=>{
  document.querySelector('#prior-value').textContent=digits(priorInput.value)+'٪';
 });
 document.querySelector('#prior-form').addEventListener('submit',event=>{
  event.preventDefault();
  const prior=Number(priorInput.value);
  frame('updates',`<span class="badge copper">معلومة جديدة</span><h2>وصلت رسالة جديدة</h2>
   <p class="mine">تقديرك الأول: <b>${digits(prior)}٪</b></p>
   <p class="evidence">${digits(item.evidence)}</p>
   <p class="evidence">${digits(item.update)}</p>
   <form id="posterior-form">
    <label for="posterior">بعد هذه الرسالة، ما احتمال أن تصل في الموعد؟</label>
    <div class="slider"><input id="posterior" type="range" min="0" max="100" value="${prior}">
     <output id="posterior-value">${digits(prior)}٪</output></div>
    <div class="row"><button class="primary">اعتمد تقديري</button></div>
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
   },correct?'تقديرك قريب من الأرقام':'تقديرك بعيد عن الأرقام',
    item.explanation+' بحسب الأرقام، كان الاحتمال قبل الرسالة '+num.format(item.prior)+
    '٪، وصار بعدها '+num.format(reference)+'٪. تقديرك الأخير '+num.format(posterior)+'٪.');
  });
 });
}


function visualPatterns(item) {
 currentAttempt.itemId=item.id;
 currentAttempt.contentKey=JSON.stringify([item.study??item.evidence??item.sequence??item.image,item.question??'',item.weights??null,item.prior??null,item.positiveSuccess??null,item.positiveFailure??null]);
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
   index===item.answer?'إجابة صحيحة':'انظر إلى الشكل واللون والحجم كلٍّ على حدة',item.explanation);
 }));
}

// Daily session: one question from each track in a fixed daily order, about five minutes.
function dailySkips(){return memoryNext()===undefined?['memory']:[];}
function dailyTotal(day){const skip=dailySkips();return sessionOrder(day).filter(t=>!skip.includes(t)||dailyAttempts(state.history,day).some(x=>x.skill===t)).length;}
function dailyBar(){
 const done=dailyAttempts(state.history,daily.day).length,total=dailyTotal(daily.day);
 const step=Math.min(done+1,total);
 return `<div class="daily-bar"><span>جلسة اليوم · السؤال ${digits(step)} من ${digits(total)}</span><progress max="${total}" value="${done}" aria-label="تقدّم جلسة اليوم"></progress></div>`;
}
function streakText(info){
 if(info.current===0)return 'ابدأ سلسلة أيامك اليوم.';
 return info.current===1?'يوم واحد متتالٍ.':'أيام متتالية: '+digits(info.current)+'.';
}
function dailyCard(){
 const day=dayKey(),info=streak(state.history,day),done=dailyAttempts(state.history,day).length;
 const left=nextTrack(state.history,day,{skip:dailySkips(),startedAt:Infinity});
 const label=left===undefined?'':done?'أكمل جلسة اليوم':'ابدأ جلسة اليوم';
 return `<section class="daily-card"><div><p class="eyebrow">جلسة اليوم · ${digits(DAILY_MINUTES)} دقائق</p><h2>${left===undefined?'أنهيت جلسة اليوم':'سؤال من كل مسار'}</h2><p>${left===undefined?'أحسنت. تعود جلسة جديدة غدًا بترتيب مختلف.':'ستة أسئلة قصيرة متنوعة، مرة واحدة كل يوم. تُحسب في السلسلة بعد ثلاث إجابات.'}</p><p class="streak"><b>${streakText(info)}</b>${info.best>1?' أطول سلسلة: '+digits(info.best)+' أيام.':''}</p></div>${label?`<button class="primary" id="daily-start">${label}</button>`:''}</section>`;
}
function streakCard(){
 const info=streak(state.history,dayKey());
 return '<article class="card coaching-card streak-card"><strong>جلسة اليوم</strong><div class="metric">'+(info.current?digits(info.current):'٠')+'</div><small>أيام متتالية أكملت فيها ثلاث إجابات على الأقل من جلسة اليوم</small><small>أطول سلسلة: '+digits(info.best)+' · إجابات اليوم: '+digits(info.today)+'</small></article>';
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
 render(`<section class="panel daily-summary"><span class="badge copper">جلسة اليوم</span><h2>${left===undefined?'انتهت جلسة اليوم':'انتهى وقت جلسة اليوم'}</h2>
  <div class="grid stats"><article class="card coaching-card"><strong>أسئلة أجبتها</strong><div class="metric">${digits(done.length)}</div></article><article class="card coaching-card"><strong>إجابات صحيحة</strong><div class="metric">${digits(correct)}</div></article><article class="card coaching-card"><strong>أيام متتالية</strong><div class="metric">${digits(info.current)}</div></article></div>
  <p class="lead">${info.todayDone?'احتُسب اليوم في سلسلتك. ':'أجب عن ثلاثة أسئلة على الأقل ليُحتسب اليوم في السلسلة. '}${left===undefined?'تعود جلسة جديدة غدًا.':'يمكنك إكمال ما تبقّى من الأسئلة من الصفحة الرئيسية.'}</p>
  <div class="row"><button class="primary" id="summary-home">الصفحة الرئيسية</button><button id="summary-progress">تقدّمك</button></div></section>`);
 on('summary-home',()=>home());on('summary-progress',progress);
}
