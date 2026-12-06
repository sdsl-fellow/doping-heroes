import {firstBookSource} from './book-progress.mjs';
// Stable IDs shared by reading rewards and the number of books drawn on each map.
export function readingSourceIds(index){
 if(index===0)return [firstBookSource(0),'SE02-ATOMS-2026'];
 const count=({2:3,3:2,4:2,5:3,6:3,8:2,9:2})[index]??1;
 return Array.from({length:count},(_,i)=>`STAGE-${index+1}-BOOK-${i+1}`);
}
