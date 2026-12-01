import {advancedBehaviors} from './advanced-behaviors.js';
const people = [
 ['مريم','مكتبة وسط البلد','وشاح نحاسي','face-1.webp'],
 ['هشام','محطة القطار','نظارة مستديرة','face-2.webp'],
 ['ليلى','مشتل الحي','وشاح أخضر','face-3.webp'],
 ['نادية','معرض الكتب','وشاح برتقالي','faces-v1-atlas.webp'],
 ['عادل','النادي الرياضي','قميص أزرق','faces-v1-atlas.webp'],
 ['سارة','ورشة التصوير','حجاب كحلي','faces-v1-atlas.webp'],
 ['يوسف','مقهى المحطة','شعر مجعّد وسترة داكنة','faces-v1-atlas.webp'],
 ['منى','معرض النباتات','وشاح بنفسجي','faces-v1-atlas.webp'],
 ['شريف','المكتبة العامة','نظارة سوداء وكنزة بنية','faces-v1-atlas.webp'],
 ['دينا','معرض الفنون','قرط نحاسي دائري','faces-v1-atlas.webp'],
 ['طارق','رحلة الحي','وشاح أزرق فاتح','faces-v1-atlas.webp'],
 ['أميرة','ملتقى القراءة','حجاب بيج وبلوزة خضراء','faces-v1-atlas.webp']
];
export function memoryItem(index,difficulty,due){
 const [name,place,detail,image]=people[index];
 const askContext=difficulty>1 && due;
 return {id:'m'+index,image,faceSlot:index>=3?index-3:undefined,study:`${name} · ${place} · ${detail}`,
 question:askContext?'اكتب الاسم والمكان كما ظهرَا، وبينهما فاصلة.':'اكتب الاسم الأول للشخص.',
 expected:askContext?[name,place]:[name],
 explanation:`الشخص هو ${name}، وقابلته في ${place}. اربط الاسم بصورة ذهنية تجمع المكان و${detail} ثم حاول استدعاء الاسم قبل المراجعة.`};
}
// Level 1 reasoning cases: stable id, topic, one best justified option (stored at answer 0;
// behaviorItem moves it to a balanced position when shown).
const basicBehaviors=[
 {id:'beh_l1_01',topic:'alternatives',evidence:'داليا تؤجل الرد على الطلبات حتى نهاية الأسبوع. اليوم ردّت فورًا بعد أن اتصل بها مدير القسم.',question:'هل الرد السريع سببه ضغط المدير أم أن الطلب كان عاجلًا؟',options:['قارن طلبات متشابهة في الاستعجال مع اتصال المدير وبدونه','اعتمد على نبرة الرسالة','اسأل زميلًا إن كانت داليا تحب مديرها'],answer:0,explanation:'المقارنة تضبط الاستعجال، وهو تفسير بديل للرد السريع.'},
 {id:'beh_l1_02',topic:'alternatives',evidence:'كريم وصل متأخرًا ثلاث مرات. في نفس الأيام توقفت وسيلة النقل التي يستقلها.',question:'ما الخطوة الأفضل قبل استنتاج أن كريم مهمل؟',options:['قارن وصوله أيام تشغيل وسيلة النقل وأيام توقفها','عدّ مرات التأخير مجددًا','استنتج من تعبير وجهه'],answer:0,explanation:'وجود سبب خارجي محتمل يستدعي المقارنة قبل إسناد السلوك إلى صفة شخصية.'},
 {id:'beh_l1_03',topic:'confounding',evidence:'هدى تسكت في اجتماعات المجموعة وتشارك في اللقاءات الفردية.',question:'أي اختبار يساعد على فصل أثر حجم المجموعة عن صعوبة الموضوع؟',options:['اطرح نفس الموضوع في لقائين مختلفي الحجم','اختر موضوعين مختلفين وقارن عدد الكلمات','اعتبر صمتها رفضًا للموضوع'],answer:0,explanation:'تثبيت الموضوع يقلل أثر اختلاف المحتوى، لكنه لا يزيل كل الفروق بين اللقاءين.'},
 {id:'beh_l1_04',topic:'surprise-change',evidence:'عمرو يوافق غالبًا على المواعيد المقترحة في بداية الأسبوع. ظهر تعارض جديد في جدوله الأسبوع ده.',question:'كيف تستخدم النمط السابق بعد المعلومة الجديدة؟',options:['خفّض تقدير قبول الموعد المتعارض وابحث عن بديل','تمسّك بتقديرك الأول','افترض أنه سيرفض كل المواعيد هذا الأسبوع'],answer:0,explanation:'عدّل التوقع الذي تتصل به المعلومة الجديدة واترك باقي المواعيد مفتوحة.'},
 {id:'beh_l1_05',topic:'independent-evidence',evidence:'من ثلاث مرات رفض فيها فريقٌ فكرةً، أعطى شخص واحد سببًا مباشرًا، واستنتج الباقون أن التكلفة هي السبب.',question:'ما الدليل الأكثر مباشرة لاختبار استنتاج التكلفة؟',options:['اطلب من كل مراجع تسجيل سبب الرفض بصورة مستقلة','اسأل أول شخص قال إنها التكلفة','ابحث فقط عن تعليقات تذكر الميزانية'],answer:0,explanation:'استقلال الإجابات يقلل انتقال تفسير شخص واحد إلى المجموعة.'},
 {id:'beh_l1_06',topic:'small-sample',evidence:'تأخّر إشعار لسلمى فلم تحضر الموعد. في مواعيد سابقة وصل الإشعار وكانت تحضر.',question:'ما البيانات التي تساعد على تقييم أثر الإشعار؟',options:['قارن الحضور في مواعيد متشابهة مع إشعار وفي غيابه','افترض أنها نسيت عمدًا','اعتمد على حالة الغياب الأخيرة وحدها'],answer:0,explanation:'حالة واحدة تكفي لطرح الفرضية. المقارنة تساعد في اختبارها.'},
 {id:'beh_l1_07',topic:'base-rate',evidence:'أغلب الطلبات المتأخرة في مطعم الحي سببها زحام وقت الذروة. تأخر طلب أحمد ظهر الجمعة، فقال إن المطعم يتعمد تأخيره هو.',question:'ما التفسير الذي تبدأ به؟',options:['زحام ظهر الجمعة، لأنه السبب المعتاد للتأخير','المطعم يتعمد تأخير طلبات أحمد تحديدًا','المطعم أصبح بطيئًا في كل الأوقات'],answer:0,explanation:'ابدأ بالسبب الأكثر شيوعًا في الموقف نفسه. الاتهام الشخصي يحتاج دليلًا أقوى من تأخير واحد في وقت زحام.'},
 {id:'beh_l1_08',topic:'small-sample',evidence:'جرّب يوسف بائع فول جديدًا مرة واحدة ووجد الطعام باردًا، فقرر أنه أسوأ بائع في الشارع.',question:'ما الحكم الأعدل حتى الآن؟',options:['تجربة واحدة لا تكفي، فجرّبه مرات أخرى أو اسأل عدة زبائن','هو الأسوأ، والتجربة الأولى تكفي للحكم','اسأل صديقًا واحدًا جرّبه مرة ثم احكم'],answer:0,explanation:'مرة واحدة قد تكون يومًا سيئًا. تكرار التجربة أو سؤال زبائن كثيرين يعطي صورة أثبت.'},
 {id:'beh_l1_09',topic:'confirmation',evidence:'نادية مقتنعة بأن زميلها يتجاهل رسائلها. تتذكر المرات التي تأخر فيها، ولا تراجع المرات التي ردّ فيها بسرعة.',question:'كيف تختبر اقتناعها بإنصاف؟',options:['راجع كل رسائل الشهر وسجّل وقت كل رد','اجمع أمثلة التأخير وحدها لتعرضها عليه','اسأل صديقة تتفق معها في الرأي'],answer:0,explanation:'الاكتفاء بالأمثلة الموافقة يثبت الفكرة دائمًا. مراجعة كل الرسائل تسمح للنتيجة بأن تخالف الاقتناع.'},
 {id:'beh_l1_10',topic:'independent-evidence',evidence:'وصلت إلى جروب العمارة ثلاث رسائل تقول إن المياه ستنقطع غدًا، وكلها منقولة من الرسالة الأولى نفسها.',question:'كم مصدرًا مستقلًا للخبر لديك؟',options:['مصدر واحد تكرر ثلاث مرات','ثلاثة مصادر، لأن ثلاثة جيران أرسلوه','مصدران، لأن إحدى الرسائل وصلت متأخرة'],answer:0,explanation:'إعادة إرسال الخبر نفسه لا تضيف دليلًا جديدًا. للتأكد، ابحث عن مصدر مختلف مثل إعلان شركة المياه.'},
 {id:'beh_l1_11',topic:'surprise-change',evidence:'مخبز الشارع يفتح عادة في السادسة صباحًا. عرفت اليوم أن فرنه تعطل أمس.',question:'ما التوقع المناسب لصباح الغد؟',options:['خفّض توقع فتحه في موعده، وتأكد قبل الذهاب','توقع فتحه في السادسة كالمعتاد','افترض أنه أغلق نهائيًا'],answer:0,explanation:'العطل معلومة جديدة تخص الموعد القريب. عدّل التوقع بقدرها دون أن تقفز إلى أسوأ احتمال.'},
 {id:'beh_l1_12',topic:'confounding',evidence:'لاحظ مدرس أن طلاب الصف الأول في الفصل درجاتهم أعلى، فقرر أن الجلوس في الأمام يرفع الدرجات.',question:'ما التفسير البديل الأهم؟',options:['الطلاب الأكثر اهتمامًا يختارون الجلوس في الأمام','الصف الأول أقرب إلى باب الفصل','المدرس يصحح أوراق الصف الأول أولًا'],answer:0,explanation:'إذا كان الاهتمام يدفع الطالب إلى الأمام ويرفع درجته معًا، فنقل طالب إلى الأمام وحده قد لا يغير درجته.'}
];

