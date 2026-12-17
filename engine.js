import {stagePass} from './paths.js'
import {bank,reserve,shuffle,integrated} from './bank.js'
import {check} from './ledger.js'
export const cells=Array.from({length:9},(_,i)=>i)
export const cell=q=>q.m*3+q.t
export const route=['Diagnóstico','Teoría','Aplicación','Ejercicios','Dominio integral','Simulacro final']
export const minutes=[60,35,50,90,120,120]
export const quota=n=>cells.map(i=>n===5?[4,5,6][i%3]:n===4?5:n===0?4:i%3===n-1?10:0)
export const percent=rows=>rows.length?100*rows.filter(r=>r.ok).length/rows.length:0
export const family=q=>cell(q)+'/'+q.f
export function select(pool,counts,history,mode='auto',level=-1){
 const pickedFormulas=new Set()
 const result=[],used=new Map(),seen=new Map(history.map(r=>[r.id,r])),last=new Map(history.map(r=>[family(r),r]))
 const reward=q=>{
 let r=last.get(family(q))
 return (seen.has(q.id)?0:5)+(!r?3:!r.ok?4:due(r)?2:0)+(level>=4?q.d:0)
 }
 for(const i of cells){
 const list=shuffle(pool.filter(q=>cell(q)===i))
 let count=counts[i]
 if(count>list.length||!Number.isInteger(count)||count<0)throw Error('Ajusta las cantidades a la disponibilidad.')
 if(level===5&&i%3===2){
 result.push(integrated(Math.floor(i/3),19+history.filter(r=>r.id.startsWith('X')).length))
 count--
 }
 // Prioriza una fórmula por cada cuatro preguntas, sin repetir la misma regla si hay alternativas.
 let goal=mode==='random'||(level<0&&count<2)?0:Math.ceil(count/4)
 while(count--){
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
export function due(r){return Date.now()-r.at>86400000*[0,1,3,7,14,30][Math.min(5,r.streak)]}
export function grade(score,cut){return (score<cut?1+3*score/cut:4+3*(score-cut)/(100-cut)).toFixed(1).replace('.',',')}
export function finish(run,history,at=Date.now()){
 const last=new Map(history.map(r=>[family(r),r]))
 const rows=run.list.map((q,i)=>{
 const x=run.answers[i],ok=check(q,x),prev=last.get(family(q))
 const row={id:q.id,m:q.m,t:q.t,d:q.d,f:q.f,ok,at,session:run.start,fresh:!prev,retained:prev&&at-prev.at>=86400000,streak:ok?(prev?.streak||0)+1:0,confidence:run.conf[i],skip:x==='?',blank:x==null||x===''}
 last.set(family(q),row)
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
