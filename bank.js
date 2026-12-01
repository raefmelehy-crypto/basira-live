import {advancedBehaviors} from './advanced-behaviors.js';
const people = [
 ['مريم','مكتبة وسط البلد','وشاح نحاسي','face-1.webp'],
 ['هشام','محطة القطار','نظارة مستديرة','face-2.webp'],
 ['ليلى','مشتل الحي','وشاح أخضر','face-3.webp']
];
export function memoryItem(index,difficulty,due){
 const [name,place,detail,image]=people[index];
 const askContext=difficulty>1 && due;
 return {id:'m'+index,image,study:`${name} · ${place} · ${detail}`,
 question:askContext?'اكتب الاسم والمكان كما ظهرَا، وبينهما فاصلة.':'اكتب الاسم الأول للشخص.',
 expected:askContext?[name,place]:[name],
 explanation:`الشخص هو ${name}، وقابلته في ${place}. اربط الاسم بصورة ذهنية تجمع المكان و${detail} ثم حاول استدعاء الاسم قبل المراجعة.`};
}
const behaviors=[
 ['داليا تؤجل الرد على الطلبات حتى نهاية الأسبوع. اليوم ردّت فورًا بعد أن اتصل بها مدير القسم.','هل الرد السريع سببه ضغط المدير أم أن الطلب كان عاجلًا؟','قارن طلبات متشابهة في الاستعجال مع اتصال المدير وبدونه','اعتمد على نبرة الرسالة','اسأل زميلًا إن كانت داليا تحب مديرها','المقارنة تضبط الاستعجال، وهو تفسير بديل للرد السريع.'],
 ['كريم وصل متأخرًا ثلاث مرات. في نفس الأيام توقفت وسيلة النقل التي يستقلها.','ما الخطوة الأفضل قبل استنتاج أن كريم مهمل؟','قارن وصوله أيام تشغيل وسيلة النقل وأيام توقفها','عدّ مرات التأخير مجددًا','استنتج من تعبير وجهه','وجود سبب خارجي محتمل يستدعي المقارنة قبل إسناد السلوك إلى صفة شخصية.'],
 ['هدى تسكت في اجتماعات المجموعة وتشارك في اللقاءات الفردية.','أي اختبار يساعد على فصل أثر حجم المجموعة عن صعوبة الموضوع؟','اطرح نفس الموضوع في لقائين مختلفي الحجم','اختر موضوعين مختلفين وقارن عدد الكلمات','اعتبر صمتها رفضًا للموضوع','تثبيت الموضوع يقلل أثر اختلاف المحتوى، لكنه لا يزيل كل الفروق بين اللقاءين.'],
 ['عمرو يوافق غالبًا على المواعيد المقترحة في بداية الأسبوع. ظهر تعارض جديد في جدوله الأسبوع ده.','كيف تستخدم النمط السابق بعد المعلومة الجديدة؟','خفّض تقدير قبول الموعد المتعارض وابحث عن بديل','تمسّك بتقديرك الأول','افترض أنه سيرفض كل المواعيد هذا الأسبوع','عدّل التوقع الذي تتصل به المعلومة الجديدة واترك باقي المواعيد مفتوحة.'],
 ['من ثلاث مرات رفض فيها فريقٌ فكرةً، أعطى شخص واحد سببًا مباشرًا، واستنتج الباقون أن التكلفة هي السبب.','ما الدليل الأكثر مباشرة لاختبار استنتاج التكلفة؟','اطلب من كل مراجع تسجيل سبب الرفض بصورة مستقلة','اسأل أول شخص قال إنها التكلفة','ابحث فقط عن تعليقات تذكر الميزانية','استقلال الإجابات يقلل انتقال تفسير شخص واحد إلى المجموعة.'],
 ['تأخّر إشعار لسلمى فلم تحضر الموعد. في مواعيد سابقة وصل الإشعار وكانت تحضر.','ما البيانات التي تساعد على تقييم أثر الإشعار؟','قارن الحضور في مواعيد متشابهة مع إشعار وفي غيابه','افترض أنها نسيت عمدًا','اعتمد على حالة الغياب الأخيرة وحدها','حالة واحدة تكفي لطرح الفرضية. المقارنة تساعد في اختبارها.']
];
export function behaviorItem(index,difficulty=1){
 if(difficulty>1){
  const pool=advancedBehaviors.filter(item=>item.difficulty===difficulty);
  return pool[index%pool.length];
 }
 const [evidence,question,correct,...rest]=behaviors[index%behaviors.length];
 const explanation=rest.pop();
 const options=[correct,...rest];
 const answer=index%options.length;
 return {id:'b'+index,evidence,question,options:[...options.slice(-answer || options.length),...options.slice(0,-answer || options.length)],answer,explanation};
}
export function patternItem(index,difficulty){
 const a=2+index%7, b=3+(index*3)%8;
 const sequence=Array.from({length:6},(_,i)=>difficulty===1?a+b*i:difficulty===2?a+b*i+i*i:a+b*Math.floor(i/2)+(i%2)*(b+3));
 const answer=sequence.pop(), position=index%4;
 const options=[answer-2,answer+1,answer+b+4];
 options.splice(position,0,answer);
 const rule=difficulty===1?`أضف ${b} في كل مرة.`:difficulty===2?`الفروق تبدأ من ${b+1} وتزيد بمقدار اثنين كل مرة.`:`افصل المواقع الفردية عن الزوجية. كل سلسلة فرعية تزيد بمقدار ${b}.`;
 return {id:'p'+index,evidence:sequence.join('   ·   '),question:'أي رقم يكمل النمط بأبسط قاعدة من الخيارات؟',options,answer:position,explanation:rule};
}
export function forecastItem(index,difficulty){
 const early=2+index%5, late=3+(index*3)%5, absent=2+(index*2)%5;
 const extra=difficulty===1?0:2+index%3;
 const n=early+late+absent+extra;
 return {id:'f'+index,evidence:`في ${n} حالات مشابهة أُعلن عن بدء أعمال محطة. بدأت خلال الأسبوع الأول في ${early+extra} حالات، وفي الأسبوع الثاني في ${late} حالات. وفي ${absent} حالات لم تبدأ خلال أسبوعين.${difficulty===3?' الإعلان الجديد يخلو من موعد ملزم، مثل الحالات السابقة.':''}`,question:'وزّع احتمالات بدء الأعمال على النوافذ الثلاث.',weights:[early+extra,late,absent],explanation:'ابدأ بالمعدل المرجعي لكل نافذة. التوقع يتعلق بحالة تُسحب من هذه المجموعة، ولذلك تمثل تكرارات الحالات التوزيع المرجعي.'};
}

