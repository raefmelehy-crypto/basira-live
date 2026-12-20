export const MEMORY_COUNT=36;
export const DAY = 86400000;
export const skills = {
 memory:['الوجوه والأسماء','تعرّف على شخص جديد، ثم تذكّر اسمه بعد قليل وفي لقاء لاحق.'],
 events:['تفاصيل القصة','اقرأ قصة قصيرة، ثم تذكّر ما حدث فيها وبأي ترتيب.'],
 patterns:['الأنماط','اكتشف القاعدة التي تربط العناصر، واختر ما يأتي بعدها.'],
 behavior:['فهم التصرفات','اختر أعدل طريقة لفهم سبب تصرّف شخص قبل الحكم عليه.'],
 forecast:['التوقّع والتوقيت','وزّع تقديرك على المواعيد الممكنة لحدث قادم.'],
 updates:['معلومة جديدة','قدّر احتمالًا، ثم عدّله بهدوء عندما تصلك معلومة جديدة.']
};
export const skillsEn = {
 memory:['Faces and names','Meet someone new, then recall their name a little later and at a later meeting.'],
 events:['Story details','Read a short story, then recall what happened in it and in what order.'],
 patterns:['Patterns','Find the rule that links the items, and pick what comes next.'],
 behavior:['Reading behavior','Pick the fairest way to understand why someone acted as they did, before judging them.'],
 forecast:['Forecasting and timing','Spread your estimate across the possible times of an upcoming event.'],
 updates:['New information','Estimate a probability, then adjust it calmly when new information arrives.']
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
