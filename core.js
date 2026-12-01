export const DAY = 86400000;
export const skills = {
 memory:['الوجوه والأسماء','اربط الاسم بالوجه والمكان ثم استرجعه بعد فاصل.'],
 events:['ذاكرة الأحداث','أعد بناء الموقف واربط الأشخاص بتسلسل ما حدث.'],
 patterns:['الأنماط الخفية','اختبر القاعدة على كل الأدلة قبل استخدامها.'],
 behavior:['قراءة السلوك','وازن بين التفسيرات واطلب الدليل الذي يفرّق بينها.'],
 forecast:['التوقع والتوقيت','حدّد احتمال الحدث واربطه بموعد واضح.'],
 updates:['تحديث التوقع','راجع تقديرك عندما يصل دليل يغيّر الصورة.']
};
export function recent(history, skill){return history.filter(entry=>entry.skill===skill);}
export function level(history, skill){
 const answers=recent(history,skill).slice(-5);
 if(answers.some(entry=>Number.isInteger(entry.difficulty))){
  const current=answers.at(-1).difficulty;
  const sameLevel=answers.filter(entry=>entry.difficulty===current);
  if(sameLevel.length<5)return current;
  const accuracy=sameLevel.filter(entry=>entry.correct).length/5;
  if(accuracy>=0.8)return Math.min(current+1,3);
  if(accuracy<0.5)return Math.max(current-1,1);
  return current;
 }
 if(answers.length<3)return 1;
 const accuracy=answers.filter(entry=>entry.correct).length/answers.length;
 return accuracy>=0.8?3:accuracy>=0.5?2:1;
}
export function conditionalProbability(positiveWithEvent,positiveWithoutEvent){
 return 100*positiveWithEvent/(positiveWithEvent+positiveWithoutEvent);
}
export function recallDelay(previous, correct, now){
 const stage=correct?Math.min((previous?.stage??0)+1,4):0;
 return {stage,due:now+[10*60000,DAY,3*DAY,7*DAY,14*DAY][stage]};
}
export function brier(probability,outcome){return (probability/100-Number(outcome))**2;}
export function timingScore(probabilities, outcome){
 let cumulative=0;
 return probabilities.slice(0,-1).reduce((score,p,i)=>{
  cumulative+=p/100;
  return score+(cumulative-Number(outcome<=i))**2;
 },0)/(probabilities.length-1);
}
