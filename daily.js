// The daily session: one short mixed round across the six tracks, about five minutes.
// Nothing new is stored. Each attempt made inside the session carries daily:'YYYY-MM-DD',
// and the streak is read back from those attempts, so backups and old devices need no change.
export const DAILY_TRACKS=['memory','events','patterns','behavior','forecast','updates'];
export const DAILY_MINUTES=5;
export const DAY_MIN_ANSWERS=3; // a day counts toward the streak once three answers are in

const pad=n=>String(n).padStart(2,'0');
export function dayKey(ts=Date.now()){
 const d=new Date(ts);
 return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
}
const validDay=day=>typeof day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day);
// Whole days between two local dates, counted on the calendar so clock changes do not matter.
function dayNumber(day){const [y,m,d]=day.split('-').map(Number);return Date.UTC(y,m-1,d)/86400000;}

// Same order for everyone on the same day, different from one day to the next.
export function sessionOrder(day){
 let seed=0;for(const ch of String(day))seed=(seed*31+ch.charCodeAt(0))>>>0;
 const order=[...DAILY_TRACKS];
 for(let i=order.length-1;i>0;i--){
  seed=(seed*1103515245+12345)>>>0;
  const j=seed%(i+1);[order[i],order[j]]=[order[j],order[i]];
 }
 return order;
}

export function dailyAttempts(history,day){
 return history.filter(x=>x.daily===day);
}

// The next track to play today, or undefined when the round is over.
// skip lists tracks that have nothing to offer right now (no face due, for example).
export function nextTrack(history,day,{skip=[],startedAt,now=Date.now()}={}){
 const done=dailyAttempts(history,day);
 if(timeUp(done,startedAt,now))return undefined;
 const played=new Set(done.map(x=>x.skill));
 return sessionOrder(day).find(t=>!played.has(t)&&!skip.includes(t));
}

// Five minutes is a soft limit: the round ends at the next answer once at least three are in.
export function timeUp(done,startedAt,now=Date.now()){
 if(done.length<DAY_MIN_ANSWERS)return false;
 const start=Number.isFinite(startedAt)?startedAt:Math.min(...done.map(x=>x.at));
 return now-start>=DAILY_MINUTES*60000;
}

export function streak(history,today=dayKey()){
 const counts=new Map();
 for(const x of history)if(validDay(x.daily))counts.set(x.daily,(counts.get(x.daily)??0)+1);
 const days=[...counts].filter(([,n])=>n>=DAY_MIN_ANSWERS).map(([d])=>dayNumber(d)).sort((a,b)=>a-b);
 let best=0,run=0,prev;
 for(const d of days){run=prev!==undefined&&d-prev===1?run+1:1;best=Math.max(best,run);prev=d;}
 const set=new Set(days),t=dayNumber(today);
 const todayDone=set.has(t);
 let current=0;
 for(let d=todayDone?t:t-1;set.has(d);d--)current++;
 return {current,best,todayDone,today:counts.get(today)??0};
}
