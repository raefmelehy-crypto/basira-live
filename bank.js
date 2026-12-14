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
 ['أميرة','ملتقى القراءة','حجاب بيج وبلوزة خضراء','faces-v1-atlas.webp'],
 ['رحاب','مخبز الحي','حجاب خردلي','faces-v2-atlas.webp'],
 ['كمال','محل الساعات','لحية رمادية وسترة زيتية','faces-v2-atlas.webp'],
 ['عبير','قاعة المحاضرات','سترة حمراء وشعر قصير','faces-v2-atlas.webp'],
 ['مازن','ملعب الكرة','سترة جينز','faces-v2-atlas.webp'],
 ['سعاد','عيادة الأسنان','حجاب رمادي فاتح','faces-v2-atlas.webp'],
 ['حازم','مكتب البريد','كنزة عنابية ولحية سوداء','faces-v2-atlas.webp'],
 ['رنا','مركز اللغات','قرط لؤلؤ وبلوزة فيروزية','faces-v2-atlas.webp'],
 ['فؤاد','سوق الخضار','شارب أبيض كثيف','faces-v2-atlas.webp'],
 ['هبة','حفل الخطوبة','حجاب وردي','faces-v2-atlas.webp'],
 ['وائل','مغسلة السيارات','قميص رمادي بياقة','faces-v3-atlas.webp'],
 ['جميلة','مسرح المدرسة','شعر مجعّد وقرط ذهبي','faces-v3-atlas.webp'],
 ['منير','متجر الكتب القديمة','نظارة بنية ولحية بيضاء','faces-v3-atlas.webp'],
 ['إيمان','مكتب السفريات','حجاب أسود ومعطف جملي','faces-v3-atlas.webp'],
 ['زياد','صالة الألعاب','سترة برتقالية بغطاء رأس','faces-v3-atlas.webp'],
 ['لمياء','معرض السيارات','قميص مخطط أزرق','faces-v3-atlas.webp'],
 ['رامي','قاعة الأفراح','ربطة عنق رمادية وشارب رفيع','faces-v3-atlas.webp'],
 ['نهى','الصيدلية','حجاب بنفسجي فاتح ونظارة ذهبية','faces-v3-atlas.webp'],
 ['خالد','اجتماع الشركة','سترة كحلية ولحية قصيرة','faces-v3-atlas.webp'],
 ['فاطمة','نادي المشي','شعر فضي قصير وبلوزة مرجانية','faces-v4-atlas.webp'],
 ['عمرو','ورشة النجارة','سترة جلدية بنية','faces-v4-atlas.webp'],
 ['غادة','حديقة الحيوان','حجاب أخضر مزهر','faces-v4-atlas.webp'],
 ['صبري','مكتب المحاماة','بدلة رمادية ورأس أصلع','faces-v4-atlas.webp'],
 ['ياسمين','مرسم الأطفال','ضفائر سوداء وبلوزة صفراء','faces-v4-atlas.webp'],
 ['مدحت','محل الهواتف','نظارة معدنية وقميص مربعات أزرق','faces-v4-atlas.webp']
];
export function memoryItem(index,difficulty,due){
 const [name,place,detail,image]=people[index];
 const askContext=difficulty>1 && due;
 return {id:'m'+index,image,faceSlot:index>=3?(index-3)%9:undefined,faceAtlas:index>=3?Math.floor((index-3)/9)+1:undefined,study:`${name} · ${place} · ${detail}`,
 question:askContext?'اكتب الاسم ومكان اللقاء في الخانتين.':'اكتب الاسم الأول للشخص.',
 expected:askContext?[name,place]:[name],
 explanation:`الاسم ${name}، ومكان اللقاء ${place}. اربط الاسم بصورة ذهنية تجمع المكان و${detail} ثم حاول استدعاء الاسم قبل المراجعة.`};
}
// Level 1 reasoning cases: stable id, topic, one best justified option (stored at answer 0;
// behaviorItem moves it to a balanced position when shown).
const basicBehaviors=[
  {
    "id": "beh_l1_01",
    "topic": "alternatives",
    "difficulty": 1,
    "evidence": "داليا عادةً بترد آخر الأسبوع. النهارده ردّت فورًا على طلب عاجل بعد مكالمة من مديرها.",
    "question": "إزاي نختبر أثر المكالمة من غير ما نخلطه باستعجال الطلب؟",
    "options": [
      "نقارن سرعة ردّها على طلبات عاجلة متشابهة بمكالمة ومن غيرها",
      "نقارن ردّها النهارده بردّها على طلب عادي من غير مكالمة",
      "نسأل المدير عن سبب مكالمته النهارده"
    ],
    "answer": 0,
    "explanation": "لو غيّرنا درجة الاستعجال والمكالمة مع بعض، مش هنعرف إيه اللي فرّق. مقارنة طلبات بنفس الاستعجال بتقرّبنا من الإجابة."
  },
  {
    "id": "beh_l1_02",
    "topic": "alternatives",
    "difficulty": 1,
    "evidence": "كريم اتأخر تلات مرات. في نفس الأيام الأتوبيس اللي بيركبه اتعطّل. زميله قال إن كريم مش ملتزم.",
    "question": "إيه اللي يساعدنا نختبر أثر الأتوبيس على مواعيده؟",
    "options": [
      "نقارن وصوله في أيام التعطّل بأيام التشغيل العادي مع نفس ميعاد الشغل",
      "نقارن مدة التأخير في أيام التعطّل التلاتة بس",
      "نقارن وصوله بزميل بيبدأ شغله بعده بساعة"
    ],
    "answer": 0,
    "explanation": "لو راجعنا أيام التعطّل بس هنفقد المقارنة. مواعيد وصوله في الظروف العادية مهمة قبل الحكم عليه."
  },
  {
    "id": "beh_l1_03",
    "topic": "confounding",
    "difficulty": 1,
    "evidence": "هدى بتتكلم في اللقاءات الفردية وبتسكت في اجتماعات الفريق. اللقاءات الفردية عن شغلها، واجتماعات الفريق عن موضوعات جديدة.",
    "question": "إزاي نختبر تأثير عدد الحاضرين مع تثبيت الموضوع؟",
    "options": [
      "نطلب رأيها في نفس الموضوع لوحدها ومع الفريق",
      "نطلب رأيها في شغلها لوحدها وفي موضوع جديد مع الفريق",
      "نقارن مشاركتها في اجتماعين بنفس الحضور عن موضوعين مختلفين"
    ],
    "answer": 0,
    "explanation": "لما الموضوع يفضل ثابت وعدد الحاضرين يتغيّر، بنقلّل احتمال إن صعوبة الموضوع هي اللي فرّقت."
  },
  {
    "id": "beh_l1_04",
    "topic": "surprise-change",
    "difficulty": 1,
    "evidence": "عمرو وافق على ٨ من آخر ١٠ دعوات للعب يوم الخميس. النهارده قال إن عنده اجتماع في نفس وقت اللعب، ولسه مش عارف هيقدر يغيّر معاده ولا لأ.",
    "question": "بعد خبر الاجتماع، إيه التوقّع الأقرب؟",
    "options": [
      "فرصة حضوره الخميس ده أقل من المعتاد",
      "فرصة حضوره لسه ٨ من ١٠ بالضبط",
      "فرصة حضوره أقل في كل خميس جاي"
    ],
    "answer": 0,
    "explanation": "الاجتماع يخص الخميس ده بس. ممكن عمرو يغيّر معاده، فغيابه مش محسوم."
  },
  {
    "id": "beh_l1_05",
    "topic": "independent-evidence",
    "difficulty": 1,
    "evidence": "ثلاثة أعضاء رفضوا اقتراحًا. واحد بس قال إن السبب هو التكلفة. رئيس اللجنة افتكر إن ده سبب الرفض عند التلاتة.",
    "question": "إزاي يعرف سبب كل واحد من غير ما يلقّنه الإجابة؟",
    "options": [
      "يسأل كل واحد لوحده «إيه سبب رفضك؟»",
      "يسأل كل واحد لوحده «هل التكلفة هي السبب؟»",
      "يطلب من صاحب الاعتراض يشرح رأيه للباقيين الأول"
    ],
    "answer": 0,
    "explanation": "السؤال المفتوح بيسمح بظهور أسباب تانية. ذكر التكلفة في السؤال بيلفت الانتباه ليها حتى لو ما كانتش السبب الأساسي."
  },
  {
    "id": "beh_l1_06",
    "topic": "small-sample",
    "difficulty": 1,
    "evidence": "سلمى غابت مرة وصلها فيها تذكير الموعد متأخر. هي حضرت آخر مرتين وصلها التذكير في وقته.",
    "question": "إيه اللي يساعدنا نعرف إذا كان توقيت التذكير بيفرق معاها؟",
    "options": [
      "نقارن حضورها في مواعيد متشابهة بتذكير مبكر ومتأخر",
      "نراجع كل المرات اللي حضرت فيها بعد تذكير مبكر بس",
      "نحسب عدد رسائل التذكير اللي وصلتها خلال الشهر"
    ],
    "answer": 0,
    "explanation": "عندنا حالة غياب واحدة. عشان نختبر الفكرة، محتاجين نعرف الحضور والغياب في الحالتين."
  },
  {
    "id": "beh_l1_07",
    "topic": "base-rate",
    "difficulty": 1,
    "evidence": "أحمد افتكر إن النادل بيتجاهله لأن طلبه اتأخر. وقتها كان المطعم زحمة، وطلبات معظم الزباين اللي وصلوا معاه اتأخرت برضه.",
    "question": "أنهي تفسير له دليل أقوى دلوقتي؟",
    "options": [
      "التأخير مشكلة عامة في الوقت ده",
      "النادل اختار يأخّر طلب أحمد بالذات",
      "النادل بيأخّر طلبات الزباين الجدد بس"
    ],
    "answer": 0,
    "explanation": "التأخير شمل معظم اللي وصلوا مع أحمد. ده يرجّح سبب مشترك، ومفيش دليل يخص أحمد أو الزباين الجدد."
  },
  {
    "id": "beh_l1_08",
    "topic": "small-sample",
    "difficulty": 1,
    "evidence": "في أول ماتش بادل ليك مع ياسر، وصل متأخر ربع ساعة. حجزتوا ملعب تاني الأسبوع الجاي.",
    "question": "إيه اللي تقدر تقوله عن التزامه بالمواعيد لحد دلوقتي؟",
    "options": [
      "اتأخر مرة، ولسه محتاجين مواعيد أكتر عشان نعرف عادته",
      "المعتاد إنه يتأخر حوالي ربع ساعة",
      "غالبًا بيتأخر في مواعيد اللعب بس"
    ],
    "answer": 0,
    "explanation": "الربع ساعة وصف للي حصل مرة. عشان تتوقع سلوكه المعتاد محتاج تشوفه في مواعيد تانية."
  },
  {
    "id": "beh_l1_09",
    "topic": "confirmation",
    "difficulty": 1,
    "evidence": "نادية بتقول إن زميلها بيرد بعد يوم كامل في أغلب الأحيان. لما سألناها افتكرت بس الرسائل اللي اتأخر فيها.",
    "question": "إزاي نختبر كلامها عن الشهر اللي فات؟",
    "options": [
      "نحسب نسبة الردود بعد يوم أو أكتر من كل الرسائل اللي رد عليها",
      "نحسب متوسط التأخير في أبطأ خمس ردود",
      "نراجع آخر رسالة رد عليها في نفس اليوم"
    ],
    "answer": 0,
    "explanation": "«أغلب» معناها أكتر من النص. محتاجين كل الردود السريعة والبطيئة عشان نحسب النسبة، ووقت الرد وحده ما يكشفش نيّته."
  },
  {
    "id": "beh_l1_10",
    "topic": "independent-evidence",
    "difficulty": 1,
    "evidence": "وصلتك رسالة من جار عن تغيير ميعاد اجتماع العمارة. اتنين من الجيران بعتوا لك نفس الرسالة منقولة عنه، من غير ما يتأكدوا من حد تاني.",
    "question": "الرسائل دي راجعة لكام مصدر أصلي؟",
    "options": [
      "مصدر واحد للرسائل التلاتة",
      "مصدرين لأن فيه رسالتين منقولتين",
      "تلاتة لأن كل جار بعت رسالة"
    ],
    "answer": 0,
    "explanation": "التلاتة بيرجعوا لنفس الجار. تأكيد مستقل ممكن ييجي من منظّم الاجتماع نفسه."
  },
  {
    "id": "beh_l1_11",
    "topic": "surprise-change",
    "difficulty": 1,
    "evidence": "رانيا بتوصل الشغل الساعة ٩ كل يوم بنفس الأتوبيس. النهارده الشركة أعلنت إن الرحلة هتتحرك متأخرة نص ساعة، ورانيا هتركبها كالعادة.",
    "question": "لو مدة الطريق ما اتغيّرتش، متوقع توصل إمتى النهارده؟",
    "options": [
      "حوالي الساعة ٩ ونص",
      "حوالي الساعة ٩ زي العادة",
      "حوالي الساعة ١٠"
    ],
    "answer": 0,
    "explanation": "رانيا هتتحرك بعد ميعادها بنص ساعة. مع نفس مدة الطريق، وقت الوصول هيتأخر بنفس المقدار."
  },
  {
    "id": "beh_l1_12",
    "topic": "confounding",
    "difficulty": 1,
    "evidence": "المدرّس لاحظ إن الطلبة اللي بيختاروا يقعدوا قدّام درجاتهم أعلى. قال إن نقل أي طالب قدّام هيرفع درجته.",
    "question": "إيه تفسير بديل يربط اختيار المقعد والدرجات مع بعض؟",
    "options": [
      "الطلبة الأكثر اهتمامًا ممكن يختاروا يقعدوا قدّام ويذاكروا أكتر",
      "الطلبة قدّام بيقدروا يشوفوا السبورة أوضح بسبب مكانهم",
      "صوت المدرّس بيوصل للطلبة قدّام أحسن بسبب قربهم"
    ],
    "answer": 0,
    "explanation": "وضوح الصوت والرؤية طريقتين ممكن المقعد يأثّر بيهم. الاهتمام السابق ممكن يفسّر اختيار المقعد والدرجات حتى من غير أثر للمكان."
  }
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
 }},
 {key:'pharmacy',build(v){
  const names=['هالة','رنا','سلمى'];
  const items=['دواء للصداع','شراب للسعال','مرهم للحروق','قطرة للعين'];
  const times=['بعد الأكل','قبل النوم','في الصباح'];
  const person=names[v%3], item=items[v%4], time=times[v%3];
  return {details:[
   `دخلت ${person} صيدلية الحي لتشتري ${item}.`,
   `نصحها الصيدلي أن تستخدمه ${time}.`,
   'دفعت الثمن ثم سألت عن موعد إغلاق الصيدلية.',
   'قرأت النشرة الداخلية وهي واقفة عند الباب.',
   'ثم وصلتها رسالة من أختها تطلب منها شراء مناديل.',
   'رجعت إلى الرف واشترت علبة مناديل صغيرة.',
   'وفي الطريق إلى البيت مرّت على المخبز.'
  ],questions:[
   {question:`ماذا اشترت ${person} من الصيدلية أولًا؟`,options:items,answer:v%4,explanation:`دخلت الصيدلية لتشتري ${item}.`},
   {question:'متى نصحها الصيدلي أن تستخدمه؟',options:times,answer:v%3,explanation:`نصحها الصيدلي أن تستخدمه ${time}.`},
   {question:'ماذا فعلت بعد أن دفعت الثمن؟',options:['سألت عن موعد الإغلاق','جلست تنتظر الصيدلي','اتصلت بأختها'],answer:0,explanation:'بعد الدفع سألت عن موعد إغلاق الصيدلية.'},
   {question:'أيهما حدث أولًا؟',options:['قراءة النشرة الداخلية','وصول رسالة الأخت','شراء المناديل'],answer:0,explanation:'قرأت النشرة أولًا، ثم وصلت رسالة أختها، ثم اشترت المناديل.'},
   {question:'أين مرّت في الطريق إلى البيت؟',options:['على المخبز','على مكتب البريد','على بيت أختها'],answer:0,explanation:'بعد شراء المناديل مرّت على المخبز في الطريق إلى البيت.'}
  ]};
 }},
 {key:'post',build(v){
  const names=['حسن','وليد','باسم'];
  const things=['خطابًا','طردًا صغيرًا','بطاقة تهنئة','صورًا مطبوعة'];
  const windows=['الثاني','الرابع','السادس'];
  const person=names[v%3], thing=things[v%4], window=windows[v%3];
  return {details:[
   `ذهب ${person} إلى مكتب البريد ليرسل ${thing} إلى صديقه في أسوان.`,
   `انتظر دوره ثم تقدّم إلى الشباك ${window}.`,
   'كتب الموظف العنوان على الإيصال وطلب منه التوقيع.',
   'خرج من المكتب ووضع الإيصال في محفظته.',
   'ثم لاحظ أن المطر بدأ، فوقف تحت مظلة المدخل.',
   'عندما توقف المطر اتصل بصديقه ليخبره بما أرسل.',
   'قال له صديقه إنه سيمر على مكتب البريد يوم الخميس.'
  ],questions:[
   {question:`ماذا أرسل ${person} إلى صديقه؟`,options:things,answer:v%4,explanation:`أرسل ${thing} إلى صديقه في أسوان.`},
   {question:'إلى أي شباك تقدّم؟',options:windows.map(item=>'الشباك '+item),answer:v%3,explanation:`تقدّم إلى الشباك ${window} بعد أن انتظر دوره.`},
   {question:'ماذا طلب منه الموظف؟',options:['التوقيع على الإيصال','دفع رسوم إضافية','إحضار بطاقته'],answer:0,explanation:'كتب الموظف العنوان على الإيصال وطلب منه التوقيع.'},
   {question:'أيهما حدث أولًا؟',options:['وضع الإيصال في المحفظة','بدء المطر','الوقوف تحت المظلة'],answer:0,explanation:'وضع الإيصال في محفظته، ثم بدأ المطر، ثم وقف تحت المظلة.'},
   {question:'متى سيمر صديقه على مكتب البريد؟',options:['يوم الخميس','يوم السبت','يوم الاثنين'],answer:0,explanation:'قال صديقه في المكالمة إنه سيمر يوم الخميس.'}
  ]};
 }},
 {key:'park',build(v){
  const names=['فريدة','ياسمين','عبير'];
  const items=['كتاب','دفتر رسم','كاميرا','سلة طعام'];
  const spots=['النافورة','شجرة الجميز','البوابة الشرقية'];
  const person=names[v%3], item=items[v%4], spot=spots[v%3];
  return {details:[
   `خرجت ${person} صباحًا إلى الحديقة العامة ومعها ${item}.`,
   `جلست على مقعد بجوار ${spot}.`,
   'اقترب منها طفل يسأل عن كرة ضاعت منه.',
   'ساعدته في البحث حتى وجدا الكرة تحت السور.',
   'بعدها شكرتها والدة الطفل وقدّمت لها برتقالة.',
   'قبل الظهر بدأ الحارس يسقي العشب، فانتقلت إلى مقعد آخر.',
   'وهناك بقيت حتى موعد الغداء.'
  ],questions:[
   {question:'ماذا أخذت معها إلى الحديقة؟',options:items,answer:v%4,explanation:`خرجت إلى الحديقة ومعها ${item}.`},
   {question:'أين جلست أول مرة؟',options:spots.map(item=>'بجوار '+item),answer:v%3,explanation:`جلست على مقعد بجوار ${spot}.`},
   {question:'عمّ سألها الطفل؟',options:['عن كرة ضاعت منه','عن موعد إغلاق الحديقة','عن مكان والدته'],answer:0,explanation:'اقترب منها الطفل يسأل عن كرة ضاعت منه.'},
   {question:'أيهما حدث أولًا؟',options:['العثور على الكرة','شكر والدة الطفل','تقديم البرتقالة'],answer:0,explanation:'وجدا الكرة أولًا، ثم شكرتها والدة الطفل وقدّمت لها برتقالة.'},
   {question:'لماذا انتقلت إلى مقعد آخر؟',options:['لأن الحارس بدأ يسقي العشب','لأن الشمس اشتدت','لأن الطفل عاد يلعب قربها'],answer:0,explanation:'بدأ الحارس يسقي العشب قبل الظهر، فانتقلت إلى مقعد آخر.'}
  ]};
 }},
 {key:'clinic',build(v){
  const names=['مصطفى','خالد','رامي'];
  const hours=['الرابعة','الخامسة','السادسة','السابعة'];
  const floors=['الثاني','الثالث','الخامس'];
  const person=names[v%3], hour=hours[v%4], floor=floors[v%3];
  return {details:[
   `كان موعد ${person} في عيادة الأسنان الساعة ${hour} مساءً.`,
   `صعد إلى الطابق ${floor} بالمصعد.`,
   'طلبت منه الممرضة أن يملأ استمارة قصيرة.',
   'بعد ملء الاستمارة قرأ مجلة عن السفر.',
   'ثم نادته الطبيبة باسمه، فترك المجلة على الطاولة.',
   'قالت الطبيبة إن السن يحتاج إلى حشو بسيط.',
   'حدّد موعدًا آخر بعد عشرة أيام.'
  ],questions:[
   {question:'متى كان موعده في العيادة؟',options:hours.map(item=>'الساعة '+item+' مساءً'),answer:v%4,explanation:`كان الموعد الساعة ${hour} مساءً.`},
   {question:'إلى أي طابق صعد؟',options:floors.map(item=>'الطابق '+item),answer:v%3,explanation:`صعد بالمصعد إلى الطابق ${floor}.`},
   {question:'ماذا طلبت منه الممرضة؟',options:['ملء استمارة قصيرة','دفع الكشف مقدمًا','الانتظار في الخارج'],answer:0,explanation:'طلبت منه الممرضة أن يملأ استمارة قصيرة.'},
   {question:'أيهما حدث أولًا؟',options:['قراءة مجلة السفر','نداء الطبيبة','ترك المجلة على الطاولة'],answer:0,explanation:'قرأ المجلة، ثم نادته الطبيبة، فتركها على الطاولة.'},
   {question:'متى موعده القادم؟',options:['بعد عشرة أيام','بعد أسبوع','بعد شهر'],answer:0,explanation:'بعد كلام الطبيبة عن الحشو حدّد موعدًا بعد عشرة أيام.'}
  ]};
 }},
 {key:'tailor',build(v){
  const names=['إيناس','مها','رحاب'];
  const clothes=['فستانًا أزرق','معطفًا رماديًا','بنطالًا أسود','قميصًا أبيض'];
  const lengths=['3','4','5'];
  const person=names[v%3], cloth=clothes[v%4], length=lengths[v%3];
  return {details:[
   `حملت ${person} ${cloth} إلى الخياط لتقصيره.`,
   `طلبت تقصيره ${length} سنتيمترات.`,
   'قال الخياط إنه سيكون جاهزًا يوم الأحد.',
   'دفعت نصف الأجرة وأخذت إيصالًا مكتوبًا باليد.',
   'وعند الباب تذكّرت أنها تحتاج أزرارًا، فاشترت ستة أزرار من المحل المجاور.',
   'في الطريق قابلت جارتها فأخبرتها عن الخياط.',
   'فقالت الجارة إنها ستحمل إليه ثوبًا قديمًا لتعديله.'
  ],questions:[
   {question:`ماذا حملت ${person} إلى الخياط؟`,options:clothes,answer:v%4,explanation:`حملت ${cloth} إلى الخياط لتقصيره.`},
   {question:'كم سنتيمترًا طلبت تقصيره؟',options:lengths.map(item=>item+' سنتيمترات'),answer:v%3,explanation:`طلبت تقصيره ${length} سنتيمترات.`},
   {question:'متى يكون جاهزًا؟',options:['يوم الأحد','يوم الثلاثاء','بعد ساعة'],answer:0,explanation:'قال الخياط إنه سيكون جاهزًا يوم الأحد.'},
   {question:'أيهما حدث أولًا؟',options:['دفع نصف الأجرة','تذكّر الأزرار','شراء الأزرار'],answer:0,explanation:'دفعت نصف الأجرة، ثم تذكّرت الأزرار عند الباب، ثم اشترتها.'},
   {question:'ماذا قالت الجارة؟',options:['إنها ستحمل إليه ثوبًا قديمًا','إنها لا تعرف هذا الخياط','إنها تعرف خياطًا آخر'],answer:0,explanation:'قالت الجارة إنها ستحمل إليه ثوبًا قديمًا لتعديله.'}
  ]};
 }},
 {key:'bicycle',build(v){
  const names=['زياد','مروان','أيمن'];
  const parts=['الفرامل','السلسلة','الإطار الأمامي','الجرس'];
  const costs=['60','80','100'];
  const person=names[v%3], part=parts[v%4], cost=costs[v%3];
  return {details:[
   `أخذ ${person} دراجته إلى ورشة صغيرة لإصلاح ${part}.`,
   `طلب العامل ${cost} جنيهًا.`,
   'انتظر على كرسي خشبي بجوار باب الورشة.',
   'أثناء الانتظار نفخ العامل الإطار الخلفي أيضًا دون أجر.',
   'ثم جرّب الدراجة في الشارع الجانبي.',
   'دفع الأجرة وشكر العامل على نفخ الإطار.',
   'ثم ركب الدراجة إلى بيت جده القريب.'
  ],questions:[
   {question:'ماذا كانت الدراجة تحتاج أن يُصلح فيها؟',options:parts,answer:v%4,explanation:`أخذ دراجته إلى الورشة لإصلاح ${part}.`},
   {question:'كم طلب العامل؟',options:costs.map(item=>item+' جنيهًا'),answer:v%3,explanation:`طلب العامل ${cost} جنيهًا.`},
   {question:'أين انتظر؟',options:['على كرسي بجوار باب الورشة','داخل سيارة أخيه','في المقهى المقابل'],answer:0,explanation:'انتظر على كرسي خشبي بجوار باب الورشة.'},
   {question:'أيهما حدث أولًا؟',options:['نفخ الإطار الخلفي','تجربة الدراجة','دفع الأجرة'],answer:0,explanation:'نفخ العامل الإطار، ثم جرّب الدراجة، ثم دفع الأجرة.'},
   {question:'إلى أين ذهب بالدراجة في النهاية؟',options:['إلى بيت جده','إلى النادي','إلى المدرسة'],answer:0,explanation:'بعد الدفع ركب الدراجة إلى بيت جده القريب.'}
  ]};
 }},
 {key:'gift',build(v){
  const names=['ريم','دعاء','آية'];
  const gifts=['ساعة يد','إطار صور','وشاحًا صوفيًا','علبة ألوان'];
  const papers=['ذهبي','فضي','أحمر'];
  const person=names[v%3], gift=gifts[v%4], paper=papers[v%3];
  return {details:[
   `اشترت ${person} ${gift} هدية لابنة خالتها.`,
   `لفّ البائع الهدية بورق ${paper}.`,
   'كتبت على البطاقة اسمها واسم ابنة خالتها.',
   'ركبت الحافلة ووضعت الهدية على ركبتيها.',
   'نزلت في المحطة الخطأ، فمشت عشر دقائق إلى بيت خالتها.',
   'وصلت بعد أن أُطفئت الشموع بقليل.',
   'فتحت ابنة خالتها الهدية أمام الجميع وابتسمت.'
  ],questions:[
   {question:'ماذا اشترت هدية؟',options:gifts,answer:v%4,explanation:`اشترت ${gift} هدية لابنة خالتها.`},
   {question:'بأي ورق لُفّت الهدية؟',options:papers.map(item=>'ورق '+item),answer:v%3,explanation:`لفّ البائع الهدية بورق ${paper}.`},
   {question:'ماذا كتبت على البطاقة؟',options:['اسمها واسم ابنة خالتها','بيتًا من الشعر','تاريخ الحفل'],answer:0,explanation:'كتبت على البطاقة اسمها واسم ابنة خالتها.'},
   {question:'أيهما حدث أولًا؟',options:['ركوب الحافلة','النزول في المحطة الخطأ','المشي إلى بيت الخالة'],answer:0,explanation:'ركبت الحافلة، ثم نزلت في المحطة الخطأ، ثم مشت إلى البيت.'},
   {question:'متى وصلت إلى الحفل؟',options:['بعد إطفاء الشموع بقليل','قبل بدء الحفل','بعد انتهاء الحفل'],answer:0,explanation:'وصلت بعد أن أُطفئت الشموع بقليل.'}
  ]};
 }},
 {key:'museum',build(v){
  const names=['سامي','هاني','عماد'];
  const halls=['المومياوات','الحلي القديمة','العملات','الأواني الفخارية'];
  const prices=['20','30','40'];
  const person=names[v%3], hall=halls[v%4], price=prices[v%3];
  return {details:[
   `زار ${person} المتحف واتجه أولًا إلى قاعة ${hall}.`,
   `دفع ثمن التذكرة ${price} جنيهًا.`,
   'طلب منه الحارس أن يترك حقيبته عند المدخل.',
   'انضم إلى جولة يقودها مرشد يتكلم بصوت هادئ.',
   'توقفت الجولة طويلًا أمام تمثال صغير لقطة.',
   'اشترى بطاقة بريدية عليها صورة التمثال.',
   'ثم استعاد حقيبته وخرج قبل الإغلاق بنصف ساعة.'
  ],questions:[
   {question:'أي قاعة زارها أولًا؟',options:halls.map(item=>'قاعة '+item),answer:v%4,explanation:`اتجه أولًا إلى قاعة ${hall}.`},
   {question:'كم دفع ثمن التذكرة؟',options:prices.map(item=>item+' جنيهًا'),answer:v%3,explanation:`دفع ${price} جنيهًا ثمن التذكرة.`},
   {question:'ماذا طلب منه الحارس؟',options:['ترك الحقيبة عند المدخل','إطفاء الهاتف','الانتظار حتى تبدأ الجولة'],answer:0,explanation:'طلب منه الحارس أن يترك حقيبته عند المدخل.'},
   {question:'أيهما حدث أولًا؟',options:['الانضمام إلى الجولة','التوقف أمام التمثال','شراء البطاقة البريدية'],answer:0,explanation:'انضم إلى الجولة، ثم توقفت أمام التمثال، ثم اشترى البطاقة.'},
   {question:'ماذا اشترى من المتحف؟',options:['بطاقة بريدية','كتيّبًا عن المتحف','تمثالًا صغيرًا'],answer:0,explanation:'اشترى بطاقة بريدية عليها صورة التمثال قبل أن يخرج.'}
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
