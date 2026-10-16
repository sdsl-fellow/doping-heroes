// Stage indexes and experiment completion IDs use the same zero-based layout.
// Stages 4–5 clear with the general quiz alone; Stage 6 still requires its MOSFET puzzle.
// Add required experiment IDs here as new stage experiments are introduced.
/** @type {Record<number, number[]>} */
export const requiredStageExperiments={0:[0],1:[1],2:[2],3:[],4:[],5:[5]};

export function missingStageExperiments(save,stageIndex){
 const completed=save?.puzzle_completed??[];
 return (requiredStageExperiments[stageIndex]??[]).filter(id=>!completed.includes(id));
}
