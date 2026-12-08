// Stages 1–2 retain compatibility with the earlier v25 deployments.
// Later stages open only when the deployed server explicitly supports them.
export const translationContentStages=[1,2,3,4,5,6,7,9,10,11,12];
export function supportedTranslationStages(response){
 return [...new Set([1,...((response?.apiVersion??0)>=25?[2]:[]),
  ...(response?.translationStages??[]).filter(stage=>translationContentStages.includes(stage))])];
}
export const translationAvailable=(area,stages)=>translationContentStages.some(stage=>area===`stage-${stage}`&&stages.includes(stage));
// Stage 8 uses a Korean lecture and intentionally has no translation activity.
export const translationLabel=(area,stages)=>area==='stage-8'?'원서 번역 퀴즈 · 없음':translationAvailable(area,stages)?'원서 번역 퀴즈':'원서 번역 퀴즈 · 준비 중';
