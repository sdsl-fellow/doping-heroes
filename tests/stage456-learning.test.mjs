import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import {grantBookReward,grantReward} from '../src/economy.mjs';
import {readingSourceIds} from '../src/reading-sources.mjs';
import {bookSources} from '../src/book-progress.mjs';
import {stageDefinitions,stageUnlocked} from '../src/maps.mjs';
import {missingStageExperiments} from '../src/stage-experiments.mjs';
import {recordStageQuiz,stageQuizDone} from '../src/stage-activity.mjs';
import {toStoredSave,fromStoredSave} from '../src/completion-save.mjs';
import {supportedTranslationStages,translationAvailable} from '../src/translation-availability.mjs';
import {stageProps} from '../src/stage-props.mjs';
import {route,walkable} from '../src/navigation.mjs';
import {bank} from './fixtures/translation-bank.mjs';
const plain=value=>JSON.parse(JSON.stringify(value));
const server=fs.readFileSync('google-apps-script/Code_v25_Stage2.gs','utf8');
const prior=index=>[0,1,2,...stageDefinitions.slice(0,index).map(s=>s.questId)];
const initial=index=>({completed:prior(index),puzzle_completed:[],stage_quiz_completed:[],readBooks:[],purchased:[],doping:1e15,coins:30});
const app=()=>{const c=vm.createContext({});vm.runInContext(server,c);return c;};

test('Stage 4–6 book inventory, reading rewards and legacy saves stay in agreement',()=>{
 const exports={};vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/stage456-reading.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{exports});
 const sources=plain(exports.stage456ReadingSources);
 assert.deepEqual([4,5,6].map(stage=>sources.filter(s=>s.stage===stage).reduce((n,s)=>n+s.pages.length,0)),[12,14,24]);
 for(const index of [3,4,5]){
  const ids=sources.filter(s=>s.stage===index+1).map(s=>s.id);
  assert.deepEqual(ids,readingSourceIds(index));
  let save={...initial(index),readBooks:[index]};
  assert.equal(grantBookReward(save,index,()=>0,ids[0]),save);
  for(const id of ids.slice(1)){
   const before=save;save=grantBookReward(save,index,()=>0,id);
   assert.ok(save.doping>before.doping);
   save=fromStoredSave(toStoredSave(save));
   assert.equal(grantBookReward(save,index,()=>0,id),save);
  }
  assert.deepEqual(bookSources(save),ids);
  assert.equal(grantBookReward(save,index,()=>0,`STAGE-${index+1}-BOOK-4`),save);
  const locked={...initial(index),completed:[0,1,2]};
  assert.equal(grantBookReward(locked,index,()=>0,ids[1]),locked);
 }
 assert.ok(sources.every(s=>s.pages.every(p=>p.text.trim()&&p.note.includes('PDF ')&&p.label===s.label)));
});

test('Stages 4, 5, 8 and 12 clear without an experiment; FET still requires one',()=>{
 for(const index of [3,4,5,7,11]){
  let save=recordStageQuiz(initial(index),index,{dose:1e15,coins:30});
  save=fromStoredSave(toStoredSave(save));
  assert.equal(stageQuizDone(save,index),true);
  const quest={id:stageDefinitions[index].questId,dose:1e15,coins:30};
  if(index===5){assert.deepEqual(missingStageExperiments(save,index),[5]);assert.equal(grantReward(save,quest),save);save={...save,puzzle_completed:[5]};}
  else assert.deepEqual(missingStageExperiments(save,index),[]);
  const done=fromStoredSave(toStoredSave(grantReward(save,quest,()=>0)));
  assert.ok(done.completed.includes(quest.id));assert.equal(done.coins,60);
  assert.equal(stageUnlocked(done.completed,index+1),index+1<12);
  assert.equal(grantReward(done,quest),done);
 }
});

