import {recallDelay} from './core.js';
const normalize=value=>String(value??'').trim().toLowerCase().replace(/[’']/g,"'").replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ');
export function knownFace(history,index){return history.some(x=>x.skill==='memory'&&(x.memoryIndex===index||x.itemId==='m'+index));}
export function memoryFlow({previous,history,index,delayedRequested=false,now=Date.now()}){
 const delayed=Boolean(delayedRequested&&previous?.due<=now&&knownFace(history,index));
 return {phase:delayed?'recall':'study',delayed};
}
export function readyForRecall(flow){if(flow.phase!=='study')throw Error('Study must precede immediate recall');flow.phase='recall';}
export function showStudyAgain(flow){flow.phase='study';flow.delayed=false;}
export function memorySchedule(flow,previous,correct,now){
 // Seeing an old answer is practice, not proof of delayed retention. Preserve a future review earned earlier; relearn a due face again in ten minutes.
 if(previous&&!flow.delayed)return previous.due>now?previous:recallDelay(undefined,false,now);
 return recallDelay(previous,correct,now);
}
// expected[i] is one accepted answer or a list of them (the English edition also accepts the Arabic name).
const englishNames={maryam:['mariam','miriam','maryem','mariem'],hisham:['hesham'],laila:['layla','leila','laila','lila','leyla'],nadia:['nadya'],adel:['adil'],sara:['sarah'],youssef:['yousef','yusuf','youssif','yousif','yusef','joseph'],mona:['muna'],sherif:['sharif','cherif'],dina:['deena'],tarek:['tarik','tareq','tariq'],amira:['ameera','amirah'],rehab:['rihab','rehaab'],kamal:['kamel'],abeer:['abir'],mazen:['mazin'],soad:['suad','souad'],hazem:['hazim'],rana:['ranaa'],fouad:['fuad','foad'],heba:['hiba'],wael:['wail'],gamila:['jamila','jameela','gameela'],mounir:['munir','monir'],eman:['iman','imane','emaan'],ziad:['ziyad','zeyad','ziyaad'],lamia:['lamiaa','lamya','lamiya'],ramy:['rami'],noha:['nuha'],khaled:['khalid'],fatma:['fatima','fatmah','fatema'],amr:['amro','amru'],ghada:['ghadah'],sabry:['sabri'],yasmin:['yasmine','yasmeen','jasmine'],medhat:['midhat','medhet']};
const englishPlaces={'train station':['station','railway station','the station'],'station café':['station cafe','cafe at the station','café at the station','station coffee shop'],'downtown bookshop':['downtown bookstore','bookshop downtown','bookstore downtown','downtown library'],'plant nursery':['nursery','neighborhood plant nursery','neighbourhood plant nursery'],'football field':['soccer field','football pitch','soccer pitch','pitch'],'sports club':['club','gym'],'public library':['library'],'secondhand bookstore':['secondhand bookshop','second hand bookstore','second-hand bookstore','used bookstore','old bookstore','old bookshop'],'game arcade':['arcade','games arcade'],'zoo':['the zoo'],'pharmacy':['chemist','drugstore'],'post office':['post'],'vegetable market':['market','veg market'],'neighborhood bakery':['bakery','neighbourhood bakery'],'neighborhood trip':['neighbourhood trip','trip'],"children's art studio":['art studio','childrens art studio','kids art studio'],'company meeting':['work meeting','office meeting'],'dental clinic':['dentist','dentist clinic','dentists'],'language center':['language centre','language school'],'photography workshop':['photo workshop','photography class'],'car showroom':['showroom','car dealership'],'art gallery':['gallery','art exhibition']};
export function gradeMemory(expected,name,place=''){
 const list=value=>Array.isArray(value)?value:[value];
 const aliases={'ناديه':['ناديا'],'ساره':['سارا'],'ليلي':['ليلا'],...englishNames};
 const answer=normalize(name);
 const nameCorrect=list(expected[0]).some(value=>{const target=normalize(value);return answer===target||(aliases[target]??[]).includes(answer);});
 const cleanPlace=value=>normalize(value).replace(/^في +/,'').replace(/^(at|in|on)\s+/,'').replace(/^the\s+/,'').replace(/[.،,؟!?]+$/,'').trim();
 const places={'معرض الكتب':['معرض الكتاب'],'محطة القطار':['محطة القطر','محطة القطارات'],'النادي الرياضي':['النادي'],'مقهى المحطة':['قهوة المحطة'],'الصيدلية':['صيدلية','الاجزخانة'],'مكتب البريد':['البريد'],'سوق الخضار':['سوق الخضرة'],'ملعب الكرة':['الملعب'],'حديقة الحيوان':['جنينة الحيوانات'],...englishPlaces};
 const contextCorrect=expected.length<2||list(expected[1]).some(target=>[target,...(places[target]??places[normalize(target)]??[])].some(x=>cleanPlace(x)===cleanPlace(place)));
 return {correct:nameCorrect&&contextCorrect,nameCorrect,contextCorrect};
}
