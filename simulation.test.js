import {test} from 'node:test'
import assert from 'node:assert/strict'
import {journalCases,stations,postingError,explainLine} from './simulation.js'
import {fmt,classes,account} from './ledger.js'

test('Siete estaciones, ocho casos distintos por estación y partida doble',()=>{
 assert.equal(journalCases.length,56)
 assert.equal(new Set(journalCases.map(c=>c.prompt)).size,56)
 stations.forEach((_,i)=>assert.equal(journalCases.filter(x=>x.zone===i).length,8))
 for(const item of journalCases){
 assert.ok(item.why&&item.title)
 assert.equal(item.rows.reduce((t,[,d,h])=>t+d-h,0),0)
 for(const row of item.rows){
 assert.ok((row[1]>0)!==(row[2]>0))
 assert.match(explainLine(row),/aumenta|disminuye/)
 }
 }
})
test('Admite filas desordenadas y rechaza errores aunque cuadren',()=>{
 for(const item of journalCases){
 const attempt=item.rows.map(([n,d,h])=>[n,classes[account(n).k],d?fmt(d):'',h?fmt(h):'']).reverse()
 assert.equal(postingError(item,attempt),"")
 assert.match(postingError(item,attempt.map(([n,k,d,h])=>[n,"",d,h])),/clasificación/)
 assert.ok(postingError(item,attempt.map(([n,k,d,h])=>[n,k,h,d])))
 assert.ok(postingError(item,attempt.map(([n,k,d,h])=>[n,k,d?d+'0':'',h?h+'0':''])))
 attempt[0][0]=attempt[1][0]
 assert.ok(postingError(item,attempt))
 }
})