// Answer slots for 12 cases per level. Each table is balanced, and the slot is not tied to
// count mod 3 or mod 4; it also shifts by one each time the whole pool has been shown.
const behaviorSlots={3:[2,1,2,0,1,0,1,2,0,2,0,1],4:[0,2,1,3,1,0,2,0,3,1,3,2]};
export function behaviorItem(index,difficulty=1){
 const pool=difficulty>1?advancedBehaviors.filter(item=>item.difficulty===difficulty):basicBehaviors;
 const slot=index%pool.length, round=Math.floor(index/pool.length);
 const item=pool[slot], size=item.options.length;
 const position=(behaviorSlots[size][slot%12]+round)%size;
 return {id:item.id,topic:item.topic,evidence:item.evidence,question:item.question,
  ...placeAnswer(item.options,item.answer,position),explanation:item.explanation};
}

// Numeric patterns. The app shows them on odd counts only, so k=floor(index/2) walks
// every family and every answer slot. Each family returns six terms, a typical misreading
// of the rule as one distractor, and the rule in words.
const numericSlots=[1,3,0,2,0,1,3,1,2,0,2,3];
const numericFamilies={
 1:[
  m=>{const a=2+m%7,b=3+(m*3)%8,t=Array.from({length:6},(_,i)=>a+b*i);
   return {terms:t,misread:t[5]+b,rule:`أضف ${b} في كل مرة.`};},
  m=>{const b=3+(m*5)%6,start=6*b+4+m%9,t=Array.from({length:6},(_,i)=>start-b*i);
   return {terms:t,misread:t[4]+b,rule:`اطرح ${b} في كل مرة.`};},
  m=>{const a=1+m%4,t=Array.from({length:6},(_,i)=>a*2**i);
   return {terms:t,misread:2*t[4]-t[3],rule:'اضرب كل رقم في 2 لتحصل على التالي.'};}
 ],
 2:[
  m=>{const a=2+m%7,b=3+(m*3)%8,t=Array.from({length:6},(_,i)=>a+b*i+i*i);
   return {terms:t,misread:2*t[4]-t[3],rule:`الفروق تبدأ من ${b+1} وتزيد بمقدار اثنين كل مرة.`};},
  m=>{const a=2+m%6,d=1+m%4,t=Array.from({length:6},(_,i)=>a+d*(2**i-1));
   return {terms:t,misread:2*t[4]-t[3],rule:`الفرق بين كل رقمين يتضاعف: ${d}، ثم ${2*d}، ثم ${4*d}، وهكذا.`};},
  m=>{const t=[1+m%4,2+m%5];while(t.length<6)t.push(t.at(-1)+t.at(-2));
   return {terms:t,misread:2*t[4]-t[3],rule:'كل رقم هو مجموع الرقمين السابقين له.'};}
 ],
 3:[
  m=>{const a=2+m%7,b=3+(m*3)%8,t=Array.from({length:6},(_,i)=>a+b*Math.floor(i/2)+(i%2)*(b+3));
   return {terms:t,misread:2*t[4]-t[3],rule:`افصل المواقع الفردية عن الزوجية. كل سلسلة فرعية تزيد بمقدار ${b}.`};},
  m=>{const a=2+m%4,b=1+m%5,t=[a];for(let i=1;i<6;i++)t.push(i%2?t[i-1]*2:t[i-1]+b);
   return {terms:t,misread:t[4]+b,rule:`العمليتان تتبادلان: اضرب في 2، ثم أضف ${b}، ثم اضرب في 2، وهكذا.`};},
  m=>{const triple=m%2===1,a=1+m%3,t=[a];for(let i=1;i<6;i++)t.push(triple?t[i-1]*3-1:t[i-1]*2+1);
   return {terms:t,misread:2*t[4]-t[3],rule:triple?'كل رقم يساوي الرقم السابق مضروبًا في 3 ناقص 1.':'كل رقم يساوي الرقم السابق مضروبًا في 2 زائد 1.'};}
 ]
};
export function patternItem(index,difficulty){
 const k=Math.floor(index/2);
 const families=numericFamilies[difficulty];
 const family=k%families.length;
 const {terms,misread,rule}=families[family](Math.floor(k/families.length));
 const answer=terms.pop();
 const wrong=[misread,answer+1,answer-2,answer+3,answer-1]
  .filter((n,i,all)=>n>0&&n!==answer&&all.indexOf(n)===i).slice(0,3);
 const position=(numericSlots[k%12]+Math.floor(k/12))%4;
 const options=[...wrong];
 options.splice(position,0,answer);
 return {id:'p'+index,family:`d${difficulty}-${family}`,evidence:terms.join('   ·   '),question:'أي رقم يكمل النمط بأبسط قاعدة من الخيارات؟',options,answer:position,explanation:`${rule} الرقم التالي هو ${answer}.`};
}
export function forecastItem(index,difficulty){
 const early=2+index%5, late=3+(index*3)%5, absent=2+(index*2)%5;
 const extra=difficulty===1?0:2+index%3;
 const n=early+late+absent+extra;
 return {id:'f'+index,evidence:`عدد الحالات المشابهة: ${n}.\nبدأت الأعمال خلال الأسبوع الأول: ${early+extra}.\nبدأت خلال الأسبوع الثاني: ${late}.\nلم تبدأ خلال أسبوعين: ${absent}.${difficulty===3?'\nالإعلان الجديد لا يحدد موعدًا مؤكدًا، مثل الحالات السابقة.':''}`,question:'متى قد تبدأ أعمال المحطة؟',weights:[early+extra,late,absent],explanation:'في هذا التمرين نختار حالة من هذه الحالات بفرص متساوية. اقسم عدد الحالات في كل فترة على العدد الكلي؛ هذا هو الاحتمال الذي نقارن به تقديرك.'};
}

