import {stagePass,practiceBank,paths} from './paths.js'
import {reserve,shuffle,integrated} from './bank.js'
import {answerState,check} from './ledger.js'
export const cells=Array.from({length:9},(_,i)=>i)
export const cell=q=>q.m*3+q.t
export const route=['Diagnóstico','Teoría','Aplicación','Ejercicios','Dominio integral','Simulacro final']
export const minutes=[60,35,50,90,120,120]
export const quota=n=>cells.map(i=>n===5?[4,5,6][i%3]:n===4?5:n===0?4:i%3===n-1?10:0)
export const percent=rows=>rows.length?100*rows.filter(r=>r.ok).length/rows.length:0
export const family=q=>cell(q)+'/'+q.f
export const latestAttempts=history=>new Map(history.map(r=>[r.id,r]))
export function matchesHistory(row,filter){
 if(filter==='Sin responder')return !row||row.blank||row.skip||row.partial
 if(filter==='Con errores')return !!row&&!row.ok
 return true
}
export function retryQuestions(qs){
 return shuffle(qs).map(q=>({...q,opts:q.opts?shuffle(q.opts):undefined}))
}
export function select(pool,counts,history,mode='auto',level=-1){
 const pickedFormulas=new Set()
 const result=[],used=new Map(),seen=latestAttempts(history),families=new Set(history.map(family))
 const reward=q=>{
 let r=seen.get(q.id)
 return (!r?families.has(family(q))?5:8:!r.ok?6:due(r)?4:0)+(level>=4?q.d:0)
 }
 for(const i of cells){
 const list=shuffle(pool.filter(q=>cell(q)===i))
 let count=counts[i]
 if(count>list.length||!Number.isInteger(count)||count<0)throw Error('Ajusta las cantidades a la disponibilidad.')
 if(level===5&&i%3===2&&count>0){
 result.push(integrated(Math.floor(i/3),19+history.filter(r=>r.id.startsWith('X')).length))
 count--
 }
 // Prioriza una fórmula por cada cuatro preguntas, sin repetir la misma regla si hay alternativas.
 let goal=mode==='random'||(level<0&&count<2)?0:Math.ceil(count/4)
 while(count>0){
 count--
 const score=q=>(q.formula==null?0:(pickedFormulas.has(q.formula)?-80:0)+(goal>0?30:mode==='random'?0:-20))
 +-10*(used.get(family(q))||0)+(mode==='random'?0:reward(q))
 list.sort((a,b)=>score(b)-score(a))
 const q=list.shift()
 if(q.formula!=null){pickedFormulas.add(q.formula);goal--}
 result.push({...q,opts:q.opts?shuffle(q.opts):undefined})
 used.set(family(q),(used.get(family(q))||0)+1)
 }
 }
 if(!result.length)throw Error('Elige al menos una pregunta.')
 return shuffle(result)
}
export function due(r){return Date.now()-r.at>=86400000*[0,1,3,7,14,30][Math.min(5,r.streak)]}
export function grade(score,cut){return (score<cut?1+3*score/cut:4+3*(score-cut)/(100-cut)).toFixed(1).replace('.',',')}
export function finish(run,history,at=Date.now()){
 const last=latestAttempts(history),seenFamilies=new Set(history.map(family))
 const rows=run.list.map((q,i)=>{
 const x=run.answers[i],ok=check(q,x),prev=last.get(q.id),status=answerState(q,x)
 const row={id:q.id,m:q.m,t:q.t,d:q.d,f:q.f,ok,at,session:run.start,fresh:!seenFamilies.has(family(q)),retained:!!prev&&at-prev.at>=86400000,streak:ok?(prev?.ok&&at-prev.at<86400000?prev.streak:(prev?.streak||0)+1):0,confidence:run.conf[i],skip:status==='skip',blank:status==='blank',partial:status==='partial'}
 seenFamilies.add(family(q))
 return row
 })
 const score=percent(rows),n=run.level
 const pass=run.stage!=null?stagePass(run,score):n>0&&score>=(n===5?85:90)&&[0,1,2].every(j=>percent(rows.filter(r=>r.m===j))>=80&&(n<4||percent(rows.filter(r=>r.t===j))>=80))
 return {...run,rows,score,pass,at}
}
export function mastery(rows){
 const recent=rows.slice(-45),hard=recent.filter(r=>r.d>0),fresh=rows.filter(r=>r.fresh).slice(-25),later=recent.filter(r=>r.retained)
 const diversity=new Set(recent.map(family)).size
 if(recent.length<15||diversity<6||new Set(recent.map(r=>r.session)).size<3||!hard.length||later.length<3||fresh.length<6)return null
 return Math.round(.25*percent(recent)+.25*percent(fresh)+.2*percent(later)+.15*percent(hard)+15*Math.min(1,diversity/10))
}

// La importación solo reconstruye preguntas identificadas y respuestas de su tipo.
// Una alternativa de una edición antigua conserva su texto para revisar la nota.
const restoreBank=new Map([...practiceBank,...reserve].map(q=>[q.id,q]))
export function recoverAttempt(r,history){
 const {start,at,level,stage,cut,answers,conf}=r
 if(!Number.isInteger(level)||level< -1||level>5||![start,at,cut].every(Number.isFinite)||at<start||cut<=0||cut>=100)throw Error()
 if(!Array.isArray(r.list)||!r.list.length||!Array.isArray(answers)||!Array.isArray(conf)||answers.length>r.list.length)throw Error()
 if(stage!=null&&(!Number.isInteger(stage)||!paths[stage]||level!==-1||paths[stage].length!==r.list.length))throw Error()
 const simple=x=>typeof x==='string'||Number.isFinite(x)
 const list=r.list.map((saved,i)=>{
 const id=saved.id
 if(stage!=null&&paths[stage][i].id!==id)throw Error()
 let q=restoreBank.get(id)
 if(!q){
 const match=/^X([012])-(\d+)$/.exec(id)
 if(!match||!Number.isSafeInteger(+match[2])||+match[2]<=0)throw Error()
 q=integrated(+match[1],+match[2])
 }
 const x=answers[i]
 if(q.opts){
 if(!Array.isArray(saved.opts)||!saved.opts.every(o=>typeof o==='string')||!saved.opts.includes(saved.v))throw Error()
 if(saved.v!==q.v||saved.opts.some(o=>!q.opts.includes(o))){
 if(typeof saved.p!=='string'||typeof saved.e!=='string'||(saved.p===q.p&&q.opts.includes(saved.v)&&saved.v!==q.v))throw Error()
 q={...q,p:saved.p,e:saved.e,v:saved.v,opts:saved.opts,archived:true}
 }
 }else if(JSON.stringify(q.v)!==JSON.stringify(saved.v))throw Error()
 if(x!=null&&x!=='?'){
 if(q.opts){if(!q.opts.includes(x))throw Error()}
 else if(Array.isArray(q.v)){
 if(!Array.isArray(x)||x.length!==q.v.length||!x.every(row=>q.fields?simple(row):Array.isArray(row)&&row.length===4&&row.every(simple)))throw Error()
 }else if(!simple(x))throw Error()
 }
 return q
 })
 return finish({list,start,level,stage,cut,answers,conf,review:r.review===true},history,at)
}
