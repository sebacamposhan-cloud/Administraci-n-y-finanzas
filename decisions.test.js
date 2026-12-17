import test from 'node:test'
import assert from 'node:assert/strict'
import {units} from './short-lessons.js'
import {bank} from './bank.js'
import {decisions} from './decisions.js'
import {explainResponse} from './feedback.js'
import {pageTerms,findTerms} from './glossary.js'

test('Cada lección enseña un criterio y permite practicarlo con corrección por alternativa',()=>{
 for(const [m,group] of units.entries())for(const [i,u] of group.entries()){
 const first=bank.find(q=>q.id===u.questions[0])
 assert.equal(first.criterion,u.criterion)
 assert.equal(first.unit,i)
 assert.equal(first.m,m)
 assert.ok(pageTerms([u.title,u.definition,u.difference,u.example].join(' ')).length)
 }
 for(const q of decisions)for(const x of q.opts.filter(option=>option!==q.v)){
 const info=explainResponse(q,x)
 assert.ok(info.mistake&&info.method&&info.rule)
 }
})
test('Consumo personal, uso de obra y rebajas pendientes',()=>{
 assert.deepEqual(decisions.filter(q=>q.m===0&&q.unit===3).map(q=>q.v),['Ninguno','Agregar $2.000','Ninguno','Deducir $15.000','Deducir $90.000 este año'])
})
test('El diccionario separa sugerencias locales y búsquedas explícitas',()=>{
 const local=pageTerms(units[0][2].example)
 assert.equal(local[0].label,'Multa no deducible')
 assert.ok(!local.some(t=>t.label==='Excavadoras'||t.label==='Debe'))
 assert.equal(findTerms(local,'DEDUCCION')[0].label,'Deducción')
 assert.equal(findTerms(local,'rli')[0].label,'Renta líquida imponible')
 assert.equal(findTerms(local,''),local)
})