// Moves the correct option to a given slot, so its position does not follow the question type.
function placeAnswer(options,answer,position){
 const rest=options.filter((_,i)=>i!==answer);
 rest.splice(position,0,options[answer]);
 return {options:rest,answer:position};
}


// Short stories near the station. Every template has seven facts and five questions:
// questions 1 to 3 use facts 1 to 3 (shown at level 1), question 4 uses facts 4 and 5
// (shown from level 2), question 5 uses facts 6 and 7 (shown at level 3).
const storyTemplates=[
 {key:'station',build(v){
  const names=['مريم','ليلى','داليا'];
  const colors=['خضراء','زرقاء','نحاسية','بنفسجية'];
  const locations=['عند شباك التذاكر','بجوار ساعة المحطة','في مقهى المحطة'];
  const person=names[v%3], other=names[(v+1)%3], color=colors[v%4], location=locations[v%3];
  return {details:[
   `وصلت ${person} إلى المحطة ومعها حقيبة ${color}.`,
   `قابلت ${other} ${location} قبل شراء التذكرة.`,
   'اشترت التذكرة ثم جلست على مقعد بجوار المدخل.',
   'بعد الجلوس دوّنت موعد الرحلة في مفكرة.',
   'رنّ هاتفها بعد تدوين الموعد ثم وضعت المفكرة في الحقيبة.',
   'عندما انتهت المكالمة ذهبت إلى المقهى.',
   'عادت إلى المقعد بعد شراء الماء.'
  ],questions:[
   {question:'ما لون الحقيبة؟',options:colors,answer:v%4,explanation:`ظهرت الحقيبة ال${color} في بداية القصة.`},
   {question:`أين قابلت ${person} ${other}؟`,options:locations,answer:v%3,explanation:`تم اللقاء ${location} قبل شراء التذكرة.`},
   {question:'ما الذي حدث مباشرة بعد شراء التذكرة؟',options:['الجلوس بجوار المدخل','تدوين الموعد','الذهاب إلى المقهى'],answer:0,explanation:'جاء الجلوس بعد شراء التذكرة. ربط كل حدث بسابقه يقلل الخلط بين الأحداث.'},
   {question:'أيهما حدث أولًا؟',options:['تدوين موعد الرحلة','رنين الهاتف','وضع المفكرة في الحقيبة'],answer:0,explanation:'دُوّن الموعد أولًا، ثم رن الهاتف، ثم وُضعت المفكرة في الحقيبة.'},
   {question:'ماذا اشترت من المقهى؟',options:['زجاجة ماء','كوب شاي','عصير برتقال'],answer:0,explanation:'ذهبت إلى المقهى بعد المكالمة، ثم عادت إلى المقعد بعد شراء الماء.'}
  ]};
 }},
 {key:'market',build(v){
  const names=['كريم','يوسف','عمر'];
  const fruits=['برتقال','عنب','مانجو','جوافة'];
  const prices=['35','45','55'];
  const person=names[v%3], fruit=fruits[v%4], price=prices[v%3];
  return {details:[
   `مرّ ${person} على سوق صغير قرب المحطة واشترى كيلو ${fruit}.`,
   `دفع ${price} جنيهًا وأخذ الباقي من البائع.`,
   'وضع الكيس في حقيبة ظهره ثم سأل عن رصيف القطار.',
   'وقف في طابور قصير ليشحن بطاقة المترو.',
   'تذكّر بعدها أنه نسي الخبز، فرجع إلى السوق.',
   'اشترى رغيفين ساخنين من فرن عند ناصية السوق.',
   'لحق القطار قبل أن تُغلق الأبواب بلحظات.'
  ],questions:[
   {question:`ماذا اشترى ${person} من السوق أولًا؟`,options:fruits.map(item=>'كيلو '+item),answer:v%4,explanation:`أول ما اشتراه كان كيلو ${fruit}.`},
   {question:'كم دفع للبائع؟',options:prices.map(item=>item+' جنيهًا'),answer:v%3,explanation:`دفع ${price} جنيهًا وأخذ الباقي.`},
   {question:'ماذا فعل بعد أن دفع؟',options:['وضع الكيس في حقيبة ظهره','وقف في طابور الشحن','رجع إلى السوق'],answer:0,explanation:'بعد الدفع وضع الكيس في حقيبة ظهره، ثم سأل عن الرصيف.'},
   {question:'أيهما حدث أولًا؟',options:['شحن بطاقة المترو','تذكّر الخبز','الرجوع إلى السوق'],answer:0,explanation:'شحن البطاقة أولًا، ثم تذكّر الخبز، ثم رجع إلى السوق.'},
   {question:'من أين اشترى الخبز؟',options:['من فرن عند ناصية السوق','من كشك داخل المحطة','من بائع على الرصيف'],answer:0,explanation:'اشترى رغيفين من فرن عند ناصية السوق، ثم لحق القطار.'}
  ]};
 }},
 {key:'library',build(v){
  const names=['نور','سارة','منى'];
  const topics=['الطبخ','تاريخ القاهرة','زراعة النباتات','تعلّم الرسم'];
  const shelves=['الأول','الثالث','الأخير'];
  const person=names[v%3], topic=topics[v%4], shelf=shelves[v%3];
  return {details:[
   `دخلت ${person} مكتبة صغيرة قرب المحطة لتستعير كتابًا عن ${topic}.`,
   `وجدت الكتاب في الرف ${shelf}.`,
   'سجّلت أمينة المكتبة موعد الإرجاع بعد أسبوعين.',
   'جلست تقرأ الفصل الأول بجوار النافذة.',
   'أطفأ أحد العاملين التكييف، فأغلقت الكتاب وخرجت.',
   'في الطريق إلى المحطة اشترت قلمًا رصاصًا.',
   'كتبت بالقلم ملاحظة على ورقة صغيرة داخل الكتاب.'
  ],questions:[
   {question:'عن أي موضوع كان الكتاب؟',options:topics,answer:v%4,explanation:`استعارت ${person} كتابًا عن ${topic}.`},
   {question:'في أي رف وجدت الكتاب؟',options:shelves.map(item=>'الرف '+item),answer:v%3,explanation:`كان الكتاب في الرف ${shelf}.`},
   {question:'بعد كم يجب إرجاع الكتاب؟',options:['بعد أسبوعين','بعد أسبوع','بعد شهر'],answer:0,explanation:'سجّلت أمينة المكتبة موعد الإرجاع بعد أسبوعين.'},
   {question:'أيهما حدث أولًا؟',options:['قراءة الفصل الأول','إطفاء التكييف','الخروج من المكتبة'],answer:0,explanation:'قرأت الفصل الأول، ثم أُطفئ التكييف، ثم خرجت.'},
   {question:'ماذا اشترت في الطريق إلى المحطة؟',options:['قلمًا رصاصًا','دفترًا صغيرًا','كتابًا آخر'],answer:0,explanation:'اشترت قلمًا رصاصًا، وكتبت به ملاحظة داخل الكتاب.'}
  ]};
 }},
 {key:'umbrella',build(v){
  const names=['طارق','أحمد','سامح'];
  const colors=['سوداء','حمراء','رمادية','صفراء'];
  const minutes=['5','10','15'];
  const person=names[v%3], color=colors[v%4], wait=minutes[v%3];
  return {details:[
   `نسي ${person} مظلة ${color} في تاكسي أمام المحطة.`,
   `انتبه إلى ذلك بعد ${wait} دقائق من نزوله.`,
   'ذهب إلى مكتب المفقودات داخل المحطة.',
   'سأله الموظف عن رقم التاكسي فلم يتذكره.',
   'ثم تذكّر أنه صوّر إيصال الأجرة، فأخرج هاتفه.',
   'وجد الموظف رقم السائق في صورة الإيصال واتصل به.',
   'رجع السائق بالمظلة بعد نصف ساعة.'
  ],questions:[
   {question:'ما لون المظلة؟',options:colors,answer:v%4,explanation:`كانت المظلة ${color}.`},
   {question:'بعد كم دقيقة انتبه إلى المظلة؟',options:minutes.map(item=>`بعد ${item} دقائق`),answer:v%3,explanation:`انتبه بعد ${wait} دقائق من نزوله.`},
   {question:'إلى أين ذهب بعد أن انتبه؟',options:['مكتب المفقودات','موقف التاكسي','قسم الشرطة'],answer:0,explanation:'ذهب إلى مكتب المفقودات داخل المحطة.'},
   {question:'أيهما حدث أولًا؟',options:['سؤال الموظف عن رقم التاكسي','تذكّر صورة الإيصال','إخراج الهاتف'],answer:0,explanation:'سأله الموظف أولًا، ثم تذكّر صورة الإيصال، ثم أخرج هاتفه.'},
   {question:'كيف عادت المظلة؟',options:['أعادها السائق بعد اتصال الموظف','وجدها في مكتب المفقودات','أرسلها السائق مع زميل'],answer:0,explanation:'اتصل الموظف بالسائق، فرجع بالمظلة بعد نصف ساعة.'}
  ]};
 }}
];
export function eventItem(index, difficulty) {
 const kinds=difficulty+2;
 const kind=index%kinds;
 const round=Math.floor(index/kinds);
 const template=storyTemplates[round%storyTemplates.length];
 const variant=Math.floor(round/storyTemplates.length);
 const {details,questions}=template.build(variant);
 const question=questions[kind];
 // The variant term moves the answer each time a template comes back with the same question.
 const position=(round+variant+kind+1)%question.options.length;
 return {id:`ev_${template.key}_q${kind+1}_v${variant%12}`,template:template.key,study:details.slice(0,[3,5,7][difficulty-1]).join(' '),...question,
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
  evidence:`هذه نتائج 100 شحنة مشابهة:\nوصلت قبل السادسة: ${successes}.\nتأخرت: ${failures}.`,
  update:`وصلت رسالة ${signal}. في السجل نفسه، ظهرت هذه الرسالة في ${positiveSuccess} حالة من حالات الوصول في الموعد، وفي ${positiveFailure} حالة من حالات التأخر.`,
  explanation:`بعد وصول الرسالة، قارن الحالات التي ظهرت فيها الرسالة فقط. عددها ${positiveSuccess+positiveFailure} حالة، ووصلت الشحنة في الموعد في ${positiveSuccess} منها. هذه هي الحالات التي تساعدك على تقدير احتمال الوصول بعد الرسالة الجديدة.`
 };
}

