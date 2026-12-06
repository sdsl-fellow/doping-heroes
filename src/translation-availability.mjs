// Stages 1–2 retain compatibility with the earlier v25 deployments.
// Later stages open only when the deployed server explicitly supports them.
export function supportedTranslationStages(response){
 return [...new Set([1,...((response?.apiVersion??0)>=25?[2]:[]),
  ...(response?.translationStages??[]).filter(stage=>Number.isInteger(stage)&&stage>=1&&stage<=7)])];
}
export const translationAvailable=(area,stages)=>/^stage-[1-7]$/.test(area)&&stages.includes(Number(area.slice(6)));
