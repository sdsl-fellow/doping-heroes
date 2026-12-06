// Stages 1–2 retain compatibility with the earlier v25 deployments.
// Later stages open only when the deployed server explicitly supports them.
export const translationContentStages=[1,2,3,4,5,6,7,9,10,11];
export function supportedTranslationStages(response){
 return [...new Set([1,...((response?.apiVersion??0)>=25?[2]:[]),
  ...(response?.translationStages??[]).filter(stage=>translationContentStages.includes(stage))])];
}
export const translationAvailable=(area,stages)=>translationContentStages.some(stage=>area===`stage-${stage}`&&stages.includes(stage));
