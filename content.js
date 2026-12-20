// The question bank in the language of this visit. Both banks hold the same items with the
// same ids and answer positions. keySource is the Arabic item: the app builds contentKey from
// it, so an item counts as the same item in comparisons whichever language it was answered in.
import {isEn} from './i18n.js';
import * as ar from './bank.js';
import * as en from './bank-en.js';
const pick=name=>(...args)=>{
 const base=ar[name](...args);
 if(!isEn)return {...base,keySource:base};
 return {...en[name](...args),keySource:base};
};
export const behaviorItem=pick('behaviorItem');
export const patternItem=pick('patternItem');
export const forecastItem=pick('forecastItem');
export const eventItem=pick('eventItem');
export const updateItem=pick('updateItem');
export const visualPatternItem=pick('visualPatternItem');
// A face answer is right in either language: the English spelling or the Arabic name.
export function memoryItem(...args){
 const base=ar.memoryItem(...args);
 if(!isEn)return {...base,keySource:base};
 const item=en.memoryItem(...args);
 return {...item,accept:item.expected.map((value,i)=>[value,base.expected[i]]),keySource:base};
}
