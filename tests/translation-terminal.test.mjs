import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {route,walkable} from '../src/navigation.mjs';
import {stageProps} from '../src/stage-props.mjs';
import {translationAvailable,translationLabel,supportedTranslationStages} from '../src/translation-availability.mjs';

test('Stage 1 and Stage 2 PC approaches are reachable on extended paths',()=>{
 assert.equal(walkable(1080,485,'stage-1'),true);
 assert.equal(walkable(1100,495,'stage-2'),true);
 const stageTwoPath=route(768,495,1080,515,'stage-2');
 assert.deepEqual(stageTwoPath.at(-1),{x:1080,y:515});
 assert.ok(stageTwoPath.every(p=>walkable(p.x,p.y,'stage-2')));
 assert.equal(walkable(1100,470,'stage-3'),true);
 const path=route(768,465,1080,485,'stage-1');
 assert.deepEqual(path.at(-1),{x:1080,y:485});
 assert.ok(path.every(p=>walkable(p.x,p.y,'stage-1')));
});

test('PC click walks without auto-opening; a second nearby click opens',()=>{
 const source=readFileSync(new URL('../src/World.tsx',import.meta.url),'utf8');
 const start=source.indexOf('this.add.zone(p.x,p.y-42,120,112)');
 const handler=source.slice(start).match(/on\('pointerdown',\(\)=>\{([\s\S]*?)\}\);/)[1];
 let opened=0;
 const live={current:{active:true,onTranslation:()=>opened++,onError:()=>{}}};
 const scene={busy:false,player:{x:768,y:465},path:[],pending:null,go(x,y,pending){this.target={x,y};this.pending=pending;},destination:{setVisible(){}}};
 const click=new Function('live',handler);
 click.call(scene,live);
 assert.equal(opened,0);
 assert.equal(scene.pending,null);
 assert.deepEqual(scene.target,{x:1080,y:485});
 scene.player=scene.target;
 assert.equal(opened,0);
 click.call(scene,live);
 assert.equal(opened,1);
 assert.equal(source.includes('props.onTranslation()'),false);
 const talk=source.slice(source.indexOf("this.game.events.on('talk'"),source.indexOf('  readBook()'));
 assert.equal(talk.includes('live.current.onTranslation()'),false);
});

for(const stage of [7,9,10,11,12])test(`Stage ${stage} PC follows live server support and opens only after reaching the terminal`,()=>{
 const source=readFileSync(new URL('../src/World.tsx',import.meta.url),'utf8');
 const start=source.indexOf('this.add.zone(pc.x,pc.y-42,120,112)');
 const handler=source.slice(start).match(/on\('pointerdown',\(\)=>\{([\s\S]*?)\}\);/)[1];
 let opened=0;const messages=[];
 const live={current:{active:true,translationStages:[1,2,3,4,5,6],onTranslation:()=>opened++,onError:message=>messages.push(message)}};
 const scene={busy:false,player:{x:768,y:210},path:[],pending:null,go(x,y,pending){this.target={x,y};this.pending=pending;},destination:{setVisible(){}}};
 const click=new Function('live','translationAvailable','area','stageProps','index',handler);
 click.call(scene,live,translationAvailable,`stage-${stage}`,stageProps,stage-1);
 assert.equal(opened,0);assert.match(messages.at(-1),/준비 중/);assert.equal(scene.target,undefined);
 live.current.translationStages.push(stage);
 click.call(scene,live,translationAvailable,`stage-${stage}`,stageProps,stage-1);
 assert.equal(opened,0);assert.deepEqual(scene.target,stageProps[stage-1].pcApproach);
 scene.player=scene.target;
 click.call(scene,live,translationAvailable,`stage-${stage}`,stageProps,stage-1);
 assert.equal(opened,1);
});

test('Stage 8 explicitly has no translation activity, including after server capability refresh',()=>{
 const stages=supportedTranslationStages({apiVersion:25,translationStages:[1,7,8,9,10,11,12]});
 assert.equal(stages.includes(8),false);
 for(const advertised of [[],stages,[8]]){
  assert.equal(translationAvailable('stage-8',advertised),false);
  assert.equal(translationLabel('stage-8',advertised),'원서 번역 퀴즈 · 없음');
 }
 assert.equal(translationLabel('stage-9',[]),'원서 번역 퀴즈 · 준비 중');
 assert.equal(translationLabel('stage-9',[9]),'원서 번역 퀴즈');
 const source=readFileSync(new URL('../src/World.tsx',import.meta.url),'utf8');
 const start=source.indexOf('this.add.zone(pc.x,pc.y-42,120,112)');
 const handler=source.slice(start).match(/on\('pointerdown',\(\)=>\{([\s\S]*?)\}\);/)[1];
 const messages=[];
 const live={current:{active:true,translationStages:[8],onTranslation:()=>assert.fail('Translation must not open'),onError:message=>messages.push(message)}};
 const scene={busy:false,player:{...stageProps[7].pcApproach},go:()=>assert.fail('No translation navigation needed')};
 new Function('live','translationAvailable','area','stageProps','index',handler).call(scene,live,translationAvailable,'stage-8',stageProps,7);
 assert.match(messages[0],/한국어.*없습니다/);
});
