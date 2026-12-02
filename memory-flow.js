import {recallDelay} from './core.js';
const normalize=value=>String(value??'').trim().replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ');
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
export function gradeMemory(expected,name,place=''){
 const aliases={'ناديه':['ناديا'],'ساره':['سارا'],'ليلي':['ليلا']};
 const target=normalize(expected[0]),answer=normalize(name);
 const nameCorrect=answer===target||(aliases[target]??[]).includes(answer);
 const contextCorrect=expected.length<2||normalize(place)===normalize(expected[1]);
 return {correct:nameCorrect&&contextCorrect,nameCorrect,contextCorrect};
}