// Moves the correct option to a given slot, so its position does not follow the question type.
function placeAnswer(options,answer,position){
 const rest=options.filter((_,i)=>i!==answer);
 rest.splice(position,0,options[answer]);
 return {options:rest,answer:position};
}

export function eventItem(index, difficulty) {
 const kinds=difficulty===1?3:4;
 const kind=index%kinds;
 const round=Math.floor(index/kinds);
 const names=['مريم','ليلى','داليا'];
 const colors=['خضراء','زرقاء','نحاسية','بنفسجية'];
 const locations=['عند شباك التذاكر','بجوار ساعة المحطة','في مقهى المحطة'];
 const person=names[round%names.length];
 const other=names[(round+1)%names.length];
 const color=colors[round%colors.length];
 const location=locations[round%locations.length];
 const details=[
  `وصلت ${person} إلى المحطة ومعها حقيبة ${color}.`,
  `قابلت ${other} ${location} قبل شراء التذكرة.`,
  'اشترت التذكرة ثم جلست على مقعد بجوار المدخل.',
  'بعد الجلوس دوّنت موعد الرحلة في مفكرة.',
  'رنّ هاتفها بعد تدوين الموعد ثم وضعت المفكرة في الحقيبة.',
  'عندما انتهت المكالمة ذهبت إلى المقهى.',
  'عادت إلى المقعد بعد شراء الماء.'
 ];
 const questions=[
  {question:'ما لون الحقيبة؟',options:colors,answer:round%colors.length,explanation:`ظهرت الحقيبة ال${color} في بداية القصة.`},
  {question:`أين قابلت ${person} ${other}؟`,options:locations,answer:round%locations.length,explanation:`تم اللقاء ${location} قبل شراء التذكرة.`},
  {question:'ما الذي حدث مباشرة بعد شراء التذكرة؟',options:['الجلوس بجوار المدخل','تدوين الموعد','الذهاب إلى المقهى'],answer:0,explanation:'جاء الجلوس بعد شراء التذكرة. ربط كل حدث بسابقه يقلل الخلط بين الأحداث.'},
  {question:'أيهما حدث أولًا؟',options:['تدوين موعد الرحلة','رنين الهاتف','وضع المفكرة في الحقيبة'],answer:0,explanation:'دُوّن الموعد أولًا، ثم رن الهاتف، ثم وُضعت المفكرة في الحقيبة.'}
 ];
 const question=questions[kind];
 const position=(round+kind+1)%question.options.length;
 return {id:'e'+index,study:details.slice(0,[3,5,7][difficulty-1]).join(' '),...question,
  ...placeAnswer(question.options,question.answer,position)};
}

