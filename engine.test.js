import test from 'node:test'
import assert from 'node:assert/strict'
import {bank,reserve,integrated,calc} from './bank.js'
import {entries,accounts,classification,check,classes,account,number} from './ledger.js'
import {cells,cell,quota,select,finish,mastery,grade} from './engine.js'
const input=q=>q.fields?q.v:Array.isArray(q.v)?q.v.map(([n,d,h])=>[n,classes[account(n).k],d,h]).reverse():q.v
test('Núcleo, procedencia y variedad',()=>{
 const core=bank.slice(0,250)
 assert.deepEqual(cells.map(i=>core.filter(q=>cell(q)===i).length),[28,28,27,28,28,27,28,28,28])
 for(const m of [0,1,2])assert.equal(core.filter(q=>q.m===m&&q.origin==='Adaptación').length,50)
 const qs=[...bank,...reserve]
 assert.equal(new Set(qs.map(q=>q.id)).size,qs.length)
 assert.equal(new Set(qs.map(q=>q.p)).size,qs.length)
 for(const q of qs){
 assert.ok(q.source&&q.e&&q.f&&q.d>=0&&q.d<=2)
 assert.ok(check(q,input(q)),q.p)
 assert.ok(!check(q,undefined),q.p)
 if(q.opts)assert.ok(q.opts.includes(q.v)&&new Set(q.opts).size===q.opts.length)
 }
})
test('Partida doble, clasificación y equivalencias',()=>{
 assert.ok(accounts.length>=100&&entries.length>=300&&new Set(classification.map(q=>q.p)).size>=300)
 assert.equal(new Set(entries.map(q=>q.p.replace(/[\d.]/g,''))).size,entries.length)
 for(const q of entries){
 assert.equal(q.v.reduce((t,[,d,h])=>t+d-h,0),0)
 const x=input(q)
 assert.ok(check(q,x))
 x[0][1]='incorrecta'
 assert.ok(!check(q,x))
 }
 const q=entries.find(x=>x.v.some(([n])=>n==='Banco'))
 const x=input(q);x.find(r=>r[0]==='Banco')[0]='Bancos'
 assert.ok(check(q,x))
 assert.equal(number('1.200.000'),1200000)
 assert.ok(Number.isNaN(number('')))
})
test('Selección exacta y progresión',()=>{
 for(let n=0;n<=5;n++){
 const list=select(n===5?reserve:bank,quota(n),[],'auto',n)
 assert.deepEqual(cells.map(i=>list.filter(q=>cell(q)===i).length),quota(n))
 assert.equal(new Set(list.map(q=>q.id)).size,list.length)
 const run={list,level:n,answers:list.map(input),conf:[],start:1}
 const result=finish(run,[])
 assert.equal(result.score,100)
 assert.equal(result.pass,n>0)
 run.answers=[]
 assert.equal(finish(run,[]).pass,false)
 if(n===1){
 run.answers=list.map(q=>q.m===0?null:input(q))
 for(const i of list.map((q,j)=>q.m===0?j:-1).filter(i=>i>=0).slice(0,7))run.answers[i]=input(list[i])
 const r=finish(run,[])
 assert.equal(r.score,90);assert.equal(r.pass,false)
 }
 }
 assert.throws(()=>select([],quota(1),[]))
 assert.equal(grade(60,60),'4,0')
 assert.equal(mastery([{ok:true}]),null)
})
test('Balance e impuesto integrados',()=>{
 for(let s=1;s<=500;s++){
 const [u,r,t,y]=integrated(0,s).v
 const [cash,stock,a,p,k]=integrated(2,s).v
 assert.equal(a,cash+stock);assert.equal(a,p+k);assert.equal(t,r*.25);assert.equal(y,u-t)
 assert.equal(k,20000*s+y)
 for(let j=0;j<18;j++)for(const m of [0,2])assert.ok(Number.isInteger(calc(m,j,s).v))
 }
})
test('Hojas de trabajo y traspaso del resultado al patrimonio',async()=>{
 const {worksheet}=await import('./bank.js')
 for(let s=1;s<=100;s++){
 const [ac,anc,a,pc,pnc,k]=worksheet('classified',s).v
 assert.equal(ac+anc,a)
 assert.equal(pc+pnc+k,a)
 assert.equal(worksheet('income',s).v.at(-1),k-20000*s)
 const [d,h,sd,sa,...dest]=worksheet('columns',s).v
 assert.equal(d-h,sd-sa)
 assert.equal(sd+sa,dest.reduce((a,b)=>a+b))
 }
})
test('Fórmulas por nivel y test personalizado sin cruces con la reserva',async()=>{
 const {formulas,examples}=await import('./formulas.js')
 assert.equal(examples.length,24)
 for(const x of formulas){
 const qs=[...bank,...reserve].filter(q=>q.formula===x.id)
 assert.deepEqual(qs.map(q=>q.t),[0,1,2,0,1,2])
 assert.ok(examples[x.id])
 }
 const only=bank.filter(q=>q.formula!=null)
 const chosen=select(only,cells.map(()=>2),[])
 assert.equal(new Set(chosen.map(x=>x.formula)).size,18)
 for(let n=0;n<=5;n++){
 const list=select(n===5?reserve:bank,quota(n),[],'auto',n)
 const fs=list.filter(x=>x.formula!=null)
 assert.equal(new Set(fs.map(x=>x.formula)).size,fs.length)
 for(const i of cells.filter(i=>quota(n)[i]))assert.ok(fs.some(x=>cell(x)===i))
 assert.ok(fs.every(x=>x.reserved===(n===5)))
 }
})

test('Preguntas teóricas autónomas en práctica y reserva',()=>{
 for(const q of [...bank,...reserve].filter(q=>q.t===0)){
 assert.doesNotMatch(q.p,/en este contexto|según su definición|modelo simplificado de la lección|al despejar en la relación/i)
 assert.ok(q.opts?.length>=3&&q.e.trim().length,q.id)
 }
})
