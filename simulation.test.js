import {test} from 'node:test'
import assert from 'node:assert/strict'
import {journalCases,stations,postingError,explainLine} from './simulation.js'
import {fmt,classes,account} from './ledger.js'

test('Siete estaciones, ocho casos distintos por estación y partida doble',()=>{
 assert.equal(journalCases.length,72)
 assert.equal(new Set(journalCases.slice(0,56).map(c=>c.prompt)).size,56)
 stations.slice(0,7).forEach((_,i)=>assert.equal(journalCases.filter(x=>x.zone===i).length,8))
 for(const item of journalCases.flatMap(c=>c.steps??[c])){
 assert.ok(item.why&&item.title)
 assert.equal(item.rows.reduce((t,[,d,h])=>t+d-h,0),0)
 for(const row of item.rows){
 assert.ok((row[1]>0)!==(row[2]>0))
 assert.match(explainLine(row),/aumenta|disminuye/)
 }
 }
})
test('Admite filas desordenadas y rechaza errores aunque cuadren',()=>{
 for(const item of journalCases.flatMap(c=>c.steps??[c])){
 const attempt=item.rows.map(([n,d,h])=>[n,classes[account(n).k],d?fmt(d):'',h?fmt(h):'']).reverse()
 assert.equal(postingError(item,attempt),"")
 assert.match(postingError(item,attempt.map(([n,k,d,h])=>[n,"",d,h])),/clasificación/)
 assert.ok(postingError(item,attempt.map(([n,k,d,h])=>[n,k,h,d])))
 assert.ok(postingError(item,attempt.map(([n,k,d,h])=>[n,k,d?d+'0':'',h?h+'0':''])))
 attempt[0][0]=attempt[1][0]
 assert.ok(postingError(item,attempt))
 }
})

test('Cada caso largo combina activo, pasivo y patrimonio y corresponde a su filtro',()=>{
 const series=journalCases.filter(c=>c.steps)
 assert.equal(series.length,16)
 for(const {steps,zone} of series){
 assert.equal(stations[zone],steps.length+' asientos')
 const kinds=new Set(steps.flatMap(s=>s.rows.map(([n])=>classes[account(n).k])))
 for(const kind of ['Activo','Pasivo','Patrimonio'])assert.ok(kinds.has(kind))
 }
})
