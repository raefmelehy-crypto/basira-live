// English edition of bank.js. Same items, ids, answer positions and numbers as the Arabic bank,
// so attempts, schedules and comparisons stay the same whichever language the user picks.
// Keep the logic here identical to bank.js; only the words change. tests/english.mjs checks it.
import {advancedBehaviors} from './advanced-behaviors-en.js';
const people = [
 ['Maryam','Downtown bookshop','copper scarf','face-1.webp'],
 ['Hisham','Train station','round glasses','face-2.webp'],
 ['Laila','Plant nursery','green scarf','face-3.webp'],
 ['Nadia','Book fair','orange scarf','faces-v1-atlas.webp'],
 ['Adel','Sports club','blue shirt','faces-v1-atlas.webp'],
 ['Sara','Photography workshop','navy hijab','faces-v1-atlas.webp'],
 ['Youssef','Station café','curly hair and a dark jacket','faces-v1-atlas.webp'],
 ['Mona','Plant show','purple scarf','faces-v1-atlas.webp'],
 ['Sherif','Public library','black glasses and a brown sweater','faces-v1-atlas.webp'],
 ['Dina','Art gallery','round copper earring','faces-v1-atlas.webp'],
 ['Tarek','Neighborhood trip','light blue scarf','faces-v1-atlas.webp'],
 ['Amira','Reading circle','beige hijab and a green blouse','faces-v1-atlas.webp'],
 ['Rehab','Neighborhood bakery','mustard hijab','faces-v2-atlas.webp'],
 ['Kamal','Watch shop','gray beard and an olive jacket','faces-v2-atlas.webp'],
 ['Abeer','Lecture hall','red jacket and short hair','faces-v2-atlas.webp'],
 ['Mazen','Football field','denim jacket','faces-v2-atlas.webp'],
 ['Soad','Dental clinic','light gray hijab','faces-v2-atlas.webp'],
 ['Hazem','Post office','maroon sweater and a black beard','faces-v2-atlas.webp'],
 ['Rana','Language center','pearl earring and a turquoise blouse','faces-v2-atlas.webp'],
 ['Fouad','Vegetable market','thick white mustache','faces-v2-atlas.webp'],
 ['Heba','Engagement party','pink hijab','faces-v2-atlas.webp'],
 ['Wael','Car wash','gray collared shirt','faces-v3-atlas.webp'],
 ['Gamila','School theater','curly hair and a gold earring','faces-v3-atlas.webp'],
 ['Mounir','Secondhand bookstore','brown glasses and a white beard','faces-v3-atlas.webp'],
 ['Eman','Travel agency','black hijab and a camel coat','faces-v3-atlas.webp'],
 ['Ziad','Game arcade','orange hooded jacket','faces-v3-atlas.webp'],
 ['Lamia','Car showroom','blue striped shirt','faces-v3-atlas.webp'],
 ['Ramy','Wedding hall','gray tie and a thin mustache','faces-v3-atlas.webp'],
 ['Noha','Pharmacy','light purple hijab and gold glasses','faces-v3-atlas.webp'],
 ['Khaled','Company meeting','navy jacket and a short beard','faces-v3-atlas.webp'],
 ['Fatma','Walking club','short silver hair and a coral blouse','faces-v4-atlas.webp'],
 ['Amr','Carpentry workshop','brown leather jacket','faces-v4-atlas.webp'],
 ['Ghada','Zoo','green floral hijab','faces-v4-atlas.webp'],
 ['Sabry','Law office','gray suit and a bald head','faces-v4-atlas.webp'],
 ['Yasmin','Children\'s art studio','black braids and a yellow blouse','faces-v4-atlas.webp'],
 ['Medhat','Phone shop','metal glasses and a blue plaid shirt','faces-v4-atlas.webp']
];
export function memoryItem(index,difficulty,due){
 const [name,place,detail,image]=people[index];
 const askContext=difficulty>1 && due;
 return {id:'m'+index,image,faceSlot:index>=3?(index-3)%9:undefined,faceAtlas:index>=3?Math.floor((index-3)/9)+1:undefined,study:`${name} · ${place} · ${detail}`,
 question:askContext?'Type the name and the meeting place in the two boxes.':'Type the person\'s first name.',
 expected:askContext?[name,place]:[name],
 explanation:`The name is ${name}, and the meeting place is the ${place.toLowerCase()}. Picture ${name} there with the ${detail}, then try to bring the name back before you look again.`};
}
// Level 1 reasoning cases: stable id, topic, one best justified option (stored at answer 0;
// behaviorItem moves it to a balanced position when shown).
const basicBehaviors=[
  {
    "id": "beh_l1_01",
    "topic": "alternatives",
    "difficulty": 1,
    "evidence": "Dalia usually replies at the end of the week. Today she answered an urgent request right away, after a call from her manager.",
    "question": "How can we test the effect of the call without mixing it up with the urgency of the request?",
    "options": [
      "Compare how fast she answers similar urgent requests with a call and without one",
      "Compare today's reply with her reply to an ordinary request without a call",
      "Ask the manager why he called today"
    ],
    "answer": 0,
    "explanation": "If the urgency and the call change together, we can't tell which one made the difference. Comparing requests with the same urgency brings us closer to the answer."
  },
  {
    "id": "beh_l1_02",
    "topic": "alternatives",
    "difficulty": 1,
    "evidence": "Karim was late three times. On those same days, the bus he takes broke down. A coworker said Karim isn't reliable.",
    "question": "What would help us test how the bus affects his arrival times?",
    "options": [
      "Compare his arrival on breakdown days with normal days, for the same start time at work",
      "Compare how late he was on the three breakdown days only",
      "Compare his arrival with a coworker who starts an hour later"
    ],
    "answer": 0,
    "explanation": "If we only look at the breakdown days, we lose the comparison. His arrival times on normal days matter before we judge him."
  },
  {
    "id": "beh_l1_03",
    "topic": "confounding",
    "difficulty": 1,
    "evidence": "Hoda speaks up in one-to-one meetings and stays quiet in team meetings. The one-to-ones are about her own work, and the team meetings are about new topics.",
    "question": "How can we test the effect of the number of people in the room while keeping the topic the same?",
    "options": [
      "Ask her opinion on the same topic alone and with the team",
      "Ask her about her own work alone and about a new topic with the team",
      "Compare how much she speaks in two meetings with the same people on two different topics"
    ],
    "answer": 0,
    "explanation": "When the topic stays the same and only the number of people changes, it becomes less likely that a harder topic made the difference."
  },
  {
    "id": "beh_l1_04",
    "topic": "surprise-change",
    "difficulty": 1,
    "evidence": "Amr said yes to 8 of the last 10 invitations to play on Thursday. Today he said he has a meeting at the same time as the game, and he doesn't know yet if he can move it.",
    "question": "After the news about the meeting, what is the closest forecast?",
    "options": [
      "His chance of coming this Thursday is lower than usual",
      "His chance of coming is still exactly 8 in 10",
      "His chance of coming is lower on every Thursday from now on"
    ],
    "answer": 0,
    "explanation": "The meeting is only about this Thursday. Amr may still move it, so his absence isn't settled."
  },
  {
    "id": "beh_l1_05",
    "topic": "independent-evidence",
    "difficulty": 1,
    "evidence": "Three members turned down a proposal. Only one of them said the reason was the cost. The committee chair assumed that was the reason for all three.",
    "question": "How can he learn each person's reason without putting the answer in their mouth?",
    "options": [
      "Ask each one alone: \"Why did you turn it down?\"",
      "Ask each one alone: \"Was the cost the reason?\"",
      "Ask the member who objected to explain his view to the others first"
    ],
    "answer": 0,
    "explanation": "An open question leaves room for other reasons. Mentioning the cost in the question draws attention to it, even if it wasn't the main reason."
  },
  {
    "id": "beh_l1_06",
    "topic": "small-sample",
    "difficulty": 1,
    "evidence": "Salma missed one appointment when the reminder reached her late. She came the last two times the reminder arrived on time.",
    "question": "What would help us find out whether the timing of the reminder matters for her?",
    "options": [
      "Compare her attendance at similar appointments with early and late reminders",
      "Review only the times she came after an early reminder",
      "Count how many reminder messages she got during the month"
    ],
    "answer": 0,
    "explanation": "We have one missed appointment. To test the idea, we need to know when she came and when she didn't, in both cases."
  },
  {
    "id": "beh_l1_07",
    "topic": "base-rate",
    "difficulty": 1,
    "evidence": "Ahmed thought the waiter was ignoring him because his order was late. The restaurant was crowded at the time, and most customers who arrived with him also got their orders late.",
    "question": "Which explanation has the stronger evidence right now?",
    "options": [
      "The delay is a general problem at that time",
      "The waiter chose to delay Ahmed's order in particular",
      "The waiter delays only new customers' orders"
    ],
    "answer": 0,
    "explanation": "The delay hit most of the people who arrived with Ahmed. That points to a shared cause, and there is no evidence about Ahmed or about new customers in particular."
  },
  {
    "id": "beh_l1_08",
    "topic": "small-sample",
    "difficulty": 1,
    "evidence": "In your first padel match with Yasser, he arrived fifteen minutes late. You have booked another court for next week.",
    "question": "What can you say so far about how punctual he is?",
    "options": [
      "He was late once, and we need more appointments to know his habit",
      "He is usually about fifteen minutes late",
      "He is probably late only for games"
    ],
    "answer": 0,
    "explanation": "The fifteen minutes describe what happened once. To forecast his usual behavior, you need to see him at other appointments."
  },
  {
    "id": "beh_l1_09",
    "topic": "confirmation",
    "difficulty": 1,
    "evidence": "Nadia says her coworker replies a full day later most of the time. When we asked her, she only remembered the messages where he was late.",
    "question": "How can we test her claim about last month?",
    "options": [
      "Work out the share of replies that took a day or more, out of all the messages he answered",
      "Work out the average delay of his five slowest replies",
      "Look at the last message he answered on the same day"
    ],
    "answer": 0,
    "explanation": "\"Most\" means more than half. We need all his fast and slow replies to work out the share, and reply time alone doesn't reveal what he intends."
  },
  {
    "id": "beh_l1_10",
    "topic": "independent-evidence",
    "difficulty": 1,
    "evidence": "A neighbor sent you a message about a change to the building meeting time. Two other neighbors sent you the same message, copied from him, without checking with anyone else.",
    "question": "How many original sources are behind these messages?",
    "options": [
      "One source for all three messages",
      "Two sources, because two messages were copied",
      "Three, because each neighbor sent a message"
    ],
    "answer": 0,
    "explanation": "All three go back to the same neighbor. An independent check could come from the person who organizes the meeting."
  },
  {
    "id": "beh_l1_11",
    "topic": "surprise-change",
    "difficulty": 1,
    "evidence": "Rania gets to work at 9 every day on the same bus. Today the company announced the trip will leave half an hour late, and Rania will take it as usual.",
    "question": "If the journey takes the same time, when should she arrive today?",
    "options": [
      "Around 9:30",
      "Around 9, as usual",
      "Around 10"
    ],
    "answer": 0,
    "explanation": "Rania will leave half an hour later than usual. With the same journey time, she will arrive later by the same amount."
  },
  {
    "id": "beh_l1_12",
    "topic": "confounding",
    "difficulty": 1,
    "evidence": "A teacher noticed that students who choose to sit at the front get higher grades. He said moving any student to the front would raise their grade.",
    "question": "What other explanation links the choice of seat and the grades?",
    "options": [
      "More motivated students may choose the front and also study more",
      "Students at the front can see the board more clearly because of where they sit",
      "The teacher's voice reaches the front better because they are closer"
    ],
    "answer": 0,
    "explanation": "A clearer view and clearer sound are two ways the seat itself could matter. Earlier motivation could explain both the seat and the grades, even if the place has no effect."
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
   return {terms:t,misread:t[5]+b,rule:`Add ${b} each time.`};},
  m=>{const b=3+(m*5)%6,start=6*b+4+m%9,t=Array.from({length:6},(_,i)=>start-b*i);
   return {terms:t,misread:t[4]+b,rule:`Subtract ${b} each time.`};},
  m=>{const a=1+m%4,t=Array.from({length:6},(_,i)=>a*2**i);
   return {terms:t,misread:2*t[4]-t[3],rule:'Multiply each number by 2 to get the next one.'};}
 ],
 2:[
  m=>{const a=2+m%7,b=3+(m*3)%8,t=Array.from({length:6},(_,i)=>a+b*i+i*i);
   return {terms:t,misread:2*t[4]-t[3],rule:`The gaps start at ${b+1} and grow by two each time.`};},
  m=>{const a=2+m%6,d=1+m%4,t=Array.from({length:6},(_,i)=>a+d*(2**i-1));
   return {terms:t,misread:2*t[4]-t[3],rule:`The gap between numbers doubles: ${d}, then ${2*d}, then ${4*d}, and so on.`};},
  m=>{const t=[1+m%4,2+m%5];while(t.length<6)t.push(t.at(-1)+t.at(-2));
   return {terms:t,misread:2*t[4]-t[3],rule:'Each number is the sum of the two numbers before it.'};}
 ],
 3:[
  m=>{const a=2+m%7,b=3+(m*3)%8,t=Array.from({length:6},(_,i)=>a+b*Math.floor(i/2)+(i%2)*(b+3));
   return {terms:t,misread:2*t[4]-t[3],rule:`Split the odd positions from the even ones. Each of the two series grows by ${b}.`};},
  m=>{const a=2+m%4,b=1+m%5,t=[a];for(let i=1;i<6;i++)t.push(i%2?t[i-1]*2:t[i-1]+b);
   return {terms:t,misread:t[4]+b,rule:`Two steps take turns: multiply by 2, then add ${b}, then multiply by 2, and so on.`};},
  m=>{const triple=m%2===1,a=1+m%3,t=[a];for(let i=1;i<6;i++)t.push(triple?t[i-1]*3-1:t[i-1]*2+1);
   return {terms:t,misread:2*t[4]-t[3],rule:triple?'Each number is the one before it times 3, minus 1.':'Each number is the one before it times 2, plus 1.'};}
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
 return {id:'p'+index,family:`d${difficulty}-${family}`,evidence:terms.join('   ·   '),question:'Which number continues the pattern with the simplest rule among the choices?',options,answer:position,explanation:`${rule} The next number is ${answer}.`};
}
export function forecastItem(index,difficulty){
 const early=2+index%5, late=3+(index*3)%5, absent=2+(index*2)%5;
 const extra=difficulty===1?0:2+index%3;
 const n=early+late+absent+extra;
 return {id:'f'+index,evidence:`Similar cases: ${n}.\nWork started in the first week: ${early+extra}.\nStarted in the second week: ${late}.\nDid not start within two weeks: ${absent}.${difficulty===3?'\nThe new announcement gives no firm date, like the earlier cases.':''}`,question:'When might work on the station start?',weights:[early+extra,late,absent],explanation:'In this exercise, one of these cases is picked with equal chances. Divide the number of cases in each period by the total; that is the probability your estimate is compared with.'};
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
  const names=['Maryam','Laila','Dalia'];
  const colors=['green','blue','copper','purple'];
  const locations=['at the ticket window','next to the station clock','in the station café'];
  const person=names[v%3], other=names[(v+1)%3], color=colors[v%4], location=locations[v%3];
  return {details:[
   `${person} arrived at the station carrying a ${color} bag.`,
   `She met ${other} ${location} before buying her ticket.`,
   'She bought the ticket, then sat on a bench near the entrance.',
   'After sitting down, she wrote the train time in a notebook.',
   'Her phone rang after she wrote down the time, and she put the notebook in her bag.',
   'When the call ended, she went to the café.',
   'She came back to the bench after buying water.'
  ],questions:[
   {question:'What color was the bag?',options:colors.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%4,explanation:`The ${color} bag appeared at the start of the story.`},
   {question:`Where did ${person} meet ${other}?`,options:locations.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%3,explanation:`They met ${location} before she bought the ticket.`},
   {question:'What happened right after she bought the ticket?',options:['She sat near the entrance','She wrote down the time','She went to the café'],answer:0,explanation:'Sitting down came right after buying the ticket. Linking each event to the one before it helps keep events from blurring together.'},
   {question:'Which came first?',options:['Writing down the train time','The phone ringing','Putting the notebook in the bag'],answer:0,explanation:'She wrote down the time first, then the phone rang, then the notebook went into the bag.'},
   {question:'What did she buy at the café?',options:['A bottle of water','A cup of tea','Orange juice'],answer:0,explanation:'She went to the café after the call, then came back to the bench after buying water.'}
  ]};
 }},
 {key:'market',build(v){
  const names=['Karim','Youssef','Omar'];
  const fruits=['oranges','grapes','mangoes','guavas'];
  const prices=['35','45','55'];
  const person=names[v%3], fruit=fruits[v%4], price=prices[v%3];
  return {details:[
   `${person} stopped at a small market near the station and bought a kilo of ${fruit}.`,
   `He paid ${price} pounds and took his change from the seller.`,
   'He put the bag in his backpack, then asked which platform the train left from.',
   'He stood in a short line to top up his metro card.',
   'Then he remembered he had forgotten the bread, so he went back to the market.',
   'He bought two warm loaves from a bakery at the corner of the market.',
   'He caught the train moments before the doors closed.'
  ],questions:[
   {question:`What did ${person} buy at the market first?`,options:fruits.map(item=>'A kilo of '+item),answer:v%4,explanation:`The first thing he bought was a kilo of ${fruit}.`},
   {question:'How much did he pay the seller?',options:prices.map(item=>item+' pounds'),answer:v%3,explanation:`He paid ${price} pounds and took his change.`},
   {question:'What did he do after paying?',options:['He put the bag in his backpack','He stood in the top-up line','He went back to the market'],answer:0,explanation:'After paying, he put the bag in his backpack, then asked about the platform.'},
   {question:'Which came first?',options:['Topping up the metro card','Remembering the bread','Going back to the market'],answer:0,explanation:'He topped up the card first, then remembered the bread, then went back to the market.'},
   {question:'Where did he buy the bread?',options:['From a bakery at the corner of the market','From a kiosk inside the station','From a seller on the platform'],answer:0,explanation:'He bought two loaves from a bakery at the corner of the market, then caught the train.'}
  ]};
 }},
 {key:'library',build(v){
  const names=['Nour','Sara','Mona'];
  const topics=['cooking','the history of Cairo','growing plants','learning to draw'];
  const shelves=['first','third','last'];
  const person=names[v%3], topic=topics[v%4], shelf=shelves[v%3];
  return {details:[
   `${person} went into a small library near the station to borrow a book about ${topic}.`,
   `She found the book on the ${shelf} shelf.`,
   'The librarian wrote down a return date two weeks later.',
   'She sat by the window and read the first chapter.',
   'A staff member turned off the air conditioning, so she closed the book and left.',
   'On the way to the station, she bought a pencil.',
   'She used the pencil to write a note on a small slip of paper inside the book.'
  ],questions:[
   {question:'What was the book about?',options:topics.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%4,explanation:`${person} borrowed a book about ${topic}.`},
   {question:'Which shelf was the book on?',options:shelves.map(item=>'The '+item+' shelf'),answer:v%3,explanation:`The book was on the ${shelf} shelf.`},
   {question:'When is the book due back?',options:['In two weeks','In one week','In a month'],answer:0,explanation:'The librarian set the return date two weeks later.'},
   {question:'Which came first?',options:['Reading the first chapter','The air conditioning going off','Leaving the library'],answer:0,explanation:'She read the first chapter, then the air conditioning went off, then she left.'},
   {question:'What did she buy on the way to the station?',options:['A pencil','A small notebook','Another book'],answer:0,explanation:'She bought a pencil and used it to write a note inside the book.'}
  ]};
 }},
 {key:'umbrella',build(v){
  const names=['Tarek','Ahmed','Sameh'];
  const colors=['black','red','gray','yellow'];
  const minutes=['5','10','15'];
  const person=names[v%3], color=colors[v%4], wait=minutes[v%3];
  return {details:[
   `${person} left a ${color} umbrella in a taxi outside the station.`,
   `He noticed ${wait} minutes after getting out.`,
   'He went to the lost and found office inside the station.',
   'The clerk asked him for the taxi number, but he couldn\'t remember it.',
   'Then he remembered he had taken a photo of the fare receipt, so he took out his phone.',
   'The clerk found the driver\'s number in the photo of the receipt and called him.',
   'The driver came back with the umbrella half an hour later.'
  ],questions:[
   {question:'What color was the umbrella?',options:colors.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%4,explanation:`The umbrella was ${color}.`},
   {question:'How many minutes later did he notice the umbrella was gone?',options:minutes.map(item=>`After ${item} minutes`),answer:v%3,explanation:`He noticed ${wait} minutes after getting out.`},
   {question:'Where did he go after he noticed?',options:['The lost and found office','The taxi stand','The police station'],answer:0,explanation:'He went to the lost and found office inside the station.'},
   {question:'Which came first?',options:['The clerk asking for the taxi number','Remembering the photo of the receipt','Taking out his phone'],answer:0,explanation:'The clerk asked first, then he remembered the photo of the receipt, then he took out his phone.'},
   {question:'How did the umbrella come back?',options:['The driver brought it after the clerk called','He found it in the lost and found office','The driver sent it with a coworker'],answer:0,explanation:'The clerk called the driver, and he came back with the umbrella half an hour later.'}
  ]};
 }},
 {key:'pharmacy',build(v){
  const names=['Hala','Rana','Salma'];
  const items=['headache medicine','cough syrup','burn cream','eye drops'];
  const times=['after meals','before bed','in the morning'];
  const person=names[v%3], item=items[v%4], time=times[v%3];
  return {details:[
   `${person} went into the neighborhood pharmacy to buy ${item}.`,
   `The pharmacist advised her to use it ${time}.`,
   'She paid, then asked what time the pharmacy closes.',
   'She read the leaflet inside the box while standing by the door.',
   'Then a message came from her sister asking her to buy tissues.',
   'She went back to the shelf and bought a small box of tissues.',
   'On the way home, she stopped at the bakery.'
  ],questions:[
   {question:`What did ${person} buy at the pharmacy first?`,options:items.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%4,explanation:`She went into the pharmacy to buy ${item}.`},
   {question:'When did the pharmacist advise her to use it?',options:times.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%3,explanation:`The pharmacist advised her to use it ${time}.`},
   {question:'What did she do after paying?',options:['She asked what time it closes','She sat and waited for the pharmacist','She called her sister'],answer:0,explanation:'After paying, she asked what time the pharmacy closes.'},
   {question:'Which came first?',options:['Reading the leaflet','Her sister\'s message arriving','Buying the tissues'],answer:0,explanation:'She read the leaflet first, then her sister\'s message came, then she bought the tissues.'},
   {question:'Where did she stop on the way home?',options:['At the bakery','At the post office','At her sister\'s house'],answer:0,explanation:'After buying the tissues, she stopped at the bakery on the way home.'}
  ]};
 }},
 {key:'post',build(v){
  const names=['Hassan','Walid','Bassem'];
  const things=['a letter','a small parcel','a greeting card','printed photos'];
  const windows=['second','fourth','sixth'];
  const person=names[v%3], thing=things[v%4], window=windows[v%3];
  return {details:[
   `${person} went to the post office to send ${thing} to his friend in Aswan.`,
   `He waited his turn, then went to the ${window} window.`,
   'The clerk wrote the address on the receipt and asked him to sign it.',
   'He left the office and put the receipt in his wallet.',
   'Then he noticed it had started to rain, so he stood under the awning at the entrance.',
   'When the rain stopped, he called his friend to tell him what he had sent.',
   'His friend said he would stop by the post office on Thursday.'
  ],questions:[
   {question:`What did ${person} send to his friend?`,options:things.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%4,explanation:`He sent ${thing} to his friend in Aswan.`},
   {question:'Which window did he go to?',options:windows.map(item=>'The '+item+' window'),answer:v%3,explanation:`He went to the ${window} window after waiting his turn.`},
   {question:'What did the clerk ask him to do?',options:['Sign the receipt','Pay an extra fee','Show his ID card'],answer:0,explanation:'The clerk wrote the address on the receipt and asked him to sign it.'},
   {question:'Which came first?',options:['Putting the receipt in his wallet','The rain starting','Standing under the awning'],answer:0,explanation:'He put the receipt in his wallet, then the rain started, then he stood under the awning.'},
   {question:'When will his friend stop by the post office?',options:['On Thursday','On Saturday','On Monday'],answer:0,explanation:'His friend said on the call that he would stop by on Thursday.'}
  ]};
 }},
 {key:'park',build(v){
  const names=['Farida','Yasmin','Abeer'];
  const items=['a book','a sketchbook','a camera','a picnic basket'];
  const spots=['the fountain','the sycamore tree','the east gate'];
  const person=names[v%3], item=items[v%4], spot=spots[v%3];
  return {details:[
   `${person} went to the public park in the morning with ${item}.`,
   `She sat on a bench next to ${spot}.`,
   'A child came up to her asking about a ball he had lost.',
   'She helped him look until they found the ball under the fence.',
   'Afterwards, the child\'s mother thanked her and gave her an orange.',
   'Before noon, the guard started watering the grass, so she moved to another bench.',
   'She stayed there until lunchtime.'
  ],questions:[
   {question:'What did she take with her to the park?',options:items.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%4,explanation:`She went to the park with ${item}.`},
   {question:'Where did she sit first?',options:spots.map(item=>'Next to '+item),answer:v%3,explanation:`She sat on a bench next to ${spot}.`},
   {question:'What did the child ask her about?',options:['A ball he had lost','When the park closes','Where his mother was'],answer:0,explanation:'The child came up to her asking about a ball he had lost.'},
   {question:'Which came first?',options:['Finding the ball','The mother thanking her','Getting the orange'],answer:0,explanation:'They found the ball first, then the child\'s mother thanked her and gave her an orange.'},
   {question:'Why did she move to another bench?',options:['The guard started watering the grass','The sun got too strong','The child came back to play near her'],answer:0,explanation:'The guard started watering the grass before noon, so she moved to another bench.'}
  ]};
 }},
 {key:'clinic',build(v){
  const names=['Mostafa','Khaled','Ramy'];
  const hours=['4','5','6','7'];
  const floors=['second','third','fifth'];
  const person=names[v%3], hour=hours[v%4], floor=floors[v%3];
  return {details:[
   `${person} had an appointment at the dental clinic at ${hour} pm.`,
   `He took the elevator to the ${floor} floor.`,
   'The nurse asked him to fill in a short form.',
   'After filling in the form, he read a travel magazine.',
   'Then the dentist called his name, so he left the magazine on the table.',
   'The dentist said the tooth needed a small filling.',
   'He booked another appointment ten days later.'
  ],questions:[
   {question:'When was his appointment at the clinic?',options:hours.map(item=>'At '+item+' pm'),answer:v%4,explanation:`The appointment was at ${hour} pm.`},
   {question:'Which floor did he go up to?',options:floors.map(item=>'The '+item+' floor'),answer:v%3,explanation:`He took the elevator to the ${floor} floor.`},
   {question:'What did the nurse ask him to do?',options:['Fill in a short form','Pay for the visit in advance','Wait outside'],answer:0,explanation:'The nurse asked him to fill in a short form.'},
   {question:'Which came first?',options:['Reading the travel magazine','The dentist calling his name','Leaving the magazine on the table'],answer:0,explanation:'He read the magazine, then the dentist called him, so he left it on the table.'},
   {question:'When is his next appointment?',options:['In ten days','In a week','In a month'],answer:0,explanation:'After the dentist mentioned the filling, he booked an appointment ten days later.'}
  ]};
 }},
 {key:'tailor',build(v){
  const names=['Enas','Maha','Rehab'];
  const clothes=['a blue dress','a gray coat','black trousers','a white shirt'];
  const lengths=['3','4','5'];
  const person=names[v%3], cloth=clothes[v%4], length=lengths[v%3];
  return {details:[
   `${person} took ${cloth} to the tailor to be shortened.`,
   `She asked for it to be shortened by ${length} centimeters.`,
   'The tailor said it would be ready on Sunday.',
   'She paid half the price and got a handwritten receipt.',
   'At the door, she remembered she needed buttons, so she bought six buttons from the shop next door.',
   'On the way, she met her neighbor and told her about the tailor.',
   'The neighbor said she would take him an old dress to alter.'
  ],questions:[
   {question:`What did ${person} take to the tailor?`,options:clothes.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%4,explanation:`She took ${cloth} to the tailor to be shortened.`},
   {question:'By how many centimeters did she ask to shorten it?',options:lengths.map(item=>item+' centimeters'),answer:v%3,explanation:`She asked for it to be shortened by ${length} centimeters.`},
   {question:'When will it be ready?',options:['On Sunday','On Tuesday','In an hour'],answer:0,explanation:'The tailor said it would be ready on Sunday.'},
   {question:'Which came first?',options:['Paying half the price','Remembering the buttons','Buying the buttons'],answer:0,explanation:'She paid half the price, then remembered the buttons at the door, then bought them.'},
   {question:'What did the neighbor say?',options:['She would take him an old dress','She doesn\'t know this tailor','She knows another tailor'],answer:0,explanation:'The neighbor said she would take him an old dress to alter.'}
  ]};
 }},
 {key:'bicycle',build(v){
  const names=['Ziad','Marwan','Ayman'];
  const parts=['the brakes','the chain','the front tire','the bell'];
  const costs=['60','80','100'];
  const person=names[v%3], part=parts[v%4], cost=costs[v%3];
  return {details:[
   `${person} took his bicycle to a small workshop to fix ${part}.`,
   `The mechanic asked for ${cost} pounds.`,
   'He waited on a wooden chair next to the workshop door.',
   'While he waited, the mechanic also pumped up the back tire for free.',
   'Then he tried the bicycle in the side street.',
   'He paid and thanked the mechanic for pumping up the tire.',
   'Then he rode the bicycle to his grandfather\'s house nearby.'
  ],questions:[
   {question:'What did the bicycle need fixing?',options:parts.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%4,explanation:`He took his bicycle to the workshop to fix ${part}.`},
   {question:'How much did the mechanic ask for?',options:costs.map(item=>item+' pounds'),answer:v%3,explanation:`The mechanic asked for ${cost} pounds.`},
   {question:'Where did he wait?',options:['On a chair next to the workshop door','In his brother\'s car','In the café across the street'],answer:0,explanation:'He waited on a wooden chair next to the workshop door.'},
   {question:'Which came first?',options:['Pumping up the back tire','Trying the bicycle','Paying'],answer:0,explanation:'The mechanic pumped up the tire, then he tried the bicycle, then he paid.'},
   {question:'Where did he ride the bicycle in the end?',options:['To his grandfather\'s house','To the club','To school'],answer:0,explanation:'After paying, he rode the bicycle to his grandfather\'s house nearby.'}
  ]};
 }},
 {key:'gift',build(v){
  const names=['Reem','Doaa','Aya'];
  const gifts=['a wristwatch','a photo frame','a wool scarf','a box of colored pencils'];
  const papers=['gold','silver','red'];
  const person=names[v%3], gift=gifts[v%4], paper=papers[v%3];
  return {details:[
   `${person} bought ${gift} as a present for her cousin.`,
   `The seller wrapped the present in ${paper} paper.`,
   'On the card, she wrote her own name and her cousin\'s name.',
   'She got on the bus and held the present on her lap.',
   'She got off at the wrong stop, so she walked ten minutes to her aunt\'s house.',
   'She arrived shortly after the candles were blown out.',
   'Her cousin opened the present in front of everyone and smiled.'
  ],questions:[
   {question:'What did she buy as a present?',options:gifts.map(item=>item[0].toUpperCase()+item.slice(1)),answer:v%4,explanation:`She bought ${gift} as a present for her cousin.`},
   {question:'What paper was the present wrapped in?',options:papers.map(item=>item[0].toUpperCase()+item.slice(1)+' paper'),answer:v%3,explanation:`The seller wrapped the present in ${paper} paper.`},
   {question:'What did she write on the card?',options:['Her name and her cousin\'s name','A line of poetry','The date of the party'],answer:0,explanation:'On the card, she wrote her own name and her cousin\'s name.'},
   {question:'Which came first?',options:['Getting on the bus','Getting off at the wrong stop','Walking to her aunt\'s house'],answer:0,explanation:'She got on the bus, then got off at the wrong stop, then walked to the house.'},
   {question:'When did she arrive at the party?',options:['Shortly after the candles were blown out','Before the party started','After the party ended'],answer:0,explanation:'She arrived shortly after the candles were blown out.'}
  ]};
 }},
 {key:'museum',build(v){
  const names=['Samy','Hany','Emad'];
  const halls=['mummies','ancient jewelry','coins','pottery'];
  const prices=['20','30','40'];
  const person=names[v%3], hall=halls[v%4], price=prices[v%3];
  return {details:[
   `${person} visited the museum and went first to the ${hall} hall.`,
   `He paid ${price} pounds for the ticket.`,
   'The guard asked him to leave his bag at the entrance.',
   'He joined a tour led by a guide who spoke in a calm voice.',
   'The tour stopped for a long time in front of a small statue of a cat.',
   'He bought a postcard with a picture of the statue.',
   'Then he picked up his bag and left half an hour before closing.'
  ],questions:[
   {question:'Which hall did he visit first?',options:halls.map(item=>'The '+item+' hall'),answer:v%4,explanation:`He went first to the ${hall} hall.`},
   {question:'How much did he pay for the ticket?',options:prices.map(item=>item+' pounds'),answer:v%3,explanation:`He paid ${price} pounds for the ticket.`},
   {question:'What did the guard ask him to do?',options:['Leave his bag at the entrance','Turn off his phone','Wait until the tour started'],answer:0,explanation:'The guard asked him to leave his bag at the entrance.'},
   {question:'Which came first?',options:['Joining the tour','Stopping at the statue','Buying the postcard'],answer:0,explanation:'He joined the tour, then it stopped at the statue, then he bought the postcard.'},
   {question:'What did he buy at the museum?',options:['A postcard','A museum booklet','A small statue'],answer:0,explanation:'He bought a postcard with a picture of the statue before he left.'}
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
 const signal=favorable?'confirms the shipment has left the warehouse':'says the shipment has not left the warehouse yet';
 return {
  id:'u'+index,
  prior:successes,
  positiveSuccess,
  positiveFailure,
  evidence:`These are the results of 100 similar shipments:\nArrived before six: ${successes}.\nLate: ${failures}.`,
  update:`A message arrived that ${signal}. In the same record, this message appeared in ${positiveSuccess} of the on-time cases and in ${positiveFailure} of the late cases.`,
  explanation:`Once the message arrives, compare only the cases where the message appeared. There are ${positiveSuccess+positiveFailure} of them, and the shipment arrived on time in ${positiveSuccess}. These are the cases that help you estimate the chance of arriving on time after the new message.`
 };
}

// Visual patterns. The app shows them on even counts only, so k=floor(index/2) reaches
// every family and every answer slot.
const visualSlots=[0,2,1,3,1,0,2,0,3,1,3,2];
export function visualPatternItem(index, difficulty) {
 const k=Math.floor(index/2);
 const family=k%3, m=Math.floor(k/3), offset=m%3;
 const shapes=['circle','square','triangle'];
 const shapeNames=['circle','square','triangle'];
 const colorNames=['copper','turquoise'];
 const shapeAt=p=>family===0?(p+offset)%3:family===1?((offset-p)%3+3)%3:(Math.floor((p+m%2)/2)+offset)%3;
 const colorAt=p=>difficulty<2?0:family===1?Math.floor(p/2)%2:(p+family/2)%2;
 const largeAt=p=>difficulty<3?false:family===1?p%2===1:Math.floor((p+family/2)/2)%2===1;
 const card=(shapeIndex,color,large)=>({shape:shapes[shapeIndex],color,large,label:`${large?'Large':'Small'} ${colorNames[color]} ${shapeNames[shapeIndex]}`});
 const at=p=>card(shapeAt(p),colorAt(p),largeAt(p));
 const sequence=Array.from({length:5},(_,i)=>at(i));
 const target=at(5), shapeIndex=shapes.indexOf(target.shape);
 const options=[card((shapeIndex+1)%3,target.color,target.large),card(shapeIndex,1-target.color,target.large),card(shapeIndex,target.color,!target.large)];
 const answer=(visualSlots[k%12]+Math.floor(k/12))%4;
 options.splice(answer,0,target);
 const shapeRule=['The shapes repeat in order: circle, square, triangle. ','The shapes repeat in reverse order: triangle, square, circle. ','Each shape appears twice in a row, in order: circle, square, triangle. '][family];
 return {
  id:'v'+index,family:`d${difficulty}-${family}`,sequence,options,answer,
  question:'Which card continues the sequence from left to right?',
  explanation:shapeRule+
   (difficulty<2?'The color stays the same. ':family===1?'The color switches between copper and turquoise every two cards. ':'The color switches between copper and turquoise with every card. ')+
   (difficulty<3?'The size stays the same. ':family===1?'The size switches with every card. ':'The size changes every two cards. ')+
   'The next card is the '+target.label.toLowerCase()+'.'
 };
}