test('new translation panels follow deployed server capabilities and PCs are reachable',()=>{
 assert.deepEqual(supportedTranslationStages({apiVersion:25,translationStages:[1,2,3]}),[1,2,3]);
 const stages=supportedTranslationStages({apiVersion:25,translationStages:[1,2,3,4,5,6,7,8,9,10,11,12,4,'5','9']});
 assert.deepEqual(stages,[1,2,3,4,5,6,7,9,10,11,12]);
 assert.equal(translationAvailable('stage-7',stages),true);
 assert.equal(translationAvailable('stage-8',stages),false);
 assert.equal(translationAvailable('stage-7',supportedTranslationStages({apiVersion:25,translationStages:[1,2,3,4,5,6]})),false);
 const source=fs.readFileSync('src/main.tsx','utf8'),tree=ts.createSourceFile('main.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 let expression;function visit(node){if(ts.isJsxExpression(node)&&node.expression?.getText(tree).startsWith("panel==='translation'&&"))expression=node.expression.getText(tree);ts.forEachChild(node,visit);}visit(tree);
 assert.ok(expression);
 const code=ts.transpileModule('result=('+expression+');',{compilerOptions:{jsx:ts.JsxEmit.React}}).outputText;
 for(const number of [4,5,6,7,9,10,11,12]){
  const quiz=()=>{},context={panel:'translation',area:`stage-${number}`,translationStages:stages,translationAvailable,TranslationQuiz:quiz,requestTranslation(){},setTranslationBusy(){},React:{createElement:type=>({type})}};
  vm.runInNewContext(code,context);assert.equal(context.result.type,quiz);
  context.translationStages=[1,2,3];vm.runInNewContext(code,context);assert.equal(context.result,false);
  const {pcApproach}=stageProps[number-1],area=`stage-${number}`;
  assert.equal(walkable(pcApproach.x,pcApproach.y,area),true);
  assert.deepEqual(route(768,210,pcApproach.x,pcApproach.y,area).at(-1),pcApproach);
 }
});

for(const stage of [4,5,6,7,9,10,11,12])test(`Stage ${stage} translations use their own bank, preserve PIN and pay a solved ID only once`,()=>{
 const c=app(),stageBank=bank.map((q,i)=>({...q,questionId:`STAGE-${stage}-FIXTURE-${i}`,stage}));
 let tab;c.learningRows_=name=>{tab=name;return stageBank;};
 assert.equal(c.translationReadBank_(stage).length,bank.length);assert.equal(tab,`Translation_${String(stage).padStart(2,'0')}`);
 c.verifyToken_=()=>({studentId:'22221111',role:'student'});
 c.LockService={getScriptLock:()=>({waitLock(){},releaseLock(){}})};c.SpreadsheetApp={flush(){}};
 c.koreaTimestamp_=()=> '2026-10-17T08:00:00+09:00';c.seoulCellTime_=v=>v;c.audit_=()=>{};
 c.translationBank_=number=>{assert.equal(number,stage);return stageBank;};
 c.translationQuestionToken_=(_sid,q)=>'test:'+q.questionId;
 let issuedStage=stage;
 c.translationVerifyQuestionToken_=token=>{const q=stageBank.find(q=>q.questionId===token.slice(5));return {qid:q.questionId,stage:issuedStage,key:c.translationContentKey_(q)};};
 let row=plain(c.studentRow_('22221111','테스트',{...initial(stage-1),studentId:'22221111',name:'테스트',area:`stage-${stage}`,character:{},translation_solved:[]},4,'updated','created','keep-salt','keep-hash'));
 c.studentsSheet_=()=>({getRange:()=>({getValues:()=>[row],setValues:r=>{row=plain(r[0]);}})});c.findStudentRow_=()=>2;
 const start=c.translationAction_({action:'translationStart',token:'auth'});
 assert.ok(start.quiz.questionToken);assert.equal(JSON.stringify(start).includes('correctOption'),false);
 const q=stageBank[0],answer=optionId=>c.translationAction_({action:'translationAnswer',token:'auth',baseRevision:row[7],questionToken:'test:'+q.questionId,optionId});
 assert.equal(answer(['A','B','C','D'].find(x=>x!==q.correctOption)).quiz.result.correct,false);assert.equal(row[7],4);
 assert.equal(answer(q.correctOption).quiz.result.correct,true);assert.equal(row[7],5);
 const balances=[row[2],row[4]],repeat=answer(q.correctOption);
 assert.equal(repeat.quiz.result.dose,0);assert.equal(repeat.quiz.result.coins,0);
 assert.deepEqual([row[2],row[4]],balances);assert.deepEqual(row.slice(10),['keep-salt','keep-hash']);
 assert.ok(JSON.parse(row[6]).translation_solved.includes(q.questionId));
 issuedStage=stage-1;assert.throws(()=>answer(q.correctOption),/다른 스테이지/);
});

test('Stage 4–6 setup reads six banks and clears all supported translation caches without writing progress',()=>{
 const c=app(),removed=[],read=[];
 c.PropertiesService={getScriptProperties:()=>({getProperty:()=> 'content'})};
 c.CacheService={getScriptCache:()=>({remove:key=>removed.push(key)})};
 c.learningQuizBank_=stage=>{read.push(`quiz-${stage}`);return Array(5).fill({});};
 c.translationReadBank_=stage=>{read.push(`translation-${stage}`);return Array(stage===6?30:20).fill({});};
 const result=c.setupStage456Learning();
 assert.deepEqual(read,['quiz-4','translation-4','quiz-5','translation-5','quiz-6','translation-6']);
 assert.match(result,/Stage 6 일반 5개·번역 30개/);
 for(const stage of [1,2,3,4,5,6,7,9,10,11,12])assert.ok(removed.includes('translation-bank-v16:content:'+stage));
});

test('Stage 7 setup validates private banks and clears its caches without writing any sheet',()=>{
 const c=app(),removed=[],reads=[];
 c.PropertiesService={getScriptProperties:()=>({getProperty:()=> 'content'})};
 c.CacheService={getScriptCache:()=>({remove:key=>removed.push(key)})};
 c.learningQuizBank_=stage=>{reads.push(['quiz',stage]);return Array(5).fill({});};
 c.translationReadBank_=stage=>{reads.push(['translation',stage]);return Array(30).fill({});};
 assert.match(c.setupStage7Learning(),/Stage 7 일반 5개·번역 30개/);
 assert.deepEqual(reads,[['quiz',7],['translation',7]]);
 assert.ok(removed.includes('translation-bank-v16:content:7'));
 assert.ok(removed.includes('learning-v25-fet6:content:quiz-7'));
 c.translationReadBank_=()=>[];
 assert.throws(()=>c.setupStage7Learning(),/Translation_07/);
 c.learningQuizBank_=()=>[];
 assert.throws(()=>c.setupStage7Learning(),/Quiz_07/);
});

test('server advertises authored stages while Stage 8 and invalid areas remain unsupported',()=>{
 const c=app();
 c.jsonOutput_=value=>value;c.readStages_=()=>Array(12).fill(false);c.koreaTimestamp_=()=> '2026-12-06T23:00:00+09:00';
 const response=c.doGet();
 assert.equal(response.release,'v25-stage12-learning-20261208');
 assert.deepEqual(plain(response.translationStages),[1,2,3,4,5,6,7,9,10,11,12]);
 assert.deepEqual(supportedTranslationStages(plain(response)),plain(response.translationStages));
 for(const stage of response.translationStages)assert.equal(c.translationStage_('stage-'+stage),stage);
 for(const area of ['village','stage-8','stage-13','stage-0','stage-07','stage-09','stage-11extra',null])assert.equal(c.translationStage_(area),0);
 assert.throws(()=>c.translationReadBank_(8),/지원하지 않는/);
 assert.throws(()=>c.translationReadBank_(13),/지원하지 않는/);
});

test('Stage 9–11 setup verifies all six banks and counts without touching any student or release row',()=>{
 const c=app(),reads=[],removed=[];
 c.PropertiesService={getScriptProperties:()=>({getProperty:()=> 'content'})};
 c.CacheService={getScriptCache:()=>({remove:key=>removed.push(key)})};
 c.learningQuizBank_=stage=>{reads.push(['quiz',stage]);return Array(5).fill({});};
 c.translationReadBank_=stage=>{reads.push(['translation',stage]);return Array(stage===11?10:20).fill({});};
 assert.match(c.setupStage9To11Learning(),/Stage 9 일반 5개·번역 20개 \/ Stage 10 일반 5개·번역 20개 \/ Stage 11 일반 5개·번역 10개/);
 assert.deepEqual(reads,[['quiz',9],['translation',9],['quiz',10],['translation',10],['quiz',11],['translation',11]]);
 for(const stage of [9,10,11]){
  assert.ok(removed.includes('translation-bank-v16:content:'+stage));
  assert.ok(removed.includes('learning-v25-fet6:content:quiz-'+stage));
 }
 c.translationReadBank_=()=>[];
 assert.throws(()=>c.setupStage9To11Learning(),/Translation_09/);
 c.learningQuizBank_=()=>Array(6).fill({});
 assert.throws(()=>c.setupStage9To11Learning(),/Quiz_09/);
});

test('Stage 12 setup validates both imports and term/sentence balance without writing any sheet',()=>{
 const c=app(),reads=[],removed=[];
 c.PropertiesService={getScriptProperties:()=>({getProperty:()=> 'content'})};
 c.CacheService={getScriptCache:()=>({remove:key=>removed.push(key)})};
 c.learningQuizBank_=stage=>{reads.push(['quiz',stage]);return Array(5).fill({});};
 c.translationReadBank_=stage=>{reads.push(['translation',stage]);return Array.from({length:10},(_,i)=>({kind:i<4?'term':'sentence'}));};
 assert.match(c.setupStage12Learning(),/Stage 12 일반 5개·번역 10개/);
 assert.deepEqual(reads,[['quiz',12],['translation',12]]);
 assert.ok(removed.includes('translation-bank-v16:content:12'));
 assert.ok(removed.includes('learning-v25-fet6:content:quiz-12'));
 c.translationReadBank_=()=>Array(10).fill({kind:'sentence'});
 assert.throws(()=>c.setupStage12Learning(),/용어 4개와 문장 6개/);
 c.translationReadBank_=()=>[];
 assert.throws(()=>c.setupStage12Learning(),/Translation_12/);
 c.learningQuizBank_=()=>Array(6).fill({});
 assert.throws(()=>c.setupStage12Learning(),/Quiz_12/);
});