// Visual patterns. The app shows them on even counts only, so k=floor(index/2) reaches
// every family and every answer slot.
const visualSlots=[0,2,1,3,1,0,2,0,3,1,3,2];
export function visualPatternItem(index, difficulty) {
 const k=Math.floor(index/2);
 const family=k%3, m=Math.floor(k/3), offset=m%3;
 const shapes=['circle','square','triangle'];
 const shapeNames=['دائرة','مربع','مثلث'];
 const colorNames=['نحاسي','فيروزي'];
 const shapeAt=p=>family===0?(p+offset)%3:family===1?((offset-p)%3+3)%3:(Math.floor((p+m%2)/2)+offset)%3;
 const colorAt=p=>difficulty<2?0:family===1?Math.floor(p/2)%2:(p+family/2)%2;
 const largeAt=p=>difficulty<3?false:family===1?p%2===1:Math.floor((p+family/2)/2)%2===1;
 const card=(shapeIndex,color,large)=>({shape:shapes[shapeIndex],color,large,label:`${shapeNames[shapeIndex]} ${colorNames[color]} ${large?'كبير':'صغير'}`});
 const at=p=>card(shapeAt(p),colorAt(p),largeAt(p));
 const sequence=Array.from({length:5},(_,i)=>at(i));
 const target=at(5), shapeIndex=shapes.indexOf(target.shape);
 const options=[card((shapeIndex+1)%3,target.color,target.large),card(shapeIndex,1-target.color,target.large),card(shapeIndex,target.color,!target.large)];
 const answer=(visualSlots[k%12]+Math.floor(k/12))%4;
 options.splice(answer,0,target);
 const shapeRule=['تتكرر الأشكال بالترتيب: دائرة، مربع، مثلث. ','تتكرر الأشكال بالترتيب العكسي: مثلث، مربع، دائرة. ','يظهر كل شكل مرتين متتاليتين، بالترتيب: دائرة، مربع، مثلث. '][family];
 return {
  id:'v'+index,family:`d${difficulty}-${family}`,sequence,options,answer,
  question:'أي بطاقة تكمل التسلسل من اليسار إلى اليمين؟',
  explanation:shapeRule+
   (difficulty<2?'يبقى اللون ثابتًا. ':family===1?'يتبدل اللون بين النحاسي والفيروزي كل بطاقتين. ':'يتبدل اللون بين النحاسي والفيروزي مع كل بطاقة. ')+
   (difficulty<3?'يبقى الحجم ثابتًا. ':family===1?'يتبدل الحجم مع كل بطاقة. ':'يتغير الحجم كل بطاقتين. ')+
   'البطاقة التالية هي '+target.label+'.'
 };
}
