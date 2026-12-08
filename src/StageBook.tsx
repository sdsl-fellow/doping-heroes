import {bookSources,firstBookSource} from './book-progress.mjs';
import {bookDose} from './economy.mjs';
import {scientific} from './progression.mjs';
import {useState} from 'react';
import {stageDefinitions} from './maps.mjs';
import {stage1ReadingPages, stage1ReadingSources, type ReadingPage} from './stage1-reading';
import {stage2ReadingPages} from './stage2-reading';
import {stage3ReadingPages,stage3ReadingSources} from './stage3-reading';
import {stage456ReadingSources} from './stage456-reading';
import {stage7ReadingSources} from './stage7-reading';
import {stage8ReadingSources} from './stage8-reading';
import {stage9to11ReadingSources} from './stage9-11-reading';
import {stage12ReadingSources} from './stage12-reading';

const laterReadingSources=[...stage456ReadingSources,...stage7ReadingSources,...stage8ReadingSources,...stage9to11ReadingSources,...stage12ReadingSources];

// Render scientific indices as semantic subscripts, including adjacent factors
// such as NcNv, qDn and derivatives such as dFn/dx. Never interpret source HTML.
function carrierNotation(text:string){
 const symbols:Record<string,[string,string]>={EF:['E','F'],Ec:['E','c'],Ev:['E','v'],Ei:['E','i'],Eg:['E','g'],Nc:['N','c'],Nv:['N','v'],Nd:['N','d'],Na:['N','a'],gop:['g','op'],Dn:['D','n'],Dp:['D','p'],Fn:['F','n'],Fp:['F','p'],Gn:['G','n'],Gp:['G','p'],Rn:['R','n'],Rp:['R','p'],Rs:['R','s']};
 return text.split(/([A-Za-zεμτ]_[A-Za-z0-9]+|EF|Ec|Ev|Ei|Eg|Nc|Nv|Nd|Na|gop|Dn|Dp|Fn|Fp|Gn|Gp|Rn|Rp|Rs)/g).map((part,index)=>{
  const symbol=symbols[part]??(part.includes('_')?part.split('_'):null);
  return symbol?<span key={index}>{symbol[0]}<sub>{symbol[1]}</sub></span>:part;
 });
}

// Stages without lecture materials retain their placeholders.
export const lecturePages:ReadingPage[][]=stageDefinitions.map((stage,index)=>index===0?stage1ReadingPages:index===1?stage2ReadingPages:index===2?stage3ReadingPages:laterReadingSources.some(source=>source.stage===index+1)?laterReadingSources.filter(source=>source.stage===index+1).flatMap(source=>source.pages):[
 {title:'핵심 개념',text:`${stage.name} 강의의 핵심 개념이 이 페이지에 들어갈 예정입니다.`,note:'예시 내용 · 실제 강의자료는 추후 추가됩니다.'},
 {title:'주요 식과 그림',text:'중요한 관계식, 기호의 의미, 소자 구조와 설명 그림을 정리할 예정입니다.',note:'지금은 책 열기와 페이지 넘기기를 체험할 수 있습니다.'},
 {title:'생각해 볼 질문',text:'강의를 읽고 스스로 확인할 질문과 핵심 요약을 추가할 예정입니다.',note:'책을 닫으면 탐험하던 자리로 돌아갑니다.'}
]);
export function StageBook({stage,save,rewardsReady,onComplete}:{stage:number;save:{readBooks:number[];readBookSources?:string[]};rewardsReady:boolean;onComplete:(sourceId:string)=>void}){
 const [page,setPage]=useState(0),[sourceId,setSourceId]=useState<string|null>(null);
 const sources:{id:string;label:string;pages:unknown[]}[]=stage===0?stage1ReadingSources:stage===2?stage3ReadingSources:laterReadingSources.filter(source=>source.stage===stage+1);
 const selected=sources.find(source=>source.id===sourceId);
 const read=bookSources(save),activeSource=selected?.id??firstBookSource(stage),completed=read.includes(activeSource);
 const offset=selected?sources.slice(0,sources.indexOf(selected)).reduce((sum,source)=>sum+source.pages.length,0):0;
 const pages=selected?lecturePages[stage].slice(offset,offset+selected.pages.length):lecturePages[stage];
 const entry=pages[page];
 const format=(text:string)=>stage>=2?carrierNotation(text):text;
 if(sources.length&&!selected)return <section className="lecture-book" aria-label="낡은 책 자료 목차">
  <p className="book-stage">{stageDefinitions[stage].title}</p>
  <h3>자료 목차</h3><p>읽고 싶은 자료를 선택하세요.</p>
  <div style={{display:'grid',gap:12}}>{sources.map(source=><button key={source.id} style={{width:'100%',textAlign:'left',padding:16,whiteSpace:'normal'}} onClick={()=>{setPage(0);setSourceId(source.id);}}>
   <strong style={{display:'block'}}>{source.label}</strong>
   <span style={{display:'block',marginTop:8,fontSize:14}}>{source.pages.length}장 · {read.includes(source.id)?'완독 ✓':'읽기'}</span>
  </button>)}</div>
  <p className="book-reward">추가 강의자료가 등록되면 이 목차에 표시됩니다.</p>
 </section>;
 return <section className="lecture-book" aria-label="강의 핵심 내용">
  <p className="book-stage">{stageDefinitions[stage].title}</p>
  {selected&&<button onClick={()=>{setSourceId(null);setPage(0);}}>← 자료 목차</button>}
  <article key={page} className="book-page"><small>{entry.label??'강의 노트 · 임시 내용'}</small><h3>{format(entry.title)}</h3>{entry.text.split('\n\n').map((paragraph,index)=><p key={index} style={{whiteSpace:'pre-line'}}>{format(paragraph)}</p>)}<p style={{whiteSpace:'pre-line',overflowWrap:'anywhere'}}>{format(entry.note)}</p></article>
  <nav aria-label="책 페이지"><button disabled={page===0} onClick={()=>setPage(p=>p-1)}>이전 장</button><span aria-live="polite">{page+1} / {pages.length}</span><button disabled={page===pages.length-1} onClick={()=>setPage(p=>p+1)}>다음 장</button></nav>
  {!rewardsReady&&!completed&&<p role="status">자료별 완독 보상 저장을 준비 중입니다. 관리자에게 서버 업데이트를 요청해주세요.</p>}
  {completed?<p className="book-complete" role="status">✓ 완독 완료 · 이 책의 경험치를 받았습니다.</p>:page===pages.length-1?<button className="primary" disabled={!rewardsReady} onClick={()=>onComplete(activeSource)}>완독하기 · 도핑 경험치 +{scientific(bookDose(stage))} cm⁻³</button>:<p className="book-reward">한 장씩 끝까지 읽으면 도핑 경험치를 받습니다. (책마다 최초 1회)</p>}
 </section>;
}
