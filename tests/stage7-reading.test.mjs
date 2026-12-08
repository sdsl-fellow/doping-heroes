import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import * as jsx from 'react/jsx-runtime';
import {renderToStaticMarkup} from 'react-dom/server';
import * as books from '../src/book-progress.mjs';
import * as economy from '../src/economy.mjs';
import * as progression from '../src/progression.mjs';
import * as maps from '../src/maps.mjs';
import * as catalog from '../src/catalog.mjs';
import {readingSourceIds} from '../src/reading-sources.mjs';
import {toStoredSave,fromStoredSave} from '../src/completion-save.mjs';

const plain=value=>JSON.parse(JSON.stringify(value));
function modules(react={}){
 const cache=new Map(),dependencies={react,'react/jsx-runtime':jsx,'./book-progress.mjs':books,'./economy.mjs':economy,'./progression.mjs':progression,'./maps.mjs':maps,'./catalog.mjs':catalog};
 const load=name=>{
  if(cache.has(name))return cache.get(name);
  const exports={},file=`src/${name}.${name==='StageBook'?'tsx':'ts'}`;
  cache.set(name,exports);
  const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
  vm.runInNewContext(code,{exports,require:specifier=>dependencies[specifier]??load(specifier.slice(2))},{filename:file});
  return exports;
 };
 return load;
}
const allSources=[...plain(modules()('stage7-reading').stage7ReadingSources),...plain(modules()('stage8-reading').stage8ReadingSources),...plain(modules()('stage9-11-reading').stage9to11ReadingSources),...plain(modules()('stage12-reading').stage12ReadingSources)];
const initial=(stage=7)=>({completed:[0,1,2,...maps.stageDefinitions.slice(0,stage-1).map(s=>s.questId)],puzzle_completed:[],readBooks:[],purchased:[],doping:1e17,coins:30,type:'n',area:`stage-${stage}`});

for(const [stage,lengths] of [[7,[8,8,8]],[8,[14]],[9,[8,8]],[10,[8,10]],[11,[10]],[12,[14]]]){
const index=stage-1,sources=allSources.filter(source=>source.stage===stage);

test(`Stage ${stage} reading inventory and map books match the lecture sources`,()=>{
 assert.deepEqual(sources.map(s=>s.id),readingSourceIds(index));
 assert.deepEqual(sources.map(s=>s.pages.length),lengths);
 assert.ok(sources.every(s=>s.stage===stage&&s.pages.every(p=>p.title.trim()&&p.text.trim()&&p.note.includes('PDF ')&&p.label===s.label)));
 const {lecturePages}=modules()('StageBook');
 assert.deepEqual(plain(lecturePages[index]),sources.flatMap(s=>s.pages));
});

test(`Stage ${stage} book selection, all pages and completion callbacks use the selected source`,()=>{
 let cursor=0;
 const state=[],completed=[];
 const useState=initialValue=>{const i=cursor++;if(!(i in state))state[i]=initialValue;return [state[i],value=>{state[i]=typeof value==='function'?value(state[i]):value;}];};
 const {StageBook}=modules({useState})('StageBook');
 let save=initial(stage);
 const render=()=>{cursor=0;return StageBook({stage:index,save,rewardsReady:true,onComplete:id=>{completed.push(id);save=economy.grantBookReward(save,index,()=>0,id);}});};
 const nodes=tree=>!tree||typeof tree!=='object'?[]:Array.isArray(tree)?tree.flatMap(nodes):[tree,...nodes(tree.props?.children)];
 const button=(tree,label)=>nodes(tree).find(n=>n.type==='button'&&renderToStaticMarkup(n).includes(label));
 let subscriptSeen=false;
 for(const source of sources){
  button(render(),source.label).props.onClick();
  for(let page=0;page<source.pages.length;page++){
   const tree=render(),html=renderToStaticMarkup(tree);
   assert.ok(html.includes(`${page+1} / ${source.pages.length}`));
   assert.ok(!html.includes('임시 내용'));
   assert.equal(button(tree,'이전 장').props.disabled,page===0);
   assert.equal(button(tree,'다음 장').props.disabled,page===source.pages.length-1);
   subscriptSeen||=/<sub>[^<]+<\/sub>/.test(html);
   if(page<source.pages.length-1){assert.equal(button(tree,'완독하기'),undefined);button(tree,'다음 장').props.onClick();}
   else button(tree,'완독하기').props.onClick();
  }
  assert.match(renderToStaticMarkup(render()),/완독 완료/);
  button(render(),'자료 목차').props.onClick();
 }
 if(stage!==12)assert.equal(subscriptSeen,true);
 assert.deepEqual(completed,sources.map(s=>s.id));
 assert.equal((renderToStaticMarkup(render()).match(/완독 ✓/g)??[]).length,sources.length);
});

test(`Stage ${stage} source rewards survive current server normalization and cannot repeat`,()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync('google-apps-script/Code_v25_Stage2.gs','utf8'),c);
 let save=initial(stage);
 for(const source of [...sources].reverse()){
  const before=save;
  save=economy.grantBookReward(save,index,()=>0,source.id);
  assert.ok(Math.abs((save.doping-before.doping)/economy.bookDose(index)-1)<1e-12);
  const stored=plain(c.normalizeSave_(toStoredSave(save),'22221111','테스트'));
  save=fromStoredSave(stored);
  assert.equal(economy.grantBookReward(save,index,()=>0,source.id),save);
 }
 assert.deepEqual([...books.bookSources(save)].sort(),sources.map(s=>s.id));
 assert.equal(save.coins,30);
 assert.equal(save.type,'n');
 assert.equal(economy.grantBookReward(save,index,()=>0,`STAGE-${stage}-BOOK-99`),save);
 const locked={...initial(stage),completed:[0,1,2]};
 assert.equal(economy.grantBookReward(locked,index,()=>0,sources[0].id),locked);
});

}

test('all built-in quest dopants default to P and Stage 7 has the BJT quest label',()=>{
 const load=modules(),{weeklyQuests}=load('adventure'),{quests}=load('quests');
 assert.ok([...quests,...weeklyQuests].every(q=>q.dopant==='P'));
 const stage7=weeklyQuests.find(q=>q.id===maps.stageDefinitions[6].questId);
 assert.equal(stage7.week,7);
 assert.equal(stage7.title,'세 개의 단자');
 assert.equal(stage7.region,'BJT 오션');
});
