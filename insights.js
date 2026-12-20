// Descriptive within-task feedback, not an estimate of general cognitive ability.
export const BANK_VERSION='expanded-1';
export const bankVersionFor=skill=>skill==='behavior'?'behavior-2':BANK_VERSION;
export const tips={
 memory:'اربط الاسم بتفصيلة واضحة في الوجه ومكان اللقاء، وقل الرابط لنفسك مرة قبل الاسترجاع.',
 events:'قسّم القصة لمشاهد قصيرة، واربط كل حدث بما سبقه بدل محاولة حفظ الكلمات.',
 patterns:'افحص الشكل واللون والحجم كلًّا على حدة، وفي الأرقام جرّب الفروق ثم المواقع المتبادلة.',
 behavior:'ارجع للموقف واسأل نفسك إيه اللي اتقال فعلًا وإيه اللي افترضته من عندك.',
 forecast:'ابدأ بنسب الحالات المشابهة، ووزّع تقديرك على أكثر من موعد؛ النتيجة الواحدة لا تكفي للحكم.',
 updates:'بعد الدليل الجديد، قارن الحالات التي ظهر فيها الدليل فقط، حتى لو خالف توقّعك الأول.'
};
export const tipsEn={
 memory:'Link the name to a clear detail in the face and to the meeting place, and say the link to yourself once before you recall.',
 events:'Split the story into short scenes, and link each event to the one before it instead of memorizing the words.',
 patterns:'Check shape, color and size one at a time. With numbers, try the gaps first, then alternating positions.',
 behavior:'Go back to the situation and ask yourself what was actually said and what you assumed yourself.',
 forecast:'Start from the share of similar cases, and spread your estimate over more than one time; a single result is not enough to judge.',
 updates:'After new evidence, compare only the cases where the evidence appeared, even if it goes against your first guess.'
};
export function insight(history,skill,difficulty){
 const eligible=history.filter(x=>x.skill===skill&&x.difficulty===difficulty&&x.bankVersion===bankVersionFor(skill)&&typeof x.correct==='boolean'&&x.assisted!==true&&(skill!=='memory'||x.delayed===true));
 // Compare distinct items only; repeated exposure can inflate apparent gains.
 const seen=new Set();
 const candidates=skill==='memory'?[...eligible].reverse():eligible;
 const selected=candidates.filter(x=>{const key=x.contentKey??x.itemId;return typeof key==='string'&&!seen.has(key)&&seen.add(key);});
 const unique=skill==='memory'?selected.reverse():selected;
 const metric=skill==='forecast'?'timing':skill==='updates'?'referenceError':'accuracy';
 const rows=unique.filter(x=>metric==='accuracy'||Number.isFinite(x[metric])&&x[metric]>=0&&x[metric]<=1);
 const score=xs=>xs.reduce((sum,x)=>sum+(metric==='accuracy'?Number(x.correct):x[metric]),0)/xs.length;
 if(rows.length<10)return {ready:false,count:rows.length,needed:10-rows.length,metric};
 const before=rows.slice(-10,-5),after=rows.slice(-5);
 return {ready:true,count:rows.length,metric,before:score(before),after:score(after)};
}

export function comparisonDifficulty(history,skill,fallback=1){return history.filter(x=>x.skill===skill&&x.bankVersion===bankVersionFor(skill)&&Number.isInteger(x.difficulty)).at(-1)?.difficulty??fallback;}