export function updateItem(index, difficulty) {
 const successes=40+(index%4)*10;
 const failures=100-successes;
 const successRate=[0.8,0.6,0.7][difficulty-1];
 const failureRate=[0.2,0.3,0.4][difficulty-1];
 const favorable=index%2===0;
 const positiveSuccess=Math.round(successes*(favorable?successRate:1-successRate));
 const positiveFailure=Math.round(failures*(favorable?failureRate:1-failureRate));
 const signal=favorable?'تؤكد خروج الشحنة من المخزن':'تقول إن الشحنة لم تغادر المخزن بعد';
 return {
  id:'u'+index,
  prior:successes,
  positiveSuccess,
  positiveFailure,
  evidence:`في 100 موعد مشابه، وصلت الشحنة قبل الساعة السادسة في ${successes} موعدًا، وتأخرت في ${failures} موعدًا.`,
  update:`وصلت رسالة ${signal}. في السجل نفسه، ظهرت هذه الرسالة في ${positiveSuccess} حالة من حالات الوصول في الموعد، وفي ${positiveFailure} حالة من حالات التأخر.`,
  explanation:`بعد وصول الرسالة، قارن الحالات التي ظهرت فيها الرسالة فقط. عددها ${positiveSuccess+positiveFailure} حالة، ووصلت الشحنة في الموعد في ${positiveSuccess} منها. استبعاد الحالات التي لم تظهر فيها الرسالة يحدّث المجموعة المرجعية على أساس الدليل.`
 };
}

export function visualPatternItem(index, difficulty) {
 const shapes=['circle','square','triangle'];
 const shapeNames=['دائرة','مربع','مثلث'];
 const colorNames=['نحاسي','فيروزي'];
 const at=position=>{
  const shapeIndex=(position+index)%3;
  const colorIndex=difficulty>1?position%2:0;
  const large=difficulty>2?Math.floor(position/2)%2===1:false;
  return {
   shape:shapes[shapeIndex],
   color:colorIndex,
   large,
   label:`${shapeNames[shapeIndex]} ${colorNames[colorIndex]} ${large?'كبير':'صغير'}`
  };
 };
 const sequence=Array.from({length:5},(_,i)=>at(i));
 const target=at(5);
 const nextShape=shapes[(shapes.indexOf(target.shape)+1)%3];
 const wrongShape={...target,shape:nextShape,label:`${shapeNames[shapes.indexOf(nextShape)]} ${colorNames[target.color]} ${target.large?'كبير':'صغير'}`};
 const wrongColor={...target,color:1-target.color,label:target.label.replace(colorNames[target.color],colorNames[1-target.color])};
 const wrongSize={...target,large:!target.large,label:target.label.replace(target.large?'كبير':'صغير',target.large?'صغير':'كبير')};
 const options=[wrongShape,wrongColor,wrongSize];
 const answer=index%4;
 options.splice(answer,0,target);
 return {
  id:'v'+index,sequence,options,answer,
  question:'أي بطاقة تكمل التسلسل من اليسار إلى اليمين؟',
  explanation:'تتكرر الأشكال بالترتيب: دائرة، مربع، مثلث. '+
   (difficulty>1?'يتبدل اللون بين النحاسي والفيروزي مع كل خطوة. ':'يبقى اللون ثابتًا. ')+
   (difficulty>2?'يتغير الحجم كل بطاقتين. ':'يبقى الحجم ثابتًا. ')+
   'البطاقة التالية هي '+target.label+'.'
 };
}
