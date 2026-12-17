import test from 'node:test'
import assert from 'node:assert/strict'
import {bank,reserve,calc,integrated} from './bank.js'
import {classes,account,answerState,check,number,entries} from './ledger.js'
import {paths,practiceBank,stageQuestions} from './paths.js'
import {cell,finish,latestAttempts,matchesHistory,recoverAttempt,retryQuestions,select} from './engine.js'
import {appliedReasons,explainResponse} from './feedback.js'
import {chapter} from './course.js'
import {unitFor} from './short-lessons.js'
const byId=id=>bank.find(q=>q.id===id)
const correct=q=>Array.isArray(q.v)&&!q.fields?q.v.map(([n,d,h])=>[n,classes[account(n).k],d,h]).reverse():q.v
const run=(list,answers=list.map(correct))=>({start:100,level:-1,list,answers,conf:[],cut:60})
test('Distingue respuesta vacía, incompleta, omitida y completa en cada formato',()=>{
 for(const q of [integrated(0,2),integrated(1,2),integrated(2,2),...entries]){
 const x=correct(q)
 const empty=x.map(r=>q.fields?'':r.map(()=>''))
 assert.equal(answerState(q,empty),'blank')
 assert.equal(answerState(q,'?'),'skip')
 assert.equal(check(q,'?'),false)
 assert.ok(check(q,x))
 if(q.fields)x[0]=''
 else x[0][1]=''
 assert.equal(answerState(q,x),'partial')
 assert.equal(check(q,x),false)
 const r=finish(run([q],[x]),[])
 assert.ok(r.rows[0].partial&&!r.rows[0].ok)
 }
 assert.equal(number('−$ 1.000'),-1000)
 assert.ok(check(byId('B406'),[['prestamos cp','Pasivo','',320000],['Banco','Activo',320000,'']]))
 assert.ok(!check(byId('B406'),[['Banco','Activo',320000,''],['Banco','Activo',320000,'']]))
})
test('Los aciertos en temas compartidos no borran otros errores ni incrementan su racha',()=>{
 const [a,b]=paths[0]
 const first=finish(run([a,b],['?',b.v]),[],200)
 const latest=latestAttempts(first.rows)
 assert.ok(matchesHistory(latest.get(a.id),'Sin responder'))
 assert.ok(matchesHistory(latest.get(a.id),'Con errores'))
 assert.equal(latest.get(b.id).streak,1)
 const second=finish(run(retryQuestions([a,b])),first.rows,300)
 assert.ok(second.rows.every(r=>r.ok&&r.streak===1&&!r.retained))
 assert.ok(!second.pass)
 assert.ok(!matchesHistory(latestAttempts([...first.rows,...second.rows]).get(a.id),'Con errores'))
 assert.equal(finish(run([b]),first.rows,86400200).rows[0].streak,2)
})
test('El filtro de dificultad ofrece las 27 combinaciones y el simulacro admite celdas vacías',()=>{
 paths.forEach((qs,k)=>qs.forEach(q=>assert.equal(practiceBank.find(x=>x.id===q.id).d,k%3)))
 for(let i=0;i<9;i++)for(let d=0;d<3;d++)assert.ok(practiceBank.filter(q=>cell(q)===i&&q.d===d).length>=10)
 assert.equal(select(reserve,[1,0,0,0,0,0,0,0,0],[],'auto',5).length,1)
})
test('Se recalcula el respaldo completo, se detectan tablas dañadas y se conservan alternativas antiguas',()=>{
 const all=[...practiceBank,...reserve,...[0,1,2].map(m=>integrated(m,10))]
 const snapshot=JSON.parse(JSON.stringify(finish(run(all),[])))
 assert.equal(recoverAttempt(snapshot,[]).score,100)
 const staged={...run(stageQuestions(9)),stage:9,at:200}
 assert.ok(recoverAttempt(staged,[]).pass)
 assert.throws(()=>recoverAttempt({...staged,stage:0},[]))
 assert.throws(()=>recoverAttempt({...run([byId('B405')],[[null]]),at:200},[]))
 const old={...byId('B296'),opts:['Gasto (costo de ventas)','Ingreso'],v:'Gasto (costo de ventas)'}
 const result=recoverAttempt({...run([old]),at:200},[])
 assert.equal(result.score,100)
 assert.equal(result.list[0].archived,true)
})
test('El caso de aplicación usa su propio fundamento y enlaza la lectura específica',()=>{
 const qs=[...bank,...reserve].filter(q=>q.application)
 assert.equal(qs.length,108)
 for(const q of qs){
 assert.ok(appliedReasons[q.f],q.id)
 assert.equal(explainResponse(q,'?').method,appliedReasons[q.f])
 }
 assert.match(explainResponse(byId('B23'),'?').method,/ingreso.*restarlo/)
 assert.match(explainResponse(byId('B364'),'?').method,/salidas/)
 for(const [id,unit] of Object.entries({B217:7,B282:2,B288:3,B296:5,B297:6,B318:6,B347:6,B350:7})){
 const q=byId(id)
 assert.equal(unitFor(q,chapter(q)),unit,id)
 }
})
test('Recálculo de 51 ejercicios desde las cifras escritas en cada enunciado',()=>{
 let count=0
 for(const q of bank){
 const id=Number(q.id.slice(1))
 if(!/^B/.test(q.id)||!(id>=243&&id<=263||id>=334&&id<=363))continue
 const [a,b,c,d,e,t]=q.p.match(/-?[\d.]*\d(?:,\d+)?/g).map(x=>Number(x.replaceAll('.','').replace(',','.')))
 let expected
 if(id<=248)expected=a+b-c
 else if(id<=254)expected=Math.max(0,a)*b/100
 else if(id<=260){
 const profit=a-b-c,base=profit+d-e,tax=Math.max(0,base)*t/100
 expected=id===256?base:id>=259?profit-tax:tax
 }else if(id<=263)expected=Math.max(0,a-b)
 else if(id<=339)expected=id>=339?a+b:a-b
 else if(id<=345)expected=q.p.includes('no corriente')?d-e:q.p.includes('activo total')?a+b+c+d-e:a+b+c
 else if(id<=357){
 const gross=a-b,operating=gross-c,before=operating-d+e
 expected=q.p.includes('bruta')?gross:q.p.includes('operacional (')?operating:q.p.includes('utilidad antes')?before:before-Math.max(0,before)*t/100
 }else if(id<=360)expected=(a-b)*d/(c*12)
 else expected=a+b+c-d
 assert.equal(q.v,expected,q.id)
 count++
 }
 assert.equal(count,51)
})
test('Los resultados de los 36 modelos y las 48 fórmulas directas e inversas coinciden con el cálculo independiente',()=>{
 const multiples=[[19,4.75,13.25,1.75,1.25,3,2,19,.25,3,20,20,21,4,2.75,.8,15,-1],[25,15,23,9,15,1,11,13,17,14,18,17,16,14,.8,13,64,21]]
 for(const s of [1,7,50,499])for(const [i,values] of multiples.entries())values.forEach((v,j)=>{
 const q=calc(i*2,j,s)
 assert.equal(q.v,v*1000*s,q.f)
 assert.doesNotMatch(q.e,/undefined|NaN|\[/)
 })
 const direct=[90-50-12,850*.02,32+9-5,30+7-26,6-14,84/4,45-19,27-18,125-40-30,95-18,140-56,95-37,58-14,63+27-41,70-28,96-96/12*3,148-61,112-65,62-17-8,64-16,(126-14)/8,160-52,85+22-9-4,29+42-31]
 const inverse=[32+40+9,6/.03,48-41+8,63+7-11,13+5,39/.25,17+25,9+15,65+78,14+69,92-55,25+39,16+47,35+19,24+18,78-26,156-59,105-42,23+29,53+18,11*6+7,79+36,130-24-21+5,45+60-28]
 for(const [pool,answers] of [[bank,direct],[reserve,inverse]])answers.forEach((value,i)=>assert.equal(pool.find(q=>q.formula===i&&q.t===2).v,value))
})

test('El simulacro pide expresamente el producto de cada caso integrado',()=>{
 const [tax,entry,balance]=[0,1,2].map(m=>integrated(m,19))
 assert.match(tax.p,/base tributaria/)
 assert.match(entry.p,/Registra solo el consumo/)
 assert.match(balance.p,/totales del balance/)
 assert.equal(new Set([tax.p,entry.p,balance.p]).size,3)
})
